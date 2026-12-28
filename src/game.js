import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

// NEPAL TEMPO OPEN-WORLD VERSION

const mount = document.getElementById('game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x78b9dc);
scene.fog = new THREE.Fog(0x78b9dc, 130, 390);

const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 500);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
mount.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xccecff, 0x557c43, 2.2));
const sun = new THREE.DirectionalLight(0xfff1c8, 3);
sun.position.set(-60, 100, 35); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.left=-100; sun.shadow.camera.right=100; sun.shadow.camera.top=100; sun.shadow.camera.bottom=-100;
scene.add(sun);

const world = new THREE.Group(); scene.add(world);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(520,520), new THREE.MeshStandardMaterial({color:0x78a94e, roughness:1}));
ground.rotation.x=-Math.PI/2; ground.receiveShadow=true; world.add(ground);

function mat(color){ return new THREE.MeshStandardMaterial({color, roughness:.82}); }
function box(x,y,z,w,h,d,m, parent=world){ const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m); o.position.set(x,y,z); o.castShadow=o.receiveShadow=true; parent.add(o); return o; }

// roads and village paths
const roadMat=mat(0x686b64);
box(0,.02,0,42,.04,520,roadMat); box(0,.021,-40,520,.042,38,roadMat); box(-155,.022,-30,34,.042,460,roadMat); box(155,.022,-20,34,.042,480,roadMat); box(0,.023,155,520,.044,34,roadMat); box(0,.023,-220,520,.044,34,roadMat);

// road markings
for(let z=-250;z<250;z+=16){ box(0,.028,z,0.55,.035,8,mat(0xf7d96b)); }
for(let x=-240;x<250;x+=16){ box(x,.029,-40,8,.035,.55,mat(0xf7d96b)); box(x,.029,155,8,.035,.55,mat(0xf7d96b)); }

function house(x,z,s=1,color=0xf2dfb5){
 const g=new THREE.Group(); g.position.set(x,0,z); world.add(g);
 box(0,3*s,0,10*s,6*s,8*s,mat(color),g);
 const roof=new THREE.Mesh(new THREE.ConeGeometry(7.2*s,4*s,4),mat(0x8f4d34)); roof.position.set(0,8*s,0); roof.rotation.y=Math.PI/4; roof.castShadow=true; g.add(roof);
 box(-2.2*s,2*s,4.05*s,2*s,3.5*s,.15*s,mat(0x4b3428),g);
 [-3.2,3.2].forEach(xx=>{ box(xx*s,4*s,4.07*s,1.7*s,1.7*s,.16*s,mat(0x75b9d1),g); });
 g.userData.bounds={x:x,z:z,w:6*s,d:5*s}; return g;
}
house(-18,-70,1,0xded49d); house(-42,-70,1.15,0xd8b58c); house(-72,-68,1,0xe9c8a0); house(-18,-12,.9,0xcfcfa5); house(-42,-12,1.1,0xe7d28e);
house(18,-70,1.1,0xe1c29d); house(48,-70,1,0xceb18a); house(76,-68,.9,0xe5d0a3); house(18,-12,1,0xd7b987);

// City buildings in the far north
for(let i=-5;i<=5;i++){ const h=12+Math.abs(i%3)*5; box(i*14,.5*h,82,11,h,13,mat(i%2?0xddd5c4:0xb9c6b1)); box(i*14,h+.8,82,11,1.5,13,mat(0x596a69)); }

// temple / landmark
const temple=new THREE.Group(); temple.position.set(-70,0,34); world.add(temple);
for(let i=0;i<4;i++) box((i-1.5)*5,3,0,1.3,6,1.3,mat(0xe6d6a7),temple);
box(0,7,0,14,3,8,mat(0xe8cc86),temple); box(0,10,0,10,3,6,mat(0xcda96c),temple);

