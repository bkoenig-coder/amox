// AMOX New Year 2027: approximate Trinkhalle. Metres. Stage at -z, bar at +z, canal windows at +x.
{
const $=i=>document.getElementById(i), T=window.THREE;
const TXT={
 mn:{h:'Шинэ жил 2027, Trinkhalle',how:'Чирж эргэн тойрноо хараарай. Сумтай товч эсвэл хулганы дугуйгаар алхана.',
  deco:'Чимэглэл',ppl:'Зочид',party:'Бүжгийн гэрэл',lang:'English',back:'← AMOX арга хэмжээ',
  note:'Ойролцоо загвар: танхимын зураг, 180 м² талбайд үндэслэсэн, хэмжилт хийгээгүй. Баннераас бусад чимэглэл нь санал.',
  more:'Сонголт',info:'Тайлбар',hide:'Хаах',ns:'Ойролцоо загвар. Чимэглэл нь санал.',hint:'Хуруугаараа чирж эргэн тойрноо хараарай. Товчоор алхана.',hint0:'Хуруугаараа чирж эргүүлээрэй. Доороос газраа сонгоно.',go:['Урагш алхах','Ухрах','Ойртуулах','Холдуулах'],
  err:'Энэ төхөөрөмж 3D дүрсийг харуулж чадсангүй. Өөр хөтчөөр нээж үзнэ үү.',
  place:['Хажуу ханан дээр','Тайзны хажууд','Тайзны ард'],
  s:{all:['Дээрээс','Танхим бүхэлдээ: нэг үзүүрт нь тайз, нөгөөд нь бар, дунд нь бүжгийн талбай. Чирж эргүүлээрэй.'],
   enter:['Орц','Орж ирэхэд ингэж харагдана: гэрлэн зүүлт, цасан ширхэг, цаана нь тайз.'],
   photo:['Зургийн булан','3 × 2 м баннер, доод ирмэг нь шалнаас 50 см өндөрт. Хоёр талд нь бөмбөлөг. Байрлалыг нь сонгож үзээрэй:'],
   stage:['Тайз','DJ, Open Mic, азын сугалаа энд болно. Алтан 2027 бөмбөлөг, гацуур мод, дэлгэц дээр манай дизайн.'],
   bar:['Бар','6 метр урт бар цагаан багануудын ард уртаашаа байрладаг. Цонхны талаас нь захиална. Урд ирмэгээр нь гацуур мөчир, шар гэрэл.'],
   dately:['Dately ширээ','Цонхны дагуух ширээнүүд дээр улаан даавуу, LED лаа. Dately болон сууж ярилцах газар.']}},
 en:{h:'New Year 2027, Trinkhalle',how:'Drag to look around. Walk with the arrow keys or the mouse wheel.',
  deco:'Decorations',ppl:'Guests',party:'Dance lights',lang:'Монгол',back:'← AMOX events',
  note:'Approximate model based on venue photos and the 180 m² floor area, not measured. Everything except the banner is a suggestion.',
  more:'Options',info:'Details',hide:'Close',ns:'Approximate model. Decorations are suggestions.',hint:'Drag to look around. Use the buttons to walk.',hint0:'Drag to turn the hall. Pick a place below.',go:['Walk forward','Walk back','Zoom in','Zoom out'],
  err:'This device could not show the 3D view. Please try another browser.',
  place:['On the side wall','Beside the stage','Behind the stage'],
  s:{all:['From above','The whole hall: stage at one end, bar at the other, dance floor between. Drag to turn it.'],
   enter:['Entrance','What people see when they come in: string lights, snowflakes and the stage beyond.'],
   photo:['Photo wall','The 3 × 2 m banner with its bottom edge 50 cm above the floor and balloons on both sides. Try a position:'],
   stage:['Stage','DJ, open mic and the lottery happen here. Gold 2027 balloons, a tree, and our design on the screen.'],
   bar:['Bar','The 6 metre bar runs lengthwise behind the white posts. Guests order from the window side. Fir garland and warm lights along the front edge.'],
   dately:['Dately tables','Red runners and LED candles on the tables by the windows, for Dately and for sitting down.']}}};
// version 2 (its own page, <html data-v="2">): small banner on the stage, tall banner as photo corner
const V2=document.documentElement.dataset.v==='2',HERE=location.pathname.replace(/\/(index\.html)?$/,'');
if(V2){const m=TXT.mn,e=TXT.en;m.h='Trinkhalle, хувилбар 2';e.h='Trinkhalle, version 2';
 m.note=m.note.replace('Баннераас','Хоёр баннераас');e.note=e.note.replace('the banner is a suggestion','the two banners is a suggestion');
 m.s.photo[1]='1 × 2 м босоо баннер, цонх талын буланд хананд өлгөнө. Хоёр талд нь бөмбөлөг.';e.s.photo[1]='A tall 1 × 2 m banner hanging on the wall in the corner by the windows. Balloons on both sides.';
 m.s.stage[1]='DJ, Open Mic, азын сугалаа энд болно. DJ-ийн ард 2,1 × 1,4 м жижиг баннер, урд нь алтан 2027 бөмбөлөг.';e.s.stage[1]='DJ, open mic and the lottery happen here. A small 2.1 × 1.4 m banner hangs behind the DJ, with gold 2027 balloons in front.'}
let lang='mn',stop='all',place=0,deco=true,ppl=true,party=false;

const fail=()=>{$('load').hidden=false;$('lt').textContent=TXT[lang].err};
let R;try{R=new T.WebGLRenderer({canvas:$('c'),antialias:true})}catch(e){fail();throw e}
const phone=Math.min(innerWidth,innerHeight)<600;
R.setPixelRatio(Math.min(devicePixelRatio||1,phone?1.6:2));
R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const S=new T.Scene();S.background=new T.Color('#2a060c');
const cam=new T.PerspectiveCamera(62,1,.05,120);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let seed=7;const rnd=(a=1,b)=>{seed=(seed*16807)%2147483647;const r=seed/2147483647;return b===undefined?r*a:a+r*(b-a)};
const C=c=>new T.Color(c).convertSRGBToLinear();

// ---------- reflections ----------
{const e=new T.Scene();e.background=C('#1a1c2c');
 const lamp=(c,k,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:C(c).multiplyScalar(k),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 lamp('#ffd9a0',9,0,5,-3,3,1);lamp('#ffd9a0',9,2,5,3,3,1);lamp('#5a7bff',4,-6,1,0,3,5);lamp('#fff0d8',5,6,2,-2,1,4);lamp('#6b4326',1,0,-4,0,12,12);
 const g=new T.PMREMGenerator(R);S.environment=g.fromScene(e,.03).texture;g.dispose()}

// ---------- helpers ----------
const venue=new T.Group(),dec=new T.Group(),folk=new T.Group();S.add(venue,dec,folk);
const M=(color,o={})=>new T.MeshStandardMaterial(Object.assign({color:C(color),roughness:.8,envMapIntensity:.45},o));
const mesh=(g,m,p,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);p.add(o);return o};
const boxG=new T.BoxGeometry(1,1,1);
const box=(p,m,w,h,d,x,y,z,ry=0)=>{const o=mesh(boxG,m,p,x,y,z,0,ry);o.scale.set(w,h,d);return o};
const cyl=(p,m,r,h,x,y,z,r2=r)=>mesh(new T.CylinderGeometry(r2,r,h,18),m,p,x,y,z);
const sph=new T.SphereGeometry(1,20,14);
const ball=(p,m,r,x,y,z,sy=1)=>{const o=mesh(sph,m,p,x,y,z);o.scale.set(r,r*sy,r);return o};
const tex=(w,h,f,rx,ry)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;if(rx){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry)}return t};
const load=u=>{const t=new T.TextureLoader().load(u);t.encoding=T.sRGBEncoding;t.anisotropy=R.capabilities.getMaxAnisotropy();return t};
const glowT=tex(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.18,'#fffc');r.addColorStop(.45,'#fff3');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)});
const glow=(p,c,s,x,y,z,o=.8)=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:C(c),transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));q.scale.set(s,s,1);q.position.set(x,y,z);p.add(q);return q};
const bulbs=(p,pts,c='#ffcf7a',s=.13)=>{const g=new T.BufferGeometry().setFromPoints(pts);const m=new T.PointsMaterial({map:glowT,color:C(c).multiplyScalar(2),size:s,transparent:true,blending:T.AdditiveBlending,depthWrite:false});const o=new T.Points(g,m);p.add(o);return o};
const shT=tex(64,64,g=>{const r=g.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'#000b');r.addColorStop(1,'#0000');g.fillStyle=r;g.fillRect(0,0,64,64)});
const shM=new T.MeshBasicMaterial({map:shT,transparent:true,depthWrite:false,opacity:.75}),plG=new T.PlaneGeometry(1,1);
const shade=(p,x,z,w,d,y=.012,ry=0)=>{const o=mesh(plG,shM,p,x,y,z,-Math.PI/2,0,ry);o.scale.set(w,d,1);return o};
const sag=(a,b,drop,n)=>Array.from({length:n+1},(_,i)=>{const t=i/n;return new T.Vector3().lerpVectors(a,b,t).setY(a.y+(b.y-a.y)*t-drop*4*t*(1-t))});
const V=(x,y,z)=>new T.Vector3(x,y,z);

