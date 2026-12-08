// Transfer the CC0 sweater from its UE-style rest skeleton to the existing actor.
// This is an experimental fitted garment, not an approved reference match.
export function fitReferenceHoodie(T, actor, donor){
 const meshes=root=>{const out=[];root.traverse(o=>{if(o.isSkinnedMesh)out.push(o)});return out};
 const source=meshes(donor.scene)[0],targets=meshes(actor.scene),body=targets[0];
 if(!source||!body)throw Error('Hoodie rig missing');
 const old=targets.filter(o=>/techwear/i.test([o.name,...[].concat(o.material||[]).map(m=>m.name)].join(' ')));
 if(!old.length)throw Error('Expected urban jacket material not found');
 donor.scene.updateMatrixWorld(true);actor.scene.updateMatrixWorld(true);
 const S=source.skeleton.bones,B=body.skeleton.bones,byName=new Map(B.map((b,i)=>[b.name,i]));
 const translate=n=>{const exact={Root:'Hips',pelvis:'Hips',spine_01:'Spine',spine_02:'Spine1',spine_03:'Spine2',neck_01:'Neck',head:'Head'};if(exact[n])return exact[n];const match=n.match(/^(.*)_([lr])$/);if(!match)return null;const side=match[2]==='l'?'Left':'Right',part=match[1],limbs={clavicle:'Shoulder',upperarm:'Arm',lowerarm:'ForeArm',hand:'Hand',thigh:'UpLeg',calf:'Leg',foot:'Foot',ball:'ToeBase'};if(limbs[part])return side+limbs[part];const finger=part.match(/^(thumb|index|middle|ring|pinky)_0([123])$/);return finger?side+'Hand'+finger[1][0].toUpperCase()+finger[1].slice(1)+finger[2]:null};
 const pos=b=>b.getWorldPosition(new T.Vector3()),sb=n=>S.find(b=>b.name===n),tb=n=>B[byName.get(n)];
 const dir=(b,child)=>child?pos(child).sub(pos(b)).normalize():new T.Vector3(0,1,0).applyQuaternion(b.getWorldQuaternion(new T.Quaternion())).normalize();
 const sFront=pos(sb('ball_l')).sub(pos(sb('foot_l'))),tFront=pos(tb('LeftToeBase')).sub(pos(tb('LeftFoot')));sFront.y=0;tFront.y=0;sFront.normalize();tFront.normalize();
 const basis=(y,front)=>{let z=front.clone().addScaledVector(y,-front.dot(y));if(z.lengthSq()<.01)z=new T.Vector3(0,0,1).addScaledVector(y,-y.z);z.normalize();let x=new T.Vector3().crossVectors(y,z).normalize();z=new T.Vector3().crossVectors(x,y).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))};
 const sTorso=pos(sb('neck_01')).distanceTo(pos(sb('pelvis'))),tTorso=pos(tb('Neck')).distanceTo(pos(tb('Hips'))),scale=tTorso/sTorso;
 if(!Number.isFinite(scale)||scale<.6||scale>1.7)throw Error('Incompatible torso scale '+scale);
 const childNames={pelvis:['spine_01','Spine'],spine_01:['spine_02','Spine1'],spine_02:['spine_03','Spine2'],spine_03:['neck_01','Neck'],neck_01:['head','Head']};
 for(const side of ['l','r']){const t=side==='l'?'Left':'Right';childNames['clavicle_'+side]=['upperarm_'+side,t+'Arm'];childNames['upperarm_'+side]=['lowerarm_'+side,t+'ForeArm'];childNames['lowerarm_'+side]=['hand_'+side,t+'Hand'];}
 const map=S.map(b=>{const name=translate(b.name),j=byName.get(name);if(j===undefined)return null;const dst=B[j],ch=childNames[b.name],sc=ch&&sb(ch[0]),tc=ch&&tb(ch[1]),sd=dir(b,sc),td=dir(dst,tc),q=basis(td,tFront).multiply(basis(sd,sFront).invert());const axial=sc&&tc?pos(dst).distanceTo(pos(tc))/Math.max(.001,pos(b).distanceTo(pos(sc))):scale;return {j,from:pos(b),to:pos(dst),q,sd,axial:Math.min(1.7,Math.max(.6,axial))}});
 const src=source.geometry,p=src.attributes.position,n=src.attributes.normal,si=src.attributes.skinIndex,sw=src.attributes.skinWeight;
 if(!p||!si||!sw||!src.attributes.uv)throw Error('Hoodie geometry attributes missing');
 const P=new Float32Array(p.count*3),N=new Float32Array(p.count*3),I=new Uint16Array(p.count*4),W=new Float32Array(p.count*4),normalMatrix=new T.Matrix3().getNormalMatrix(source.matrixWorld),read=(a,i,k)=>[a.getX(i),a.getY(i),a.getZ(i),a.getW(i)][k];
 for(let i=0;i<p.count;i++){const v=new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(source.matrixWorld),normal=new T.Vector3().fromBufferAttribute(n,i).applyMatrix3(normalMatrix).normalize(),out=new T.Vector3(),nn=new T.Vector3();let sum=0;
  for(let k=0;k<4;k++){const w=read(sw,i,k);if(w<=.000001)continue;const m=map[read(si,i,k)];if(!m)throw Error('Unmapped weighted hoodie joint '+S[read(si,i,k)]?.name);
   const offset=v.clone().sub(m.from);const along=offset.dot(m.sd);offset.multiplyScalar(scale).addScaledVector(m.sd,along*(m.axial-scale)).applyQuaternion(m.q).add(m.to);out.addScaledVector(offset,w);nn.addScaledVector(normal.clone().applyQuaternion(m.q),w);I[i*4+k]=m.j;W[i*4+k]=w;sum+=w;
  }if(sum<.95||sum>1.05||!Number.isFinite(out.lengthSq()))throw Error('Invalid garment weights');out.multiplyScalar(1/sum);nn.normalize();out.toArray(P,i*3);nn.toArray(N,i*3);for(let k=0;k<4;k++)W[i*4+k]/=sum;
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setAttribute('normal',new T.BufferAttribute(N,3));geo.setAttribute('uv',src.attributes.uv.clone());geo.setAttribute('skinIndex',new T.BufferAttribute(I,4));geo.setAttribute('skinWeight',new T.BufferAttribute(W,4));if(src.index)geo.setIndex(src.index.clone());geo.computeBoundingBox();
 const bounds=geo.boundingBox,hips=pos(tb('Hips')),neck=pos(tb('Neck')),left=pos(tb('LeftArm')),right=pos(tb('RightArm')),span=left.distanceTo(right);
 if(bounds.min.y<hips.y-.38*scale||bounds.max.y>neck.y+.25*scale||bounds.max.x-bounds.min.x>2.1*scale||span<.18)throw Error('Fitted garment outside torso bounds');
 const skeleton=new T.Skeleton(B,B.map(b=>b.matrixWorld.clone().invert()));
 // Use a small repeatable knit micro-normal rather than an untextured plastic surface.
 const cloth=document.createElement('canvas');cloth.width=cloth.height=128;const cc=cloth.getContext('2d');cc.fillStyle='#808080';cc.fillRect(0,0,128,128);
 let noiseSeed=1123;for(let y=0;y<128;y++)for(let x=0;x<128;x++){noiseSeed=Math.imul(noiseSeed,1664525)+1013904223|0;const noise=(noiseSeed>>>0)/4294967296;const v=Math.round(128+12*Math.sin(x*Math.PI*.5)*Math.cos(y*Math.PI*.5)+(noise-.5)*26);cc.fillStyle='rgb('+v+','+v+','+v+')';cc.fillRect(x,y,1,1)}
 const knit=new T.CanvasTexture(cloth);knit.wrapS=knit.wrapT=T.RepeatWrapping;knit.repeat.set(6,6);knit.anisotropy=4;
 const mat=new T.MeshStandardMaterial({name:'Dominio charcoal sweatshirt',color:source.material.map?'#77706b':'#514b47',map:source.material.map||null,bumpMap:knit,bumpScale:.00065,roughness:.96,metalness:0,side:T.DoubleSide});
 const mount=(g,m,name)=>{const mesh=new T.SkinnedMesh(g,m);mesh.name=name;mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;actor.scene.add(mesh);mesh.bind(skeleton,new T.Matrix4());return mesh};
 // Project narrow raised cords and the infinity embroidery onto the fitted
 // surface, using interpolated skin weights so these details follow the cloth.
 const probe=new T.Mesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide}));probe.updateMatrixWorld(true);const ray=new T.Raycaster(),tri=new T.Triangle(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
 function sample(x,y,side){const origin=new T.Vector3(x,y,0).addScaledVector(tFront,side*3);ray.set(origin,tFront.clone().multiplyScalar(-side));const hit=ray.intersectObject(probe,false)[0];if(!hit)return null;const ids=[hit.face.a,hit.face.b,hit.face.c];a.fromBufferAttribute(geo.attributes.position,ids[0]);b.fromBufferAttribute(geo.attributes.position,ids[1]);c.fromBufferAttribute(geo.attributes.position,ids[2]);tri.set(a,b,c);const bc=tri.getBarycoord(hit.point,new T.Vector3()),weights=new Map();ids.forEach((id,j)=>{for(let k=0;k<4;k++){const bone=I[id*4+k];weights.set(bone,(weights.get(bone)||0)+W[id*4+k]*[bc.x,bc.y,bc.z][j])}});const ranked=[...weights].filter(x=>x[1]>0).sort((x,y)=>y[1]-x[1]).slice(0,4),sum=ranked.reduce((s,x)=>s+x[1],0);return {point:hit.point.clone().addScaledVector(tFront,side*.003*scale),weights:ranked.map(([j,w])=>[j,w/sum])};}
 const details=[];
 function thread(path,radius,color,name,side){const points=path.map(([x,y])=>sample(x,y,side));if(points.some(x=>!x)||points.length<4)return;const curve=new T.CatmullRomCurve3(points.map(p=>p.point));const g=new T.TubeGeometry(curve,points.length*2,radius,5,false),np=g.attributes.position.count,ii=new Uint16Array(np*4),ww=new Float32Array(np*4);for(let i=0;i<np;i++){const j=Math.min(points.length-1,Math.round(Math.floor(i/6)/(points.length*2)*(points.length-1)));points[j].weights.forEach(([bone,w],k)=>{ii[i*4+k]=bone;ww[i*4+k]=w})}g.setAttribute('skinIndex',new T.BufferAttribute(ii,4));g.setAttribute('skinWeight',new T.BufferAttribute(ww,4));details.push([g,new T.MeshStandardMaterial({color,roughness:.9}),name]);}
 const cx=(left.x+right.x)/2,chestY=neck.y-(neck.y-hips.y)*.38,leftSign=Math.sign(left.x-right.x);
 const symbol=(x,y,w,side)=>{const path=[];for(let i=0;i<=32;i++){const t=i/32*Math.PI*2;path.push([x+Math.sin(t)*w/2,y+Math.sin(2*t)*w*.22])}thread(path,.0028*scale,'#c5ae75','Infinity embroidery',side)};
 symbol(cx+leftSign*span*.23,chestY,span*.19,1);symbol(cx,chestY+span*.08,span*.32,-1);
 for(const side of [-1,1]){const path=[];for(let i=0;i<=10;i++){const t=i/10;path.push([cx+side*span*(.055+.018*t)+Math.sin(t*2.6)*.006*scale,neck.y-span*(.13+t*.51)])}thread(path,.003*scale,'#d4c9b6','Hood drawstring',1)}
 probe.material.dispose();
 const hoodie=mount(geo,mat,'Reference hoodie');for(const [g,m,name] of details)mount(g,m,name);for(const o of old)o.visible=false;
 return {vertices:p.count,triangles:geo.index?geo.index.count/3:p.count/3,details:details.length,replaced:old.length,scale:scale.toFixed(3)};
}
