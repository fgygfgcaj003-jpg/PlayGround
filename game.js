import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const canvas = document.querySelector('#world');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#899184');
scene.fog = new THREE.FogExp2('#899184', 0.012);
const camera = new THREE.PerspectiveCamera(57, 1, .1, 180);
const renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: false});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const hemi = new THREE.HemisphereLight(0xc8d5bb, 0x3d4436, 2.1); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe4b5, 3.2); sun.position.set(-25, 35, 12); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.camera.left=-45;sun.shadow.camera.right=45;sun.shadow.camera.top=45;sun.shadow.camera.bottom=-45;sun.shadow.bias=-.00025;scene.add(sun);
const fill = new THREE.DirectionalLight(0x9fb89a, .8); fill.position.set(20,10,-30); scene.add(fill);
const mat=(color,roughness=.9,extra={})=>new THREE.MeshStandardMaterial({color,roughness,...extra});
const mats={ground:mat('#555a48'),road:mat('#41443a'),sidewalk:mat('#77796a'),stone:mat('#706d5c'),stone2:mat('#625f52'),dark:mat('#343a33'),window:mat('#283c3a',{roughness:.55, emissive:'#273a36', emissiveIntensity:.15}),litWindow:mat('#c4a877',{roughness:.6,emissive:'#9a8051',emissiveIntensity:.45}),roof:mat('#55564b'),green:mat('#465544'),green2:mat('#58644c'),lime:mat('#d6fa71',{roughness:.35,emissive:'#a6d84e',emissiveIntensity:1}),brick:mat('#786a54'),metal:mat('#343b37',.55),player:mat('#252d29'),coat:mat('#6c7561'),skin:mat('#b99673'),patrol:mat('#b5774f'),water:mat('#364942',.3,{metalness:.15})};
// Correct material construction for selected overrides
mats.window=mat('#263b39',.45,{emissive:'#203330',emissiveIntensity:.22}); mats.litWindow=mat('#c7a36d',.5,{emissive:'#b88c4a',emissiveIntensity:.45}); mats.lime=mat('#d6fa71',.32,{emissive:'#a6d84e',emissiveIntensity:1}); mats.water=mat('#364942',.28,{metalness:.15});
const boxGeo=new THREE.BoxGeometry(1,1,1);
function cube(parent,material,x,y,z,sx,sy,sz,cast=true){const o=new THREE.Mesh(boxGeo,material);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=cast;o.receiveShadow=true;parent.add(o);return o;}
function group(parent,x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g;}