// mountains and jungle trees
const mountainMat=mat(0x66845a);
for(let i=-6;i<=6;i++){
 const m=new THREE.Mesh(new THREE.ConeGeometry(18+(Math.abs(i)%3)*4,28+(i%2)*8,5),mountainMat); m.position.set(i*34,-2,128); m.receiveShadow=true; world.add(m);
}
function tree(x,z,s=1){
 const g=new THREE.Group(); g.position.set(x,0,z); world.add(g);
 box(0,3*s,0,1.2*s,6*s,1.2*s,mat(0x715136),g);
 const crown=new THREE.Mesh(new THREE.ConeGeometry(4*s,9*s,7),mat(0x2d7137)); crown.position.y=8*s; crown.castShadow=true; g.add(crown);
 const crown2=new THREE.Mesh(new THREE.ConeGeometry(3.2*s,7*s,7),mat(0x3e863e)); crown2.position.y=10.5*s; crown2.castShadow=true; g.add(crown2);
}
for(let i=0;i<70;i++){
 const side=i%2?1:-1; const x=side*(35+Math.random()*90); const z=-118+Math.random()*230; if(Math.abs(x)<18 || (Math.abs(z+25)<18)) continue; tree(x,z,.7+Math.random()*.7);
}

// Drivable high-detail Nepal tempo
const player=new THREE.Group(); scene.add(player);

// Smooth body shell
const lower= new THREE.Mesh(new THREE.BoxGeometry(5.8,2.25,8.2), new THREE.MeshStandardMaterial({color:0xeaddbe,roughness:.38,metalness:.12}));
lower.position.y=2.15; lower.castShadow=true; lower.receiveShadow=true; player.add(lower);
const hoodShape=new THREE.Shape(); hoodShape.moveTo(-2.55,0); hoodShape.lineTo(2.55,0); hoodShape.lineTo(2.25,.78); hoodShape.lineTo(-2.25,.78); hoodShape.closePath();
const hood=new THREE.Mesh(new THREE.ExtrudeGeometry(hoodShape,{depth:3.72,bevelEnabled:true,bevelSegments:3,bevelSize:.12,bevelThickness:.08}),new THREE.MeshStandardMaterial({color:0xded5bd,roughness:.45,metalness:.08}));
hood.position.set(0,2.52,.72); hood.castShadow=true; hood.receiveShadow=true; player.add(hood);

// Roof, luggage rack and trim
box(0,4.55,-1.7,5.45,.22,5.3,new THREE.MeshStandardMaterial({color:0xf1c84b,roughness:.3,metalness:.15}),player);
box(0,4.78,-1.7,5.15,.12,5.05,mat(0x263f48),player);
for(let i=-2;i<=2;i++) box(i*1.0,4.93,-1.7,.08,.42,4.7,mat(0x9b9b8d),player);
for(let z=-3.6;z<=.2;z+=1.25) box(0,4.94,z,5.15,.08,.08,mat(0x9b9b8d),player);

// Cab, windshield and windows
box(0,3.45,-1.5,5.18,1.35,4.15,new THREE.MeshStandardMaterial({color:0x174a56,roughness:.12,metalness:.3}),player);
box(0,3.55,0.65,4.62,.95,.12,new THREE.MeshStandardMaterial({color:0x76b7ca,roughness:.08,metalness:.25,transparent:true,opacity:.82}),player);
box(-2.65,3.48,-1.45,.12,1.28,3.65,mat(0x182a30),player); box(2.65,3.48,-1.45,.12,1.28,3.65,mat(0x182a30),player);
for(const x of [-2.76,2.76]) for(const z of [-2.8,-.7,1.1]) box(x,3.45,z,.12,.9,.95,new THREE.MeshStandardMaterial({color:0x6daabd,roughness:.1,metalness:.25,transparent:true,opacity:.78}),player);

// Doors and body accents
for(const x of [-2.94,2.94]){
 box(x,2.1,-1.4,.08,1.65,3.8,mat(0xf0c83e),player);
 box(x,2.15,-1.4,.12,.08,3.25,mat(0x2d3c40),player);
 box(x,3.15,-1.4,.13,.18,3.7,mat(0xb33b31),player);
 const handle=new THREE.Mesh(new THREE.TorusGeometry(.12,.025,8,16),mat(0x161b1c)); handle.position.set(x,2.35,.25); handle.rotation.y=Math.PI/2; player.add(handle);
}

