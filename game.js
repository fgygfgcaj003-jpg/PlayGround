import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js';

const canvas=document.querySelector('#scene');
const mobile=matchMedia('(pointer: coarse)').matches||innerWidth<720;
document.querySelector('#qualityLabel').textContent=`QUALITY · ${mobile?'MOBILE':'HIGH'}`;
const renderer=new THREE.WebGLRenderer({canvas,antialias:!mobile,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.35:1.8));renderer.setSize(innerWidth,innerHeight,false);
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
renderer.shadowMap.enabled=!mobile;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#718087');scene.fog=new THREE.FogExp2('#839096',.0085);
const camera=new THREE.PerspectiveCamera(63,innerWidth/innerHeight,.1,260);
scene.add(new THREE.HemisphereLight('#bed9e1','#10191d',1.65));
const moon=new THREE.DirectionalLight('#d5e5e3',2.25);moon.position.set(-16,29,-12);moon.castShadow=!mobile;moon.shadow.mapSize.set(1024,1024);moon.shadow.camera.left=-32;moon.shadow.camera.right=32;moon.shadow.camera.top=35;moon.shadow.camera.bottom=-35;scene.add(moon);
const cityGlow=new THREE.PointLight('#f98b4c',35,44,2);cityGlow.position.set(-10,4,-26);scene.add(cityGlow);
const roadGlow=new THREE.PointLight('#d8efff',22,38,2);roadGlow.position.set(9,5,6);scene.add(roadGlow);
const mat=(color,roughness=.8,metalness=0,extra={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...extra});
const asphalt=mat('#20292d',.96),curbMat=mat('#7c8784',.75),lineMat=new THREE.MeshBasicMaterial({color:'#dedfcf'});
const rubberMat=mat('#0b1012',.96),glassMat=new THREE.MeshStandardMaterial({color:'#17272b',roughness:.2,metalness:.18,transparent:true,opacity:.88});
const redLamp=new THREE.MeshStandardMaterial({color:'#ff3b35',emissive:'#a21a13',emissiveIntensity:2});
const headLamp=new THREE.MeshStandardMaterial({color:'#fff6ce',emissive:'#fff2bd',emissiveIntensity:3.1});
const road=new THREE.Mesh(new THREE.PlaneGeometry(22,240),asphalt);road.rotation.x=-Math.PI/2;road.position.set(0,-.04,-91);road.receiveShadow=true;scene.add(road);
const shoulderMat=mat('#555b57',.98);
for(const x of [-12.2,12.2]){const shoulder=new THREE.Mesh(new THREE.BoxGeometry(2.4,.08,240),shoulderMat);shoulder.position.set(x,-.06,-91);scene.add(shoulder);}
const ground=new THREE.Mesh(new THREE.PlaneGeometry(240,260),mat('#26322f',1));ground.rotation.x=-Math.PI/2;ground.position.set(0,-.16,-91);scene.add(ground);
const roadPieces=[];
for(let i=0;i<20;i++){
 const z=-i*12;
 for(const x of [-10.8,10.8]){const edge=new THREE.Mesh(new THREE.BoxGeometry(.2,.07,12),lineMat);edge.position.set(x,.005,z-5);scene.add(edge);roadPieces.push(edge);}
 for(const x of [-4.3,4.3]){const dash=new THREE.Mesh(new THREE.BoxGeometry(.12,.035,5.4),lineMat);dash.position.set(x,.012,z-5.8);scene.add(dash);roadPieces.push(dash);}
 const seam=new THREE.Mesh(new THREE.BoxGeometry(21,.008,.035),mat('#30383a'));seam.position.set(0,.006,z-11.7);scene.add(seam);roadPieces.push(seam);
}
const carPaints=['#bf372c','#ce9b38','#457872','#ded7c3','#526c9b','#6d7272'];
const cars=[];
function makeCar(color='#c83e31',playerCar=false){
 const root=new THREE.Group(),paint=new THREE.MeshStandardMaterial({color,roughness:.27,metalness:.45});
 const body=new THREE.Mesh(new THREE.BoxGeometry(1.95,.58,4.15),paint);body.position.y=.78;body.castShadow=true;body.receiveShadow=true;root.add(body);
 const hood=new THREE.Mesh(new THREE.BoxGeometry(1.72,.13,1.12),paint);hood.position.set(0,1.09,-1.34);root.add(hood);
 const trunk=new THREE.Mesh(new THREE.BoxGeometry(1.72,.16,.66),paint);trunk.position.set(0,1.06,1.68);root.add(trunk);
 const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.54,.72,1.93),glassMat);cabin.position.set(0,1.38,.05);cabin.castShadow=true;root.add(cabin);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(1.38,.12,.98),paint);roof.position.set(0,1.77,.06);root.add(roof);
 const bumpMat=mat('#252b2a',.42,.25);
 for(const z of [-2.08,2.08]){const bumper=new THREE.Mesh(new THREE.BoxGeometry(1.96,.2,.16),bumpMat);bumper.position.set(0,.56,z);root.add(bumper);}
 const wheels=[];
 for(const x of [-1,1])for(const z of [-1.34,1.32]){
  const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.37,.37,.22,14),rubberMat);wheel.rotation.z=Math.PI/2;wheel.position.set(x,.51,z);wheel.castShadow=true;root.add(wheel);wheels.push(wheel);
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.23,12),mat('#98a2a0',.32,.7));hub.rotation.z=Math.PI/2;hub.position.copy(wheel.position);root.add(hub);
 }
 for(const x of [-.64,.64]){
  const front=new THREE.Mesh(new THREE.BoxGeometry(.48,.16,.08),headLamp);front.position.set(x,.98,-2.11);root.add(front);
  const tail=new THREE.Mesh(new THREE.BoxGeometry(.47,.13,.08),redLamp);tail.position.set(x,.94,2.11);root.add(tail);
  if(playerCar){const beam=new THREE.SpotLight('#d9eddb',24,52,.38,.72,1.6);beam.position.set(x,.92,-2.05);beam.target.position.set(x*1.35,0,-23);root.add(beam,beam.target);}
 }
 if(playerCar){const under=new THREE.PointLight('#d8ff58',13,5,2);under.position.set(0,.2,0);root.add(under);const spoiler=new THREE.Mesh(new THREE.BoxGeometry(1.7,.09,.3),paint);spoiler.position.set(0,1.36,1.91);root.add(spoiler);const stripe=new THREE.Mesh(new THREE.BoxGeometry(.095,.012,1.1),mat('#e2ff77',.3,.28,{emissive:'#65792a',emissiveIntensity:.3}));stripe.position.set(0,1.164,-1.31);root.add(stripe);}
 root.userData={wheels,paint};scene.add(root);return root;
}
const player=makeCar('#aa372a',true);player.position.set(0,0,1.5);
const windowMats=[mat('#23363b',.5,.16,{emissive:'#b77543',emissiveIntensity:.32}),mat('#26383b',.5,.16,{emissive:'#e4c078',emissiveIntensity:.36}),mat('#172c36',.44,.15,{emissive:'#648fa0',emissiveIntensity:.32}),mat('#17252d',.5,.15,{emissive:'#bd6250',emissiveIntensity:.26})];
const buildings=[];
function makeBuilding(x,z,seed){
 const rng=n=>{const a=Math.sin(seed*127.1+n*311.7)*43758.5453;return a-Math.floor(a);};
 const w=5+rng(1)*7,d=6+rng(2)*9,h=10+rng(3)*35,base=['#596363','#55585a','#63605a','#49575b','#64635d'][Math.floor(rng(4)*5)];
 const building=new THREE.Group(),shell=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(base,.96));shell.position.y=h/2-.14;shell.castShadow=true;shell.receiveShadow=true;building.add(shell);
 const floors=Math.floor(h/2.1),cols=Math.floor(w/1.35);
 for(let f=0;f<floors;f++)for(let c=0;c<cols;c++){
  if(rng(f*13+c*7)>.79)continue;const ww=Math.min(.59,(w-.7)/cols*.68),wh=.76,wm=windowMats[Math.floor(rng(f*31+c*9+2)*windowMats.length)];
  for(const side of [-1,1]){const win=new THREE.Mesh(new THREE.PlaneGeometry(ww,wh),wm);win.position.set(-w/2+(c+.5)*w/cols,h*.18+f*2.08,side*(d/2+.006));if(side===-1)win.rotation.y=Math.PI;building.add(win);}
 }
 const roof=new THREE.Mesh(new THREE.BoxGeometry(w+.22,.22,d+.22),mat('#353f40',.9));roof.position.y=h-.18;building.add(roof);
 if(seed%4===0){const sign=new THREE.Mesh(new THREE.BoxGeometry(w*.55,.65,.08),new THREE.MeshBasicMaterial({color:seed%8?'#d9d3ae':'#d14e36'}));sign.position.set(0,Math.min(h*.68,h-2),-d/2-.06);building.add(sign);}
 building.position.set(x,-.12,z);scene.add(building);buildings.push({root:building,x,z,w,d});
}
const buildingCount=mobile?28:42;
for(let i=0;i<buildingCount;i++){const side=i%2?1:-1,row=Math.floor(i/2),z=-row*9-8,seed=i+11;makeBuilding(side*(10+(seed%5)*2.8),z,seed);}
const lamps=[];
function makeLamp(x,z,seed){
 const group=new THREE.Group(),poleMat=mat('#384548',.36,.62),lum=new THREE.MeshStandardMaterial({color:'#fff1c8',emissive:'#ffbe68',emissiveIntensity:3});
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.075,.12,5.2,8),poleMat);pole.position.y=2.6;group.add(pole);
 const arm=new THREE.Mesh(new THREE.BoxGeometry(.13,.13,2.1),poleMat);arm.position.set(0,5.05,x<0?1:-1);group.add(arm);
 const bulb=new THREE.Mesh(new THREE.BoxGeometry(.46,.13,.34),lum);bulb.position.set(0,4.98,x<0?2:-2);group.add(bulb);
 if(seed%3===0){const light=new THREE.PointLight('#ffbb78',18,18,2);light.position.copy(bulb.position);light.position.y=4.8;group.add(light);}
 group.position.set(x,0,z);scene.add(group);lamps.push(group);
}
for(let i=0;i<16;i++)makeLamp(i%2?-11.6:11.6,-i*14-4,i);
const traffic=[];
function spawnTraffic(index,zOverride){
 const laneX=[-6.5,-2.15,2.15,6.5],car=makeCar(carPaints[index%carPaints.length]);
 car.scale.setScalar(.92);car.position.set(laneX[(index*3+1)%4],0,zOverride??(-40-index*28));
 traffic.push({root:car,lane:car.position.x,phase:index*.8,speed:.28+(index%4)*.1,passed:false});
}
for(let i=0;i<(mobile?5:7);i++)spawnTraffic(i);

