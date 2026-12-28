import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const mount = document.getElementById('game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x78b9dc);
scene.fog = new THREE.Fog(0x78b9dc, 90, 260);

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
const ground = new THREE.Mesh(new THREE.PlaneGeometry(260,260), new THREE.MeshStandardMaterial({color:0x78a94e, roughness:1}));
ground.rotation.x=-Math.PI/2; ground.receiveShadow=true; world.add(ground);

function mat(color){ return new THREE.MeshStandardMaterial({color, roughness:.82}); }
function box(x,y,z,w,h,d,m, parent=world){ const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m); o.position.set(x,y,z); o.castShadow=o.receiveShadow=true; parent.add(o); return o; }

// roads and village paths
const roadMat=mat(0xb4a889);
box(0,.012,0,18,.025,260,roadMat); box(0,.013,-25,260,.026,18,roadMat); box(-70,.014,30,12,.024,180,roadMat); box(70,.014,-20,12,.024,220,roadMat);

// road markings
for(let z=-120;z<130;z+=12){ box(0,.026,z,0.18,.02,5,mat(0xf3d98a)); }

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

// Player
const player=new THREE.Group(); scene.add(player);
const body=new THREE.Mesh(new THREE.CapsuleGeometry(1.05,2.4,5,8),mat(0x264d63)); body.position.y=2.8; body.castShadow=true; player.add(body);
const shirt=new THREE.Mesh(new THREE.BoxGeometry(2.2,1.7,1.35),mat(0xf1c45a)); shirt.position.y=3.3; shirt.castShadow=true; player.add(shirt);
const head=new THREE.Mesh(new THREE.SphereGeometry(.95,16,12),mat(0xd49a73)); head.position.y=5.15; head.castShadow=true; player.add(head);
const hat=new THREE.Mesh(new THREE.CylinderGeometry(1.25,.95,.45,12),mat(0x6c4a2d)); hat.position.y=6.05; hat.castShadow=true; player.add(hat);
player.position.set(0,0,-48);

// treasures
const treasures=[];
const treasurePositions=[[-10,-25],[12,-25],[-28,-48],[29,-48],[-58,-15],[-55,10],[55,-10],[60,45],[-72,55],[4,55]];
for(const [x,z] of treasurePositions){
 const g=new THREE.Group(); g.position.set(x,0,z); world.add(g);
 const boxMesh=new THREE.Mesh(new THREE.BoxGeometry(2.2,1.5,1.8),mat(0x9b5a27)); boxMesh.position.y=1; boxMesh.castShadow=true; g.add(boxMesh);
 const lid=new THREE.Mesh(new THREE.BoxGeometry(2.3,.25,1.9),mat(0xe2ad3a)); lid.position.y=1.85; lid.castShadow=true; g.add(lid);
 treasures.push(g);
}

let coins=0, started=false, running=false, speedBoost=false;
const keys={};
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='ShiftLeft'||e.code==='ShiftRight') speedBoost=true;});
addEventListener('keyup',e=>{keys[e.code]=false;if(e.code==='ShiftLeft'||e.code==='ShiftRight') speedBoost=false;});

document.getElementById('play').onclick=()=>{started=true; document.getElementById('start').style.display='none'; running=true;};

// touch joystick
let joyX=0, joyY=0, touchId=null;
const stick=document.getElementById('stick'), knob=document.getElementById('knob');
stick.addEventListener('pointerdown',e=>{touchId=e.pointerId;stick.setPointerCapture(e.pointerId);});
stick.addEventListener('pointermove',e=>{if(e.pointerId!==touchId)return;const r=stick.getBoundingRect?.() || stick.getBoundingClientRect(); const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2); const l=Math.min(40,Math.hypot(dx,dy)); const a=Math.atan2(dy,dx); joyX=Math.cos(a)*l/40; joyY=Math.sin(a)*l/40; knob.style.transform=`translate(${joyX*38}px,${joyY*38}px)`;});
stick.addEventListener('pointerup',()=>{touchId=null;joyX=joyY=0;knob.style.transform='';});
const action=document.getElementById('action'); action.addEventListener('pointerdown',()=>speedBoost=true); action.addEventListener('pointerup',()=>speedBoost=false);

let yaw=0;
addEventListener('mousemove',e=>{if(running && e.buttons===1) yaw-=e.movementX*.002;});

function update(dt){
 if(!running)return;
 let forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joyY;
 let turn=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joyX;
 if(forward>1)forward=1;if(forward<-1)forward=-1;if(turn>1)turn=1;if(turn<-1)turn=-1;
 if(turn) yaw-=turn*dt*1.7;
 const speed=(speedBoost?18:10)*Math.max(0,forward)*dt;
 if(forward!==0){ player.position.x-=Math.sin(yaw)*speed; player.position.z-=Math.cos(yaw)*speed; }
 player.rotation.y=yaw;
 player.position.x=THREE.MathUtils.clamp(player.position.x,-118,118); player.position.z=THREE.MathUtils.clamp(player.position.z,-118,118);

 treasures.forEach((t,i)=>{ if(t.visible){ t.rotation.y+=dt*.8; t.position.y=Math.sin(performance.now*.003+i)*.15; if(player.position.distanceTo(t.position)<3){ t.visible=false; coins++; document.getElementById('coins').textContent=coins; document.getElementById('score').textContent=coins*100; } } });
 if(coins>=10){ document.getElementById('objectiveText').textContent='Reach the city gate'; }

 const target=new THREE.Vector3(player.position.x+Math.sin(yaw)*14,9,player.position.z+Math.cos(yaw)*14);
 camera.position.lerp(target,.075); camera.lookAt(player.position.x,3,player.position.z);
}

let prev=performance.now();
function animate(now){ requestAnimationFrame(animate); const dt=Math.min((now-prev)/1000,.05); prev=now; update(dt); renderer.render(scene,camera); }
camera.position.set(0,12,-62); camera.lookAt(player.position);
animate(performance.now());

addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
