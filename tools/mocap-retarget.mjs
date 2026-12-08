// CMU motion retarget, using joint directions rather than copying incompatible local Euler axes.
// Source data is immutable; clips are baked once per compatible target rig.
export const RIG_ALIASES={hips:'Hips',spine:'Spine',spine1:'Spine1',chest:'Spine2',neck:'Neck',head:'Head',jaw:'Jaw',eye_L:'LeftEye',eye_R:'RightEye',upperarm_L:'LeftArm',forearm_L:'LeftForeArm',hand_L:'LeftHand',upperarm_R:'RightArm',forearm_R:'RightForeArm',hand_R:'RightHand',thigh_L:'LeftUpLeg',calf_L:'LeftLeg',foot_L:'LeftFoot',toe_L:'LeftToeBase',thigh_R:'RightUpLeg',calf_R:'RightLeg',foot_R:'RightFoot',toe_R:'RightToeBase'};
const SOURCES={run:{id:'09_01',start:5,end:94,loop:true},dribble:{id:'06_08',start:12,end:335,loop:false},shoot:{id:'06_15',start:270,end:400,loop:false}};
const PAIRS=[
 ['spine','spine1','LowerBack','Spine'],['spine1','chest','Spine','Spine1'],
 ['chest','neck','Spine1','Neck1'],['neck','head','Neck1','Head'],
 ['thigh_L','calf_L','LeftUpLeg','LeftLeg'],['calf_L','foot_L','LeftLeg','LeftFoot'],['foot_L','toe_L','LeftFoot','LeftToeBase'],
 ['thigh_R','calf_R','RightUpLeg','RightLeg'],['calf_R','foot_R','RightLeg','RightFoot'],['foot_R','toe_R','RightFoot','RightToeBase'],
 ['upperarm_L','forearm_L','LeftArm','LeftForeArm'],['forearm_L','hand_L','LeftForeArm','LeftHand'],
 ['upperarm_R','forearm_R','RightArm','RightForeArm'],['forearm_R','hand_R','RightForeArm','RightHand']
];
export async function loadMotionSources(BVHLoader){
 const loader=new BVHLoader(),result={};
 await Promise.all(Object.entries(SOURCES).map(async ([name,spec])=>{
  const res=await fetch('./assets/mocap/runtime/'+spec.id+'.bvh');
  if(!res.ok)throw Error('BVH HTTP '+res.status+' '+spec.id);
  const text=await res.text(),motion=loader.parse(text);
  if(!motion.skeleton?.bones?.length||!motion.clip?.tracks?.length)throw Error('Invalid BVH '+spec.id);
  result[name]={...spec,...motion};
 }));
 return result;
}
export function bakeCapturedClip(THREE,asset,clone,source,name){
 const root=clone(asset.scene),vec=()=>new THREE.Vector3(),quat=()=>new THREE.Quaternion();
 root.updateMatrixWorld(true);
 const target=n=>root.getObjectByName(n)||root.getObjectByName(RIG_ALIASES[n]),sourceBones=new Map(source.skeleton.bones.map(b=>[b.name,b]));
 const src=n=>sourceBones.get(n),srcRoot=source.skeleton.bones[0],hips=target('hips');
 if(!hips||!src('Hips'))throw Error('Missing pelvis');
 const mapped=PAIRS.map(([a,b,c,d])=>{
  const bone=target(a),child=target(b),sb=src(c),sc=src(d);
  if(!bone||!child||!sb||!sc)throw Error('Missing mapped joint '+a+' / '+c);
  const dir=child.getWorldPosition(vec()).sub(bone.getWorldPosition(vec())).normalize();
  if(dir.lengthSq()<.9)throw Error('Degenerate target joint '+a);
  return {bone,child,sb,sc,dir,rest:bone.getWorldQuaternion(quat())};
 });
 const hp=hips.position.clone(),hq=hips.getWorldQuaternion(quat()),rootQ=root.getWorldQuaternion(quat());
 const floorBones=['foot_L','toe_L','foot_R','toe_R'].map(target),sourceFeet=['LeftFoot','LeftToeBase','RightFoot','RightToeBase'].map(src);
 const floor=()=>Math.min(...floorBones.map(b=>b.getWorldPosition(vec()).y));
 const targetFloor=floor(),sourceFloor=()=>Math.min(...sourceFeet.map(b=>b.getWorldPosition(vec()).y));
 const leg=(a,b,c)=>a.getWorldPosition(vec()).distanceTo(b.getWorldPosition(vec()))+b.getWorldPosition(vec()).distanceTo(c.getWorldPosition(vec()));
 srcRoot.updateMatrixWorld(true);
 const ratio=leg(target('thigh_L'),target('calf_L'),target('foot_L'))/leg(src('LeftUpLeg'),src('LeftLeg'),src('LeftFoot'));
 if(!Number.isFinite(ratio)||ratio<=0)throw Error('Invalid leg scale');
 const samplers=source.clip.tracks.map(track=>{
  const m=track.name.match(/^(?:\.bones\[([^\]]+)\]|([^.[\]]+))\.(position|quaternion)$/);
  if(!m||!src(m[1]||m[2]))return null;
  return {bone:src(m[1]||m[2]),property:m[3],interpolant:track.createInterpolant()};
 }).filter(Boolean);
 if(samplers.length<40)throw Error('Incomplete BVH channels');
 const frameDt=source.clip.tracks[0].times[1]-source.clip.tracks[0].times[0],duration=(source.end-source.start)*frameDt;
 if(!(frameDt>0&&duration>0&&source.end*frameDt<=source.clip.duration+.001))throw Error('Invalid capture segment');
 function sample(t){for(const {bone,property,interpolant} of samplers)bone[property].fromArray(interpolant.evaluate(t));srcRoot.updateMatrixWorld(true)}
 const count=Math.ceil(duration*30)+1,times=Array.from({length:count},(_,i)=>duration*i/(count-1));
 let ground=Infinity;for(const t of times){sample(source.start*frameDt+t);ground=Math.min(ground,sourceFloor())}
 const tracks=new Map([[hips.name+'.position',[]],[hips.name+'.quaternion',[]],...mapped.map(x=>[x.bone.name+'.quaternion',[]])]);
 const up=new THREE.Vector3(0,1,0),forward=new THREE.Vector3(0,0,1);
 const localQ=(bone,world)=>bone.parent.getWorldQuaternion(quat()).invert().multiply(world).normalize();
 for(const t of times){
  sample(source.start*frameDt+t);
  const pelvis=src('Hips').getWorldQuaternion(quat()),heading=forward.clone().applyQuaternion(pelvis);heading.y=0;
  if(heading.lengthSq()<.001)throw Error('Invalid source heading');
  const invHeading=quat().setFromAxisAngle(up,-Math.atan2(heading.x,heading.z));
  hips.position.copy(hp);hips.quaternion.copy(localQ(hips,rootQ.clone().multiply(invHeading).multiply(pelvis).multiply(rootQ.clone().invert()).multiply(hq)));root.updateMatrixWorld(true);
  for(const m of mapped){
   const desired=m.sc.getWorldPosition(vec()).sub(m.sb.getWorldPosition(vec())).normalize().applyQuaternion(invHeading).applyQuaternion(rootQ);
   if(desired.lengthSq()<.9)throw Error('Degenerate motion joint '+m.bone.name);
   const world=quat().setFromUnitVectors(m.dir,desired).multiply(m.rest);
   m.bone.quaternion.copy(localQ(m.bone,world));m.bone.updateMatrixWorld(true);
  }
  root.updateMatrixWorld(true);
  const lift=Math.max(0,sourceFloor()-ground)*ratio,delta=targetFloor+lift-floor();
  const parentScale=hips.parent.getWorldScale(vec()).y;
  hips.position.y+=delta/parentScale;
  root.updateMatrixWorld(true);
  tracks.get(hips.name+'.position').push(...hips.position.toArray());
  tracks.get(hips.name+'.quaternion').push(...hips.quaternion.toArray());
  for(const m of mapped)tracks.get(m.bone.name+'.quaternion').push(...m.bone.quaternion.toArray());
 }
 // Close the selected running stride smoothly; never include the calibration frame.
 const baked=[];
 for(const [path,values] of tracks){
  const rotation=path.endsWith('.quaternion'),stride=rotation?4:3;
  if(values.some(x=>!Number.isFinite(x)))throw Error('Non-finite '+path);
  if(rotation){for(let i=1;i<count;i++){let dot=0;for(let j=0;j<4;j++)dot+=values[(i-1)*4+j]*values[i*4+j];if(dot<0)for(let j=0;j<4;j++)values[i*4+j]*=-1}}
  if(source.loop){for(let i=Math.max(1,count-4);i<count;i++){const w=(i-(count-4))/3,at=i*stride;if(rotation){const a=quat().fromArray(values,at),b=quat().fromArray(values,0);a.slerp(b,w).toArray(values,at)}else for(let j=0;j<stride;j++)values[at+j]+=(values[j]-values[at+j])*w}}
  baked.push(rotation?new THREE.QuaternionKeyframeTrack(path,times,values):new THREE.VectorKeyframeTrack(path,times,values));
 }
 const clip=new THREE.AnimationClip(name,duration,baked);
 if(!clip.validate())throw Error('Invalid baked '+name);
 return clip;
}
