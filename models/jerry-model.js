// Jerry reference-inspired character mesh, designed for the Three.js scene.
// Forward is +Z. All coordinates are local to the character root.
// The model's independent shoulder, hip, tail and jaw pivots are animation-ready.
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
  const ears=[],eyes=[];
  for(const side of [-1,1]){
    const e=new THREE.Group();e.position.set(side*.30,.20,-.09);e.rotation.z=-side*.40;head.add(e);ears.push(e);
    ellipsoid(e,"large swept ear",side*.15,.07,0,.263,.365,.075,brown);
    ellipsoid(e,"pink ear interior",side*.15,.07,.059,.218,.325,.032,pink);
    const eye=new THREE.Group();eye.position.set(side*.133,.085,.35);eye.rotation.z=side*.13;eye.rotation.y=side*.10;head.add(eye);eyes.push(eye);
    ellipsoid(eye,"tall cartoon eye",0,0,0,.093,.213,.045,white);
    ellipsoid(eye,"low black pupil",-side*.012,-.112,.043,.039,.087,.014,black);
    curve(head,"arched brow",[[side*.045,.29,.29],[side*.10,.35,.27],[side*.20,.31,.25]],.009,black);
    curve(head,"lash",[[side*.15,.26,.35],[side*.19,.32,.33],[side*.18,.37,.30]],.007,black);
  }
  patch(head,"cream lower jaw",p=>{p.moveTo(-.25,-.12);p.bezierCurveTo(-.28,-.25,-.12,-.40,0,-.40);p.bezierCurveTo(.13,-.40,.27,-.24,.25,-.12);p.quadraticCurveTo(0,-.19,-.25,-.12);},cream,.30,.065);
  patch(head,"wide open smile",p=>{p.moveTo(-.17,-.14);p.quadraticCurveTo(0,-.20,.17,-.14);p.bezierCurveTo(.13,-.23,.07,-.35,0,-.35);p.bezierCurveTo(-.09,-.35,-.15,-.23,-.17,-.14);},mouth,.375,.015);
  ellipsoid(head,"pink tongue",-.035,-.29,.401,.063,.047,.012,material(0xe94b91));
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
  // Wedge-like legs and large flat three-toed feet.
  const legs=[], knees=[], ankles=[];
  for(const side of [-1,1]){
    const hip=new THREE.Group();hip.name=side<0?"left hip pivot":"right hip pivot";
    hip.position.set(side*.154,.54,-.045);hip.rotation.z=side*.12;root.add(hip);legs.push(hip);
    ellipsoid(hip,"thigh",side*.025,-.14,0,.122,.235,.105,brown);
    const knee=new THREE.Group();knee.position.set(side*.035,-.255,.015);hip.add(knee);knees.push(knee);
    ellipsoid(knee,"shin",side*.015,-.08,.017,.082,.17,.079,brown);
    const ankle=new THREE.Group();ankle.position.set(side*.048,-.20,.04);knee.add(ankle);ankles.push(ankle);
    ellipsoid(ankle,"mouse foot",0,0,.097,.145,.065,.19,brown);
    for(const side of [-1,1])curve(ankle,"toe crease",[[side*.07,.052,.20],[side*.085,.039,.25],[side*.08,.016,.275]],.006,black);
  }
  const tailPivot=new THREE.Group();tailPivot.name="tail pivot";tailPivot.position.set(0,.48,-.29);root.add(tailPivot);
  const tail=curve(tailPivot,"long sweeping golden tail",[[0,0,0],[-.12,-.11,-.23],[-.36,-.16,-.46],[-.62,-.10,-.68],[-.83,-.02,-.74]],.023,brown);
  const body=new THREE.Group();body.position.y=.39;root.add(body);for(const child of [...root.children])if(child!==body&&!legs.includes(child))body.attach(child);
  const ink=new THREE.MeshBasicMaterial({color:0x26180c,side:THREE.BackSide});
  root.traverse(o=>{if(!o.isMesh||o.material!==brown||o.geometry.type==="BufferGeometry")return;const outline=new THREE.Mesh(o.geometry,ink);outline.scale.setScalar(1.025);o.add(outline);});
  root.userData={armSurfaces,head,body,arms,elbows,legs,knees,ankles,ears,eyes,tail,tailPivot,rigged:true,reference:"Jerry from supplied front-facing image"};
  return root;
}