// ---------- room: 9.4 x 19.2 m ----------
const X0=-4.6,X1=4.8,Z0=-9.6,Z1=9.6,PX=1.35,H=3.25,HA=2.55;
const white=M('#ddd8cc'),wood=M('#a8693a',{roughness:.6}),orange=M('#9c5427',{roughness:.6}),dark=M('#17181c',{roughness:.55}),steel=M('#c9ced6',{metalness:.95,roughness:.25,envMapIntensity:1.2}),black=M('#0b0b0f');
const floorT=tex(1024,1024,(g,w,h)=>{for(let i=0;i<16;i++){const b=58+rnd(26);g.fillStyle=`rgb(${b+52},${b+16},${b-12})`;g.fillRect(i*64,0,64,h);
  for(let k=0;k<70;k++){g.fillStyle=`rgba(${rnd()>.5?'30,16,8':'190,150,110'},${rnd(.16)})`;g.fillRect(i*64+rnd(62),rnd(h),1+rnd(3),40+rnd(320))}
  for(let k=0;k<9;k++){g.fillStyle=`rgba(205,175,140,${rnd(.2)})`;g.beginPath();g.ellipse(i*64+32,rnd(h),10+rnd(20),30+rnd(90),0,0,7);g.fill()}
  g.fillStyle='#160c06';g.fillRect(i*64,0,3,h);g.fillRect(i*64,(i*389)%h,64,4)}},6,2);
mesh(new T.PlaneGeometry(19.2,9.4),new T.MeshStandardMaterial({map:floorT,roughness:.42,envMapIntensity:.5}),venue,.1,0,0,-Math.PI/2,0,Math.PI/2);
// ceilings face down, walls face in: from above you see straight through them
mesh(new T.PlaneGeometry(PX-X0,19.2),white,venue,(PX+X0)/2,H,0,Math.PI/2);
{const w=X1-PX,s=Math.hypot(w,H-.2-HA),o=mesh(new T.PlaneGeometry(s,19.2),M('#8d8a86'),venue,(PX+X1)/2,(H-.2+HA)/2,0);o.rotation.set(Math.PI/2,Math.atan2(H-.2-HA,w),0,'ZXY');o.rotation.set(Math.PI/2,0,0);o.rotateY(Math.atan2(H-.2-HA,w))}
// end walls
mesh(new T.PlaneGeometry(9.4,H),black,venue,.1,H/2,Z0);
mesh(new T.PlaneGeometry(9.4,H),M('#4a4038'),venue,.1,H/2,Z1,0,Math.PI);
// long walls with windows
const nightT=tex(1024,256,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#081130');s.addColorStop(.5,'#1b2348');s.addColorStop(.56,'#0a1024');s.addColorStop(1,'#050817');g.fillStyle=s;g.fillRect(0,0,w,h);
  for(let x=0;x<w;){const bw=40+rnd(80),bh=40+rnd(70);g.fillStyle='#0c1026';g.fillRect(x,140-bh,bw,bh);for(let a=x+5;a<x+bw-6;a+=9)for(let b=146-bh;b<134;b+=11)if(rnd()>.55){g.fillStyle=rnd()>.3?'#ffcf80':'#ffe9c0';g.globalAlpha=.4+rnd(.6);g.fillRect(a,b,4,6);g.globalAlpha=1}x+=bw+4}
  for(let i=0;i<90;i++){g.fillStyle=['#ffc56e','#4b7bff','#ff5b6e'][i%3];g.globalAlpha=.12+rnd(.3);g.fillRect(rnd(w),150+rnd(90),2+rnd(4),10+rnd(40))}g.globalAlpha=1},2,1);
const nightM=new T.MeshBasicMaterial({map:nightT,color:C('#c9cfe6')});
mesh(new T.PlaneGeometry(19.2,2.6),nightM,venue,X1+.12,1.6,0,0,-Math.PI/2);
mesh(new T.PlaneGeometry(19.2,3),nightM,venue,X0-.12,1.7,0,0,Math.PI/2);
mesh(new T.PlaneGeometry(19.2,.95),orange,venue,X1,.475,0,0,-Math.PI/2);
mesh(new T.PlaneGeometry(19.2,.5),white,venue,X0,.25,0,0,Math.PI/2);
for(const y of[.97,1.75,2.5])box(venue,orange,.09,.09,19.2,X1-.02,y,0);
for(let z=Z0+.6;z<Z1;z+=1.2)box(venue,orange,.1,1.6,.1,X1-.02,1.75,z);
for(const y of[.52,2.2,H-.08])box(venue,white,.1,.12,19.2,X0+.03,y,0);
for(let z=Z0+.05;z<=Z1;z+=1.19)box(venue,white,.14,H,.16,X0+.05,H/2,z);
// posts, cross beams, arched braces
const zs=[-6.6,-3.5,-.4,2.7,5.8];
const brace=new T.ExtrudeGeometry((()=>{const s=new T.Shape();s.moveTo(0,0);s.lineTo(1.05,0);s.quadraticCurveTo(.2,-.18,0,-.95);s.lineTo(0,0);return s})(),{depth:.12,bevelEnabled:false});
for(const z of zs){box(venue,white,.24,H,.24,PX,H/2,z);shade(venue,PX,z,.8,.8);
 box(venue,white,PX-X0,.24,.16,(PX+X0)/2,H-.13,z);box(venue,wood,X1-PX,.16,.12,(PX+X1)/2,HA+.32,z).rotation.z=-.145;
 mesh(brace,white,venue,PX-.12,H-.24,z+.06,0,Math.PI);mesh(brace,white,venue,X0+.1,H-.24,z-.06)}
box(venue,dark,.14,.18,19.2,PX+.2,H-.22,0);
// pendant clusters
const lampIn=new T.MeshBasicMaterial({color:C('#ffe2b0').multiplyScalar(1.6)}),shadeG=new T.CylinderGeometry(.07,.17,.2,20,1,true),shadeM=M('#101114',{side:2,roughness:.4});
for(const z of[-5,-1.9,1.2])for(const[x,dz]of[[-2,0],[-1.62,.22],[-1.6,-.24]]){box(venue,dark,.015,.42,.015,x,H-.2,z+dz);mesh(shadeG,shadeM,venue,x,H-.48,z+dz);ball(venue,lampIn,.075,x,H-.54,z+dz);glow(venue,'#ffc98a',.75,x,H-.58,z+dz,.4)}
// stage 5 x 2 m
const SX=-1.7,SY=.3,rug=M('#6d1420',{roughness:1});
box(venue,M('#2a211b'),5,SY,2,SX,SY/2,Z0+1);box(venue,rug,3.2,.012,1.5,SX,SY+.007,Z0+1.05);
const curtM=(()=>{const t=tex(256,16,(g,w)=>{for(let i=0;i<w;i++){const k=.45+.55*Math.abs(Math.sin(i/w*Math.PI*6));g.fillStyle=`rgb(${18*k},${38*k},${150*k})`;g.fillRect(i,0,1,16)}},1,1);return new T.MeshStandardMaterial({map:t,roughness:.9})})();
for(const x of[SX-1.95,SX+1.95])mesh(new T.PlaneGeometry(1.1,2.75),curtM,venue,x,SY+1.38,Z0+.06);
const screen=new T.Group();venue.add(screen);
const scrT=tex(1280,720,g=>{drawScreen(g)});
function drawScreen(g){const r=g.createRadialGradient(640,330,40,640,360,760);r.addColorStop(0,'#d3182b');r.addColorStop(1,'#4a0610');g.fillStyle=r;g.fillRect(0,0,1280,720);
 for(let i=0;i<150;i++){g.fillStyle=i%3?'#fbdc8c':'#fff';g.globalAlpha=.3+rnd(.7);g.beginPath();const e=rnd()>.5?rnd(280):1000+rnd(280);g.arc(e,rnd(720),1.5+rnd(4),0,7);g.fill()}g.globalAlpha=1;
 g.textAlign='center';g.fillStyle='#fff';g.font='700 76px "Cormorant Garamond",Georgia,serif';g.fillText('Шинэ жилийн мэнд!',640,200);g.fillStyle='#fbdc8c';g.font='700 300px Cinzel,"Times New Roman",serif';g.fillText('2027',640,500);g.fillStyle='#fff';g.font='700 48px Montserrat,sans-serif';g.fillText('AMOX',640,620)}
