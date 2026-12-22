// Render actual Jerry and mallet meshes in headless Chromium at six authored poses.
import {chromium} from 'playwright';
import {PNG} from 'pngjs';
import sharp from 'sharp';
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const dir='artifacts/v64-mallet';fs.mkdirSync(dir,{recursive:true});
const server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{stdio:'ignore'});
let browser;
function different(a,b){let count=0;assert.equal(a.width,b.width);for(let i=0;i<a.data.length;i+=4)if(Math.abs(a.data[i]-b.data[i])+Math.abs(a.data[i+1]-b.data[i+1])+Math.abs(a.data[i+2]-b.data[i+2])>45)count++;return count;}
try{
 await new Promise(r=>setTimeout(r,1200));
 browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--no-sandbox']});
 const page=await browser.newPage({viewport:{width:650,height:480},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.goto('http://127.0.0.1:8765/?qa-mallet-64=1',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>Boolean(window.__malletQA),null,{timeout:65000});
 await page.evaluate(()=>window.__malletQA.start());
 await page.waitForTimeout(550);
 const attacks=await page.evaluate(()=>window.__malletQA.attacks);
 assert.equal(attacks.length,6);
 const screenshots=[],metrics=[],phases=[.20,.48,.72,.86];
 for(let i=0;i<6;i++){
   const shots=[];
   for(const p of phases){
    await page.evaluate(({i,p})=>window.__malletQA.pose(i,p),{i,p});
    await page.waitForTimeout(120);
    const state=await page.evaluate(()=>window.__malletQA.snapshot());
    assert.equal(state.visible,true);
    console.log('V64_FRAME '+JSON.stringify({attack:i,progress:p,state}));assert(Number.isFinite(state.headClearance)&&state.headClearance>.055,'Barrel too close to Jerry torso: '+attacks[i].name+' '+p+' '+state.headClearance);
    assert(state.pawDistance<.014,'Prop separated from paw: '+attacks[i].name+' '+p+' '+state.pawDistance);
    const bytes=await page.screenshot({path:dir+'/attack-'+i+'-'+String(p)+'.png'});
    shots.push({bytes,png:PNG.sync.read(bytes),state});
   }
   const movement=different(shots[0].png,shots[2].png);
   assert(movement>1000,attacks[i].name+' pose not visually distinct between windup and impact');
   metrics.push({name:attacks[i].name,movement,pawDistance:Math.max(...shots.map(x=>x.state.pawDistance)),minClearance:Math.min(...shots.map(x=>x.state.headClearance))});
   screenshots.push(shots[2].bytes);
   console.log('MALLET_ATTACK '+JSON.stringify(metrics.at(-1)));
 }
 assert.equal(new Set(screenshots.map(b=>crypto.createHash('sha256').update(b).digest('hex'))).size,6,'Attack poses identical');
 const tiles=[];for(let i=0;i<6;i++)tiles.push({input:await sharp(screenshots[i]).resize(320,236).jpeg({quality:58}).toBuffer(),left:(i%3)*320,top:Math.floor(i/3)*236});
 const sheet=await sharp({create:{width:960,height:472,channels:3,background:'#121212'}}).composite(tiles).jpeg({quality:48,mozjpeg:true}).toBuffer();
 fs.writeFileSync(dir+'/contact-sheet.jpg',sheet);
 console.log('V64_CONTACT_SHEET_BASE64='+sheet.toString('base64'));
 assert.equal(errors.length,0,'Browser errors: '+errors.join(' | '));
 console.log('V64_BROWSER_TEST_PASS 6 attacks and '+(6*phases.length)+' rendered snapshots');
}finally{await browser?.close();server.kill('SIGTERM');}
