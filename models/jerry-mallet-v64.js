// V64: Jerry's completely rebuilt squash-and-stretch cartoon mallet.
// Designed around a hand grip at the local origin. Head is offset +Y.
export const MALLET_GRIP=new Object().constructor(); // Coordinate convention documented below.
export function createCartoonMallet(THREE){
 const root=new THREE.Group();root.name="Jerry | V64 oversized toy mallet";
 const toon=(c)=>new THREE.MeshToonMaterial({color:c,roughness:.87});
 const scarlet=toon(0xd83e40),cherry=toon(0x982338),cream=toon(0xffd68c),lemon=toon(0xf3bd49),wood=toon(0xa6662a),ink=toon(0x512b34),highlight=toon(0xffe9ac);
 const mesh=(geo,material,name,x=0,y=0,z=0)=>{
  const m=new THREE.Mesh(geo,material);m.name=name;m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;root.add(m);return m;
 };
 // Hand grip 0,0,0; clear, long bent candy-yellow handle.
 const curve=new THREE.CatmullRomCurve3([
  new THREE.Vector3(0,-.07,0),new THREE.Vector3(.006,.05,0),
  new THREE.Vector3(-.011,.17,0),new THREE.Vector3(-.018,.31,0),
  new THREE.Vector3(-.008,.445,0)]);
 mesh(new THREE.TubeGeometry(curve,28,.027,12,false),lemon,"arched yellow handle");
 mesh(new THREE.SphereGeometry(.045,16,12),cherry,"handle pommel",0,-.07,0);
 for(const y of [.035,.058,.081]){const r=mesh(new THREE.TorusGeometry(.031,.006,6,18),wood,"grip stripe",.003,y,0);r.rotation.x=Math.PI/2;}
 mesh(new THREE.SphereGeometry(.051,18,14),cream,"handle collar",-.009,.437,0);
 // Deep cartoon barrel, large enough to read from the isometric camera.
 // Head's long axis is X, so the two creamy striking faces stay visible.
 const head=mesh(new THREE.CylinderGeometry(.193,.193,.52,48,1),scarlet,"oversized scarlet barrel",-.012,.475,0);
 head.rotation.z=Math.PI/2;
 const core=mesh(new THREE.SphereGeometry(1,32,24),scarlet,"soft barrel crown",-.012,.475,0);
 core.scale.set(.223,.205,.205);
 for(const side of [-1,1]){
  const x=-.012+side*.262;
  const rim=mesh(new THREE.TorusGeometry(.17,.032,12,48),cherry,"dark red end trim",x,.475,0);
  rim.rotation.y=Math.PI/2;
  const cap=mesh(new THREE.SphereGeometry(1,40,24),cream,"bulging buttercream striking face",x+side*.023,.475,0);
  cap.scale.set(.056,.153,.153);
  const inner=mesh(new THREE.TorusGeometry(.112,.008,8,40),highlight,"face painted ring",x+side*.072,.475,0);
  inner.rotation.y=Math.PI/2;
  mesh(new THREE.SphereGeometry(.028,14,12),highlight,"face glint",x+side*.077,.508,.068);
 }
 for(const offset of [-.163,.155]){
  const band=mesh(new THREE.TorusGeometry(.196,.016,8,48),lemon,"golden barrel hoop",-.012+offset,.475,0);
  band.rotation.y=Math.PI/2;
 }
 // Graphic highlight, three cartoon screws and a playful star.
 const gloss=mesh(new THREE.SphereGeometry(1,24,14),highlight,"painted curved highlight",-.087,.619,.095);
 gloss.scale.set(.102,.016,.035);gloss.rotation.z=-.24;
 for(let i=0;i<3;i++){const a=(i-1)*.48;mesh(new THREE.SphereGeometry(.014,10,8),wood,"toy rivet",-.012+i*.055,.475+.198*Math.cos(a),.198*Math.sin(a));}
 root.userData.headCenter=new THREE.Vector3(-.012,.475,0);
 root.userData.gripPoint=new THREE.Vector3(0,0,0);
 return root;
}
