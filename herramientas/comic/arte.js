/* Propuestas de menús en cómic · los dibujos grandes: la ballena, el ojo, el planeta, el taller, la carta y el plano.
   Se dibujan con trazos y luego cada punto se ajusta al color más cercano de una paleta corta: tinta plana, sin suavizados. */
const TIN='#0a0810';
/* lienzo lógico a 3 puntos por unidad; pal: colores permitidos (los sprites se pegan después, con luego) */
function lamina(w,h,pal,fn,luego){const[c,g]=cv2(w,h);g.imageSmoothingEnabled=false;g.lineJoin='round';g.lineCap='round';g.save();fn(g);g.restore();const L=Math.ceil(w*R),A=Math.ceil(h*R),im=g.getImageData(0,0,L,A),d=im.data,P=pal.map(hex),mem=new Map();
 for(let i=0;i<d.length;i+=4){if(d[i+3]<128){d[i+3]=0;continue}const k=d[i]<<16|d[i+1]<<8|d[i+2];let q=mem.get(k);if(q===undefined){let m=1e9;for(const p of P){const a=d[i]-p[0],b=d[i+1]-p[1],e=d[i+2]-p[2],s=a*a*.9+b*b*1.2+e*e*.8;if(s<m){m=s;q=p}}mem.set(k,q)}d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2];d[i+3]=255}
 g.putImageData(im,0,0);if(luego)luego(g);return c}
/* puntos de imprenta al tresbolillo. f(x,y) de 0 a 1 dice cuánto llenan */
function puntos(g,x0,y0,w,h,p,col,f){g.fillStyle=col;let j=0;for(let y=y0;y<y0+h;y+=p/2,j++)for(let x=x0+(j&1?p/2:0);x<x0+w;x+=p){const v=lim(f(x,y));if(v<.06)continue;g.beginPath();g.arc(x,y,p*.52*Math.sqrt(v),0,6.284);g.fill()}}
const camino=(g,s,x=0,y=0,e=1,a=0,fn)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(e,e);const p=new Path2D(s);fn(g,p);g.restore()};
const recorte=(g,p,fn)=>{g.save();g.clip(p);fn();g.restore()};
/* trazo de tinta con cuerpo: más grueso por abajo a la derecha */
const tintar=(g,p,an,col=TIN)=>{g.strokeStyle=col;g.lineWidth=an;g.stroke(p);g.save();g.translate(an*.3,an*.42);g.lineWidth=an*.7;g.stroke(p);g.restore()};
/* sprite del juego pasado a tinta: sin texturas, colores planos y contorno */
const SPC={};function entintado(id,fn,grueso=4,borde=TIN){if(SPC[id])return SPC[id];const m=MOTOR.mat;MOTOR.mat=false;let c;try{c=fn()}finally{MOTOR.mat=m}return SPC[id]=contorno(vivo(c,1.35,24),Array.isArray(borde)?borde:[[borde,grueso]])}
const icnC=(k,g=4)=>entintado('icn'+k+g,()=>{const[w,h,p]=ICON[k];return raster(w,h,typeof p==='function'?p(0):p)},g);
/* lienzo suelto para meterlo en la página */
function suelto(c,ancho,cls=''){const r=c._r||R,W2=Math.ceil(c.width*r),H2=Math.ceil(c.height*r),n=document.createElement('canvas');n.width=W2;n.height=H2;const x=n.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,W2,H2);if(ancho)n.style.width=ancho;if(cls)n.className=cls;return n}