// Front grille, bumper and lamps
box(0,1.55,4.22,5.76,.68,.32,mat(0xe39d2e),player);
box(0,2.02,4.38,4.7,.18,.18,mat(0x3a4647),player);
for(let i=-2;i<=2;i++) box(i*.62,1.82,4.42,.28,.5,.08,mat(0x232829),player);
box(0,.92,4.3,5.9,.32,.42,mat(0x24292a),player);
for(const x of [-2.15,2.15]){
 const lamp=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.14,24),new THREE.MeshStandardMaterial({color:0xfff3b0,emissive:0xffca72,emissiveIntensity:1.6,roughness:.2})); lamp.rotation.x=Math.PI/2; lamp.position.set(x,2.05,4.5); lamp.castShadow=true; player.add(lamp);
}

// Rear lights and wheel arches
for(const x of [-2.35,2.35]){
 box(x,1.65,-4.15,.55,.75,.18,mat(0xa82d27),player);
 box(x,.35,-2.7,1.9,.15,2.2,mat(0x151719),player);
 box(x,.35,2.7,1.9,.15,2.2,mat(0x151719),player);
}

// High-segment wheels with hubs
const wheels=[];
function wheel(x,z){
 const group=new THREE.Group(); group.position.set(x,1.05,z); player.add(group);
 const tire=new THREE.Mesh(new THREE.CylinderGeometry(1.12,1.12,.92,32,2),new THREE.MeshStandardMaterial({color:0x111313,roughness:.95})); tire.rotation.z=Math.PI/2; tire.castShadow=true; group.add(tire);
 const hub=new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.96,24),new THREE.MeshStandardMaterial({color:0xb6b7af,roughness:.28,metalness:.8})); hub.rotation.z=Math.PI/2; group.add(hub);
 for(let i=0;i<6;i++){
  const angle=i*Math.PI/3, lug=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),mat(0x5c605d));
  lug.position.set((x>0?1:-1)*.52,Math.cos(angle)*.42,Math.sin(angle)*.42); group.add(lug);
 }
 wheels.push(group); return group;
}
wheel(-2.9,-2.7); wheel(2.9,-2.7); wheel(-2.9,2.7); wheel(2.9,2.7);

// Mirrors
for(const x of [-3.25,3.25]){
 const arm=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.65,10),mat(0x202627)); arm.position.set(x,3.25,1.15); arm.rotation.z=x>0?-Math.PI/2:Math.PI/2; arm.rotation.x=-.2; player.add(arm);
 const mirror=new THREE.Mesh(new THREE.BoxGeometry(.55,.48,.12),new THREE.MeshStandardMaterial({color:0x91bac4,roughness:.15,metalness:.5})); mirror.position.set(x+(x>0?.3:-.3),3.45,.95); mirror.castShadow=true; player.add(mirror);
}

player.position.set(0,0,-115);

// treasures
const treasures=[];
const treasurePositions=[[-10,-25],[12,-25],[-28,-48],[29,-48],[-58,-15],[-55,10],[55,-10],[60,45],[-72,55],[4,55]];
for(const [x,z] of treasurePositions){
 const g=new THREE.Group(); g.position.set(x,0,z); world.add(g);
 const boxMesh=new THREE.Mesh(new THREE.BoxGeometry(2.2,1.5,1.8),mat(0x9b5a27)); boxMesh.position.y=1; boxMesh.castShadow=true; g.add(boxMesh);
 const lid=new THREE.Mesh(new THREE.BoxGeometry(2.3,.25,1.9),mat(0xe2ad3a)); lid.position.y=1.85; lid.castShadow=true; g.add(lid);
 treasures.push(g);
}

let coins=0, started=false, running=false;
let throttle=false, brake=false, vehicleSpeed=0, yaw=0;
const keys={};
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyW'||e.code==='ArrowUp') throttle=true;if(e.code==='KeyS'||e.code==='ArrowDown') brake=true;});
addEventListener('keyup',e=>{keys[e.code]=false;if(e.code==='KeyW'||e.code==='ArrowUp') throttle=false;if(e.code==='KeyS'||e.code==='ArrowDown') brake=false;});

