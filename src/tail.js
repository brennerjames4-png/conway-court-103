const inPoly=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){if(((p[i][1]>y)!==(p[j][1]>y))&&(x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0]))c=!c}return c};
const roomAt=(X,Z)=>{const x=X/S+CX,y=Z/S+CY;return rooms.find(r=>inPoly(x,y,r.poly))};
const go=document.getElementById('go');
rooms.forEach((r,i)=>{if(r.n==='Hallway')return;const o=document.createElement('option');o.value=i;o.textContent=r.n;go.appendChild(o)});{const og=document.createElement('optgroup');og.label='Views';(window.__views||[]).forEach((v,i)=>{const o=document.createElement('option');o.value='v'+i;o.textContent=v.n;og.appendChild(o)});go.appendChild(og)}


const upper=upperList;

// ---------- image-based lighting ----------
const pmrem=new THREE.PMREMGenerator(renderer);{const es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.BoxGeometry(12,6,12),new THREE.MeshBasicMaterial({color:0x8f8a83,side:THREE.BackSide})));
 const lp=(x,y,z,w,h,d,c,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}));m.position.set(x,y,z);es.add(m)};
 lp(0,2.95,0,7,0.1,7,0xfffaf0,1.4);lp(-5.9,1.3,0,0.1,2.2,5,0xdce8ff,3.2);lp(5.9,1.3,-1,0.1,2.2,3,0xfff1dc,2.2);lp(0,1.2,5.9,4,2,0.1,0xeaf2ff,2.4);lp(0,-2.95,0,12,0.1,12,0x5a5048,1);
 scene.environment=pmrem.fromScene(es,0.04).texture;}
const envMats=new Set();
// ---------- person (third-person view) ----------
function makePerson(){
  const g=new THREE.Group(),body=new THREE.Group();g.add(body);
  const skin=M(0xc69a7a,{roughness:.6}),shirt=M(0x6f8aa3,{roughness:.8}),pants=M(0x2e3440),shoe=M(0xf1efea,{roughness:.5}),sole=M(0x3a3a3a),hairM=M(0x2a1d16,{roughness:.9}),eyeM=M(0x1d1b19,{roughness:.3});
  const part=(geo,m,x,y,z,parent=body)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o};
  const limb=(r,len,m)=>{const gg=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r*0.86,len,14),m);c.position.y=-len/2;c.castShadow=true;gg.add(c);
    const j=new THREE.Mesh(new THREE.SphereGeometry(r*0.92,12,8),m);j.castShadow=true;gg.add(j);return gg};
  const legs=[],arms=[];
  for(const s of [-1,1]){
    const hip=new THREE.Group();hip.position.set(s*0.095,0.93,0);body.add(hip);hip.add(limb(0.078,0.44,pants));
    const knee=new THREE.Group();knee.position.y=-0.44;hip.add(knee);knee.add(limb(0.06,0.42,pants));
    const foot=new THREE.Group();foot.position.y=-0.43;knee.add(foot);
    part(new THREE.BoxGeometry(0.1,0.075,0.27),shoe,0,-0.02,0.05,foot);part(new THREE.BoxGeometry(0.105,0.02,0.28),sole,0,-0.06,0.05,foot);
    legs.push({hip,knee,foot});
    const sh=new THREE.Group();sh.position.set(s*0.215,1.42,0);body.add(sh);sh.add(limb(0.052,0.28,shirt));
    const elbow=new THREE.Group();elbow.position.y=-0.28;sh.add(elbow);elbow.add(limb(0.04,0.25,skin));
    part(new THREE.SphereGeometry(0.046,12,8),skin,0,-0.28,0.005,elbow).scale.set(0.8,1.15,1);
    sh.rotation.z=s*0.07;arms.push({sh,elbow});
  }
  part(new THREE.CylinderGeometry(0.185,0.155,0.52,20),shirt,0,1.18,0).scale.z=0.6;
  part(new THREE.SphereGeometry(0.19,18,10),shirt,0,1.41,0).scale.set(1.05,0.36,0.6);
  part(new THREE.CylinderGeometry(0.158,0.15,0.16,18),pants,0,0.95,0).scale.z=0.66;
  part(new THREE.CylinderGeometry(0.158,0.158,0.03,18),M(0x5a3d2b),0,1.02,0).scale.z=0.67;
  part(new THREE.CylinderGeometry(0.048,0.054,0.1,12),skin,0,1.52,0.005);
  const head=part(new THREE.SphereGeometry(0.104,24,18),skin,0,1.645,0.012);head.scale.set(0.9,1.1,1);
  const hair=part(new THREE.SphereGeometry(0.111,24,14,0,Math.PI*2,0,Math.PI*0.52),hairM,0,1.66,-0.002);hair.scale.set(0.93,1.08,1.04);hair.rotation.x=-0.25;
  part(new THREE.SphereGeometry(0.104,18,12),hairM,0,1.635,-0.025).scale.set(0.9,0.95,0.85);
  [-1,1].forEach(s=>{part(new THREE.SphereGeometry(0.022,10,8),skin,s*0.093,1.64,0.005).scale.set(0.5,1,0.8);part(new THREE.SphereGeometry(0.011,8,6),eyeM,s*0.034,1.665,0.1);
    part(new THREE.BoxGeometry(0.035,0.006,0.01),hairM,s*0.034,1.688,0.1)});
  part(new THREE.ConeGeometry(0.017,0.045,8),skin,0,1.64,0.112).rotation.x=Math.PI/2;
  part(new THREE.BoxGeometry(0.04,0.006,0.008),M(0x9c5f55),0,1.608,0.106);
  return {g,body,legs,arms};
}
const person=makePerson();scene.add(person.g);
let realP=null,mixer=null;const acts={};


