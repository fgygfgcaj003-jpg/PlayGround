import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.164.1/build/three.module.js';

// IRON FRONT — compact procedural field simulator.
const $ = (selector) => document.querySelector(selector);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9aa294);
scene.fog = new THREE.FogExp2(0x9aa294, 0.0085);
const camera = new THREE.PerspectiveCamera(54, innerWidth / innerHeight, 0.1, 350);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
$('#game').appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xdce6d5, 0x454b37, 2));
const sun = new THREE.DirectionalLight(0xffe6c1, 2.3);
sun.position.set(-34, 55, -22); scene.add(sun);
const fill = new THREE.DirectionalLight(0xc4d2da, 0.65);
fill.position.set(30, 18, 30); scene.add(fill);
const clamp = THREE.MathUtils.clamp;
const mix = THREE.MathUtils.lerp;
function terrain(x, z) {
  return 0.24 * Math.sin(x * 0.075) + 0.34 * Math.sin(z * 0.048 + x * 0.027) +
    0.12 * Math.sin(x * 0.21 + z * 0.13) + 0.08 * Math.cos(z * 0.24 - x * 0.09);
}
const groundGeo = new THREE.PlaneGeometry(260, 260, 128, 128);
groundGeo.rotateX(-Math.PI / 2);
const groundPos = groundGeo.attributes.position;
for (let i = 0; i < groundPos.count; i++) groundPos.setY(i, terrain(groundPos.getX(i), groundPos.getZ(i)));
groundGeo.computeVertexNormals();
const ground = new THREE.Mesh(groundGeo, new THREE.MeshStandardMaterial({ color: 0x727c5b, roughness: 1 }));
ground.receiveShadow = true; scene.add(ground);
const mat = (color, roughness = 0.82, metalness = 0.12) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const materials = {
  olive: mat(0x596347), dark: mat(0x252b25), track: mat(0x353b35, 0.98, 0.25),
  steel: mat(0x454b43, 0.5, 0.55), glass: mat(0x263936, 0.24, 0.35),
  black: mat(0x181d1a), rubber: mat(0x20231f), red: new THREE.MeshBasicMaterial({ color: 0xff694c })
};
function mesh(parent, geometry, material, position, rotation) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(...position); if (rotation) object.rotation.set(...rotation);
  object.castShadow = true; object.receiveShadow = true; parent.add(object); return object;
}
function box(parent, material, pos, size, rotation) { return mesh(parent, new THREE.BoxGeometry(...size), material, pos, rotation); }

// Road corridor and sparse tree line.
mesh(scene, new THREE.PlaneGeometry(12, 180), mat(0x625f50, 1, 0), [0, 0.035, 54], [-Math.PI / 2, 0, 0]);
for (const x of [-6.4, 6.4]) mesh(scene, new THREE.PlaneGeometry(1.2, 180), mat(0x9a8b67, 1, 0), [x, 0.02, 54], [-Math.PI / 2, 0, 0]);
let seed = 92417;
function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
for (let i = 0; i < 145; i++) {
  const x = (rand() - 0.5) * 145, z = (rand() - 0.35) * 150;
  if (Math.abs(x) < 10 && z > -16 && z < 94) continue;
  const y = terrain(x, z), s = 0.65 + rand() * 1.15;
  if (rand() < 0.76) {
    mesh(scene, new THREE.CylinderGeometry(0.13*s, 0.22*s, 1.5*s, 7), mat(0x554b38), [x, y+0.75*s, z]);
    mesh(scene, new THREE.ConeGeometry(1.05*s, 2.8*s, 7), mat(rand() > 0.5 ? 0x46523d : 0x596249), [x, y+2.45*s, z]);
  } else {
    const rock = mesh(scene, new THREE.DodecahedronGeometry(0.55 + rand()*0.8, 0), mat(0x686b5c), [x, y+0.35, z]);
    rock.scale.y = 0.55;
  }
}

