{
const S=0.01607, CX=575, CY=420, H=2.6, FLOOR_Y=-3.2, TH=0, C=Math.cos(TH), SN=Math.sin(TH);
const W=(x,y)=>[(x-CX)*S,(y-CY)*S];
const FM={x:362,y:375,c:[125,110]}, FB={x:472,y:832,c:[105,220]}, FS={x:342,y:780,c:[64,100]};
const P=(f,u,v)=>f?[f.x+u*C-v*SN,f.y+u*SN+v*C]:[u,v];
const ROT=f=>f?-TH:0;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

const scene=new THREE.Scene();
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=0.95;
document.body.prepend(renderer.domElement);
const cam=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,0.08,20000);
scene.fog=new THREE.Fog(0xd7e2ea,900,13000);

// ---------- light ----------
const hemi=new THREE.HemisphereLight(0xf4f7ff,0x8d8172,0.6);scene.add(hemi);const fill=new THREE.DirectionalLight(0xe8eefc,0.35);fill.position.set(7,9,-5);scene.add(fill);const fill2=new THREE.DirectionalLight(0xfff3e4,0.12);fill2.position.set(-6,4,8);scene.add(fill2);
scene.add(new THREE.AmbientLight(0xfff4e6,0.12));
const sun=new THREE.DirectionalLight(0xffefd6,1.15);
sun.position.set(-9,13,10);sun.castShadow=true;sun.shadow.mapSize.set(matchMedia('(pointer:coarse)').matches?2048:4096,matchMedia('(pointer:coarse)').matches?2048:4096);
Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:60});sun.shadow.bias=-0.0004;scene.add(sun);
const warm=[];function warmLight(x,y,i=0.45){const w=W(x,y),l=new THREE.PointLight(0xffd7a8,i,7,2);l.userData.base=i;l.position.set(w[0],2.35,w[1]);scene.add(l);warm.push(l)}

// ---------- textures ----------
function tex(draw,w=512,h=w){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
const noise=(g,w,h,n,a)=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(${rnd()<.5?0:255},${rnd()<.5?0:255},${rnd()<.5?0:255},${rnd()*a})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*2,1+rnd()*2)}};
const T={
 porcelain:tex((g,n)=>{g.fillStyle='#d9d5cd';g.fillRect(0,0,n,n);noise(g,n,n,4000,.05);
   for(let i=0;i<14;i++){g.strokeStyle=`rgba(150,140,128,${.08+rnd()*.12})`;g.lineWidth=.5+rnd()*1.5;g.beginPath();let x=rnd()*n,y=rnd()*n;g.moveTo(x,y);for(let k=0;k<5;k++){x+=(rnd()-.4)*120;y+=(rnd()-.5)*90;g.lineTo(x,y)}g.stroke()}
   g.strokeStyle='#bdb3a6';g.lineWidth=2;for(let i=0;i<=2;i++){g.beginPath();g.moveTo(i*n/2,0);g.lineTo(i*n/2,n);g.stroke();g.beginPath();g.moveTo(0,i*n/2);g.lineTo(n,i*n/2);g.stroke()}}),
 oak:tex((g,n)=>{const rows=8,rh=n/rows;for(let r=0;r<rows;r++){let x=-(r%2)*n/4-rnd()*60;while(x<n){const len=n/2+rnd()*40;const c=[196+rnd()*14,164+rnd()*12,124+rnd()*10];g.fillStyle=`rgb(${c})`;g.fillRect(x,r*rh,len,rh);
   for(let k=0;k<10;k++){g.strokeStyle=`rgba(90,60,30,${.08+rnd()*.12})`;g.lineWidth=.6+rnd();g.beginPath();const yy=r*rh+rnd()*rh;g.moveTo(x,yy);g.bezierCurveTo(x+len*.3,yy+(rnd()-.5)*6,x+len*.7,yy+(rnd()-.5)*6,x+len,yy);g.stroke()}
   g.fillStyle='rgba(60,40,20,.35)';g.fillRect(x,r*rh,1.5,rh);x+=len}g.fillStyle='rgba(60,40,20,.3)';g.fillRect(0,r*rh,n,1.5)}}),
 bathFloor:tex((g,n)=>{g.fillStyle='#8f8a84';g.fillRect(0,0,n,n);noise(g,n,n,9000,.08);g.strokeStyle='#76716b';g.lineWidth=3;for(let i=0;i<=2;i++){g.beginPath();g.moveTo(i*n/2,0);g.lineTo(i*n/2,n);g.stroke();g.beginPath();g.moveTo(0,i*n/2);g.lineTo(n,i*n/2);g.stroke()}}),
 wallTile:tex((g,n)=>{g.fillStyle='#f2efe9';g.fillRect(0,0,n,n);for(let r=0;r<8;r++)for(let c=0;c<4;c++){g.fillStyle=`rgba(0,0,0,${rnd()*.025})`;g.fillRect(c*n/4,r*n/8,n/4,n/8)}g.strokeStyle='#d6d0c6';g.lineWidth=2;for(let r=0;r<=8;r++){g.beginPath();g.moveTo(0,r*n/8);g.lineTo(n,r*n/8);g.stroke()}for(let c=0;c<=4;c++){g.beginPath();g.moveTo(c*n/4,0);g.lineTo(c*n/4,n);g.stroke()}}),
 zellige:tex((g,n)=>{const k=8;for(let r=0;r<k;r++)for(let c=0;c<k;c++){const l=34+rnd()*14;g.fillStyle=`hsl(150,22%,${l}%)`;g.fillRect(c*n/k,r*n/k,n/k,n/k)}g.strokeStyle='#e9e4da';g.lineWidth=3;for(let i=0;i<=k;i++){g.beginPath();g.moveTo(i*n/k,0);g.lineTo(i*n/k,n);g.stroke();g.beginPath();g.moveTo(0,i*n/k);g.lineTo(n,i*n/k);g.stroke()}}),
 splash:tex((g,n)=>{g.fillStyle='#e8e2d8';g.fillRect(0,0,n,n);const rows=16,rw=n/rows;for(let r=0;r<rows;r++){const off=(r%2)*n/8;for(let c=-1;c<5;c++){g.fillStyle=`rgba(255,255,255,${rnd()*.35})`;g.fillRect(off+c*n/4+2,r*rw+2,n/4-4,rw-4)}}g.strokeStyle='#cbbfae';g.lineWidth=2;for(let r=0;r<=rows;r++){g.beginPath();g.moveTo(0,r*rw);g.lineTo(n,r*rw);g.stroke();const off=(r%2)*n/8;for(let c=-1;c<5;c++){g.beginPath();g.moveTo(off+c*n/4,r*rw);g.lineTo(off+c*n/4,r*rw+rw);g.stroke()}}}),
 deck:tex((g,n)=>{const k=10;for(let i=0;i<k;i++){g.fillStyle=`rgb(${118+rnd()*20},${100+rnd()*16},${84+rnd()*14})`;g.fillRect(0,i*n/k,n,n/k-4);g.fillStyle='#4a4038';g.fillRect(0,i*n/k+n/k-4,n,4);for(let j=0;j<8;j++){g.strokeStyle='rgba(50,40,30,.15)';g.beginPath();const y=i*n/k+rnd()*(n/k-4);g.moveTo(0,y);g.lineTo(n,y+(rnd()-.5)*4);g.stroke()}}}),
 stone:tex((g,n)=>{g.fillStyle='#b9b2a7';g.fillRect(0,0,n,n);noise(g,n,n,8000,.08);g.strokeStyle='#a39b8f';g.lineWidth=2;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*n/4,0);g.lineTo(i*n/4,n);g.stroke();g.beginPath();g.moveTo(0,i*n/4);g.lineTo(n,i*n/4);g.stroke()}}),
 rug:tex((g,n)=>{g.fillStyle='#e7dfd2';g.fillRect(0,0,n,n);noise(g,n,n,20000,.08);g.strokeStyle='#3e3833';g.lineWidth=3;for(let i=0;i<9;i++){g.beginPath();g.moveTo(0,i*64+20);for(let x=0;x<=n;x+=32)g.lineTo(x,i*64+20+((x/32)%2?18:0));g.stroke()}g.strokeStyle='#b08a6a';g.lineWidth=10;g.strokeRect(14,14,n-28,n-28)}),
 rug2:tex((g,n)=>{g.fillStyle='#c9b8a2';g.fillRect(0,0,n,n);noise(g,n,n,20000,.1);g.strokeStyle='#f1ebe1';g.lineWidth=6;g.strokeRect(24,24,n-48,n-48);g.strokeRect(60,60,n-120,n-120)}),
 walnut:tex((g,n)=>{g.fillStyle='#5a4535';g.fillRect(0,0,n,n);for(let i=0;i<90;i++){g.strokeStyle=`rgba(${25+rnd()*40},${15+rnd()*25},8,.3)`;g.lineWidth=1+rnd()*2;g.beginPath();const x=rnd()*n;g.moveTo(x,0);g.bezierCurveTo(x+6,n*.3,x-6,n*.6,x,n);g.stroke()}}),
 facade:null
};
const nightMats=[];
{const lay=[];for(let f=0;f<14;f++)for(let c=0;c<6;c++)lay.push([f,c,rnd()<.15,rnd()<.4,rnd()]);
 T.facade=tex((g,w,h)=>{g.fillStyle='#e9e3d8';g.fillRect(0,0,w,h);lay.forEach(([f,c,gl])=>{const x=c*w/6+8,y=f*h/14+6;g.fillStyle=gl?'#9aa8b2':'#5d6a74';g.fillRect(x,y,w/6-16,h/14-16);g.fillStyle='rgba(255,255,255,.7)';g.fillRect(x-4,y+h/14-12,w/6-8,4)})},256,512);
 T.facadeLit=tex((g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);lay.forEach(([f,c,gl,lit,k])=>{if(!lit)return;const x=c*w/6+8,y=f*h/14+6;g.fillStyle=k<.6?'#ffcf8f':k<.85?'#fff0d6':'#cfe0ff';g.globalAlpha=.5+k*.5;g.fillRect(x,y,w/6-16,h/14-16);g.globalAlpha=1})},256,512);}