// ---------- sun, season, time ----------
const LAT=-33.928*Math.PI/180,LON=18.377;
const env={hour:14,month:+new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Johannesburg',month:'numeric'}).format(new Date())-1,lights:'auto',play:false};
function solar(month,hour){const N=[15,46,74,105,135,166,196,227,258,288,319,349][month],tz=2;
  const B=2*Math.PI*(N-81)/364,eot=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B),dec=23.44*Math.PI/180*Math.sin(2*Math.PI*(284+N)/365);
  const w=((hour-tz+LON/15+eot/60)-12)*15*Math.PI/180,h=Math.asin(Math.sin(LAT)*Math.sin(dec)+Math.cos(LAT)*Math.cos(dec)*Math.cos(w));
  return{h,az:Math.atan2(Math.sin(w),Math.cos(w)*Math.sin(LAT)-Math.tan(dec)*Math.cos(LAT))+Math.PI}}
const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const lc=(a,b,t)=>new THREE.Color(a).lerp(new THREE.Color(b),Math.min(1,Math.max(0,t)));
const UP=153*Math.PI/180;const azDir=a=>new THREE.Vector3(Math.sin(a-UP),0,-Math.cos(a-UP));
const fmt=t=>{const m=Math.round(t*60)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const DIRS=['north','north-east','east','south-east','south','south-west','west','north-west'];
let riseSet=null,riseMonth=-1;
function updateEnv(){
  const {h,az}=solar(env.month,env.hour),e=h*180/Math.PI,night=1-sm(-7,1,e);
  const d=azDir(az).multiplyScalar(Math.cos(h));d.y=Math.sin(h);
  sun.position.copy(d).multiplyScalar(30);
  const top=lc(0x0a1022,0x5f97d1,sm(-10,10,e)),hor=lc(0x161d33,0xdde8ef,sm(-8,8,e)),tw=Math.max(0,1-Math.abs(e-1)/9);
  hor.lerp(new THREE.Color(0xf0a36b),tw*0.75);top.lerp(new THREE.Color(0x4f6c9a),tw*0.25);
  skyU.top.value.copy(top);skyU.hor.value.copy(hor);skyU.sd.value.copy(d).normalize();skyU.glow.value.copy(lc(0x000000,0xffa766,sm(-8,0,e))).lerp(new THREE.Color(0xfff2dc),sm(6,30,e));
  scene.fog.color.copy(hor);renderer.setClearColor(hor);
  sun.intensity=1.25*sm(-1,10,e);sun.color.copy(lc(0xff9356,0xffefd6,sm(0,25,e)));
  hemi.intensity=0.03+0.3*sm(-8,18,e);fill.intensity=0.02+0.26*sm(-6,14,e);mat.ceil.emissiveIntensity=0.06+0.3*sm(-6,14,e)+(env.lights==='on'||(env.lights==='auto'&&e<6)?0.12:0);fill2.intensity=0.02+0.06*sm(-6,14,e);hemi.color.copy(lc(0x6a7aa8,0xf4f7ff,sm(-6,10,e)));hemi.groundColor.copy(lc(0x18161c,0x8d8172,sm(-6,10,e)));
  const on=env.lights==='on'||(env.lights==='auto'&&e<6);const ei=0.08+0.42*sm(-6,12,e)+(on?0.08:0);envMats.forEach(m=>m.envMapIntensity=(m===mat.glass?1.4:1)*ei);
  warm.forEach(l=>{l.visible=on;l.intensity=l.userData.base*(0.55+0.6*night)});
  mat.lamp.color.set(on?0xfff1d6:0xd9d4cb);mat.shade.emissiveIntensity=on?0.65:0;mat.globe.emissiveIntensity=on?0.9:0;
  nightMats.forEach(m=>m.emissiveIntensity=night*1.2);if(streetL)streetL.visible=night>0.3;
  renderer.toneMappingExposure=0.88+0.07*night;
  if(riseMonth!==env.month){riseMonth=env.month;let r=null,st2=null,prev=solar(env.month,0).h;for(let t=1/60;t<=24;t+=1/60){const q=solar(env.month,t).h;if(prev<-0.0145&&q>=-0.0145)r=t;if(prev>=-0.0145&&q<-0.0145)st2=t;prev=q}riseSet=[r,st2]}
  $('tOut').textContent=fmt(env.hour);
  $('sunInfo').textContent=(e>0?`Sun ${Math.round(e)}° up, in the ${DIRS[Math.round(az*180/Math.PI/45)%8]}`:'Sun is down')+` · sunrise ${fmt(riseSet[0])} · sunset ${fmt(riseSet[1])}`;
}

// ---------- rooms list / controls ----------
let mode='over',lastMode='walk',curView=null;
const st={yaw:0,pitch:0,pos:new THREE.Vector3(),head:0,ph:0,amp:0,camD:2.6,orb:{th:-0.5,ph:0.9,r:24,t:new THREE.Vector3(0,-0.5,0)}};
const keys={},joy={x:0,y:0},$=id=>document.getElementById(id),roomEl=$('room');
function setRoomLabel(r){roomEl.innerHTML='';const b=document.createElement('b'),s=document.createElement('span');
  if(mode==='over'){b.textContent='Overview · Unit 103 · Conway Court';s.textContent='Drag to rotate · tap a floor to step in'}
  else if(mode==='view'&&curView){b.textContent=curView.n;s.textContent=curView.h+' · drag to look · scroll to zoom'}
  else{b.textContent=r?r.n:'Outside';s.textContent=r&&r.h?r.h:''}roomEl.append(b,s)}
function setMode(m){const prev=mode;mode=m;if(m!=='over'&&m!=='view')lastMode=m;
  $('bOver').classList.toggle('on',m==='over');$('bWalk').classList.toggle('on',m==='walk');$('bFollow').classList.toggle('on',m==='follow');
  ceilings.forEach(c=>c.visible=m!=='over');upper.forEach(c=>c.visible=m!=='over');person.g.visible=m!=='walk';
  const touch=matchMedia('(pointer:coarse)').matches;$('joy').style.display=m!=='over'&&touch?'block':'none';$('cross').style.display=m==='walk'?'block':'none';
  if(m==='follow'&&prev!=='follow')st.pitch=0.3;if(m==='walk'&&prev!=='walk'){st.pitch=-0.06;st.yaw=st.head-Math.PI}
  cam.fov=m==='view'&&curView?curView.fov:m==='walk'?72:m==='follow'?62:50;cam.updateProjectionMatrix();setRoomLabel(roomAt(st.pos.x,st.pos.z))}
function enter(px,py,lx,ly,m=lastMode){const a=W(px,py),b=W(lx,ly);st.pos.set(a[0],1.6,a[1]);st.yaw=Math.atan2(-(b[0]-a[0]),-(b[1]-a[1]));st.head=st.yaw+Math.PI;st.pitch=-0.06;mode='';setMode(m)}
const cv0=renderer.domElement;const startR=rooms.find(r=>r.n==='Entrance passage');enter(...startR.sp,...startR.lk,'walk');setMode('over');
$('bOver').onclick=()=>setMode('over');$('bWalk').onclick=()=>setMode('walk');$('bFollow').onclick=()=>setMode('follow');
function setView(i){const v=window.__views[i];curView=v;st.yaw=v.yaw;st.pitch=v.pitch;mode='';setMode('view')}
go.onchange=()=>{if(go.value[0]==='v'){setView(+go.value.slice(1))}else{const r=rooms[+go.value];if(r)enter(...r.sp,...r.lk)}go.value='';go.blur()};
$('bHelp').onclick=()=>$('help').classList.remove('hide');$('hClose').onclick=()=>$('help').classList.add('hide');$('help').addEventListener('click',e=>e.stopPropagation());cv0.addEventListener('pointerdown',()=>$('help').classList.add('hide'));
$('bSun').onclick=()=>{const p=$('sunp');p.classList.toggle('hide');$('bSun').classList.toggle('on',!p.classList.contains('hide'))};
const tR=$('tR'),mS=$('mS');tR.value=env.hour;mS.value=env.month;
tR.oninput=()=>{env.hour=+tR.value;env.play=false;$('bPlay').textContent='Play the day';updateEnv()};
mS.onchange=()=>{env.month=+mS.value;updateEnv()};
let furnOn=true;$('bFurn').onclick=()=>{furnOn=!furnOn;furn.forEach(o=>o.visible=furnOn);solids.length=0;solids.push(...baseSolids,...(furnOn?furnSolids:[]));$('bFurn').textContent=furnOn?'Furnished':'Empty';$('bFurn').classList.toggle('on',furnOn)};
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{env.lights=b.dataset.l;document.querySelectorAll('[data-l]').forEach(x=>x.classList.toggle('on',x===b));updateEnv()});
$('bPlay').onclick=()=>{env.play=!env.play;$('bPlay').textContent=env.play?'Pause':'Play the day'};
$('bNow').onclick=()=>{const f=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Johannesburg',month:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()),g=t=>+f.find(x=>x.type===t).value;
  env.month=g('month')-1;env.hour=g('hour')+g('minute')/60;mS.value=env.month;tR.value=env.hour;updateEnv()};