/* ================= LA BALLENA ================= */
/* mira a la derecha; unos 460 de largo. q: colores {lomo, lomo2 (luz), panza, panza2 (sombra), aleta, ojo, brillo, percebe} */
const BAL={cuerpo:'M8,80 C70,46 140,16 226,12 C306,8 366,30 396,62 C404,72 400,86 388,92 C384,124 330,152 254,154 C170,156 84,126 8,96 Z',
 cola:'M22,88 C-6,66 -34,42 -78,30 C-62,54 -56,72 -40,88 C-60,102 -70,126 -72,152 C-38,136 -6,114 22,92 Z',
 aleta:'M262,128 C252,168 214,212 158,238 C168,196 186,152 214,120 Z',aleta2:'M300,138 C300,160 288,186 262,204 C262,180 266,156 276,138 Z',
 dorsal:'M128,34 C122,14 104,-2 82,-6 C92,10 94,26 92,46 Z',panza:'M398,74 C370,84 332,82 300,92 C286,97 276,105 268,114 C190,120 90,112 8,92 L8,130 C90,170 260,176 340,140 C380,122 392,104 398,74 Z',
 boca:'M399,74 C370,84 332,82 300,92 C284,97 272,107 264,120'};
function ballena(g,x,y,e,a,q,an=3){camino(g,'',x,y,e,a,()=>{const P=k=>new Path2D(BAL[k]),cu=P('cuerpo');
 for(const k of['aleta2','cola','dorsal']){const p=P(k);g.fillStyle=k==='aleta2'?q.panza2:q.aleta;g.fill(p);recorte(g,p,()=>{puntos(g,-90,-20,420,270,7,q.lomo2,(X,Y)=>k==='cola'?(X+80)/160-.2:k==='dorsal'?.3-(Y-10)/60:0)});tintar(g,p,an)}
 g.fillStyle=q.lomo;g.fill(cu);recorte(g,cu,()=>{/* luz por arriba, en una mancha y puntos */
  g.fillStyle=q.lomo2;g.beginPath();g.moveTo(30,70);g.bezierCurveTo(110,34,170,20,232,18);g.bezierCurveTo(300,15,350,32,380,56);g.bezierCurveTo(330,40,280,34,226,38);g.bezierCurveTo(150,42,90,58,30,80);g.fill();
  puntos(g,0,0,410,110,7,q.lomo2,(X,Y)=>.62-Math.abs(Y-(62-Math.sin(X/410*3.14)*26))/34);
  /* manchas viejas */g.fillStyle=q.panza2;for(const[mx,my,rx,ry,r]of[[96,72,26,7,-.25],[176,58,18,6,.1],[230,74,30,8,.05],[140,88,16,5,-.1]]){g.beginPath();g.ellipse(mx,my,rx,ry,r,0,7);g.fill()}
  /* panza con surcos */const pz=P('panza');g.fillStyle=q.panza;g.fill(pz);g.save();g.clip(pz);g.fillStyle=q.panza2;g.beginPath();g.moveTo(8,120);g.bezierCurveTo(110,150,260,152,392,104);g.lineTo(392,180);g.lineTo(8,180);g.fill();puntos(g,0,84,400,80,7,q.panza2,(X,Y)=>(Y-104+Math.abs(X-220)*.09)/34);
  g.strokeStyle=TIN;for(let i=0;i<8;i++){g.lineWidth=an*(.62-i*.03);g.beginPath();g.moveTo(388-i*5,94+i*6.4);g.bezierCurveTo(320-i*6,112+i*6.6,230-i*6,122+i*5.4,146+i*9,112+i*5.6);g.stroke()}g.restore()});
 g.strokeStyle=TIN;g.lineWidth=an*1.05;g.stroke(P('boca'));
 /* ojo hundido bajo una ceja de hueso: viejo y nada simpático */ojoViejo(g,294,70,q.ojo,q.brillo,an);
 /* cicatrices */g.lineWidth=an*.8;for(const[a1,b1,c1,d1]of[[336,34,352,62],[346,34,360,58],[200,46,224,40],[204,52,232,46],[96,56,112,86]]){g.beginPath();g.moveTo(a1,b1);g.lineTo(c1,d1);g.stroke()}
 tintar(g,cu,an*1.15);
 /* percebes de cristal y arpones rotos con su cabo */
 for(const[px,py,s]of[[196,17,1],[208,14,1.5],[221,15,.9],[118,33,1.2],[130,29,.8],[344,29,1],[354,33,.7],[70,55,.8]]){g.fillStyle=q.percebe;g.beginPath();g.moveTo(px-5*s,py+3);g.lineTo(px-3*s,py-9*s);g.lineTo(px,py-14*s);g.lineTo(px+4*s,py-7*s);g.lineTo(px+5*s,py+3);g.closePath();g.fill();g.lineWidth=an*.7;g.strokeStyle=TIN;g.stroke();g.lineWidth=an*.35;g.beginPath();g.moveTo(px,py-13*s);g.lineTo(px+.6,py+2);g.stroke()}
 for(const[px,py,dx,dy]of[[160,24,-26,-36],[268,16,20,-40]]){g.strokeStyle=TIN;g.lineWidth=an*1.7;g.beginPath();g.moveTo(px,py);g.lineTo(px+dx,py+dy);g.stroke();g.strokeStyle=q.madera||'#a8713a';g.lineWidth=an*.7;g.beginPath();g.moveTo(px,py);g.lineTo(px+dx,py+dy);g.stroke();g.strokeStyle=TIN;g.lineWidth=an*.55;g.beginPath();g.moveTo(px+dx*.8,py+dy*.8);g.bezierCurveTo(px+dx-24,py+dy+6,px-40,py-16,px-54,py+10);g.stroke()}})}