const nightM=(o)=>{const m=M(0xffffff,Object.assign({emissiveMap:(o.map&&o.map.image===T.facadeH?.image)?T.facadeHLit:T.facadeLit,emissive:0xffffff,emissiveIntensity:0},o));nightMats.push(m);return m};
const rep=(t,x,y)=>{const c=t.clone();c.needsUpdate=true;c.repeat.set(x,y);return c};
function artTex(pal,kind){return tex((g,w,h)=>{g.fillStyle=pal[0];g.fillRect(0,0,w,h);
  if(kind===0){for(let i=0;i<5;i++){g.fillStyle=pal[1+i%3];g.beginPath();g.arc(rnd()*w,h*.3+rnd()*h*.6,40+rnd()*110,0,Math.PI*2);g.fill()}}
  else if(kind===1){for(let i=0;i<4;i++){g.fillStyle=pal[1+i%3];g.fillRect(rnd()*w*.7,rnd()*h*.7,60+rnd()*200,40+rnd()*160)}g.strokeStyle=pal[3];g.lineWidth=6;g.beginPath();g.moveTo(0,h*.7);g.bezierCurveTo(w*.3,h*.4,w*.6,h*.9,w,h*.5);g.stroke()}
  else{g.fillStyle=pal[1];g.fillRect(0,h*.62,w,h);g.fillStyle=pal[2];g.beginPath();g.moveTo(0,h*.66);for(let x=0;x<=w;x+=20)g.lineTo(x,h*.55+Math.sin(x/60)*18+rnd()*6);g.lineTo(w,h);g.lineTo(0,h);g.fill();g.fillStyle=pal[3];g.beginPath();g.arc(w*.7,h*.3,38,0,7);g.fill()}
  noise(g,w,h,6000,.06)},512,384)}

T.bump=tex((g,n)=>{g.fillStyle='#808080';g.fillRect(0,0,n,n);for(let i=0;i<26000;i++){const v=110+rnd()*40|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(rnd()*n,rnd()*n,1+rnd()*3,1+rnd()*3)}},256);T.bump.repeat.set(3,3);
T.weave=tex((g,n)=>{g.fillStyle='#808080';g.fillRect(0,0,n,n);for(let y=0;y<n;y+=4)for(let x=0;x<n;x+=4){const v=((x+y)/4)%2?150:100;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,3,3)}noise(g,n,n,6000,.2)},128);T.weave.repeat.set(6,6);
const gradT=(h)=>{const c=document.createElement('canvas');c.width=h?64:4;c.height=h?4:64;const g=c.getContext('2d');const gr=h?g.createLinearGradient(0,0,64,0):g.createLinearGradient(0,0,0,64);gr.addColorStop(0,'#fff');gr.addColorStop(0.35,'#777');gr.addColorStop(1,'#000');g.fillStyle=gr;g.fillRect(0,0,c.width,c.height);return new THREE.CanvasTexture(c)};
T.aoV=gradT(false);T.aoH=gradT(true);T.aoVf=T.aoV.clone();T.aoVf.needsUpdate=true;T.aoVf.wrapT=THREE.RepeatWrapping;T.aoVf.repeat.y=-1;T.aoVf.offset.y=1;
T.blob=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,128,128);for(let i=0;i<16;i++){g.fillStyle='rgba(255,255,255,.075)';const k=6+i*2.2;g.beginPath();g.roundRect?g.roundRect(k,k,128-2*k,128-2*k,18):g.rect(k,k,128-2*k,128-2*k);g.fill()}return new THREE.CanvasTexture(c)})();
const shadeMats={};const shadeM=(tx,op)=>{const k=tx.uuid+op;return shadeMats[k]||(shadeMats[k]=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,side:THREE.DoubleSide,alphaMap:tx,opacity:op,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))};
const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
const mat={
 wall:M(0xf4f2ee,{roughness:.92,bumpMap:T.bump,bumpScale:.0012}),gap:M(0x8c8378,{roughness:.9}),arch:M(0xf3f3f1,{roughness:.4}),ceil:M(0xfbfaf7,{side:THREE.BackSide,bumpMap:T.bump,bumpScale:.0008,emissive:0xfffaf2,emissiveIntensity:0.3}),skirt:M(0xb3a999,{roughness:.6}),
 glass:M(0xcfe2ec,{transparent:true,opacity:.14,roughness:.02,metalness:.1,depthWrite:false,envMapIntensity:1.4}),alu:M(0x3c3f43,{roughness:.45,metalness:.5}),
 sill:M(0xe9e5de,{roughness:.3}),door:M(0xffffff,{map:tex((g,n)=>{g.fillStyle='#c9a87f';g.fillRect(0,0,n,n);for(let i=0;i<140;i++){g.strokeStyle=`rgba(${110+rnd()*40},${70+rnd()*30},${35+rnd()*20},${.12+rnd()*.18})`;g.lineWidth=.6+rnd()*1.8;g.beginPath();const x=rnd()*n;g.moveTo(x,0);g.bezierCurveTo(x+(rnd()-.5)*14,n*.33,x+(rnd()-.5)*14,n*.66,x+(rnd()-.5)*8,n);g.stroke()}g.strokeStyle='rgba(70,45,25,.35)';g.lineWidth=4;g.strokeRect(2,2,n-4,n-4)}),roughness:.55}),front:M(0x4a4540,{roughness:.5,metalness:.2}),steel:M(0xb4b8bb,{metalness:.95,roughness:.22}),
 handle:M(0x2b2b2b,{metalness:.6,roughness:.3}),
 porcelain:M(0xffffff,{map:rep(T.porcelain,1/1.6,1/1.6),roughness:.22}),oak:M(0xffffff,{map:rep(T.oak,1/1.5,1/1.5),roughness:.5,bumpMap:T.oak,bumpScale:.0015}),
 bathF:M(0xffffff,{map:rep(T.bathFloor,1/1.2,1/1.2),roughness:.6}),deck:M(0xffffff,{map:rep(T.deck,1/1.4,1/1.4)}),stoneF:M(0xffffff,{map:rep(T.stone,1/2.4,1/2.4),roughness:.5}),
 walnut:M(0xffffff,{map:T.walnut,roughness:.6}),lacq:M(0xf4f1ea,{roughness:.35}),oakSolid:M(0xb38c64,{roughness:.6}),dark:M(0x2f2925),
 white:M(0xf7f6f3,{roughness:.35}),sanitary:M(0xffffff,{roughness:.15}),linen:M(0xf1ede6,{bumpMap:T.weave,bumpScale:.002,roughness:.95}),duvet:M(0xe9e3d8,{bumpMap:T.weave,bumpScale:.002,roughness:.95}),
 sage:M(0x9eab8f),dusk:M(0x9aaabb),clay:M(0xc89a7d),greige:M(0xcfc3b2),mustard:M(0xc59a3e),terra:M(0xb86a4b),navy:M(0x34465a),
 sofa:M(0xbdb6ab,{bumpMap:T.weave,bumpScale:.002,roughness:.95}),sofaD:M(0xa9a197,{bumpMap:T.weave,bumpScale:.002,roughness:.95}),blackGloss:M(0x111111,{roughness:.2,metalness:.3}),screen:M(0x0d1014,{roughness:.15,metalness:.5}),
 stoneTop:M(0xe8e4dd,{roughness:.25}),darkTop:M(0x34312e,{roughness:.3}),cab:M(0x56604f,{roughness:.55}),cabWood:M(0xa47e59,{roughness:.55}),
 leaf:M(0x4f6b3a),leaf2:M(0x6a8a4c),pot:M(0xd9cfc2),potD:M(0x6b625a),
 chair:M(0x8a6e55),fabric:M(0xd8cfc1,{bumpMap:T.weave,bumpScale:.002,roughness:.95}),outdoor:M(0x8b8378),cush:M(0xe9e3d9),
 lamp:new THREE.MeshBasicMaterial({color:0xfff1d6}),shade:new THREE.MeshStandardMaterial({color:0xf4ead8,emissive:0xffd9a0,emissiveIntensity:.55,side:THREE.DoubleSide}),globe:new THREE.MeshStandardMaterial({color:0xfff6e8,emissive:0xffe2b0,emissiveIntensity:.9,roughness:.3}),mirror:M(0xdfe6ea,{roughness:.02,metalness:1}),
 tileW:M(0xffffff,{roughness:.3}),rail:M(0x2e3134,{metalness:.5,roughness:.4})
};