scene.traverse(o=>{if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.isMeshStandardMaterial)envMats.add(m)})});
updateEnv();
addEventListener('keydown',e=>{if(e.target.tagName==='SELECT'||e.target.tagName==='INPUT')return;keys[e.code]=true});addEventListener('keyup',e=>{keys[e.code]=false});
const cv=renderer.domElement,ptrs=new Map(),ray=new THREE.Raycaster(),camRay=new THREE.Raycaster();let down=null,pinch=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});down={t:performance.now(),moved:0};
  if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y)}});
cv.addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;if(down)down.moved+=Math.abs(dx)+Math.abs(dy);
  if(ptrs.size===2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch){if(mode==='view'){cam.fov=Math.min(80,Math.max(6,cam.fov*pinch/d));cam.updateProjectionMatrix()}if(mode==='over')st.orb.r=Math.min(60,Math.max(3,st.orb.r*pinch/d));if(mode==='follow')st.camD=Math.min(4.5,Math.max(1.2,st.camD*pinch/d))}pinch=d;return}
  if(mode==='over'){st.orb.th-=dx*0.006;st.orb.ph=Math.min(1.5,Math.max(0.15,st.orb.ph-dy*0.006))}
  else if(mode==='follow'){st.yaw-=dx*0.006;st.pitch=Math.min(1.1,Math.max(-0.15,st.pitch+dy*0.005))}
  else{const k=mode==='view'?cam.fov/72:1;st.yaw-=dx*0.005*k;st.pitch=Math.min(1.2,Math.max(-1.2,st.pitch-dy*0.005*k))}});
