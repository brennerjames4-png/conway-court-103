// ================= Unit 103, Conway Court (plan px, 1 px = 16.07 mm, plan x = WSW, plan y = NNW toward the sea) =================
T.micro=tex((g,n)=>{g.fillStyle='#b9b4ac';g.fillRect(0,0,n,n);for(let i=0;i<60;i++){const r=40+rnd()*160,cx=rnd()*n,cy=rnd()*n;const gr=g.createRadialGradient(cx,cy,0,cx,cy,r);{const v=rnd()<.5?235:120;gr.addColorStop(0,`rgba(${v},${v-3},${v-6},.07)`)};gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,n,n)}noise(g,n,n,9000,.05)});
T.lime=tex((g,n)=>{[[0,0],[0,1]].forEach(([a,b])=>{const v=196+rnd()*14;g.fillStyle=`rgb(${v},${v-6},${v-16})`;g.fillRect(0,b*n/2,n,n/2)});noise(g,n,n,16000,.05);g.strokeStyle='#a9a194';g.lineWidth=2;g.beginPath();g.moveTo(0,1);g.lineTo(n,1);g.moveTo(0,n/2);g.lineTo(n,n/2);g.moveTo(1,0);g.lineTo(1,n);g.stroke()});
T.roof=tex((g,n)=>{g.fillStyle='#b4542f';g.fillRect(0,0,n,n);const rows=16,rh=n/rows;for(let r=0;r<rows;r++){for(let c=0;c<12;c++){const x=c*n/12+(r%2)*n/24;g.fillStyle=`rgb(${168+rnd()*30},${72+rnd()*20},${38+rnd()*14})`;g.fillRect(x+1,r*rh+1,n/12-2,rh-2);g.fillStyle='rgba(60,20,8,.35)';g.fillRect(x,r*rh+rh-4,n/12,4)}}});
T.boards=tex((g,n)=>{for(let i=0;i<8;i++){g.fillStyle=`rgb(${150+rnd()*20},${112+rnd()*14},${78+rnd()*12})`;g.fillRect(i*n/8,0,n/8-3,n);g.fillStyle='#4a3a2c';g.fillRect(i*n/8+n/8-3,0,3,n)}noise(g,n,n,5000,.06)});
T.marbleW=tex((g,n)=>{g.fillStyle='#f2f0ec';g.fillRect(0,0,n,n);noise(g,n,n,4000,.03);for(let i=0;i<18;i++){g.strokeStyle=`rgba(${120+rnd()*40},${120+rnd()*40},${125+rnd()*40},${.15+rnd()*.35})`;g.lineWidth=.5+rnd()*2.2;g.beginPath();let x=rnd()*n,y=rnd()*n;g.moveTo(x,y);for(let k=0;k<6;k++){x+=(rnd()-.3)*n*.35;y+=(rnd()-.5)*n*.25;g.lineTo(x,y)}g.stroke()}});
T.trav=tex((g,n)=>{g.fillStyle='#d8c8ae';g.fillRect(0,0,n,n);for(let i=0;i<70;i++){const y=rnd()*n,h=1+rnd()*9;g.fillStyle=`rgba(${rnd()<.5?245:170},${rnd()<.5?235:150},${rnd()<.5?215:120},${.12+rnd()*.25})`;g.fillRect(0,y,n,h)}noise(g,n,n,9000,.05)});
T.oakPl=tex((g,n)=>{const k=6;for(let i=0;i<k;i++){const b=165+rnd()*25;g.fillStyle=`rgb(${b},${b*0.76|0},${b*0.52|0})`;g.fillRect(i*n/k,0,n/k,n);for(let j=0;j<40;j++){g.strokeStyle=`rgba(${90+rnd()*40},${60+rnd()*25},${30+rnd()*15},${.08+rnd()*.14})`;g.lineWidth=.5+rnd()*1.5;const x=i*n/k+rnd()*n/k;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+(rnd()-.5)*10,n*.3,x+(rnd()-.5)*10,n*.7,x+(rnd()-.5)*6,n);g.stroke()}g.fillStyle='rgba(60,40,25,.35)';g.fillRect(i*n/k+n/k-2,0,2,n)}});
T.louvre=(()=>{const t=tex((g,w,h)=>{g.clearRect(0,0,w,h);for(let i=0;i<16;i++){const y=i*h/16;const gr=g.createLinearGradient(0,y,0,y+h/16*0.72);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#d9d8d4');g.fillStyle=gr;g.fillRect(0,y,w,h/16*0.72)}g.fillStyle='#f4f3f0';g.fillRect(0,0,6,h);g.fillRect(w-6,0,6,h);g.fillRect(w/2-2,0,4,h)},64,256);return t})();
mat.front=M(0xffffff,{map:T.walnut,roughness:.5});
const gloss=M(0xf3f1ec,{roughness:.18}),quartz=M(0xffffff,{map:rep(T.quartz,1.5,1),roughness:.12}),sinkM=M(0x262422,{roughness:.5}),champ=M(0xc9b48e,{metalness:.8,roughness:.3});
const micro=M(0xffffff,{map:rep(T.micro,1,1),roughness:.55}),microD=M(0x8e8a84,{map:rep(T.micro,1,1),roughness:.5});
const patioM=M(0xffffff,{map:rep(T.lime,1/1.2,1/1.2),roughness:.8}),render=M(0xf2efe9,{roughness:.92,bumpMap:T.bump,bumpScale:.002});
const teak=M(0xa77b52,{roughness:.6}),boardsM=M(0xffffff,{map:rep(T.boards,1,1),roughness:.75}),steelBeam=M(0x2b2d30,{metalness:.6,roughness:.45});
const outSeat=M(0xe6e0d4,{bumpMap:T.weave,bumpScale:.003,roughness:1}),gran=render;

// ---------- floors ----------
const livingPoly=[[229,200],[550,200],[550,394],[608,394],[608,595],[435,595],[435,616],[413,680],[293,680],[273,616],[273,595],[229,595]];
floorPoly(livingPoly,mat.oak);
ov(rect(229,200,550,372),mat.porcelain);                 // kitchen tiles
floorPoly(rect(550,327,608,394),mat.oak);               // little lobby by the WC and bedroom doors
floorPoly(rect(552,200,652,327),mat.bathF);             // guest WC
floorPoly(rect(652,204,845,327),mat.bathF);             // bathroom
floorPoly(rect(608,345,920,595),mat.oak);               // bedroom
floorPoly(rect(743,327,800,345),mat.oak);floorPoly(rect(208,200,229,267),mat.oak); // door thresholds
floorPoly(rect(120,125,596,182),mat.lobbyF);floorPoly(rect(120,182,208,300),mat.lobbyF); // common passage + hallway
floorPoly(rect(185,623,975,872),patioM,-0.05,false);   // patio
floorPoly(rect(497,595,608,623),patioM,0,false);floorPoly(rect(695,595,845,623),patioM,0,false); // sills of the glass doors

// ---------- walls ----------
const EX=17,PW=20,SW=28,IN=7;
wall(null,208,191,596,191,[],EX);                                        // kitchen back wall to the passage
wall(null,593,200,630,247,[],10);box(null,627,182,655,250,0,H,mat.wall,true,false); // WC corner + duct
wall(null,650,199,850,199,[],10);                                        // bathroom / meter room
wall(null,845,194,845,336,[[22,64,'win',{sill:1.2,top:2.1,frost:1}]],8);  // bathroom window onto the lightwell
wall(null,219,191,219,609,[[9,76,'front',{s:-1,h:'a',open:70}]],PW);     // party wall with #104, front door from the hallway
wall(null,929,336,929,609,[],EX);                                        // party wall with #102
// sea facade: bay, 1789 opening, 2400 opening
wall(null,208,609,929,609,[[65,227,'win',{pass:1,sill:0,top:2.45}],[289,400,'slide',{top:2.4,frameless:1,stack:'a'}],[487,637,'slide',{top:2.4,frameless:1}]],SW,{ins:-1});
// bay window: shuttered side lights, 1800 frameless doors
wall(null,273,616,293,680,[[6,61,'win',{sill:0.45,top:2.3}]],10);
wall(null,293,680,413,680,[[4,116,'slide',{top:2.3,frameless:1}]],10);
wall(null,413,680,435,616,[[6,61,'win',{sill:0.45,top:2.3}]],10);
// interior
wall(null,550,200,550,394,[],6);                                         // kitchen / WC partition
wall(null,550,327,608,327,[[10,56,'door',{s:1,h:'b'}]],6);               // WC door
wall(null,654,247,654,336,[],IN);                                        // WC / bathroom
wall(null,608,336,929,336,[[135,192,'door',{s:1,h:'b'}]],18);            // bedroom north wall, new door to the bathroom
wall(null,616,336,616,609,[[30,85,'door',{s:-1,h:'a'}]],17);             // living / bedroom, existing door position
// structure: 300 and 350 nibs, new exposed steel beam
box(null,480,200,497,218,0,H,mat.wall,true);box(null,480,574,497,595,0,H,mat.wall,true);
{const b=box(null,477,200,500,595,H-0.32,0.32,mat.wall,false,false);ceilings.push(b);const led=M(0xfff4e0,{emissive:0xffe2b8,emissiveIntensity:.9});const l=box(null,500,205,500.6,590,H-0.33,0.012,led,false,false);ceilings.push(l)}
// common areas and neighbours at this level (solid)
box(null,596,125,845,194,0,H,gran,false,false);
box(null,120,40,1010,125,0,H,gran,false,false);

// ---------- wall finishes ----------
const tl2=(x1,y1,x2,y2,s,t,a,b,y0,h,m=mat.tileW,T0=T.wallTile,sz=[0.6,1.2])=>{const mm=m.clone();const sg=seg(null,x1,y1,x2,y2);mm.map=rep(T0,(b-a)*S/sz[0],h/sz[1]);slab(sg,a,b,s*(t/2+0.6),0.012,y0,h,mm,false)};
const mc=(x1,y1,x2,y2,s,t,a,b,y0,h)=>tl2(x1,y1,x2,y2,s,t,a,b,y0,h,micro,T.micro,[1.4,1.4]);
const HT=H-0.04;
// bathroom: microcement ("cian") cladding full height
mc(650,199,850,199,1,10,5,193,0,HT);mc(654,247,654,336,-1,IN,0,78,0,HT);mc(608,336,929,336,-1,18,48,135,0,HT);mc(608,336,929,336,-1,18,192,236,0,HT);mc(608,336,929,336,-1,18,135,192,2.12,HT-2.12);
mc(845,194,845,336,1,8,6,22,0,HT);mc(655,204,655,250,-1,0,0,46,0,HT);mc(845,194,845,336,1,8,64,132,0,HT);mc(845,194,845,336,1,8,22,64,0,1.2);mc(845,194,845,336,1,8,22,64,2.1,HT-2.1);
// guest WC: microcement to 1.2 m
mc(550,200,550,327,-1,6,3,124,0,HT);mc(654,247,654,336,1,IN,3,78,0,HT);mc(550,327,608,327,-1,6,1,10,0,HT);mc(550,327,608,327,-1,6,56,57.5,0,HT);mc(550,327,608,327,-1,6,10,56,2.12,HT-2.12);
// kitchen splash (black quartz) behind the sink run
{const sg=seg(null,208,191,596,191);const mm=M(0xffffff,{map:rep(T.trav,138*S/1.2,0.75/1.2),roughness:.7});slab(sg,128,266,(EX/2+0.6),0.012,0.92,0.75,mm,false)}
// oak plank cladding on the kitchen side of the WC wall
{const sg=seg(null,550,200,550,394);const mm=M(0xffffff,{map:rep(T.oakPl,138*S/1.3,1),roughness:.6});slab(sg,57,194,(3+0.6),0.015,0,HT,mm,false)}
// timber cladding on the facade either side of the patio, as noted on the plan
{const sg=seg(null,208,609,929,609);const tm=M(0xffffff,{map:rep(T.boards,85*S/0.9,1),roughness:.75});slab(sg,637,721,(SW/2+0.6),0.02,0,H+0.3,tm,false);const tm2=tm.clone();tm2.map=rep(T.boards,50*S/0.9,1);slab(sg,10,62,(SW/2+0.6),0.02,0,H+0.3,tm2,false)}

// ---------- kitchen (designer renders): white handleless units, marble tops, travertine niche with an oak shelf, oak details ----------
const kW=M(0xeceae6,{roughness:.42}),kGap=M(0xc9c6c0,{roughness:.6}),marble=M(0xffffff,{map:rep(T.marbleW,1,1),roughness:.18}),oakK=M(0xffffff,{map:rep(T.oakPl,1,1),roughness:.55});
const led=M(0xfff4e0,{emissive:0xffe2b8,emissiveIntensity:.9});
box(null,336,200,474,240,0.1,0.78,kW,true);box(null,336,201,474,239,0,0.1,M(0xd6d3cd),false,false);box(null,336,199,474,241.5,0.88,0.04,marble);
for(let x=370.5;x<474;x+=34.5)box(null,x-0.25,240,x+0.25,240.4,0.12,0.74,kGap,false,false);
box(null,408,205,452,234,0.905,0.02,M(0xdcdcd8,{roughness:.3}));{const g=at(null,430,204);lcy(g,0,0.92,0,0.02,0.32,mat.steel);lb(g,0,1.22,0.1,0.022,0.022,0.22,mat.steel)}
box(null,336,200,474,222,1.67,0.65,kW,false,false);box(null,405,222,405.4,222.4,1.68,0.63,kGap,false,false);box(null,338,206,472,221,1.665,0.012,led,false,false);
box(null,336,200,474,216,1.28,0.04,oakK,false,false);box(null,338,206,472,215,1.275,0.01,led,false,false);
{const g=at(null,360,206);[[-0.05,0],[0.25,0],[0.55,0]].forEach(([a])=>{const b=new THREE.Mesh(new THREE.SphereGeometry(0.11,16,8,0,6.3,Math.PI/2,Math.PI/2),M(0x161616,{roughness:.3,side:THREE.DoubleSide}));b.position.set(a,1.42,0.05);b.rotation.x=Math.PI;g.add(b)})}
{const g=at(null,445,206);lcy(g,0,1.32,0.05,0.09,0.09,M(0x8d8f93,{roughness:.4}));lcy(g,0.3,1.32,0.05,0.07,0.06,M(0xb89b5e,{metalness:.7,roughness:.3}))}
{const g=at(null,350,212);lcy(g,0,0.92,0,0.07,0.2,M(0xb89b5e,{metalness:.8,roughness:.25}));lcy(g,0.24,0.92,0,0.05,0.24,M(0x2a2a2a,{roughness:.4}));lcy(g,0.36,0.92,0,0.045,0.2,M(0x5a5a5a,{roughness:.4}))}
// tall fridge/freezer with the oak end panel (mirror and hooks) facing the front door
box(null,289,200,336,240,0,2.32,kW,true);box(null,289,240,336,240.4,1.18,0.012,kGap,false,false);
box(null,286.5,200,289,243,0,2.32,oakK,true);box(null,286.3,207,286.5,236,0.35,1.75,mat.mirror,false,false);
[[286,238,1.5],[286,232,1.5]].forEach(([x,y,h])=>{const w=W(x,y);const k=add(new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.06,8),mat.steel),false);k.rotation.z=Math.PI/2;k.position.set(w[0]-0.03,h,w[1])});
box(null,474,200,543,256,0,2.32,kW,true);box(null,474,256,543,256.4,1.18,0.012,kGap,false,false);box(null,508.2,256,508.8,256.4,0.1,2.2,kGap,false,false);box(null,474,222,474.4,256,0.1,2.2,kGap,false,false);
// island: two rows of handleless drawers, marble top, oak waterfall end, two bar stools
box(null,349,301,505,362,0.1,0.78,kW,true);box(null,350,302,504,361,0,0.1,M(0xd6d3cd),false,false);box(null,347,299,505,364,0.88,0.05,marble);
box(null,505,299,508.5,364,0,0.93,oakK,true);
[[349,362],[349,301]].forEach(([x0,yy])=>{for(let x=401;x<505;x+=52)box(null,x-0.25,yy-0.2,x+0.25,yy+0.2,0.12,0.74,kGap,false,false);box(null,349,yy-0.2,505,yy+0.2,0.49,0.008,kGap,false,false)});
box(null,440,305,476,337,0.931,0.006,mat.blackGloss);
{const g=at(null,380,330);lcy(g,0,0.93,0,0.2,0.05,M(0x121212,{roughness:.25}));}
function barStool(u,v){const g=at(null,u,v);const bk=M(0x141414,{roughness:.4,metalness:.3});[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.014,0.72,6),bk);l.position.set(a*0.15,0.36,b*0.15);l.rotation.set(b*0.09,0,-a*0.09);g.add(l)});
  const r=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.008,6,20),bk);r.rotation.x=Math.PI/2;r.position.y=0.28;g.add(r);lcy(g,0,0.72,0,0.19,0.06,M(0x2a1c16,{roughness:.6}));
  const b=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.08,20,1,true,-0.9,1.8),M(0x3b2618,{roughness:.55,side:THREE.DoubleSide}));b.position.set(0,0.93,0);g.add(b);blob(null,u-12,v-12,u+12,v+12,0.25,0)}

