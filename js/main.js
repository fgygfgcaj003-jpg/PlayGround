import * as THREE from 'three';
import { createMaterials, makeSignMaterial } from './materials.js';
import { resolveCircleCollisions, setShadow, angleDelta, moveAngle, clamp, damp } from './util.js';

const game=document.getElementById('game');
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x87918a); scene.fog=new THREE.FogExp2(0x87918a,.006);
const camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.08,700); scene.add(camera);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;game.appendChild(renderer.domElement);
const {T,M}=createMaterials(renderer);scene.environment=null;
scene.add(new THREE.HemisphereLight(0xbad0df,0x4a503a,1.8));const sun=new THREE.DirectionalLight(0xffe7c1,3.2);sun.position.set(-90,130,-40);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-120;sun.shadow.camera.right=120;sun.shadow.camera.top=120;sun.shadow.camera.bottom=-120;scene.add(sun);

const colliders=[];const interactables=[];const npcs=[];const enemies=[];const clock=new THREE.Clock();
function box(x,z,w,d,h=5,mat=M.concrete){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);o.position.set(x,h/2,z);o.receiveShadow=o.castShadow=true;scene.add(o);colliders.push({minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2});return o}
function groundMat(x,z,w,d,mat){const o=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);o.rotation.x=-Math.PI/2;o.position.set(x,0,z);o.receiveShadow=true;scene.add(o)}

// terrain
groundMat(0,0,260,260,M.grass);groundMat(0,18,48,170,M.asphalt);groundMat(0,0,180,70,M.dirt);
// roads and perimeter
groundMat(0,-25,260,18,M.asphalt);for(let i=-110;i<110;i+=12){groundMat(i,-25,1,.1,M.white)}
// Headquarters shell: open interior and a usable front entrance.
const hqFloor=new THREE.Mesh(new THREE.PlaneGeometry(38,20),M.parquet);hqFloor.rotation.x=-Math.PI/2;hqFloor.position.y=.035;scene.add(hqFloor);
function wall(x,z,w,d,mat=M.plasterCream){const o=new THREE.Mesh(new THREE.BoxGeometry(w,10,d),mat);o.position.set(x,5,z);o.castShadow=o.receiveShadow=true;scene.add(o);colliders.push({minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2});return o}
const facade=new THREE.Group();scene.add(facade);
for(let i=-15;i<=15;i+=10){for(const z of [-10.05,10.05]){const win=new THREE.Mesh(new THREE.BoxGeometry(5,3,.12),M.glassLit);win.position.set(i,6,z);facade.add(win)}}
wall(-16,-10,6,.35);wall(16,-10,6,.35);wall(0,10,38,.35);wall(-19,0,.35,20);wall(19,0,.35,20);
const door=new THREE.Mesh(new THREE.BoxGeometry(5,6,.25),M.woodDark);door.position.set(0,3,-10.16);scene.add(door);const doorCollider={minX:-2.5,maxX:2.5,minZ:-10.8,maxZ:-9.6};colliders.push(doorCollider);interactables.push({object:door,label:'Открыть входную дверь',type:'door'});
// interior practical furniture
for(let x=-14;x<=14;x+=7){const desk=new THREE.Mesh(new THREE.BoxGeometry(5,1.2,1.5),M.woodDark);desk.position.set(x,2,-6);scene.add(desk);setShadow(desk)}
for(let z=3;z<9;z+=3){const map=new THREE.Mesh(new THREE.BoxGeometry(7,4,.12),M.mapGermany);map.position.set(-14,5,z);map.rotation.y=Math.PI/2;scene.add(map)}
const generalDesk=new THREE.Mesh(new THREE.BoxGeometry(8,1.2,3),M.woodDark);generalDesk.position.set(12,2,7);scene.add(generalDesk);const general=createNPC(12,4,'Генерал С. М. Кузнецов','general');general.userData.dialog=true;interactables.push({object:general,label:'Поговорить с генералом',type:'general'});
// signs
function sign(text,x,y,z,rot=0){const s=new THREE.Mesh(new THREE.PlaneGeometry(5,1),makeSignMaterial(text,{fontSize:66}));s.position.set(x,y,z);s.rotation.y=rot;scene.add(s)}sign('КОМЕНДАТУРА',0,8,-10.01);sign('ШАЛТЕР ГЕНЕРАЛА',12,8,10,-Math.PI/2);
// garage block right
for(let i=0;i<3;i++){const x=48+i*18;box(x,25,16,14,7,M.corrugated);const door=new THREE.Mesh(new THREE.BoxGeometry(10,5,.25),M.steelDark);door.position.set(x,2.5,17.8);scene.add(door)}
// gate and watchtowers
function tower(x,z){const g=new THREE.Group();const legs=()=>{for(const sx of [-1.7,1.7])for(const sz of [-1.7,1.7]){const p=new THREE.Mesh(new THREE.BoxGeometry(.25,8,.25),M.steelDark);p.position.set(sx,4,sz);g.add(p)}};legs();const cab=new THREE.Mesh(new THREE.BoxGeometry(4.5,3,4.5),M.woodDark);cab.position.y=8.5;g.add(cab);g.position.set(x,0,z);scene.add(g)}tower(-42,-24);tower(42,-24);
// fencing
for(let x=-120;x<=120;x+=5){const post=new THREE.Mesh(new THREE.BoxGeometry(.18,3,.18),M.steelDark);post.position.set(x,1.5,-35);scene.add(post)}

