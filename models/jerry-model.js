// Jerry reference-inspired character mesh, designed for the Three.js scene.
// Forward is +Z. All coordinates are local to the character root.
// The model's independent shoulder, hip, tail and jaw pivots are animation-ready.
export function createJerryModel(THREE) {
  const root=new THREE.Group(); root.name="Jerry | reference 3D character";
  const material=(hex,roughness=.78)=>new THREE.MeshStandardMaterial({color:hex,roughness});
  const brown=material(0xb97532), lightBrown=material(0xc68b49), cream=material(0xffdf9d);
  const pink=material(0xffa9bb), rose=material(0xf36e9e), black=material(0x17110f,.46);
  const white=material(0xffffff,.4), tongue=material(0xe86c65), mouth=material(0x211019);
  const highlight=new THREE.MeshBasicMaterial({color:0xffffff});
  const sphere=(p,name,x,y,z,a,b,c,mat)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),mat);o.name=name;o.position.set(x,y,z);o.scale.set(a,b,c);o.castShadow=true;o.receiveShadow=true;p.add(o);return o};
  const curve=(p,name,points,r,mat)=>{const path=new THREE.CatmullRomCurve3(points.map(q=>new THREE.Vector3(...q)));const o=new THREE.Mesh(new THREE.TubeGeometry(path,36,r,8,false),mat);o.name=name;o.castShadow=true;p.add(o);return o};
  const ellipsoid=sphere;
  // Continuous pear-shaped skull, sculpted from a dense sphere.
  ellipsoid(root,"golden torso",0,.60,-.055,.275,.40,.22,brown);
  ellipsoid(root,"cream belly",0,.60,.126,.185,.31,.095,cream);
  const head=new THREE.Group();head.position.set(0,1.20,.025);root.add(head);
  const geo=new THREE.SphereGeometry(1,64,48),pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    const width=.375*(1-.18*y+.13*Math.exp(-Math.pow((y+.40)*3,2)));
    pos.setXYZ(i,x*width,y*.43,z*(.30+.045*(1-y))+.025*(1-y));
  }
  geo.computeVertexNormals();const skull=new THREE.Mesh(geo,brown);skull.castShadow=true;head.add(skull);
  const ears=[],eyes=[];
  for(const side of [-1,1]){
    const e=new THREE.Group();e.position.set(side*.32,.19,-.075);e.rotation.z=-side*.27;head.add(e);ears.push(e);
    ellipsoid(e,"rounded ear",side*.13,.085,0,.29,.35,.085,brown);
    ellipsoid(e,"recessed pink ear",side*.13,.085,.066,.235,.29,.035,pink);
    // Local eye pivot is at the actual eye center, not at the character origin.
    const eyeGroup=new THREE.Group();eyeGroup.position.set(side*.115,.095,.325);eyeGroup.rotation.y=side*.13;head.add(eyeGroup);eyes.push(eyeGroup);
    ellipsoid(eyeGroup,"embedded eye white",0,0,0,.108,.19,.062,white);
    ellipsoid(eyeGroup,"oval black pupil",-side*.015,-.055,.055,.042,.10,.018,black);
    ellipsoid(eyeGroup,"pupil glint",-side*.025,.005,.061,.012,.021,.006,highlight);
    curve(head,"expressive eyebrow",[[side*.045,.30,.28],[side*.12,.33,.29],[side*.21,.29,.26]],.013,black);
  }
  // Broad cream muzzle follows the lower face rather than projecting as two balls.
  ellipsoid(head,"continuous cream muzzle",0,-.145,.30,.28,.16,.115,cream);
  ellipsoid(head,"left muzzle contour",-.105,-.108,.31,.145,.085,.082,cream);
  ellipsoid(head,"right muzzle contour",.105,-.108,.31,.155,.098,.082,cream);
  ellipsoid(head,"smiling mouth",0,-.235,.405,.125,.087,.022,mouth);
  ellipsoid(head,"tongue",0,-.27,.426,.065,.028,.009,tongue);
  ellipsoid(head,"small black nose",0,-.10,.445,.067,.048,.045,black);
  ellipsoid(head,"nose glint",-.018,-.085,.483,.012,.008,.006,highlight);
  for(const side of [-1,1]){
    curve(head,"smile line",[[0,-.17,.38],[side*.13,-.20,.365],[side*.22,-.135,.32]],.008,black);
    for(let i=0;i<3;i++){const y=-.115+(i-1)*.033;curve(head,"whisker",[[side*.19,y,.34],[side*.33,y+(i-1)*.018,.32],[side*.48,y+(i-1)*.05,.27]],.0035,black);}
  }
  for(let i=0;i<3;i++)curve(head,"crown tuft",[[0,.365,-.035],[.045+i*.035,.423,-.04],[.075+i*.035,.437-i*.012,-.075]],.012,brown);
  // Continuous tapered arm silhouette, with a flexible elbow and flat cartoon hands.
  const arms=[], elbows=[], armSurfaces=[];
  for(const side of [-1,1]){
    const pivot=new THREE.Group();pivot.position.set(side*.205,.865,.015);root.add(pivot);arms.push(pivot);
    const elbow=new THREE.Group();elbow.position.set(0,-.285,0);pivot.add(elbow);elbows.push(elbow);
    const hand=new THREE.Group();hand.position.set(0,-.245,.012);elbow.add(hand);
    ellipsoid(hand,"flattened palm",0,-.055,0,.112,.105,.048,brown);
    for(let k=0;k<3;k++){
      const finger=ellipsoid(hand,"rounded cartoon digit",side*(k-1)*.061,-.139+(k===1?-.018:0),.006,.039,.082,.034,brown);
      finger.rotation.z=side*(k-1)*.28;
    }
    const thumb=ellipsoid(hand,"splayed thumb",-side*.092,-.065,.014,.046,.082,.038,brown);thumb.rotation.z=-side*.68;
    // One deformable surface from shoulder to wrist, no separate ball joints.
    const rings=24,segments=16,positions=new Float32Array((rings+1)*(segments+1)*3),indices=[];
    for(let j=0;j<rings;j++)for(let k=0;k<segments;k++){const n=j*(segments+1)+k;indices.push(n,n+1,n+segments+1,n+1,n+segments+2,n+segments+1);}
    const geometry=new THREE.BufferGeometry();geometry.setAttribute("position",new THREE.BufferAttribute(positions,3));geometry.setIndex(indices);
    const mesh=new THREE.Mesh(geometry,brown);mesh.castShadow=true;mesh.frustumCulled=false;pivot.add(mesh);
    const deform=()=>{const angle=elbow.rotation.x;for(let j=0;j<=rings;j++){const t=j/rings,y=.07-.60*t;const f=Math.max(0,Math.min(1,(-y-.285)/.245));const blend=f*f*(3-2*f);const cy=y+blend*(.245*(1-Math.cos(angle))),cz=-blend*.245*Math.sin(angle);const radius=(.135*(1-t)+.055*t)*Math.min(1,.35+t*9);for(let k=0;k<=segments;k++){const q=k/segments*Math.PI*2;geometry.attributes.position.setXYZ(j*(segments+1)+k,Math.cos(q)*radius,cy+Math.sin(q)*radius*Math.sin(angle)*blend,cz+Math.sin(q)*radius*.78);}}geometry.attributes.position.needsUpdate=true;geometry.computeVertexNormals();};
    deform();armSurfaces.push(deform);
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
  root.userData={armSurfaces,head,body,arms,elbows,legs,knees,ankles,ears,eyes,tail,tailPivot,rigged:true,reference:"Jerry from supplied front-facing image"};
  return root;
}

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
 const yaw=root.rotation.y;
 const turn=Math.atan2(Math.sin(yaw-(st.yaw??yaw)),Math.cos(yaw-(st.yaw??yaw)))/Math.max(dt,.001);
 const accel=(speed-(st.speed??speed))/Math.max(dt,.001);
 st.yaw=yaw;st.speed=speed;
 const spring=(key,target)=>{const o=st[key]??(st[key]={x:0,v:0});let remain=dt;while(remain>0){const h=Math.min(remain,1/120);o.v+=(110*(target-o.x)-21*o.v)*h;o.x+=o.v*h;remain-=h;}return o.x;};
 const lean=spring("lean",Math.max(-.09,Math.min(.09,accel*.025)));
 const bank=spring("bank",Math.max(-.10,Math.min(.10,-turn*.018)));
 const lag=spring("tailLag",Math.max(-.32,Math.min(.32,-turn*.06)));
 const squash=spring("squash",Math.max(-.035,Math.min(.035,-accel*.008)));
 head.rotation.set(-lean*.65,bank*.35,-bank*.55);
 head.scale.set(1-squash*.4,1+squash,1-squash*.4);

 for(let i=0;i<2;i++){
 const side=i?1:-1,q=p+i*Math.PI;
 const u=((q/(2*Math.PI))%1+1)%1,stance=.65-.10*r;
 const swing=u>=stance, f=swing?(u-stance)/(1-stance):u/stance;
 const ease=f*f*(3-2*f);
 const z=(swing?-.10+.20*ease:.10-.20*f)*(1+.35*r)*b;
 const y=-.292+(swing?Math.sin(Math.PI*f)*(.055+.035*r)*b:0);
 const l1=Math.hypot(.18,.015),l2=Math.hypot(.123,.04);
 const d=Math.min(l1+l2-.001,Math.max(.07,Math.hypot(y,z)));
 const bend=Math.acos(Math.max(-1,Math.min(1,(d*d-l1*l1-l2*l2)/(2*l1*l2))));
 const hip=-Math.atan2(z,-y)-Math.atan2(l2*Math.sin(bend),l1+l2*Math.cos(bend))+.083;
 legs[i].rotation.set(hip,0,side*.025);
 knees[i].rotation.x=bend+.23;
 ankles[i].rotation.x=-hip-knees[i].rotation.x;
 arms[i].rotation.x=Math.cos(q)*(.24+.28*r)*b;
 arms[i].rotation.z=side*(.43-.23*b+.04*r);
 elbows[i].rotation.x=-.12-.48*r; armSurfaces[i]();
 ears[i].rotation.x=Math.sin(q-.6)*.018*b-lean*.8; ears[i].rotation.y=lag*.18;
 eyes[i].scale.y=1-.94*Math.pow(Math.max(0,Math.cos(time*1.6)),110);
 }
 body.position.set(Math.sin(p)*.009*b,.39+(.008+.008*r)*(1-Math.cos(2*p))*b,0);
 body.rotation.set((.025+.12*r)*b+lean,Math.sin(p)*.025*b,-Math.sin(p)*.018*b+bank);
 tailPivot.rotation.y=Math.sin(p-.8)*(.08+.06*r)*b+lag;
 tailPivot.rotation.x=Math.cos(p)*.025*b;
 root.position.y=jumpHeight;
}