export const jerryIdleNames=["breathe","look left","look right","look up","look down","ear twitch","double blink","tail flick","head tilt","shoulder shrug","stretch","yawn gesture","scratch cheek","rub nose","wave","hands on hips","listen","curious lean","weight shift","little bow"];
const idlePoses=[[0,0,0,0,0,0,0],[0,-0.55,0,0,0,0,0],[0,0.55,0,0,0,0,0],[-0.25,0,0,0,0,0,0],[0.25,0,0,0,0,0,0],[0,0,0,0,0,0.35,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0.65],[0,0,0.22,0,0,0,0],[0,0,0,-0.35,-0.35,0,0],[-0.15,0,0,-1.4,-1.4,0,0],[-0.18,0,0,-0.7,-0.7,0,0],[0,0.15,0.12,-1.25,0,0,0],[0.12,0,0,0,-1.3,0,0],[0,0,-0.08,-1.5,0,0,0],[0,0,0,-0.45,-0.45,0,0],[0,0.35,-0.15,0,0,0.22,0],[0.18,0,0,-0.2,-0.2,0,0],[0,0,-0.12,0,0,0,0.12],[0.3,0,0,0.2,0.2,0,0]];
export function animateJerry(root,time,mode="idle",jumpHeight=0,speed=0){
 const {armSurfaces,head,body,arms,elbows,legs,knees,ankles,ears,eyes,tailPivot}=root.userData;
 const st=root.userData.motion??={time,phase:0,blend:0,run:0};
 const dt=Math.max(0,Math.min(.05,time-st.time));st.time=time;
 const smooth=(a,b,k)=>a+(b-a)*(1-Math.exp(-k*dt));
 const moving=mode==="walk"||mode==="run";
 st.blend=smooth(st.blend,moving?1:0,7);
 st.run=smooth(st.run,mode==="run"?1:0,4);
 st.hz=smooth(st.hz??0,moving?(1.15+Math.min(1,Math.max(0,speed)/.65)*.65+st.run*.65):0,5);
 st.phase=(st.phase+dt*st.hz*2*Math.PI)%(2*Math.PI);
 const p=st.phase,b=st.blend,r=st.run;
 st.walkClock=(st.walkClock??0)+(moving?dt:0);
 const styles=[[1,.065,.38,.025,.07],[1.12,.085,.48,-.025,.09],[.78,.10,.22,.14,.035],[.92,.045,.27,.06,.045],[1.06,.075,.42,.02,.08]];
 const style=styles[speed<.18?2:Math.floor(st.walkClock/5)%5];
 st.gait??=styles[0].slice();for(let j=0;j<5;j++)st.gait[j]=smooth(st.gait[j],style[j]*(1-r)+styles[0][j]*r,3);
 const [stride,lift,arm,posture,twist]=st.gait;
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
 const u=((q/(2*Math.PI))%1+1)%1,stance=.65-.10*r;
 const swing=u>=stance, f=swing?(u-stance)/(1-stance):u/stance;
 const ease=f*f*(3-2*f);
 const z=(swing?-.10+.20*ease:.10-.20*f)*(1+.35*r)*b*stride;
 const y=-.435+(swing?Math.sin(Math.PI*f)*(lift+.035*r)*b:0);
 const l1=Math.hypot(.255,.015),l2=Math.hypot(.20,.04);
 const d=Math.min(l1+l2-.001,Math.max(.07,Math.hypot(y,z)));
 const bend=Math.acos(Math.max(-1,Math.min(1,(d*d-l1*l1-l2*l2)/(2*l1*l2))));
 const hip=-Math.atan2(z,-y)-Math.atan2(l2*Math.sin(bend),l1+l2*Math.cos(bend))+.083;
 legs[i].rotation.set(hip,0,-side*(.20-.13*b));
 knees[i].rotation.x=bend+.23;
 ankles[i].rotation.x=-hip-knees[i].rotation.x;
 arms[i].rotation.x=Math.cos(q)*(arm+.28*r)*b;
 arms[i].rotation.z=side*(.23-.07*b+.045*r);
 elbows[i].rotation.x=-.12-.40*r-.24*Math.max(0,Math.cos(q))*b;
 ears[i].rotation.x=Math.sin(q-.6)*.018*b-lean*.8; ears[i].rotation.y=lag*.18;
 eyes[i].scale.y=1-.94*Math.pow(Math.max(0,Math.cos(time*1.6)),110);
 }
 body.position.set(Math.sin(p)*.009*b,.39+(.008+.008*r)*(1-Math.cos(2*p))*b,0);
 body.rotation.set((posture+.12*r)*b+lean,Math.sin(p)*twist*b,-Math.sin(p)*.025*b+bank);
 tailPivot.rotation.y=Math.sin(p-.8)*(.08+.06*r)*b+lag;
 tailPivot.rotation.x=Math.cos(p)*.025*b;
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
 body.scale.y=1+.012*Math.sin(time*2)*(1-b);
 body.rotation.z+=(k===18?.10:0)*w;body.rotation.x+=(k===19?.22:k===17?.12:0)*w;
 for(let i=0;i<2;i++){arms[i].rotation.x+=pose[3+i]*w;elbows[i].rotation.x-=(k>=10&&k<=15?.65:0)*w*(pose[3+i]!==0?1:0);ears[i].rotation.x+=pose[5]*w*Math.sin(t*9+i);if(k===6)eyes[i].scale.y*=1-.9*Math.pow(Math.max(0,Math.cos(t*7)),24)*w;}
 if(k===14)arms[0].rotation.z+=Math.sin(t*9)*.25*w;
 if(k===12||k===13)elbows[k===12?0:1].rotation.x-=.22*Math.sin(t*8)*w;
 for(const deform of armSurfaces)deform();
 tailPivot.rotation.y+=pose[6]*w*Math.sin(t*4);
 root.userData.idleAnimation=jerryIdleNames[k];
 root.position.y=jumpHeight;
}
