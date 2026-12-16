import * as THREE from 'three';

export function createDiorama(canvas: HTMLCanvasElement) {
  const scene = new THREE.Scene();
  scene.background = null;
  scene.fog = new THREE.Fog('#11120f', 8, 19);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  camera.position.set(6.4, 4.9, 9.3);
  camera.lookAt(0, 1.15, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setClearColor('#11120f', 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;

  scene.add(new THREE.HemisphereLight('#f5dcc0', '#2b2723', 2.3));
  const key = new THREE.DirectionalLight('#ffe0b0', 4.2);
  key.position.set(-4, 8, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); scene.add(key);
  const rim = new THREE.PointLight('#e9a45f', 20, 13); rim.position.set(4, 3.4, -3); scene.add(rim);

  const world = new THREE.Group(); scene.add(world);
  const mat = (color: string, roughness = 0.78, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const wood = mat('#78543a'); const darkWood = mat('#392f29'); const cream = mat('#e6dccb'); const black = mat('#202321', 0.36, 0.16);
  const gold = mat('#bc8451', 0.32, 0.55); const paper = mat('#c9bca9');
  const box = (w:number,h:number,d:number, material:THREE.Material, x:number,y:number,z:number, parent=world) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), material); mesh.position.set(x,y,z); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
  };
  const cylinder = (r:number, h:number, material:THREE.Material, x:number,y:number,z:number, parent=world, segments=24) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,segments), material); mesh.position.set(x,y,z); mesh.castShadow = true; parent.add(mesh); return mesh;
  };

  // Floating plinth and miniature studio floor.
  box(7.1, 0.42, 5.2, darkWood, 0, 0.16, 0);
  box(6.9, 0.11, 5.0, wood, 0, 0.42, 0);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(7.22,0.08,5.28), gold); edge.position.set(0,0.43,0); world.add(edge);
  // Sweep backdrop, photographed as a little paper cyclorama.
  box(5.1, 3.25, 0.14, paper, 0, 2.12, -2.1);
  const curve = new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,5.1,32,1,true,Math.PI,Math.PI), paper);
  curve.rotation.z=Math.PI/2; curve.position.set(0,0.95,-1.38); curve.scale.set(1,1,0.3); world.add(curve);
  // Backdrop uprights and crossbar.
  for (const x of [-2.65,2.65]) cylinder(0.038,2.2,black,x,1.65,-2.0);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,5.45,16), black); bar.rotation.z=Math.PI/2; bar.position.set(0,2.75,-2.0); world.add(bar);
  // Work table + display monitor.
  box(2.8,0.15,1.5,wood,0,1.28,0.55);
  for (const x of [-1.2,1.2]) for (const z of [0.02,1.06]) box(0.095,0.9,0.095,darkWood,x,0.77,z);
  box(1.32,0.84,0.11,black,0.25,1.83,-0.02);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.15,0.65), new THREE.MeshStandardMaterial({color:'#cad0bd', emissive:'#5b6b55', emissiveIntensity:0.34, roughness:0.46}));
  screen.position.set(0.25,1.84,0.044); world.add(screen);
  // Laptop, lens and a couple of film canisters.
  const laptop=box(0.76,0.05,0.55,black,-0.86,1.38,0.46); laptop.rotation.y=-0.18;
  const lid=box(0.74,0.51,0.045,black,-0.9,1.66,0.2); lid.rotation.x=-0.15; lid.rotation.y=-0.18;
  box(0.64,0.4,0.025,mat('#455044',0.42),-0.9,1.67,0.225);
  // Tripod with camera body and lens.
  const tripod = new THREE.Group(); tripod.position.set(-2.0,0.51,0.45); world.add(tripod);
  cylinder(0.045,0.82,black,0,0.72,0,tripod);
  for(const a of [0,2.1,4.2]) { const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.045,1.13,12),black); leg.position.set(Math.cos(a)*0.38,0.49,Math.sin(a)*0.38); leg.rotation.z=Math.cos(a)*0.34; leg.rotation.x=Math.sin(a)*0.34; tripod.add(leg); }
  box(0.54,0.35,0.4,black,0,1.33,0.02,tripod);
  const lens=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.18,0.35,24),gold); lens.rotation.x=Math.PI/2; lens.position.set(0,1.32,0.36); tripod.add(lens);
  cylinder(0.09,0.06,black,0,1.32,0.55,tripod);
  // Softbox on a stand, with warm diffuser.
  const stand=new THREE.Group(); stand.position.set(2.25,0.51,0.55); world.add(stand);
  cylinder(0.027,2.55,black,0,1.28,0,stand);
  for(const a of [0,2.1,4.2]) { const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.035,0.78,10),black); leg.position.set(Math.cos(a)*0.3,0.22,Math.sin(a)*0.3); leg.rotation.z=Math.cos(a)*0.32; leg.rotation.x=Math.sin(a)*0.32; stand.add(leg); }
  const soft=new THREE.Mesh(new THREE.BoxGeometry(0.92,1.14,0.2),black); soft.position.set(0,2.73,-0.03); soft.rotation.z=-0.12; stand.add(soft);
  const diffuser=new THREE.Mesh(new THREE.PlaneGeometry(0.76,0.96),new THREE.MeshBasicMaterial({color:'#ffe2ad'})); diffuser.position.set(0,2.73,0.075); diffuser.rotation.z=-0.12; stand.add(diffuser);
  const glow=new THREE.PointLight('#ffd38a',7,5); glow.position.set(0,2.7,0.4); stand.add(glow);
  // Small framed print on the rear wall.
  box(1.03,0.78,0.09,gold,1.5,2.04,-1.98);
  box(0.88,0.63,0.035,mat('#53614a'),1.5,2.04,-1.91);
  box(0.08,0.7,0.02,cream,1.5,2.04,-1.87);
  // Film tins, potted sprig and tiny stool.
  for (const [x,z,c] of [[1.07,0.8,'#c88255'],[1.32,0.8,'#e3c291']] as [number,number,string][]) {
    cylinder(0.14,0.18,mat(c),x,1.46,z); cylinder(0.145,0.025,gold,x,1.56,z);
  }
  box(0.54,0.12,0.54,wood,2.18,0.76,-0.55); for(const x of [1.96,2.4]) box(0.06,0.66,0.06,darkWood,x,0.43,-0.55);
  for (const [x,y,z] of Array.from({length:28},(_,i)=>[((i*37)%100/100-0.5)*6,0.7+(i*13%100)/34,((i*59)%100/100-0.5)*3.8] as [number,number,number])) {
    const d=new THREE.Mesh(new THREE.SphereGeometry(0.018,6,6),new THREE.MeshBasicMaterial({color:'#f1c684',transparent:true,opacity:0.5})); d.position.set(x,y,z); world.add(d);
  }

  const clock = new THREE.Clock();
  let raf = 0; let alive = true;
  const pointer = { x:0, y:0 };
  const onPointer = (event:PointerEvent) => { const r=canvas.getBoundingClientRect(); pointer.x=((event.clientX-r.left)/r.width-.5)*2; pointer.y=((event.clientY-r.top)/r.height-.5)*2; };
  canvas.addEventListener('pointermove',onPointer);
  const resize = () => { const r=canvas.getBoundingClientRect(); if(!r.width||!r.height)return; camera.aspect=r.width/r.height; camera.updateProjectionMatrix(); renderer.setSize(r.width,r.height,false); };
  const observer = new ResizeObserver(resize); observer.observe(canvas); resize();
  const render = () => {
    if(!alive)return;
    raf=requestAnimationFrame(render);
    const t=clock.getElapsedTime();
    world.rotation.y=Math.sin(t*0.17)*0.055+pointer.x*0.035;
    world.position.y=Math.sin(t*0.7)*0.055;
    camera.position.x=6.4+pointer.x*0.36; camera.position.y=4.9-pointer.y*0.18; camera.lookAt(0,1.3,0);
    renderer.render(scene,camera);
  };
  const intersection = new IntersectionObserver(entries => { alive=entries[0]?.isIntersecting??true; if(alive){clock.start();render();}else cancelAnimationFrame(raf); },{threshold:0});
  intersection.observe(canvas);
  return () => { alive=false; cancelAnimationFrame(raf); intersection.disconnect(); observer.disconnect(); canvas.removeEventListener('pointermove',onPointer); renderer.dispose(); scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose(); const materials=Array.isArray(o.material)?o.material:[o.material]; materials.forEach(m=>m.dispose());}}); };
}