T.granite=tex((g,n)=>{g.fillStyle='#c9c7c3';g.fillRect(0,0,n,n);for(let i=0;i<26000;i++){const v=rnd();g.fillStyle=v<.3?'rgba(90,90,92,.35)':v<.6?'rgba(250,250,248,.45)':'rgba(160,155,150,.35)';g.fillRect(rnd()*n,rnd()*n,1+rnd()*1.5,1+rnd()*1.5)}g.strokeStyle='#9d9a95';g.lineWidth=2;for(let i=0;i<=2;i++){g.beginPath();g.moveTo(0,i*n/2);g.lineTo(n,i*n/2);g.stroke();g.beginPath();g.moveTo(i*n/2,0);g.lineTo(i*n/2,n);g.stroke()}});
T.quartz=tex((g,n)=>{g.fillStyle='#1b1b1c';g.fillRect(0,0,n,n);noise(g,n,n,5000,.06);for(let i=0;i<26;i++){g.strokeStyle=`rgba(235,235,235,${.25+rnd()*.5})`;g.lineWidth=.4+rnd()*1.6;g.beginPath();let x=rnd()*n,y=rnd()*n;g.moveTo(x,y);for(let k=0;k<6;k++){x+=(rnd()-.5)*90;y+=(rnd()-.3)*70;g.lineTo(x,y)}g.stroke()}});
T.beigeTile=tex((g,n)=>{g.fillStyle='#cfc4b4';g.fillRect(0,0,n,n);noise(g,n,n,6000,.05);g.strokeStyle='#b6aa98';g.lineWidth=2;g.strokeRect(0,0,n,n);g.beginPath();g.moveTo(0,n/2);g.lineTo(n,n/2);g.stroke()});
T.darkTile=tex((g,n)=>{g.fillStyle='#4a4846';g.fillRect(0,0,n,n);noise(g,n,n,9000,.07);g.strokeStyle='#353331';g.lineWidth=3;g.strokeRect(0,0,n,n)});
T.asphalt=tex((g,n)=>{g.fillStyle='#55575a';g.fillRect(0,0,n,n);noise(g,n,n,30000,.12)},256);
T.paving=tex((g,n)=>{g.fillStyle='#b7b0a6';g.fillRect(0,0,n,n);g.strokeStyle='#958d82';g.lineWidth=3;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(0,i*n/4);g.lineTo(n,i*n/4);g.stroke();g.beginPath();g.moveTo(i*n/4,0);g.lineTo(i*n/4,n);g.stroke()}},128);
T.curb=tex((g,w,h)=>{g.fillStyle='#e9e6e0';g.fillRect(0,0,w,h);g.fillStyle='#c0392b';g.fillRect(0,0,w,h/2)},16,64);
T.facadeH=null;{const lay=[];for(let c=0;c<3;c++)lay.push([rnd()<.3,rnd()<.45,rnd()]);
 T.facadeH=tex((g,w,h)=>{g.fillStyle='#ece6da';g.fillRect(0,0,w,h);lay.forEach(([bal,lit,k],c)=>{const x=c*w/3+10,ww=w/3-20;g.fillStyle='#d9d3c8';g.fillRect(x-2,h*.14,ww+4,h*.1);g.fillStyle=k<.4?'#c8c3ba':'#4f5b64';g.fillRect(x,h*.24,ww,h*.5);if(k<.4){g.fillStyle='rgba(0,0,0,.12)';for(let y=h*.26;y<h*.74;y+=4)g.fillRect(x,y,ww,1)}g.fillStyle='rgba(255,255,255,.8)';g.fillRect(x-4,h*.74,ww+8,5);if(bal){g.fillStyle='rgba(245,243,239,1)';g.fillRect(x-12,h*.8,ww+24,h*.14);g.fillStyle='rgba(120,130,135,.5)';g.fillRect(x-12,h*.8,ww+24,3)}})},192,96);
 T.facadeHLit=tex((g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);lay.forEach(([b,lit,k],c)=>{if(!lit)return;const x=c*w/3+14;g.fillStyle=k<.6?'#ffcf8f':'#fff0d6';g.globalAlpha=.6+k*.4;g.fillRect(x,h*.22,w/3-28,h*.52);g.globalAlpha=1})},192,96);}
mat.doorW=M(0xffffff,{map:tex((g,n)=>{g.fillStyle='#f6f6f4';g.fillRect(0,0,n,n);g.fillStyle='rgba(0,0,0,.18)';[.3,.5,.7].forEach(t=>g.fillRect(0,t*n,n,2))},64),roughness:.35});mat.mamadD=M(0xe9e9e6,{metalness:.4,roughness:.4});mat.front.color.set(0x7d858c);
Object.assign(mat,{darkTile:M(0xffffff,{map:rep(T.darkTile,1/0.6,1/0.6),roughness:.4}),darkTile2:M(0x3e3c3a,{roughness:.5}),lobbyF:M(0xffffff,{map:rep(T.stone,1/1.6,1/1.6),roughness:.3}),ceilBox:M(0xfbfaf7,{roughness:.9}),
 bathF:M(0xffffff,{map:rep(T.porcelain,1/1.2,1/1.2),roughness:.3}),stoneF:M(0xffffff,{map:rep(T.darkTile,1/0.6,1/0.6),roughness:.5}),
 deck:M(0xffffff,{map:rep(T.deck,1/1.6,1/1.6),roughness:.6})});
const solids=[],floors=[],ceilings=[];
function add(m,cast=true){m.castShadow=cast;m.receiveShadow=true;scene.add(m);return m}
function blob(f,u1,v1,u2,v2,op=0.35,pad=5){const c=P(f,(u1+u2)/2,(v1+v2)/2),w=W(c[0],c[1]);const m=new THREE.Mesh(new THREE.PlaneGeometry((Math.abs(u2-u1)+pad*2)*S,(Math.abs(v2-v1)+pad*2)*S),shadeM(T.blob,op));m.rotation.set(-Math.PI/2,ROT(f),0,'YXZ');m.position.set(w[0],0.007,w[1]);m.renderOrder=2;scene.add(m);return m}
const rgCache={};function roundedGeo(w,h,d,r){r=Math.max(0.004,Math.min(r,w/2-0.002,h/2-0.002,d/2-0.002));const k=[w,h,d,r].map(x=>x.toFixed(3)).join();if(rgCache[k])return rgCache[k];
  const a=w/2-r,b=d/2-r,e=0.002,sh=new THREE.Shape();sh.moveTo(-a+e,-b);sh.lineTo(a-e,-b);sh.quadraticCurveTo(a,-b,a,-b+e);sh.lineTo(a,b-e);sh.quadraticCurveTo(a,b,a-e,b);sh.lineTo(-a+e,b);sh.quadraticCurveTo(-a,b,-a,b-e);sh.lineTo(-a,-b+e);sh.quadraticCurveTo(-a,-b,-a+e,-b);
  const g=new THREE.ExtrudeGeometry(sh,{depth:Math.max(0.001,h-2*r),bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:4,curveSegments:3});g.rotateX(-Math.PI/2);g.translate(0,r-h/2,0);g.computeVertexNormals();return rgCache[k]=g}
function sbox(f,u1,v1,u2,v2,y0,h,m,solid,rad){const c=P(f,(u1+u2)/2,(v1+v2)/2),w=W(c[0],c[1]);const W2=Math.abs(u2-u1)*S,D2=Math.abs(v2-v1)*S;
  const mesh=add(new THREE.Mesh(roundedGeo(W2,h,D2,rad??Math.min(0.045,h*0.42,W2*0.3,D2*0.3)),m));mesh.position.set(w[0],y0+h/2,w[1]);mesh.rotation.y=ROT(f);
  if(solid){const q=[[u1,v1],[u2,v1],[u2,v2],[u1,v2]].map(p=>{const r=P(f,p[0],p[1]);return W(r[0],r[1])});for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4];solids.push([a[0],a[1],b[0],b[1]])}if(y0<0.02)blob(f,u1,v1,u2,v2,0.42)}
  return mesh}
function box(f,u1,v1,u2,v2,y0,h,m,solid,cast=true){if(solid&&y0<0.02&&h>0.2)blob(f,u1,v1,u2,v2,0.4);
  const c=P(f,(u1+u2)/2,(v1+v2)/2),w=W(c[0],c[1]);
  const mesh=add(new THREE.Mesh(new THREE.BoxGeometry(Math.abs(u2-u1)*S,h,Math.abs(v2-v1)*S),m),cast);
  mesh.position.set(w[0],y0+h/2,w[1]);mesh.rotation.y=ROT(f);
  if(solid){const q=[[u1,v1],[u2,v1],[u2,v2],[u1,v2]].map(p=>{const r=P(f,p[0],p[1]);return W(r[0],r[1])});for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4];solids.push([a[0],a[1],b[0],b[1]])}}
  return mesh}
