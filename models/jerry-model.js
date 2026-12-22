// Jerry reference-inspired character mesh, designed for the Three.js scene.
// Forward is +Z. All coordinates are local to the character root.
// The model's independent shoulder, hip, tail and jaw pivots are animation-ready.
const LEG_UPPER=.275,LEG_LOWER=.190;
function poseMouseMouth(rig,open,wide){
 const a=Math.max(0,Math.min(1,open));
 rig.open=a;
 rig.jaw.scale.set(1+.05*a,.36+.64*a,1);
 rig.aperture.scale.set(wide,.045+.955*a,1);
 rig.aperture.visible=a>.045;
 rig.teeth.visible=a>.24;
 rig.jaw.position.y=-.145-.045*a;
 rig.smile.position.y=.012*(wide-1);
 rig.smile.visible=a<.10;
 rig.smile.scale.x=wide;
 rig.tongue.visible=a>.33;
}
export function createJerryModel(THREE) {
  const root=new THREE.Group(); root.name="Jerry | reference 3D character";
  const material=(hex,roughness=.78)=>new THREE.MeshToonMaterial({color:hex,emissive:hex,emissiveIntensity:.28});
  const brown=material(0xc17b09), lightBrown=material(0xc68b49), cream=material(0xffedbd);
  const pink=material(0xffa8bf), rose=material(0xf36e9e), black=material(0x17110f,.46);
  const white=material(0xffffff,.4), tongue=material(0xe86c65), mouth=material(0x211019);
  const highlight=new THREE.MeshBasicMaterial({color:0xffffff});
  const sphere=(p,name,x,y,z,a,b,c,mat)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),mat);o.name=name;o.position.set(x,y,z);o.scale.set(a,b,c);o.castShadow=true;o.receiveShadow=true;p.add(o);return o};
  const curve=(p,name,points,r,mat)=>{const path=new THREE.CatmullRomCurve3(points.map(q=>new THREE.Vector3(...q)));const o=new THREE.Mesh(new THREE.TubeGeometry(path,36,r,8,false),mat);o.name=name;o.castShadow=true;p.add(o);return o};
  const ellipsoid=sphere;
  // Sculpted silhouette and curved graphic patches, based on the supplied cartoon.
  const torsoGeo=new THREE.SphereGeometry(1,48,32);
  const tp=torsoGeo.attributes.position;
  for(let i=0;i<tp.count;i++){const x=tp.getX(i),y=tp.getY(i),z=tp.getZ(i);tp.setXYZ(i,x*(.27-.065*y),y*.46+.72,z*.19-.035);}
  torsoGeo.computeVertexNormals();root.add(new THREE.Mesh(torsoGeo,brown));
  function patch(parent,name,draw,material,z,depth=.025){
    const sh=new THREE.Shape();draw(sh);const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:3,steps:1,curveSegments:24}),material);mesh.name=name;mesh.position.z=z;parent.add(mesh);return mesh;
  }
  patch(root,"cream chest bib",p=>{p.moveTo(0,.78);p.bezierCurveTo(-.06,.80,-.08,.94,-.13,.86);p.bezierCurveTo(-.18,.70,-.24,.45,-.17,.34);p.bezierCurveTo(-.08,.19,.19,.28,.20,.49);p.bezierCurveTo(.21,.66,.14,.96,.09,.86);p.quadraticCurveTo(.04,.76,0,.78);},cream,.14,.025);
  const bib=root.children[root.children.length-1];bib.position.y=.15;
  const head=new THREE.Group();head.position.set(0,1.42,.02);root.add(head);
  const geo=new THREE.SphereGeometry(1,64,48),pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);pos.setXYZ(i,x*(.39-.10*y+.095*Math.exp(-((y+.38)**2)*12)),y*.425,z*.32+.055*(1-y));}
  geo.computeVertexNormals();head.add(new THREE.Mesh(geo,brown));
  const ears=[],eyes=[],brows=[],pupils=[];
  for(const side of [-1,1]){
    const e=new THREE.Group();e.position.set(side*.30,.20,-.09);e.rotation.z=-side*.40;head.add(e);ears.push(e);
    ellipsoid(e,"large swept ear",side*.15,.07,0,.263,.365,.075,brown);
    ellipsoid(e,"pink ear interior",side*.15,.07,.059,.218,.325,.032,pink);
    const eye=new THREE.Group();eye.position.set(side*.133,.085,.35);eye.rotation.z=side*.13;eye.rotation.y=side*.10;head.add(eye);eyes.push(eye);
    ellipsoid(eye,"tall cartoon eye",0,0,0,.093,.213,.045,white);
    pupils.push(ellipsoid(eye,"low black pupil",-side*.012,-.112,.043,.039,.087,.014,black));
    brows.push(curve(head,"arched brow",[[side*.045,.29,.29],[side*.10,.35,.27],[side*.20,.31,.25]],.009,black));
    curve(head,"lash",[[side*.15,.26,.35],[side*.19,.32,.33],[side*.18,.37,.30]],.007,black);
  }
  // Independent lower jaw and mouth aperture. Resting pose is a small closed smile.
  const jaw=new THREE.Group();jaw.position.set(0,-.145,.30);head.add(jaw);
  patch(jaw,"soft lower jaw",p=>{p.moveTo(-.225,.015);p.bezierCurveTo(-.25,-.09,-.12,-.25,0,-.25);p.bezierCurveTo(.13,-.25,.24,-.09,.225,.015);p.quadraticCurveTo(0,-.04,-.225,.015);},cream,0,.065);
  const aperture=new THREE.Group();aperture.position.set(0,-.184,.386);head.add(aperture);
  patch(aperture,"animated mouth cavity",p=>{p.moveTo(-.16,0);p.quadraticCurveTo(0,-.026,.16,0);p.bezierCurveTo(.13,-.095,.065,-.18,0,-.18);p.bezierCurveTo(-.075,-.18,-.14,-.088,-.16,0);},mouth,0,.015);
  const mouthTongue=ellipsoid(aperture,"animated tongue",-.012,-.136,.025,.069,.037,.012,material(0xe94b91));
  const smile=curve(head,"closed smile",[[-.155,-.185,.407],[-.096,-.207,.419],[0,-.219,.427],[.096,-.207,.419],[.155,-.185,.407]],.008,black);
  const teeth=ellipsoid(aperture,"upper teeth",0,-.022,.026,.105,.022,.012,white);
  const mouthRig={jaw,aperture,smile,tongue:mouthTongue,teeth,open:0};
  poseMouseMouth(mouthRig,0,1);
  ellipsoid(head,"cream muzzle",0,-.12,.365,.20,.085,.10,cream);
  ellipsoid(head,"black nose",0,-.095,.465,.069,.044,.035,black);
  ellipsoid(head,"nose shine",-.018,-.078,.495,.022,.008,.005,highlight);
  for(const side of [-1,1])for(let i=0;i<3;i++)curve(head,"whisker",[[side*.14,-.13,.44],[side*.34,-.12+(i-1)*.05,.38],[side*.55,-.11+(i-1)*.09,.30]],.004,black);
  for(let i=0;i<3;i++)patch(head,"pointed crown fur",p=>{p.moveTo(-.13+i*.06,.35);p.quadraticCurveTo(.05+i*.07,.43,.19+i*.06,.51-i*.04);p.quadraticCurveTo(.09+i*.07,.40,.02+i*.06,.35);},brown,-.015,.045);
  // Continuous tapered arm silhouette, with a flexible elbow and flat cartoon hands.
  const arms=[], elbows=[], armSurfaces=[];
  for(const side of [-1,1]){
    const pivot=new THREE.Group();pivot.name=side<0?"left shoulder":"right shoulder";pivot.position.set(side*.174,1.005,-.020);pivot.rotation.z=side*.23;root.add(pivot);arms.push(pivot);
    const elbow=new THREE.Group();elbow.position.set(0,-.285,0);pivot.add(elbow);elbows.push(elbow);
    const hand=new THREE.Group();hand.position.set(0,-.245,.012);elbow.add(hand);
    ellipsoid(hand,"flattened palm",0,-.045,0,.105,.075,.035,brown);
    for(let k=0;k<3;k++){
      const finger=ellipsoid(hand,"rounded cartoon digit",side*(k-1)*.061,-.105+(k===1?-.012:0),.006,.033,.065,.025,brown);
      finger.rotation.z=side*(k-1)*.28;
    }
    const thumb=ellipsoid(hand,"splayed thumb",-side*.092,-.045,.014,.038,.065,.028,brown);thumb.rotation.z=-side*.68;
    // One deformable surface from shoulder to wrist, no separate ball joints.
    const rings=24,segments=16,positions=new Float32Array((rings+1)*(segments+1)*3),indices=[];
    for(let j=0;j<rings;j++)for(let k=0;k<segments;k++){const n=j*(segments+1)+k;indices.push(n,n+1,n+segments+1,n+1,n+segments+2,n+segments+1);}
    const geometry=new THREE.BufferGeometry();geometry.setAttribute("position",new THREE.BufferAttribute(positions,3));geometry.setIndex(indices);
    const mesh=new THREE.Mesh(geometry,brown);mesh.castShadow=true;mesh.frustumCulled=false;pivot.add(mesh);
    // Follow the actual elbow pivot and wrist, with a rounded shoulder buried in the torso.
    const deform=()=>{
      const angle=elbow.rotation.x, sin=Math.sin(angle),cos=Math.cos(angle);
      const profiles=[[0,.025],[.12,.092],[.30,.086],[.52,.069],[.67,.074],[.83,.067],[1,.046]];
      for(let j=0;j<=rings;j++){
        const t=j/rings, y=.075-.605*t;
        const lower=Math.max(0,-y-.285),blend=Math.min(1,lower/.095);
        const eased=blend*blend*(3-2*blend), bend=angle*eased;
        const cy=y+lower*(1-cos),cz=-lower*sin;
        let radius=.046;
        for(let n=1;n<profiles.length;n++){if(t<=profiles[n][0]){const [a,ra]=profiles[n-1],[b,rb]=profiles[n];const f=(t-a)/(b-a);radius=ra+(rb-ra)*f;break;}}
        for(let k=0;k<=segments;k++){
          const q=k/segments*Math.PI*2, depth=Math.sin(q)*radius*.84;
          geometry.attributes.position.setXYZ(j*(segments+1)+k,Math.cos(q)*radius,cy-depth*Math.sin(bend),cz+depth*Math.cos(bend));
        }
      }
      geometry.attributes.position.needsUpdate=true;geometry.computeVertexNormals();
    };
    deform();armSurfaces.push(deform);
  }
  // Continuous curved legs: embedded hips, fuller thighs, tapered hocks and a single broad foot.
  const legs=[],knees=[],ankles=[],legSurfaces=[];
  for(const side of [-1,1]){
    const hip=new THREE.Group();hip.name=side<0?"left hip":"right hip";
    hip.position.set(side*.136,.52,-.035);root.add(hip);legs.push(hip);
    const knee=new THREE.Group();knee.name="flexible knee";knee.position.set(0,-LEG_UPPER,0);hip.add(knee);knees.push(knee);
    const ankle=new THREE.Group();ankle.name="ankle";ankle.position.set(0,-LEG_LOWER,0);knee.add(ankle);ankles.push(ankle);
    // Custom rounded shoe-like foot: wide front, narrow heel, gently flattened underside.
    const footGeo=new THREE.SphereGeometry(1,40,24),fp=footGeo.attributes.position;
    for(let i=0;i<fp.count;i++){
      const x=fp.getX(i),y=fp.getY(i),z=fp.getZ(i);
      const width=.119+.028*z;
      fp.setXYZ(i,x*width,Math.max(-.057,y*.075+.012),.073+z*.166);
    }
    footGeo.computeVertexNormals();const foot=new THREE.Mesh(footGeo,brown);foot.name="rounded broad foot";foot.castShadow=true;foot.receiveShadow=true;ankle.add(foot);
    for(const toeSide of [-1,1])curve(ankle,"subtle toe seam",[[toeSide*.061,.058,.176],[toeSide*.058,.045,.211],[toeSide*.051,.026,.231]],.0035,black);
    const rings=30,segments=20,positions=new Float32Array((rings+1)*(segments+1)*3),indices=[];
    for(let j=0;j<rings;j++)for(let k=0;k<segments;k++){const n=j*(segments+1)+k;indices.push(n,n+1,n+segments+1,n+1,n+segments+2,n+segments+1);}
    const geometry=new THREE.BufferGeometry();geometry.setAttribute("position",new THREE.BufferAttribute(positions,3));geometry.setIndex(indices);
    const mesh=new THREE.Mesh(geometry,brown);mesh.name="continuous leg";mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false;hip.add(mesh);
    const profile=[[0,.025],[.13,.132],[.28,.125],[.46,.101],[.60,.084],[.76,.080],[.90,.061],[1,.058]];
    const deform=()=>{
      const angle=knee.rotation.x,sin=Math.sin(angle),cos=Math.cos(angle);
      for(let j=0;j<=rings;j++){
        const t=j/rings,y=.085-(.085+LEG_UPPER+LEG_LOWER)*t,lower=Math.max(0,-y-LEG_UPPER);
        const cy=y+lower*(1-cos),cz=-lower*sin;
        const blend=Math.max(0,Math.min(1,(-y-LEG_UPPER+.045)/.09)),tilt=angle*blend*blend*(3-2*blend);
        let radius=.058;
        for(let n=1;n<profile.length;n++){if(t<=profile[n][0]){const [a,ra]=profile[n-1],[b,rb]=profile[n];radius=ra+(rb-ra)*(t-a)/(b-a);break;}}
        for(let k=0;k<=segments;k++){
          const q=k/segments*Math.PI*2,depth=Math.sin(q)*radius*.87;
          geometry.attributes.position.setXYZ(j*(segments+1)+k,Math.cos(q)*radius,cy-depth*Math.sin(tilt),cz+depth*Math.cos(tilt));
        }
      }
      geometry.attributes.position.needsUpdate=true;geometry.computeVertexNormals();
    };
    deform();legSurfaces.push(deform);
  }
  const tailPivot=new THREE.Group();tailPivot.name="tail pivot";tailPivot.position.set(0,.48,-.29);root.add(tailPivot);
  const tail=curve(tailPivot,"long sweeping golden tail",[[0,0,0],[-.12,-.11,-.23],[-.36,-.16,-.46],[-.62,-.10,-.68],[-.83,-.02,-.74]],.023,brown);
  const body=new THREE.Group();body.position.y=.39;root.add(body);for(const child of [...root.children])if(child!==body&&!legs.includes(child))body.attach(child);
  const ink=new THREE.MeshBasicMaterial({color:0x26180c,side:THREE.BackSide});
  root.traverse(o=>{if(!o.isMesh||o.material!==brown||o.geometry.type==="BufferGeometry")return;const outline=new THREE.Mesh(o.geometry,ink);outline.scale.setScalar(1.025);o.add(outline);});
  root.userData={brows,pupils,armSurfaces,legSurfaces,mouthRig,head,body,arms,elbows,legs,knees,ankles,ears,eyes,tail,tailPivot,rigged:true,reference:"Jerry from supplied front-facing image"};
  return root;
}