function ojoViejo(g,x,y,iris,brillo,an,N=TIN){g.fillStyle=N;g.beginPath();g.moveTo(x-19,y-2);g.bezierCurveTo(x-10,y-15,x+8,y-13,x+19,y+3);g.bezierCurveTo(x+8,y+11,x-10,y+11,x-19,y-2);g.fill();g.save();g.beginPath();g.moveTo(x-14,y-1);g.bezierCurveTo(x-6,y-5,x+6,y-5,x+15,y+3);g.bezierCurveTo(x+6,y+8,x-8,y+8,x-14,y-1);g.clip();g.fillStyle=iris;g.fillRect(x-20,y-12,40,26);g.fillStyle=brillo;g.fillRect(x-8,y-6,5,4);g.fillStyle=N;g.beginPath();g.ellipse(x+2,y+1,2.4,8,0,0,7);g.fill();g.restore();
 g.beginPath();g.moveTo(x-30,y-14);g.bezierCurveTo(x-12,y-24,x+12,y-20,x+30,y-1);g.lineTo(x+22,y-1);g.bezierCurveTo(x+8,y-14,x-10,y-16,x-30,y-14);g.fill();g.strokeStyle=N;g.lineWidth=an*.6;for(const k of[0,1,2]){g.beginPath();g.moveTo(x-20-k*4,y+6+k*5);g.quadraticCurveTo(x-4,y+18+k*5,x+14+k*3,y+11+k*5);g.stroke()}}

/* ================= PLANETA CON ANILLO ================= */
function planeta(g,x,y,r,co,an=3,luz=-.7){const p=new Path2D();p.arc(x,y,r,0,7);g.fillStyle=co[1];g.fill(p);recorte(g,p,()=>{const n=11;for(let i=0;i<n;i++){const Y=y-r+i*2*r/n;g.fillStyle=co[[1,2,3,2,1,2,1,3,2,1,2][i]];g.beginPath();g.moveTo(x-r,Y+Math.sin(i*2)*r*.05);for(let k=0;k<=12;k++)g.lineTo(x-r+k*r/6,Y+Math.sin(k*1.1+i*1.7)*r*.045+(k-6)*(k-6)*r*.0035);g.lineTo(x+r,Y+r*.34);g.lineTo(x-r,Y+r*.34);g.fill()}
  const lx=Math.cos(luz)*r,ly=Math.sin(luz)*r;puntos(g,x-r,y-r,r*2,r*2,Math.max(4,r*.052),co[0],(X,Y)=>(Math.hypot(X-x-lx*.55,Y-y-ly*.55)/r-.8)*1.5);
  g.fillStyle=co[0];{const s2=new Path2D();s2.rect(x-r*2,y-r*2,r*4,r*4);s2.moveTo(x+lx*.24+r*1.06,y+ly*.24);s2.arc(x+lx*.24,y+ly*.24,r*1.06,0,6.2832);g.fill(s2,'evenodd')}
  /* mancha de tormenta */g.fillStyle=co[3];g.beginPath();g.ellipse(x+r*.32,y-r*.34,r*.2,r*.09,-.1,0,7);g.fill();g.strokeStyle=co[0];g.lineWidth=an*.6;g.beginPath();g.ellipse(x+r*.32,y-r*.34,r*.26,r*.13,-.1,.4,5.6);g.stroke()});tintar(g,p,an)}