const keys={};
let started=false,paused=false,muted=true;
let velocity=0,steer=0,playerX=0,distance=0,nitro=100,boosting=false,collisionLock=0,shake=0;
let toastTimer=0,elapsed=0,score=0,audio=null,engineOsc=null,engineGain=null;
const bestEl=document.querySelector('#best');
let best=Number(localStorage.getItem('astra6-best')||0);bestEl.textContent=String(best).padStart(3,'0');
const format=n=>String(Math.floor(n)).padStart(3,'0');
function showToast(text,points){const el=document.querySelector('#toast');el.innerHTML=`${text} <b>+${points}</b>`;el.classList.add('show');toastTimer=1.45;score+=points;}
function startEngine(){if(!audio){audio=new(window.AudioContext||window.webkitAudioContext)();engineOsc=audio.createOscillator();engineGain=audio.createGain();engineOsc.type='sawtooth';engineOsc.frequency.value=55;engineGain.gain.value=0;engineOsc.connect(engineGain);engineGain.connect(audio.destination);engineOsc.start();}if(audio.state==='suspended')audio.resume();}
function begin(){if(!started){started=true;startEngine();document.querySelector('#menuScreen').classList.add('closed');document.querySelector('#hud').classList.add('active');document.querySelector('#mobileControls').classList.toggle('enabled',mobile);document.querySelector('#raceStatus').textContent='FREE DRIVE';document.querySelector('#mobileControls').style.display=mobile?'flex':'none';}else if(paused){paused=false;document.querySelector('#pauseScreen').classList.add('hidden');}}
document.querySelector('#startButton').addEventListener('click',begin);
document.querySelector('#resumeButton').addEventListener('click',begin);
document.querySelector('#soundButton').addEventListener('click',()=>{muted=!muted;document.querySelector('#soundIcon').textContent=muted?'♫':'♪';if(engineGain)engineGain.gain.setTargetAtTime(muted?0:.018,audio.currentTime,.12);});
window.addEventListener('keydown',e=>{keys[e.code]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();if(e.code==='Escape'){if(!started){begin();return;}paused=!paused;document.querySelector('#pauseScreen').classList.toggle('hidden',!paused);}if((e.code==='Enter'||e.code==='Space')&&!started)begin();});
window.addEventListener('keyup',e=>{keys[e.code]=false;});
const touchState={};
for(const button of document.querySelectorAll('[data-control]')){const action=button.dataset.control;const down=e=>{e.preventDefault();touchState[action]=true;button.classList.add('pressed');button.setPointerCapture?.(e.pointerId);};const up=e=>{e.preventDefault();touchState[action]=false;button.classList.remove('pressed');};button.addEventListener('pointerdown',down);button.addEventListener('pointerup',up);button.addEventListener('pointercancel',up);button.addEventListener('lostpointercapture',up);}
function input(name){if(name==='left')return keys.ArrowLeft||keys.KeyA||touchState.left;if(name==='right')return keys.ArrowRight||keys.KeyD||touchState.right;if(name==='accelerate')return keys.ArrowUp||keys.KeyW||keys.KeyZ||touchState.accelerate;if(name==='brake')return keys.ArrowDown||keys.KeyS||keys.Space||touchState.brake;if(name==='boost')return keys.ShiftLeft||keys.ShiftRight||touchState.boost;return false;}
function resize(){camera.aspect=innerWidth/innerHeight;camera.fov=mobile?67:63;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight,false);renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.35:1.8));}
window.addEventListener('resize',resize);
function update(dt){
 elapsed+=dt;
 if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)document.querySelector('#toast').classList.remove('show');}
 if(paused)return;
 const accelerating=started&&input('accelerate'),braking=started&&input('brake');
 boosting=started&&input('boost')&&nitro>0&&velocity>12;
 if(started){
  const target=accelerating?54:braking?Math.max(0,velocity-21):10,lambda=accelerating?2.45:braking?4.8:1.15;
  velocity=THREE.MathUtils.damp(velocity,target,lambda,dt);
  if(boosting){velocity=Math.min(68,velocity+22*dt);nitro=Math.max(0,nitro-29*dt);}else nitro=Math.min(100,nitro+(accelerating?2.3:4.7)*dt);
  const direction=(input('right')?1:0)-(input('left')?1:0),steerFactor=THREE.MathUtils.clamp(velocity/25,.34,1.12);
  steer=THREE.MathUtils.damp(steer,direction,6.6,dt);playerX=THREE.MathUtils.clamp(playerX+steer*steerFactor*7.3*dt,-8.05,8.05);
  player.position.x=THREE.MathUtils.damp(player.position.x,playerX,8.5,dt);player.rotation.z=THREE.MathUtils.damp(player.rotation.z,-steer*.09,7,dt);player.rotation.y=THREE.MathUtils.damp(player.rotation.y,-steer*.11,7,dt);
  if(Math.abs(playerX)>7.7&&velocity>5){velocity=Math.max(0,velocity-17*dt);if(Math.random()<dt*1.1)showToast('EDGE SCRAPE',50);}
  const worldSpeed=velocity*(boosting?1.32:1),movement=worldSpeed*dt*.8;
  distance+=worldSpeed*dt*.0041;score+=worldSpeed*dt*.09;
  for(const piece of roadPieces){piece.position.z+=movement;if(piece.position.z>12)piece.position.z-=240;}
  for(const item of buildings){item.root.position.z+=movement;if(item.root.position.z>28)item.root.position.z-=220;}
  for(const lamp of lamps){lamp.position.z+=movement;if(lamp.position.z>18)lamp.position.z-=224;}
  for(const car of traffic){
   car.root.position.z+=(worldSpeed-car.speed*13)*dt;
   car.root.position.x=THREE.MathUtils.damp(car.root.position.x,car.lane+Math.sin(elapsed*.62+car.phase)*.18,.5,dt);
   if(car.root.position.z>5&&!car.passed){car.passed=true;if(Math.abs(car.root.position.x-playerX)<2.8)showToast('CLEAN PASS',250);}
   if(car.root.position.z>16){car.root.position.z=-135-Math.random()*48;car.root.position.x=[-6.5,-2.15,2.15,6.5][Math.floor(Math.random()*4)];car.lane=car.root.position.x;car.passed=false;car.speed=.25+Math.random()*.55;}
   const dx=Math.abs(car.root.position.x-playerX),dz=Math.abs(car.root.position.z-player.position.z);
   if(dx<1.86&&dz<3.35&&collisionLock<=0){collisionLock=1.35;velocity*=.34;shake=.65;showToast('COLLISION',100);car.root.position.z=-115-Math.random()*25;car.passed=false;}
  }
  collisionLock=Math.max(0,collisionLock-dt);shake=Math.max(0,shake-dt*1.8);
  for(const wheel of player.userData.wheels)wheel.rotation.x-=movement*.72;
  for(const car of traffic)for(const wheel of car.root.userData.wheels)wheel.rotation.x-=movement*.55;
  document.querySelector('#speed').textContent=format(velocity*(boosting?4.12:3.72));document.querySelector('#distance').textContent=format(distance);
  document.querySelector('#gear').textContent=String(Math.max(1,Math.min(6,Math.floor(velocity/10)+1)));
  document.querySelector('#nitroFill').style.width=`${nitro}%`;document.querySelector('#nitroText').textContent=boosting?'BURNING':nitro<8?'RECHARGING':'READY';
  document.querySelector('#speedLines').classList.toggle('active',boosting||velocity>43);
  if(distance>best){best=Math.floor(distance);bestEl.textContent=format(best);localStorage.setItem('astra6-best',String(best));}
 }else{player.position.x=Math.sin(elapsed*.2)*.16;player.rotation.y=Math.sin(elapsed*.45)*.012;roadGlow.intensity=18+Math.sin(elapsed*1.4)*2;}
 if(engineOsc&&audio&&audio.state==='running'){engineOsc.frequency.setTargetAtTime(46+velocity*2.35+(boosting?45:0),audio.currentTime,.08);if(!muted)engineGain.gain.setTargetAtTime(.008+velocity*.00018,audio.currentTime,.12);}
 const cx=player.position.x*.53;
 camera.position.x=THREE.MathUtils.damp(camera.position.x,cx,4.2,dt);camera.position.y=THREE.MathUtils.damp(camera.position.y,5.35+(boosting?.23:0)+(shake?Math.random()*shake:0),4,dt);camera.position.z=12.8;
 camera.lookAt(player.position.x*.32,1.05,-20);camera.fov=THREE.MathUtils.damp(camera.fov,boosting?68:velocity>38?65:63,2.4,dt);camera.updateProjectionMatrix();cityGlow.intensity=32+Math.sin(elapsed*.7)*3;
}
let last=performance.now();
function frame(now){const dt=Math.min(.04,(now-last)/1000);last=now;update(dt);renderer.render(scene,camera);requestAnimationFrame(frame);}
requestAnimationFrame(frame);