const specs = [
  { name:'T-90M', sub:'PRORYV', class:'MBT · MAIN BATTLE TANK', armor:'HEAVY', speed:68, weight:'48.5', health:100, body:0x5d6746, accent:0x7d855b, length:4.5, width:3.35, barrel:4.0 },
  { name:'M1A2', sub:'ABRAMS', class:'MBT · MAIN BATTLE TANK', armor:'COMPOSITE', speed:67, weight:'62.5', health:120, body:0x81775b, accent:0x9b8b68, length:5.1, width:3.7, barrel:4.0 },
  { name:'M2A3', sub:'BRADLEY', class:'IFV · INFANTRY FIGHTING VEHICLE', armor:'REACTIVE', speed:61, weight:'30.4', health:82, body:0x62694e, accent:0x818364, length:4.9, width:3.25, barrel:2.35 }
];

function makeVehicle(index) {
  const spec = specs[index], root = new THREE.Group();
  const paint = mat(spec.body), accent = mat(spec.accent), armor = mat(spec.body - 0x090909), hull = new THREE.Group();
  root.add(hull);
  box(hull, paint, [0,.77,0], [spec.width,.9,spec.length]);
  box(hull, accent, [0,1.22,-.02], [spec.width*.91,.2,spec.length*.72]);
  box(hull, armor, [0,.39,0], [spec.width*.92,.17,spec.length*.82]);
  const tracks = [];
  for (const side of [-1,1]) {
    box(hull, armor, [side*spec.width*.48,.61,0], [.2,.72,spec.length*.92]);
    const track = new THREE.Group(); track.position.set(side*spec.width*.51,.42,0); hull.add(track); tracks.push(track);
    box(track, materials.track, [0,0,0], [.48,.83,spec.length*.98]);
    const wheels = index === 1 ? 7 : 6;
    for (let j=0;j<wheels;j++) {
      const z=-spec.length*.39+j*(spec.length*.78/(wheels-1));
      mesh(track,new THREE.CylinderGeometry(.33,.33,.15,16),materials.rubber,[side*-.02,0,z],[0,0,Math.PI/2]);
      mesh(track,new THREE.CylinderGeometry(.18,.18,.17,12),materials.steel,[side*-.025,0,z],[0,0,Math.PI/2]);
    }
    for (let j=0;j<20;j++) {
      const z=-spec.length*.48+j*spec.length*.048;
      box(track,materials.steel,[side*-.252,.425,z],[.012,.055,.18]);
      box(track,materials.steel,[side*-.252,-.425,z],[.012,.055,.18]);
    }
    box(hull,materials.glass,[side*.98,.87,spec.length*.49],[.19,.16,.09]);
    box(hull,materials.red,[side*.88,.84,-spec.length*.5],[.12,.12,.07]);
  }
  for(let i=0;i<3;i++) box(hull,materials.dark,[0,1.34,-.75+i*.42],[.7,.11,.12]);
  const turret = new THREE.Group(); turret.position.set(0,1.25,-.15); root.add(turret);
  if(index===0) {
    mesh(turret,new THREE.CylinderGeometry(.88,1.06,.62,10),armor,[0,.22,-.1]);
    box(turret,paint,[0,.38,-.4],[1.7,.38,1.05]);
    for(const s of [-1,1]) box(turret,accent,[s*.83,.2,-.15],[.34,.35,.82],[0,0,s*.12]);
  } else if(index===1) {
    box(turret,armor,[0,.24,-.12],[2.4,.55,2.05]); box(turret,paint,[0,.49,-.48],[2.1,.24,1.12]);
    for(const s of [-1,1]) box(turret,accent,[s*1.03,.18,-.31],[.32,.3,.86]);
  } else {
    box(turret,armor,[0,.25,-.17],[1.55,.6,1.5]); box(turret,paint,[0,.55,-.24],[1.28,.25,.92]);
    mesh(turret,new THREE.CylinderGeometry(.22,.25,.52,12),materials.steel,[.48,.15,.25],[0,0,Math.PI/2]);
  }
  mesh(turret,new THREE.CylinderGeometry(.28,.3,.12,16),materials.steel,[-.48,.57,-.38]);
  mesh(turret,new THREE.CylinderGeometry(.21,.23,.1,16),armor,[.4,.57,-.36]);
  for(const s of [-1,1]) {
    box(turret,materials.glass,[s*.43,.48,.48],[.2,.15,.2]);
    mesh(turret,new THREE.CylinderGeometry(.012,.02,1.2,6),materials.black,[s*.64,.94,-.52],[0,0,s*.05]);
    for(let i=0;i<4;i++) mesh(turret,new THREE.CylinderGeometry(.065,.07,.2,8),materials.steel,[s*.65,.2,.24+i*.16],[Math.PI/2,0,0]);
  }
  const gun=new THREE.Group(); gun.position.set(0,.28,.69); turret.add(gun);
  mesh(gun,new THREE.CylinderGeometry(.22,.28,.48,16),armor,[0,0,0],[Math.PI/2,0,0]);
  mesh(gun,new THREE.CylinderGeometry(.12,.17,spec.barrel,16),materials.steel,[0,0,spec.barrel*.52],[Math.PI/2,0,0]);
  mesh(gun,new THREE.CylinderGeometry(.1,.12,.45,16),armor,[0,0,spec.barrel*1.01],[Math.PI/2,0,0]);
  mesh(gun,new THREE.CylinderGeometry(.16,.13,.24,14),paint,[0,0,spec.barrel*.64],[Math.PI/2,0,0]);
  const flash=new THREE.PointLight(0xffa456,0,9); flash.position.z=spec.barrel*1.2; gun.add(flash);
  const flare=mesh(gun,new THREE.ConeGeometry(.25,.9,10),new THREE.MeshBasicMaterial({color:0xffc478,transparent:true,opacity:0}),[0,0,spec.barrel*1.24],[Math.PI/2,0,0]);
  root.userData.parts={hull,turret,gun,tracks,flash,flare,barrelLength:spec.barrel}; return root;
}

