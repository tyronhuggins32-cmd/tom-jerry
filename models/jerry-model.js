// Jerry reference-inspired character mesh, designed for the Three.js scene.
// Forward is +Z. All coordinates are local to the character root.
// The model's independent shoulder, hip, tail and jaw pivots are animation-ready.
export function createJerryModel(THREE) {
  const root=new THREE.Group(); root.name="Jerry | reference 3D character";
  const material=(hex,roughness=.78)=>new THREE.MeshStandardMaterial({color:hex,roughness});
  const brown=material(0xb87936), lightBrown=material(0xc68b49), cream=material(0xffebc1);
  const pink=material(0xffa9bb), rose=material(0xf36e9e), black=material(0x17110f,.46);
  const white=material(0xffffff,.4), tongue=material(0xed3990), mouth=material(0x211019);
  const highlight=new THREE.MeshBasicMaterial({color:0xffffff});
  const sphere=(p,name,x,y,z,a,b,c,mat)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),mat);o.name=name;o.position.set(x,y,z);o.scale.set(a,b,c);o.castShadow=true;o.receiveShadow=true;p.add(o);return o};
  const curve=(p,name,points,r,mat)=>{const path=new THREE.CatmullRomCurve3(points.map(q=>new THREE.Vector3(...q)));const o=new THREE.Mesh(new THREE.TubeGeometry(path,36,r,8,false),mat);o.name=name;o.castShadow=true;p.add(o);return o};
  const ellipsoid=sphere;
  // Continuous pear-shaped skull, sculpted from a dense sphere.
  ellipsoid(root,"golden torso",0,.60,-.055,.265,.38,.22,brown);
  ellipsoid(root,"cream belly",0,.60,.126,.192,.29,.095,cream);
  const head=new THREE.Group();head.position.set(0,1.22,0);root.add(head);
  const geo=new THREE.SphereGeometry(1,64,48),pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    const width=.365*(1-.13*y+.05*Math.exp(-Math.pow((y+.35)*3,2)));
    pos.setXYZ(i,x*width,y*.40,z*(.30+.035*(1-y))+.025*(1-y));
  }
  geo.computeVertexNormals();const skull=new THREE.Mesh(geo,brown);skull.castShadow=true;head.add(skull);
  const ears=[],eyes=[];
  for(const side of [-1,1]){
    const e=new THREE.Group();e.position.set(side*.315,.20,-.075);e.rotation.z=-side*.27;head.add(e);ears.push(e);
    ellipsoid(e,"rounded ear",side*.13,.085,0,.285,.33,.09,brown);
    ellipsoid(e,"recessed pink ear",side*.13,.085,.066,.232,.273,.035,pink);
    // Local eye pivot is at the actual eye center, not at the character origin.
    const eyeGroup=new THREE.Group();eyeGroup.position.set(side*.116,.105,.292);eyeGroup.rotation.y=side*.13;head.add(eyeGroup);eyes.push(eyeGroup);
    ellipsoid(eyeGroup,"embedded eye white",0,0,0,.108,.168,.052,white);
    ellipsoid(eyeGroup,"oval black pupil",-side*.015,-.032,.045,.047,.088,.018,black);
    ellipsoid(eyeGroup,"pupil glint",-side*.025,.005,.061,.012,.021,.006,highlight);
    curve(head,"expressive eyebrow",[[side*.055,.292,.23],[side*.125,.322,.245],[side*.21,.295,.205]],.013,black);
  }
  // Broad cream muzzle follows the lower face rather than projecting as two balls.
  ellipsoid(head,"continuous cream muzzle",0,-.137,.267,.285,.167,.115,cream);
  ellipsoid(head,"left muzzle contour",-.105,-.108,.31,.155,.098,.082,cream);
  ellipsoid(head,"right muzzle contour",.105,-.108,.31,.155,.098,.082,cream);
  ellipsoid(head,"smiling mouth",0,-.225,.333,.115,.083,.023,mouth);
  ellipsoid(head,"tongue",0,-.259,.354,.055,.028,.009,tongue);
  ellipsoid(head,"small black nose",0,-.092,.405,.064,.043,.042,black);
  ellipsoid(head,"nose glint",-.018,-.077,.439,.012,.008,.006,highlight);
  for(const side of [-1,1]){
    curve(head,"smile line",[[0,-.17,.38],[side*.13,-.20,.365],[side*.22,-.135,.32]],.008,black);
    for(let i=0;i<3;i++){const y=-.115+(i-1)*.033;curve(head,"whisker",[[side*.19,y,.34],[side*.33,y+(i-1)*.018,.32],[side*.48,y+(i-1)*.05,.27]],.0035,black);}
  }
  for(let i=0;i<3;i++)curve(head,"crown tuft",[[0,.365,-.035],[.045+i*.035,.423,-.04],[.075+i*.035,.437-i*.012,-.075]],.012,brown);
  // Articulated outstretched arms, with individually visible fingers.
  const arms=[], elbows=[];
  for(const side of [-1,1]){
    const pivot=new THREE.Group();pivot.name=side<0?"left arm pivot":"right arm pivot";
    pivot.position.set(side*.265,.878,.015);pivot.rotation.z=-side*.91;root.add(pivot);arms.push(pivot);
    ellipsoid(pivot,"upper arm",side*.025,-.155,.015,.105,.231,.094,brown);
    const elbow=new THREE.Group();elbow.position.set(side*.025,-.28,.015);pivot.add(elbow);elbows.push(elbow);
    ellipsoid(elbow,"forearm",0,-.080,.016,.084,.16,.080,brown);
    ellipsoid(elbow,"open palm",-side*.010,-.215,.030,.12,.092,.066,brown);
    for(let k=0;k<3;k++){
      const finger=ellipsoid(elbow,"finger "+k,side*((k-1)*.070-.025),-.291+(k===1?-.035:0),.065,.033,.084,.037,brown);
      finger.rotation.z=side*(k-1)*.18;
    }
    ellipsoid(elbow,"thumb",side*.105,-.235,.079,.043,.075,.042,brown);
  }
  // Wedge-like legs and large flat three-toed feet.
  const legs=[], knees=[], ankles=[];
  for(const side of [-1,1]){
    const hip=new THREE.Group();hip.name=side<0?"left hip pivot":"right hip pivot";
    hip.position.set(side*.154,.39,-.045);hip.rotation.z=side*.12;root.add(hip);legs.push(hip);
    ellipsoid(hip,"thigh",side*.025,-.126,0,.133,.183,.127,brown);
    const knee=new THREE.Group();knee.position.set(side*.035,-.18,.015);hip.add(knee);knees.push(knee);
    ellipsoid(knee,"shin",side*.015,-.045,.017,.102,.123,.094,brown);
    const ankle=new THREE.Group();ankle.position.set(side*.048,-.123,.04);knee.add(ankle);ankles.push(ankle);
    ellipsoid(ankle,"mouse foot",0,0,.097,.170,.087,.215,brown);
    for(let k=0;k<3;k++)ellipsoid(ankle,"rounded toe",(k-1)*.087,-.007,.276,.057,.045,.075,brown);
  }
  const tailPivot=new THREE.Group();tailPivot.name="tail pivot";tailPivot.position.set(0,.48,-.29);root.add(tailPivot);
  const tail=curve(tailPivot,"long sweeping golden tail",[[0,0,0],[-.12,-.11,-.23],[-.36,-.16,-.46],[-.62,-.10,-.68],[-.83,-.02,-.74]],.023,brown);
  const body=new THREE.Group();body.position.y=.39;root.add(body);for(const child of [...root.children])if(child!==body&&!legs.includes(child))body.attach(child);
  root.userData={body,arms,elbows,legs,knees,ankles,ears,eyes,tail,tailPivot,rigged:true,reference:"Jerry from supplied front-facing image"};
  return root;
}

