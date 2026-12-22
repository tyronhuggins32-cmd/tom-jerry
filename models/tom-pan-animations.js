// V59: independently keyed, full-body cartoon frying-pan performances.
// All values below are rig-space radians or offsets. Attacks never move Tom's collision root.
export const PAN_ATTACKS = [
 {name:"Sideways sweep",duration:790,frames:[
  [0.00,{aX:-.68,aZ:.24,eX:.45,fX:-.52,tY:0,face:0}],
  [.23,{aX:-.34,aZ:-1.14,aY:-.42,eX:1.1,fX:.16,fZ:-.28,tY:-.72,tZ:.23,tx:-.07,ty:-.07,sx:1.10,sy:.89,hY:.45,hZ:.24,freeX:-.75,freeZ:.5,lx:.30,lk:.34,rx:-.35,rk:.18,tail:-.5,brow:-.22,eye:.32,mouth:.45}],
  [.43,{aX:-.83,aZ:1.30,aY:.38,eX:.12,fX:-1.16,fZ:.2,tY:.92,tZ:-.28,tx:.09,ty:.07,sx:.91,sy:1.18,hY:-.30,hZ:-.23,freeX:.35,freeZ:-.75,lx:-.48,lk:.18,rx:.45,rk:.52,tail:.63,brow:.32,eye:.62,mouth:1.0}],
  [.65,{aX:-.40,aZ:1.56,aY:.3,eX:.55,fX:-.75,tY:1.03,tZ:-.14,tx:.06,sx:1.06,sy:.95,hY:-.4,freeX:.15,lx:-.23,rx:.26,tail:.7,brow:.10,eye:.20,mouth:.35}],
  [1.0,{}]]},
 {name:"Downward bonk",duration:900,frames:[
  [0.0,{}],
  [.30,{aX:-2.55,aZ:.42,aY:.30,eX:.35,fX:.65,tX:-.30,tZ:-.15,ty:-.16,sx:.91,sy:1.17,hX:-.46,hZ:.18,freeX:-1.06,freeZ:-.3,lx:-.20,lk:.23,rx:.35,rk:.19,tail:.45,brow:-.2,eye:.32,mouth:.42}],
  [.50,{aX:.78,aZ:.38,aY:-.18,eX:.24,fX:-1.36,tX:.56,tZ:.23,ty:-.2,sx:1.24,sy:.76,hX:.36,hZ:-.23,freeX:.82,freeZ:-.4,lx:.42,lk:.58,rx:-.24,rk:.65,tail:-.42,brow:.31,eye:.73,mouth:1.15}],
  [.70,{aX:1.12,aZ:.1,eX:.58,fX:-.94,tX:.29,tZ:.1,sx:1.1,sy:.89,hX:.18,freeX:.5,lx:.27,rx:-.15,tail:-.35,brow:.14,eye:.2,mouth:.4}],
  [1.0,{}]]},
 {name:"Reverse backhand",duration:800,frames:[
  [0,{}],
  [.22,{aX:-.64,aZ:1.42,aY:.28,eX:.96,fX:.12,tY:.83,tZ:-.22,tx:.10,ty:-.04,sx:1.08,sy:.91,hY:-.54,hZ:-.18,freeX:.34,freeZ:-.7,lx:-.4,lk:.18,rx:.46,rk:.3,tail:.62,brow:-.24,eye:.28,mouth:.52}],
  [.43,{aX:-.42,aZ:-1.32,aY:-.2,eX:.18,fX:-.84,tY:-.89,tZ:.32,tx:-.1,ty:.04,sx:.95,sy:1.12,hY:.4,hZ:.32,freeX:-.86,freeZ:.52,lx:.34,lk:.6,rx:-.42,rk:.22,tail:-.68,brow:.35,eye:.62,mouth:1}],
  [.66,{aX:-.17,aZ:-1.5,eX:.45,fX:-.58,tY:-1.06,tZ:.2,sx:1.05,sy:.94,freeX:-.6,lx:.2,rx:-.3,tail:-.74,eye:.22,mouth:.45}],
  [1,{}]]},
 {name:"Rising uppercut",duration:770,frames:[
  [0,{}],
  [.28,{aX:.87,aZ:-.45,aY:-.2,eX:1.18,fX:.24,tX:.4,tZ:.16,ty:-.16,sx:1.22,sy:.72,hX:.42,hZ:.2,freeX:.6,freeZ:.43,lx:.52,lk:.85,rx:-.32,rk:.72,tail:-.24,eye:.4,brow:-.3,mouth:.35}],
  [.47,{aX:-2.28,aZ:.57,aY:.22,eX:.25,fX:-.91,tX:-.36,tZ:-.25,ty:.13,sx:.83,sy:1.26,hX:-.42,hZ:-.16,freeX:-1.15,freeZ:-.52,lx:-.25,lk:.1,rx:.54,rk:.22,tail:.6,eye:.62,brow:.42,mouth:1.14}],
  [.68,{aX:-2.58,aZ:.74,eX:.54,fX:-.4,tX:-.16,ty:.03,sx:.93,sy:1.1,freeX:-.8,lx:-.08,rx:.25,tail:.75,mouth:.48}],
  [1,{}]]},
 {name:"Diagonal chop",duration:840,frames:[
  [0,{}],
  [.26,{aX:-2.28,aZ:-.72,aY:-.25,eX:.82,fX:.48,tY:-.6,tZ:.21,tx:-.06,ty:-.07,sx:1.09,sy:.92,hY:.28,hZ:.25,freeX:-1.0,freeZ:.55,lx:.27,lk:.39,rx:-.32,rk:.23,tail:-.4,brow:-.22,eye:.3,mouth:.55}],
  [.47,{aX:.45,aZ:1.12,aY:.38,eX:.16,fX:-1.32,fZ:-.34,tY:.65,tZ:-.36,tx:.08,ty:.06,sx:.95,sy:1.11,hY:-.42,hZ:-.26,freeX:.75,freeZ:-.54,lx:-.46,lk:.12,rx:.45,rk:.65,tail:.55,brow:.4,eye:.64,mouth:1.06}],
  [.69,{aX:.88,aZ:1.36,eX:.49,fX:-.83,tY:.87,tZ:-.17,sx:1.08,sy:.92,hY:-.2,lx:-.21,rx:.22,tail:.7,eye:.2,mouth:.48}],
  [1,{}]]},
 {name:"Underhand flick",duration:690,frames:[
  [0,{}],
  [.20,{aX:.78,aZ:.26,eX:1.42,fX:.42,tX:.36,tY:-.3,ty:-.07,sx:1.17,sy:.78,hX:.35,freeX:.35,freeZ:.26,lx:.55,lk:.75,rx:-.44,rk:.62,tail:-.46,brow:-.25,eye:.32,mouth:.34}],
  [.40,{aX:-1.4,aZ:.35,aY:.30,eX:.10,fX:-1.48,tX:-.21,tY:.35,ty:.07,sx:.87,sy:1.19,hX:-.30,hZ:.22,freeX:-1.2,freeZ:-.44,lx:-.34,lk:.18,rx:.52,rk:.15,tail:.55,brow:.44,eye:.7,mouth:1.2}],
  [.61,{aX:-1.66,aZ:.42,eX:.42,fX:-.78,tY:.46,tZ:-.13,tx:.04,sx:.93,sy:1.09,freeX:-.45,lx:-.12,rx:.22,tail:.62,eye:.3,mouth:.49}],
  [1,{}]]},
 {name:"Twisting spin",duration:1010,frames:[
  [0,{}],
  [.24,{aX:-2.18,aZ:1.08,aY:.15,eX:.86,fX:.38,tY:1.16,tZ:-.29,tx:.13,ty:-.09,sx:1.12,sy:.9,hY:-.64,hZ:-.15,freeX:.58,freeZ:-.72,lx:-.46,lk:.65,rx:.45,rk:.16,tail:.72,brow:-.25,eye:.36,mouth:.55}],
  [.47,{aX:-.4,aZ:-1.45,aY:-.25,eX:.17,fX:-1.15,tY:-1.32,tZ:.29,tx:-.12,ty:.09,sx:.92,sy:1.19,hY:.7,hZ:.26,freeX:-.96,freeZ:.76,lx:.48,lk:.17,rx:-.42,rk:.65,tail:-.86,brow:.4,eye:.7,mouth:1.12}],
  [.69,{aX:-.24,aZ:1.52,aY:.25,eX:.37,fX:-.68,tY:.95,tZ:-.21,tx:.09,ty:.04,sx:1.08,sy:.92,hY:-.6,freeX:.47,lx:-.3,rx:.26,tail:.84,brow:.25,eye:.32,mouth:.58}],
  [1,{}]]},
 {name:"Windmill finish",duration:1040,frames:[
  [0,{}],
  [.21,{aX:.25,aZ:-1.14,aY:-.4,eX:1.22,fX:.18,tY:-.88,tZ:.23,ty:-.08,sx:1.16,sy:.8,hY:.46,hZ:.23,freeX:.92,freeZ:.5,lx:.62,lk:.74,rx:-.4,rk:.62,tail:-.64,brow:-.24,eye:.34,mouth:.52}],
  [.42,{aX:-2.55,aZ:-.65,aY:.26,eX:.25,fX:-.88,tY:.61,tZ:-.28,ty:.12,sx:.86,sy:1.22,hY:-.43,hZ:-.33,freeX:-1.2,freeZ:-.75,lx:-.42,lk:.1,rx:.44,rk:.2,tail:.61,brow:.39,eye:.68,mouth:1.1}],
  [.60,{aX:-1.14,aZ:1.28,aY:.42,eX:.62,fX:-1.24,tY:1.12,tZ:.19,tx:.10,ty:-.04,sx:1.17,sy:.87,hY:-.5,hZ:.2,freeX:.7,freeZ:-.38,lx:-.12,lk:.62,rx:.48,rk:.29,tail:.82,brow:.31,eye:.6,mouth:1.21}],
  [.79,{aX:.95,aZ:.65,eX:.63,fX:-.85,tY:.5,tZ:.33,ty:-.08,sx:1.12,sy:.88,hX:.4,freeX:.35,lx:.35,lk:.57,rx:-.22,rk:.47,tail:.35,eye:.2,mouth:.48}],
  [1,{}]]}
];
const BASE={aX:-.65,aZ:.22,aY:0,eX:.55,eZ:0,fX:-.6,fZ:0,fY:0,
 freeX:-.24,freeZ:-.12,freeE:.18,tX:0,tY:0,tZ:0,tx:0,ty:0,sx:1,sy:1,
 hX:0,hY:0,hZ:0,eye:0,mouth:0,brow:0,
 lx:0,lk:0,lf:0,rx:0,rk:0,rf:0,tail:0,tailX:0};