// bar wall (Feb 2026 render): stainless wine fridge + taupe cabinet with a curved end, marble top, three floating oak shelves with LED
{const taupe=M(0xb8afa4,{roughness:.55}),ss=M(0xc4c7c9,{metalness:.85,roughness:.28});
 box(null,229,364,266,402,0.06,0.8,ss,true);box(null,266,366,266.6,382,0.12,0.7,M(0x1d2328,{roughness:.05,metalness:.4}),false,false);box(null,266,382.3,266.4,382.9,0.1,0.75,M(0x6d7073),false,false);
 [370,378,388,396].forEach(y=>box(null,266.5,y-0.4,267.3,y+0.4,0.3,0.4,mat.steel,false,false));
 for(let k=0;k<5;k++)box(null,231,367,265,381,0.18+k*0.13,0.012,M(0x8a6a4a),false,false);
 box(null,229,330,266,364,0.08,0.8,taupe,true);const c=cyl(null,247.5,330,0.3,0.08,0.8,taupe,0.3,32);
 box(null,229,312,233,330,0.08,0.8,taupe,false,false);
 [[264,365],[264,331]].forEach(([x,y])=>{const w=W(x,y);const l=add(new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.88,8),mat.steel));l.position.set(w[0],0.44,w[1])});
 box(null,229,330,267,403,0.88,0.035,marble,false);const t=cyl(null,248,330,0.305,0.88,0.035,marble,0.305,32);
 [1.28,1.66,2.04].forEach((h,i)=>{box(null,229,316,245,402,h,0.045,oakK,false,false);box(null,231,318,244,400,h-0.002,0.006,led,false,false);
   const g=at(null,237,330+i*20);[[0,0.31,0x5a1e10],[0.12,0.28,0xb5822a],[0.24,0.34,0x6b2a14]].forEach(([dz,hh,col],k)=>{if((i+k)%3===2)return;lcy(g,0,h+0.045,dz+0.4*k,0.04,hh*0.7,M(col,{roughness:.1,transparent:true,opacity:.92}));lcy(g,0,h+0.045+hh*0.7,dz+0.4*k,0.015,hh*0.3,M(0x1a1a1a))})});}