function anillo(g,x,y,rx,ry,a,cols,an,delante){g.save();g.lineCap='butt';g.translate(x,y);g.rotate(a);const[a0,a1]=delante?[0,Math.PI]:[Math.PI,Math.PI*2],n=cols.length;for(let i=0;i<n;i++){const k=1-i*.085;g.strokeStyle=cols[i];g.lineWidth=rx*.088;g.beginPath();g.ellipse(0,0,rx*k,ry*k,0,a0,a1);g.stroke()}
 g.strokeStyle=TIN;g.lineWidth=an;for(const k of[1.045,1-(n-.5)*.085,.915]){g.beginPath();g.ellipse(0,0,rx*k,ry*k,0,a0,a1);g.stroke()}g.restore()}
const cielo=(g,w,h,col,n=70,s=3,dos)=>{const r=rngE(s);for(let i=0;i<n;i++){const x=r()*w,y=r()*h,z=r();g.fillStyle=dos&&z>.7?dos:col;if(z>.93){const t=3+r()*3;g.beginPath();g.moveTo(x,y-t);g.lineTo(x+t*.24,y-t*.24);g.lineTo(x+t,y);g.lineTo(x+t*.24,y+t*.24);g.lineTo(x,y+t);g.lineTo(x-t*.24,y+t*.24);g.lineTo(x-t,y);g.lineTo(x-t*.24,y-t*.24);g.fill()}else{const t=z>.6?1.1:.7;g.beginPath();g.arc(x,y,t,0,7);g.fill()}}};
/* la nave del jugador, de lado hacia la derecha */
const naveC=(i=2,g=4)=>entintado('nave'+i+g,()=>{const d=SHIPS[i];return gira90c(raster(...tamNave(d),shipP({canon:2,torretas:1,motor:2,escudo:0,blindaje:1,garfio:1},d,undefined,null)))},g);
function gira90c(c){const[n,x]=lienzoR(c.height,c.width,R);x.translate(c.height,0);x.rotate(Math.PI/2);x.drawImage(c,0,0);return n}
function estela(g,x,y,l,a,cols){for(const[k,c]of cols.entries()){const w=a*(1-k*.32),L=l*(1-k*.3);g.fillStyle=c;g.beginPath();g.moveTo(x,y-w);g.quadraticCurveTo(x-L*.5,y-w*.8,x-L,y);g.quadraticCurveTo(x-L*.5,y+w*.8,x,y+w);g.fill();if(!k){g.strokeStyle=TIN;g.lineWidth=2;g.stroke()}}}