const smooth=(t)=>t*t*(3-2*t);
const mix=(a,b,t)=>a+(b-a)*t;
const clamp=(a,b,c)=>Math.max(a,Math.min(b,c));
export function samplePanPose(index,progress){
 const attack=PAN_ATTACKS[((index%8)+8)%8],frames=attack.frames;
 const t=clamp(0,1,progress);
 let i=0;while(i<frames.length-2&&t>frames[i+1][0])i++;
 const [start,left]=frames[i],[end,right]=frames[i+1];
 const u=smooth(clamp(0,1,(t-start)/Math.max(.001,end-start)));
 const result={};
 for(const key in BASE)result[key]=mix(left[key]??BASE[key],right[key]??BASE[key],u);
 return result;
}
function assignR(target,axis,value,weight){target.rotation[axis]=mix(target.rotation[axis],value,weight);}
function assignN(target,axis,value,weight){target.position[axis]=mix(target.position[axis],value,weight);}
export function animatePanAttack(THREE,tom,pan,scene,index,progress,active,timeSeconds,held=true){
 const d=tom.userData,arm=d.arms[0],free=d.arms[1];
 const pose=active?samplePanPose(index,progress):BASE;
 // Blend in and out of locomotion, instead of snapping to the first attack pose.
 const envelope=active?Math.min(1,progress/.10,(1-progress)/.19):0;
 const w=clamp(0,1,envelope);
 const handW=held?Math.max(.87,w):0;
 if(held){
  assignR(arm.arm,"x",pose.aX,handW);assignR(arm.arm,"z",Math.min(-.22,pose.aZ),handW);
  assignR(arm.arm,"y",pose.aY,handW);assignR(arm.elbow,"x",pose.eX,handW);
  assignR(arm.elbow,"z",pose.eZ,handW);assignR(arm.fore,"x",pose.fX,handW);
  assignR(arm.fore,"z",pose.fZ,handW);assignR(arm.fore,"y",pose.fY,handW);
 }
 if(w>0){
  assignR(free.arm,"x",pose.freeX,w);assignR(free.arm,"z",pose.freeZ,w);
  assignR(free.elbow,"x",pose.freeE,w);
  assignR(d.torso,"x",pose.tX,w);assignR(d.torso,"y",pose.tY,w);assignR(d.torso,"z",pose.tZ,w);
  assignN(d.torso,"x",pose.tx,w);
  assignN(d.torso,"y",1.18+pose.ty,w);
  d.torso.scale.x=mix(d.torso.scale.x,pose.sx,w);
  d.torso.scale.y=mix(d.torso.scale.y,pose.sy,w);
  d.torso.scale.z=mix(d.torso.scale.z,1+(1-pose.sx)*.16,w);
  assignR(d.head,"x",pose.hX,w);assignR(d.head,"y",pose.hY,w);assignR(d.head,"z",pose.hZ,w);
  assignR(d.neck,"x",-pose.hX*.25,w);
  const [left,right]=d.legs;
  assignR(left.leg,"x",pose.lx,w);assignR(left.knee,"x",pose.lk,w);
  assignR(left.foot,"x",pose.lf,w);assignR(right.leg,"x",pose.rx,w);
  assignR(right.knee,"x",pose.rk,w);assignR(right.foot,"x",pose.rf,w);
  // Keep paw pads close to their old support positions even during the squash frames.
  left.leg.position.y=mix(left.leg.position.y,-.4-pose.ty*.36,w);
  right.leg.position.y=mix(right.leg.position.y,-.4-pose.ty*.36,w);
  d.tailRoot.rotation.y=mix(d.tailRoot.rotation.y,pose.tail,w);
  d.tailRoot.rotation.x=mix(d.tailRoot.rotation.x,pose.tailX,w);
 }
 if(d.attackMouth)d.attackMouth.scale.y=mix(.125,.125*(1+pose.mouth*2.6),w);
 if(d.attackBrows)for(let i=0;i<d.attackBrows.length;i++){
   const brow=d.attackBrows[i],side=i===0?-1:1;
   brow.position.y=.3+pose.brow*.12*w;
   brow.rotation.z=side*(-.2+pose.brow*.9*w);
 }
 for(const eye of d.eyes)eye.scale.y*=1-pose.eye*.66*w;
 for(const part of d.arms)if(part.fingers){
  for(const finger of part.fingers)finger.rotation.x=part===arm&&held?-.33-.18*w:0;
  if(part.thumb)part.thumb.rotation.x=part===arm&&held?-.4-.12*w:0;
 }
 if(!held){if(d.panSwooshes)for(const ring of d.panSwooshes)ring.visible=false;return;}
 // The pan grip remains welded to Tom's paw using its actual world-space transform.
 arm.fore.updateWorldMatrix(true,false);
 const palm=arm.fore.localToWorld(new THREE.Vector3(0,-.49,.12));
 // Orient the cartoon prop away from the torso instead of allowing wrist roll
 // to bury its bowl in the character mesh. Keep the grip point fixed.
 const rotation=arm.fore.getWorldQuaternion(new THREE.Quaternion());
 const original=rotation.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(.12,0,Math.PI)));
 const center=d.torso.getWorldPosition(new THREE.Vector3());
 const outward=palm.clone().sub(center);outward.y*=.45;
 if(outward.lengthSq()<1e-8)outward.set(-1,0,0).applyQuaternion(tom.quaternion);
 outward.normalize();
 const bowlDirection=new THREE.Vector3(-1,0,0).applyQuaternion(original);
 const correction=new THREE.Quaternion().setFromUnitVectors(bowlDirection,outward);
 const corrected=correction.multiply(original);
 pan.quaternion.copy(original).slerp(corrected,.92);
 const gripOffset=new THREE.Vector3(.65,.015,0).multiplyScalar(.43).applyQuaternion(pan.quaternion);
 pan.position.copy(palm).sub(gripOffset);
 if(!d.panSwooshes){
  d.panSwooshes=[];
  for(let i=0;i<3;i++){
   const mesh=new THREE.Mesh(new THREE.TorusGeometry(.105+i*.018,.008-i*.0015,6,36,Math.PI*.82),
    new THREE.MeshBasicMaterial({color:i===0?0xfff4c8:0xffc873,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));
   mesh.name="Tom cartoon swing accent";mesh.renderOrder=24;mesh.visible=false;scene.add(mesh);d.panSwooshes.push(mesh);
  }
 }
 // Smear accents are limited to the striking segment; no trails during anticipation or recovery.
 const impact=active?Math.max(0,Math.sin(Math.PI*clamp(0,1,(progress-.30)/.39))):0;
 for(let i=0;i<d.panSwooshes.length;i++){
  const arc=d.panSwooshes[i];arc.visible=impact>.08;
  arc.material.opacity=(.32-i*.065)*impact;
  arc.position.copy(pan.position);
  arc.position.y+=.035+i*.013;
  arc.quaternion.copy(pan.quaternion);
  arc.rotateX(.6+i*.24);
  arc.scale.setScalar(1+impact*(.28+i*.06));
 }
}