document.fonts&&document.fonts.load('700 76px "Cormorant Garamond"','Шинэ 2027').then(()=>document.fonts.load('700 48px Montserrat')).then(()=>document.fonts.load('700 300px Cinzel','2027')).then(()=>{drawScreen(scrT.image.getContext('2d'));scrT.needsUpdate=true}).catch(()=>{});
box(screen,dark,1.98,1.16,.06,SX,SY+1.95,Z0+.1);
const scrOn=mesh(new T.PlaneGeometry(1.88,1.06),new T.MeshBasicMaterial({map:scrT,toneMapped:false}),dec,SX,SY+1.95,Z0+.14);
for(const s of[-1,1]){box(venue,dark,.42,.7,.4,SX+s*2.2,SY+2.3,Z0+.5);box(venue,dark,.5,.95,.5,SX+s*2.85,.48,Z0+1.95);shade(venue,SX+s*2.85,Z0+1.95,1,1)}
box(venue,dark,5,.07,.07,SX,H-.35,Z0+2.3);
const cans=[-2,-1,0,1,2].map((k,i)=>{mesh(new T.CylinderGeometry(.09,.12,.26,16),dark,venue,SX+k,H-.5,Z0+2.3,-.5);return glow(venue,['#4b7bff','#c04bff','#ffc56e','#c04bff','#4b7bff'][i],.7,SX+k,H-.62,Z0+2.24,.75)});
// bar, from the venue photos: 6 m counter lengthwise behind the posts, guests on the window side,
// shelves parallel behind the staff, short return toward the stage, boiler under the top, beer tank overhead
const CX=.78,CZ0=3.0,CZ1=9.0,CM=(CZ0+CZ1)/2,shelf=M('#4b4a50'),copper=M('#b8673a',{metalness:.9,roughness:.3,envMapIntensity:1.3}),boiler=M('#4d5f60',{metalness:.7,roughness:.45}),glass=['#2f6d3b','#7a3a16','#b98a2e','#8fb7c9','#5b1d2b'].map(c=>M(c,{roughness:.15,envMapIntensity:1.2})),clear=M('#b9d3dc',{roughness:.05,envMapIntensity:1.6,transparent:true,opacity:.38,depthWrite:false});
const block=M('#b8743c',{roughness:.45});
box(venue,block,.8,.07,CZ1-CZ0,CX,1.07,CM);box(venue,dark,.05,.1,CZ1-CZ0,CX+.36,.99,CM);box(venue,black,.05,1,CZ1-CZ0,CX-.3,.5,CM);
for(const z of[CZ0+.05,5,7,CZ1-.05])box(venue,dark,.7,1,.06,CX,.5,z);
for(const z of[4.0,6.0,8.0]){mesh(new T.CapsuleGeometry(.33,1.15,8,24),boiler,venue,CX+.02,.5,z,Math.PI/2);for(const k of[-.45,.45])mesh(new T.TorusGeometry(.335,.015,8,28),dark,venue,CX+.02,.5,z+k)}
box(venue,dark,.04,.04,CZ1-CZ0,CX+.42,.16,CM);shade(venue,CX+.1,CM,1.9,7);for(const z of[3.7,5.6,7.6])glow(venue,'#2fd0c0',.9,CX+.35,.25,z,.22);
// return toward the stage side
box(venue,block,1.9,.07,.7,CX-1.3,1.07,CZ0+.35);box(venue,dark,1.85,1.03,.6,CX-1.3,.515,CZ0+.36);shade(venue,CX-1.3,CZ0+.3,2.6,1.4);
// taps, drip tray, till, jars and glasses on top
box(venue,steel,.3,.03,.75,CX-.12,1.12,5.3);for(const z of[5.08,5.52]){cyl(venue,copper,.05,.44,CX,1.33,z,.06);cyl(venue,copper,.075,.05,CX,1.57,z);cyl(venue,dark,.012,.14,CX-.1,1.55,z);box(venue,steel,.13,.03,.03,CX-.1,1.45,z)}
box(venue,dark,.06,.26,.36,CX-.05,1.28,4.3,.5);box(venue,dark,.26,.05,.3,CX-.12,1.13,4.3);
cyl(venue,clear,.1,.26,CX+.12,1.24,6.5);cyl(venue,M('#e08a2a'),.09,.1,CX+.12,1.3,6.5);box(venue,black,.02,.24,.34,CX+.1,1.24,7.2).rotation.z=-.3;
for(let a=0;a<5;a++)for(let b=0;b<4;b++)cyl(venue,clear,.032,.11,CX-.3+b*.075,1.16,7.6+a*.08,.036);
// back bar on its own wall
const WX=-1.3,WZ0=4.9;mesh(new T.PlaneGeometry(Z1-WZ0,H),white,venue,WX,H/2,(Z1+WZ0)/2,0,Math.PI/2);mesh(new T.PlaneGeometry(WX-X0,H),white,venue,(WX+X0)/2,H/2,WZ0,0,Math.PI);
box(venue,shelf,.5,.86,Z1-WZ0-.6,WX+.27,.43,(Z1+WZ0)/2-.1);box(venue,steel,.55,.04,Z1-WZ0-.6,WX+.29,.88,(Z1+WZ0)/2-.1);
for(const y of[1.25,1.58,1.91,2.24])box(venue,shelf,.3,.03,4.0,WX+.17,y,7.1);for(let i=0;i<5;i++)box(venue,shelf,.3,1.02,.03,WX+.17,1.74,5.1+i);
const btl=new T.CylinderGeometry(.032,.036,.25,10),gls=new T.CylinderGeometry(.036,.03,.13,10);
for(const y of[1.265,1.595,1.925])for(let i=0;i<40;i++){const z=5.18+i*.0985;if(Math.abs((z-5.1)%1)<.05)continue;if(z>7.1)mesh(btl,glass[Math.floor(rnd(5))],venue,WX+.18,y+.125,z);else for(const x of[.12,.24])mesh(gls,clear,venue,WX+x,y+.065,z)}
for(let i=0;i<14;i++)mesh(btl,glass[Math.floor(rnd(5))],venue,WX+.3+rnd(.12),1.03,5.3+i*.24);
box(venue,dark,.2,.24,.95,WX+.16,2.38,8.4);const sign=tex(256,64,g=>{g.fillStyle='#dfeee2';g.fillRect(0,0,256,64);g.fillStyle='#3a7a52';g.font='700 40px Georgia,serif';g.textAlign='center';g.fillText('all i need.',128,45)});mesh(new T.PlaneGeometry(.9,.22),new T.MeshBasicMaterial({map:sign}),venue,WX+.27,2.38,8.4,0,Math.PI/2);
glow(venue,'#ffe0b0',3.4,WX+.5,1.7,6,.16);glow(venue,'#ffe0b0',3.4,WX+.5,1.7,8,.16);
// glass pendants over the counter
for(const z of[4.5,6.4,8.2]){box(venue,dark,.012,.75,.012,CX,H-.37,z);cyl(venue,wood,.05,.08,CX,2.48,z);cyl(venue,lampIn,.13,.2,CX,2.33,z,.05);cyl(venue,lampIn,.07,.08,CX,2.19,z,.13);glow(venue,'#ffc27a',1.1,CX,2.3,z,.5)}
// screen on the cross beam, beer tank in its steel frame, red sofa
box(venue,black,1.46,.84,.06,-.45,2.55,2.86);box(venue,dark,.5,.3,.08,-.45,2.75,2.82);
{const x=-2.55,z=3.5,y=2.0;mesh(new T.CapsuleGeometry(.44,1.15,10,28),M('#141518',{roughness:.3,metalness:.4,envMapIntensity:1}),venue,x,y,z,0,0,Math.PI/2);for(const k of[-.5,.5]){mesh(new T.TorusGeometry(.447,.022,8,36),steel,venue,x+k,y,z,0,Math.PI/2);for(const d of[-.42,.42])box(venue,dark,.06,y,.06,x+k,y/2,z+d);box(venue,dark,.06,.06,.9,x+k,y-.46,z)}shade(venue,x,z,2.2,1.5)}
{const red=M('#b3261c',{roughness:.9});box(venue,red,1.5,.4,.7,-3.6,.3,4.45);box(venue,red,1.5,.5,.18,-3.6,.65,4.76)}
{const rugT=tex(256,384,(g,w,h)=>{g.fillStyle='#2a1a22';g.fillRect(0,0,w,h);g.fillStyle='#8c2a1e';g.fillRect(22,22,w-44,h-44);g.strokeStyle='#c79a62';g.lineWidth=4;g.strokeRect(12,12,w-24,h-24);g.strokeRect(40,40,w-80,h-80);g.fillStyle='#22304e';g.beginPath();g.moveTo(w/2,70);g.lineTo(w-62,h/2);g.lineTo(w/2,h-70);g.lineTo(62,h/2);g.fill();for(let i=0;i<260;i++){g.fillStyle=['#c79a62','#d8c4a0','#3a4a70'][i%3];g.globalAlpha=.6;g.fillRect(rnd(w),rnd(h),4,4)}g.globalAlpha=1});mesh(new T.PlaneGeometry(1.5,2.3),new T.MeshStandardMaterial({map:rugT,roughness:1}),venue,2.35,.008,6.6,-Math.PI/2)}
// glazed door at the end of the window aisle
box(venue,dark,1.3,2.25,.05,2.35,1.12,Z1-.03);mesh(new T.PlaneGeometry(1.1,2.05),new T.MeshBasicMaterial({color:C('#ffe9c4')}),venue,2.35,1.08,Z1-.07,0,Math.PI);box(venue,dark,.05,2.05,.03,2.35,1.08,Z1-.09);
// ramp down from the entrance in the window aisle
{const g=new T.Group();venue.add(g);const len=4.6,h=.95;const r=box(g,M('#3b3c42',{roughness:.6}),1.35,.07,Math.hypot(len,h),X1-.8,h/2,6.1);r.rotation.x=-Math.atan2(h,len);box(g,M('#3b3c42'),1.9,.07,1.25,X1-1.05,h,Z1-.62);
 for(let i=0;i<=5;i++){const z=3.8+i*.92,y=i/5*h;box(g,dark,.04,1,.04,X1-1.48,y+.5,z)}
 for(const k of[.98,.55]){const b=box(g,dark,.04,.04,Math.hypot(len,h),X1-1.48,h/2+k,6.1);b.rotation.x=-Math.atan2(h,len)}
 box(g,M('#2b1a12'),1.1,2,.06,X1-1.05,h+.9,Z1-.05);glow(g,'#6dff9a',.7,X1-1.05,2.95,Z1-.1,.5)}