const up=e=>{ptrs.delete(e.pointerId);pinch=0;
  if(down&&mode==='over'&&down.moved<8&&performance.now()-down.t<400&&ptrs.size===0){
    ray.setFromCamera(new THREE.Vector2(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1),cam);
    const hit=ray.intersectObjects(floors)[0];
    if(hit){const dir=new THREE.Vector3().subVectors(hit.point,cam.position);st.pos.set(hit.point.x,1.6,hit.point.z);st.yaw=Math.atan2(-dir.x,-dir.z);st.head=st.yaw+Math.PI;st.pitch=-0.06;mode='';setMode(lastMode)}}
  down=null};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();if(mode==='view'){cam.fov=Math.min(80,Math.max(6,cam.fov*(1+e.deltaY*0.001)));cam.updateProjectionMatrix();return}if(mode==='over')st.orb.r=Math.min(60,Math.max(3,st.orb.r*(1+e.deltaY*0.001)));if(mode==='follow')st.camD=Math.min(4.5,Math.max(1.2,st.camD*(1+e.deltaY*0.001)))},{passive:false});
const jEl=$('joy'),kn=$('knob');let jid=null;
const jmove=e=>{const r=jEl.getBoundingClientRect();let x=e.clientX-r.left-60,y=e.clientY-r.top-60;const d=Math.hypot(x,y);if(d>45){x*=45/d;y*=45/d}kn.style.transform=`translate(${x}px,${y}px)`;joy.x=x/45;joy.y=y/45};
jEl.addEventListener('pointerdown',e=>{e.stopPropagation();jid=e.pointerId;jEl.setPointerCapture(jid);jmove(e)});
jEl.addEventListener('pointermove',e=>{if(e.pointerId===jid)jmove(e)});
const jend=e=>{if(e.pointerId!==jid)return;jid=null;joy.x=joy.y=0;kn.style.transform=''};
jEl.addEventListener('pointerup',jend);jEl.addEventListener('pointercancel',jend);
const RAD=0.2;
function collide(p){for(let it=0;it<3;it++)for(const s of solids){const ax=s[0],az=s[1],dx=s[2]-ax,dz=s[3]-az,l2=dx*dx+dz*dz||1e-9;
  let t=((p.x-ax)*dx+(p.z-az)*dz)/l2;t=Math.max(0,Math.min(1,t));const cx=ax+dx*t,cz=az+dz*t,ox=p.x-cx,oz=p.z-cz,d=Math.hypot(ox,oz);
  if(d<RAD&&d>1e-6){p.x=cx+ox/d*RAD;p.z=cz+oz/d*RAD}}}