function createTank(){const g=new THREE.Group();const armor=M.armorGreen;const hull=new THREE.Mesh(new THREE.BoxGeometry(6.8,1.25,3.1),armor);hull.position.y=1.8;g.add(hull);const upper=new THREE.Mesh(new THREE.BoxGeometry(5.7,.85,2.7),M.armorGreenLight);upper.position.set(.2,2.7,0);g.add(upper);for(const z of [-1.75,1.75]){const track=new THREE.Mesh(new THREE.BoxGeometry(7.2,1.3,.65),M.rubber);track.position.set(0,1.15,z);g.add(track);for(let x=-3.2;x<3.4;x+=.72){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.48,.48,.18,16),M.steelDark);wheel.rotation.x=Math.PI/2;wheel.position.set(x,1.15,z+(z>0?.36:-.36));g.add(wheel)}}const turret=new THREE.Mesh(new THREE.CylinderGeometry(1.55,1.75,1.1,24),armor);turret.position.set(.3,3.55,0);g.add(turret);const gun=new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,6,16),M.gunMetal);gun.rotation.z=Math.PI/2;gun.position.set(3.25,3.65,0);g.add(gun);const hatch=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.18,20),M.armorGreenDark);hatch.position.set(.3,4.18,0);g.add(hatch);g.position.set(48,0,30);g.rotation.y=Math.PI/2;scene.add(g);setShadow(g);return g}
const tank=createTank();const tankObj={group:tank,yaw:tank.rotation.y,speed:0,turret:tank.children.find(o=>o.geometry?.type==='CylinderGeometry')};
interactables.push({object:tank,label:'Сесть в Т-54',type:'tank'});

function createNPC(x,z,name,kind='soldier'){const g=new THREE.Group();const legs=new THREE.Mesh(new THREE.CapsuleGeometry(.24,.65,4,8),M.fabricGreen);legs.position.y=1.05;g.add(legs);const body=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.9,4,8),M.fabricOlive);body.position.y=1.85;g.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.28,12,8),kind==='general'?M.skinDark:M.skin);head.position.y=2.65;g.add(head);const cap=new THREE.Mesh(new THREE.CylinderGeometry(.34,.38,.16,12),M.fabricGreen);cap.position.y=2.91;g.add(cap);g.position.set(x,0,z);scene.add(g);setShadow(g);g.userData={name,kind,baseX:x,baseZ:z,phase:Math.random()*6};npcs.push(g);return g}
for(let i=0;i<14;i++){createNPC(-32+i*5, -18+(i%3)*5, i<3?'Механик':'Рядовой');}
for(let i=0;i<5;i++){createNPC(-20+i*8,15+(i%2)*3,'Солдат срочной службы');}