/* ================= PORTADAS ================= */
const PORT={
/* A: la ballena salta por detrás del anillo y la nave huye hacia el lector */
A(){const c={n0:'#1d1746',n1:'#37288a',n2:'#6a3fb4',n3:'#e2559a',n4:'#ff9a4a',n5:'#ffd35a'},Q={lomo:'#2f7fb8',lomo2:'#6cc6e6',panza:'#f3e6c4',panza2:'#1f4f86',aleta:'#2a6aa4',ojo:'#ffd23f',brillo:'#ffffff',percebe:'#8ff0e0'};
 return lamina(640,360,[TIN,...Object.values(c),'#2f7fb8','#6cc6e6','#f3e6c4','#1f4f86','#2a6aa4','#ffd23f','#ffffff','#8ff0e0','#a8713a','#7a2a4a','#c8443a','#f08a3c','#ffc46a','#d9a860','#f3d79a','#b8823c'],g=>{
  g.fillStyle=c.n0;g.fillRect(0,0,640,360);/* resplandor en franjas */for(const[r,k]of[[330,'n1'],[250,'n2'],[180,'n3'],[122,'n4'],[74,'n5']]){g.fillStyle=c[k];g.beginPath();g.ellipse(210,372,r*1.5,r,0,0,7);g.fill()}
  puntos(g,0,0,640,360,8,c.n1,(x,y)=>(1-Math.hypot((x-210)/1.5,y-372)/440)*1.5-.2);puntos(g,0,100,640,260,8,c.n2,(x,y)=>(1-Math.hypot((x-210)/1.5,y-372)/330)*1.9-.2);puntos(g,0,150,640,210,8,c.n3,(x,y)=>(1-Math.hypot((x-210)/1.5,y-372)/250)*2.2-.25);
  cielo(g,640,250,'#ffffff',80,5,'#6cc6e6');
  /* rayos de fuerza detrás de la ballena */g.fillStyle=c.n1;for(let i=0;i<26;i++){const a=i/26*6.283,b=a+.05;g.beginPath();g.moveTo(420+Math.cos(a)*150,130+Math.sin(a)*105);g.lineTo(420+Math.cos(a)*620,130+Math.sin(a)*620);g.lineTo(420+Math.cos(b)*620,130+Math.sin(b)*620);g.fill()}
  anillo(g,120,392,560,120,-.3,['#d9a860','#f3d79a','#b8823c','#d9a860'],2.6,false);
  ballena(g,176,214,1.08,-.3,Q,3.4);
  anillo(g,120,392,560,120,-.3,['#d9a860','#f3d79a','#b8823c','#d9a860'],2.6,true);
  planeta(g,84,404,186,['#7a2a4a','#c8443a','#f08a3c','#ffc46a'],4,-1.1)},
 g=>{g.save();g.translate(536,304);g.rotate(-.16);const s=naveC(2,5);/* líneas de velocidad */g.strokeStyle='#ffffff';g.lineCap='butt';for(const[y,x,l,w]of[[-24,-150,96,2],[-12,-128,60,1.4],[16,-140,84,1.6],[27,-110,58,2.2],[-33,-90,44,1.2]]){g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y);g.stroke()}
  const e=.66,w=s.width*e,h=s.height*e;for(const y of[-6,6])estela(g,-w/2+7,y,46,5,['#ff7a1e','#ffd23f','#ffffff']);g.drawImage(s,-w/2,-h/2,w,h);g.restore()})},