function animatePerson(dt=0.016){if(realP&&mixer){if(acts.Walk){acts.Walk.setEffectiveWeight(st.amp);acts.Walk.timeScale=0.75+0.5*st.amp}if(acts.Idle)acts.Idle.setEffectiveWeight(1-st.amp);mixer.update(dt);return}const a=st.amp,s1=Math.sin(st.ph),L=person.legs,A=person.arms;
  L[0].hip.rotation.x=-s1*0.5*a;L[1].hip.rotation.x=s1*0.5*a;
  L[0].knee.rotation.x=Math.max(0,Math.sin(st.ph-1.3))*0.95*a+0.03;L[1].knee.rotation.x=Math.max(0,Math.sin(st.ph+Math.PI-1.3))*0.95*a+0.03;
  L.forEach(l=>l.foot.rotation.x=-l.knee.rotation.x*0.3-l.hip.rotation.x*0.4);
  A[0].sh.rotation.x=s1*0.42*a;A[1].sh.rotation.x=-s1*0.42*a;A.forEach(x=>x.elbow.rotation.x=-0.18-0.3*a);
  person.body.position.y=(Math.abs(Math.cos(st.ph))-0.5)*0.035*a+Math.sin(performance.now()/900)*0.003;person.body.rotation.y=s1*0.06*a}