// ---------- guest WC (as described): walk in, sink on the right, toilet beside it, cupboard along the angled wall, washer-dryer unit on the straight back wall ----------
{const sanW=M(0xfafaf8,{roughness:.15}),brushed=M(0x9a9da0,{metalness:.85,roughness:.35}),wU=M(0xeceae6,{roughness:.42}),gp=M(0xc9c6c0);
 // sink: small floating oak cabinet on the right-hand (east) wall by the door, vessel basin, wall tap, round mirror, towel ring
 box(null,626,290,651,324,0.55,0.28,M(0xffffff,{map:rep(T.oakPl,1,0.4),roughness:.55}),true);box(null,625.5,289.5,651,324.5,0.83,0.035,micro,false);
 {const w=W(638,307);const b=add(new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.12,0.11,28),sanW));b.position.set(w[0],0.92,w[1]);
  const wt=onWall(null,654,247,654,336,1,IN,60);lb(wt,0,1.1,0.07,0.022,0.022,0.13,brushed,0.005);lb(wt,0,1.15,0.01,0.05,0.05,0.02,brushed,0.01);
  const m=add(new THREE.Mesh(new THREE.CircleGeometry(0.24,40),M(0xdfe4e6,{metalness:1,roughness:.04,envMapIntensity:1.6})),false);const wm=W(650.3,307);m.position.set(wm[0],1.5,wm[1]);m.rotation.y=-Math.PI/2;
  const r=onWall(null,550,327,608,327,-1,6,52);const ring=new THREE.Mesh(new THREE.TorusGeometry(0.09,0.008,8,24),brushed);ring.position.set(0,1.05,0.05);r.add(ring);lb(r,0,0.95,0.06,0.12,0.22,0.02,FM2.towel,0.01)}
 // toilet: wall-hung on the same wall, to the left of the sink, boxed cistern with a shelf, flush plate
 box(null,639,249,651,286,0,1.1,micro,true);box(null,638,248,651,287,1.1,0.03,micro,false);
 {const g=at(null,639,267,'-u');const bowl=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),sanW);bowl.scale.set(0.18,0.13,0.26);bowl.position.set(0,0.33,0.25);bowl.castShadow=true;g.add(bowl);
  lb(g,0,0.2,0.06,0.3,0.26,0.12,sanW,0.04);const seat=new THREE.Mesh(new THREE.CylinderGeometry(1,1,0.02,28),sanW);seat.scale.set(0.18,1,0.24);seat.position.set(0,0.46,0.26);g.add(seat);blob(null,606,252,639,282,0.25,0)}
 {const w=W(638.8,267);const p=add(new THREE.Mesh(new THREE.BoxGeometry(0.01,0.15,0.22),brushed),false);p.position.set(w[0],0.95,w[1])}
 {const g=at(null,645,253);vase(g,0,1.13,0,0.12,FM2.ceram)}
 rollHolder(null,654,247,654,336,1,IN,44);
 // cupboard along the angled wall
 {const a=W(593,200),b=W(630,247),L=Math.hypot(b[0]-a[0],b[1]-a[1]),ang=Math.atan2(b[1]-a[1],b[0]-a[0]),dep=0.34;const nx=-Math.sin(ang),nz=Math.cos(ang);
  const g=new THREE.Group();g.position.set((a[0]+b[0])/2-nx*(0.08+dep/2),0,(a[1]+b[1])/2-nz*(0.08+dep/2));g.rotation.y=-ang;scene.add(g);
  const c=new THREE.Mesh(new THREE.BoxGeometry(L-0.08,2.3,dep),wU);c.position.y=1.15;c.castShadow=c.receiveShadow=true;g.add(c);
  const ln=new THREE.Mesh(new THREE.BoxGeometry(0.008,2.2,0.005),gp);ln.position.set(0,1.15,-dep/2-0.003);g.add(ln);const ln2=new THREE.Mesh(new THREE.BoxGeometry(L-0.1,0.006,0.005),gp);ln2.position.set(0,1.75,-dep/2-0.003);g.add(ln2)}
 // washer-dryer unit on the straight (north) wall: stacked machines in a white housing, cupboard above
 box(null,553,203,593,206,0,2.3,wU,false,false);box(null,553,203,555,242,0,2.3,wU,true);box(null,591,203,593,242,0,2.3,wU,true);box(null,553,203,593,242,1.75,0.55,wU,true);box(null,553,242,593,242.4,1.76,0.006,gp,false,false);box(null,572.8,242,573.2,242.4,1.78,0.5,gp,false,false);
 [[0.02,0.85],[0.88,0.85]].forEach(([y0,h])=>{box(null,555.5,206,590.5,241,y0,h,M(0xf6f6f4,{roughness:.3}),false,false);const w=W(573,241.2);const d=add(new THREE.Mesh(new THREE.TorusGeometry(0.15,0.03,10,28),mat.steel),false);d.position.set(w[0],y0+h*0.5,w[1]);
   const gl=add(new THREE.Mesh(new THREE.CircleGeometry(0.13,24),M(0x2a3238,{roughness:.1,metalness:.3})),false);gl.position.set(w[0],y0+h*0.5,w[1]+0.002);box(null,555.5,241,590.5,241.3,y0+h-0.1,0.07,M(0xdcdcd8),false,false)});
 solids.push([...W(553,242),...W(593,242)]);
 bathMat(null,575,282,604,310);}

// ---------- bathroom ----------
box(null,656,206,706,325,0,0.02,microD,false,false);
{const sg=seg(null,706,206,706,300);slab(sg,0,94,0,0.012,0.02,2.1,mat.glass,false,true);slab(sg,0,94,0,0.025,2.1,0.025,mat.steel,false)}
[[681,228],[681,300]].forEach(([x,y])=>{const g=at(null,x,y);lcy(g,0,2.35,0,0.012,0.25,mat.steel);lcy(g,0,2.34,0,0.13,0.012,mat.steel)});
box(null,656,238,670,292,0.42,0.07,micro,true);                               // floating concrete seat
{const sg=seg(null,650,199,850,199);slab(sg,12,40,(5+0.2),0.02,1.05,0.32,M(0x9b968f,{roughness:.6}),false)} // shower niche
box(null,736,204,845,233,0.83,0.05,micro,true);box(null,736,204,845,233,0.45,0.38,M(0x8d7a66,{roughness:.6}),false,false);
[763,818].forEach(x=>{cyl(null,x,219,0.17,0.88,0.12,mat.sanitary,0.13);const g=at(null,x,206);lcy(g,0,0.88,0.04,0.015,0.22,mat.steel);lb(g,0,1.08,0.1,0.02,0.02,0.14,mat.steel)});
box(null,738,204.5,843,205.5,1.05,0.85,mat.mirror,false,false);
toilet(null,815,301,840,325,'+v');
{const sg=seg(null,608,336,929,336);slab(sg,104,128,-(9+0.06/S),0.02,0.5,1.0,mat.steel,false);slab(sg,106,126,-(9+0.065/S),0.04,0.75,0.5,FM2.towel,false)}

// ---------- furniture (staging, from the plan) ----------
const F0=scene.children.length,S0=solids.length;
// living
box(null,272,440,420,600,0.001,0.012,M(0xffffff,{map:T.rug}),false,false);
sofaPiece(null,282,409,355,470,'+v','R',2);sofaPiece(null,230,409,282,582,'+u','R',3);
[[255,450,mat.terra],[255,500,mat.sage],[310,430,mat.mustard]].forEach(([x,y,m])=>cushion(at(null,x,y,y<440?'+v':'+u'),0,0.47,0,0.42,m,0.1));
cyl(null,324,511,0.4,0.36,0.03,FM2.oakV,0.4,40);cyl(null,324,511,0.05,0,0.36,mat.dark);cyl(null,350,524,0.38,0.44,0.03,FM2.ceramD,0.38,40);cyl(null,350,524,0.04,0,0.44,mat.dark);
{const g=at(null,324,511);books(g,-0.15,0.39,0,3,0.3,true);vase(g,0.15,0.39,0,0.2,FM2.ceram)}

// blue velvet lounge chair and ottoman in the bay (as in the photos)
{const vel=M(0x101c30,{roughness:.85,bumpMap:T.weave,bumpScale:.002});const g=at(null,322,640,'-v');const sp=(x,y,z,sx,sy,sz)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),vel);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;g.add(m)};
 sp(0,0.2,0.02,0.46,0.2,0.42);sp(0,0.48,-0.24,0.44,0.3,0.16);sp(-0.34,0.36,-0.02,0.14,0.18,0.34);sp(0.34,0.36,-0.02,0.14,0.18,0.34);blob(null,294,612,350,668,0.3,0);
 const o=at(null,365,612);const m=new THREE.Mesh(new THREE.SphereGeometry(1,24,14),vel);m.scale.set(0.34,0.17,0.28);m.position.y=0.17;m.castShadow=true;o.add(m)}
// tall oak plank cupboard against the pier between the bay and the patio doors (being fitted in the photos)
{const oakK2=M(0xffffff,{map:rep(T.oakPl,1,1),roughness:.55});box(null,440,560,478,595,0,2.3,oakK2,true);for(let x=449.5;x<478;x+=9.5)box(null,x-0.2,560,x+0.2,559.5,0.02,2.26,M(0x6b5038),false,false)}
plantReal(null,405,662,1.15,'tall');plantReal(null,298,664,0.8,'bush');
// cabinet under the TV: night blue, straight front with both ends curved round, on four short legs, top 15 cm below the TV
{const nb=M(0x33476a,{roughness:.45}),R=0.225,y0=0.1,h=0.8,cx=591;
 box(null,577,453,605,550,y0,h,nb,true);[453,550].forEach(y=>{const c=cyl(null,cx,y,R,y0,h,nb,R,40)});
 [478.5,501.5,525.5].forEach(y=>box(null,576.6,y-0.25,577,y+0.25,y0+0.03,h-0.06,M(0x2c3e58,{roughness:.5}),false,false));
 [[583,447],[599,447],[583,556],[599,556]].forEach(([x,y])=>cyl(null,x,y,0.018,0,y0,M(0x1e2a3c,{roughness:.4}),0.014,10));
 solids.push([...W(577,453),...W(577,550)]);}
{const sg=seg(null,616,336,616,609);slab(sg,98,232,(17/2+0.02/S),0.03,0.6,1.9,mat.walnut,false)}       // TV surround
tv(null,616,336,616,609,1,17+2.6,165,1.4,1.05);
{const g=at(null,592,462);vase(g,0,0.9,0,0.28,FM2.ceram);books(g,0,0.9,0.22,4,Math.PI/2)}
art(null,219,191,219,609,-1,PW,236,312,0.95,1.5,1,['#1f4fb8','#2a63d6','#e3c9b0','#c88f6a']);
{const p=W(250,425);cyl(null,250,425,0.14,0,0.03,mat.dark);cyl(null,250,425,0.012,0.03,1.5,mat.dark);const sh=add(new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.21,0.26,24,1,true),mat.shade),false);sh.position.set(p[0],1.62,p[1])}