function cyl(f,u,v,r,y0,h,m,r2=r,seg=24){const c=P(f,u,v),w=W(c[0],c[1]);const g=add(new THREE.Mesh(new THREE.CylinderGeometry(r,r2,h,seg),m));g.position.set(w[0],y0+h/2,w[1]);return g}
function ball(f,u,v,y,r,m,sy=1){const c=P(f,u,v),w=W(c[0],c[1]);const s=add(new THREE.Mesh(new THREE.SphereGeometry(r,20,14),m));s.position.set(w[0],y,w[1]);s.scale.y=sy;return s}

// oriented panel helper on a wall line (plan px), along a..b, on side s (+1 = left normal of direction)
function seg(f,x1,y1,x2,y2){const A=P(f,x1,y1),B=P(f,x2,y2),dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy);return{A,ux:dx/L,uy:dy/L,L,ang:-Math.atan2(dy,dx),at(d,o){return[A[0]+dx/L*d-dy/L*o,A[1]+dy/L*d+dx/L*o]}}}
const occ=[];function slab(sg,a,b,off,th,y0,h,m,cast=true,coll=false){if(b-a<0.3||h<=0)return null;const p=sg.at((a+b)/2,off),w=W(p[0],p[1]);
  const mesh=add(new THREE.Mesh(new THREE.BoxGeometry((b-a)*S,h,th),m),cast);if(m===mat.wall)occ.push(mesh);mesh.position.set(w[0],y0+h/2,w[1]);mesh.rotation.y=sg.ang;
  if(coll){const p1=W(...sg.at(a,off)),p2=W(...sg.at(b,off));solids.push([p1[0],p1[1],p2[0],p2[1]])}return mesh}
function panel(f,x1,y1,x2,y2,side,t,a,b,y0,h,m,texM){const sg=seg(f,x1,y1,x2,y2);a=a??0;b=b??sg.L;let mm=m;
  if(texM){mm=m.clone();mm.map=rep(m.map,(b-a)*S/texM[0],h/texM[1])}
  return slab(sg,a,b,side*(t/2+0.35),0.012,y0,h,mm,false)}

// ---------- walls ----------
const doorLeaves=[];const plateM=M(0xf7f6f3,{roughness:.35}),rockM=M(0xe9e7e2,{roughness:.3}),holeM=M(0x2a2a2a);
function fitting(sg,t,side,d,y,kind){const o=side*(t/2+0.006/S);const hw=kind==='intercom'?4:2.6,hh=kind==='intercom'?0.18:0.08;
  slab(sg,d-hw,d+hw,o,0.012,y-hh/2,hh,kind==='intercom'?M(0x2f3133,{roughness:.4}):plateM,false);
  if(kind==='switch')slab(sg,d-1.2,d+1.2,side*(t/2+0.013/S),0.008,y-0.028,0.056,rockM,false);
  if(kind==='socket'){slab(sg,d-1.9,d+1.9,side*(t/2+0.012/S),0.004,y-0.025,0.05,rockM,false);[-0.7,0.7].forEach(k=>slab(sg,d+k-0.25,d+k+0.25,side*(t/2+0.0145/S),0.002,y-0.004,0.008,holeM,false))}
  if(kind==='intercom'){slab(sg,d-3,d+3,side*(t/2+0.013/S),0.002,y+0.01,0.06,M(0x0f1a22,{roughness:.1,metalness:.3}),false);slab(sg,d-0.6,d+0.6,side*(t/2+0.013/S),0.004,y-0.06,0.02,mat.steel,false)}}const curtM=new THREE.MeshStandardMaterial({color:0xf2eee7,roughness:.95,side:THREE.DoubleSide,bumpMap:T.weave,bumpScale:.002});
function curtain(sg,a,b,off){const w=(b-a)*S,g=new THREE.PlaneGeometry(w*1.0,2.6,30,1),pa=g.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i);pa.setZ(i,Math.sin((x/w+0.5)*Math.PI*7)*0.035)}g.computeVertexNormals();
  const p=sg.at((a+b)/2,off),ww=W(p[0],p[1]);const m=add(new THREE.Mesh(g,curtM));m.position.set(ww[0],1.32,ww[1]);m.rotation.y=sg.ang}
function wall(f,x1,y1,x2,y2,ops=[],t=7,o={}){
  const sg=seg(f,x1,y1,x2,y2),L=sg.L,hh=o.h||H,th=t*S,ins=o.ins||1;
  ops=ops.slice().sort((a,b)=>a[0]-b[0]);
  const st0=-t/2*0.97,en0=L+t/2*0.97;
  const strip=(a,b,side,kind)=>{const len=(b-a)*S;if(len<0.05)return;const grp=new THREE.Group();const mid=sg.at((a+b)/2,0),mw=W(mid[0],mid[1]);grp.position.set(mw[0],0,mw[1]);grp.rotation.y=sg.ang;scene.add(grp);
    const inner=new THREE.Group();inner.rotation.y=side>0?0:Math.PI;grp.add(inner);const fz=th/2;
    if(kind==='floor'||kind==='ceil'){const wd=kind==='floor'?0.32:0.22;const m=new THREE.Mesh(new THREE.PlaneGeometry(len,wd),shadeM(kind==='floor'?T.aoV:T.aoVf,kind==='floor'?0.32:0.18));m.rotation.x=kind==='floor'?-Math.PI/2:Math.PI/2;m.position.set(0,kind==='floor'?0.0065:H-0.004,fz+wd/2);m.renderOrder=2;inner.add(m);if(kind==='ceil')ceilings.push(m)}
    else{const wd=0.34;const m=new THREE.Mesh(new THREE.PlaneGeometry(wd,H-0.1),shadeM(T.aoH,0.2));const atStart=kind==='start';const sx=(side>0)===atStart?1:-1;
      m.scale.x=sx;m.position.set((atStart?-1:1)*(len/2)*(side>0?1:-1)+(atStart?1:-1)*(side>0?1:-1)*wd/2,(H-0.1)/2+0.05,fz+0.017);m.renderOrder=2;inner.add(m);ceilings.push(m)}};
  const solid=(a,b,y0,h,coll=true)=>{slab(sg,a,b,0,th,y0,h,mat.wall,true,coll&&y0<0.5);
    if(hh>2)for(const side of [1,-1]){if(!inFloor(sg.at((a+b)/2,side*(t/2+10))))continue;if(y0===0)strip(a,b,side,'floor');if(y0+h>=H-0.01&&b-a>2)strip(a,b,side,'ceil');
      if(y0===0&&h>2){if(Math.abs(a-st0)<0.01)strip(a,b,side,'start');if(Math.abs(b-en0)<0.01)strip(a,b,side,'end');if((b-a)*S>1.2&&hh>2.5)fitting(sg,t,side,a+(b-a)*(side>0?0.3:0.7),0.3,'socket')}}if(hh>=H-0.01&&y0+h>=H-0.01&&b-a>1)slab(sg,a,b,0,th+0.012,H-0.03,0.018,mat.gap,false);if(y0===0&&hh>2&&!o.noSkirt){slab(sg,a,b,0,th+0.022,0,0.085,mat.skirt,false);slab(sg,a,b,0,th+0.013,0.085,0.012,mat.skirt,false)}};
  let cur=-t/2*0.97;
  for(const [a,b,ty,x={}] of ops){
    solid(cur,a,0,hh);cur=b;const wdt=(b-a)*S;
    if(ty==='door'||ty==='front'||ty==='mamad'){
      solid(a,b,2.12,hh-2.12,false);
      // architraves
      {const am=ty==='mamad'?mat.dark:mat.arch;[[a-2.5,a+0.7],[b-0.7,b+2.5]].forEach(([p,q])=>slab(sg,p,q,0,th+0.03,0,2.15,am,false));slab(sg,a-2.5,b+2.5,0,th+0.03,2.1,0.05,am,false);}
      const s=x.s||1,hingeAtA=(x.h||'a')==='a',hd=hingeAtA?a+1:b-1,leafW=(b-a-2);
      const lm=ty==='front'?mat.front:ty==='mamad'?mat.mamadD:mat.doorW;const ang=(x.open??90)*Math.PI/180;
      const hp=sg.at(hd,s*(t/2)),hw=W(hp[0],hp[1]);
      const pivot=new THREE.Group();pivot.position.set(hw[0],0,hw[1]);pivot.rotation.y=sg.ang;scene.add(pivot);
      const inner=new THREE.Group();pivot.add(inner);
      // leaf lies along +x from hinge (towards opening) when closed; rotate open towards side s
      const dir=hingeAtA?1:-1;inner.rotation.y=-dir*s*ang;
      const leaf=new THREE.Mesh(new THREE.BoxGeometry(leafW*S,2.1,ty==='mamad'?0.07:0.045),lm);leaf.position.set(dir*leafW*S/2,1.05,0);leaf.castShadow=leaf.receiveShadow=true;inner.add(leaf);
      const latch=hingeAtA?b+8:a-8;fitting(sg,t,s,latch,1.05,'switch');if(ty==='front')fitting(sg,t,s,latch+2,1.5,'intercom');
      const hdl=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.028,0.09),mat.handle);const plate=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.17,0.055),mat.handle);plate.position.set(dir*(leafW*S-0.06),1.02,0);inner.add(plate);hdl.position.set(dir*(leafW*S-0.08),1.02,0);inner.add(hdl);
    }else if(ty==='louv'){
      solid(a,b,0,0.12);solid(a,b,2.6,hh-2.6,false);for(let y=0.2;y<2.6;y+=0.11)slab(sg,a,b,0,0.09,y,0.025,mat.alu,false);slab(sg,a,b,0,th,0.12,2.48,mat.glass,false,true);
    }else if(ty==='win'&&x.pass){
      const sill=x.sill,top=x.top;solid(a,b,0,sill);solid(a,b,top,hh-top,false);
    }else if(ty==='win'){
      const sill=x.sill??0.9,top=x.top??2.3;
      solid(a,b,0,sill);solid(a,b,top,hh-top,false);if(x.frost){slab(sg,a,b,0,0.02,sill,top-sill,M(0xeef2f4,{roughness:.6,transparent:true,opacity:.85}),false)}
      slab(sg,a-3,b+3,0,th+0.07,sill-0.03,0.03,mat.sill,false);
      slab(sg,a,b,0,0.06,sill,0.05,mat.alu,false);slab(sg,a,b,0,0.06,top-0.05,0.05,mat.alu,false);
      slab(sg,a,a+3.5,0,0.06,sill,top-sill,mat.alu,false);slab(sg,b-3.5,b,0,0.06,sill,top-sill,mat.alu,false);
      if((b-a)*S>1)slab(sg,(a+b)/2-1.5,(a+b)/2+1.5,0,0.06,sill,top-sill,mat.alu,false);
      slab(sg,a,b,0,0.01,sill,top-sill,mat.glass,false);
      if(x.curt){const off=ins*(t/2+0.12/S),cw=0.32/S;
        curtain(sg,a-0.15/S,a-0.15/S+cw,off);curtain(sg,b+0.15/S-cw,b+0.15/S,off);
        slab(sg,a-0.22/S,b+0.22/S,ins*(t/2+0.14/S),0.025,2.63,0.025,mat.rail,false)}
    }else if(ty==='slide'&&x.frameless){
      // frameless stacking glass (as installed): thin steel track, panels stacked open at one end
      const TT=x.top||2.4;solid(a,b,TT,hh-TT,false);slab(sg,a,b,0,0.07,TT-0.035,0.035,mat.steel,false);slab(sg,a,b,0,th,0,0.012,mat.steel,false);
      const pw=Math.min((b-a)/3,0.8/S),e0=x.stack==='a'?a:b-pw;for(let k=0;k<3;k++)slab(sg,e0,e0+pw,(-0.06+k*0.035)/S,0.012,0.015,TT-0.05,mat.glass,false,true);
    }else if(ty==='slide'){
      const TT=x.top||2.4,PH=TT-0.08;solid(a,b,TT,hh-TT,false);const mid=(a+b)/2;
      slab(sg,a,b,0,th,0,0.03,mat.alu,false);slab(sg,a,b,0,0.08,TT-0.05,0.05,mat.alu,false);
      // fixed panel (a..mid) and the opened panel slid behind it
      slab(sg,a,mid+2,-0.03/S,0.012,0.03,PH,mat.glass,false,true);slab(sg,a,mid+2,0.03/S,0.012,0.03,PH,mat.glass,false);
      [a,mid,mid+2].forEach(p=>{slab(sg,p,p+2,-0.03/S,0.05,0.03,PH,mat.alu,false);slab(sg,p,p+2,0.03/S,0.05,0.03,PH,mat.alu,false)});
      slab(sg,b-2,b,0,0.06,0.03,PH,mat.alu,false);
    }
  }
  solid(cur,L+t/2*0.97,0,hh);
}