// stride, lift, arm swing, lean, sway, stance, elbow, tail
const walkStyles={
 casual:[1,1,1,.035,1,.64,.25,1],
 stroll:[.82,.72,.65,-.025,.8,.70,.12,.7],
 brisk:[1.12,1.15,1.2,.10,.85,.60,.35,1.1],
 curious:[.88,1.25,.75,.07,1.25,.68,.42,1.2],
 jaunty:[1.06,1.35,1.15,-.035,1.45,.62,.32,1.4],
 cautious:[.68,.85,.45,.12,.55,.74,.50,.55],
 turning:[.75,1.05,.65,.06,1.1,.69,.38,.85]
};
export function animateJerry(root,time,mode="idle",jumpHeight=0,speed=0){
 const {body,arms,elbows,legs,knees,ankles,ears,eyes,tailPivot}=root.userData;
 const state=root.userData.motion||(root.userData.motion={time,phase:0,blend:0,run:0});
 const dt=Math.max(0,Math.min(.05,time-state.time));state.time=time;
 const moving=mode==="walk"||mode==="run", running=mode==="run";
 const damp=(a,b,k)=>a+(b-a)*(1-Math.exp(-k*dt));
 state.blend=damp(state.blend,moving?1:0,10);
 state.run=damp(state.run,running?1:0,7);
 const b=state.blend,r=state.run;
 const yaw=root.rotation.y,turn=Math.atan2(Math.sin(yaw-(state.yaw??yaw)),Math.cos(yaw-(state.yaw??yaw)))/Math.max(dt,.001);
 state.yaw=yaw;state.turn=damp(state.turn??0,Math.max(-3,Math.min(3,turn)),8);
 state.styleClock=(state.styleClock??0)+(mode==="walk"?dt:0);
 if(!state.flavor||state.styleClock>state.nextFlavor){
  const choices=["casual","curious","jaunty","stroll"];
  state.flavor=choices[Math.floor(Math.random()*choices.length)];
  state.nextFlavor=state.styleClock+2.5+Math.random()*3;
 }
 const style=Math.abs(state.turn)>1.3?"turning":speed<1.4?"cautious":speed>4.5?"brisk":state.flavor;
 const target=walkStyles[style];state.profile??=walkStyles.casual.slice();
 for(let j=0;j<8;j++)state.profile[j]=damp(state.profile[j],target[j]*(1-r)+walkStyles.casual[j]*r,3.5);
 const [stride,liftScale,armScale,lean,sway,stanceBase,elbow,tailScale]=state.profile;
 root.userData.walkStyle=style;
 if(moving)state.phase+=dt*Math.min(32,speed/((.54+.22*r)*stride*root.scale.x)*Math.PI*2);
 const phase=state.phase;
 for(let i=0;i<2;i++){
  const side=i===0?-1:1,p=phase+i*Math.PI,w=Math.sin(p),lift=Math.max(0,Math.cos(p));
  const q=((p/(2*Math.PI))%1+1)%1, stance=stanceBase-.13*r;
  const u=q<stance?q/stance:(q-stance)/(1-stance);
  const z=(q<stance?.15-.30*u:-.15+.30*u*u*(3-2*u))*b*stride;
  const y=-.27+(q<stance?0:Math.sin(Math.PI*u)*(.085+.075*r)*b*liftScale);
  const L1=Math.hypot(.18,.015),L2=Math.hypot(.123,.04);
  const d=Math.min(L1+L2-.002,Math.max(Math.abs(L1-L2)+.002,Math.hypot(y,z+.035)));
  const bend=Math.acos(Math.max(-1,Math.min(1,(d*d-L1*L1-L2*L2)/(2*L1*L2))));
  const hip=-Math.atan2(z+.035,-y)-Math.atan2(L2*Math.sin(bend),L1+L2*Math.cos(bend))+.083;
  const knee=bend+.23;
  arms[i].rotation.x=Math.cos(p)*(.37+.32*r)*b*armScale;
  arms[i].rotation.z=-side*(.13+.08*b)+Math.sin(time*2+i)*.025;
  elbows[i].rotation.x=-(.18+b*(elbow+.55*r)+Math.max(0,-w)*.25*b);
  legs[i].rotation.set(hip,0,side*.035);
  knees[i].rotation.x=knee;
  ankles[i].rotation.x=-hip-knee+(q<stance?Math.max(0,u-.78)/.22*.22:-Math.sin(Math.PI*u)*.18)*b;
  ears[i].rotation.x=Math.sin(phase-.5+i)*(.035+.08*r)*b+Math.sin(time*2+i)*.015;
  if(mode==="jump"){arms[i].rotation.x=-.85;elbows[i].rotation.x=-.65;legs[i].rotation.x=-.35; knees[i].rotation.x=.85;ankles[i].rotation.x=-.25;}
  const blink=Math.pow(Math.max(0,Math.cos(time*1.6)),110);
  eyes[i].scale.y=1-.94*blink;eyes[i].position.y=.105;
 }
 tailPivot.rotation.y=Math.sin(phase*.5-.7)*(.12+.24*r)*b*tailScale+Math.sin(time*2)*.08;
 tailPivot.rotation.x=Math.sin(phase-.8)*.08*b;
 body.position.set(Math.sin(phase)*.025*b*sway,.39+(.012-.012*Math.cos(phase*2))*b,0);
 body.rotation.set((lean+.10*r)*b,Math.sin(phase)*.045*b*sway,-Math.sin(phase)*.035*b*sway-state.turn*.035*b);
 root.position.y=jumpHeight;
}