export const jerryIdleNames=["breathe","look left","look right","look up","look down","ear twitch","double blink","tail flick","head tilt","shoulder shrug","stretch","yawn gesture","scratch cheek","rub nose","wave","hands on hips","listen","curious lean","weight shift","little bow"];
const idlePoses=[[0,0,0,0,0,0,0],[0,-0.55,0,0,0,0,0],[0,0.55,0,0,0,0,0],[-0.25,0,0,0,0,0,0],[0.25,0,0,0,0,0,0],[0,0,0,0,0,0.35,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0.65],[0,0,0.22,0,0,0,0],[0,0,0,-0.35,-0.35,0,0],[-0.15,0,0,-1.4,-1.4,0,0],[-0.18,0,0,-0.7,-0.7,0,0],[0,0.15,0.12,-1.25,0,0,0],[0.12,0,0,0,-1.3,0,0],[0,0,-0.08,-1.5,0,0,0],[0,0,0,-0.45,-0.45,0,0],[0,0.35,-0.15,0,0,0.22,0],[0.18,0,0,-0.2,-0.2,0,0],[0,0,-0.12,0,0,0,0.12],[0.3,0,0,0.2,0.2,0,0]];
export function animateJerry(root,time,mode="idle",jumpHeight=0,speed=0){
 const {armSurfaces,legSurfaces,mouthRig,head,body,arms,elbows,legs,knees,ankles,ears,eyes,tailPivot}=root.userData;
 const st=root.userData.motion??={time,phase:0,blend:0,run:0};
 const dt=Math.max(0,Math.min(.05,time-st.time));st.time=time;
 const smooth=(a,b,k)=>a+(b-a)*(1-Math.exp(-k*dt));
 const moving=mode==="walk"||mode==="run";
 st.blend=smooth(st.blend,moving?1:0,7);
 st.run=smooth(st.run,mode==="run"?1:0,4);
 st.hz=smooth(st.hz??0,moving?(1.05+Math.min(1,Math.max(0,speed)/.65)*.55+st.run*.95):0,5);
 st.phase=(st.phase+dt*st.hz*2*Math.PI)%(2*Math.PI);
 const p=st.phase,b=st.blend,r=st.run;
 st.walkClock=(st.walkClock??0)+(moving?dt:0);
 const names=["Classic strut","Breezy stroll","Shoulder swagger","Quick little steps","Carefree saunter","Tiptoe stroll","Proud parade","Playful bounce","Lazy shuffle","Curious stroll","Sly sneak","Happy skip-step","Hip sway","Brisk walk","Relaxed swing"];
 const styles=[[.92,.065,.38,-.045,.09,1,1],[1,.045,.30,-.06,.07,.8,.8],[.89,.065,.34,-.035,.14,1.35,1.1],[.68,.05,.29,.025,.05,.65,1.3],[1.05,.04,.26,-.07,.08,1.1,.75],[.65,.10,.20,.07,.04,.55,.85],[1.08,.075,.44,-.09,.10,1.1,.95],[.90,.10,.43,-.04,.09,1.05,1.2],[.75,.025,.18,.045,.05,.7,.65],[.82,.06,.25,.04,.10,.9,.9],[.70,.085,.19,.10,.06,.65,.8],[.95,.12,.46,-.03,.12,1.2,1.15],[.86,.055,.32,-.04,.13,1.5,1],[1.12,.065,.48,.025,.08,.75,1.3],[1,.045,.42,-.055,.07,.95,.85]];
 if(st.walkIndex===undefined){st.walkIndex=0;st.walkElapsed=0;st.walkBag=[];}
 if(moving&&r<.3){st.walkElapsed+=dt;if(st.walkElapsed>3.5){if(!st.walkBag.length){st.walkBag=names.map((_,i)=>i).filter(i=>i!==st.walkIndex);for(let i=st.walkBag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[st.walkBag[i],st.walkBag[j]]=[st.walkBag[j],st.walkBag[i]];}}st.walkIndex=st.walkBag.pop();st.walkElapsed=0;}}
 const style=speed<.10?styles[5]:styles[st.walkIndex];
 st.gait??=styles[0].slice();for(let j=0;j<7;j++)st.gait[j]=smooth(st.gait[j],style[j]*(1-r)+styles[0][j]*r,3);
 const [stride,lift,arm,posture,twist,swayGain,tailGain]=st.gait;
 root.userData.walkAnimation=names[st.walkIndex];
 const joy=b*(1-r)*Math.min(1,speed/.24), bounce=(1-Math.cos(2*p-.35))*.5;
 const yaw=root.rotation.y;
 const turn=Math.atan2(Math.sin(yaw-(st.yaw??yaw)),Math.cos(yaw-(st.yaw??yaw)))/Math.max(dt,.001);
 const accel=(speed-(st.speed??speed))/Math.max(dt,.001);
 st.yaw=yaw;st.speed=speed;
 const spring=(key,target)=>{const o=st[key]??(st[key]={x:0,v:0});let remain=dt;while(remain>0){const h=Math.min(remain,1/120);o.v+=(110*(target-o.x)-21*o.v)*h;o.x+=o.v*h;remain-=h;}return o.x;};
 const lean=spring("lean",Math.max(-.09,Math.min(.09,accel*.025)));
 const bank=spring("bank",Math.max(-.10,Math.min(.10,-turn*.018)));
 const lag=spring("tailLag",Math.max(-.32,Math.min(.32,-turn*.06)));
 const squash=spring("squash",Math.max(-.035,Math.min(.035,-accel*.008)));
 head.rotation.set(-lean*.65-posture*.45*b,bank*.35-Math.sin(p)*twist*.45*b,-bank*.55);
 head.scale.set(1-squash*.4,1+squash,1-squash*.4);

 for(let i=0;i<2;i++){
 const side=i?1:-1,q=p+i*Math.PI;
 const u=((q/(2*Math.PI))%1+1)%1,stance=.54+.04*r;
 const swing=u>=stance, f=swing?(u-stance)/(1-stance):u/stance;
 const ease=f*f*(3-2*f);
 // Two-link inverse kinematics: the ankle target stays at sole height during stance.
 const reach=(.145+.018*r)*Math.min(stride,1.12)*b;
 const z=(swing?-1+2*ease:1-2*f)*reach;
 const stepLift=swing?Math.sin(Math.PI*f)*((lift+.035*r)*b+.025*joy):0;
 const hipY=.52-(.037+.010*r)*b+.035*bounce*joy;
 legs[i].position.y=hipY;
 const y=.057+stepLift-hipY;
 const l1=LEG_UPPER,l2=LEG_LOWER;
 const d=Math.min(l1+l2-.0005,Math.max(.07,Math.hypot(y,z)));
 const bend=Math.acos(Math.max(-1,Math.min(1,(d*d-l1*l1-l2*l2)/(2*l1*l2))));
 const hip=-Math.atan2(z,-y)-Math.atan2(l2*Math.sin(bend),l1+l2*Math.cos(bend));
 legs[i].rotation.set(hip,0,0);
 knees[i].rotation.x=bend;
 ankles[i].rotation.set(-hip-bend+(swing?.11*Math.sin(2*Math.PI*f)*b:0),side*.085,0);
 arms[i].rotation.x=Math.cos(q+.22)*(arm+.28*r)*b+.32*Math.cos(q+.22)*joy;
 arms[i].rotation.z=side*(.23-.07*b+.045*r+.055*joy*(1+Math.sin(q)));
 elbows[i].rotation.x=-.12-.40*r-.24*Math.max(0,Math.cos(q))*b-.42*joy*(.5+.5*Math.cos(q+.4));
 ears[i].rotation.x=Math.sin(q-.6)*(.018*b+.065*joy)-lean*.8; ears[i].rotation.y=lag*.18;
 eyes[i].scale.y=1-.94*Math.pow(Math.max(0,Math.cos(time*1.6)),110);
 }
 body.position.set(Math.sin(p)*(.009*b+.013*joy),.39+(.008+.008*r)*(1-Math.cos(2*p))*b+.035*bounce*joy,0);
 body.rotation.set((posture+.12*r)*b+lean,Math.sin(p)*(twist*b+.055*joy),-Math.sin(p)*(.025*b+.065*joy)+bank);
 tailPivot.rotation.y=Math.sin(p-.8)*(.08+.06*r)*b+.15*Math.sin(p-1.2)*joy+lag;
 tailPivot.rotation.x=Math.cos(p-.65)*(.025*b+.12*joy);
 // Side-to-side strut: transfer weight over the planted foot, counter-rotate shoulders.
 const strut=joy, sway=Math.sin(p-.45), roll=.115*sway*strut*swayGain;
 body.position.x+=.035*sway*strut*swayGain;
 body.position.y-=.018*bounce*strut;
 body.rotation.z=bank-roll;
 body.rotation.y=Math.sin(p-.8)*(.10*strut+.07*r*b);
 head.rotation.z+=roll*.72;
 head.rotation.y-=.045*Math.sin(p-.8)*strut;
 for(let i=0;i<2;i++){
  const side=i?1:-1,q=p+i*Math.PI;
  arms[i].rotation.x=Math.cos(q+.22)*(arm+.28*r)*b;
  arms[i].rotation.z=side*(.23-.07*b+.045*r);
  elbows[i].rotation.x=-.12-.40*r-.24*Math.max(0,Math.cos(q))*b;
  legs[i].position.x=side*.136+.018*sway*strut;
  legs[i].rotation.z=side*.035*strut;
  ankles[i].rotation.z=-legs[i].rotation.z;
 }
 // Distinct choreographed poses, not just gait parameter changes.
 const choreo=[
 [0,0,0,0,0,0],[.15,-.15,.12,0,.08,0],[-.45,.45,.35,.12,.15,0],
 [-.65,-.65,.12,.05,.05,.15],[.55,.55,-.18,-.08,.12,0],
 [-.30,-.30,.45,.16,.12,.20],[-.72,.25,.25,-.14,.12,0],
 [-.55,-.55,.30,-.10,.18,.25],[.15,.15,-.10,.15,.08,-.10],
 [-.85,.10,.20,.10,.25,0],[-.50,-.50,.25,.22,.12,.12],
 [-.85,.65,.38,-.08,.22,.35],[.25,-.25,.15,-.04,.35,0],
 [-.30,.30,.05,.12,.05,.05],[.45,.45,.10,-.08,.10,0]];
 st.choreo??=choreo[0].slice();
 for(let j=0;j<6;j++)st.choreo[j]=smooth(st.choreo[j],choreo[st.walkIndex][j],4);
 const [left,right,spread,tilt,rock,hop]=st.choreo, v=joy;
 for(let i=0;i<2;i++){
 const side=i?1:-1,q=p+i*Math.PI;
 arms[i].rotation.x+=(i?right:left)*v;
 arms[i].rotation.z+=side*spread*v;
 elbows[i].rotation.x-=Math.abs(i?right:left)*.75*v;
 const u=((q/(2*Math.PI))%1+1)%1;
 const swing=u>.58, f=swing?(u-.58)/.42:u/.58;
 const z=(swing?-1+2*f*f*(3-2*f):1-2*f)*(.10+.055*stride);
 const h=swing?Math.sin(Math.PI*f)*Math.max(.018,lift+hop*.24):0;
 const y=.057+h-legs[i].position.y;
 const d=Math.min(LEG_UPPER+LEG_LOWER-.001,Math.hypot(y,z));
 const knee=Math.acos(Math.max(-1,Math.min(1,(d*d-LEG_UPPER**2-LEG_LOWER**2)/(2*LEG_UPPER*LEG_LOWER))));
 const hip=-Math.atan2(z,-y)-Math.atan2(LEG_LOWER*Math.sin(knee),LEG_UPPER+LEG_LOWER*Math.cos(knee));
 legs[i].rotation.x+=(hip-legs[i].rotation.x)*v;
 knees[i].rotation.x+=(knee-knees[i].rotation.x)*v;
 ankles[i].rotation.x+=(-hip-knee+(swing?hop*Math.sin(Math.PI*f):0)-ankles[i].rotation.x)*v;
 }
 body.rotation.x+=tilt*v;
 body.rotation.z+=rock*Math.sin(p)*v;
 head.rotation.y+=.22*Math.sin(p*.5)*v*(st.walkIndex===9?1:0);
 head.rotation.x-=tilt*.7*v;
 body.position.y+=Math.max(0,hop)*.08*(1-Math.cos(2*p))*v;
 // Shuffle-bag idle gestures: no repeats until all twenty have played.
 if(!st.idleBag)st.idleBag=[];
 if(moving){st.idleTime=0;st.idleWeight=smooth(st.idleWeight??0,0,12);}
 else {st.idleTime=(st.idleTime??0)+dt;st.idleWeight=smooth(st.idleWeight??0,1,5);}
 if(st.idleIndex===undefined||st.idleTime>3.8){
 if(!st.idleBag.length){st.idleBag=idlePoses.map((_,i)=>i);for(let i=19;i>0;i--){const j=Math.floor(Math.random()*(i+1));[st.idleBag[i],st.idleBag[j]]=[st.idleBag[j],st.idleBag[i]];}}
 st.idleIndex=st.idleBag.pop();st.idleTime=0;
 }
 const t=st.idleTime??0,k=st.idleIndex,pose=idlePoses[k],w=Math.sin(Math.PI*Math.min(1,t/3.8))**2*(st.idleWeight??0)*(1-b);
 head.rotation.x+=pose[0]*w;head.rotation.y+=pose[1]*w;head.rotation.z+=pose[2]*w;
 body.scale.y=1+.012*Math.sin(time*2)*(1-b)+.018*Math.sin(2*p-.4)*joy;
 head.rotation.x-=.035*joy;
 head.rotation.z+=.018*Math.sin(p-.55)*joy;
 body.rotation.z+=(k===18?.10:0)*w;body.rotation.x+=(k===19?.22:k===17?.12:0)*w;
 for(let i=0;i<2;i++){arms[i].rotation.x+=pose[3+i]*w;elbows[i].rotation.x-=(k>=10&&k<=15?.65:0)*w*(pose[3+i]!==0?1:0);ears[i].rotation.x+=pose[5]*w*Math.sin(t*9+i);if(k===6)eyes[i].scale.y*=1-.9*Math.pow(Math.max(0,Math.cos(t*7)),24)*w;}
 if(k===14)arms[0].rotation.z+=Math.sin(t*9)*.25*w;
 if(k===12||k===13)elbows[k===12?0:1].rotation.x-=.22*Math.sin(t*8)*w;
 // Facial poses follow locomotion and the existing idle gestures, with damped transitions.
 const pant=(.21+.12*Math.sin(time*9))*r*b;
 const yawn=k===11?.94*w:0, happy=k===14?.62*w:k===10?.25*w:0;
 const curious=k===16?.42*w:k===17?.20*w:0;
 const faceTime=st.faceTime=(st.faceTime??0)+dt;
 const mood=Math.floor(faceTime/3.7)%5, envelope=Math.sin(Math.PI*(faceTime%3.7)/3.7)**2;
 const chatter=(.24+.20*Math.sin(time*13))*envelope*(mood===2?1:0)*(1-b);
 const grin=.48*envelope*(mood===1?1:0)*(1-b);
 const surprise=.72*envelope*(mood===3?1:0)*(1-b);
 const exertion=(.38+.23*Math.sin(time*10))*r*b;
 const hurt=Math.max(0,(root.userData.hurtUntil??0)-time);
 const desired=Math.max(pant,.12*b*(1+Math.sin(p)),joy*.035,yawn,happy,curious,chatter,grin,surprise,exertion,Math.min(.85,hurt*2));
 for(let i=0;i<2;i++){
  const side=i?1:-1, brow=root.userData.brows[i], pupil=root.userData.pupils[i];
  brow.position.y=smooth(brow.position.y,.055*surprise+.035*curious-.035*r*b-.045*Math.min(1,hurt*3),10);
  brow.rotation.z=smooth(brow.rotation.z,side*(.18*surprise-.14*r*b),8);
  pupil.position.x=smooth(pupil.position.x,-side*.012+.026*Math.sin(time*.85)*(1-b),7);
  pupil.position.y=smooth(pupil.position.y,-.075+.035*Math.sin(time*1.3)*(1-b)+.025*surprise,7);
  eyes[i].scale.y*=Math.max(.12,1-.78*joy*(.88+.12*Math.cos(p))-.22*r*b-.18*Math.min(1,hurt*3));
 }
 head.rotation.z+=.045*Math.sin(time*2)*envelope*(1-b);
 st.mouthOpen=smooth(st.mouthOpen??0,desired,9);
 st.mouthWide=smooth(st.mouthWide??1,1+.42*joy+.25*happy+.32*grin-.25*yawn-.22*surprise-.16*curious,7);
 poseMouseMouth(mouthRig,st.mouthOpen,st.mouthWide);
 // Fast cartoon gallop: paired forelimb reach, hindlimb recovery and airborne extension.
 const g=st.gallop=smooth(st.gallop??0,mode==="run"?1:0,9);
 const gp=st.gallopPhase=((st.gallopPhase??0)+dt*(3.1+Math.min(speed,3.6)*.85)*2*Math.PI*g)%(2*Math.PI);
 const stretch=Math.cos(gp), flight=Math.max(0,Math.sin(gp)), blendPose=(a,b)=>a+(b-a)*g;
 body.rotation.x=blendPose(body.rotation.x,1.08+.08*stretch);
 body.rotation.y*=1-g;body.rotation.z*=1-g;
 body.position.y=blendPose(body.position.y,.22+.085*flight);
 body.position.z=blendPose(body.position.z,-.13+.045*stretch);
 body.scale.y=blendPose(body.scale.y,1+.015*stretch);
 head.rotation.x=blendPose(head.rotation.x,-1.12-.13*stretch);
 head.rotation.z*=1-g;
 for(let i=0;i<2;i++){
 const side=i?1:-1,q=gp+i*.28, fore=Math.sin(q), hind=Math.sin(q+Math.PI*.82);
 arms[i].rotation.x=blendPose(arms[i].rotation.x,-.72+.85*fore);
 arms[i].rotation.z=blendPose(arms[i].rotation.z,side*.10);
 elbows[i].rotation.x=blendPose(elbows[i].rotation.x,-.15-.95*Math.max(0,Math.cos(q)));
 const hipLocal=legs[i].position.clone().set(side*.136,.13,-.035);body.updateMatrix();hipLocal.applyMatrix4(body.matrix);legs[i].position.lerp(hipLocal,g); legs[i].rotation.z*=1-g;
 legs[i].rotation.x=blendPose(legs[i].rotation.x,.35+1.05*hind);
 knees[i].rotation.x=blendPose(knees[i].rotation.x,.38+1.05*Math.max(0,Math.cos(q+Math.PI*.82)));
 ankles[i].rotation.x=blendPose(ankles[i].rotation.x,-legs[i].rotation.x-knees[i].rotation.x+.18*hind);
 ears[i].rotation.x+=g*.20*Math.sin(q-.9);
 }
 tailPivot.rotation.x=blendPose(tailPivot.rotation.x,-.85+.16*Math.sin(gp-.9));
 tailPivot.rotation.y*=1-.78*g;
 {
// Six distinct climbing cycles, with planted grips and a separate ledge pull-up.
 const climb=st.climbBlend=smooth(st.climbBlend??0,mode==="climb"||mode==="mantle"?1:0,14);
 const style=root.userData.climbStyle||0;
 st.climbPhase=(st.climbPhase??0)+dt*Math.min(1.5,Math.max(0,speed))*[13,10,9,12,8,15][style];
 const cp=st.climbPhase, mix=(a,b)=>a+(b-a)*climb;
 const mantle=mode==="mantle",u=root.userData.mantleProgress||0;
 const cycle=(q)=>{const v=((q/(Math.PI*2))%1+1)%1;const a=Math.min(1,v/.22),b=Math.min(1,Math.max(0,(v-.22)/.28));return v<.22?a*a*(3-2*a):v<.50?1-b*b*(3-2*b):0;};
 const pull=style===1||style===4?Math.pow(Math.sin(cp*.5),2):Math.pow(Math.sin(cp),2);
 body.position.x=mix(body.position.x,[.025,.008,.05,.055,.012,.035][style]*Math.sin(cp));
 body.position.y=mix(body.position.y,mantle?.39+.20*Math.sin(Math.PI*u):.34+.085*pull);
 body.position.z=mix(body.position.z,mantle?.18*Math.sin(Math.PI*u):-.025);
 body.rotation.x=mix(body.rotation.x,mantle?1.05*Math.sin(Math.PI*u):[.18,.12,.52,.38,.22,.58][style]);
 body.rotation.y=mix(body.rotation.y,.10*Math.sin(cp));
 body.rotation.z=mix(body.rotation.z,[.08,.025,.12,.17,.04,.13][style]*Math.sin(cp));
 body.scale.y=mix(body.scale.y,1+.045*pull);
 head.rotation.x=mix(head.rotation.x,mantle?-.35:-.20);
 head.rotation.z=mix(head.rotation.z,-.055*Math.sin(cp));
 body.updateMatrix();
 for(let i=0;i<2;i++){
 const side=i?1:-1,phase=cp+(style===1||style===4?i*.30:i*Math.PI),reach=cycle(phase),step=cycle(phase+Math.PI);
 const width=[.40,.14,.75,.62,.34,.52][style],high=[2.25,2.50,1.70,2.05,2.70,1.85][style];
 arms[i].rotation.x=mix(arms[i].rotation.x,mantle?-2.75+2.15*u:-high-.72*reach+.38*pull);
 arms[i].rotation.z=mix(arms[i].rotation.z,side*(width+.20*reach));
 elbows[i].rotation.x=mix(elbows[i].rotation.x,mantle?-.3-1.1*Math.sin(Math.PI*u):-.28-1.05*(1-reach)*pull);
 const hip=legs[i].position.clone().set(side*.136,.13,-.035).applyMatrix4(body.matrix);
 legs[i].position.lerp(hip,climb);
 legs[i].rotation.x=mix(legs[i].rotation.x,mantle?-1.4*Math.sin(Math.PI*u):-[.45,.85,.70,.55,.95,.60][style]-1.05*step);
 legs[i].rotation.z=mix(legs[i].rotation.z,side*([.22,.10,.50,.45,.20,.35][style]+.12*step));
 knees[i].rotation.x=mix(knees[i].rotation.x,.40+1.25*step);
 ankles[i].rotation.x=mix(ankles[i].rotation.x,-.22-.28*step);
 ankles[i].rotation.z=mix(ankles[i].rotation.z,-side*.15);
 }
 tailPivot.rotation.x=mix(tailPivot.rotation.x,.32+.20*Math.sin(cp-.8));
 tailPivot.rotation.y=mix(tailPivot.rotation.y,.25*Math.sin(cp-.9));
 }
// Held prop animation: relaxed carry, cautious walk, energetic sprint.
 if(root.userData.malletEquipped&&mode!=="climb"&&mode!=="mantle"&&mode!=="parkour"&&mode!=="parkourLand"){
 const carry=mode==="run"?2:mode==="walk"?1:0,phase=st.phase||0;
 const blend=st.malletBlend=smooth(st.malletBlend??0,1,12);
 const swing=root.userData.malletSwing||0,arc=swing>0?Math.sin(Math.PI*swing):0;
 const targetX=[-.35,-.72,-1.30][carry]+[.04,.16,.24][carry]*Math.sin(phase)-1.65*arc;
 arms[1].rotation.x+=(targetX-arms[1].rotation.x)*blend;
 arms[1].rotation.z+=([.38,.48,.22][carry]-arms[1].rotation.z)*blend;
 elbows[1].rotation.x+=([-.85,-1.05,-1.25][carry]+.65*arc-elbows[1].rotation.x)*blend;
 body.rotation.y+=.16*arc;head.rotation.z+=.06*Math.sin(phase);if(carry===2){arms[0].rotation.x+=(-.65-arms[0].rotation.x)*.55;body.rotation.x*=.65;}
 }else st.malletBlend=smooth(st.malletBlend??0,0,12);
if(mode==="parkour"||mode==="parkourLand"){
 const u=root.userData.parkourProgress||0,k=root.userData.parkourPose||0,w=Math.sin(Math.PI*u),reach=Math.sin(Math.PI*Math.min(1,u*1.5));
 const profiles=[[.20,2.4,.65,.2],[.15,1.2,.8,.35],[.55,1.8,1.1,.4],[.85,1.5,1.3,.65],[1.05,2.0,1.5,.7],[.12,2.6,.8,.1],[.45,2.1,1.2,.55],[.30,2.7,.7,.2],[.70,1.8,1.4,.45],[.45,.8,1.3,.35]];
 const [pitch,arm,knee,spread]=profiles[k];body.rotation.x=pitch*w;body.position.y=.39-.09*w;head.rotation.x=-pitch*.45*w;
 for(let i=0;i<2;i++){const side=i?1:-1;arms[i].rotation.x=-arm*reach;arms[i].rotation.z=side*(.24+spread*w);elbows[i].rotation.x=-.65*w;legs[i].rotation.x=-knee*w*(i?.75:1);knees[i].rotation.x=knee*w;ankles[i].rotation.x=-.35*w;}tailPivot.rotation.x=-.4*w;
 }
// V65: blend takeoff, airborne tuck, descent and landing into the locomotion rig.
 const jumping=mode==="jump",landing=mode==="jumpLand";
 const jb=st.jumpBlend=smooth(st.jumpBlend??0,jumping||landing?1:0,22);
 if(jb>.001){
 const age=root.userData.jumpAge||0,kind=root.userData.jumpKind||0,v=root.userData.jumpVelocity||0;
 const take=Math.max(0,1-age/.105),rise=Math.max(0,Math.min(1,v/1.5)),fall=Math.max(0,Math.min(1,-v/1.5));
 const impact=landing?Math.sin(Math.PI*Math.min(1,(root.userData.jumpLanding||0)/.18)):0;
 const mix=(a,b)=>a+(b-a)*jb;
 body.rotation.x=mix(body.rotation.x,landing?.30*impact:.12+kind*.12-.22*rise);
 body.position.y=mix(body.position.y,.39-.12*impact-.045*take);
 body.scale.y=mix(body.scale.y,1+.12*rise-.23*impact);
 body.scale.x=mix(body.scale.x,1-.06*rise+.16*impact);
 head.rotation.x=mix(head.rotation.x,-.16*rise+.12*fall);
 for(let i=0;i<2;i++){
 const side=i?1:-1,split=kind===2?side*.48:kind===1?side*.20:0;
 arms[i].rotation.x=mix(arms[i].rotation.x,landing?-.65*impact:-.65-1.05*rise+split);
 arms[i].rotation.z=mix(arms[i].rotation.z,side*(.32+.36*fall));
 elbows[i].rotation.x=mix(elbows[i].rotation.x,-.35-.45*rise);
 legs[i].rotation.x=mix(legs[i].rotation.x,landing?-.55*impact:-.45-.48*(1-rise)+split);
 knees[i].rotation.x=mix(knees[i].rotation.x,landing?1.05*impact:.25+.75*(1-rise)*(1-fall));
 ankles[i].rotation.x=mix(ankles[i].rotation.x,-.25*rise);
 }
 tailPivot.rotation.x=mix(tailPivot.rotation.x,-.48*rise+.35*fall);
 }
for(const deform of armSurfaces)deform();
 for(const deform of legSurfaces)deform();
 tailPivot.rotation.y+=pose[6]*w*Math.sin(t*4);
 // Traveling wave bends the tail progressively from root to tip.
 const tailMesh=root.userData.tail;
 const points=[[0,0,0],[-.12,-.11,-.23],[-.36,-.16,-.46],[-.62,-.10,-.68],[-.83,-.02,-.74]];
 const attr=tailMesh.geometry.attributes.position;
 if(!tailMesh.userData.restPositions)tailMesh.userData.restPositions=attr.array.slice();
 const rest=tailMesh.userData.restPositions;
 for(let j=0;j<attr.count;j++){const x=rest[j*3],y=rest[j*3+1],z=rest[j*3+2],u=Math.min(1,Math.hypot(x,z)/1.11),amp=u*u*b*tailGain;attr.setXYZ(j,x+.12*amp*Math.sin(p-u*3.8),y+.075*amp*Math.sin(p-u*4.6+.7),z-.045*amp*Math.cos(p-u*3.8));}
 attr.needsUpdate=true;tailMesh.geometry.computeVertexNormals();tailMesh.frustumCulled=false;
 root.userData.idleAnimation=jerryIdleNames[k];
 root.position.y=jumpHeight;
}