// Ground, old tram boulevard, paving and painted remnants
cube(scene,mats.ground,0,-.48,0,92,.9,92,false);
cube(scene,mats.road,0,.005,0,13,.05,92,false);
for(let side of [-1,1]){cube(scene,mats.sidewalk,side*8,.05,0,3,.12,92,false);cube(scene,mats.stone,side*10,.02,0,1,.06,92,false);}
for(let z=-42;z<44;z+=4){cube(scene,mat('#656653'),0,.04,z, .12,.025,1.7,false);}
// Cracked-square paving marks
for(let x=-42;x<44;x+=4){for(let z=-42;z<44;z+=4){if(Math.abs(x)<9)continue;let tile=cube(scene,Math.random()>.5?mats.ground:mats.stone2,x,.012,z,3.82,.025,3.82,false);tile.material=tile.material;}}
// Building row with warm windows, facades, cornices, signage and roof clutter
const buildings=[];
function makeBuilding(x,z,w,d,h,index){
 const g=group(scene,x,0,z), facade=[mats.stone,mats.stone2,mats.brick][index%3];
 cube(g,facade,0,h/2,0,w,h,d);cube(g,mats.roof,0,h+.08,0,w+.25,.2,d+.25);cube(g,mats.dark,0,h*.18,d/2+.035,w*.82,.2,.1);
 // cornice lines
 cube(g,mats.sidewalk,0,h*.73,d/2+.06,w+.14,.13,.12);cube(g,mats.sidewalk,0,h*.29,d/2+.06,w+.14,.1,.12);
 const rows=Math.floor((h-2.5)/2.3),cols=Math.max(2,Math.floor(w/2.2));
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
  const wx=-w/2+(c+.5)*w/cols, wy=1.8+r*2.15; if(Math.random()<.13)continue;
  cube(g,Math.random()<.16?mats.litWindow:mats.window,wx,wy,d/2+.07,.82,1.08,.12);
  cube(g,mats.sidewalk,wx,wy-.61,d/2+.14,.98,.1,.16);cube(g,mats.dark,wx,wy,d/2+.15,.08,1.16,.13);
 }
 // side windows
 for(let r=0;r<Math.min(3,rows);r++){cube(g,mats.window,w/2+.06,2.1+r*2.25,0,.12,1.12,1.1);}
 // rooftop utility block / tank
 cube(g,mats.dark,w*.19,h+.4,-d*.12,w*.3,.6,d*.28);cube(g,mats.metal,-w*.2,h+.7,d*.17,.5,1,.5);
 // awning
 cube(g,index%2?mats.green:mats.brick,0,3.05,d/2+.48,w*.72,.18,.8);cube(g,mats.dark,0,2.72,d/2+.75,w*.75,.12,.09);
 // sign board
 cube(g,mats.dark,-w*.22,3.85,d/2+.2,w*.34,.5,.15);
 for(let xx=-w*.32;xx<-w*.12;xx+=.1)cube(g,mats.lime,xx,3.86,d/2+.29,.025,.18,.03,false);
 buildings.push({x,z,w,d,h});return g;
}
const blockZ=[-35,-21,-7,7,21,35];
for(const z of blockZ){const index=Math.round((z+35)/14);makeBuilding(-16,z,10,11,12+(index%3)*2,index);makeBuilding(16,z,10,11,13+((index+1)%3)*2,index+1);}
// Greenery, pots, trees and alley details
function tree(x,z,s=1){const g=group(scene,x,0,z);cube(g,mats.brick,0,.8,0,.42,1.6,.42);for(let i=0;i<4;i++){const y=1.8+i*.78,scale=(2.2-i*.42)*s;const crown=cube(g,i%2?mats.green:mats.green2,(Math.random()-.5)*.2,y,0,scale,1.3,scale);crown.rotation.y=Math.random()*.8;}cube(g,mats.dark,0,.15,0,1.5,.25,1.5);}
for(const z of [-30,-17,-4,10,25,39]){tree(-8.5,z,.78);tree(8.5,z+.8,.72);}
// Street lights
for(const z of [-37,-24,-11,2,15,28,40])for(const side of [-1,1]){let x=side*6.5;cube(scene,mats.metal,x,2.3,z,.1,4.6,.1);cube(scene,mats.metal,x-side*.55,4.5,z,.95,.1,.1);cube(scene,mats.litWindow,x-side*.95,4.42,z,.35,.15,.3);}
// Scatter crates, benches, rubble
for(const [x,z] of [[-6,-26],[6,-12],[-6,8],[6,31],[-7,36]]){cube(scene,mats.brick,x,.55,z,1.1,1.1,.9);cube(scene,mats.sidewalk,x,.22,z,1.25,.12,1.02);}
for(const z of [-19,12,34]){cube(scene,mats.dark,-6,.4,z,2,.12,.45);for(const x of [-6.8,-5.2])cube(scene,mats.metal,x,.2,z,.09,.4,.09);}
// Player model
const player=group(scene,0,0,10);const body=group(player,0,0,0);
cube(body,mats.coat,0,1.15,0,.62,.95,.38);cube(body,mats.player,0,.57,.02,.53,.2,.42);cube(body,mats.skin,0,1.87,0,.4,.42,.4);cube(body,mats.dark,0,2.13,0,.46,.14,.48);cube(body,mats.dark,-.34,1.1,0,.18,.8,.2);cube(body,mats.dark,.34,1.1,0,.18,.8,.2);
const legs=[cube(body,mats.dark,-.17,.25,0,.2,.55,.23),cube(body,mats.dark,.17,.25,0,.2,.55,.23)];
// Drone mesh
const drone=group(scene,0,3,7);cube(drone,mats.dark,0,0,0,.72,.22,.48);cube(drone,mats.lime,0,-.04,-.26,.24,.12,.08);for(const [x,z] of [[-.48,-.42],[.48,-.42],[-.48,.42],[.48,.42]]){cube(drone,mats.metal,x,.04,z,.42,.06,.06);const rotor=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,.035,12),mats.dark);rotor.position.set(x*1.35,.08,z*1.35);drone.add(rotor);}
const droneLight=new THREE.PointLight(0xd6fa71,1.2,5);droneLight.position.set(0,-.25,0);drone.add(droneLight);
// Signal caches
const cachePositions=[new THREE.Vector3(-4.7,1.05,-18),new THREE.Vector3(4.8,1.05,4),new THREE.Vector3(-4.7,1.05,30)];
const caches=[];
for(let i=0;i<3;i++){const p=cachePositions[i],g=group(scene,p.x,0,p.z);cube(g,mats.dark,0,.34,0,.8,.65,.65);cube(g,mats.lime,0,.75,0,.5,.12,.5);const orb=new THREE.Mesh(new THREE.OctahedronGeometry(.28,0),mats.lime);orb.position.y=1.25;g.add(orb);const ring=new THREE.Mesh(new THREE.TorusGeometry(.7,.025,5,32),new THREE.MeshBasicMaterial({color:0xd6fa71,transparent:true,opacity:.8}));ring.rotation.x=Math.PI/2;ring.position.y=1.3;g.add(ring);const light=new THREE.PointLight(0xcaff68,1.4,6);light.position.y=1.4;g.add(light);caches.push({group:g,orb,ring,light,found:false,position:p});}
// Patrols: quiet automated sentries with broad beams, readable warm warning light
const patrols=[];
for(let i=0;i<2;i++){const g=group(scene,i===0?-3.5:3.5,0,i===0?-3:21);cube(g,mats.dark,0,1.25,0,.55,1.65,.4);cube(g,mats.patrol,0,1.8,-.01,.42,.23,.43);cube(g,mats.dark,0,2.05,0,.58,.17,.49);cube(g,mats.patrol,0,1.17,-.27,.2,.09,.04);const eye=new THREE.PointLight(0xffa65d,.7,2);eye.position.set(0,1.75,-.3);g.add(eye);const beam=new THREE.Mesh(new THREE.ConeGeometry(5,12,24,1,true),new THREE.MeshBasicMaterial({color:0xffbb70,transparent:true,opacity:.055,side:THREE.DoubleSide,depthWrite:false}));beam.position.set(0,3,-5.2);beam.rotation.x=-Math.PI/2;g.add(beam);patrols.push({group:g,homeZ:g.position.z,phase:i*3.4,beam});}
// Low rooftop skyline silhouettes and distant hills
for(let i=0;i<30;i++){const x=(Math.random()-.5)*85,z=-48-Math.random()*10,w=3+Math.random()*6,h=5+Math.random()*14;cube(scene,i%2?mats.stone2:mats.dark,x,h/2,z,w,h,3,false);}
// Interaction controls / state
const state={started:false,paused:false,ended:false,drone:false,yaw:0,pitch:.18,droneYaw:0,dronePitch:0,keys:{},moveX:0,moveY:0,scan:0,elapsed:0,battery:100,exposure:0,alert:0,toastTimer:0,noticeTimer:0,lookPointer:null,lastTime:performance.now()};
const $=s=>document.querySelector(s),hud=$('#hud'), startScreen=$('#welcome-screen'),pauseScreen=$('#pause-screen'),resultScreen=$('#result-screen'),scanPrompt=$('#scan-prompt'),crosshair=$('#crosshair');
function toast(text){$('#toast-text').textContent=text;$('#toast').classList.add('visible');state.toastTimer=2.3;}
function notice(text){$('#center-notice').textContent=text;$('#center-notice').classList.add('visible');state.noticeTimer=1.7;}
function setDrone(active){if(!state.started||state.ended)return;if(state.drone===active)return;state.drone=active;hud.classList.toggle('drone-active',active);$('#mode-label').textContent=active?'DRONE LINK':'ON FOOT';$('#device-hint').textContent=active?'Q TO RECALL':'Q TO DEPLOY';toast(active?'POCKET SCOUT LINKED':'RETURNED TO OPERATOR');state.scan=0;}
function begin(){state.started=true;startScreen.classList.add('hidden');hud.style.display='block';state.elapsed=0;state.lastTime=performance.now();toast('Signal caches located — 3 pings');}
function pause(){if(!state.started||state.ended)return;state.paused=!state.paused;pauseScreen.classList.toggle('hidden',!state.paused);}
function finish(){state.ended=true;state.drone=false;hud.classList.remove('drone-active');resultScreen.classList.remove('hidden');$('#result-time').textContent=timeFormat(state.elapsed);$('#result-exposure').textContent=state.exposure>24?'ELEVATED':'LOW';$('#result-cache-count').textContent='03 / 03';}
function timeFormat(t){const n=Math.floor(t);return `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;}
$('#start-button').addEventListener('click',begin);$('#resume-button').addEventListener('click',pause);$('#replay-button').addEventListener('click',()=>location.reload());$('#deploy-fab').addEventListener('click',()=>setDrone(!state.drone));
$('#sound-toggle').addEventListener('click',()=>{const off=document.body.classList.toggle('sound-off');$('#sound-state').textContent=off?'OFF':'ON';});
window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();state.keys[k]=true;if(k==='q'&&!e.repeat)setDrone(!state.drone);if(k==='escape'&&!e.repeat)pause();if(k==='e'||k===' ')state.keys.scan=true;});window.addEventListener('keyup',e=>{state.keys[e.key.toLowerCase()]=false;if(e.key.toLowerCase()==='e'||e.key===' ')state.keys.scan=false;});
// Pointer look; drag anywhere on the scene, with pointer lock on desktop click
canvas.addEventListener('pointerdown',e=>{if(!state.started||state.paused)return;state.lookPointer=e.pointerId;canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(state.lookPointer!==e.pointerId||!state.started)return;state.yaw-=e.movementX*.0035;state.pitch=THREE.MathUtils.clamp(state.pitch+e.movementY*.0025,-.22,.68);if(state.drone){state.droneYaw=state.yaw;state.dronePitch=state.pitch;}});
canvas.addEventListener('pointerup',e=>{if(state.lookPointer===e.pointerId)state.lookPointer=null;});
// Mobile joystick and touch look
const stick=$('#joystick'),knob=$('#joy-knob');let stickId=null,stickRect=null;
stick.addEventListener('pointerdown',e=>{stickId=e.pointerId;stickRect=stick.getBoundingClientRect();stick.setPointerCapture(e.pointerId);updateStick(e);});
stick.addEventListener('pointermove',e=>{if(e.pointerId===stickId)updateStick(e);});function updateStick(e){let dx=e.clientX-(stickRect.left+stickRect.width/2),dy=e.clientY-(stickRect.top+stickRect.height/2),len=Math.hypot(dx,dy),lim=34;if(len>lim){dx=dx/len*lim;dy=dy/len*lim;}knob.style.transform=`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`;state.moveX=dx/lim;state.moveY=dy/lim;}
function releaseStick(e){if(e.pointerId!==stickId)return;stickId=null;state.moveX=state.moveY=0;knob.style.transform='translate(-50%,-50%)';}stick.addEventListener('pointerup',releaseStick);stick.addEventListener('pointercancel',releaseStick);
let touchLook=null;canvas.addEventListener('touchstart',e=>{if(e.touches.length&&e.touches[0].clientX>innerWidth*.35){const t=e.touches[0];touchLook={id:t.identifier,x:t.clientX,y:t.clientY};}},{passive:true});canvas.addEventListener('touchmove',e=>{if(!touchLook)return;const t=[...e.touches].find(x=>x.identifier===touchLook.id);if(!t)return;const dx=t.clientX-touchLook.x,dy=t.clientY-touchLook.y;touchLook.x=t.clientX;touchLook.y=t.clientY;state.yaw-=dx*.006;state.pitch=THREE.MathUtils.clamp(state.pitch+dy*.004,-.22,.68);if(state.drone)state.droneYaw=state.yaw;},{passive:true});canvas.addEventListener('touchend',e=>{if(touchLook&&![...e.touches].some(t=>t.identifier===touchLook.id))touchLook=null;},{passive:true});
const mobileScan=$('#mobile-scan');mobileScan.addEventListener('pointerdown',e=>{e.preventDefault();state.keys.scan=true;});for(const name of ['pointerup','pointercancel','pointerleave'])mobileScan.addEventListener(name,()=>state.keys.scan=false);
let altitude=0;$('#alt-up').addEventListener('pointerdown',e=>{e.preventDefault();state.keys.altup=true});$('#alt-down').addEventListener('pointerdown',e=>{e.preventDefault();state.keys.altdown=true});for(const b of [$('#alt-up'),$('#alt-down')])for(const n of ['pointerup','pointercancel','pointerleave'])b.addEventListener(n,()=>{state.keys.altup=state.keys.altdown=false});

function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}new ResizeObserver(resize).observe(canvas);resize();
const forward=new THREE.Vector3(),right=new THREE.Vector3(),desiredCam=new THREE.Vector3(),lookTarget=new THREE.Vector3();
function updateCamera(dt){if(!state.drone){const dist=6.4;desiredCam.set(player.position.x-Math.sin(state.yaw)*dist,player.position.y+3.1+state.pitch*3,player.position.z+Math.cos(state.yaw)*dist);lookTarget.set(player.position.x,player.position.y+1.25,player.position.z);camera.position.lerp(desiredCam,1-Math.pow(.001,dt));camera.lookAt(lookTarget);}
 else{const fp=new THREE.Vector3(Math.sin(state.yaw)*Math.cos(state.pitch),Math.sin(state.pitch),-Math.cos(state.yaw)*Math.cos(state.pitch));camera.position.lerp(new THREE.Vector3(drone.position.x,drone.position.y+.08,drone.position.z),1-Math.pow(.001,dt));camera.lookAt(drone.position.clone().add(fp.multiplyScalar(20)));}}
function moveActor(dt){const keys=state.keys;let ix=state.moveX,iy=state.moveY;if(keys.a||keys.arrowleft)ix-=1;if(keys.d||keys.arrowright)ix+=1;if(keys.w||keys.arrowup)iy-=1;if(keys.s||keys.arrowdown)iy+=1;const mag=Math.hypot(ix,iy);if(mag>1){ix/=mag;iy/=mag;}
 if(state.drone){state.droneYaw=state.yaw;forward.set(Math.sin(state.yaw),0,-Math.cos(state.yaw));right.set(Math.cos(state.yaw),0,Math.sin(state.yaw));const speed=7.8;drone.position.addScaledVector(forward,-iy*speed*dt);drone.position.addScaledVector(right,ix*speed*dt);if(keys.altup||keys.r)drone.position.y+=5*dt;if(keys.altdown||keys.f)drone.position.y-=5*dt;drone.position.y=THREE.MathUtils.clamp(drone.position.y,1.3,12);drone.position.x=THREE.MathUtils.clamp(drone.position.x,-6.2,6.2);drone.position.z=THREE.MathUtils.clamp(drone.position.z,-42,42);drone.rotation.y=state.yaw;drone.rotation.z=-ix*.13;drone.rotation.x=iy*.1;
 }else if(mag>.05){forward.set(Math.sin(state.yaw),0,-Math.cos(state.yaw));right.set(Math.cos(state.yaw),0,Math.sin(state.yaw));const speed=(keys.shift?6.1:3.65);player.position.addScaledVector(forward,-iy*speed*dt);player.position.addScaledVector(right,ix*speed*dt);player.position.x=THREE.MathUtils.clamp(player.position.x,-6.5,6.5);player.position.z=THREE.MathUtils.clamp(player.position.z,-43,43);player.rotation.y=state.yaw+Math.atan2(ix,-iy)*.0;const bob=Math.sin(state.elapsed*12)*.045;body.position.y=bob;legs[0].rotation.x=Math.sin(state.elapsed*9)*.28;legs[1].rotation.x=-Math.sin(state.elapsed*9)*.28;
 }else{body.position.y=0;legs[0].rotation.x=legs[1].rotation.x=0;}}
function getScanTarget(){const actor=state.drone?drone.position:player.position;let best=null,dist=Infinity;for(const c of caches){if(c.found)continue;const d=actor.distanceTo(c.position);if(d<dist){dist=d;best=c;}}return dist<=(state.drone?3.1:2.35)?best:null;}
function scanUpdate(dt){const target=state.started&&!state.ended?getScanTarget():null;scanPrompt.classList.toggle('visible',!!target);if(!target){state.scan=Math.max(0,state.scan-dt*1.7);$('#scan-prompt .scan-ring i').style.width=`${state.scan*100}%`;return;}const scanning=state.keys.scan||state.keys.e||state.keys[' '];if(scanning){state.scan+=dt*(state.drone?1.05:.75);$('#scan-prompt .scan-ring i').style.width=`${Math.min(100,state.scan*100)}%`;if(state.scan>=1){target.found=true;target.group.visible=false;state.scan=0;const count=caches.filter(c=>c.found).length;$('#objective-count').textContent=`0${count} / 03`;$('#progress-fill').style.width=`${count/3*100}%`;$('#objective-subtitle').textContent=count===3?'All signal caches recovered':'Scan '+(3-count)+' more signal '+(3-count===1?'cache':'caches');$('#scan-flash').classList.remove('flash');void $('#scan-flash').offsetWidth;$('#scan-flash').classList.add('flash');notice(count===3?'SIGNAL SOURCE CONFIRMED':'SIGNAL CACHE RECOVERED');toast(count===3?'Operation complete — route is clear':`Cache ${count} of 3 recovered`);state.battery=Math.max(12,state.battery-4);if(count===3)setTimeout(finish,1300);}}else{state.scan=Math.max(0,state.scan-dt*.85);$('#scan-prompt .scan-ring i').style.width=`${state.scan*100}%`;}}
function patrolUpdate(dt){let closest=99;for(const p of patrols){p.phase+=dt*.53;p.group.position.z=p.homeZ+Math.sin(p.phase)*5.5;p.group.rotation.y=Math.cos(p.phase)*.5;const actor=state.drone?drone.position:player.position;const d=actor.distanceTo(p.group.position);closest=Math.min(closest,d);if(d<4.2&&!state.drone){state.exposure+=dt*2.7;state.alert=Math.min(1,state.alert+dt*.35);}else if(d<7.3&&!state.drone){state.exposure+=dt*.6;state.alert=Math.min(1,state.alert+dt*.12);}}
 state.alert=Math.max(0,state.alert-dt*.16);const alerted=state.alert>.28;hud.classList.toggle('alerted',alerted);$('#alert-label').textContent=alerted?'PATROL NEARBY':'UNDETECTED';if(state.exposure>32){state.exposure=0;state.alert=.55;notice('PATROL SWEEP — BREAK LINE OF SIGHT');}}
function updateHud(dt){if(state.toastTimer>0){state.toastTimer-=dt;if(state.toastTimer<=0)$('#toast').classList.remove('visible');}if(state.noticeTimer>0){state.noticeTimer-=dt;if(state.noticeTimer<=0)$('#center-notice').classList.remove('visible');}if(state.drone){state.battery=Math.max(0,state.battery-dt*.34);if(state.battery===0){state.battery=100;setDrone(false);toast('DRONE BATTERY RECOVERED');}}$('#battery-value').textContent=`${Math.round(state.battery)}%`;$('#battery-fill').style.width=`${state.battery}%`;$('#link-value').textContent=state.drone&&Math.abs(drone.position.x)>5?'WEAK':'STRONG';if(state.drone&&Math.abs(drone.position.x)>5)$('#link-value').style.color='#ffc080';else $('#link-value').style.color='';$('#mission-clock').textContent=timeFormat(state.elapsed);}
function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-state.lastTime)/1000,.05);state.lastTime=now;if(state.started&&!state.paused&&!state.ended){state.elapsed+=dt;moveActor(dt);patrolUpdate(dt);scanUpdate(dt);updateHud(dt);}else if(!state.started){caches.forEach((c,i)=>{c.orb.rotation.y+=dt*.65;c.orb.position.y=1.25+Math.sin(now*.001+i)*.1;c.ring.rotation.z+=dt*.35;});drone.rotation.y+=dt*.3;}
 caches.forEach((c,i)=>{if(!c.found){c.orb.rotation.y+=dt*.65;c.orb.position.y=1.25+Math.sin(now*.001+i)*.12;c.ring.rotation.z+=dt*.32;c.light.intensity=1.15+Math.sin(now*.002+i)*.35;}});patrols.forEach((p,i)=>{if(!state.started)p.group.position.z=p.homeZ+Math.sin(now*.00035+i*3.4)*5.5;});updateCamera(dt);renderer.render(scene,camera);}
requestAnimationFrame(animate);