const enemies=[];
for(let i=0;i<3;i++) {
  const x=[-15,13,30][i], z=[36,50,39][i], enemy=makeVehicle(i===1?1:0);
  enemy.position.set(x,terrain(x,z),z); enemy.rotation.y=i===0?.36:-.22;
  enemy.userData.hp=2; enemy.userData.nextShot=3.5+i*2.6; scene.add(enemy); enemies.push(enemy);
}
let vehicleIndex=0, player=makeVehicle(vehicleIndex);
player.position.set(0,terrain(0,0),0); scene.add(player);
let paused=true, deployed=false, velocity=0, health=specs[0].health;
let ammo=12, reloadTime=0, shotCooldown=0, elapsed=0, destroyed=0;
const pressed=new Set(), mouse=new THREE.Vector2(), aimPoint=new THREE.Vector3(0,1.05,25);
const aimRay=new THREE.Raycaster(), aimPlane=new THREE.Plane(new THREE.Vector3(0,1,0),-1.05), effects=[];

function toast(message) {
  const node=$('#toast'); node.textContent=message; node.classList.add('show');
  clearTimeout(toast.timer); toast.timer=setTimeout(()=>node.classList.remove('show'),2100);
}
function updateVehicleUI() {
  const spec=specs[vehicleIndex];
  $('#vehicleName').innerHTML=`${spec.name} <span>${spec.sub}</span>`;
  $('#vehicleClass').textContent=spec.class; $('#armorValue').textContent=spec.armor;
  $('#speedValue').innerHTML=`${spec.speed} <i>KM/H</i>`; $('#weightValue').innerHTML=`${spec.weight} <i>TON</i>`;
  $('#vehiclePips').innerHTML=specs.map((_,i)=>`<i class="${i===vehicleIndex?'active':''}"></i>`).join('');
}
function updateHealth() {
  const percent=clamp(health/specs[vehicleIndex].health*100,0,100);
  $('#healthText').textContent=`${Math.ceil(percent)}%`; $('#healthBar').style.width=`${percent}%`;
  $('#healthBar').style.background=percent<32?'var(--red)':'var(--lime)';
}
function changeVehicle(delta) {
  vehicleIndex=(vehicleIndex+delta+specs.length)%specs.length;
  const position=player.position.clone(), rotation=player.rotation.y;
  scene.remove(player); player=makeVehicle(vehicleIndex); player.position.copy(position); player.rotation.y=rotation; scene.add(player);
  health=specs[vehicleIndex].health; ammo=12; $('#ammoCount').innerHTML='12 <i>/ 12</i>';
  updateVehicleUI(); updateHealth(); toast(`${specs[vehicleIndex].name} · VEHICLE SELECTED`);
}
function burst(position,color=0xffa65e) {
  const group=new THREE.Group(); group.position.copy(position); scene.add(group);
  const material=new THREE.MeshBasicMaterial({color,transparent:true,opacity:.9});
  for(let i=0;i<12;i++) {
    const particle=new THREE.Mesh(new THREE.IcosahedronGeometry(.09+rand()*.12,0),material);
    particle.position.set((rand()-.5)*.8,rand()*.9,(rand()-.5)*.8);
    particle.userData.velocity=new THREE.Vector3((rand()-.5)*5,rand()*4,(rand()-.5)*5); group.add(particle);
  }
  effects.push({group,life:1.1});
  const light=new THREE.PointLight(color,9,10); light.position.copy(position); scene.add(light); effects.push({light,life:.22});
}
function aimTurret() {
  aimRay.setFromCamera(mouse,camera);
  const hit=aimRay.ray.intersectPlane(aimPlane,aimPoint);
  if(!hit) aimPoint.set(player.position.x,1.05,player.position.z+24);
  const local=aimPoint.clone().sub(player.position), parts=player.userData.parts;
  const yaw=Math.atan2(local.x,local.z);
  parts.turret.rotation.y=THREE.MathUtils.euclideanModulo(yaw-player.rotation.y+Math.PI,Math.PI*2)-Math.PI;
  const pivot=parts.turret.getWorldPosition(new THREE.Vector3());
  parts.gun.rotation.x=-clamp(Math.atan2(aimPoint.y-pivot.y,Math.hypot(local.x,local.z)),-.06,.16);
  const distance=Math.round(pivot.distanceTo(aimPoint));
  $('#rangeReadout').textContent=`${distance} m`; $('#targetRange').textContent=`${distance} M`;
  const nearest=enemies.filter(e=>e.visible).sort((a,b)=>a.position.distanceTo(player.position)-b.position.distanceTo(player.position))[0];
  $('#targetCallout').classList.toggle('visible',!!nearest&&nearest.position.distanceTo(player.position)<70);
}
function fire() {
  if(paused||shotCooldown>0||reloadTime>0||ammo<=0) return;
  const parts=player.userData.parts; ammo--; shotCooldown=.36;
  $('#ammoCount').innerHTML=`${String(ammo).padStart(2,'0')} <i>/ 12</i>`;
  parts.flash.intensity=9; parts.flare.material.opacity=.85;
  const origin=parts.gun.localToWorld(new THREE.Vector3(0,0,parts.barrelLength*1.18));
  const direction=new THREE.Vector3(0,0,1).applyQuaternion(parts.gun.getWorldQuaternion(new THREE.Quaternion())).normalize();
  const length=Math.max(4,Math.min(95,origin.distanceTo(aimPoint)));
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.024,.024,length,6),new THREE.MeshBasicMaterial({color:0xffd18b,transparent:true,opacity:.82}));
  beam.position.copy(origin).addScaledVector(direction,length/2); beam.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction);
  scene.add(beam); effects.push({mesh:beam,life:.1});
  let target=null,nearest=100;
  for(const enemy of enemies) {
    if(!enemy.visible) continue;
    const delta=enemy.position.clone().add(new THREE.Vector3(0,1,0)).sub(origin),along=delta.dot(direction);
    const miss=delta.addScaledVector(direction,-along).length();
    if(along>0&&along<95&&miss<2.5&&along<nearest) {target=enemy;nearest=along;}
  }
  if(target) {
    target.userData.hp--; burst(target.position.clone().add(new THREE.Vector3(0,1.4,0)));
    if(target.userData.hp<=0) {
      target.visible=false; destroyed++;
      $('#targetCount').textContent=String(3-destroyed).padStart(2,'0');
      $('#missionProgress').style.width=`${15+destroyed*28}%`;
      toast(destroyed===3?'MISSION COMPLETE · RIDGELINE SECURED':'DIRECT HIT · HOSTILE DISABLED');
      if(destroyed===3) $('#objectiveText').innerHTML='CROSSING SECURED <span>✓</span>';
    } else toast('HIT CONFIRMED · HOSTILE DAMAGED');
  }
  reloadTime=ammo===0?2.6:1.05;
  $('#reloadRing').classList.add('loading'); $('#reloadRing').innerHTML=`<span>${ammo===0?'RLD':'…'}</span>`;
}
function drawMap() {
  const canvas=$('#map'),ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,scale=1.65;
  ctx.clearRect(0,0,w,h); ctx.fillStyle='#28312a'; ctx.fillRect(0,0,w,h); ctx.save();
  ctx.translate(w/2-player.position.x*scale,h/2+player.position.z*scale);
  ctx.strokeStyle='#77715e'; ctx.lineWidth=9; ctx.beginPath(); ctx.moveTo(-2,-140); ctx.lineTo(0,140); ctx.stroke();
  for(const enemy of enemies) if(enemy.visible) {
    ctx.fillStyle='#db785d'; ctx.beginPath(); ctx.arc(enemy.position.x*scale,-enemy.position.z*scale,4.5,0,Math.PI*2); ctx.fill();
  }
  ctx.restore(); ctx.save(); ctx.translate(w/2,h/2); ctx.rotate(-player.rotation.y);
  ctx.fillStyle='#d1dc8a'; ctx.beginPath(); ctx.moveTo(0,-8); ctx.lineTo(5.5,7); ctx.lineTo(0,4); ctx.lineTo(-5.5,7); ctx.closePath(); ctx.fill(); ctx.restore();
}
function setPaused(value) {
  paused=value; $('#pauseOverlay').classList.toggle('hidden',!paused);
  if(deployed) $('#pauseOverlay').classList.toggle('hidden',!paused);
  pressed.clear();
}
function deploy() {
  deployed=true; paused=false; $('#introOverlay').classList.add('hidden'); $('#pauseOverlay').classList.add('hidden');
  toast('VIKING 1 · YOU ARE CLEARED TO ENGAGE');
}
function update(dt) {
  elapsed+=dt; shotCooldown=Math.max(0,shotCooldown-dt);
  if(reloadTime>0) {
    reloadTime-=dt;
    if(reloadTime<=0) {
      if(ammo===0) {ammo=12;$('#ammoCount').innerHTML='12 <i>/ 12</i>';}
      $('#reloadRing').classList.remove('loading'); $('#reloadRing').innerHTML='<span>RDY</span>';
    }
  }
  const parts=player.userData.parts;
  parts.flash.intensity=Math.max(0,parts.flash.intensity-dt*48);
  parts.flare.material.opacity=Math.max(0,parts.flare.material.opacity-dt*3.8);
  const targetVelocity=paused?0:(pressed.has('KeyW')?12:0)-(pressed.has('KeyS')?7:0);
  velocity=mix(velocity,targetVelocity,1-Math.exp(-dt*(targetVelocity===0?2.8:1.7)));
  if(!paused&&Math.abs(velocity)>.1) {
    const steer=(pressed.has('KeyD')?1:0)-(pressed.has('KeyA')?1:0),boost=pressed.has('ShiftLeft')||pressed.has('ShiftRight');
    player.rotation.y+=steer*dt*.85*Math.sign(velocity)*(boost?1.15:1);
    const factor=boost&&velocity>0?1.42:1;
    player.position.x+=Math.sin(player.rotation.y)*velocity*dt*factor;
    player.position.z+=Math.cos(player.rotation.y)*velocity*dt*factor;
    player.position.x=clamp(player.position.x,-100,100); player.position.z=clamp(player.position.z,-100,112);
  }
  player.position.y=terrain(player.position.x,player.position.z);
  parts.hull.rotation.z=mix(parts.hull.rotation.z,-velocity*.0015,dt*2);
  for(const track of parts.tracks) track.rotation.z=Math.sin(elapsed*8)*Math.min(Math.abs(velocity)*.001,.015);
  const desired=new THREE.Vector3(player.position.x-Math.sin(player.rotation.y)*10,player.position.y+5.2,player.position.z-Math.cos(player.rotation.y)*10);
  camera.position.lerp(desired,1-Math.exp(-dt*3.5));
  const look=player.position.clone().add(new THREE.Vector3(Math.sin(player.rotation.y)*11,1.5,Math.cos(player.rotation.y)*11));
  camera.lookAt(look); aimTurret();
  for(const enemy of enemies) {
    if(!enemy.visible||paused) continue;
    enemy.userData.nextShot-=dt;
    enemy.rotation.y=Math.atan2(player.position.x-enemy.position.x,player.position.z-enemy.position.z);
    if(enemy.userData.nextShot<=0) {
      enemy.userData.nextShot=7+rand()*3;
      if(enemy.position.distanceTo(player.position)<70) {
        health=Math.max(0,health-(vehicleIndex===1?5:7)); updateHealth();
        $('#damageAlert').classList.add('active'); setTimeout(()=>$('#damageAlert').classList.remove('active'),950);
        burst(player.position.clone().add(new THREE.Vector3((rand()-.5)*2,1,(rand()-.5)*2)),0xe87554);
        toast('UNDER FIRE · RETURN FIRE');
        if(health<=0) {
          health=specs[vehicleIndex].health*.55; updateHealth(); player.position.set(0,terrain(0,0),0); velocity=0;
          toast('CREW RECOVERED · RETURNING TO SECTOR');
        }
      }
    }
  }
  for(let i=effects.length-1;i>=0;i--) {
    const effect=effects[i]; effect.life-=dt;
    if(effect.group) for(const particle of effect.group.children) {
      particle.position.addScaledVector(particle.userData.velocity,dt); particle.userData.velocity.y-=4*dt;
    }
    if(effect.mesh) effect.mesh.material.opacity=Math.max(0,effect.life*7);
    if(effect.light) effect.light.intensity=Math.max(0,effect.life*32);
    if(effect.life<=0) {
      if(effect.group) scene.remove(effect.group);
      if(effect.mesh) {scene.remove(effect.mesh);effect.mesh.geometry.dispose();effect.mesh.material.dispose();}
      if(effect.light) scene.remove(effect.light);
      effects.splice(i,1);
    }
  }
  const kmh=Math.round(Math.abs(velocity)*(pressed.has('ShiftLeft')||pressed.has('ShiftRight')?5.1:3.6));
  $('#speedNum').textContent=String(kmh).padStart(2,'0'); $('#speedBar').style.width=`${Math.min(100,kmh/.68)}%`;
  $('#engineState').textContent=kmh>4?'MOBILITY':'IDLE';
  const heading=(Math.round((player.rotation.y*180/Math.PI+360)%360)+360)%360;
  const compass=heading<45||heading>=315?'N':heading<135?'E':heading<225?'S':'W';
  $('#heading').textContent=`${compass} ${String(heading).padStart(3,'0')}°`;
  $('#clock').textContent=`14:${String(32+Math.floor(elapsed/60)).padStart(2,'0')}:${String(Math.floor(elapsed%60)).padStart(2,'0')}`;
  drawMap();
}
function onPointerMove(event) {
  const rect=renderer.domElement.getBoundingClientRect();
  mouse.x=((event.clientX-rect.left)/rect.width)*2-1;
  mouse.y=-((event.clientY-rect.top)/rect.height)*2+1;
}
renderer.domElement.addEventListener('pointermove',onPointerMove);
renderer.domElement.addEventListener('pointerdown',event=>{
  if(event.button===0) {renderer.domElement.setPointerCapture?.(event.pointerId); fire();}
});
renderer.domElement.addEventListener('contextmenu',event=>event.preventDefault());
window.addEventListener('keydown',event=>{
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.code)) event.preventDefault();
  if(event.repeat) return;
  pressed.add(event.code);
  if(event.code==='Escape'&&deployed) setPaused(!paused);
  if(event.code==='KeyV'&&!paused) changeVehicle(1);
  if(event.code==='KeyQ'&&!paused) changeVehicle(-1);
  if(event.code==='Space') fire();
});
window.addEventListener('keyup',event=>pressed.delete(event.code));
window.addEventListener('blur',()=>{pressed.clear();if(deployed)setPaused(true);});
$('#deployBtn').addEventListener('click',deploy);
$('#resumeBtn').addEventListener('click',()=>setPaused(false));
$('#pauseBtn').addEventListener('click',()=>{if(deployed)setPaused(!paused);});
$('#prevVehicle').addEventListener('click',()=>{if(!paused)changeVehicle(-1);});
$('#nextVehicle').addEventListener('click',()=>{if(!paused)changeVehicle(1);});
$('#soundBtn').addEventListener('click',()=>toast('AUDIO · FIELD SILENT'));
window.addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65)); renderer.setSize(innerWidth,innerHeight);
});
updateVehicleUI(); updateHealth(); drawMap();
let previous=performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt=Math.min((now-previous)/1000,.05); previous=now;
  update(dt); renderer.render(scene,camera);
}
requestAnimationFrame(animate);