// ---------- furniture & fittings ----------
const face={'+u':[1,0],'-u':[-1,0],'+v':[0,1],'-v':[0,-1]};
function bed(f,u1,v1,u2,v2,head,cover,throwM){
  sbox(f,u1,v1,u2,v2,0.08,0.24,mat.fabric,true);box(f,u1+3,v1+3,u2-3,v2-3,0,0.08,mat.dark);blob(f,u1,v1,u2,v2,0.45,6);
  sbox(f,u1+1.5,v1+1.5,u2-1.5,v2-1.5,0.32,0.2,mat.linen);
  const d=face[head];let r=[u1+0.5,v1+0.5,u2-0.5,v2-0.5];const L=d[0]?u2-u1:v2-v1,cut=L*0.3;
  if(head==='-v')r[1]=v1+cut;if(head==='+v')r[3]=v2-cut;if(head==='-u')r[0]=u1+cut;if(head==='+u')r[2]=u2-cut;
  sbox(f,...r,0.5,0.07,cover);
  let t=r.slice();const tw=L*0.18;if(head==='-v')t[1]=v2-tw-8,t[3]=v2-8;if(head==='+v')t[1]=v1+8,t[3]=v1+tw+8;if(head==='-u')t[0]=u2-tw-8,t[2]=u2-8;if(head==='+u')t[0]=u1+8,t[2]=u1+tw+8;
  sbox(f,t[0]-0.8,t[1]-0.8,t[2]+0.8,t[3]+0.8,0.5,0.085,throwM);
  const pw=d[0]?(v2-v1):(u2-u1),n=pw>80?2:1;
  for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n;
    if(d[1]){const y=head==='-v'?[v1+5,v1+24]:[v2-24,v2-5];sbox(f,u1+5+(u2-u1-10)*a+2,y[0],u1+5+(u2-u1-10)*b-2,y[1],0.52,0.14,mat.white)}
    else{const x=head==='-u'?[u1+5,u1+24]:[u2-24,u2-5];sbox(f,x[0],v1+5+(v2-v1-10)*a+2,x[1],v1+5+(v2-v1-10)*b-2,0.52,0.14,mat.white)}}
  const hb=mat.fabric;if(head==='-v')sbox(f,u1-2,v1-4,u2+2,v1+1,0,1.15,hb);if(head==='+v')sbox(f,u1-2,v2-1,u2+2,v2+4,0,1.15,hb);
  if(head==='-u')sbox(f,u1-4,v1-2,u1+1,v2+2,0,1.15,hb);if(head==='+u')sbox(f,u2-1,v1-2,u2+4,v2+2,0,1.15,hb);
}
function wardrobe(f,u1,v1,u2,v2,fc,m=mat.walnut){
  box(f,u1,v1,u2,v2,0,2.4,m,true);
  const d=face[fc],alongU=!d[0],L=alongU?u2-u1:v2-v1,n=Math.max(2,Math.round(L*S/0.5));
  for(let i=1;i<n;i++){const p=(alongU?u1:v1)+L*i/n;
    if(alongU){const vv=d[1]>0?v2:v1;box(f,p-0.3,vv-0.5,p+0.3,vv+0.5,0.05,2.3,mat.dark,false,false);box(f,p-2.2,vv-1,p-1.7,vv+1,0.95,0.32,mat.handle,false,false)}
    else{const uu=d[0]>0?u2:u1;box(f,uu-0.5,p-0.3,uu+0.5,p+0.3,0.05,2.3,mat.dark,false,false);box(f,uu-1,p-2.2,uu+1,p-1.7,0.95,0.32,mat.handle,false,false)}}
}
function chair(f,u,v,fc,m=mat.fabric,legs=mat.dark,seatH=0.46,s=14.5){sbox(f,u-s,v-s,u+s,v+s,seatH-0.07,0.09,m,false,0.025);blob(f,u-s,v-s,u+s,v+s,0.18,3);
  [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(o=>box(f,u+o[0]*(s-2.5)-0.9,v+o[1]*(s-2.5)-0.9,u+o[0]*(s-2.5)+0.9,v+o[1]*(s-2.5)+0.9,0,seatH-0.06,legs));
  const d=face[fc];if(fc&&seatH<0.6){if(d[0])box(f,u-d[0]*s-1.5,v-s,u-d[0]*s+1,v+s,seatH,0.42,m);else box(f,u-s,v-d[1]*s-1.5,u+s,v-d[1]*s+1,seatH,0.42,m)}
  else if(fc){if(d[0])box(f,u-d[0]*s-1,v-s,u-d[0]*s+1,v+s,seatH,0.25,legs);else box(f,u-s,v-d[1]*s-1,u+s,v-d[1]*s+1,seatH,0.25,legs)}}
function table(f,u1,v1,u2,v2,top,h=0.75,legM=mat.dark){sbox(f,u1,v1,u2,v2,h-0.04,0.04,top,true,0.012);blob(f,u1,v1,u2,v2,0.22,6);
  [[u1+4,v1+4],[u2-4,v1+4],[u2-4,v2-4],[u1+4,v2-4]].forEach(p=>box(f,p[0]-1.4,p[1]-1.4,p[0]+1.4,p[1]+1.4,0,h-0.04,legM))}
function plant(f,u,v,sc=1,big=false){cyl(f,u,v,0.16*sc,0,0.38*sc,big?mat.potD:mat.pot,0.12*sc);
  if(big){cyl(f,u,v,0.02,0.38,0.9,mat.dark);[[0,1.35,.32],[.12,1.05,.26],[-.1,1.6,.24],[.05,1.85,.2]].forEach(([o,y,r],i)=>ball(f,u+o/S,v+(i%2?1:-1)*o/S,y,r,i%2?mat.leaf:mat.leaf2,0.85))}
  else{[[0,0.62,.24],[.08,0.75,.17],[-.08,0.78,.16]].forEach(([o,y,r],i)=>ball(f,u+o/S,v+o/S*(i?1:-1),y*sc,r*sc,i?mat.leaf2:mat.leaf,1.1))}}
function toilet(f,u1,v1,u2,v2,back){const d=face[back];
  let b=[u1,v1,u2,v2];if(d[1]<0)b[3]=v1+15;if(d[1]>0)b[1]=v2-15;if(d[0]<0)b[2]=u1+15;if(d[0]>0)b[0]=u2-15;
  box(f,...b,0.25,0.15,mat.white,true);
  const cx=(u1+u2)/2+(d[0]?-d[0]*7:0),cy=(v1+v2)/2+(d[1]?-d[1]*7:0);cyl(f,cx,cy,0.18,0,0.4,mat.sanitary,0.15);cyl(f,cx,cy,0.19,0.4,0.03,mat.white)}
function tub(f,u1,v1,u2,v2){box(f,u1,v1,u2,v2,0,0.56,mat.sanitary,true);box(f,u1+5,v1+5,u2-5,v2-5,0.561,0.004,M(0xd7e3ea,{roughness:.1}))}
function vanity(f,u1,v1,u2,v2,back,m=mat.cabWood){box(f,u1,v1,u2,v2,0.3,0.55,m,true);box(f,u1,v1,u2,v2,0.85,0.04,mat.stoneTop);
  const c=[(u1+u2)/2,(v1+v2)/2];cyl(f,c[0],c[1],0.17,0.89,0.12,mat.sanitary,0.13);
  const d=face[back];const mp=[c[0]+d[0]*((u2-u1)/2-1),c[1]+d[1]*((v2-v1)/2-1)];
  if(d[0])box(f,mp[0]-0.6,c[1]-(v2-v1)*0.42,mp[0]+0.6,c[1]+(v2-v1)*0.42,1.05,0.8,mat.mirror,false,false);else box(f,c[0]-(u2-u1)*0.42,mp[1]-0.6,c[0]+(u2-u1)*0.42,mp[1]+0.6,1.05,0.8,mat.mirror,false,false);
  const tp=[c[0]+d[0]*((u2-u1)/2-6),c[1]+d[1]*((v2-v1)/2-6)];cyl(f,tp[0],tp[1],0.015,0.89,0.22,mat.steel);const sd=d[0]?[0,1]:[1,0];const q1=[tp[0]+sd[0]*14,tp[1]+sd[1]*14],q2=[tp[0]-sd[0]*14,tp[1]-sd[1]*14];cyl(f,q1[0],q1[1],0.03,0.89,0.15,M(0xd9cfc2,{roughness:.3}));cyl(f,q1[0],q1[1],0.008,1.04,0.04,mat.steel);cyl(f,q2[0],q2[1],0.035,0.89,0.1,M(0x9fae99,{roughness:.2}),0.03)}
function art(f,x1,y1,x2,y2,side,t,a,b,y0,h,kind,pal){const sg=seg(f,x1,y1,x2,y2);const off=side*(t/2+0.02/S);
  slab(sg,a,b,off,0.035,y0,h,mat.dark,false);const m=new THREE.MeshStandardMaterial({map:artTex(pal,kind),roughness:.8});
  slab(sg,a+1.5,b-1.5,side*(t/2+0.038/S),0.004,y0+0.025,h-0.05,m,false)}
function tv(f,x1,y1,x2,y2,side,t,center,w,y0){const sg=seg(f,x1,y1,x2,y2),hw=w/S/2;slab(sg,center-hw,center+hw,side*(t/2+0.025/S),0.03,y0,w*0.5625,mat.blackGloss,false);
  slab(sg,center-hw+0.8,center+hw-0.8,side*(t/2+0.042/S),0.002,y0+0.012,w*0.5625-0.024,mat.screen,false)}
// lights
function downlight(x,y,f){const p=P(f,x,y),w=W(p[0],p[1]);const m=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.01,16),mat.lamp);m.position.set(w[0],H-0.006,w[1]);scene.add(m);ceilings.push(m)}
function flush(x,y,f,r=0.22){const p=P(f,x,y),w=W(p[0],p[1]);const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r*0.92,0.06,32),mat.lamp);m.position.set(w[0],H-0.03,w[1]);scene.add(m);ceilings.push(m)}
function pendant(x,y,f,drop=0.9,kind='globe'){const p=P(f,x,y),w=W(p[0],p[1]);const g=new THREE.Group();g.position.set(w[0],H,w[1]);
  const cord=new THREE.Mesh(new THREE.CylinderGeometry(0.005,0.005,drop,6),mat.dark);cord.position.y=-drop/2;g.add(cord);
  if(kind==='globe'){const s=new THREE.Mesh(new THREE.SphereGeometry(0.13,20,14),mat.globe);s.position.y=-drop-0.1;g.add(s)}
  else{const s=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.24,0.22,24,1,true),M(0x2d2a27,{side:THREE.DoubleSide}));s.position.y=-drop-0.1;g.add(s);const bl=new THREE.Mesh(new THREE.SphereGeometry(0.06,12,8),mat.lamp);bl.position.y=-drop-0.15;g.add(bl)}
  scene.add(g);ceilings.push(g)}
