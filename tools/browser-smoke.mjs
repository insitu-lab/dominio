import { chromium } from 'playwright';
import fs from 'node:fs';
const browser = await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const page = await browser.newPage({viewport:{width:960,height:540},deviceScaleFactor:1,hasTouch:true,isMobile:true});
const errors=[],warnings=[],failed=[];
page.on('pageerror',e=>errors.push(String(e)));
page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')warnings.push(m.text().slice(0,500))});
page.on('requestfailed',r=>failed.push({url:r.url(),reason:r.failure()?.errorText}));
fs.mkdirSync('smoke-output',{recursive:true});
try {
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded',timeout:90000});
 await page.locator('#studioPlay').click({timeout:90000});
 await page.locator('#entryAccept').click({timeout:90000});
 await page.locator('#loading').waitFor({state:'detached',timeout:120000});
 await page.waitForFunction(()=>document.body.dataset.characterAssets==='ready:5'||document.body.dataset.characterAssets==='ready:4'||document.body.dataset.characterAssets==='fallback',{},{timeout:120000});
 await page.waitForFunction(()=>document.body.dataset.vehicleAssets==='ready:3'||document.body.dataset.vehicleAssets==='fallback',{},{timeout:120000});
 const version=await page.evaluate(()=>document.title.match(/·\s*(\d+(?:\.\d+)+)/)?.[1]);
 if(await page.locator('.menuBuild').textContent()!==version)throw Error('Menu version differs from document');
 await page.screenshot({path:'smoke-output/menu.png'});
 await page.locator('#start').click({timeout:30000});
 await page.locator('#storySkip').click({timeout:30000});
 await page.waitForFunction(()=>Number(document.body.dataset.detailedVehicles)>0&&Number(document.body.dataset.detailedPeople)>0,{},{timeout:60000});
 await page.waitForTimeout(1000);
 await page.screenshot({path:'smoke-output/gameplay.png'});
 const state=await page.evaluate(()=>({title:document.title,characterAssets:document.body.dataset.characterAssets,vehicleAssets:document.body.dataset.vehicleAssets,detailedPeople:document.body.dataset.detailedPeople,detailedVehicles:document.body.dataset.detailedVehicles,canvas:[document.getElementById('world').width,document.getElementById('world').height]}));
 console.log(JSON.stringify(state));
 if(state.characterAssets!=='ready:5'||state.vehicleAssets!=='ready:3'||Number(state.detailedPeople)<1||Number(state.detailedVehicles)<1||!state.canvas[0]||errors.length)throw Error('Smoke check failed: '+JSON.stringify({state,errors}));
 const save=()=>page.evaluate(()=>{window.dispatchEvent(new Event('pagehide'));return JSON.parse(localStorage.getItem('dominio-nova-era-1'));});
 const before=await save();
 await page.keyboard.down('w');
 try { await page.waitForTimeout(3500); } finally { await page.keyboard.up('w'); }
 const after=await save();
 const movement=Math.hypot(after.position[0]-before.position[0],after.position[1]-before.position[1]);
 console.log(JSON.stringify({before:before.position,after:after.position,movement}));
 if(movement<.15||before.wealth!==after.wealth||errors.length)throw Error('Movement/persistence smoke failed');
 await page.screenshot({path:'smoke-output/walking.png'});
} finally {
 fs.writeFileSync('smoke-output/diagnostics.json',JSON.stringify({errors,warnings,failed},null,2));
 await browser.close();
}
