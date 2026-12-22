// V64 real-browser WebGL QA: six mallet attacks, paw grip, silhouette and visual differences.
import { chromium } from "playwright";
import { PNG } from "pngjs";
import sharp from "sharp";
import fs from "node:fs";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
const dir="artifacts/v64-mallet";fs.mkdirSync(dir,{recursive:true});
const server=spawn("python3",["-m","http.server","8765","--bind","127.0.0.1"],{stdio:"ignore"});
let browser;
const pixelDifference=(a,b)=>{let n=0;assert.equal(a.width,b.width);assert.equal(a.height,b.height);for(let i=0;i<a.data.length;i+=4)if(Math.abs(a.data[i]-b.data[i])+Math.abs(a.data[i+1]-b.data[i+1])+Math.abs(a.data[i+2]-b.data[i+2])>48)n++;return n;};
try{
 await new Promise(r=>setTimeout(r,1200));
 browser=await chromium.launch({headless:true,args:["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--no-sandbox"]});
 const page=await browser.newPage({viewport:{width:720,height:500},deviceScaleFactor:1});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")errors.push("console: "+m.text())});
 await page.goto("http://127.0.0.1:8765/?qa-mallet-64=1",{waitUntil:"domcontentloaded"});
 await page.waitForFunction(()=>Boolean(window.__malletQA),null,{timeout:75000});
 const attacks=await page.evaluate(()=>window.__malletQA.attacks);
 assert.equal(attacks.length,6,"Six attack animations required");
 await page.evaluate(()=>window.__malletQA.start());
 await page.waitForTimeout(400);
 const metrics=[],tiles=[],strikeImages=[];
 for(let i=0;i<6;i++){
  const frames=[];
  for(const p of [.28,.58,.82]){
   await page.evaluate(({i,p})=>window.__malletQA.pose(i,p),{i,p});
   await page.waitForTimeout(160);
   const state=await page.evaluate(()=>window.__malletQA.snapshot());
   assert(state.visible,"Held mallet hidden: "+attacks[i].name);
   assert(state.pawDistance<.012,"Mallet grip detached from Jerry's paw: "+JSON.stringify(state));
   assert(state.headClearance>.035,"Mallet barrel intersects Jerry: "+JSON.stringify(state));
   const frame=await page.screenshot({path:dir+"/attack-"+(i+1)+"-"+p+".png",timeout:15000});
   frames.push(PNG.sync.read(frame));
   if(p===.58)strikeImages.push(frame);
  }
  const before=pixelDifference(frames[0],frames[1]),after=pixelDifference(frames[1],frames[2]);
  assert(before>120,"No readable anticipation to strike: "+attacks[i].name);
  assert(after>120,"No readable recovery: "+attacks[i].name);
  metrics.push({attack:attacks[i].name,before,after});
 }
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)assert(pixelDifference(PNG.sync.read(strikeImages[i]),PNG.sync.read(strikeImages[j]))>90,"Two mallet attack variants indistinguishable: "+attacks[i].name+"/"+attacks[j].name);
 for(let i=0;i<6;i++)tiles.push({input:await sharp(strikeImages[i]).resize(300,208).jpeg({quality:56}).toBuffer(),left:(i%3)*300,top:Math.floor(i/3)*208});
 const contact=await sharp({create:{width:900,height:416,channels:3,background:"#1a1b22"}}).composite(tiles).jpeg({quality:52}).toBuffer();
 fs.writeFileSync(dir+"/contact-sheet.jpg",contact);
 console.log("V64_METRICS "+JSON.stringify(metrics));
 console.log("V64_CONTACT_SHEET_BASE64="+contact.toString("base64"));
 assert(!errors.length,"Browser errors: "+errors.join(" | "));
 console.log("V64_RENDER_PASS six visible attacks, 18 screenshots, paw grip and head clearance verified");
}finally{if(browser)await browser.close();server.kill("SIGTERM");}