function linear(x1,x2,y,drop=0.8){const a=W(x1,y),b=W(x2,y);const g=new THREE.Group();g.position.set((a[0]+b[0])/2,H,a[1]);
  [-1,1].forEach(s=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(0.004,0.004,drop,6),mat.dark);c.position.set(s*(b[0]-a[0])/2.4,-drop/2,0);g.add(c)});
  const bar=new THREE.Mesh(new THREE.BoxGeometry(Math.abs(b[0]-a[0]),0.05,0.07),mat.dark);bar.position.y=-drop;g.add(bar);
  const glow=new THREE.Mesh(new THREE.BoxGeometry(Math.abs(b[0]-a[0])-0.04,0.01,0.05),mat.lamp);glow.position.y=-drop-0.03;g.add(glow);scene.add(g);ceilings.push(g)}
function tableLamp(f,u,v,y0,col=mat.white){cyl(f,u,v,0.06,y0,0.28,mat.potD,0.07);const p=P(f,u,v),w=W(p[0],p[1]);const sh=add(new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.15,0.18,20,1,true),mat.shade),false);sh.position.set(w[0],y0+0.37,w[1])}

// ---------- showroom-style furniture ----------
const FACE_R={'+v':0,'-v':Math.PI,'+u':Math.PI/2,'-u':-Math.PI/2};
function fit(f,u1,v1,u2,v2,fc){const c=P(f,(u1+u2)/2,(v1+v2)/2),w0=W(c[0],c[1]),g=new THREE.Group();g.position.set(w0[0],0,w0[1]);g.rotation.y=ROT(f)+FACE_R[fc];scene.add(g);
  const along=fc[1]==='v';return{g,w:(along?Math.abs(u2-u1):Math.abs(v2-v1))*S,d:(along?Math.abs(v2-v1):Math.abs(u2-u1))*S}}
function at(f,u,v,fc='+v'){return fit(f,u,v,u,v,fc).g}
function lb(g,x,y,z,w,h,d,m,rad=0,rx=0){const geo=rad?roundedGeo(w,h,d,rad):new THREE.BoxGeometry(w,h,d);const o=new THREE.Mesh(geo,m);o.position.set(x,y+h/2,z);o.rotation.x=rx;o.castShadow=o.receiveShadow=true;g.add(o);return o}
function lcy(g,x,y,z,r,h,m,r2=r,seg=20){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r2,h,seg),m);o.position.set(x,y+h/2,z);o.castShadow=o.receiveShadow=true;g.add(o);return o}
T.veneer=tex((g,n)=>{g.fillStyle='#c9a37a';g.fillRect(0,0,n,n);for(let i=0;i<220;i++){g.strokeStyle=`rgba(${105+rnd()*40},${68+rnd()*28},${34+rnd()*18},${.08+rnd()*.16})`;g.lineWidth=.5+rnd()*1.6;g.beginPath();const y=rnd()*n;g.moveTo(0,y);g.bezierCurveTo(n*.33,y+(rnd()-.5)*10,n*.66,y+(rnd()-.5)*10,n,y+(rnd()-.5)*6);g.stroke()}});
const FM2={oakV:M(0xffffff,{map:T.veneer,roughness:.5}),wh:M(0xf4f2ee,{roughness:.4}),blk:M(0x1e1e1e,{roughness:.45}),
  sofa:M(0xb7b0a6,{bumpMap:T.weave,bumpScale:.003,roughness:.97}),sofaB:M(0xa79f94,{bumpMap:T.weave,bumpScale:.003,roughness:.97}),
  ceram:M(0xe9e4dc,{roughness:.3}),ceramD:M(0x3d4a45,{roughness:.35}),terr:M(0xb46b4a,{roughness:.8}),soil:M(0x3b2e25,{roughness:1}),
  towel:M(0xf3efe8,{bumpMap:T.weave,bumpScale:.004,roughness:1}),towelG:M(0x9fae99,{bumpMap:T.weave,bumpScale:.004,roughness:1}),wicker:M(0xb08a5a,{bumpMap:T.weave,bumpScale:.006,roughness:.9})};