document.getElementById('play').onclick=()=>{started=true; document.getElementById('start').style.display='none'; running=true;};

// touch joystick
let joyX=0, joyY=0, touchId=null;
const stick=document.getElementById('stick'), knob=document.getElementById('knob');
stick.addEventListener('pointerdown',e=>{touchId=e.pointerId;stick.setPointerCapture(e.pointerId);});
stick.addEventListener('pointermove',e=>{if(e.pointerId!==touchId)return;const r=stick.getBoundingClientRect(); const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2); const l=Math.min(40,Math.hypot(dx,dy)); const a=Math.atan2(dy,dx); joyX=Math.cos(a)*l/40; joyY=Math.sin(a)*l/40; knob.style.transform=`translate(${joyX*38}px,${joyY*38}px)`;});
stick.addEventListener('pointerup',()=>{touchId=null;joyX=joyY=0;knob.style.transform='';});
const throttleButton=document.getElementById('throttle');
const brakeButton=document.getElementById('brake');
for(const [el,name] of [[throttleButton,'throttle'],[brakeButton,'brake']]){
 el.addEventListener('pointerdown',e=>{e.preventDefault(); el.setPointerCapture(e.pointerId); if(name==='throttle') throttle=true; else brake=true;});
 el.addEventListener('pointerup',()=>{if(name==='throttle') throttle=false; else brake=false;});
 el.addEventListener('pointercancel',()=>{throttle=false;brake=false;});
}

addEventListener('mousemove',e=>{if(running && e.buttons===1) yaw-=e.movementX*.002;});

function update(dt){
 if(!running)return;
 const keyboardThrottle=keys.KeyW||keys.ArrowUp||throttle;
 const keyboardBrake=keys.KeyS||keys.ArrowDown||brake;
 const turnInput=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joyX;

 if(keyboardThrottle) vehicleSpeed += 24*dt;
 else if(keyboardBrake) vehicleSpeed -= 38*dt;
 else vehicleSpeed *= Math.pow(.985,dt*60);
 vehicleSpeed=THREE.MathUtils.clamp(vehicleSpeed,-10,30);

 const steer=Math.max(-1,Math.min(1,turnInput));
 if(Math.abs(vehicleSpeed)>0.4) yaw += steer*dt*(0.7+Math.abs(vehicleSpeed)*.035)*Math.sign(vehicleSpeed);
 player.rotation.y=yaw;

 player.position.x += Math.sin(yaw)*vehicleSpeed*dt;
 player.position.z += Math.cos(yaw)*vehicleSpeed*dt;
 player.position.x=THREE.MathUtils.clamp(player.position.x,-245,245);
 player.position.z=THREE.MathUtils.clamp(player.position.z,-245,245);

 wheels.forEach((w,i)=>{ w.rotation.x -= vehicleSpeed*dt*.9; });

 treasures.forEach((t,i)=>{ if(t.visible){ t.rotation.y+=dt*.8; t.position.y=1.2+Math.sin(performance.now*.003+i)*.15; if(player.position.distanceTo(t.position)<5){ t.visible=false; coins++; document.getElementById('coins').textContent=coins; document.getElementById('score').textContent=coins*100; } } });
 if(coins>=10){ document.getElementById('objectiveText').textContent='Sahar gate tak pahunchao tempo'; }

 const behind = new THREE.Vector3(-Math.sin(yaw)*30,12,-Math.cos(yaw)*30);
 const target=new THREE.Vector3(player.position.x+behind.x,behind.y,player.position.z+behind.z);
 camera.position.lerp(target,.07);
 camera.lookAt(player.position.x,2.5,player.position.z);
 const kmh=Math.round(Math.abs(vehicleSpeed)*3.6);
 document.getElementById('speedText').textContent=kmh+' km/h';
}

let prev=performance.now();
function animate(now){ requestAnimationFrame(animate); const dt=Math.min((now-prev)/1000,.05); prev=now; update(dt); renderer.render(scene,camera); }
camera.position.set(0,12,-62); camera.lookAt(player.position);
animate(performance.now());

addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