// sky dome
const dome=new THREE.Mesh(new THREE.SphereGeometry(300,32,16),new THREE.MeshBasicMaterial({map:T.envEquirect||T.windowCold,side:THREE.BackSide,fog:false}));scene.add(dome);

// player
const player={x:-2,z:-20,yaw:0,pitch:0,mode:'foot',seat:'gunner'};
const keys={};addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE')interact();if(e.code==='KeyM')toggleMissions();if(e.code==='KeyF')toggleMissions();if(e.code==='Digit1')setSeat('driver');if(e.code==='Digit2')setSeat('gunner');if(e.code==='Digit3')setSeat('loader')});addEventListener('keyup',e=>keys[e.code]=false);
let locked=false;renderer.domElement.addEventListener('click',()=>{if(!isTouch())renderer.domElement.requestPointerLock?.()});document.addEventListener('pointerlockchange',()=>locked=document.pointerLockElement===renderer.domElement);document.addEventListener('mousemove',e=>{if(locked){if(player.mode==='foot'){player.yaw-=e.movementX*.002;player.pitch=clamp(player.pitch-e.movementY*.002,-1.35,1.35)}else{player.yaw-=e.movementX*.0016}}});

function nearestInteract(){let best=null,bd=3.2;for(const it of interactables){const p=it.object.getWorldPosition(new THREE.Vector3());const d=Math.hypot(p.x-(player.mode==='foot'?player.x:tankObj.group.position.x),p.z-(player.mode==='foot'?player.z:tankObj.group.position.z));if(d<bd){bd=d;best=it}}return best}
function interact(){const it=nearestInteract();if(!it)return;if(it.type==='general')showDialog(['Генерал С. М. Кузнецов','Слушай мою команду, товарищ. Войска НАТО прорвали линию обороны в ГДР.','Возьми Т-54 в гараже. Первые три этапа — очистка города, дальше ведём контратаки против колонн НАТО.','Оперативная карта уже открыта. На ней десять этапов. Удачи.'],0,()=>unlockMissions());if(it.type==='tank')enterTank();if(it.type==='door')showPrompt('Запретная зона');}

function enterTank(){player.mode='tank';document.body.className='tankMode';document.getElementById('tankHud').classList.remove('hidden');document.getElementById('minimap').classList.remove('hidden');showToast('ТИППОВОЙ ТАНК','Т-54 · экипаж в распоряжении');}
function exitTank(){player.mode='foot';document.body.className='footMode';document.getElementById('tankHud').classList.add('hidden');document.getElementById('minimap').classList.add('hidden');player.x=tankObj.group.position.x+5;player.z=tankObj.group.position.z}
function setSeat(seat){if(player.mode!=='tank')return;player.seat=seat;document.querySelectorAll('.stations button').forEach(b=>b.classList.toggle('on',b.dataset.seat===seat));}
document.querySelectorAll('.stations button').forEach(b=>b.onclick=()=>setSeat(b.dataset.seat));