const bookCols=[0xe8e2d4,0x2f4a5a,0xb86a4b,0xd8b46a,0x7f8f74,0x3a3533,0xc9c1b3,0x8b5a43];
function books(g,x,y,z,n,ry=0,lying=false){const grp=new THREE.Group();grp.position.set(x,y,z);grp.rotation.y=ry;g.add(grp);let o=0;
  for(let i=0;i<n;i++){const t=0.025+rnd()*0.02,h=0.2+rnd()*0.07,d=0.14+rnd()*0.04,m=M(bookCols[(rnd()*bookCols.length)|0],{roughness:.8});
    if(lying)lb(grp,0,o,0,h*1.1,t,d*1.2,m);else lb(grp,o,0,0,t,h,d,m);o+=t+0.002}return grp}
function vase(g,x,y,z,h=0.25,m=FM2.ceram){const pts=[];for(let i=0;i<=10;i++){const t=i/10;pts.push(new THREE.Vector2(0.03+0.06*Math.sin(Math.PI*(0.15+t*0.75))*(1-t*0.35),t*h))}
  const o=new THREE.Mesh(new THREE.LatheGeometry(pts,24),m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o}
// realistic plant: leaves on stems
const leafGeo=(()=>{const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(0.06,0.05,0.07,0.18,0,0.26);s.bezierCurveTo(-0.07,0.18,-0.06,0.05,0,0);const g=new THREE.ShapeGeometry(s,6);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i);p.setZ(i,-y*y*0.9-Math.abs(x)*0.25)}g.computeVertexNormals();return g})();
const leafMs=[M(0x3f6b34,{side:THREE.DoubleSide,roughness:.6}),M(0x4f7d3c,{side:THREE.DoubleSide,roughness:.6}),M(0x5c8a45,{side:THREE.DoubleSide,roughness:.55})];
function plantReal(f,u,v,sc=1,kind='tall',potM){const g=at(f,u,v);const pr=0.17*sc,ph=0.36*sc;
  const pot=new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(0,0),new THREE.Vector2(pr*0.78,0),new THREE.Vector2(pr,ph*0.9),new THREE.Vector2(pr*1.03,ph),new THREE.Vector2(pr*0.94,ph),new THREE.Vector2(0,ph*0.92)],28),potM||(rnd()<.5?FM2.ceram:FM2.terr));pot.castShadow=pot.receiveShadow=true;g.add(pot);
  lcy(g,0,ph*0.86,0,pr*0.92,0.02,FM2.soil);blob(f,u-pr/S,v-pr/S,u+pr/S,v+pr/S,0.35,4);
  const stems=kind==='tall'?9:14,top=kind==='tall'?1.25*sc:0.55*sc;
  for(let i=0;i<stems;i++){const a=rnd()*Math.PI*2,lean=0.15+rnd()*0.45,len=top*(0.55+rnd()*0.5);const st=new THREE.Group();st.position.y=ph*0.9;st.rotation.set(Math.cos(a)*lean,0,Math.sin(a)*lean);g.add(st);
    if(kind==='tall'){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.006,0.009,len,5),mat.dark);c.position.y=len/2;st.add(c)}
    const nl=kind==='tall'?4:2;for(let k=0;k<nl;k++){const lf=new THREE.Mesh(leafGeo,leafMs[(rnd()*3)|0]);const y=kind==='tall'?len*(0.45+k*0.17):len*(0.6+k*0.3);lf.position.y=y;const s=(kind==='tall'?1.25:1.0)*sc*(0.7+rnd()*0.5);lf.scale.set(s,s,s);lf.rotation.set(-0.6-rnd()*0.7,rnd()*Math.PI*2,0,'YXZ');lf.castShadow=true;st.add(lf)}}
  return g}
// sofa piece built facing +z; arms: 'L','R','both','none'
function sofaPiece(f,u1,v1,u2,v2,fc,arms='none',cushN=3,mm=FM2.sofa){const {g,w,d}=fit(f,u1,v1,u2,v2,fc);blob(f,u1,v1,u2,v2,0.45,6);
  const aw=0.15,hasL=arms==='L'||arms==='both',hasR=arms==='R'||arms==='both',x0=-w/2+(hasL?aw:0),x1=w/2-(hasR?aw:0),bd=0.2;
  [[-w/2+0.05,-d/2+0.05],[w/2-0.05,-d/2+0.05],[-w/2+0.05,d/2-0.05],[w/2-0.05,d/2-0.05]].forEach(([x,z])=>lcy(g,x,0,z,0.018,0.1,FM2.oakV,0.014));
  lb(g,0,0.1,0,w,0.24,d,mm,0.03);lb(g,0,0.1,-d/2+bd/2,w,0.62,bd,mm,0.04);
  if(hasL)lb(g,-w/2+aw/2,0.1,0,aw,0.52,d,mm,0.06);if(hasR)lb(g,w/2-aw/2,0.1,0,aw,0.52,d,mm,0.06);
  const cw=(x1-x0)/cushN;for(let i=0;i<cushN;i++){const cx=x0+cw*(i+0.5);lb(g,cx,0.33,bd/2,cw-0.012,0.14,d-bd-0.02,mm,0.06);lb(g,cx,0.4,-d/2+bd+0.08,cw-0.02,0.44,0.17,FM2.sofaB,0.075,-0.14)}
  return {g,w,d}}
function cushion(g,x,y,z,s,m,ry=0,tilt=0.35){const o=lb(g,x,y,z,s,s,0.13,m,0.055);o.rotation.set(-tilt,ry,0,'YXZ');return o}
function bedReal(f,u1,v1,u2,v2,head,cover,accent){const fc={'-v':'+v','+v':'-v','-u':'+u','+u':'-u'}[head];const {g,w,d}=fit(f,u1,v1,u2,v2,fc);blob(f,u1,v1,u2,v2,0.5,7);
  const fr=FM2.oakV;lb(g,0,0.06,0,w,0.18,d,fr,0.01);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>lb(g,a*(w/2-0.04),0,b*(d/2-0.04),0.06,0.06,0.06,fr));
  lb(g,0,0,-d/2-0.02,w+0.04,1.05,0.06,fr,0.012);lb(g,0,0.55,-d/2+0.02,w-0.06,0.4,0.03,mat.fabric,0.012);
  lb(g,0,0.24,0.01,w-0.04,0.22,d-0.05,mat.linen,0.05);
  const dl=d*0.72,dz=d/2-dl/2+0.01;lb(g,0,0.43,dz,w+0.02,0.07,dl,cover,0.035);lb(g,-w/2-0.005,0.2,dz,0.025,0.29,dl,cover,0.012);lb(g,w/2+0.005,0.2,dz,0.025,0.29,dl,cover,0.012);lb(g,0,0.2,d/2+0.005,w+0.02,0.29,0.025,cover,0.012);
  lb(g,0,0.505,d/2-0.32,w+0.03,0.04,0.42,accent,0.02);
  const np=w>1.2?2:1,pw=(w-0.12)/np;for(let i=0;i<np;i++){const x=-w/2+0.06+pw*(i+0.5);const p=lb(g,x,0.44,-d/2+0.2,pw-0.05,0.17,0.36,mat.white,0.07);p.rotation.x=-0.5;if(np===2){const p2=lb(g,x,0.46,-d/2+0.33,pw-0.1,0.15,0.3,mat.white,0.065);p2.rotation.x=-0.25}}
  cushion(g,0,0.5,-d/2+0.47,0.42,accent);return g}
function nightstand(f,u1,v1,u2,v2,fc){const {g,w,d}=fit(f,u1,v1,u2,v2,fc);blob(f,u1,v1,u2,v2,0.3,3);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>lcy(g,a*(w/2-0.03),0,b*(d/2-0.03),0.012,0.18,FM2.blk,0.009));
  lb(g,0,0.18,0,w,0.34,d,FM2.oakV,0.008);lb(g,0,0.29,d/2+0.001,w-0.04,0.16,0.004,FM2.wh,0.002);lcy(g,0,0.37,d/2+0.012,0.012,0.02,FM2.blk).rotation.x=Math.PI/2;
  books(g,-w/4,0.52,0,3,0,true);return g}