// furniture
const seat=M('#d8d4cc',{roughness:.5}),top=M('#a87443',{roughness:.5}),grey=M('#83796c'),legG=new T.CylinderGeometry(.018,.018,1,8);
const legs=(p,m,x,z,w,d,h,y=0)=>{for(const a of[-1,1])for(const b of[-1,1]){const l=mesh(legG,m,p,x+a*w/2,y+h/2,z+b*d/2);l.scale.set(1.3,h,1.3)}};
const stool=(x,z)=>{mesh(new T.CylinderGeometry(.17,.17,.045,20),seat,venue,x,.74,z);legs(venue,dark,x,z,.24,.24,.74);shade(venue,x,z,.6,.6)};
const highs=[[.75,-3.0],[.8,-.95]];
for(const[x,z]of highs){box(venue,top,.7,.05,.7,x,1.09,z);legs(venue,dark,x,z,.6,.6,1.07);shade(venue,x,z,1.3,1.3);stool(x-.62,z+.1);stool(x+.6,z-.15);stool(x+.05,z+.62)}
const lows=V2?[-3.75,-1.25,1.25]:[-4.2,-1.7,.8],LZ=V2?-6.25:-6.7,AL=2.3,xV=new T.Group(),xD=new T.Group(),xF=new T.Group(),yV=new T.Group(),yD=new T.Group(),yF=new T.Group();venue.add(xV,yV);dec.add(xD,yD);folk.add(xF,yF); // x*: table beside the stage, y*: table at the side wall, where the photo corner used to be
const aisle=(p,z)=>{box(p,grey,.8,.055,AL,3.35,.75,z);legs(p,dark,3.35,z,.66,AL-.2,.73);shade(p,3.35,z,1.9,3);box(p,top,.3,.05,AL-.1,2.62,.46,z);legs(p,dark,2.62,z,.2,AL-.3,.44);box(p,top,.42,.05,AL+.2,X1-.4,.46,z);box(p,orange,.42,.42,AL+.2,X1-.4,.23,z)};
for(const z of lows)aisle(venue,z);aisle(xV,LZ);
// every long table seats 8, four on each side
// rows of long wooden tables with chairs in the main hall, between the photo corner and the bar
const NZ=1.0,NL=2.5,rows=[-3.55,-1.55,.4],plank=M('#8a7a66',{roughness:.75}),chairW=M('#b98a55',{roughness:.55});
const chair=(v,x,z,d)=>{box(v,chairW,.38,.03,.38,x,.46,z);box(v,chairW,.025,.2,.38,x+d*.2,.78,z);legs(v,dark,x,z,.3,.3,.45);for(const k of[-.15,.15])box(v,dark,.02,.42,.02,x+d*.19,.68,z+k)};
const long=(v,x,Z)=>{for(const k of[-.27,0,.27])box(v,plank,.255,.05,NL,x+k,.75,Z);for(const k of[-1,1]){box(v,plank,.7,.08,.08,x,.68,Z+k*.95);for(const q of[-.28,.28])box(v,plank,.08,.7,.08,x+q,.35,Z+k*.95)}shade(v,x,Z,1.9,3.3);
 for(let i=0;i<4;i++){const z=Z-.93+i*.62;chair(v,x+.6,z,1);if(x>-3)chair(v,x-.6,z,-1)}}
const YZ=-1.95;for(const x of rows)long(venue,x,NZ);long(yV,rows[0],YZ);
box(venue,top,.36,.05,9,X0+.36,.46,-.6);for(let z=-4.8;z<4;z+=1.4)box(venue,dark,.3,.44,.04,X0+.36,.22,z);

// venue's own Christmas things: fir swags and paper stars
const fir=M('#1d3a26',{roughness:1}),needle=new T.ConeGeometry(.018,.17,4);
const swag=(p,a,b,drop,n=70)=>{const pts=sag(a,b,drop,n),o=new T.InstancedMesh(needle,fir,n*7),m=new T.Object3D();let i=0;for(let k=0;k<n;k++)for(let j=0;j<7;j++){m.position.copy(pts[k]).add(V(rnd(-.04,.04),rnd(-.04,.04),rnd(-.04,.04)));m.rotation.set(rnd(6.3),rnd(6.3),rnd(6.3));m.updateMatrix();o.setMatrixAt(i++,m.matrix)}p.add(o);return pts};
const starG=(()=>{const g=new T.BufferGeometry(),v=[],n=8;for(let i=0;i<n;i++){const a=i/n*6.283,b=a+3.1416/n,c=a-3.1416/n,r=i%2?.2:.3;const t=[Math.cos(a)*r,Math.sin(a)*r,0],l=[Math.cos(c)*.1,Math.sin(c)*.1,0],q=[Math.cos(b)*.1,Math.sin(b)*.1,0];for(const f of[.06,-.06]){v.push(...t,...l,0,0,f,...t,0,0,f,...q)}}g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return g})();
const starM=new T.MeshStandardMaterial({color:C('#fff0cf'),emissive:C('#ffc873'),emissiveIntensity:.75,side:2,roughness:1});
const paperStar=(x,y,z,s=1)=>{const o=mesh(starG,starM,venue,x,y,z,0,rnd(3));o.scale.setScalar(s);box(venue,dark,.006,H-y,.006,x,(H+y)/2,z);glow(venue,'#ffc46b',1.1*s,x,y,z,.35)};
for(const z of zs)if(z<WZ0)swag(venue,V(X0+.2,H-.42,z+.12),V(PX-.1,H-.42,z+.12),.12,60);
[[.6,2.45,-2],[-3.7,2.5,-1],[-3.6,2.5,2],[2.9,2.15,-3],[3,2.15,2.1],[2.4,2.3,4.6]].forEach(a=>paperStar(a[0],a[1],a[2],1.05));