let last=performance.now(),lastRoom=null;const T0=new THREE.Vector3(),D0=new THREE.Vector3();
function frame(now){const dt=Math.min(0.05,(now-last)/1000);last=now;
  if(env.play){env.hour=(env.hour+dt*1.2)%24;tR.value=env.hour;updateEnv()}
  if(mode==='view'&&curView){cam.position.copy(curView.pos);cam.rotation.set(st.pitch,st.yaw,0,'YXZ');lastRoom=undefined}
  else if(mode!=='over'){const f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y,s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joy.x;
    st.yaw+=((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*1.8*dt;const sy=Math.sin(st.yaw),cy=Math.cos(st.yaw);
    let mx=-sy*f+cy*s,mz=-cy*f-sy*s;const mag=Math.min(1,Math.hypot(mx,mz));
    if(mag>0.05){const n=Math.hypot(mx,mz);mx/=n;mz/=n;st.pos.x+=mx*mag*1.4*dt;st.pos.z+=mz*mag*1.4*dt;collide(st.pos);
      if(mode==='follow'){const tg=Math.atan2(mx,mz);const dl=((tg-st.head+Math.PI*3)%(Math.PI*2))-Math.PI;st.head+=dl*Math.min(1,dt*10)}}
    if(mode==='walk')st.head=st.yaw+Math.PI;
    st.amp+=((mag>0.05?mag:0)-st.amp)*Math.min(1,dt*8);st.ph+=dt*(1.5+5.5*mag)*(mag>0.05?1:0);
    const r=roomAt(st.pos.x,st.pos.z);if(r!==lastRoom){lastRoom=r;setRoomLabel(r)}
    if(mode==='walk'){cam.position.copy(st.pos);cam.rotation.set(st.pitch,st.yaw,0,'YXZ')}
    else{T0.set(st.pos.x,1.45,st.pos.z);const cp=Math.cos(st.pitch);D0.set(Math.sin(st.yaw)*cp,Math.sin(st.pitch),Math.cos(st.yaw)*cp);
      camRay.set(T0,D0);camRay.far=st.camD+0.3;const hit=camRay.intersectObjects(occ,false)[0];let d=st.camD;if(hit)d=Math.max(0.3,Math.min(d,hit.distance-0.25));
      cam.position.copy(T0).addScaledVector(D0,d);if(cam.position.y>2.45&&!(r&&r.n==='Patio'))cam.position.y=2.45;
      cam.lookAt(T0.x,1.35,T0.z);person.g.visible=d>0.55}}
  else{const o=st.orb;const fw=(keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0),sd=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),zm=(keys.Equal||keys.NumpadAdd||keys.KeyE?1:0)-(keys.Minus||keys.NumpadSubtract||keys.KeyQ?1:0);
    const ps=(2+o.r*0.6)*dt,fx=-Math.sin(o.th),fz=-Math.cos(o.th);o.t.x=Math.max(-10,Math.min(10,o.t.x+(fx*fw-fz*sd)*ps));o.t.z=Math.max(-10,Math.min(10,o.t.z+(fz*fw+fx*sd)*ps));
    if(zm)o.r=Math.min(60,Math.max(3,o.r*(1-zm*dt*1.2)));
    cam.position.set(o.t.x+o.r*Math.sin(o.ph)*Math.sin(o.th),o.t.y+o.r*Math.cos(o.ph),o.t.z+o.r*Math.sin(o.ph)*Math.cos(o.th));cam.lookAt(o.t);lastRoom=undefined;st.amp*=0.9}
  person.g.position.set(st.pos.x,0,st.pos.z);person.g.rotation.y=st.head;animatePerson(dt);
  renderer.render(scene,cam);requestAnimationFrame(frame)}
requestAnimationFrame(frame);

window.__t={st,enter,setMode,setView,rooms,env,updateEnv};$('load').classList.add('hide');
addEventListener('resize',()=>{renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()});
}
