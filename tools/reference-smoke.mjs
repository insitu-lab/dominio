import {chromium} from 'playwright';
import fs from 'node:fs';
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const page=await browser.newPage({viewport:{width:960,height:540},deviceScaleFactor:1.25,isMobile:true,hasTouch:true});
const logs=[];page.on('console',m=>{if(['warning','error'].includes(m.type()))logs.push(m.text())});page.on('pageerror',e=>logs.push(String(e)));
fs.mkdirSync('reference-output',{recursive:true});
const diagnostics=async()=>await page.evaluate(()=>({title:document.title,...document.body.dataset}));
try{
 await page.goto('http://127.0.0.1:8765/?cast=1&hoodie=1',{waitUntil:'domcontentloaded',timeout:90000});
 await page.locator('#studioPlay').click({timeout:90000});await page.locator('#entryAccept').click({timeout:90000});
 await page.locator('#loading').waitFor({state:'detached',timeout:90000});
 await page.waitForFunction(()=>/^(ready|fallback|disabled)/.test(document.body.dataset.castAssets||''),{},{timeout:150000});
 const pre=await diagnostics();console.log('Cast and hoodie',JSON.stringify(pre));
 await page.locator('#start').click({timeout:30000});
 await page.waitForFunction(()=>document.body.dataset.prologueShot==='1',{},{timeout:120000});
 await page.screenshot({path:'reference-output/close-up.jpg',type:'jpeg',quality:86,timeout:60000});
 const shot=await diagnostics();console.log('Real captured frame',JSON.stringify(shot));
 await page.waitForFunction(()=>document.body.dataset.courtTrees?.startsWith('ready:'),{},{timeout:60000});
 await page.screenshot({path:'reference-output/court.jpg',type:'jpeg',quality:86,timeout:60000});
 const data=await diagnostics();fs.writeFileSync('reference-output/diagnostics.json',JSON.stringify({pre,shot,data,logs},null,2));
 if(pre.castVariant!=='urban'||pre.castAssets!=='ready:2'||pre.heroHoodie!=='fitted'||JSON.parse(pre.hoodieFit).details!==4)throw Error('Reference wardrobe not fully active: '+JSON.stringify(pre));
 if(data.heroActor!=='castHero'||!data.courtTrees.startsWith('ready:'))throw Error('Reference assets not actually rendered');
}finally{fs.writeFileSync('reference-output/logs.json',JSON.stringify(logs,null,2));await browser.close()}