// ---------- our decorations ----------
const gold=M('#e2b04a',{metalness:1,roughness:.24,envMapIntensity:1.5}),redB=M('#c3121f',{roughness:.22,metalness:.25,envMapIntensity:1.1}),wineB=M('#7a0d17',{roughness:.22,metalness:.25,envMapIntensity:1.1}),pearl=M('#f3ece2',{roughness:.25,envMapIntensity:.9}),redC=M('#b01220',{roughness:.95}),balls=[gold,redB,pearl,wineB];
const garland=(p,path,n,r=.13)=>{for(let i=0;i<n;i++){const q=path(i/n);ball(p,balls[Math.floor(rnd(4))],r*rnd(.6,1.35),q[0]+rnd(-.12,.12),q[1]+rnd(-.08,.08),q[2]+rnd(-.1,.14),1.12)}};
// fairy lights zigzag under the main ceiling
{const pts=[];for(let i=0;i<3;i++){const z=zs[i],n=zs[i+1];pts.push(...sag(V(X0+.2,H-.3,z),V(PX-.1,H-.3,n),.38,34),...sag(V(PX-.1,H-.3,z),V(X0+.2,H-.3,n),.38,34))}
 for(const z of zs)if(z<WZ0)pts.push(...sag(V(X0+.2,H-.42,z+.16),V(PX-.1,H-.42,z+.16),.12,40));
 for(let z=-9;z<3;z+=3)pts.push(...sag(V(X1-.12,2.42,z),V(X1-.12,2.42,z+3),.22,26));
 bulbs(dec,pts,'#ffc56a',.12)}
// hanging snowflakes and baubles
const flake=(()=>{const g=tex(256,256,(g)=>{g.translate(128,128);g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=9;for(let i=0;i<6;i++){g.rotate(Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-116);for(const[y,l]of[[-48,26],[-80,30]]){g.moveTo(-l,y-l*.8);g.lineTo(0,y);g.lineTo(l,y-l*.8)}g.stroke()}});return new T.MeshStandardMaterial({map:g,alphaTest:.35,side:2,color:C('#ffffff'),emissive:C('#8fa6ff'),emissiveIntensity:.18,roughness:.5})})();
const spin=[];
for(let i=0;i<30;i++){const x=rnd(X0+.5,PX-.2),z=rnd(-7.2,2.4),l=rnd(.35,.75),s=rnd(.22,.4);if(zs.some(q=>Math.abs(q-z)<.3)||V2&&x>-3.1&&x<.3&&z<-2.6)continue;box(dec,seat,.004,l,.004,x,H-l/2,z);if(i%3){const o=mesh(plG,flake,dec,x,H-l-s/2,z,0,rnd(3));o.scale.set(s,s,1);spin.push(o)}else ball(dec,i%2?gold:redB,rnd(.06,.1),x,H-l-.08,z)}
// tree
const tree=(p,x,z,h,y=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);const n=5;cyl(g,shelf,.05,.3,0,.15,0);for(let i=0;i<n;i++){const t=i/n;mesh(new T.ConeGeometry(h*.27*(1-t*.78),h*.36,14),fir,g,0,.25+h*(.14+t*.72),0)}
 const pts=[];for(let i=0;i<190;i++){const t=Math.sqrt(rnd()),r=h*.325*t+.04,a=rnd(6.283);pts.push(V(Math.cos(a)*r,.2+h*(1-t*.94),Math.sin(a)*r))}bulbs(g,pts,'#ffc56a',.11);
 for(let i=0;i<34;i++){const t=Math.sqrt(rnd(.1,1)),r=h*.31*t+.02,a=rnd(6.283);ball(g,balls[i%3],.05,Math.cos(a)*r,.2+h*(1-t*.94),Math.sin(a)*r)}
 const s=mesh(starG,new T.MeshStandardMaterial({color:C('#ffdf8a'),emissive:C('#ffb52e'),emissiveIntensity:.8,side:2}),g,0,h+.3,0);s.scale.setScalar(.7);glow(g,'#ffc56a',1,0,h+.3,.05,.5);shade(g,0,0,h*.9,h*.9);return g};
const gift=(p,m,r,s,x,z,ry=0,y=0)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);box(g,m,s,s*.8,s,0,s*.4,0);box(g,r,s*1.02,s*.82,s*.16,0,s*.41,0);box(g,r,s*.16,s*.82,s*1.02,0,s*.41,0);for(const k of[-1,1]){const o=mesh(new T.TorusGeometry(s*.14,s*.035,8,16),r,g,k*s*.13,s*.9,0,0,0,k*.5)}shade(g,0,0,s*1.7,s*1.7)};
tree(dec,-3.95,Z0+1.05,2.05,SY);tree(dec,-3.95,3.25,2.1);gift(dec,redB,gold,.32,-3.35,2.95,.4);
// 2027 foil numbers in front of the stage
{const g=new T.Group();g.position.set(SX,.42,Z0+2.28);dec.add(g);const P=a=>new T.CatmullRomCurve3(a.map(q=>V(q[0],q[1],0)),false,'catmullrom',.35);
 const d2=[[-.2,.6],[-.17,.76],[0,.86],[.17,.77],[.18,.6],[.05,.38],[-.2,.1],[-.2,.04],[-.1,.03],[.23,.03]],d7=[[-.21,.84],[.05,.84],[.2,.84],[.2,.78],[.1,.5],[-.04,.03]];
 [d2,0,d2,d7].forEach((d,i)=>{const c=d?P(d):new T.CatmullRomCurve3(Array.from({length:14},(_,k)=>V(Math.cos(k/14*6.283)*.2,.44+Math.sin(k/14*6.283)*.41,0)),true);const x=(i-1.5)*.68;mesh(new T.TubeGeometry(c,60,.078,14,!d),gold,g,x,-.32,0);if(d)for(const q of[d[0],d[d.length-1]])ball(g,gold,.078,x+q[0],q[1]-.32,0)})}
garland(dec,t=>[SX-2.45-.12*Math.sin(t*9),.15+t*2.5,Z0+2.1],34);garland(dec,t=>[SX+2.45+.12*Math.sin(t*9),.15+t*2.5,Z0+2.1],34);
// DJ desk
{const g=new T.Group();g.position.set(SX,SY,Z0+1.15);S.add(g);box(g,dark,1.7,.9,.6,0,.45,0);box(g,steel,1.72,.03,.62,0,.91,0);for(const k of[-.5,.5]){mesh(new T.CylinderGeometry(.16,.16,.03,28),black,g,k,.95,0);glow(g,'#4b7bff',.22,k,.98,.1,.6)}box(g,dark,.4,.05,.4,0,.95,0);
 const f=new T.Group();g.add(f);dec.userData.desk=f;box(f,redC,1.74,.9,.02,0,.45,.315);const l=load('/trinkhalle-3d-3wg2gvxw/logo.webp');mesh(new T.PlaneGeometry(1.1,1.1),new T.MeshBasicMaterial({map:l,transparent:true,color:C('#e8e8f2')}),f,.0,.47,.33)}
