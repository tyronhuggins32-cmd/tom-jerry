// V64: six hand-authored fictional slapstick attacks for Jerry's new mallet.
// Pose samples are deterministic so rendered visual QA can inspect every frame.
export const JERRY_MALLET_ATTACKS=[
 {name:'Sky-high bonk',duration:730,frames:[
  [0,{}],
  [.19,{ax:-2.90,az:.48,ex:-.3,hx:-.18,bx:.17,by:-.16,kL:.28,kR:.18,sz:.89,sy:1.12,face:.62,tail:.7,wr:-.28}],
  [.37,{ax:-2.95,az:.65,ex:-.42,hx:-.24,bx:.28,by:-.28,kL:.55,kR:.28,sz:.84,sy:1.19,face:.95,tail:.9,wr:-.42}],
  [.54,{ax:-.76,az:.65,ex:-1.12,hx:.25,bx:-.25,by:.22,kL:.95,kR:.55,sz:1.19,sy:.78,face:1,tail:-.62,wr:1.15}],
  [.75,{ax:-.92,az:.73,ex:-.88,hx:.18,bx:-.1,kL:.46,kR:.22,sz:1.10,sy:.91,face:.5,tail:-.2,wr:.58}],
  [1,{}]]},
 {name:'Sideways sweep',duration:700,frames:[
  [0,{}],
  [.20,{ax:-1.20,az:1.30,ex:-.45,hz:-.16,by:-.42,bz:-.16,lL:-.37,lR:.42,sz:.94,sy:1.08,face:.7,tail:.7,wr:-.90}],
  [.40,{ax:-1.35,az:1.52,ex:-.30,hz:-.30,by:-.67,bz:-.24,lL:-.46,lR:.55,face:1,tail:.88,wr:-1.1}],
  [.56,{ax:-1.6,az:-.20,ex:-1.1,hz:.25,by:.75,bz:.24,lL:.56,lR:-.35,sz:1.14,sy:.87,face:1,tail:-.85,wr:.78}],
  [.75,{ax:-1.35,az:.55,ex:-.75,by:.25,hz:.12,face:.55,wr:.30}],
  [1,{}]]},
 {name:'Reverse backhand',duration:730,frames:[
  [0,{}],
  [.21,{ax:-1.65,az:-.38,ex:-1.18,hz:.16,by:.60,bz:.13,lL:.25,lR:-.38,sz:.92,sy:1.11,face:.55,tail:-.65,wr:.95}],
  [.39,{ax:-1.80,az:-.55,ex:-.95,hz:.22,by:.82,bz:.25,face:.88,tail:-.9,wr:1.30}],
  [.57,{ax:-1.42,az:1.14,ex:-.40,hz:-.34,by:-.66,bz:-.21,lL:-.4,lR:.52,sz:1.21,sy:.81,face:.9,tail:.86,wr:-.85}],
  [.78,{ax:-1.25,az:.69,ex:-.78,by:-.20,face:.45,wr:-.33}],
  [1,{}]]},
 {name:'Rising upper-bonk',duration:740,frames:[
  [0,{}],
  [.21,{ax:.30,az:.85,ex:-.50,bx:.30,hx:.20,by:.16,lL:-.65,lR:-.38,kL:1.12,kR:.85,sz:1.28,sy:.71,face:.72,tail:.46,wr:1.30}],
  [.40,{ax:.48,az:.95,ex:-.33,bx:.45,hx:.35,kL:1.25,kR:1.05,sz:1.36,sy:.69,face:1,wr:1.42}],
  [.58,{ax:-2.55,az:.55,ex:-.55,bx:-.23,hx:-.22,by:-.24,lL:.60,lR:.27,kL:.12,kR:.16,sz:.88,sy:1.22,face:.8,tail:-.65,wr:-.70}],
  [.78,{ax:-1.92,az:.62,ex:-.95,hx:-.05,sz:.95,sy:1.09,face:.35,wr:-.18}],
  [1,{}]]},
 {name:'Twisting roundhouse',duration:850,frames:[
  [0,{}],
  [.19,{ax:-1.05,az:.95,ex:-.8,by:-.95,bz:-.29,hz:-.26,lL:-.46,lR:.55,kR:.32,face:.74,tail:1.12,wr:-1.15}],
  [.38,{ax:-2.10,az:1.2,ex:-.5,by:-1.20,bz:-.31,hz:.37,lL:-.73,lR:.75,kR:.45,sz:.94,sy:1.11,face:1,tail:1.2,wr:-1.0}],
  [.57,{ax:-1.15,az:-.15,ex:-.92,by:1.05,bz:.24,hz:-.43,lL:.62,lR:-.40,kL:.45,sz:1.14,sy:.86,face:1,tail:-1.25,wr:.95}],
  [.77,{ax:-.85,az:.75,ex:-.80,by:.35,hz:-.10,lL:.22,lR:.06,face:.60,wr:.48}],
  [1,{}]]},
 {name:'Spring-loaded finale',duration:900,frames:[
  [0,{}],
  [.19,{ax:-.70,az:.54,ex:-.90,fx:-1.35,fz:-.30,bx:.44,hx:.32,lL:-.55,lR:-.55,kL:1.05,kR:1.05,sz:1.39,sy:.67,face:.65,tail:.40,wr:.5}],
  [.41,{ax:-2.86,az:.60,ex:-.29,fx:-2.20,fz:-.45,bx:.26,hx:-.18,lL:.40,lR:.31,kL:.58,kR:.58,sz:.89,sy:1.17,face:1,tail:.9,wr:-.55}],
  [.59,{ax:-.59,az:.68,ex:-1.26,fx:-1.70,fz:-.30,bx:-.33,hx:.27,lL:.68,lR:.54,kL:.91,kR:.85,sz:1.34,sy:.70,face:1,tail:-1.1,wr:1.40}],
  [.78,{ax:-1.14,az:.65,ex:-.85,fx:-.75,fz:-.25,bx:-.10,sz:1.10,sy:.93,face:.53,wr:.36}],
  [1,{}]]}
];
const base={ax:-.67,az:.55,ex:-.90,fx:-.26,fz:-.13,hx:0,hz:0,bx:0,by:0,bz:0,lL:0,lR:0,kL:0,kR:0,sz:1,sy:1,face:0,tail:0,wr:0};
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const ease=t=>t*t*(3-2*t);
export function sampleJerryMalletPose(index,progress){
 const attack=JERRY_MALLET_ATTACKS[((index%6)+6)%6];
 const t=clamp(progress,0,1),frames=attack.frames;
 let i=0;while(i<frames.length-2&&t>frames[i+1][0])i++;
 const [t0,p0]=frames[i],[t1,p1]=frames[i+1];
 const w=ease(clamp((t-t0)/(t1-t0),0,1)),out={};
 for(const key of Object.keys(base))out[key]=(p0[key]??base[key])*(1-w)+(p1[key]??base[key])*w;
 return out;
}
export function applyJerryMalletPose(root,mode,dt,poseMouth){
 const d=root.userData,st=d.motion,active=Boolean(d.malletAttackActive);
 if(!d.malletEquipped || ['climb','mantle','parkour','parkourLand'].includes(mode))return;
 const idle=mode==='run'?2:mode==='walk'?1:0;
 const att=active?sampleJerryMalletPose(d.malletAttackIndex||0,d.malletAttackProgress||0):base;
 const envelope=active?clamp(Math.min((d.malletAttackProgress||0)/.13,(1-(d.malletAttackProgress||0))/.20),0,1):0;
 const pose={...base};
 const carryX=[-.45,-.78,-1.24][idle],carryZ=[.52,.63,.58][idle];
 pose.ax=carryX+(att.ax-base.ax)*envelope;pose.az=carryZ+(att.az-base.az)*envelope;
 pose.ex=[-.80,-.95,-1.1][idle]+(att.ex-base.ex)*envelope;
 for(const key of Object.keys(base))if(!['ax','az','ex'].includes(key))pose[key]=base[key]+(att[key]-base[key])*envelope;
 const blend=st.malletBlend=1-Math.exp(-Math.max(.00001,dt)*13);
 const lerp=(obj,axis,target)=>obj.rotation[axis]+=(target-obj.rotation[axis])*blend;
 lerp(d.arms[1],'x',pose.ax);lerp(d.arms[1],'z',pose.az);
 lerp(d.elbows[1],'x',pose.ex);
 lerp(d.arms[0],'x',pose.fx);lerp(d.arms[0],'z',pose.fz);
 lerp(d.body,'x',pose.bx);lerp(d.body,'y',pose.by);lerp(d.body,'z',pose.bz);
 lerp(d.head,'x',pose.hx);lerp(d.head,'z',pose.hz);
 lerp(d.legs[0],'x',pose.lL);lerp(d.legs[1],'x',pose.lR);
 lerp(d.knees[0],'x',pose.kL);lerp(d.knees[1],'x',pose.kR);
 lerp(d.tailPivot,'y',pose.tail);
 // Squash only the torso: protect the camera and planted root from scale changes.
 d.body.scale.set(pose.sz,pose.sy,1+(1-pose.sz)*.2);
 // Keep the prop attached to the real animated paw pivot. Never manually orbit its world position.
 if(d.malletProp){
   d.malletProp.position.set(0,-.105,.025);
   d.malletProp.rotation.set(.20+pose.wr,0,-.37);
   d.malletProp.scale.setScalar(1.06);
 }
 if(active){
   poseMouth(d.mouthRig,clamp(.10+pose.face*.75,0,1),1+.12*pose.face);
   for(let i=0;i<d.ears.length;i++)d.ears[i].rotation.z=(i===0?1:-1)*(.28+.17*pose.face);
   for(const eye of d.eyes)eye.scale.y=1-.16*pose.face;
 }
}
