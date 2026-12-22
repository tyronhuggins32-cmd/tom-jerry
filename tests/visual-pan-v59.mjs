// Browser-level visual smoke test: actual WebGL frames, controls and armory integration.
import { chromium } from "playwright";
import { PNG } from "pngjs";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
const dir="artifacts/v59-pan";fs.mkdirSync(dir,{recursive:true});
const server=spawn("python3",["-m","http.server","8765","--bind","127.0.0.1"],{stdio:"ignore"});
let browser;
function diff(a,b){assert.equal(a.width,b.width);assert.equal(a.height,b.height);let n=0;for(let i=0;i<a.data.length;i+=4){if(Math.abs(a.data[i]-b.data[i])+Math.abs(a.data[i+1]-b.data[i+1])+Math.abs(a.data[i+2]-b.data[i+2])>45)n++;}return n;}
try{
 await new Promise(r=>setTimeout(r,1200));
 browser=await chromium.launch({headless:true,args:["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--no-sandbox"]});
 const page=await browser.newPage({viewport:{width:560,height:368},deviceScaleFactor:1});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 page.on("console",m=>{if(m.type()==="error")errors.push("console: "+m.text());});
 await page.goto("http://127.0.0.1:8765/?qa-pan-59=1",{waitUntil:"domcontentloaded"});
 console.log("V59_BROWSER_PAGE_LOADED");await page.waitForFunction(()=>Boolean(window.__panQA),null,{timeout:65000});console.log("V59_GAME_READY");
 const attacks=await page.evaluate(()=>window.__panQA.attacks);
 assert.equal(attacks.length,8,"Must render eight unique attacks");
 await page.evaluate(()=>window.__panQA.start());console.log("V59_DEMO_STARTED");
 await page.waitForTimeout(350);
 const captures=[],metrics=[];
 async function grab(i,p){
  await page.evaluate(({i,p})=>window.__panQA.pose(i,p),{i,p});
  await page.waitForTimeout(95);
  const state=await page.evaluate(()=>window.__panQA.snapshot());
  assert.equal(state.panVisible,true,"Pan should render during attack");
  assert.equal(state.gripped,true,"Pan must remain within Tom's grip range");
  const name="attack-"+(i+1)+"-"+String(p).replace(".","_")+".png";
  const buffer=await page.screenshot({path:path.join(dir,name),timeout:15000});
  return {buffer,png:PNG.sync.read(buffer),state};
 }
 const reference=await grab(0,1);
 const strikes=[];
 for(let i=0;i<8;i++){
  const wind=await grab(i,.24),strike=await grab(i,.49),recover=await grab(i,.73);
  const moved=diff(wind.png,strike.png),recovered=diff(strike.png,recover.png),distinct=diff(reference.png,strike.png);
  metrics.push({attack:attacks[i].name,moved,recovered,distinct,sha:crypto.createHash("sha256").update(strike.buffer).digest("hex").slice(0,12)});
  console.log("PAN_ATTACK_FRAME "+JSON.stringify(metrics.at(-1)));
  assert(moved>80,attacks[i].name+" has no visible anticipation-to-strike change");
  assert(recovered>80,attacks[i].name+" has no visible follow-through");
  assert(distinct>100,attacks[i].name+" visually matches idle");
  captures.push(strike.buffer);
 }
 const unique=new Set(metrics.map(x=>x.sha));assert.equal(unique.size,8,"All strikes must look distinct");
 const tiles=[];
 for(let i=0;i<8;i++)tiles.push({input:await sharp(captures[i]).resize(260,171).jpeg({quality:55}).toBuffer(),left:(i%4)*260,top:Math.floor(i/4)*171});
 const contact=await sharp({create:{width:1040,height:342,channels:3,background:"#151821"}}).composite(tiles).jpeg({quality:49,mozjpeg:true}).toBuffer();
 fs.writeFileSync(path.join(dir,"contact-sheet.jpg"),contact);
 console.log("V59_CONTACT_SHEET_BASE64="+contact.toString("base64"));
 console.log("BROWSER_TEST_PASS eight distinctly rendered attacks; screenshot count="+(8*3+1));
 assert(!errors.length,"Browser errors: "+errors.join("\n"));
}finally{if(browser)await browser.close();server.kill("SIGTERM");}