// mic
{cyl(venue,dark,.012,1.45,SX+1.5,SY+.72,Z0+1.6);cyl(venue,dark,.14,.02,SX+1.5,SY+.01,Z0+1.6);ball(venue,steel,.035,SX+1.5,SY+1.48,Z0+1.63)}
// lottery table
{const x=.75,z=-7.1;box(dec,redC,1,.78,.6,x+.0,.39,z);box(dec,gold,1.02,.03,.62,x,.79,z);const b=box(dec,new T.MeshPhysicalMaterial({color:C('#dfe8ff'),transparent:true,opacity:.28,roughness:.05}),.34,.34,.34,x-.22,.98,z);for(let i=0;i<16;i++)box(dec,i%2?pearl:gold,.09,.01,.05,x-.22+rnd(-.12,.12),.84+rnd(.14),z+rnd(-.12,.12),rnd(3)).rotation.x=rnd(1);gift(dec,redB,gold,.24,x+.22,z,.3,.8);shade(dec,x,z,1.7,1.2)}
// tables: runners, LED candles, small baubles
const candle=(x,y,z,p=dec)=>{cyl(p,pearl,.03,.1,x,y+.05,z);ball(p,lampIn,.014,x,y+.12,z,1.6);glow(p,'#ffb65a',.3,x,y+.13,z,.75)};
const dress=(p,x,z,L)=>{box(p,redC,.34,.008,L+.04,x,.782,z);for(const s of[-1,1])box(p,redC,.34,.2,.008,x,.68,z+s*(L/2+.02));candle(x,.785,z-L*.27,p);candle(x,.785,z+L*.27,p);ball(p,gold,.05,x+.07,.835,z+.05);ball(p,redB,.04,x-.05,.825,z-.06);ball(p,pearl,.035,x+.01,.82,z+.17)};
for(const z of lows)dress(dec,3.35,z,AL);dress(xD,3.35,LZ,AL);for(const x of rows)dress(dec,x,NZ,NL);dress(yD,rows[0],YZ,NL);
for(const[x,z]of highs){mesh(new T.CylinderGeometry(.2,.2,.008,28),redC,dec,x,1.12,z);candle(x,1.12,z);ball(dec,gold,.035,x+.1,1.16,z+.04)}
// bar front
{const a=[],X=CX+.46;for(let i=0;i<4;i++)a.push(...swag(dec,V(X,1.0,CZ0+i*1.5),V(X,1.0,CZ0+1.5+i*1.5),.24,46));bulbs(dec,a.filter((_,i)=>i%2===0).map(v=>v.clone().add(V(.07,0,0))),'#ffc56a',.12);for(let i=0;i<5;i++)ball(dec,i%2?gold:redB,.075,X+.06,.95,CZ0+i*1.5)}
// photo wall (faces +z in its own space)
const wall=new T.Group();dec.add(wall);
const printed=(p,url,w,h,y,z)=>{mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:load(url),color:C('#a6a0a0'),roughness:.9,envMapIntensity:.35}),p,0,y,z);mesh(new T.PlaneGeometry(w,h),M('#dcdcdc'),p,0,y,z-.01,0,Math.PI)};
if(V2){printed(wall,HERE+'/banner-tall.jpg',1,2,1.32,0);cyl(wall,gold,.016,1.1,0,2.33,0).rotation.z=Math.PI/2;cyl(wall,gold,.012,1.04,0,.32,0).rotation.z=Math.PI/2;ball(wall,gold,.022,0,2.52,0);for(const s of[-1,1]){ball(wall,gold,.026,s*.55,2.33,0);const c=cyl(wall,pearl,.005,.56,s*.26,2.425,0);c.rotation.z=s*1.224;garland(wall,t=>[s*(.66+.07*Math.sin(t*7+s)),.12+t*(s<0?2.1:1.7),.03],s<0?30:25,.1)}
 box(wall,redC,1.3,.012,1.5,0,.008,.8);gift(wall,redB,gold,.26,-.62,.4,.3);gift(wall,pearl,gold,.2,.6,.38,-.4);shade(wall,0,.1,1.9,.9);
 const sb=new T.Group();sb.position.set(SX,SY,Z0+.2);dec.add(sb);printed(sb,'/trinkhalle-3d-3wg2gvxw/banner.jpg',2.1,1.4,2.12,0);box(sb,steel,2.2,.035,.035,0,2.84,-.03)}
else{box(wall,steel,3.12,.04,.04,0,2.53,-.03);for(const s of[-1,1]){box(wall,steel,.04,2.55,.04,s*1.54,1.27,-.03);box(wall,steel,.05,.03,.6,s*1.54,.015,0)}
 mesh(new T.PlaneGeometry(3,2),new T.MeshStandardMaterial({map:load('/trinkhalle-3d-3wg2gvxw/banner.jpg'),color:C('#a6a0a0'),roughness:.9,envMapIntensity:.35}),wall,0,1.5,0).userData.b=1;
 mesh(new T.PlaneGeometry(3,2),M('#dcdcdc'),wall,0,1.5,-.01,0,Math.PI);
 for(const s of[-1,1])garland(wall,t=>[s*(1.66+.1*Math.sin(t*7+s)),.12+t*(s>0?2.5:2.0),.05],s>0?36:28,.125);
 box(wall,redC,3,.012,1.9,0,.008,1);gift(wall,redB,gold,.36,-1.2,.4,.3);gift(wall,pearl,gold,.27,-.85,.55,-.4);gift(wall,gold,redB,.3,1.2,.42,.5);shade(wall,0,.1,4,1)}
const spots=V2?[[3.98,0,Z0+.05,0]]:[[X0+.32,0,-5.45,Math.PI/2],[3.07,0,Z0+.35,0],[SX,SY-.02,Z0+.35,0]];

// ---------- guests ----------
const skin=['#e0ac86','#d49a72','#c98d66','#e8b896'].map(c=>M(c,{roughness:.7})),hair=['#15100e','#221712','#0c0b0d'].map(c=>M(c,{roughness:.5})),cloth=['#14161f','#1b2450','#7a1530','#0e5a4a','#e9e4da','#c79a3c','#3c2258','#26262b','#20409a'].map(c=>M(c,{roughness:.75}));
const bodyG=new T.CapsuleGeometry(.17,.34,6,14),armG=new T.CapsuleGeometry(.045,.46,4,8),legPG=new T.CapsuleGeometry(.068,.66,4,8),dressG=new T.CylinderGeometry(.15,.3,.7,18),dancers=[];
const person=(x,z,ry,o={})=>{const g=new T.Group();g.position.set(x,o.y||0,z);g.rotation.y=ry;folk.add(g);const dress=o.dress??rnd()>.5,k=dress?.94:1,c=cloth[Math.floor(rnd(cloth.length))],s=skin[Math.floor(rnd(4))],hr=hair[Math.floor(rnd(3))],sit=o.sit?-.42:0,b=new T.Group();g.add(b);b.scale.setScalar(k*rnd(.96,1.04));b.position.y=sit;
 const t=mesh(bodyG,c,b,0,1.16,0);t.scale.set(1.12,1,.72);
 if(dress&&!o.sit){mesh(dressG,c,b,0,.74,0).scale.z=.8;for(const q of[-1,1])cyl(b,s,.045,.45,q*.08,.24,0)}
 else for(const q of[-1,1]){const l=mesh(legPG,dress?s:cloth[0],b,q*.09,o.sit?.86:.42,o.sit?.24:0);if(o.sit){l.rotation.x=Math.PI/2;l.scale.y=.62;mesh(legPG,dress?s:cloth[0],b,q*.09,.66,.46).scale.y=.55}}
 cyl(b,s,.045,.12,0,1.5,0);ball(b,s,.105,0,1.63,0,1.18);ball(b,hr,.115,0,1.665,-.022,1.08);if(dress){const h=mesh(bodyG,hr,b,0,1.5,-.075);h.scale.set(.58,.55,.35)}
 const arms=[-1,1].map(q=>{const p=new T.Group();p.position.set(q*.22,1.38,0);b.add(p);mesh(armG,dress?s:c,p,0,-.25,0);ball(p,s,.05,0,-.52,0);p.rotation.z=q*.12;if(o.up)p.rotation.z=q*rnd(2.1,2.8);else if(o.hold&&q>0){p.rotation.x=-1.15;const gl=mesh(new T.CylinderGeometry(.032,.018,.16,12),glass[2],p,0,-.56,.05,1.15)}else if(o.sit||o.dj)p.rotation.x=-.95;return p});
 shade(g,0,0,.75,.75);if(o.dance)dancers.push([b,arms,rnd(6.28),rnd(.85,1.2),b.position.y]);return g};