/* B: el ojo. Todo negro, un iris y la nave delante */
B(){return lamina(640,360,[TIN,'#000000','#17131f','#0f5f9a','#1fa2e0','#7fe6ff','#ffffff','#0a3560','#2b2538'],g=>{g.fillStyle='#000000';g.fillRect(0,0,640,360);const cx=436,cy=176,r=150;
  /* piel: arrugas gruesas alrededor del ojo */const tajo=(k,a0,a1,gr,col,ex=1.12,ey=.94)=>{/* arruga de pincel: gorda en medio y afilada en las puntas */g.fillStyle=col;g.beginPath();for(const s of[1,-1])for(let j=0;j<=24;j++){const q=s>0?j/24:1-j/24,a=a0+(a1-a0)*q,w=Math.sin(q*3.1416)*gr*s*.5;g.lineTo(cx+Math.cos(a)*(r*k*ex+w),cy+Math.sin(a)*(r*k*ey+w))}g.fill()};
  for(let i=0;i<11;i++){const k=1.17+i*.13,co=i%3===1?'#2b2538':'#17131f';tajo(k,.2+h2r(i,1)*.5,1.5+h2r(i,2)*1.5,15,co);tajo(k+.05,2.3+h2r(i,3)*.4,3.5+h2r(i,4)*.5,13,co);tajo(k,3.4+h2r(i,5)*.3,4.5+h2r(i,6)*.7,15,co)}
  const p=new Path2D();p.arc(cx,cy,r,0,7);g.fillStyle='#1fa2e0';g.fill(p);recorte(g,p,()=>{/* iris en cuñas */for(let i=0;i<64;i++){const a=i/64*6.283+h2r(i,3)*.05,l=r*(.45+h2r(i,9)*.5),w=.018+h2r(i,5)*.03;g.fillStyle=i%3?'#0f5f9a':'#7fe6ff';g.beginPath();g.moveTo(cx+Math.cos(a-w)*r*(i%3?1.05:.34),cy+Math.sin(a-w)*r*(i%3?1.05:.34));g.lineTo(cx+Math.cos(a)*l*(i%3?.55:1),cy+Math.sin(a)*l*(i%3?.55:1));g.lineTo(cx+Math.cos(a+w)*r*(i%3?1.05:.34),cy+Math.sin(a+w)*r*(i%3?1.05:.34));g.fill()}
   puntos(g,cx-r,cy-r,r*2,r*2,8,'#0a3560',(x,y)=>(Math.hypot(x-cx,y-cy)/r-.66)*2.5);puntos(g,cx-r,cy-r,r*2,r*.9,8,'#000000',(x,y)=>(cy-r*.42-y)/60);
   g.fillStyle='#7fe6ff';g.beginPath();g.ellipse(cx,cy,34,r*.62,0,0,7);g.fill();
   g.fillStyle='#000000';g.beginPath();g.moveTo(cx,cy-r*.96);g.bezierCurveTo(cx+30,cy-r*.3,cx+30,cy+r*.3,cx,cy+r*.96);g.bezierCurveTo(cx-30,cy+r*.3,cx-30,cy-r*.3,cx,cy-r*.96);g.fill();
   g.fillStyle='#ffffff';g.beginPath();g.ellipse(cx-62,cy-74,26,12,-.7,0,7);g.fill();g.beginPath();g.ellipse(cx-92,cy-34,7,4,-.9,0,7);g.fill()});g.strokeStyle='#000000';g.lineWidth=11;g.stroke(p);
  /* párpado de arriba, a tajos */g.fillStyle='#000000';g.beginPath();g.moveTo(cx-r*1.3,cy-20);g.bezierCurveTo(cx-r*.8,cy-r*.92,cx+r*.5,cy-r*.98,cx+r*1.25,cy-r*.1);g.bezierCurveTo(cx+r*1.05,cy-r*.9,cx+r*.5,cy-r*1.16,cx,cy-r*1.16);g.bezierCurveTo(cx-r*.6,cy-r*1.16,cx-r*1.1,cy-r*.8,cx-r*1.3,cy-20);g.fill();for(let i=0;i<4;i++)tajo(1.02+i*.09,3.75+i*.06,5.95-i*.07,9-i,i%2?'#17131f':'#2b2538',1.1,.92+i*.02);cielo(g,250,360,'#ffffff',26,8)},
 g=>{const s=naveC(2,5),e=.62;g.save();g.translate(404,262);g.rotate(-.08);for(const y of[-4,4])estela(g,-s.width*e/2+5,y,64,3.6,['#ffb52e','#ffe35a','#ffffff']);g.drawImage(s,-s.width*e/2,-s.height*e/2,s.width*e,s.height*e);g.restore()})},
