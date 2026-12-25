import {chromium} from 'playwright';
import fs from 'node:fs';
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const page=await browser.newPage({viewport:{width:960,height:540},deviceScaleFactor:1.25,isMobile:true,hasTouch:true,recordVideo:{dir:'reference-output/video',size:{width:960,height:540}}});
const logs=[];page.on('console',m=>{if(['warning','error'].includes(m.type()))logs.push(m.text())});page.on('pageerror',e=>logs.push(String(e)));
fs.mkdirSync('reference-output',{recursive:true});
const diagnostics=async()=>await page.evaluate(()=>({title:document.title,...document.body.dataset}));
try{
 await page.goto('http://127.0.0.1:8765/?cast=1&hoodie=1',{waitUntil:'domcontentloaded',timeout:90000});
 await page.locator('#studioPlay').click({timeout:90000});await page.locator('#entryAccept').click({timeout:90000});
 await page.locator('#loading').waitFor({state:'detached',timeout:90000});
 await page.waitForFunction(()=>/^(ready|fallback|disabled)/.test(document.body.dataset.castAssets||''),{},{timeout:150000});
 const pre=await diagnostics();console.log('Cast and hoodie',JSON.stringify(pre));
 await page.evaluate(()=>{window.__cameraSamples=[];let last=0;const read=()=>{const now=performance.now(),v=document.body.dataset.cinematicCamera;if(v&&now-last>100){last=now;window.__cameraSamples.push({wallMs:now,...JSON.parse(v)});}if(window.__cameraSamples.length<3000)requestAnimationFrame(read)};requestAnimationFrame(read)});
 await page.locator('#start').click({timeout:30000});
 await page.waitForFunction(()=>document.body.dataset.prologueShot==='1',{},{timeout:120000});
 await page.waitForFunction(()=>{try{const a=JSON.parse(document.body.dataset.courtAudio);return a.state==='running'&&a.peak>.002}catch(e){return false}},{},{timeout:30000});
 console.log('Measured audio signal',await page.evaluate(()=>document.body.dataset.courtAudio));
 const encoded=await page.evaluate(async()=>{
  const bus=window.dominioAudio,ctx=bus.ctx,dest=ctx.createMediaStreamDestination();
  bus.output.connect(dest);const chunks=[],rec=new MediaRecorder(dest.stream);
  try{const done=new Promise((resolve,reject)=>{rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};rec.onerror=reject;rec.onstop=resolve});rec.start();await new Promise(r=>setTimeout(r,3000));rec.stop();await done;
  const blob=new Blob(chunks,{type:rec.mimeType}),bytes=new Uint8Array(await blob.arrayBuffer());
  return {type:blob.type,bytes:Array.from(bytes)};
  }finally{bus.output.disconnect(dest);dest.stream.getTracks().forEach(t=>t.stop())}
 });
 if(encoded.bytes.length<1000)throw Error('Recorded mix is empty');
 fs.writeFileSync('reference-output/audio-mix.webm',Buffer.from(encoded.bytes));
 console.log('Captured actual mixed audio bytes',encoded.bytes.length,encoded.type);

 await page.screenshot({path:'reference-output/close-up.jpg',type:'jpeg',quality:86,timeout:60000});
 const shot=await diagnostics();console.log('Real captured frame',JSON.stringify(shot));
 await page.waitForFunction(()=>document.body.dataset.courtTrees?.startsWith('ready:'),{},{timeout:60000});
 await page.screenshot({path:'reference-output/court.jpg',type:'jpeg',quality:86,timeout:60000});
 await page.waitForFunction(()=>document.body.dataset.prologueShot==='2',{},{timeout:120000});
 await page.screenshot({path:'reference-output/portrait.jpg',type:'jpeg',quality:86,timeout:60000});
 // Measure the running pose and actual step events, not just asset readiness.
 await page.waitForFunction(()=>document.body.dataset.prologueShot==='4',{},{timeout:180000});
 await page.screenshot({path:'reference-output/running.jpg',type:'jpeg',quality:86,timeout:60000});
 fs.writeFileSync('reference-output/initial-motion.json',JSON.stringify(await diagnostics(),null,2));
 await page.waitForFunction(()=>{try{return JSON.parse(document.body.dataset.heroGround).steps>0}catch(e){return false}},{},{timeout:60000});
 const motion=await diagnostics();
 console.log('Motion and audio evidence',JSON.stringify({ground:motion.heroGround,foley:motion.courtFoley,run:motion.castRun,audio:motion.courtAudio}));
 fs.writeFileSync('reference-output/motion.json',JSON.stringify(motion,null,2));
 if(!JSON.parse(motion.courtFoley||'{}').step)throw Error('No contact-triggered footstep sound');
 await page.waitForFunction(()=>{try{const c=JSON.parse(document.body.dataset.cinematicCamera||'null');return c?.take===11&&c.composition==='both'&&c.visible?.hero&&c.visible?.friend&&c.inFrame?.hero&&c.inFrame?.friend}catch(e){return false}},{},{timeout:120000});
 const samples=await page.evaluate(()=>window.__cameraSamples);
 fs.writeFileSync('reference-output/camera-timing.json',JSON.stringify(samples,null,2));
 const twoShot=samples.filter(v=>v.take===11&&v.visible?.hero&&v.visible?.friend&&v.composition==='both');
 if(!twoShot.some(v=>v.inFrame?.hero&&v.inFrame?.friend))throw Error('Two-shot failed to frame both visible actors');
 if(![0,1,2].every(t=>samples.some(v=>v.take===t)))throw Error('Missing camera coverage');
 const portrait=samples.filter(v=>v.take===2);
 if(!portrait.length||!portrait.every(v=>Number.isFinite(v.angular)&&Number.isFinite(v.speed)))throw Error('Invalid camera trajectory');
 const data=await diagnostics();fs.writeFileSync('reference-output/diagnostics.json',JSON.stringify({pre,shot,data,logs},null,2));
 if(pre.castVariant!=='urban'||pre.castAssets!=='ready:2'||pre.heroHoodie!=='fitted'||JSON.parse(pre.hoodieFit).details!==4)throw Error('Reference wardrobe not fully active: '+JSON.stringify(pre));
 if(data.heroActor!=='castHero'||!data.courtTrees.startsWith('ready:'))throw Error('Reference assets not actually rendered');
}finally{fs.writeFileSync('reference-output/logs.json',JSON.stringify(logs,null,2));await page.close();await browser.close()}