// bedroom
bedReal(null,716,409,829,555,'-v',mat.duvet,mat.terra);
nightstand(null,688,412,711,436,'+v');nightstand(null,834,412,857,436,'+v');tableLamp(null,699,424,0.545);tableLamp(null,845,424,0.545);
{const wg=M(0xd9d5ce,{roughness:.5});const doors=(xf,dir,ys)=>ys.forEach(([a,b,mir])=>{box(null,xf-(dir<0?0.8:0),a+0.3,xf+(dir>0?0.8:0),b-0.3,0.06,2.3,mir?mat.mirror:wg,false,false)});
 box(null,626,445,660,560,0,2.4,wg,true);box(null,885,445,919,560,0,2.4,wg,true);
 doors(660,1,[[445,474,0],[474,503,0],[503,531,1],[531,560,1]]);doors(885,-1,[[445,474,0],[474,503,0],[503,531,1],[531,560,1]]);
 [474,503,531].forEach(y=>{box(null,660,y-0.6,661.2,y+0.6,0.1,2.2,M(0xa9a39b),false,false);box(null,883.8,y-0.6,885,y+0.6,0.1,2.2,M(0xa9a39b),false,false)});
 box(null,888,388,919,444,0.73,0.03,M(0xdedad3,{roughness:.4}),true);box(null,888,388,919,444,0.6,0.13,M(0xffffff,{map:rep(T.oakPl,1,0.3),roughness:.55}),false,false);
 const ch=at(null,872,416,'+u');lb(ch,0,0.45,0,0.44,0.07,0.42,M(0xcac6bf,{roughness:.9}),0.03);lb(ch,0,0.78,-0.19,0.42,0.3,0.05,M(0xcac6bf,{roughness:.9}),0.02);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>lb(ch,a*0.19,0,b*0.18,0.03,0.45,0.03,M(0x1a1a1a)));blob(null,860,404,884,428,0.2,0);
 const pg=at(null,905,400);vase(pg,0,0.76,0,0.16,FM2.ceram);}
box(null,690,520,855,585,0.002,0.008,M(0xffffff,{map:T.rug2}),false,false);
plantReal(null,672,580,0.9,'bush');
art(null,929,336,929,609,-1,EX,62,100,1.15,0.75,1,['#1e3b34','#e8e2d6','#c9a54a','#2f5e52']);
// bathroom extras
bathMat(null,712,268,742,295);rollHolder(null,845,194,845,336,1,8,118);rollHolder(null,550,200,550,394,-1,6,95);
// white plantation shutters (photos): bay side lights closed with open louvres, folded open beside the bedroom doors
{const sh=new THREE.MeshStandardMaterial({map:T.louvre,transparent:true,alphaTest:.4,side:THREE.DoubleSide,roughness:.5});
 const pan=(x1,y1,x2,y2,a,b,off,y0,h)=>{const sg=seg(null,x1,y1,x2,y2);const m=sh.clone();m.map=T.louvre.clone();m.map.needsUpdate=true;m.map.repeat.set(Math.max(1,Math.round((b-a)*S/0.45)),Math.round(h/0.9));slab(sg,a,b,off,0.03,y0,h,m,false)};
 pan(273,616,293,680,6,61,-(5+0.05/S),0.45,1.85);pan(413,680,435,616,6,61,-(5+0.05/S),0.45,1.85);
 pan(208,609,929,609,452,486,-(SW/2+0.05/S),0.02,2.36);pan(208,609,929,609,638,672,-(SW/2+0.05/S),0.02,2.36);}
// patio: outdoor dining for 8
tableReal(null,299,748,424,826,'+v',teak,0.74);
[322,361,400].forEach(x=>{diningChair(null,x,736,'+v',outSeat);diningChair(null,x,838,'-v',outSeat)});diningChair(null,287,787,'+u',outSeat);diningChair(null,437,787,'-u',outSeat);
// sun loungers
function lounger(f,u1,v1,u2,v2,fc){const {g,w,d}=fit(f,u1,v1,u2,v2,fc);blob(f,u1,v1,u2,v2,0.35,4);const fr=M(0x7a6a5a,{roughness:.7});
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>lb(g,a*(w/2-0.04),0,b*(d/2-0.06),0.045,0.26,0.045,fr));
  lb(g,0,0.26,0.18,w,0.05,d-0.4,fr,0.01);lb(g,0,0.31,0.18,w-0.04,0.08,d-0.42,outSeat,0.035);
  const bk=lb(g,0,0.3,-d/2+0.3,w-0.04,0.08,0.66,outSeat,0.035);bk.position.y=0.55;bk.rotation.x=0.85;
  const tw=lb(g,0,0.4,0.3,w-0.1,0.02,0.5,FM2.towelG,0.01);return g}
lounger(null,513,668,548,795,'+v');lounger(null,556,668,592,795,'+v');
// U-shaped outdoor sectional: armless middle, longer chaise ends, arm only on the sunbed (west) side; two nesting round tables inside the U
{const fab=M(0xc9c6bf,{bumpMap:T.weave,bumpScale:.003,roughness:1});
 sofaPiece(null,704,668,738,774,'+v','L',1,fab);sofaPiece(null,738,668,806,706,'+v','none',2,fab);sofaPiece(null,806,668,838,774,'+v','none',1,fab);
 const tm=M(0xe9e6df,{roughness:.6});cyl(null,770,744,0.4,0.3,0.035,tm,0.4,40);cyl(null,770,744,0.32,0,0.3,M(0xd9d5cc,{roughness:.7}),0.32,28);
 cyl(null,790,736,0.27,0.44,0.03,teak,0.27,36);[0,2.09,4.19].forEach(a=>{const w=W(790,736);const l=add(new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.44,6),mat.dark));l.position.set(w[0]+Math.cos(a)*0.22,0.22,w[1]+Math.sin(a)*0.22)})}
// outdoor couch against the east screen, facing the oval table

// braai against the west wall behind the outdoor table
{const ssB=M(0xbfc3c6,{metalness:.85,roughness:.3}),blk=M(0x1b1b1b,{roughness:.5});
 box(null,189,752,223,818,-0.05,0.9,ssB,true);for(let y=758;y<818;y+=22)box(null,223,y,223.6,y+18,0.1,0.7,M(0xaeb2b5,{metalness:.85,roughness:.35}),false,false);
 box(null,189,758,221,812,0.85,0.06,blk,false);const g=at(null,205,785);const hood=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.24,0.86,24,1,false,0,Math.PI),ssB);hood.rotation.set(0,0,Math.PI/2);hood.rotation.order='ZYX';hood.rotation.set(Math.PI/2,0,Math.PI/2,'ZYX');hood.position.set(0,0.91,0);hood.castShadow=true;g.add(hood);
 lb(g,0.3,1.0,0,0.03,0.03,0.6,mat.steel);box(null,189,818,215,846,0.85,0.03,ssB,false);box(null,189,724,215,752,0.85,0.03,ssB,false);}
// white built-in benches along the parapet (photos)
{const bw=M(0xf2f0eb,{roughness:.7});[[300,610],[630,925]].forEach(([a,b])=>{box(null,a,838,b,862,0.38,0.07,bw,true);box(null,a+4,840,a+9,860,-0.05,0.43,bw,false);box(null,b-9,840,b-4,860,-0.05,0.43,bw,false)})}
{const g=at(null,630,700);lcy(g,0,-0.05,0,0.22,0.06,M(0xefefea));lcy(g,0,0,0,0.03,2.2,M(0xd8d8d4));lcy(g,0,1.0,0,0.12,1.3,M(0x5b5f5e,{roughness:.9}))}   // furled parasol on its base
plantReal(null,200,640,1.2,'tall',FM2.ceramD);plantReal(null,955,640,1.1,'tall',FM2.ceramD);
const furn=scene.children.slice(F0),furnSolids=solids.slice(S0),baseSolids=solids.slice(0,S0);

// ---------- patio fixtures ----------
box(null,847,623,919,701,-0.05,0.07,boardsM,true);                       // outdoor shower decking
{const g=onWall(null,208,609,929,609,1,SW,672);lcy(g,0,0,0.05,0.016,2.25,mat.steel);lb(g,0,2.2,0.18,0.03,0.03,0.3,mat.steel);lcy(g,0,2.16,0.32,0.11,0.02,mat.steel)}
const screenM=M(0xffffff,{map:rep(T.boards,249*S/0.9,1.8),roughness:.75});
[[185,623,185,872],[975,623,975,872]].forEach(q=>{const sg=seg(null,...q);slab(sg,0,sg.L,0,0.12,-0.05,1.85,screenM,true,true)});
{const sg=seg(null,185,872,975,872);slab(sg,0,sg.L,0,0.25,-0.05,1.0,render,true,true);slab(sg,0,sg.L,0,0.29,0.95,0.05,M(0xf6f5f1,{roughness:.6}),false)}
// retractable white awning over the living side of the patio (photo), mounted under the balcony above
{const aw=new THREE.Mesh(new THREE.PlaneGeometry(400*S,3.1),M(0xf4f1ea,{roughness:.9,side:THREE.DoubleSide}));const c=W(440,609);aw.position.set(c[0],2.62,c[1]+1.55*Math.cos(0.2)+SW/2*S);aw.rotation.x=-Math.PI/2+0.2;aw.castShadow=true;aw.receiveShadow=true;add(aw,false);
 const bar=add(new THREE.Mesh(new THREE.BoxGeometry(400*S,0.06,0.08),M(0xe8e6e1,{roughness:.4})),false);bar.position.set(c[0],2.62-3.1*Math.sin(0.2)/2*2+0.02,c[1]+SW/2*S+3.1*Math.cos(0.2));
 const cas=add(new THREE.Mesh(new THREE.BoxGeometry(400*S+0.1,0.16,0.18),M(0xe8e6e1,{roughness:.4})),false);cas.position.set(c[0],2.88,c[1]+SW/2*S+0.09);}
// wall lights on the facade
[[260,'l'],[470,'l'],[660,'l'],[870,'l']].forEach(([x])=>{const g=onWall(null,208,609,929,609,1,SW,x-208);lb(g,0,2.05,0.05,0.12,0.18,0.1,mat.dark,0.01);lb(g,0,2.02,0.1,0.08,0.02,0.02,mat.lamp)});

// ---------- lights ----------
[[280,230],[360,280],[440,280],[300,330],[300,440],[400,440],[300,540],[400,560],[460,420],[530,420],[530,600],[580,360],[580,230],[700,380],[880,380],[700,580],[880,580],[790,370],[740,270],[800,270],[690,260],[600,280],[160,150],[300,150],[450,150],[160,250]].forEach(p=>downlight(...p));
[[385,315],[440,345],[300,300],[460,240]].forEach(([x,y])=>{const w=W(x,y);const b=add(new THREE.Mesh(new THREE.BoxGeometry(0.14,0.11,0.14),M(0x161616,{roughness:.5})),false);b.position.set(w[0],H-0.055,w[1]);[-0.03,0.03].forEach(o=>{const l=add(new THREE.Mesh(new THREE.CircleGeometry(0.022,12),mat.lamp),false);l.rotation.x=Math.PI/2;l.position.set(w[0]+o,H-0.111,w[1])})});pendant(699,424,null,0.75,'globe');pendant(845,424,null,0.75,'globe');flush(355,640,null,0.2);
warmLight(330,510,0.45);warmLight(497,509,0.45);warmLight(420,300,0.4);warmLight(770,470,0.4);warmLight(760,265,0.25);warmLight(600,280,0.2);warmLight(350,640,0.3);warmLight(300,150,0.2);warmLight(560,730,0.3);warmLight(780,700,0.25);

