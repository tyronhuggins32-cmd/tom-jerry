// Jerry reference-inspired character mesh, designed for the Three.js scene.
// Forward is +Z. All coordinates are local to the character root.
// The model's independent shoulder, hip, tail and jaw pivots are animation-ready.
export function createJerryModel(THREE) {
  const root=new THREE.Group(); root.name="Jerry | reference 3D character";
  const material=(hex,roughness=.78)=>new THREE.MeshStandardMaterial({color:hex,roughness});
  const brown=material(0xd88905), lightBrown=material(0xe0980b), cream=material(0xffebc1);
  const pink=material(0xffa9bb), rose=material(0xf36e9e), black=material(0x17110f,.46);
  const white=material(0xffffff,.4), tongue=material(0xed3990), mouth=material(0x211019);
  const highlight=new THREE.MeshBasicMaterial({color:0xffffff});
  const sphere=(p,name,x,y,z,a,b,c,mat)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),mat);o.name=name;o.position.set(x,y,z);o.scale.set(a,b,c);o.castShadow=true;o.receiveShadow=true;p.add(o);return o};
  const curve=(p,name,points,r,mat)=>{const path=new THREE.CatmullRomCurve3(points.map(q=>new THREE.Vector3(...q)));const o=new THREE.Mesh(new THREE.TubeGeometry(path,36,r,8,false),mat);o.name=name;o.castShadow=true;p.add(o);return o};
  const ellipsoid=sphere;
  // Large, distinctive, slightly top-heavy cartoon head with a tapering jaw.
  ellipsoid(root,"golden torso",0,.61,-.08,.30,.405,.235,brown);
  ellipsoid(root,"cream chest and belly",0,.635,.133,.215,.315,.087,cream);
  ellipsoid(root,"upper chest",0,.86,-.005,.27,.25,.24,brown);
  ellipsoid(root,"rounded cheek-heavy skull",0,1.185,.025,.405,.37,.305,brown);
  ellipsoid(root,"crown",0,1.39,-.055,.345,.225,.268,lightBrown);
  ellipsoid(root,"left round cheek",-.292,1.035,.18,.175,.182,.173,brown);
  ellipsoid(root,"right round cheek",.292,1.035,.18,.175,.182,.173,brown);
  // Thin disk-like ears: one huge pink ear and a smaller far ear, following
  // the asymmetric 3/4 view in the supplied cartoon reference.
  const ears=[], eyes=[];
  for(const side of [-1,1]) {
    const e=new THREE.Group();e.name=side<0?"left ear pivot":"right ear pivot";
    e.position.set(side*(side<0?.40:.36),1.46,-.09);e.rotation.z=-side*(side<0?.24:.15);root.add(e);ears.push(e);
    const size=side<0?1:.75;
    ellipsoid(e,"outer ochre ear",side*.105,.095,-.012,.29*size,.355*size,.095,brown);
    ellipsoid(e,"pink inner ear",side*.110,.085,.075,.232*size,.290*size,.021,pink);
    ellipsoid(e,"inner ear shadow",side*.132,-.005,.095,.113*size,.115*size,.013,rose);
  }
  // Eye whites are long, upright and slightly angled. Eyelashes are actual curves.
  for(const side of [-1,1]) {
    const x=side*.177;
    const eyeGroup=new THREE.Group();root.add(eyeGroup);eyes.push(eyeGroup);
    const eye=ellipsoid(eyeGroup,"tall eye white",x,1.320,.282,.107,.175,.065,white);eye.rotation.z=-side*.10;
    ellipsoid(eyeGroup,"dark pupil",x+side*.020,1.239,.342,.042,.091,.020,black);
    ellipsoid(eyeGroup,"eye catchlight",x+side*.004,1.290,.361,.014,.022,.007,highlight);
    for(let i=0;i<2;i++) curve(root,"eyelash",[[x+side*.044,1.488,.30],[x+side*(.085+i*.055),1.535+i*.015,.29],[x+side*(.124+i*.064),1.575+i*.025,.24]],.007,black);
  }
  // Wide muzzle lifted off the face and a real open dark mouth cavity.
  ellipsoid(root,"left cream muzzle",-.143,1.086,.326,.187,.116,.138,cream);
  ellipsoid(root,"right cream muzzle",.143,1.086,.326,.187,.116,.138,cream);
  ellipsoid(root,"cream lower chin",0,.898,.258,.178,.132,.101,cream);
  ellipsoid(root,"open smiling mouth",0,.930,.345,.145,.173,.034,mouth);
  ellipsoid(root,"lower lip rim",0,.795,.308,.140,.053,.061,cream);
  ellipsoid(root,"pink tongue",.017,.866,.382,.075,.066,.011,tongue);
  ellipsoid(root,"black nose",0,1.128,.479,.076,.054,.047,black);
  ellipsoid(root,"nose reflection",-.023,1.146,.512,.015,.009,.009,highlight);
  // Smile corners sit high, giving Jerry his characteristic delighted expression.
  for(const side of [-1,1]) {
    curve(root,"smile corner",[[side*.132,1.026,.409],[side*.171,.990,.396],[side*.166,.944,.365]],.012,black);
    for(let i=0;i<3;i++) {
      const y=1.072+(i-1)*.042;
      curve(root,"long thin whisker",[[side*.24,y,.363],[side*.41,y+(i-1)*.016,.40],[side*(.67+.03*i),y+(i-1)*.072,.33]],.004,black);
    }
  }
  for(const i of [-1,1])curve(root,"forehead fur tuft",[[i*.06,1.557,-.02],[i*.12,1.62,-.02],[i*.17,1.65,-.05]],.013,brown);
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
  eyes[i].scale.y=1-.94*blink;eyes[i].position.y=1.32*(1-eyes[i].scale.y);
 }
 tailPivot.rotation.y=Math.sin(phase*.5-.7)*(.12+.24*r)*b*tailScale+Math.sin(time*2)*.08;
 tailPivot.rotation.x=Math.sin(phase-.8)*.08*b;
 body.position.set(Math.sin(phase)*.025*b*sway,.39+(.012-.012*Math.cos(phase*2))*b,0);
 body.rotation.set((lean+.10*r)*b,Math.sin(phase)*.045*b*sway,-Math.sin(phase)*.035*b*sway-state.turn*.035*b);
 root.position.y=jumpHeight;
}