let missionUnlocked=false;const stages=[['1','Прорыв к Магдебургской трассе','Очистка города'],['2','Перекрыть проспект Кайзера','Танк и пехота противника'],['3','Освободить вокзал','Последняя зона в городе'],['4','Перехватить колонну','Северо-западная ГДР'],['5','Разведка моста Эльбы','Уничтожить дозорные посты'],['6','Блокпост на Ясенхайде','Захватить укрепление'],['7','Арьергард дивизии НАТО','Удержать позицию'],['8','Воздушная группа «Бельведер»','Догнать колонну ПВО'],['9','Транспорт в Ксенице','Уничтожить конвой снабжения'],['10','Прорыв на Саксонию','Финальное задание']];
function unlockMissions(){missionUnlocked=true;buildStages();toggleMissions(true);showToast('ОТКРЫТЫ ОПЕРАТИВНЫЕ ЭТАПЫ','10 этапов · 3 городских операции')}
function toggleMissions(force){const panel=document.getElementById('missions');if(typeof force==='boolean'){panel.classList.toggle('open',force)}else{panel.classList.toggle('open')}}
// mission panel is controlled directly by its dedicated buttons
function buildStages(){const l=document.getElementById('stageList');l.innerHTML='';stages.forEach((s,i)=>{const d=document.createElement('div');d.className='stage'+(i===0?' active':'');d.innerHTML=`<b>ЭТАП ${s[0]} · ${s[1]}</b><span>${missionUnlocked?s[2]:'Требуется доклад генерала'}</span>`;d.onclick=()=>{if(missionUnlocked){document.querySelectorAll('.stage').forEach(x=>x.classList.remove('active'));d.classList.add('active');showToast('ЭТАП '+s[0],s[1]);toggleMissions(false)}};l.appendChild(d)})}buildStages();
document.getElementById('missionTab').onclick=()=>document.getElementById('missions').classList.toggle('open');document.getElementById('closeM').onclick=()=>document.getElementById('missions').classList.remove('open');

function showPrompt(txt){const p=document.getElementById('prompt');p.textContent=txt;p.classList.remove('hidden');clearTimeout(showPrompt.t);showPrompt.t=setTimeout(()=>p.classList.add('hidden'),1500)}
let toastTimer;function showToast(t,s){document.getElementById('toastTitle').textContent=t;document.getElementById('toastText').textContent=s;document.getElementById('missionToast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>document.getElementById('missionToast').classList.remove('show'),3800)}
let dialogLines=[],dialogIndex=0,dialogDone=()=>{};function showDialog(lines,index,done){dialogLines=lines;dialogIndex=index||0;dialogDone=done||(()=>{});const d=document.getElementById('dialog');d.classList.remove('hidden');renderDialog()}
function renderDialog(){const line=dialogLines[dialogIndex];if(dialogIndex===0){document.getElementById('speaker').textContent=line}else{document.getElementById('speaker').textContent=dialogLines[0];document.getElementById('dialogText').textContent=line}}document.getElementById('dialogNext').onclick=()=>{if(dialogIndex<dialogLines.length-1){dialogIndex++;renderDialog()}else{document.getElementById('dialog').classList.add('hidden');dialogDone()}};

// simplistic fire and impact
function shoot(){if(player.mode!=='tank')return;const origin=new THREE.Vector3();tankObj.group.localToWorld(origin.set(5,3.7,0));const dir=new THREE.Vector3(Math.sin(tankObj.yaw),0,Math.cos(tankObj.yaw)); // shell tracer
const beam=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,60,8),new THREE.MeshBasicMaterial({color:0xffd38a}));beam.rotation.x=Math.PI/2;beam.position.copy(origin).add(dir.clone().multiplyScalar(30));beam.position.y=3.5;scene.add(beam);setTimeout(()=>scene.remove(beam),120);for(const e of enemies){const p=e.position,d=e.position.clone().sub(origin);if(d.dot(dir)>0&&d.length()<55&&e.userData.hp>0){e.userData.hp-=100;if(e.userData.hp<=0)e.visible=false}}}
addEventListener('mousedown',e=>{if(e.button===0&&player.mode==='tank')shoot()});document.getElementById('touchFire').onclick=shoot;document.getElementById('touchInteract').onclick=interact;

// enemies as silhouettes around outer map
function makeEnemyTank(x,z){const g=createTank();g.position.set(x,0,z);g.traverse(o=>{if(o.isMesh)o.material=M.armorTan});g.userData.hp=100;enemies.push(g);return g}makeEnemyTank(-75,-55);makeEnemyTank(-95,-62);makeEnemyTank(82,-48);