// ================= outside: Conway Court, Victoria Road, Bantry Bay =================
// world: x = WSW along the coast, z = NNW toward the sea, y = up; our floor 0, Victoria Rd +2.95, sea -12.6
const upperList=[];
const skyU={top:{value:new THREE.Color(0x6f9fd0)},hor:{value:new THREE.Color(0xdfe8ee)},sd:{value:new THREE.Vector3(0,1,0)},glow:{value:new THREE.Color(0xffffff)}};let streetL=null;
{const sky=new THREE.Mesh(new THREE.SphereGeometry(14000,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,
  vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 top;uniform vec3 hor;uniform vec3 glow;uniform vec3 sd;varying vec3 p;void main(){vec3 q=normalize(p);float h=max(q.y,0.);vec3 c=mix(hor,top,pow(h,.5));float d=max(dot(q,sd),0.);c+=glow*(pow(d,8.)*.3+pow(d,80.)*.6);if(d>.9994)c=vec3(1.,.96,.88)*1.5;gl_FragColor=vec4(c,1.);}'}));
 sky.renderOrder=-1;scene.add(sky);
 const dm=new THREE.Object3D();
 const wb=(x1,z1,x2,z2,y0,h,m,up=false,cast=true)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(x2-x1,h,z2-z1),m);b.position.set((x1+x2)/2,y0+h/2,(z1+z2)/2);b.castShadow=cast;b.receiveShadow=true;scene.add(b);if(up)upperList.push(b);return b};
 const pl=(x1,z1,x2,z2,y,m)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,z2-z1),m);p.rotation.x=-Math.PI/2;p.position.set((x1+x2)/2,y,(z1+z2)/2);p.receiveShadow=true;scene.add(p);return p};
 const facM=(rx,ry,col=0xf4f1eb)=>{const t=T.facadeH.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return nightM({map:t,color:col,roughness:.85})};
 function hipRoof(x1,z1,x2,z2,y,h,m,up){const cz=(z1+z2)/2,ins=(z2-z1)/2;const v=new Float32Array([x1,y,z1, x2,y,z1, x2,y,z2, x1,y,z2, x1+ins,y+h,cz, x2-ins,y+h,cz]);
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(v,3));const uv=[];for(let i=0;i<6;i++)uv.push(v[i*3]/3,v[i*3+2]/3+v[i*3+1]/3);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
   g.setIndex([0,4,1, 1,4,5, 2,5,3, 3,5,4, 3,4,0, 1,5,2]);g.computeVertexNormals();const r=new THREE.Mesh(g,m);r.castShadow=true;r.receiveShadow=true;scene.add(r);if(up)upperList.push(r);return r}
 const roofM=M(0xffffff,{map:T.roof,roughness:.8,side:THREE.DoubleSide});
 const X=x=>(x-CX)*S,Z=y=>(y-CY)*S;                     // plan px -> world
 const zSea=Z(623),zBack=zSea-14.2,xL=-25,xR=23;          // Conway Court: ~48 m along Victoria Rd, 14 m deep, 4 storeys to the sea, 3 to the road
 const fl=2.95,sY=H,yR=fl,yTop=fl*4;                      // Victoria Rd is one storey above unit 103
 const slabM=M(0xf3f1ec,{roughness:.6});
 // ---- facade textures (day + night) ----
 const facPair=(w,h,day,lit)=>{const d=tex(day,w,h),l=tex(lit,w,h);return(rx,ry,col=0xffffff)=>{const a=d.clone(),b=l.clone();a.needsUpdate=b.needsUpdate=true;a.repeat.set(rx,ry);b.repeat.set(rx,ry);const m=M(col,{map:a,emissiveMap:b,emissive:0xffffff,emissiveIntensity:0,roughness:.8});nightMats.push(m);return m}};
 const seaWin=[];for(let i=0;i<6;i++)seaWin.push([rnd(),rnd()]);
 const seaFac=facPair(512,140,(g,w,h)=>{g.fillStyle='#f4f1eb';g.fillRect(0,0,w,h);for(let b=0;b<2;b++){const x0=b*w/2+10,ww=w/2-20,y0=h*.06,hh=h*.86;const gr=g.createLinearGradient(0,y0,0,y0+hh);gr.addColorStop(0,'#7c8e9b');gr.addColorStop(.5,'#3e4c57');gr.addColorStop(1,'#56646e');g.fillStyle=gr;g.fillRect(x0,y0,ww,hh);
   if(seaWin[b][0]<.5){g.fillStyle='rgba(236,230,218,.85)';g.fillRect(x0+4,y0+2,ww*.18,hh-4);g.fillRect(x0+ww*.82-4,y0+2,ww*.18,hh-4)}g.fillStyle='#f7f6f2';for(let k=0;k<=4;k++)g.fillRect(x0+k*ww/4-3,y0,6,hh);g.fillRect(x0,y0,ww,5);g.fillRect(x0,y0+hh-5,ww,5)}},
   (g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);for(let b=0;b<2;b++){if(seaWin[b][1]<.45)continue;g.fillStyle=seaWin[b][1]<.75?'#ffcf8f':'#fff1d8';g.globalAlpha=.75;g.fillRect(b*w/2+14,h*.08,w/2-28,h*.82);g.globalAlpha=1}});
 const roadFac=facPair(256,190,(g,w,h)=>{g.fillStyle='#f6f4ef';g.fillRect(0,0,w,h);const x0=w*.3,ww=w*.4,y0=h*.22,hh=h*.5;g.fillStyle='#e9e5dd';g.fillRect(x0-6,y0+hh,ww+12,8);g.fillStyle='#5a3a26';g.fillRect(x0,y0,ww,hh);g.fillStyle='#2f3a42';for(let c=0;c<3;c++)for(let r=0;r<2;r++)g.fillRect(x0+6+c*(ww-12)/3+3,y0+6+r*(hh-12)/2+3,(ww-12)/3-6,(hh-12)/2-6);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x0+10,y0+10,ww*.25,hh*.3)},
   (g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);if(rnd()<.5){g.fillStyle='#ffcf8f';g.globalAlpha=.7;g.fillRect(w*.3+6,h*.22+6,w*.4-12,h*.5-12)}});
 T.brick=tex((g,n)=>{g.fillStyle='#8e4a34';g.fillRect(0,0,n,n);for(let r=0;r<16;r++)for(let c=0;c<5;c++){g.fillStyle=`rgb(${130+rnd()*40},${62+rnd()*20},${44+rnd()*14})`;g.fillRect(c*n/5+(r%2)*n/10+2,r*n/16+2,n/5-4,n/16-4)}},128);
 const brickM=M(0xffffff,{map:T.brick,roughness:.9});
 // ---- ground storey: neighbouring flats #104/#105 and #101/#102, back of house ----
 const gfM=[gran,gran,gran,gran,seaFac(7,1),gran];
 wb(xL,zBack,X(120),zSea,0,H,gfM);wb(X(120),Z(300),X(209),zSea,0,H,gfM);
 wb(X(980)+0.1,zBack,xR,zSea,0,H,gfM);wb(X(938),Z(320),X(980)+0.1,zSea,0,H,gfM);
 wb(X(120),zBack,X(980)+0.1,Z(40),0,H,gran);
 // ---- storeys 2-4 ----
 [[xL,zBack,X(845),zSea],[X(845),zBack,xR,Z(140)],[X(980),Z(140),xR,zSea],[X(845),Z(320),X(980),zSea]].forEach(([a,b,c,d])=>wb(a,b,c,d,sY+0.02,fl-H-0.02+0.3,slabM,true));
 wb(X(273),Z(616),X(435),Z(684),sY+0.02,0.22,slabM,true);
 const sf=seaFac(14,3),rf=roadFac(12,3);
 wb(xL,zBack,xR,zSea,fl+0.3,yTop-fl-0.3,[render,render,gran,gran,sf,rf],true);
 // sea balconies: slab, white edge band, glass balustrade with a white cap, dividers between flats
 {const tb=M(0xffffff,{map:rep(T.boards,1,1),roughness:.8,color:0xd8cdbf});tb.map=T.boards.clone();tb.map.needsUpdate=true;tb.map.repeat.set(1,40);tb.map.rotation=Math.PI/2;const p=new THREE.Mesh(new THREE.PlaneGeometry(xR-xL-0.8,1.35),tb);p.rotation.x=Math.PI/2;p.position.set((xL+xR)/2,fl-0.004,zSea+0.675);scene.add(p);upperList.push(p)}
 for(let k=1;k<=3;k++){const y=fl*k;wb(xL+0.4,zSea,xR-0.4,zSea+1.35,y,0.24,slabM,true);wb(xL+0.4,zSea+1.33,xR-0.4,zSea+1.38,y+0.24,0.95,mat.glass,true,false);wb(xL+0.4,zSea+1.3,xR-0.4,zSea+1.42,y+1.17,0.06,slabM,true);
   for(let x=xL+0.4;x<=xR-0.3;x+=12)wb(x-0.08,zSea,x+0.08,zSea+1.38,y+0.24,fl-0.24,render,true)}
 // road side: central entrance bay with an arched window and small balconies, entrance arches, name on the wall
 const cxE=-1;wb(cxE-3.2,zBack-0.5,cxE+3.2,zBack,yR,yTop-yR+0.3,render,true);
 const arch=(x,y,w,h,z)=>{const m=M(0x2e2a26,{roughness:.4});const b=wb(x-w/2,z-0.02,x+w/2,z,y,h-w/2,m,true,false);const c=new THREE.Mesh(new THREE.CylinderGeometry(w/2,w/2,0.02,20,1,false,0,Math.PI),m);c.rotation.set(Math.PI/2,0,Math.PI/2,'ZYX');c.position.set(x,y+h-w/2,z-0.01);scene.add(c);upperList.push(c)};
 arch(cxE-0.9,yR,1.4,2.6,zBack-0.5);arch(cxE+0.9,yR,1.4,2.6,zBack-0.5);arch(cxE,yR+fl*2+0.4,1.1,2.1,zBack-0.5);
 [yR+fl+0.1,yR+fl*2+0.1].forEach(y=>{wb(cxE-0.9,zBack-1.15,cxE+0.9,zBack-0.5,y,0.12,render,true);for(let x=cxE-0.85;x<=cxE+0.86;x+=0.17)wb(x-0.025,zBack-1.12,x+0.025,zBack-1.09,y+0.12,0.75,render,true,false);wb(cxE-0.9,zBack-1.15,cxE+0.9,zBack-1.06,y+0.87,0.07,render,true)});
 {const t=tex((g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(150,140,128,.95)';g.font='bold 60px Georgia, serif';g.textAlign='center';g.fillText('CONWAY COURT',w/2,70);g.font='bold 44px Georgia, serif';g.fillText('42',w/2,128)},512,144);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
   const p=new THREE.Mesh(new THREE.PlaneGeometry(3.2,0.9),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.9}));p.position.set(cxE-6.5,yR+1.75,zBack-0.02);p.rotation.y=Math.PI;scene.add(p);upperList.push(p)}
 // terracotta hipped roof, eaves, tall brick chimneys
 wb(xL-0.6,zBack-0.6,xR+0.6,zSea+0.6,yTop,0.18,slabM,true);
 hipRoof(xL-0.6,zBack-0.6,xR+0.6,zSea+0.6,yTop+0.18,3.4,roofM,true);
 [-21,-14,-7.5,-1,5.5,12,18.5].forEach((x,i)=>{const z=(zBack+zSea)/2+(i%2?1.6:-1.6),h=4.6+rnd()*0.8;wb(x-0.45,z-0.6,x+0.45,z+0.6,yTop+1.5,h,brickM,true);wb(x-0.55,z-0.7,x+0.55,z+0.7,yTop+1.5+h,0.12,M(0x7a7470),true)});
 for(let x=xL+5;x<xR-4;x+=9){const p=wb(x,zSea-3.4,x+1.4,zSea-2.4,yTop+1.0,0.08,M(0x8fa8b8,{roughness:.1,metalness:.3}),true,false);p.rotation.x=0.45}
 // ---- Nautilus: the stepped block below, its roof is unit 103's patio level ----
 const nX1=xL+2,nX2=xR+6,zR=zSea+6.2,tierD=3.6;const nM=M(0xf6f5f1,{roughness:.85});const nGlass=M(0x26313a,{roughness:.15,metalness:.2,envMapIntensity:.6});
 wb(nX1,zSea,nX2,zR,-0.32,0.26,nM,false,false);
 pl(xL,zSea,X(185),Z(872),-0.055,patioM);pl(X(975),zSea,nX2,Z(872),-0.055,patioM);
 for(let x=nX1+0.6;x<nX2-1.6;x+=2.1){const p=wb(x,Z(872)+0.5,x+1.8,zR-0.5,0.05,0.05,M(0x22303d,{roughness:.2,metalness:.5}),false,false);p.rotation.x=-0.15}
 wb(nX1,zR-0.25,nX2,zR,-0.06,0.6,nM);
 [[xL,X(185)],[X(975),nX2]].forEach(([a,b])=>{wb(a,Z(870),b,Z(874),-0.05,0.45,render,false,false);wb(a,Z(871),b,Z(873),0.4,0.65,mat.glass,false,false)});
 for(let k=1;k<=3;k++){const y=-fl*k-0.1,zf=zR+(k-1)*tierD,zt=zf+tierD;
   wb(nX1,zSea,nX2,zf-0.4,y,fl,nM,false,false);                                  // mass behind the glazing
   wb(nX1,zf-0.42,nX2,zf-0.38,y+0.1,fl-0.4,nGlass,false,false);                  // glazing
   for(let x=nX1+1;x<nX2;x+=2.4)wb(x-0.05,zf-0.4,x+0.05,zf-0.3,y+0.1,fl-0.4,nM,false,false);
   wb(nX1,zf-0.4,nX2,zt,y-0.3,0.3,nM,false,false);                                // terrace slab
   wb(nX1,zt-0.06,nX2,zt,y,1.0,mat.glass,false,false);wb(nX1,zt-0.12,nX2,zt,y,0.12,nM,false,false);
   [[nX1+4,nX1+8.5],[nX1+21,nX1+25.5],[nX1+38,nX1+42]].forEach(([a,b],i)=>{if((i+k)%2)wb(a,zf+0.4,b,zt-0.5,y+0.01,0.02,M(0x4fb3c9,{roughness:.05,envMapIntensity:1.5}),false,false)})}
 wb(nX1,zSea,nX2,zR+tierD*3,-16,16-fl*3-0.4,nM,false,false);                        // base down to the rocks
 {const z0=zR-0.2,y0=0.35,z1=zR+tierD*3,y1=-fl*3+0.9,L=Math.hypot(z1-z0,y0-y1),a=Math.atan2(y0-y1,z1-z0);
   for(let x=nX1+0.3;x<=nX2-0.2;x+=8.4){const f=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.8,L),nM);f.position.set(x,(y0+y1)/2,(z0+z1)/2);f.rotation.x=a;f.castShadow=true;f.receiveShadow=true;scene.add(f)}}
 // ---- the Bantry Bay cove: coastline, Victoria Rd / Beach Rd along it, ground rising to Lion's Head ----
 const coastZ=x=>x>300?30-(x-300)*0.9:x>=-40?30:x>-180?30+0.012*(-40-x)**2:265.2+(-180-x)*0.65;
 const coastS=x=>x>300?-0.9:x>=-40?0:x>-180?-0.024*(-40-x):-0.65;
 const roadD=x=>x>-40?49:Math.max(10,49-(-40-x)*0.35);                 // road centre, metres inland of the shore
 const roadY=x=>x>-40?yR:Math.max(-6.5,yR-(-40-x)*0.12);               // Victoria Rd at +2.95 here, Beach Rd low on the cove
 const P=(x,d)=>{const s=coastS(x),k=Math.hypot(1,s);return[x+s*d/k,coastZ(x)-d/k,Math.atan(s)]};   // point d m inland of the shore at x
 const distC=(x,z)=>(coastZ(x)-z)/Math.hypot(1,coastS(x));
 const xs=[];for(let x=300;x>=-380;x-=(x<-40&&x>-200)?1.5:4)xs.push(x);
 function ribbon(d1,d2,yf,m,vRep=1,uLen=6){const pos=[],uv=[],idx=[];let u=0,prev=null;xs.forEach((x,i)=>{const a=P(x,d1),b=P(x,d2),y=yf(x);if(prev)u+=Math.hypot(a[0]-prev[0],a[1]-prev[1])/uLen;prev=a;pos.push(a[0],y,a[1],b[0],y,b[1]);uv.push(u,0,u,vRep);if(i){const o=i*2;idx.push(o-2,o,o-1,o-1,o,o+1)}});
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
   const mm=new THREE.Mesh(g,m);mm.receiveShadow=true;mm.material.side=THREE.DoubleSide;scene.add(mm);return mm}
 function wallRib(d,y0f,y1f,m){const pos=[],uv=[],idx=[];let u=0,prev=null;xs.forEach((x,i)=>{const a=P(x,d);if(prev)u+=Math.hypot(a[0]-prev[0],a[1]-prev[1])/4;prev=a;pos.push(a[0],y0f(x),a[1],a[0],y1f(x),a[1]);uv.push(u,0,u,1);if(i){const o=i*2;idx.push(o-2,o,o-1,o-1,o,o+1)}});
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const mm=new THREE.Mesh(g,m);mm.material.side=THREE.DoubleSide;mm.receiveShadow=true;scene.add(mm);return mm}
 const asph=M(0xffffff,{map:rep(T.asphalt,1,1),roughness:.95}),pave=M(0xffffff,{map:rep(T.paving,1,1),roughness:.9}),kerb=M(0xe7e3dc,{roughness:.8});
 const RIB=(o1,o2,yo,m,v=1,ul=6)=>{const pos=[],uv=[],idx=[];let u=0,prev=null;xs.forEach((x,i)=>{const D=roadD(x),a=P(x,D+o1),b=P(x,D+o2),y=roadY(x)+yo;if(prev)u+=Math.hypot(a[0]-prev[0],a[1]-prev[1])/ul;prev=a;pos.push(a[0],y,a[1],b[0],y,b[1]);uv.push(u,0,u,v);if(i){const o=i*2;idx.push(o-2,o,o-1,o-1,o,o+1)}});
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const mm=new THREE.Mesh(g,m);mm.material.side=THREE.DoubleSide;mm.receiveShadow=true;scene.add(mm);return mm};
 const asphM=asph.clone();asphM.map=T.asphalt.clone();asphM.map.needsUpdate=true;asphM.map.repeat.set(1,2);
 RIB(-4.4,4.4,0.01,asphM,2,8);
 const pv=pave.clone();pv.map=T.paving.clone();pv.map.needsUpdate=true;
 RIB(-6.5,-4.4,0.15,pv,1,2);RIB(4.4,7.4,0.15,pv,1.5,2);
 {const lm=M(0xf4f4f0);const pos=[],idx=[];let k=0;xs.forEach((x,i)=>{if(i%2)return;const D=roadD(x),a=P(x,D-0.06),b=P(x,D+0.06),c=P(x-(x<-40&&x>-200?1.5:2),D-0.06),d=P(x-(x<-40&&x>-200?1.5:2),D+0.06),y=roadY(x)+0.02;pos.push(a[0],y,a[1],b[0],y,b[1],c[0],y,c[1],d[0],y,d[1]);idx.push(k,k+2,k+1,k+1,k+2,k+3);k+=4});
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const mm=new THREE.Mesh(g,lm);mm.material.side=THREE.DoubleSide;scene.add(mm)}
 // retaining wall under the seaward edge of the road, low wall + white railing along Beach Rd
 const retM=M(0xd9d4ca,{roughness:.95,bumpMap:T.bump,bumpScale:.004});
 {const pos=[],idx=[],uv=[];xs.forEach((x,i)=>{const a=P(x,roadD(x)-6.5);pos.push(a[0],-15,a[1],a[0],roadY(x)+0.15,a[1]);uv.push(i,0,i,1);if(i){const o=i*2;idx.push(o-2,o,o-1,o-1,o,o+1)}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const mm=new THREE.Mesh(g,retM);mm.material.side=THREE.DoubleSide;scene.add(mm)}
 {const pos=[],idx=[];xs.forEach((x,i)=>{const a=P(x,roadD(x)-6.4),y=roadY(x)+0.15;pos.push(a[0],y,a[1],a[0],y+0.95,a[1]);if(i){const o=i*2;idx.push(o-2,o,o-1,o-1,o,o+1)}});[0.5,0.98].forEach(hy=>{const pp=[],ii=[];xs.forEach((x,i)=>{const a=P(x,roadD(x)-6.4),y=roadY(x)+0.15+hy;pp.push(a[0],y,a[1],a[0],y+0.06,a[1]);if(i){const o=i*2;ii.push(o-2,o,o-1,o-1,o,o+1)}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pp,3));g.setIndex(ii);g.computeVertexNormals();scene.add(new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0xf4f4f0,side:THREE.DoubleSide,roughness:.5})))});
   const posts=[];for(let i=0;i<xs.length;i+=2){const x=xs[i];if(x<-40)posts.push(P(x,roadD(x)-6.4).concat([roadY(x)]))};const pm2=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.04,0.04,1.1,6),M(0xf4f4f0),posts.length);posts.forEach((q,i)=>{dm.position.set(q[0],q[3]+0.7,q[1]);dm.rotation.set(0,0,0);dm.scale.set(1,1,1);dm.updateMatrix();pm2.setMatrixAt(i,dm.matrix)});scene.add(pm2)}
 // Conway forecourt (parking off Victoria Rd) and the fill under it
 wb(-110,zBack-4.2,110,zBack,-14,14+yR-0.02,fill(),false,false);
 function fill(){return M(0xbdb6aa,{roughness:1})}
 pl(-110,zBack-4.2,110,zBack,yR,M(0xffffff,{map:rep(T.paving,110,2),roughness:.9}));
 // parked cars
 const carCols=[0xf2f2f0,0x2c2f33,0x8a9096,0xb9bec4,0x5a6b7d,0x1f2a3a,0x9b2c2c];const cars=[];
 for(let x=-24;x<22;x+=5.2){if(rnd()<.4)continue;cars.push([x,yR,zBack-2,Math.PI/2+0.02,rnd()])}
 for(let x=-200;x<200;x+=6){if(rnd()<.55||Math.abs(x-2)<9)continue;const q=P(x,roadD(x)+3.4);cars.push([q[0],roadY(x),q[1],-q[2],rnd()])}
 const body=new THREE.InstancedMesh(roundedGeo(4.4,0.75,1.8,0.2),M(0xffffff,{roughness:.3,metalness:.5}),cars.length),cab=new THREE.InstancedMesh(roundedGeo(2.3,0.6,1.62,0.18),M(0x1d242b,{roughness:.1,metalness:.6}),cars.length);
 cars.forEach((c,i)=>{dm.rotation.set(0,c[3],0);dm.scale.set(1,1,1);dm.position.set(c[0],c[1]+0.62,c[2]);dm.updateMatrix();body.setMatrixAt(i,dm.matrix);body.setColorAt(i,new THREE.Color(carCols[Math.floor(c[4]*7)]));dm.position.y=c[1]+1.25;dm.updateMatrix();cab.setMatrixAt(i,dm.matrix)});
 body.castShadow=true;scene.add(body);scene.add(cab);
 const sl=[];for(let x=-370;x<290;x+=28){const q=P(x,roadD(x)+5.2);sl.push([q[0],roadY(x),q[1]])}
 const poles=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.08,0.1,7,6),M(0x6b7075),sl.length);sl.forEach((q,i)=>{dm.position.set(q[0],q[1]+3.5,q[2]);dm.scale.set(1,1,1);dm.rotation.set(0,0,0);dm.updateMatrix();poles.setMatrixAt(i,dm.matrix)});scene.add(poles);
 streetL=new THREE.InstancedMesh(new THREE.SphereGeometry(0.35,8,6),new THREE.MeshBasicMaterial({color:0xffc977}),sl.length);sl.forEach((q,i)=>{dm.position.set(q[0],q[1]+7,q[2]);dm.updateMatrix();streetL.setMatrixAt(i,dm.matrix)});streetL.visible=false;scene.add(streetL);

 // ---------- terrain: Bantry Bay slopes, Lion's Head, Table Mountain, Twelve Apostles, Signal Hill ----------
 const dirB=(b,d)=>{const a=(b-153)*Math.PI/180;return[Math.sin(a)*d,-Math.cos(a)*d]};
 const peaks=[[...dirB(115,1700),640,420],[...dirB(103,4300),1050,1400],[...dirB(150,3600),720,900],[...dirB(170,5200),760,1100],[...dirB(190,6800),700,1200],[...dirB(62,1900),330,600],[...dirB(132,2500),420,700]];
 const tm=dirB(103,4300);
 const hgt=(x,z)=>{const c=coastZ(x);if(z>c)return -14-(z-c)*0.5;const dc=distC(x,z),D=roadD(x),yr=roadY(x);let h;
   if(dc<D-6.5)h=-13+(yr+13)*Math.pow(Math.max(0,dc/(D-6.5)),0.75);else if(dc<D+7.4)h=yr-0.25;else{const e=dc-D-7.4;h=yr+(e<40?e*0.32:12.8+(e-40)*0.6)}
   if(h>200)h=200+(h-200)*0.4;const nz=Math.min(1,Math.max(0,(dc-D-30)/80));
   for(const [px,pz,ph,pr] of peaks){const d2=((x-px)**2+(z-pz)**2)/(pr*pr);h+=ph*Math.exp(-d2*1.6)}
   {const ax=x-tm[0],az=z-tm[1],u=(ax*0.74+az*-0.67),v=(ax*0.67+az*0.74);const k=Math.max(0,1-Math.max(Math.abs(u)/2600,Math.abs(v)/700));h=Math.max(h,1050*Math.min(1,k*3.2))}
   h+=(Math.sin(x*0.013)*Math.cos(z*0.011)*6+Math.sin(x*0.051+z*0.037)*2)*nz;return h};
 const N=260;const tg=new THREE.PlaneGeometry(2,2,N,N);tg.rotateX(-Math.PI/2);const tp=tg.attributes.position,cols=[];const sm2=t=>Math.sign(t)*104*(Math.exp(Math.abs(t)*4.35)-1);
 for(let i=0;i<tp.count;i++){const x=sm2(tp.getX(i)),z=sm2(tp.getZ(i));tp.setX(i,x);tp.setZ(i,z);let y=hgt(x,z);const dc=distC(x,z),D=roadD(x);
   if(Math.abs(dc-D)<7.6)y=Math.min(y,roadY(x)-0.3);if(Math.abs(x)<110&&z>=zBack-4&&z<zSea+30)y=Math.min(y,-10);tp.setY(i,y);
   const c=dc<14&&y<-6?[0.36,0.33,0.29]:y>500?[0.4,0.39,0.36]:y>140?[0.2,0.27,0.15]:[0.22,0.3,0.15];cols.push(...c)}
 tg.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));tg.computeVertexNormals();
 const terr=new THREE.Mesh(tg,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));terr.receiveShadow=true;scene.add(terr);
 // the Atlantic: animated ripples, kelp beds, foam on the rocks
 const yS=-12.6;
 T.waterN=(()=>{const n=256,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),im=g.createImageData(n,n),hh=new Float32Array(n*n);
   const waves=[];for(let i=0;i<14;i++)waves.push([1+Math.floor(rnd()*6),Math.floor(rnd()*6)-3,rnd()*6.28,0.5+rnd()]);
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){let v=0;for(const [a,b,p,k] of waves)v+=Math.sin((a*x+b*y)/n*6.2832*2+p)*k/(a+Math.abs(b));hh[y*n+x]=v}
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=hh[y*n+(x+1)%n]-hh[y*n+(x+n-1)%n],dy=hh[((y+1)%n)*n+x]-hh[((y+n-1)%n)*n+x];let nx=-dx*2,ny=-dy*2,nz=1;const l=Math.hypot(nx,ny,nz);const i=(y*n+x)*4;im.data[i]=(nx/l*.5+.5)*255;im.data[i+1]=(ny/l*.5+.5)*255;im.data[i+2]=(nz/l*.5+.5)*255;im.data[i+3]=255}
   g.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3000,3000);return t})();
 const seaM=new THREE.MeshStandardMaterial({color:0x0f3a52,roughness:.12,metalness:.1,normalMap:T.waterN,normalScale:new THREE.Vector2(.3,.3),envMapIntensity:.55});
 const sea=new THREE.Mesh(new THREE.PlaneGeometry(40000,40000),seaM);sea.rotation.x=-Math.PI/2;sea.position.y=yS;sea.receiveShadow=true;scene.add(sea);
 sea.onBeforeRender=()=>{const t=performance.now()/1000;T.waterN.offset.set(t*0.004,t*0.0025)};
 {const kelp=[];for(let i=0;i<320;i++){const x=-200+rnd()*420,q=P(x,-(3+rnd()*45));kelp.push([q[0],q[1],2+rnd()*6])}
   const km=new THREE.InstancedMesh(new THREE.CircleGeometry(1,10),M(0x3a3320,{transparent:true,opacity:.55,roughness:1}),kelp.length);
   kelp.forEach((k,i)=>{dm.position.set(k[0],yS+0.03,k[1]);dm.rotation.set(-Math.PI/2,0,rnd()*3);dm.scale.set(k[2],k[2]*(0.4+rnd()*.6),1);dm.updateMatrix();km.setMatrixAt(i,dm.matrix)});scene.add(km)}
 {const fm=M(0xffffff,{transparent:true,opacity:.6,roughness:.8});const pts=[];for(const x of xs)if(x<300&&x>-300)pts.push(P(x,-0.5+Math.sin(x*0.3)*1.5));
   const im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,0.02,1),fm,pts.length);pts.forEach((q,i)=>{dm.position.set(q[0],yS+0.01,q[1]);dm.rotation.set(0,-q[2],0);dm.scale.set(3.4,1,1+rnd()*2.2);dm.updateMatrix();im.setMatrixAt(i,dm.matrix)});scene.add(im)}
 // Bantry Bay granite: big rounded boulders and flat slabs along the shore and below Nautilus
 {const geo=new THREE.SphereGeometry(1,22,14);const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=1+0.12*Math.sin(x*3.1+y*1.7)+0.08*Math.sin(z*4.3-x*2.2);p.setXYZ(i,x*k,y*k,z*k)}geo.computeVertexNormals();
  const rocks=[];
  for(let i=0;i<900;i++){const x=-220+rnd()*440,d=-4+rnd()*(Math.abs(x)<30?12:18);const q=P(x,d);if(Math.abs(x)<35&&q[1]<zR+tierD*3-0.5)continue;const t=Math.max(0,Math.min(1,(d+4)/16));rocks.push([q[0],q[1],-12.4+t*3.4+rnd()*0.6,0.7+rnd()*2.2,0])}
  for(let i=0;i<16;i++){const x=-60+rnd()*120,q=P(x,-1+rnd()*8);rocks.push([q[0],q[1],-11.2+rnd(),3.4+rnd()*2.6,1])}
  for(let i=0;i<60;i++){const x=-220+rnd()*440,q=P(x,-6+rnd()*7);rocks.push([q[0],q[1],yS-0.2,3+rnd()*4,2])}
  const rk=new THREE.InstancedMesh(geo,M(0xffffff,{roughness:.92}),rocks.length);
  rocks.forEach((r,i)=>{const s=r[3];dm.position.set(r[0],r[2],r[1]);if(r[4]===2)dm.scale.set(s*1.4,s*0.18,s);else dm.scale.set(s*(0.9+rnd()*.5),s*(0.6+rnd()*.35),s*(0.9+rnd()*.4));dm.rotation.set((rnd()-.5)*0.5,rnd()*6.3,(rnd()-.5)*0.5);dm.updateMatrix();rk.setMatrixAt(i,dm.matrix);rk.setColorAt(i,new THREE.Color().setHSL(0.07+rnd()*.03,0.08+rnd()*.1,0.17+rnd()*.12))});
  rk.castShadow=true;rk.receiveShadow=true;scene.add(rk)}
 // apartment blocks lining the cove, stepping down to the rocks
 const nb2=(xc,d1,d2,w,y0,fls,col,top)=>{const q=P(xc,(d1+d2)/2),dep=d2-d1,h=fls*3.1;const fm=facM(Math.max(1,Math.round(w/5)),fls,col),sm=facM(Math.max(1,Math.round(dep/5)),fls,col);
   const g=new THREE.Group();g.position.set(q[0],0,q[1]);g.rotation.y=-q[2];scene.add(g);
   const bx=(x1,z1,x2,z2,y,hh,m,cs=true)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(x2-x1,hh,z2-z1),m);b.position.set((x1+x2)/2,y+hh/2,(z1+z2)/2);b.castShadow=cs;b.receiveShadow=true;g.add(b)};
   bx(-w/2,-dep/2,w/2,dep/2,y0,h,[sm,sm,M(top||0xcfc9bf),gran,fm,fm]);
   for(let k=1;k<=fls;k++){bx(-w/2+0.4,dep/2,w/2-0.4,dep/2+1.8,y0+k*3.1-0.25,0.22,slabM);bx(-w/2+0.4,dep/2+1.75,w/2-0.4,dep/2+1.8,y0+(k-1)*3.1+0.05,1.0,mat.glass,false)}};
 [[-36,8,40,15,-10,6,0xf4f4f2,0x5f7a4a],[-60,7,40,22,-10.5,7,0xeeeeec,0x8f9396],[-85,6,30,20,-11,6,0xece6dc],[-108,6,24,18,-11,5,0xf6f6f4],[-130,5,20,18,-11.5,5,0xf2efe8],[-150,4,17,16,-11.5,4,0xf6f6f4],
  [38,8,40,13,-9,5,0xf2f2f0,0x3b3e42],[61,7,40,25,-10,6,0xf4f1ea],[86,6,40,18,-10.5,5,0xefe9df],[108,6,40,18,-11,5,0xf6f6f4],[130,6,38,18,-11,4,0xf2efe8]].forEach(a=>nb2(...a));
 // villas and blocks climbing the slope above the road
 const lists={2:[],3:[],4:[],6:[]};const trees=[],palms=[];
 for(let i=-36;i<=36;i++)for(let j=0;j<=32;j++){const x0=i*21+(rnd()-.5)*8,d=roadD(x0)+20+j*20+(rnd()-.5)*8;const q=P(x0,d),cx=q[0],cz=q[1];if(Math.hypot(cx,cz)>950)continue;const gy=hgt(cx,cz);if(gy>260)continue;
   const r=rnd();for(let t=0;t<3;t++)if(rnd()<.6)trees.push([cx+(rnd()-.5)*16,cz+(rnd()-.5)*16,gy]);if(r<0.28)continue;if(r<0.36){palms.push([cx,cz,gy]);continue}
   const f=r<.62?2:r<.88?3:r<.97?4:6;lists[f].push([cx,cz,8+rnd()*6,8+rnd()*6,gy,rnd(),-q[2]])}
 const cream=[0xf7f6f3,0xf1ede4,0xfafaf8,0xf6f6f4,0xebe5da];
 for(const k in lists){const f=+k,list=lists[k];if(!list.length)continue;const ft=T.facadeH.clone();ft.needsUpdate=true;ft.repeat.set(f<4?2:3,f);const side=nightM({map:ft,roughness:.85});
   const im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),[side,side,M(0xd6d1c8),M(0xcfc9bf),side,side],list.length);
   list.forEach((b,i)=>{const h=f*3.1;dm.position.set(b[0],b[4]+h/2-1,b[1]);dm.scale.set(b[2],h+2,b[3]);dm.rotation.set(0,b[6]+(b[5]-.5)*0.4,0);dm.updateMatrix();im.setMatrixAt(i,dm.matrix);im.setColorAt(i,new THREE.Color(cream[Math.floor(b[5]*5)]))});im.receiveShadow=true;im.castShadow=f>2;scene.add(im);
   const rf=list.filter(b=>b[5]<0.55&&f<6);if(rf.length){const rm=new THREE.InstancedMesh(new THREE.ConeGeometry(0.72,0.35,4,1),M(0xb4542f,{roughness:.8}),rf.length);rf.forEach((b,i)=>{const h=f*3.1;dm.position.set(b[0],b[4]+h+b[2]*0.17-1,b[1]);dm.scale.set(b[2],b[2],b[3]);dm.rotation.set(0,Math.PI/4+b[6]+(b[5]-.5)*0.4,0);dm.updateMatrix();rm.setMatrixAt(i,dm.matrix)});scene.add(rm)}}
 // palms and street trees along the road
 for(let x=-260;x<260;x+=20+rnd()*10){const q=P(x,roadD(x)+8.4);palms.push([q[0],q[1],roadY(x)])}
 const crown=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0xffffff,{roughness:.9}),trees.length),trunk=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12,0.18,1,6),M(0x5a4a3c),trees.length);
 trees.forEach((t,i)=>{const s=2.2+rnd()*2;dm.position.set(t[0],t[2]+s+2,t[1]);dm.scale.set(s,s*0.9,s);dm.rotation.set(0,rnd()*3,0);dm.updateMatrix();crown.setMatrixAt(i,dm.matrix);crown.setColorAt(i,new THREE.Color().setHSL(0.24+rnd()*.06,0.3,0.25+rnd()*.1));
   dm.position.set(t[0],t[2]+1.3,t[1]);dm.scale.set(1,2.6,1);dm.updateMatrix();trunk.setMatrixAt(i,dm.matrix)});scene.add(crown);scene.add(trunk);
 const pm=M(0x4d6b33,{side:THREE.DoubleSide,roughness:.7}),ptk=M(0x7a6650);
 palms.slice(0,110).forEach(([x,z,gy])=>{const h=7+rnd()*4;const t=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.3,h,8),ptk);t.position.set(x,gy+h/2,z);t.castShadow=true;scene.add(t);
   for(let k=0;k<10;k++){const f=new THREE.Mesh(new THREE.PlaneGeometry(0.7,3.4,1,4),pm);const p=f.geometry.attributes.position;for(let q=0;q<p.count;q++){const y=p.getY(q);p.setZ(q,-(y+1.7)*(y+1.7)*0.12)}f.geometry.computeVertexNormals();
     const g=new THREE.Group();g.position.set(x,gy+h,z);g.rotation.y=k/10*Math.PI*2;f.position.set(0,0.2,1.5);f.rotation.x=-1.1;g.add(f);f.castShadow=true;scene.add(g)}});
 // fixed viewpoints
 const vp=(x,z,y,tx,ty,tz,fov,n,h)=>({pos:new THREE.Vector3(x,y,z),yaw:Math.atan2(-(tx-x),-(tz-z)),pitch:Math.atan2(ty-y,Math.hypot(tx-x,tz-z)),fov,n,h});
 window.__views=[vp(-172,221,roadY(-172)+1.8,0,3.5,2,24,'Seacliff Rd & Beach Rd','Across Bantry Bay to the sea face'),vp(cxE+3,zBack-10.4,yR+1.9,cxE,yR+4.6,zBack,72,'Victoria Rd','The road side, from across the street'),vp(-34,40,-10.8,0,-2,4,58,'From the rocks','Nautilus below, Conway Court above')];
}

// ---------- rooms ----------
const R=(n,h,poly,sp,lk)=>({n,h,poly,sp,lk});
const rooms=[
 R('Bathroom','En-suite · 6.03 m² · microcement, walk-in shower',rect(652,204,845,327),[770,300],[690,260]),
 R('Bedroom','19.03 m² · frameless doors to the patio',[[608,345],[920,345],[920,595],[608,595]],[640,400],[780,560]),
 R('Guest WC','2.67 m² · washer-dryer',rect(552,200,652,327),[580,315],[570,250]),
 R('Kitchen','8.27 m² · island with induction hob',[[229,200],[550,200],[550,372],[229,372]],[300,270],[460,330]),
 R('Living & dining','26.30 m² · bay window to the patio',livingPoly,[260,385],[460,600]),
 R('Lobby','By the WC and bedroom doors',rect(550,327,608,394),[575,385],[575,330]),
 R('Patio','13.04 m² Conway + 26.21 m² Nautilus · faces NNW',rect(185,623,975,872),[560,650],[560,860]),
 R('Entrance passage','Common passage and hallway',[[120,125],[596,125],[596,182],[208,182],[208,300],[120,300]],[160,240],[240,234])
];