/* C: grabado a dos tintas sobre papel, con las planchas mal casadas a propósito */
C(){const PA='#ecd9ac',PB='#dcc48e',N='#2a1a1c',RO='#d9482b',VE='#1f7d7a';return lamina(640,360,[PA,PB,N,RO,VE,'#f8ecc8'],g=>{papel(g,640,360);
  /* sol a rayas */g.save();g.beginPath();g.arc(412,196,132,0,7);g.clip();for(let y=60;y<332;y+=1){const k=(y-64)/264;if((y%10)/10<.36+k*.7){g.fillStyle=RO;g.fillRect(270,y,290,1.05)}}g.restore();
  for(let i=0;i<40;i++){const a=i/40*6.283,b=a+.07;g.fillStyle=i%2?RO:PA;if(i%2){g.beginPath();g.moveTo(412+Math.cos(a)*142,196+Math.sin(a)*142);g.lineTo(412+Math.cos(a+.035)*(168+i%4*8),196+Math.sin(a+.035)*(168+i%4*8));g.lineTo(412+Math.cos(b)*142,196+Math.sin(b)*142);g.fill()}}
  /* la plancha verde, corrida */const Q={lomo:VE,lomo2:VE,panza:'#f8ecc8',panza2:VE,aleta:VE,ojo:RO,brillo:'#f8ecc8',percebe:'#f8ecc8',madera:RO};
  g.save();g.translate(-3,3);camino(g,'',268,182,.84,-.1,()=>{g.fillStyle=VE;for(const k of['cola','aleta','dorsal','aleta2','cuerpo'])g.fill(new Path2D(BAL[k]));g.fillStyle='#f8ecc8';recorte(g,new Path2D(BAL.cuerpo),()=>g.fill(new Path2D(BAL.panza)))});g.restore();
  grabado(g,268,182,.84,-.1,N,RO);
  /* olas de estrellas */g.strokeStyle=N;for(let j=0;j<4;j++){g.lineWidth=2.6-j*.4;g.beginPath();for(let x=0;x<=640;x+=8){const y=326+j*9+Math.sin(x*.045+j*1.9)*(6-j);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}},
 g=>{})}};
/* papel viejo: manchas, dobleces y borde comido */
function papel(g,w,h,s=5){g.fillStyle='#ecd9ac';g.fillRect(0,0,w,h);puntos(g,0,0,w,h,5,'#dcc48e',(x,y)=>{const e=Math.min(x,y,w-x,h-y);return(ruidoR(x*.012+s,y*.016)-.5)*1.5+(1-e/46)*.75-.12});g.strokeStyle='#dcc48e';g.lineWidth=1.4;for(const x of[w/3,w*2/3]){g.beginPath();g.moveTo(x,0);g.lineTo(x+1,h);g.stroke()}g.beginPath();g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke()}
/* la ballena en línea, con rayado de grabado */
function grabado(g,x,y,e,a,N,RO){camino(g,'',x,y,e,a,()=>{const P=k=>new Path2D(BAL[k]);for(const k of['cola','aleta','dorsal','aleta2']){recorte(g,P(k),()=>{g.strokeStyle=N;g.lineWidth=1.3;for(let i=0;i<60;i++){g.beginPath();g.moveTo(-90+i*8,-20);g.lineTo(-170+i*8,250);g.stroke()}});tintar(g,P(k),2.6,N)}
 recorte(g,P('cuerpo'),()=>{g.strokeStyle=N;for(let i=0;i<20;i++){g.lineWidth=.5+i*.13;g.beginPath();g.moveTo(0,40+i*4);g.bezierCurveTo(120,10+i*5.2,280,-6+i*5.4,410,46+i*3);g.globalAlpha=1;if(i<13)g.stroke()}g.fillStyle='#f8ecc8';g.fill(P('panza'));g.save();g.clip(P('panza'));for(let i=0;i<11;i++){g.lineWidth=1.5;g.beginPath();g.moveTo(390-i*4,92+i*5);g.bezierCurveTo(320-i*5,110+i*5.6,220-i*6,122+i*4.6,60+i*8,108+i*4.6);g.stroke()}g.restore()});
 g.strokeStyle=N;g.lineWidth=3;g.stroke(P('boca'));g.fillStyle='#f8ecc8';g.beginPath();g.ellipse(294,70,27,18,.1,0,7);g.fill();ojoViejo(g,294,70,RO,'#f8ecc8',2.6,N);tintar(g,P('cuerpo'),3.4,N);
 for(const[px,py,dx,dy]of[[160,24,-26,-40],[268,16,20,-44],[214,14,-6,-34]]){g.lineWidth=3;g.beginPath();g.moveTo(px,py);g.lineTo(px+dx,py+dy);g.stroke();g.beginPath();g.moveTo(px+dx-5,py+dy+6);g.lineTo(px+dx,py+dy-6);g.lineTo(px+dx+5,py+dy+7);g.stroke()}})}