person(SX,Z0+.62,0,{y:SY,dress:false,dj:1,dance:.3});
for(let i=0;i<14;i++){const a=i*2.4,r=.7*Math.sqrt(i+.6);const px=.02+Math.cos(a)*r*.48,pz=-5.5+Math.sin(a)*r*.72;person(px,pz,rnd(6.28),{dance:1,up:i%3===0})}
{const[x,z]=highs[0];person(x-.62,z-.45,.9,{hold:1});person(x+.5,z+.6,-2.4,{hold:1})}
for(const z of[...lows,LZ]){const n=folk.children.length;for(let i=0;i<4;i++){const d=-.84+i*.56;person(2.62,z+d,Math.PI/2,{sit:1});person(X1-.42,z+d,-Math.PI/2,{sit:1})}if(z<-6)for(const p of folk.children.slice(n))xF.add(p)}
const diners=(x,Z)=>{for(let i=0;i<4;i++){const z=Z-.93+i*.62;person(x+.6,z,-Math.PI/2,{sit:1});person(x>-3?x-.6:X0+.4,z,Math.PI/2,{sit:1})}};
for(const x of rows)diners(x,NZ);{const n=folk.children.length;diners(rows[0],YZ);for(const p of folk.children.slice(n))yF.add(p)}
person(-.1,5.75,Math.PI/2,{dress:false,dj:1});person(-.1,7.0,Math.PI/2,{dj:1});for(const z of[3.7,4.3,6.3])person(CX+.95+rnd(.15),z,-Math.PI/2+rnd(-.35,.35),{hold:1});
const posers=new T.Group();{const n=folk.children.length;(V2?[[-.68,.75],[.66,.8]]:[[-1.12,.95],[-.68,.85],[1.0,.9]]).forEach(([x,z],i)=>person(x,z,i===2?-.25:.2,{dress:i!==1,hold:i===2}));for(const p of folk.children.slice(n))posers.add(p);wall.add(posers)}

// ---------- join still objects that share a material, so phones draw far fewer pieces ----------
const join=(root,skip=()=>false)=>{root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),by=new Map();
 const see=o=>{if(o!==root&&skip(o))return;if(o.isMesh&&!o.isInstancedMesh){const a=by.get(o.material)||[];a.push(o);by.set(o.material,a)}o.children.forEach(see)};see(root);
 for(const[m,a]of by){if(a.length<2)continue;const gs=a.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));return g}),out=new T.BufferGeometry();
  for(const[k,n]of[['position',3],['normal',3],['uv',2]]){const arr=new Float32Array(gs.reduce((t,g)=>t+g.attributes.position.count*n,0));let i=0;for(const g of gs){if(g.attributes[k])arr.set(g.attributes[k].array,i);i+=g.attributes.position.count*n}out.setAttribute(k,new T.BufferAttribute(arr,n))}
  a.forEach(o=>o.removeFromParent());root.add(new T.Mesh(out,m))}};
const live=new Set([xD,yD,scrOn,wall,dec.userData.desk,...spin]);join(venue,o=>o===screen||o===xV||o===yV);for(const g of[xV,xD,xF,yV,yD,yF])join(g);join(dec,o=>live.has(o));join(wall,o=>o===posers);join(posers);
{const mov=new Set([xF,yF,...dancers.map(d=>d[0].parent)]),limbs=new Set(dancers.flatMap(d=>d[1]));for(const[b,a]of dancers){join(b,o=>limbs.has(o));a.forEach(q=>join(q))}join(folk,o=>mov.has(o))}

// ---------- light ----------
const hemi=new T.HemisphereLight(C('#ffe7c8'),C('#50341f'),.55);S.add(hemi);
const pt=(c,i,d,x,y,z)=>{const l=new T.PointLight(C(c),i,d,1.6);l.position.set(x,y,z);S.add(l);return l};
const warm=[pt('#ffc98f',1.5,9,-1.7,2.5,-3.4),pt('#ffc98f',1.5,9,-1.7,2.5,2.4),pt('#ffb878',1.4,7,.3,2.6,6.2),pt('#ffb678',1.1,8,3,2.2,-2)];
const st=[pt('#4267ff',1.7,8,SX-1.6,2.6,Z0+2.4),pt('#b14bff',1.3,8,SX+1.6,2.6,Z0+2.6)];
const key=new T.SpotLight(C('#fff1dc'),2.2,9,.62,.7,1.2);S.add(key,key.target);

// ---------- views ----------
const view={x:0,y:1.6,z:0,yaw:0,pitch:0},orb={a:innerWidth/innerHeight<.8?2.75:2.15,e:1.05,r:18.5};let fly=null;
const aim=(p,t)=>{const d=V(t[0]-p[0],t[1]-p[1],t[2]-p[2]);return{x:p[0],y:p[1],z:p[2],yaw:Math.atan2(-d.x,-d.z),pitch:Math.atan2(d.y,Math.hypot(d.x,d.z))}};
const tall=()=>innerWidth/innerHeight<.8;
const shot=()=>{const s=spots[place],n=[Math.sin(s[3]),Math.cos(s[3])],d=place===2?6.2:tall()?5.5:place?4.3:3.5;
 return{enter:()=>aim([.75,2.4,2.75],[-1.7,.95,-6]),stage:()=>aim([-1.2,2.4,tall()?-2.3:-3.1],[SX,1.05,-9]),bar:()=>tall()?aim([3.0,2.3,8.6],[.2,1.05,4.4]):aim([3.35,2.4,7.9],[-.2,1.05,4.9]),dately:()=>aim([1.75,1.6,2.9],[3.6,1.0,-3.2]),photo:()=>V2?aim([3.6,1.8,tall()?-5.9:-6.3],[s[0]-.05,1.2,s[2]]):aim([Math.min(4.3,s[0]+n[0]*d+(place===1?-.5:0)),place===2?2.4:place===1&&tall()?2.15:1.62,s[2]+n[1]*d],[s[0],1.42,s[2]])}[stop]()};
const setWall=()=>{const s=spots[place];wall.position.set(s[0],s[1],s[2]);wall.rotation.y=s[3];const n=V(Math.sin(s[3]),0,Math.cos(s[3]));key.position.copy(wall.position).addScaledVector(n,3).setY(3.05);key.target.position.copy(wall.position).setY(1.35);
 scrOn.visible=!V2&&place!==2;xV.visible=xD.visible=xF.visible=place!==1;posers.visible=place!==2};
const go=(first)=>{const to=stop==='all'?null:shot();if(first||still){if(to)Object.assign(view,to);fly=null}else if(to){let from={...view};if(fly&&fly.orb||wasAll){from=aim([cam.position.x,cam.position.y,cam.position.z],[0,0,-1])}let dy=(to.yaw-from.yaw)%(2*Math.PI);if(dy>Math.PI)dy-=2*Math.PI;if(dy<-Math.PI)dy+=2*Math.PI;fly={from,to:{...to,yaw:from.yaw+dy},t:0}}wasAll=stop==='all'};
let wasAll=false;
// phone extras: options menu, details, walk buttons, first hint
const labels=t=>{const o=$('side').classList.contains('open'),d=document.querySelector('footer').classList.contains('open'),a=stop==='all';
 $('more').textContent=o?t.hide:t.more;$('more').setAttribute('aria-expanded',o);$('info').textContent=d?t.hide:t.info;$('info').setAttribute('aria-expanded',d);
 $('wf').textContent=a?'+':'↑';$('wb').textContent=a?'−':'↓';$('wf').setAttribute('aria-label',t.go[a?2:0]);$('wb').setAttribute('aria-label',t.go[a?3:1]);$('hint').textContent=a?t.hint0:t.hint};