function deskReal(f,u1,v1,u2,v2,fc,lampSide=1){const {g,w,d}=fit(f,u1,v1,u2,v2,fc);blob(f,u1,v1,u2,v2,0.22,5);
  lb(g,0,0.71,0,w,0.025,d,FM2.wh,0.006);const dx=-w/2+0.19;lb(g,dx,0,0,0.36,0.71,d-0.04,FM2.wh,0.005);for(let i=0;i<4;i++){lb(g,dx,0.04+i*0.17,d/2-0.019,0.34,0.155,0.004,FM2.wh,0.002);lb(g,dx,0.17+i*0.17,d/2-0.01,0.08,0.01,0.012,FM2.blk)}
  [[w/2-0.04,-d/2+0.04],[w/2-0.04,d/2-0.04]].forEach(([x,z])=>lcy(g,x,0,z,0.018,0.71,FM2.oakV,0.015));
  lb(g,0.05,0.735,0.02,0.32,0.012,0.22,M(0x9ea1a5,{metalness:.7,roughness:.3}));books(g,w/2-0.14,0.735,-d/2+0.12,4,Math.PI/2);vase(g,dx+0.08,0.735,-d/2+0.1,0.12,FM2.ceramD);return g}
function officeChair(f,u,v,fc,m=mat.navy){const g=at(f,u,v,fc);blob(f,u-18,v-18,u+18,v+18,0.2,0);
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const leg=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.03,0.04),FM2.blk);leg.position.set(Math.cos(a)*0.15,0.06,Math.sin(a)*0.15);leg.rotation.y=-a;leg.castShadow=true;g.add(leg);lcy(g,Math.cos(a)*0.29,0,Math.sin(a)*0.29,0.025,0.05,FM2.blk)}
  lcy(g,0,0.06,0,0.025,0.36,mat.steel);lb(g,0,0.42,0.02,0.48,0.08,0.46,m,0.035);const b=lb(g,0,0.56,-0.22,0.44,0.5,0.06,m,0.03);b.rotation.x=0.12;lb(g,0,0.48,-0.21,0.05,0.12,0.03,FM2.blk);return g}
function diningChair(f,u,v,fc,seat=mat.fabric){const g=at(f,u,v,fc);blob(f,u-14,v-14,u+14,v+14,0.18,0);const s=0.42;
  [[-1,1],[1,1]].forEach(([a,b])=>lb(g,a*0.18,0,0.18,0.032,0.43,0.032,FM2.oakV,0.004));
  [[-1,-1],[1,-1]].forEach(([a])=>lb(g,a*0.18,0,-0.18,0.032,0.88,0.032,FM2.oakV,0.004));
  lb(g,0,0.2,0,0.33,0.025,0.02,FM2.oakV);lb(g,-0.18,0.2,0,0.02,0.025,0.33,FM2.oakV);lb(g,0.18,0.2,0,0.02,0.025,0.33,FM2.oakV);
  lb(g,0,0.39,0,s,0.04,s,FM2.oakV,0.006);lb(g,0,0.43,0.01,s-0.02,0.05,s-0.03,seat,0.022);lb(g,0,0.62,-0.18,0.38,0.06,0.022,FM2.oakV,0.006);lb(g,0,0.78,-0.18,0.38,0.09,0.022,FM2.oakV,0.008);return g}
function barStool(f,u,v){const g=at(f,u,v);blob(f,u-13,v-13,u+13,v+13,0.18,0);
  [[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([a,b])=>lcy(g,a*0.11,0,b*0.11,0.016,0.64,FM2.oakV,0.018));
  const ring=new THREE.Mesh(new THREE.TorusGeometry(0.155,0.009,8,32),FM2.blk);ring.rotation.x=Math.PI/2;ring.position.y=0.26;g.add(ring);
  lcy(g,0,0.64,0,0.18,0.03,FM2.oakV);lcy(g,0,0.67,0,0.17,0.035,mat.fabric,0.175);return g}
function tableReal(f,u1,v1,u2,v2,fc,topM=FM2.oakV,h=0.75){const {g,w,d}=fit(f,u1,v1,u2,v2,fc);blob(f,u1,v1,u2,v2,0.2,6);
  lb(g,0,h-0.035,0,w,0.035,d,topM,0.008);lb(g,0,h-0.11,0,w-0.16,0.075,d-0.16,topM);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>lb(g,a*(w/2-0.09),0,b*(d/2-0.09),0.05,h-0.035,0.05,topM,0.006));return g}
function coffeeTable(f,u1,v1,u2,v2){const {g,w,d}=tableReal(f,u1,v1,u2,v2,'+v',FM2.oakV,0.42)&&fit(f,u1,v1,u2,v2,'+v');lb(g,0,0.1,0,w-0.12,0.02,d-0.12,FM2.oakV);
  books(g,-w/4,0.42,0,3,0.2,true);vase(g,w/4,0.42,-0.05,0.2,FM2.ceramD);books(g,0,0.12,0,4,0.4,true);return g}
function tvUnit(f,u1,v1,u2,v2,fc){const {g,w,d}=fit(f,u1,v1,u2,v2,fc);blob(f,u1,v1,u2,v2,0.35,5);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>lcy(g,a*(w/2-0.05),0,b*(d/2-0.05),0.015,0.12,FM2.blk));
  lb(g,0,0.12,0,w,0.42,d,FM2.wh,0.006);lb(g,0,0.54,0,w,0.025,d,FM2.oakV,0.004);const n=4;for(let i=0;i<n;i++){const x=-w/2+w/n*(i+0.5);lb(g,x,0.14,d/2+0.001,w/n-0.008,0.38,0.004,FM2.wh,0.002);lb(g,x+(i%2?-1:1)*(w/n/2-0.04),0.3,d/2+0.008,0.01,0.08,0.008,FM2.blk)}
  books(g,-w/2+0.2,0.565,0,5);vase(g,-w/2+0.42,0.565,0,0.28);const bk=lb(g,w/2-0.25,0.565,0,0.3,0.18,0.25,FM2.wicker,0.03);return g}
function towelRail(f,x1,y1,x2,y2,side,t,a,b,col){const sg=seg(f,x1,y1,x2,y2);const off=side*(t/2+0.06/S);slab(sg,a,b,off,0.02,1.1,0.02,mat.steel,false);
  slab(sg,a+2,b-2,side*(t/2+0.065/S),0.035,0.62,0.5,col||FM2.towel,true);slab(sg,a+2,b-2,side*(t/2+0.065/S),0.05,1.08,0.05,col||FM2.towel,false)}
function bathMat(f,u1,v1,u2,v2){box(f,u1,v1,u2,v2,0.004,0.012,FM2.towel,false,false)}

function onWall(f,x1,y1,x2,y2,side,t,d){const sg=seg(f,x1,y1,x2,y2),p=sg.at(d,side*(t/2)),w=W(p[0],p[1]),g=new THREE.Group();g.position.set(w[0],0,w[1]);g.rotation.y=sg.ang+(side>0?0:Math.PI);scene.add(g);return g}
function acUnit(...a){const g=onWall(...a);lb(g,0,2.2,0.11,0.86,0.3,0.21,M(0xf7f7f5,{roughness:.35}),0.035);lb(g,0,2.23,0.215,0.78,0.022,0.006,M(0x3a3d40));lb(g,0.32,2.44,0.221,0.025,0.01,0.004,mat.lamp);lb(g,-0.2,2.47,0.221,0.3,0.004,0.004,M(0xd6d6d4))}
function rollHolder(...a){const g=onWall(...a);lb(g,0,0.68,0.03,0.12,0.012,0.012,mat.steel);const rl=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.055,0.1,20),M(0xfbfbf9,{roughness:.9}));rl.rotation.z=Math.PI/2;rl.position.set(0,0.62,0.07);g.add(rl)}
// ---------- floors ----------
const floorsPlan=[];const pip=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){if(((p[i][1]>y)!==(p[j][1]>y))&&(x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0]))c=!c}return c};const inFloor=(q)=>floorsPlan.some(p=>pip(q[0],q[1],p));
function floorPoly(pts,m,y=0,ceil=true,ch=H){floorsPlan.push(pts);
  const sh=new THREE.Shape(pts.map(p=>{const w=W(p[0],p[1]);return new THREE.Vector2(w[0],-w[1])}));
  const g=new THREE.ShapeGeometry(sh);
  const fm=new THREE.Mesh(g,m);fm.rotation.x=-Math.PI/2;fm.position.y=y;fm.receiveShadow=true;scene.add(fm);floors.push(fm);
  if(ceil){const cm=new THREE.Mesh(g,mat.ceil);cm.rotation.x=-Math.PI/2;cm.position.y=ch;cm.castShadow=true;scene.add(cm);ceilings.push(cm)}
}
const rect=(x1,y1,x2,y2)=>[[x1,y1],[x2,y1],[x2,y2],[x1,y2]];
const ov=(pts,m)=>floorPoly(pts,m,0.003,false);
