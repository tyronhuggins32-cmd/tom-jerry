// Jerry's V64 slapstick mallet choreography. Each attack is a distinct five-pose performance.
// Attacks are authored locally on the existing articulated mouse rig, without changing hit rules.
export const JERRY_MALLET_ATTACKS=[
 {name:"Overhead Wham",duration:520,frames:[
  [0,{}],[.19,{armX:-2.85,armZ:-.42,elbow:-.16,offX:-1.4,offZ:-.46,bodyX:-.20,bodyZ:-.18,headX:.28,headZ:.15,sy:.91,sx:1.10,legL:-.22,legR:.30,ears:.40,open:.38,propZ:-.12}],
  [.52,{armX:-3.08,armZ:-.68,elbow:-.20,offX:-.95,bodyX:-.35,headX:.22,sy:.87,sx:1.13,legL:-.33,legR:.43,ears:.48,open:.70,propZ:-.08}],
  [.70,{armX:-.20,armZ:-.70,elbow:-.10,offX:.5,offZ:.52,bodyX:.48,bodyZ:.28,headX:-.38,headZ:-.22,sy:1.24,sx:.82,legL:.47,legR:-.42,ears:-.45,open:.98,propZ:.45}],
  [.86,{armX:-.98,armZ:-.55,elbow:-.67,offX:.1,bodyX:.16,headX:-.20,sy:1.04,sx:.98,open:.42}], [1,{}]]},
 {name:"Sideways Swoosh",duration:490,frames:[
  [0,{}],[.19,{armX:-1.52,armZ:1.13,elbow:-.45,bodyY:.54,bodyZ:-.34,headZ:.27,offX:.38,offZ:-.85,sy:.91,sx:1.09,legL:.40,legR:-.38,open:.44,propZ:-.2}],
  [.48,{armX:-1.60,armZ:1.30,elbow:-.22,bodyY:.78,bodyZ:-.42,offX:.58,sy:.92,sx:1.12,ears:.32,open:.72}],
  [.68,{armX:-1.32,armZ:-1.32,elbow:-.28,bodyY:-.76,bodyZ:.31,headZ:-.34,offX:-1.18,offZ:.90,sy:1.16,sx:.86,legL:-.48,legR:.42,ears:-.45,open:1,propZ:.38}],
  [.87,{armX:-.8,armZ:-.65,elbow:-.66,bodyY:-.18,offX:-.25,headZ:-.15,open:.38}], [1,{}]]},
 {name:"Rising Bonk",duration:510,frames:[
  [0,{}],[.22,{armX:.52,armZ:-.83,elbow:-1.36,bodyX:.34,bodyZ:.30,headX:-.22,offX:-.88,offZ:.34,sy:.78,sx:1.17,legL:.56,legR:.50,ears:-.18,open:.32,propZ:.28}],
  [.46,{armX:.65,armZ:-.95,elbow:-1.10,bodyX:.41,bodyZ:.38,headX:-.20,sy:.74,sx:1.23,open:.72}],
  [.68,{armX:-2.65,armZ:-.62,elbow:-.12,bodyX:-.38,bodyZ:-.35,headX:.30,offX:.6,offZ:-.75,sy:1.26,sx:.82,legL:-.50,legR:-.30,ears:.44,open:1,propZ:-.12}],
  [.86,{armX:-1.28,armZ:-.4,elbow:-.48,bodyX:-.12,sy:1.07,sx:.96,open:.50}], [1,{}]]},
 {name:"Windup Twirl",duration:570,frames:[
  [0,{}],[.17,{armX:-1.1,armZ:1.04,elbow:-.75,bodyY:.70,bodyZ:-.28,offX:-.9,offZ:.76,sy:.87,sx:1.12,legL:.38,legR:-.25,open:.39}],
  [.38,{armX:-2.72,armZ:1.18,elbow:-.22,bodyY:1.0,bodyZ:.31,headZ:.22,offX:.32,offZ:-.74,ears:.25,open:.68,propZ:-.22}],
  [.60,{armX:-2.48,armZ:-1.12,elbow:-.24,bodyY:-1.0,bodyZ:-.30,headZ:-.26,offX:-1.1,offZ:.75,sy:1.12,sx:.87,open:.9,propZ:.32}],
  [.79,{armX:-.36,armZ:-.66,elbow:-.18,bodyX:.34,bodyY:-.32,bodyZ:.24,headX:-.35,legL:-.44,legR:.50,ears:-.50,sy:1.20,sx:.80,open:1,propZ:.54}], [1,{}]]},
 {name:"Double-Hand Fakeout",duration:550,frames:[
  [0,{}],[.21,{armX:-2.15,armZ:-.36,elbow:-.28,offX:-2.03,offZ:.32,bodyX:-.18,headX:.18,sy:.96,sx:1.04,ears:.38,open:.30,propZ:-.23}],
  [.42,{armX:-.56,armZ:-1.12,elbow:-.66,offX:-1.80,offZ:.62,bodyX:.24,bodyZ:.3,headZ:-.24,sy:.85,sx:1.12,legL:.27,legR:.34,open:.58}],
  [.70,{armX:-2.57,armZ:-.72,elbow:-.06,offX:-.55,offZ:.78,bodyX:-.30,bodyZ:-.35,headX:.28,sy:1.25,sx:.82,legL:-.43,legR:-.48,ears:-.50,open:1,propZ:.36}],
  [.89,{armX:-1.05,armZ:-.6,elbow:-.74,offX:-.3,sy:1.06,sx:.97,open:.32}], [1,{}]]},
 {name:"Spring-loaded Stomp",duration:580,frames:[
  [0,{}],[.22,{armX:-2.82,armZ:-.50,elbow:-.12,offX:-2.22,offZ:-.65,bodyX:-.28,headX:.3,sy:.79,sx:1.20,legL:.66,legR:.57,ears:.51,open:.42}],
  [.48,{armX:-3.03,armZ:-.72,elbow:-.08,offX:-2.60,bodyX:-.36,bodyY:.20,sy:.74,sx:1.29,legL:.73,legR:.70,open:.65}],
  [.71,{armX:-.21,armZ:-.71,elbow:-.16,offX:.48,offZ:.88,bodyX:.62,bodyY:-.2,bodyZ:.42,headX:-.48,sy:1.35,sx:.74,legL:-.52,legR:-.55,ears:-.66,open:1,propZ:.52}],
  [.88,{armX:-1.15,armZ:-.55,elbow:-.74,offX:-.24,bodyX:.15,sy:1.06,sx:.98,open:.38}], [1,{}]]}
];
const BASE={armX:-.73,armZ:-.68,elbow:-.8,offX:-.2,offZ:-.22,offElbow:0,bodyX:0,bodyY:0,bodyZ:0,headX:0,headZ:0,sy:1,sx:1,legL:0,legR:0,ears:0,open:0,propZ:0};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
export function sampleJerryMalletPose(index,progress){
 const attack=JERRY_MALLET_ATTACKS[((index%6)+6)%6],frames=attack.frames,t=clamp(progress,0,1);
 let k=0;while(k<frames.length-2&&t>frames[k+1][0])k++;
 const [a,first]=frames[k],[b,last]=frames[k+1];
 const u=ease(clamp((t-a)/Math.max(.0001,b-a),0,1)),pose={};
 for(const key in BASE)pose[key]=lerp(first[key]??BASE[key],last[key]??BASE[key],u);
 return pose;
}
export function applyJerryMalletPose(root,index,progress,active=true){
 if(!active)return null;
 const d=root.userData,p=sampleJerryMalletPose(index,progress);
 const {body,head,arms,elbows,legs,ears,mouthRig,armSurfaces}=d;
 // Deliberately broad outer shoulder sweep avoids prop clipping through Jerry's torso.
 arms[1].rotation.x=p.armX; arms[1].rotation.z=Math.min(-1.05,p.armZ);
 elbows[1].rotation.x=p.elbow;
 arms[0].rotation.x=p.offX;arms[0].rotation.z=p.offZ;
 elbows[0].rotation.x=p.offElbow;
 body.rotation.x=p.bodyX;body.rotation.y=p.bodyY;body.rotation.z=p.bodyZ;
 body.scale.set(p.sx,p.sy,1+(1-p.sx)*.14);
 head.rotation.x=p.headX;head.rotation.z=p.headZ;
 legs[0].rotation.x=p.legL;legs[1].rotation.x=p.legR;
 ears[0].rotation.x+=p.ears;ears[1].rotation.x+=p.ears;
 mouthRig.jaw.scale.y=.36+.64*p.open;
 mouthRig.aperture.scale.y=.045+.955*p.open;
 mouthRig.aperture.visible=p.open>.06;
 mouthRig.teeth.visible=p.open>.24;
 mouthRig.tongue.visible=p.open>.33;
 mouthRig.smile.visible=p.open<.08;
 for(const deform of armSurfaces)deform();
 return p;
}