$('more').onclick=()=>{$('side').classList.toggle('open');labels(TXT[lang])};
$('info').onclick=()=>{document.querySelector('footer').classList.toggle('open');labels(TXT[lang]);size()};
const ui=()=>{const t=TXT[lang];document.documentElement.lang=lang;$('h').textContent=t.h;$('how').textContent=t.how;$('note').innerHTML=`<span class="f">${t.note}</span><span class="s">${t.ns}</span>`;labels(t);$('back').textContent=t.back;for(const k of['lang','deco','ppl','party'])$(k).textContent=t[k];
 $('deco').setAttribute('aria-pressed',deco);$('ppl').setAttribute('aria-pressed',ppl);$('party').setAttribute('aria-pressed',party);
 $('cap').innerHTML=`<b>${t.s[stop][0]}</b><span>${t.s[stop][1]}</span>`;
 $('stops').innerHTML=Object.keys(t.s).map(k=>`<button id="s-${k}" data-s="${k}" aria-pressed="${k===stop}">${t.s[k][0]}</button>`).join('');
 $('place').hidden=V2||stop!=='photo';$('place').innerHTML=t.place.map((n,i)=>`<button id="p-${i}" data-p="${i}" aria-pressed="${i===place}">${n}</button>`).join('');
 dec.visible=deco;dec.userData.desk.visible=deco;folk.visible=ppl;posers.visible=ppl&&place!==2;for(const d of dancers)d[0].parent.visible=!(!V2&&stop==='photo'&&place===0);S.background.set(stop==='all'?'#2a060c':'#0b0506')};
const pick=(k,now)=>{stop=k;if(k==='photo'&&!deco)deco=true;ui();size();go(now);$('s-'+k).scrollIntoView({block:'nearest',inline:'center'})};
$('stops').onclick=e=>{const k=e.target.dataset.s;if(k){pick(k);try{history.replaceState(null,'','#'+k)}catch(_){}}};
$('place').onclick=e=>{const k=e.target.dataset.p;if(k){place=+k;setWall();ui();size();go()}};
$('lang').onclick=()=>{lang=lang==='mn'?'en':'mn';ui();size()};$('deco').onclick=()=>{deco=!deco;ui()};$('ppl').onclick=()=>{ppl=!ppl;ui()};$('party').onclick=()=>{party=!party;ui()};
addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(TXT.mn.s[k])pick(k)});
// look and walk
const cv=$('c'),ptr=new Map();let pinch=0;const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const walk=(f,s)=>{if(stop==='all'){orb.r=clamp(orb.r-f*3,8,34);return}fly=null;view.x=clamp(view.x-Math.sin(view.yaw)*f+Math.cos(view.yaw)*s,X0+.6,X1-.5);view.z=clamp(view.z-Math.cos(view.yaw)*f-Math.sin(view.yaw)*s,Z0+2.6,6.3)};
cv.onpointerdown=e=>{$('hint').hidden=true;if($('side').classList.contains('open'))$('more').click();cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);pinch=0};
cv.onpointermove=e=>{const p=ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)walk((d-pinch)*.012,0);pinch=d;return}
 if(stop==='all'){orb.a-=dx*.006;orb.e=clamp(orb.e+dy*.005,.25,1.5)}else{fly=null;view.yaw+=dx*.0038;view.pitch=clamp(view.pitch+dy*.0032,-1.1,1.1)}};
cv.onpointerup=cv.onpointercancel=e=>{ptr.delete(e.pointerId);pinch=0};
cv.addEventListener('wheel',e=>{e.preventDefault();walk(-Math.sign(e.deltaY)*.35,0)},{passive:false});
const keys={},map={ArrowUp:'f',KeyW:'f',ArrowDown:'b',KeyS:'b',ArrowLeft:'l',ArrowRight:'r',KeyA:'a',KeyD:'d'};
addEventListener('keydown',e=>{if(map[e.code]){keys[map[e.code]]=1;e.preventDefault()}});
addEventListener('keyup',e=>{delete keys[map[e.code]]});addEventListener('blur',()=>{for(const k in keys)delete keys[k]});
for(const[id,k]of[['wf','f'],['wb','b']]){const b=$(id);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[k]=1;$('hint').hidden=true};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{delete keys[k]};b.oncontextmenu=e=>e.preventDefault();b.onclick=e=>{if(!e.detail)walk(k==='f'?.5:-.5,0)}}
addEventListener('pointerdown',()=>{$('hint').hidden=true},true);
const size=()=>{const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<.8?74:60;const f=document.querySelector('footer').offsetHeight;cam.setViewOffset(w,h,0,(stop==='all'?.42:.16)*f,w,h);cam.updateProjectionMatrix();$('walk').style.bottom=f-14+'px'};addEventListener('resize',size);

let last=0,mix=0,slow=0,seen=0,ratio=R.getPixelRatio();
// drop the resolution a little when a phone cannot keep up
const pace=ms=>{if(++seen<30||ms>250)return;slow=slow*.95+ms*.05;if(slow>38&&ratio>1){ratio=Math.max(1,ratio-.25);R.setPixelRatio(ratio);size();seen=0;slow=0}};
const frame=(ms)=>{const t=ms/1000,raw=Math.min(.25,t-last||.016),dt=Math.min(.05,raw);pace((t-last)*1000);last=t;
 const sp=2.4*dt;if(keys.f)walk(sp,0);if(keys.b)walk(-sp,0);if(keys.a)walk(0,-sp);if(keys.d)walk(0,sp);if(keys.l||keys.r){const k=(keys.l?1:-1)*1.5*dt;if(stop==='all')orb.a+=k;else{fly=null;view.yaw+=k}}
 if(fly){fly.t=Math.min(1,fly.t+raw/1.5);const e=fly.t*fly.t*(3-2*fly.t);for(const k in fly.to)view[k]=fly.from[k]+(fly.to[k]-fly.from[k])*e;if(fly.t>=1)fly=null}
 if(stop==='all'){const r=orb.r*(tall()?1.35:1);cam.position.set(Math.sin(orb.a)*Math.cos(orb.e)*r,Math.sin(orb.e)*r,Math.cos(orb.a)*Math.cos(orb.e)*r);cam.lookAt(0,tall()?-1:-.8,0)}
 else{cam.position.set(view.x,view.y,view.z);cam.rotation.set(view.pitch,view.yaw,0,'YXZ')}
 mix+=((party?1:0)-mix)*Math.min(1,dt*3);const beat=still?.7:.5+.5*Math.sin(t*6.5);
 hemi.intensity=(stop==='all'?.95:.6)-mix*.3;warm.forEach((l,i)=>l.intensity=[1.5,1.5,1.4,1.1][i]*(1-mix*(i===2?.2:.65)));
 st[0].intensity=1.7+mix*(2+beat*1.6);st[1].intensity=1.3+mix*(3.2-beat*1.4);
 if(!still){st[0].position.x=SX-1.6+Math.sin(t*.9)*1.4*mix;st[0].position.z=Z0+2.4+mix*(2.5+Math.sin(t*.7));st[1].position.z=Z0+2.6+mix*(3+Math.cos(t*.8));cans.forEach((c,i)=>c.material.opacity=.55+.35*Math.sin(t*(1+mix*5)+i*1.4));
  if(ppl)for(const[b,a,o,s,y]of dancers){const q=t*(2.2+mix*3)*s+o;b.position.y=y+Math.abs(Math.sin(q))*.045;b.rotation.y=Math.sin(q*.5)*.35;b.rotation.z=Math.sin(q)*.04;a[0].rotation.x=Math.sin(q)*.5-.5;a[1].rotation.x=-Math.sin(q)*.5-.5}
  spin.forEach((o,i)=>o.rotation.y+=dt*(.25+i%3*.12))}
 key.intensity=deco?2.4:0;R.render(S,cam)};
{const k=location.hash.slice(1);if(TXT.mn.s[k])stop=k}
ui();size();setWall();go(true);
window.HALL={orb,set:o=>{if('place'in o)place=o.place;if('deco'in o)deco=o.deco;if('party'in o){party=o.party;mix=+party}setWall();pick(o.stop||stop,true);frame(performance.now())},R,view,pick,draw:()=>frame(performance.now())};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault()});cv.addEventListener('webglcontextrestored',()=>location.reload());
const ready=()=>{if($('load').hidden)return;$('load').hidden=true;if(matchMedia('(pointer:coarse),(max-width:640px)').matches){$('hint').hidden=false;setTimeout(()=>{$('hint').hidden=true},5000)}};
T.DefaultLoadingManager.onLoad=ready;setTimeout(ready,4000);
R.setAnimationLoop(frame);
}