// minimap
const map=document.getElementById('mapCanvas'),mctx=map.getContext('2d');function drawMap(){mctx.clearRect(0,0,170,170);mctx.fillStyle='#59604e';mctx.fillRect(0,0,170,170);mctx.fillStyle='#747868';mctx.fillRect(68,0,34,170);mctx.fillRect(0,75,170,20);mctx.fillStyle='#30372f';mctx.fillRect(58,48,54,40);mctx.fillStyle='#d7ca91';const x=85+tankObj.group.position.x*.55,z=85+tankObj.group.position.z*.55;mctx.beginPath();mctx.arc(clamp(x,8,162),clamp(z,8,162),4,0,6.28);mctx.fill();for(const e of enemies){if(e.visible){mctx.fillStyle='#b54a3a';mctx.fillRect(clamp(85+e.position.x*.55,5,165),clamp(85+e.position.z*.55,5,165),5,5)}}}

// touch controls
let touchMove={x:0,y:0};const stick=document.getElementById('stick');stick.addEventListener('touchmove',e=>{const r=stick.getBoundingRect?.()||stick.getBoundingClientRect();const t=e.touches[0];touchMove.x=(t.clientX-(r.left+r.width/2))/(r.width/2);touchMove.y=(t.clientY-(r.top+r.height/2))/(r.height/2);e.preventDefault()},{passive:false});stick.addEventListener('touchend',()=>touchMove={x:0,y:0});function isTouch(){return matchMedia('(pointer:coarse)').matches}

// camera and animation
camera.position.set(player.x,1.75,player.z);
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);
if(player.mode==='foot'){let mx=(keys.KeyD?1:0)-(keys.KeyA?1:0),mz=(keys.KeyW?1:0)-(keys.KeyS?1:0);mx+=touchMove.x;mz-=touchMove.y;const lx=mx*Math.cos(player.yaw)+mz*Math.sin(player.yaw),lz=-mx*Math.sin(player.yaw)+mz*Math.cos(player.yaw);let nx=player.x+lx*dt*5,nz=player.z+lz*dt*5;if(nx<-18||nx>18||nz<-9||nz>9){[nx,nz]=resolveCircleCollisions(nx,nz,.35,colliders)};player.x=nx;player.z=nz;camera.position.set(player.x,1.75,player.z);camera.rotation.set(player.pitch,player.yaw,0,'YXZ')}else{let throttle=(keys.KeyW?1:0)-(keys.KeyS?1:0);throttle+=-touchMove.y;tankObj.speed=damp(tankObj.speed,throttle*8,3,dt);let steer=(keys.KeyD?1:0)-(keys.KeyA?1:0);steer+=touchMove.x;tankObj.yaw+=steer*dt*.55*Math.sign(tankObj.speed||1);tankObj.group.rotation.y=tankObj.yaw;tankObj.group.position.x+=Math.sin(tankObj.yaw)*tankObj.speed*dt;tankObj.group.position.z+=Math.cos(tankObj.yaw)*tankObj.speed*dt;camera.position.copy(tankObj.group.position).add(new THREE.Vector3(Math.sin(tankObj.yaw)*-5,4.4,Math.cos(tankObj.yaw)*-5));camera.lookAt(tankObj.group.position.clone().add(new THREE.Vector3(Math.sin(tankObj.yaw)*18,3,Math.cos(tankObj.yaw)*18)))}
for(let i=0;i<npcs.length;i++){const n=npcs[i];if(n.userData.kind!=='general'){n.position.x=n.userData.baseX+Math.sin(clock.elapsedTime*.25+n.userData.phase)*.8;n.position.z=n.userData.baseZ+Math.cos(clock.elapsedTime*.18+n.userData.phase)*.5;n.rotation.y=Math.sin(clock.elapsedTime*.4+n.userData.phase)}}
const it=nearestInteract();document.getElementById('prompt').textContent=it?`[E] ${it.label}`:'';document.getElementById('prompt').classList.toggle('hidden',!it||document.getElementById('dialog').classList.contains('hidden')===false);drawMap();renderer.render(scene,camera)}animate();
addEventListener('keydown',e=>{if(e.code==='KeyX'&&player.mode==='tank')exitTank()});

// environment is ready
