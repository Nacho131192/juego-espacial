/* Prueba de cinemática · A1 «La huida de Puerto Garfio» · opción 1: todo dibujado por código, con píxel fino.
   No forma parte del juego: es una maqueta para decidir la técnica. Guion: docs/guion/01-ojo-rojo.md.
   Diferencias con la cinemática actual (juego/js/prologo.js):
   - la película mide 640×278 (panorámica) con el píxel del juego, no 320×180 ampliada ×2;
   - los fondos tienen capas que se mueven a distinta velocidad y la cámara se desplaza;
   - 15 planos en lugar de 11, con la cantina, la cerradura, la carta de siete caras y la compuerta. */
(()=>{
const FW=640,FH=278,Y0=34,VOZD='audio/voces/prologo/',VM=.13;
const $=q=>document.querySelector(q);
const ease=k=>k<0?0:k>1?1:k*k*(3-2*k),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const rep=(n,fn)=>{const a=[];for(let i=0;i<n;i++){const r=fn(i);if(!r)continue;if(Array.isArray(r[0]))a.push(...r);else a.push(r)}return a};
const PL={rr:0,t:.5};/* superficie lisa, sin volumen */
const spr2=(P,w,h,k,fl)=>raster(Math.ceil(w*k),Math.ceil(h*k),SCN(P,k),fl);
const oscuro=(im,a=.82,col='#06060b')=>{const[c,x]=cv2(im.width,im.height);x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,im.width,im.height);return c};
const girar=(s,a)=>{const d=Math.ceil(Math.hypot(s.width,s.height)),[c,x]=cv2(d,d);x.translate(d/2,d/2);x.rotate(a);x.drawImage(s,-s.width/2,-s.height/2);return c};

/* ================= opción 2: decorados pintados (imágenes) adaptados al píxel del juego =================
   Cada imagen se encaja en el tamaño del plano, se baja a un píxel de 2×2 puntos reales y se reduce a una paleta corta
   con tramado, para que no desentone con los dibujos por código. El resultado mide lo mismo que el fondo por código al que sustituye. */
const DIR2='../herramientas/cinematicas/fondos2/crudo/',F2={};
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function paleta(d,n){let cajas=[[]];for(let i=0;i<d.length;i+=4*5)cajas[0].push([d[i],d[i+1],d[i+2]]);
 while(cajas.length<n){let bi=-1,bv=-1,bc=0;cajas.forEach((b,k)=>{if(b.length<2)return;for(let c=0;c<3;c++){let mn=255,mx=0;for(const p of b){if(p[c]<mn)mn=p[c];if(p[c]>mx)mx=p[c]}const v=(mx-mn)*Math.pow(b.length,.35);if(v>bv){bv=v;bi=k;bc=c}}});
  if(bi<0)break;const b=cajas[bi].sort((p,q)=>p[bc]-q[bc]),m=b.length>>1;cajas.splice(bi,1,b.slice(0,m),b.slice(m))}
 return cajas.filter(b=>b.length).map(b=>{const s=[0,0,0];for(const p of b){s[0]+=p[0];s[1]+=p[1];s[2]+=p[2]}return s.map(v=>v/b.length|0)})}
/* o: {rec: [x,y,ancho,alto] trozo de la imagen que se usa,  qué parte del alto sobrante se recorta por arriba (0..1), espejo: añade la copia invertida para poder repetirlo, col: nº de colores, osc: oscurece} */
function fondoPintado(nombre,w,h,o={}){return new Promise(res=>{const im=new Image();im.onerror=()=>res(null);im.onload=()=>{try{
   const pw=Math.round(w*R/2),ph=Math.round(h*R/2),iw=o.espejo?pw/2:pw,t=document.createElement('canvas');t.width=pw;t.height=ph;const tx=t.getContext('2d',{willReadFrequently:true});tx.imageSmoothingQuality='high';
   const k=Math.max(iw/im.width,ph/im.height),dw=im.width*k,dh=im.height*k,dx=(iw-dw)*(o.fx??.5),dy=(ph-dh)*(o.fy??.5);
   tx.save();tx.beginPath();tx.rect(0,0,iw,ph);tx.clip();if(o.rec)tx.drawImage(im,...o.rec,0,0,iw,ph);else tx.drawImage(im,dx,dy,dw,dh);tx.restore();
   if(o.espejo){tx.save();tx.translate(pw,0);tx.scale(-1,1);tx.beginPath();tx.rect(0,0,iw,ph);tx.clip();tx.drawImage(im,dx,dy,dw,dh);tx.restore()}
   const id=tx.getImageData(0,0,pw,ph),d=id.data,ok=o.osc??1,PA=paleta(d,o.col||44);
   for(let y=0;y<ph;y++)for(let x=0;x<pw;x++){const a=(y*pw+x)*4,b=(BAY[((y&3)<<2)|(x&3)]-7.5)*1.5,r=d[a]*ok+b,g=d[a+1]*ok+b,bl=d[a+2]*ok+b;let m=1e9,q=PA[0];
    for(const p of PA){const e=(p[0]*ok-r)**2+(p[1]*ok-g)**2+(p[2]*ok-bl)**2;if(e<m){m=e;q=p}}d[a]=q[0]*ok;d[a+1]=q[1]*ok;d[a+2]=q[2]*ok}
   tx.putImageData(id,0,0);const[c,x]=cv2(w+2,h+2);x.imageSmoothingEnabled=false;x.drawImage(t,1,1,w,h);res(c)}catch(e){console.error('fondo',nombre,e);res(null)}};im.src=DIR2+nombre+'.webp'})}

/* ================= prueba de detalle: la cantina redibujada por código con mucha más densidad =================
   Vista de frente con un punto de fuga: techo de vigas, paredes laterales con baldas, suelo de tablas en perspectiva.
   Dos láminas: el fondo y un primer término (mesa, taburetes y barriles) que se pinta por delante de los personajes.
   La luz de los faroles y las sombras van «horneadas» en el dibujo, con tramado. */
function azar(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const BOT=['#2f6b3a','#7a4a22','#245a7a','#8a2a36','#a8842a','#3a3a52','#5a7a3a','#6a3a5a','#9a5a2a'];
function botella(x,yb,h,w,col){return[['r',x,yb-h*.6,w,h*.6,col],['r',x+w*.28,yb-h,w*.44,h*.44,col],['r',x+w*.2,yb-h-1.2,w*.6,1.4,'#c8b890',{n:1,t:.8}],['r',x+.5,yb-h*.52,.7,h*.36,'#f4ecd8',{n:1,t:1}]]}
function barril(x,y,w,h,c='#6b4a30'){const n=Math.max(4,Math.round(w/9));return[['r',x,y,w,h,c],['e',x+w/2,y,w/2,Math.max(3,w*.11),'#7d583a'],['e',x+w/2,y,w/2-3,Math.max(2,w*.08),'#5a3e28'],['r',x-1,y+h*.14,w+2,h*.07,GM2],['r',x-1,y+h*.78,w+2,h*.07,GM2],
  ...DT([...rep(n-1,i=>['l',x+(i+1)*w/n,y+3,x+(i+1)*w/n,y+h-1,.6,'#3a2618',.3]),['r',x-1,y+h*.14,w+2,.7,'#9da0a8',1],['r',x-1,y+h*.78,w+2,.7,'#9da0a8',1],['l',x+2,y+h*.3,x+2,y+h*.7,.7,'#a87a52',.9]])]}
function taburete(x,y,k=1){return[['l',x-7*k,y+2,x-9*k,y+28*k,2*k,'#3a2418'],['l',x+7*k,y+2,x+9*k,y+28*k,2*k,'#3a2418'],['l',x,y+2,x,y+26*k,2*k,'#2e1c12'],['l',x-8*k,y+16*k,x+8*k,y+16*k,1.4*k,'#3a2418'],['e',x,y,11*k,3.6*k,'#7a5234'],...DT([['e',x,y-.6,8*k,2*k,'#a87a52',.9]])]}
function farol(x,y){return[['r',x-7,y,14,3,'#2a1c16'],['p',[x-3,y-5,x+3,y-5,x+6,y,x-6,y],'#3a2618'],['r',x-5.4,y+3,10.8,14,'#ff9a3c',{glow:1}],['r',x-2.6,y+5.5,5.2,8,'#ffe9a8',{glow:1}],['r',x-7,y+17,14,3,'#2a1c16'],['r',x-2,y+20,4,2.4,'#2a1c16'],
  ...DT([['l',x-5.6,y+3,x-5.6,y+17,.7,'#2a1c16',0],['l',x+5.6,y+3,x+5.6,y+17,.7,'#2a1c16',0],['l',x,y+3,x,y+17,.5,'#7a3a16',.2],['l',x-5.4,y+10,x+5.4,y+10,.5,'#7a3a16',.2]])]}
const VPX=320,VPY=118,enY=(yl,x)=>VPY+(yl-VPY)*Math.abs(x-VPX)/VPX;/* altura de una línea que va al punto de fuga, medida en el borde */
const FAROLES=[[52,58],[196,50],[320,40],[452,52],[594,60]];
function cantinaDetP(){const rnd=azar(7),P=[['r',0,0,FW,FH,'#0e0a09',PL]],D=[];
 /* techo: tablas y vigas que huyen al fondo */
 P.push(['p',[0,0,FW,0,544,44,96,44],'#1c130f']);
 for(let i=0;i<7;i++){const xt=-20+i*112,xb=96+i*(448/6)-5;P.push(['p',[xt,0,xt+20,0,xb+10,44,xb,44],i%2?'#4a301f':'#432b1c']);D.push(['l',xt+2,0,xb+1,44,.6,'#6a4a30',.9])}
 for(let k=0;k<3;k++){const y=10+k*12,x0=96*(y/44),x1=FW-x0;D.push(['l',x0,y,x1,y,.6,'#0e0a09',.2])}
 /* suelo de tablas en perspectiva */
 for(let i=-8;i<31;i++){const a=96+i*20,b=a+20,f=x=>VPX+(x-VPX)*(FH-VPY)/(172-VPY);P.push(['p',[a,172,b,172,f(b),FH,f(a),FH],['#4c3324','#44301f','#52382a','#48301f'][(i+40)%4]]);
  for(let k=0;k<2;k++){const u=.15+rnd()*.8,x=a+2+rnd()*16,y=172+u*(FH-172),xx=VPX+(x-VPX)*(y-VPY)/(172-VPY);D.push(['r',xx,y,1,1,'#1e140e',.1]);}
  if(rnd()<.6){const u=.2+rnd()*.6,y=172+u*(FH-172),xa=VPX+(a-VPX)*(y-VPY)/(172-VPY),xb=VPX+(b-VPX)*(y-VPY)/(172-VPY);D.push(['l',xa,y,xb,y,.6,'#2a1c12',.2])}}
 /* pared del fondo */
 P.push(['r',96,44,448,128,'#33231b',PL]);for(let i=0;i<16;i++)P.push(['r',96+i*28,46,27.4,126,['#3b2920','#412d23','#37261d'][i%3]]);
 for(let i=0;i<60;i++){const x=100+rnd()*440,y=50+rnd()*116;D.push(['l',x,y,x,y+3+rnd()*9,.5,'#2a1c14',.25])}
 for(let i=0;i<9;i++){D.push(['e',104+rnd()*432,54+rnd()*110,1.6,1,'#1e140e',.1])}
 P.push(['r',90,38,460,10,'#4e3322'],['r',90,166,460,8,'#4a3020'],['r',92,44,9,128,'#4a3020'],['r',539,44,9,128,'#4a3020']);D.push(['r',90,38,460,.8,'#7a5638',1],['r',90,166,460,.8,'#7a5638',1]);
 /* estantería grande de botellas y la barra */
 P.push(['r',108,54,150,96,'#241812'],['r',106,52,5,100,'#5e3e2a'],['r',255,52,5,100,'#5e3e2a']);
 for(const y of[76,100,124,148]){P.push(['r',106,y,154,4,'#6a462e']);D.push(['r',106,y,154,.7,'#9a6e48',1]);let x=112;while(x<250){const w=4+rnd()*3,h=11+rnd()*9;if(rnd()<.12){P.push(['r',x,y-9,9,9,'#8a6a48'],['r',x,y-6,9,1.4,GM2]);x+=11}else{P.push(...botella(x,y,h,w,BOT[rnd()*BOT.length|0]));x+=w+1.6+rnd()*2}}}
 P.push(['r',100,152,176,9,'#7a5234'],['r',104,161,168,44,'#4a3022'],...rep(8,i=>['r',107+i*20.4,165,18.4,36,i%2?'#523624':'#4c3221']),['r',104,201,168,5,'#3a2418']);
 D.push(['r',100,152,176,.8,'#b08458',1],['r',100,160,176,.7,'#3a2418',.1]);
 P.push(...barril(232,132,22,20,'#7a5636'),['r',150,143,8,9,'#b8a880'],['r',158,146,3,5,'#b8a880'],['r',176,141,7,11,'#a89870'],...botella(200,152,15,5,BOT[0]),...botella(208,152,12,5,BOT[3]));
 for(const x of[132,186,244])P.push(...taburete(x,200,.9));
 /* puerta del fondo con escalones, timón, bandera y calavera */
 P.push(['r',286,78,62,94,'#5a3a26'],['r',292,84,50,88,'#150e0b'],['r',296,150,42,6,'#3a2418'],['r',300,142,34,6,'#33201a'],['r',304,134,26,6,'#2c1c16'],['r',292,84,50,5,'#2a1c16']);
 D.push(['r',286,78,62,.8,'#8a6040',1],['l',296,150,338,150,.6,'#6a4a30',.9],['l',300,142,334,142,.6,'#5a3e28',.9],['l',304,134,330,134,.6,'#4a3222',.9]);
 P.push(['e',392,88,24,24,'#6a462e'],['e',392,88,18,18,'#37261d'],...rep(8,i=>{const a=i*Math.PI/4;return['l',392+Math.cos(a)*6,88+Math.sin(a)*6,392+Math.cos(a)*29,88+Math.sin(a)*29,2.2,'#6a462e']}),['e',392,88,6,6,'#8a6040'],['e',392,88,2.4,2.4,'#c8a040']);
 P.push(['l',430,52,484,52,1.4,'#2a1c16'],['p',[432,53,482,53,482,118,470,110,457,120,444,110,432,118],'#7a1a26'],['e',457,78,13,12,'#d8d0c0'],['r',450,86,14,8,'#d8d0c0'],['e',452,78,3.6,3.6,'#1a1014'],['e',462,78,3.6,3.6,'#1a1014'],['e',462,78,1.8,1.8,'#ff4d6d',{glow:1}],['p',[457,82,455,86,459,86],'#1a1014']);
 D.push(['l',453,88,453,93,.6,'#1a1014',0],['l',457,88,457,93,.6,'#1a1014',0],['l',461,88,461,93,.6,'#1a1014',0],['l',438,56,438,112,.6,'#4a0e18',.2],['l',476,56,476,112,.6,'#4a0e18',.2]);
 /* segunda estantería y aparador, a la derecha */
 P.push(['r',492,58,48,84,'#241812']);for(const y of[80,108,136]){P.push(['r',490,y,52,4,'#6a462e']);D.push(['r',490,y,52,.7,'#9a6e48',1]);let x=494;while(x<536){const w=4+rnd()*3,h=11+rnd()*9;P.push(...botella(x,y,h,w,BOT[rnd()*BOT.length|0]));x+=w+2+rnd()*2}}
 P.push(['r',486,140,58,32,'#4a3022'],['r',490,144,24,24,'#3e281c'],['r',516,144,24,24,'#3e281c'],['e',512,156,1.6,1.6,'#c8a040'],['e',518,156,1.6,1.6,'#c8a040']);
 /* paredes laterales con baldas que huyen */
 P.push(['p',[0,0,96,44,96,172,0,236],'#2a1c16'],['p',[FW,0,544,44,544,172,FW,236],'#281a14']);
 for(const lado of[0,1]){const X=u=>lado?FW-u*96:u*96;
  for(let i=1;i<6;i++){const u=i/6;D.push(['l',X(u),enY(0,X(u)),X(u),enY(236,X(u)),.6,'#1c120e',.2])}
  for(const yl of[70,118,166]){const y0=enY(yl,X(0)),y1=enY(yl,X(1));P.push(['p',lado?[X(0),y0,X(1),y1,X(1),y1+3.4,X(0),y0+5]:[X(0),y0,X(1),y1,X(1),y1+3.4,X(0),y0+5],'#6a462e']);
   for(let u=.06;u<.94;u+=.085+rnd()*.05){const k=1-.3*u,x=X(u),yb=y0+(y1-y0)*u,w=6*k,h=(13+rnd()*8)*k;P.push(...botella(lado?x-w:x,yb,h,w,BOT[rnd()*BOT.length|0]))}}}
 /* faroles colgados y barriles del fondo */
 for(const[x,y]of FAROLES){P.push(['l',x,enY(0,x)*(y/90),x,y-5,1,'#2a1c16']);P.push(...farol(x,y))}
 P.push(...barril(350,150,26,24),...barril(556,160,30,30,'#624428'));
 return[...P,...DT(D)]}
/* primer término: se pinta por delante de los personajes */
function cantinaDetF(){const rnd=azar(3),P=[],D=[];
 P.push(['p',[388,222,606,214,606,228,388,236],'#4a3022'],['r',394,232,11,40,'#3a2418'],['r',588,226,11,44,'#3a2418'],['p',[366,196,552,188,606,214,388,222],'#7a5234']);
 D.push(['l',388,222,606,214,.8,'#b08458',1],['l',396,200,572,193,.6,'#5a3a24',.3],['l',404,208,590,201,.6,'#5a3a24',.3],['l',388,229,606,221,.6,'#2e1c12',.2]);
 for(const[x,y]of[[420,206],[452,200],[470,212],[520,200],[548,206]])P.push(...botella(x,y,16+rnd()*6,6,BOT[rnd()*BOT.length|0]));
 P.push(['r',492,196,9,10,'#b8a880'],['r',501,199,3.4,5,'#b8a880'],['r',576,200,9,10,'#a89870'],['e',440,214,9,3,'#c8b890'],['e',440,213,6,2,'#8a5a2a']);
 P.push(...taburete(430,252,1.15),...taburete(520,256,1.15));
 P.push(...barril(-14,196,90,96),...barril(590,212,70,80,'#624428'),...botella(22,196,20,7,BOT[1]),['r',40,186,10,11,'#b8a880'],['r',50,189,3.4,6,'#b8a880']);
 return[...P,...DT(D)]}
/* sombra y luz horneadas: lejos de los faroles el dibujo se oscurece y se enfría, con tramado; cerca, se tiñe de naranja */
function hornea(c,lamps,amb=.42){const x=c.getContext('2d'),r=c._r,Wp=c.width*r,Hp=c.height*r,im=x.getImageData(0,0,Wp,Hp),d=im.data;
 for(let j=0;j<Hp;j++)for(let i=0;i<Wp;i++){const k=(j*Wp+i)*4;if(!d[k+3])continue;let v=amb;for(const[lx,ly,lr]of lamps){const dx=i-lx*r,dy=(j-ly*r)*1.15,dd=Math.sqrt(dx*dx+dy*dy);if(dd<lr*r){const q=1-dd/(lr*r);v+=q*q}}
  if(v<1){const lv=v*2,t=dith(i>>1,j>>1,lv>1?lv-1:lv),m=lv>1?(t?1:.7):(t?.7:.46);d[k]*=m;d[k+1]*=m*.95;d[k+2]=Math.min(255,d[k+2]*m*1.12)}
  else if(v>1.35&&dith(i>>1,j>>1,Math.min(1,(v-1.35)*1.4))){d[k]=Math.min(255,d[k]*1.16+14);d[k+1]=Math.min(255,d[k+1]*1.08+5)}}
 x.putImageData(im,0,0)}
const LUCES_CANTINA=[...FAROLES.map(([x,y])=>[x,y+14,130]),...FAROLES.map(([x])=>[VPX+(x-VPX)*1.2,232,110]),[392,88,40],[457,84,36]];

/* ================= fondos (listas de piezas para el rasterizador del juego) ================= */
function garfioP(){const R1='#3a3236',R2='#4a4044',R3='#2e282c';return[
 ['p',[10,150,30,96,80,64,150,44,250,40,330,56,392,84,430,130,420,176,380,206,300,226,190,232,100,222,40,196],R1],
 ['p',[40,120,90,78,160,58,250,54,326,70,380,96,400,128,330,112,240,100,150,104,80,124],R2],
 ['e',110,104,34,13,'#544a4e'],['e',300,96,40,14,'#52484c'],['e',70,170,20,9,R3],['e',350,170,24,10,R3],['e',214,204,30,8,R3],
 /* cascos desguazados soldados a la roca */
 ['p',[0,132,60,112,92,128,84,150,20,160],'#5a4a40'],['r',18,128,40,6,'#6e5a4a'],['p',[330,186,400,170,424,186,410,204,350,208],'#4a4a52'],['r',350,184,44,5,'#5e5e68'],
 /* torres y bloque de mando */
 ['p',[120,64,134,14,148,64],GM2],['p',[272,58,286,20,300,58],GM2],['r',170,36,84,34,GM1],['r',192,16,36,22,GM2],
 ['l',210,16,210,0,1,GM4],['l',134,14,134,2,.8,GM4],['l',286,20,286,6,.8,GM4],
 /* muelles y grúas */
 ['r',396,120,44,7,GM3],['r',430,110,6,24,GM2],['r',0,186,50,6,GM3],['l',340,60,372,30,1.4,GM3],['l',372,30,372,52,.8,GM4],['l',96,74,70,40,1.4,GM3],['l',70,40,70,58,.8,GM4],
 /* boca del hangar */
 ['e',214,150,62,24,'#0c0a10'],['e',214,154,48,15,'#1a1220'],['r',164,146,100,2.4,'#ff9a3c',{glow:1}],
 ...DT([['l',14,138,74,90,.6,'#6e6266',.9],['l',50,92,150,56,.6,'#6e6266',.8],['l',250,52,330,66,.6,'#6e6266',.8],['l',360,100,410,150,.6,'#2a2428',.2],
  ['e',76,168,10,3,'#241e22',.2],['e',352,168,12,4,'#241e22',.2],['e',290,190,8,2.4,'#241e22',.2],['e',140,196,10,3,'#241e22',.2],['e',214,204,16,3,'#241e22',.2],
  ...rep(8,i=>['r',176+i*9,42,3,2.4,ENG,1]),...rep(8,i=>['r',176+i*9,50,3,2.4,ENG,i%3?.9:.3]),...rep(8,i=>['r',176+i*9,58,3,2.4,ENG,i%2?.9:.35]),
  ...rep(3,i=>['r',198+i*9,22,3,2.4,'#ffd99a',1]),['r',131,36,3,2,ENG,1],['r',131,46,3,2,ENG,.5],['r',283,38,3,2,ENG,1],['r',283,48,3,2,ENG,1],
  ['l',170,36,254,36,.6,'#9da0a8',.85],['l',192,16,228,16,.6,'#9da0a8',.85],['l',22,134,56,134,.5,'#8a7460',.8],['l',396,120,440,120,.5,'#7a7c86',.9],
  ...rep(5,i=>['r',400+i*8,123,3,1.4,'#ffd34d',1]),...rep(6,i=>['r',4+i*7,189,3,1.4,'#ffd34d',1])])]}

function pasilloP(Lw){const P=[['r',0,0,Lw,FH,'#13151b',PL],['r',0,38,Lw,164,'#262a34',PL],['r',0,202,Lw,76,'#1b1d24',PL],['r',0,30,Lw,8,'#33384a',{rr:0}],['r',0,198,Lw,5,'#3a3f4c',{rr:0}],
  ...rep(Math.ceil(Lw/80),i=>['r',i*80+2,44,76,150,i%2?'#2a2e3a':'#2e3340']),
  ['r',0,8,Lw,7,GM3,{rr:0}],['r',0,19,Lw,4,'#3a3020',{rr:0}],...rep(Math.ceil(Lw/160),i=>['r',i*160+70,5,10,13,GM2]),
  /* puertas con piloto rojo */
  ...rep(Math.ceil(Lw/320),i=>{const x=90+i*320;return[['r',x-5,84,58,8,GM2],['r',x,92,48,108,'#101218'],['r',x+4,96,40,100,'#171a22'],['r',x+19,96,2.4,100,'#0c0e13',{rr:0}],['r',x+16,73,16,8,'#5a1a1a'],['r',x+54,132,8,13,GM3]]}),
  /* tuberías verticales y cuadros eléctricos */
  ...rep(Math.ceil(Lw/320),i=>{const x=240+i*320;return[['r',x,38,7,160,'#3a3020'],['r',x-2,90,11,5,GM2],['r',x-2,150,11,5,GM2],['r',x+24,100,26,34,'#2a3040'],['r',x+27,104,20,10,'#1a2030']]})];
 return[...P,...DT([...rep(Math.ceil(Lw/80),i=>['l',i*80+80,44,i*80+80,194,.6,'#14161c',.5]),...rep(Math.ceil(Lw/40),i=>['l',i*40,206,i*40-26,FH,.6,'#262931',.7]),
  ['r',0,198,Lw,.7,'#5a5f6c',1],['r',0,30,Lw,.7,'#4a5066',1],['l',0,240,Lw,240,.5,'#22252d',.6],
  ...rep(Math.ceil(Lw/80),i=>[['r',i*80+6,48,1.4,1.4,'#4a5066',1],['r',i*80+72,48,1.4,1.4,'#4a5066',1],['r',i*80+6,188,1.4,1.4,'#4a5066',1],['r',i*80+72,188,1.4,1.4,'#4a5066',1]]),
  ...rep(Math.ceil(Lw/320),i=>{const x=240+i*320;return[['r',x+29,106,4,1,'#5ce1ff',1],['r',x+35,106,7,1,'#3a8aa8',1],['r',x+29,109,10,1,'#3a8aa8',1],['r',x+28,120,3,3,'#ffd34d',1],['r',x+34,120,3,3,'#5cff9a',1]]}),
  ...rep(Math.ceil(Lw/160),i=>rep(5,j=>['l',i*160+20+j*7,199,i*160+26+j*7,203,.9,'#c9a227',.9]))])]}
const cajasP=()=>[...T(SCN(CRATE,2.3),0,34),...T(SCN(CRATE,1.9),50,46),...T(SCN(CRATE,1.7),8,6)];

function camaroteP(){const Lw=800;return[['r',0,0,Lw,FH,'#120d10',PL],['r',0,36,Lw,166,'#2a1c1e',PL],['r',0,202,Lw,76,'#2a1c16',PL],
  ...rep(10,i=>['r',i*80+2,40,76,158,i%2?'#2e2024':'#32232a']),['r',0,28,Lw,9,'#3a2a22',{rr:0}],['r',0,198,Lw,6,'#4a3226',{rr:0}],
  /* puerta por la que entra */
  ['r',0,84,34,116,'#100c0e'],['r',0,78,40,7,GM2],
  /* cofres */
  ['r',70,170,56,30,'#5a3a20'],['r',70,162,56,10,'#6a4628'],['r',92,174,12,8,'#c8a040'],['r',134,180,40,20,'#4e321c'],['r',134,174,40,8,'#5e3e24'],
  /* estandarte de Ojo Rojo: calavera con un ojo rojo */
  ['r',196,48,70,96,'#6a1a24'],['p',[196,144,231,128,266,144],'#6a1a24'],['e',231,86,19,17,'#d8d0c0'],['r',221,98,20,10,'#d8d0c0'],['e',224,86,5,5,'#1a1014'],['e',239,86,5,5,'#1a1014'],['e',239,86,2.4,2.4,'#ff4d6d',{glow:1}],
  /* estantería con botellas */
  ['r',300,60,90,6,'#4a3022'],['r',300,96,90,6,'#4a3022'],...rep(6,i=>[['r',306+i*14,42+(i%2)*3,7,18-(i%2)*3,['#3a8a4a','#8a5a2a','#2a6a9a','#7a3a5a'][i%4]],['r',308+i*14,37+(i%2)*3,3,5,'#2a2a30']]),
  ...rep(5,i=>['r',308+i*16,80,9,16,['#8a5a2a','#7a3a5a','#3a8a4a'][i%3]]),
  /* mesa con mapas, vela y el diario */
  ['r',330,170,150,11,'#4a3022'],['r',338,181,9,21,'#3a2418'],['r',464,181,9,21,'#3a2418'],['p',[346,170,402,164,410,170],'#c8b890'],['r',352,160,40,7,'#c8b890'],
  ['r',420,158,36,5,'#e8dcc0'],['r',437,157,2.4,7,'#8a7858',{rr:0}],['r',410,154,5,16,'#e8dcc0'],
  /* sillón */
  ['r',500,150,34,50,'#5a1a24'],['r',494,176,46,12,'#4a1620'],
  /* ojo de buey */
  ['e',590,104,48,48,'#3a2a22'],['e',590,104,41,41,'#06070e'],
  /* pedestal */
  ['r',706,148,40,9,GM2],['r',714,157,24,40,GM3],['r',702,195,48,8,GM2],
  /* farol colgado */
  ['l',430,28,430,60,.9,GM3],['r',422,60,16,14,'#8a6a2a'],['r',425,63,10,8,'#ffd99a',{glow:1}],
  ...DT([...rep(10,i=>['l',i*80+80,40,i*80+80,196,.6,'#120c0e',.6]),...rep(20,i=>['l',i*44,206,i*44-24,FH,.6,'#1c120e',.7]),['r',0,198,Lw,.7,'#6a4a32',1],
   ['r',196,48,70,.8,'#c8a040',1],['l',224,100,224,107,.6,'#1a1014',0],['l',231,100,231,107,.6,'#1a1014',0],['l',238,100,238,107,.6,'#1a1014',0],
   ['l',352,163,390,163,.6,'#8a7858',1],['l',356,165,380,165,.5,'#8a7858',1],['l',350,168,400,166,.5,'#a89878',1],['l',423,160,434,160,.5,'#8a8070',1],['l',441,160,452,160,.5,'#8a8070',1],['l',423,162,434,162,.5,'#8a8070',1],
   ['r',70,162,56,.8,'#8a6a40',1],['r',134,174,40,.8,'#7a5a38',1],['r',706,148,40,.8,'#9da0a8',1],['r',330,170,150,.8,'#6a4a32',1],
   ['l',549,104,631,104,.6,'#2a2020',.8],['l',590,63,590,145,.6,'#2a2020',.8],['e',590,104,44,44,'#5a4234',.2]])]}

function cantinaP(){return[['r',0,0,FW,FH,'#120d0c',PL],...rep(16,i=>['r',i*40+1,30,38,152,i%2?'#3a2a22':'#40302a']),['r',0,20,FW,11,'#2a1c16',{rr:0}],['r',0,182,FW,96,'#2a1e18',PL],
  ['r',100,20,12,162,'#2a1c16'],['r',470,20,12,162,'#2a1c16'],
  /* barra y estantes de botellas */
  ['r',380,122,250,60,'#4a3022'],['r',372,114,266,9,'#5e3e2a'],['r',396,48,220,6,'#4a3022'],['r',396,84,220,6,'#4a3022'],
  ...rep(13,i=>[['r',402+i*16,30+(i%3)*2,7,18-(i%3)*2,['#3a8a4a','#8a5a2a','#2a6a9a','#a8323e'][i%4]],['r',404+i*16,25+(i%3)*2,3,5,'#2a2a30']]),
  ...rep(12,i=>['r',404+i*17,68,9,16,['#8a5a2a','#7a3a5a','#3a8a4a','#c8a040'][i%4]]),
  /* barriles */
  ['r',14,118,60,64,'#6b4a30'],['r',14,130,60,5,GM2],['r',14,164,60,5,GM2],['r',80,136,50,46,'#5e4028'],['r',80,146,50,4,GM2],['r',80,168,50,4,GM2],['r',40,78,52,40,'#6b4a30'],['r',40,88,52,4,GM2],['r',40,106,52,4,GM2],
  /* bandera */
  ['r',196,40,70,76,'#6a1a24'],['p',[196,116,231,104,266,116],'#6a1a24'],['e',231,72,16,14,'#d8d0c0'],['r',223,82,16,8,'#d8d0c0'],['e',225,72,4,4,'#1a1014'],['e',237,72,4,4,'#1a1014'],['e',237,72,2,2,'#ff4d6d',{glow:1}],
  /* faroles */
  ...rep(3,i=>{const x=150+i*170;return[['l',x,20,x,50,.9,GM3],['r',x-8,50,16,13,'#8a6a2a'],['r',x-5,53,10,7,'#ffd99a',{glow:1}]]}),
  /* mesa volcada al fondo */
  ['p',[560,166,612,146,624,196,574,210],'#5a3a26'],['l',600,196,612,222,3,'#3a2418'],
  ...DT([...rep(16,i=>['l',i*40+40,30,i*40+40,180,.6,'#1a100c',.5]),...rep(16,i=>['l',i*44,186,i*44-30,FH,.6,'#1c120e',.7]),['r',0,182,FW,.8,'#5a3e2c',1],['r',372,114,266,.8,'#8a6040',1],
   ...rep(6,i=>['l',384+i*42,126,384+i*42,180,.6,'#3a2418',.4]),['r',14,118,60,.8,'#8a6a48',1],['r',40,78,52,.8,'#8a6a48',1],['r',80,136,50,.8,'#7a5a3a',1],['r',196,40,70,.8,'#c8a040',1],
   ['l',226,84,226,89,.6,'#1a1014',0],['l',231,84,231,89,.6,'#1a1014',0],['l',236,84,236,89,.6,'#1a1014',0]])]}
const mesaP=()=>[['r',0,10,150,12,'#5a3a26'],['r',10,22,10,44,'#3a2418'],['r',130,22,10,44,'#3a2418'],['r',30,0,10,11,'#b8a880'],['r',40,3,4,5,'#b8a880'],['r',96,1,9,10,'#a89870'],['r',60,5,22,5,'#c8b890'],...DT([['r',0,10,150,.8,'#8a6040',1],['r',30,0,10,.8,'#e8dcc0',1],['r',96,1,9,.8,'#d8c8a0',1]])];

function hangarP(){return[['r',0,0,FW,FH,'#101218',PL],...rep(9,i=>['r',i*72+1,30,70,160,i%2?'#20232c':'#232733']),['r',0,190,FW,88,'#2a2e38',PL],['r',0,186,FW,5,'#4a4f5c',{rr:0}],
  /* portón al vacío */
  ['r',196,40,248,6,GM2],['r',196,142,248,6,GM2],['r',196,40,6,108,GM2],['r',438,40,6,108,GM2],['r',202,46,236,96,'#05060c',PL],
  /* grúas */
  ['r',60,30,13,160,GM3],['r',60,50,230,10,GM3],['r',262,46,24,17,GM2],['r',566,30,13,160,GM3],['r',350,64,229,10,GM3],['r',364,60,24,17,GM2],
  ['r',0,34,FW,5,'#3a3020',{rr:0}],
  /* depósitos y cajas */
  ['r',596,118,34,72,'#3a4a5a'],['r',592,112,42,9,'#4a5a6a'],['r',600,134,26,5,'#c9a227'],['r',6,150,44,40,'#5a4630'],['r',10,118,36,32,'#4e3c2a'],['r',52,160,30,30,'#5e4a32'],
  ...DT([...rep(9,i=>['l',i*72+72,30,i*72+72,186,.6,'#14161c',.5]),...rep(18,i=>['l',i*40,194,i*40-30,FH,.6,'#353a46',.6]),['r',0,186,FW,.8,'#6a7080',1],
   ...rep(22,i=>['l',i*30+4,187,i*30+14,191,1.2,'#c9a227',.9]),...rep(12,i=>['l',200+i*20,41,208+i*20,45,1,'#c9a227',.9]),...rep(12,i=>['l',200+i*20,143,208+i*20,147,1,'#c9a227',.9]),
   ...rep(9,i=>['l',66,36+i*17,73,48+i*17,.6,'#5a5d66',.9]),...rep(9,i=>['l',572,36+i*17,579,48+i*17,.6,'#5a5d66',.9]),['r',60,50,230,.8,'#7a7d86',1],['r',350,64,229,.8,'#7a7d86',1],
   ['r',6,150,44,.8,'#8a7050',1],['r',10,118,36,.8,'#7a6040',1],['r',52,160,30,.8,'#8a7050',1],['l',6,170,50,170,.5,'#3a2c1e',.6],['r',596,118,34,.8,'#6a7a8a',1]])]}

function cerraduraP(){return[['r',0,0,FW,FH,'#191b23',PL],...rep(4,i=>['r',i*160+3,3,154,272,i%2?'#22252f':'#252833']),['r',196,26,248,228,'#2e3340'],['r',206,36,228,208,'#272b36'],
  /* la calavera de Ojo Rojo */
  ['e',320,108,48,44,'#d8d0c0'],['r',294,134,52,28,'#d8d0c0'],['e',301,110,13,13,'#1a1014'],['e',339,110,13,13,'#1a1014'],['e',339,110,6,6,'#ff4d6d',{glow:1}],['p',[320,122,313,136,327,136],'#1a1014'],
  /* cerradura */
  ['e',320,202,17,17,GM2],['e',320,198,6,6,'#0a0a10'],['r',316.6,198,6.8,16,'#0a0a10',{rr:0}],
  ...DT([['l',196,26,444,26,.8,'#5a6076',1],['l',196,26,196,254,.8,'#5a6076',1],...[[206,36],[428,36],[206,238],[428,238]].map(([x,y])=>['e',x+3,y+3,3,3,'#5a6076',.9]),
   ['l',302,148,302,160,.8,'#1a1014',0],['l',311,148,311,162,.8,'#1a1014',0],['l',320,148,320,162,.8,'#1a1014',0],['l',329,148,329,162,.8,'#1a1014',0],['l',338,148,338,160,.8,'#1a1014',0],
   ['l',300,84,316,72,.6,'#a89e90',.3],['e',320,202,17,17,'#6a6e78',.2],['r',339,108,1.4,1.4,'#ffffff',1]])]}
const manoP=()=>[['p',[70,96,150,54,150,96],'#2a2028'],['p',[62,70,96,52,112,74,80,92],'#3a2a20'],['e',64,62,17,14,'#d49a6a'],['e',52,54,6,5,'#d49a6a'],['e',54,66,6,5,'#c88a5e'],['l',50,56,10,30,1.6,STEEL],['l',10,30,6,24,1.2,STEEL],
  ...DT([['l',52,60,66,52,.6,'#a8744e',.3],['l',56,68,70,62,.6,'#a8744e',.3],['l',50,56,10,30,.5,'#dfe4f3',1]])];

function interP(){return[['r',0,0,FW,FH,'#0c0a0e',PL],...rep(8,i=>['r',i*80+2,6,76,266,i%2?'#1c1a22':'#201e28']),['r',140,22,360,232,GM3],['r',152,34,336,194,GM2],['r',160,42,320,178,'#160a0c',PL],
  ['r',160,232,60,14,'#2a2c34'],['r',420,234,10,10,'#ff4d6d',{glow:1}],['r',438,234,10,10,'#ffd34d',{glow:1}],['r',456,234,24,10,STEEL],
  ['r',30,60,70,120,'#22242c'],['r',540,60,70,120,'#22242c'],
  ...DT([...rep(12,i=>['l',38,70+i*9,92,70+i*9,.8,'#0c0a0e',.2]),...rep(12,i=>['l',548,70+i*9,602,70+i*9,.8,'#0c0a0e',.2]),['r',140,22,360,.8,'#6a6d76',1],['r',152,34,336,.8,'#2a2c34',.2],
   ['l',170,239,210,239,.8,'#5ce1ff',1],['e',146,28,2,2,'#9da0a8',1],['e',494,28,2,2,'#9da0a8',1],['e',146,248,2,2,'#9da0a8',1],['e',494,248,2,2,'#9da0a8',1]])]}

function compuertaP(){return[['r',0,0,FW,FH,'#13151b',PL],...rep(8,i=>['r',i*80+2,26,76,176,i%2?'#262a34':'#2a2e3a']),['r',0,204,FW,74,'#1b1d24',PL],['r',0,200,FW,5,'#3a3f4c',{rr:0}],
  ['r',176,30,290,172,'#0b0a10',PL],['r',150,18,28,186,GM2],['r',464,18,28,186,GM2],['r',150,6,342,26,GM2],['r',300,10,42,16,'#5a1a1a'],
  ['r',40,70,60,90,'#2a3040'],['r',46,78,48,22,'#1a2030'],['r',540,110,70,92,'#5a4630'],['r',548,84,52,28,'#4e3c2a'],
  ...DT([...rep(17,i=>['l',154+i*20,7,166+i*20,31,1.6,'#c9a227',.9]),...rep(9,i=>['l',152,24+i*20,176,36+i*20,1.2,'#c9a227',.9]),...rep(9,i=>['l',466,24+i*20,490,36+i*20,1.2,'#c9a227',.9]),
   ...rep(17,i=>['l',i*42,208,i*42-30,FH,.6,'#262931',.7]),['r',0,200,FW,.8,'#5a5f6c',1],['r',50,82,10,1.2,'#5ce1ff',1],['r',50,88,24,1.2,'#3a8aa8',1],['r',50,94,16,1.2,'#3a8aa8',1],['r',540,110,70,.8,'#8a7050',1],['r',548,84,52,.8,'#7a6040',1]])]}
const hojaP=()=>[['r',0,0,290,176,'#3a3f4c'],...rep(5,i=>['r',8+i*56,10,48,130,i%2?'#444a58':'#404654']),['r',0,146,290,30,'#2a2e38'],['r',120,60,50,30,'#2a2e38'],['r',128,68,34,14,'#5a1a1a'],
  ...DT([...rep(14,i=>['l',4+i*21,148,18+i*21,174,2,'#c9a227',.9]),['r',0,0,290,.8,'#6a7080',1],['r',0,146,290,.8,'#5a5f6c',1],...rep(5,i=>[['e',14+i*56,16,1.6,1.6,'#6a7080',1],['e',50+i*56,16,1.6,1.6,'#6a7080',1],['e',14+i*56,134,1.6,1.6,'#6a7080',1],['e',50+i*56,134,1.6,1.6,'#6a7080',1]])])];

/* ================= la carta: un cristal de siete caras que gira de verdad ================= */
const TC=['#0c3442','#17647a','#2fa6c4','#7fe4f8','#d8fbff'],TR=['#3a0a16','#7a1830','#c8324e','#ff6a84','#ffd0d8'],TA=['#101820','#1c2a34','#2a3c48','#3e5462','#5a7482'];
function gema(g,cx,cy,rad,ang,o={}){const N=7,V=[],top=[0,-1.3*rad,0],bot=[0,1.7*rad,0],F=[],Lz=[-.5,-.62,.6];
 for(let i=0;i<N;i++){const a=ang+i/N*6.283;V.push([Math.cos(a)*rad,(i%2?-.1:.08)*rad,Math.sin(a)*rad])}
 for(let i=0;i<N;i++){const a=V[i],b=V[(i+1)%N];for(const ap of[top,bot]){const c=[(a[0]+b[0]+ap[0])/3,(a[1]+b[1]+ap[1])/3,(a[2]+b[2]+ap[2])/3],l=Math.hypot(...c)||1;
   F.push({p:[a,b,ap],z:c[2],s:(c[0]*Lz[0]+c[1]*Lz[1]+c[2]*Lz[2])/l,i,c})}}
 F.sort((a,b)=>a.z-b.z);const enc=o.enc??1;/* 0 = cristal apagado, 1 = encendido */
 for(const q of F){const front=q.z>0,roja=q.i===(o.roja??0)&&o.rojaOn!==0,pal=roja?TR:enc>.5?TC:TA;let k=Math.round(cl(.5+q.s*.75)*3)+(front?1:0);k=cl(k,0,4);
  g.globalAlpha=front?.94:.5;g.fillStyle=pal[front?k:Math.max(0,k-2)];g.beginPath();g.moveTo(cx+q.p[0][0],cy+q.p[0][1]);g.lineTo(cx+q.p[1][0],cy+q.p[1][1]);g.lineTo(cx+q.p[2][0],cy+q.p[2][1]);g.closePath();g.fill();
  if(front){g.globalAlpha=.55;g.strokeStyle=roja?'#ffb0bc':enc>.5?'#c8f6ff':'#5a7482';g.lineWidth=Math.max(.34,rad/90);g.stroke()}}
 g.globalAlpha=1;
 /* contorno oscuro, como el resto de los dibujos del juego */
 if(rad>6){const H=[];for(const v of[top,...V,bot])H.push([cx+v[0],cy+v[1]]);const hull=envolvente(H);g.strokeStyle='#0f0e16';g.lineWidth=Math.max(.67,rad/60);g.beginPath();hull.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.stroke()}
 /* mapa de estrellas dentro del cristal */
 if(o.mapa){const pts=[[-.3,-.5,.1],[.2,-.2,-.3],[-.1,.2,.3],[.35,.5,.1],[-.35,.7,-.2],[.05,.95,.2]].map(([x,y,z])=>{const c=Math.cos(ang*.6),s=Math.sin(ang*.6);return[cx+(x*c-z*s)*rad,cy+y*rad]});
  g.globalAlpha=.75*o.mapa;g.strokeStyle='#eafcff';g.lineWidth=.5;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.fillStyle='#ffffff';for(const[x,y]of pts)g.fillRect(x-.67,y-.67,1.34,1.34);g.globalAlpha=1}}
function envolvente(P){P=[...P].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];
 for(const p of P){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of[...P].reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}
 return[...lo.slice(0,-1),...up.slice(0,-1)]}

/* ================= sonido propio de la prueba ================= */
function nota(fr,t0,dur,vol=.07,tipo='sine'){if(!AC||!BUS||!OPC.sonido)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+t0;o.type=tipo;o.frequency.value=fr;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol*OPC.sonido*1.6,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(BUS.sfx);g.connect(BUS.rev);o.start(t);o.stop(t+dur+.05)}
const motivo=(v=.07)=>{nota(1318.5,0,.9,v);nota(1760,.16,.9,v);nota(2637,.32,1.6,v)};
const golpe=(v=.2)=>{nota(70,0,.5,v,'triangle');nota(46,0,.7,v,'sine')};

/* ================= la cinemática ================= */
function cinematicaA1(cb,opc={}){
 audio();const cap=P.cap.id,CAP=CAPITANES[cap],fem=!!CAP.fem,tA=P.trip[0].id,tB=(P.trip[1]||P.trip[0]).id,vozT=id=>['rook','ondo','ixa','brask'].includes(id)?id:'brask';
 const[c,x]=cv2(W,H);c.className='cine-trans';JUEGO.appendChild(c);const escPrev=escena;escena='transicion';
 const[F,f]=cv2(FW,FH),[L,l]=cv2(FW,FH);
 const btn=document.createElement('button');btn.className='sec saltar-cine';btn.textContent='Saltar ▸';btn.style.top='calc(1.2cqw + 40px)';JUEGO.appendChild(btn);
 const cartel=tx=>{x.fillStyle='#000';x.fillRect(0,0,W,H);x.textAlign='center';x.font='8px Silkscreen';x.fillStyle='#4a5260';x.fillText(tx,W/2,H/2)};cartel('PREPARANDO LA PELÍCULA…');

 const A={},est=Array.from({length:260},()=>({x:Math.random()*FW,y:Math.random()*FH,z:.3+Math.random()*1.4}));
 const pon=(im,X,Y,flip)=>{X=Math.round(X*3)/3;Y=Math.round(Y*3)/3;if(flip){f.save();f.translate(X+im.width,Y);f.scale(-1,1);f.drawImage(im,0,0);f.restore()}else f.drawImage(im,X,Y)};
 const estrellas=(t,v,x0=0,y0=0,w=FW,h=FH)=>{for(const s of est){const X=x0+((s.x-t*v*s.z)%w+w)%w,Y=y0+s.y%h;f.fillStyle=s.z>1.3?'#dfe4f3':s.z>.8?'#6a76a0':'#2e3452';const d=s.z>1.45?.67:.34;f.fillRect(Math.round(X*3)/3,Math.round(Y*3)/3,d,d)}};
 function luz(osc,luces){l.clearRect(0,0,FW,FH);l.globalCompositeOperation='source-over';l.fillStyle=`rgba(4,5,10,${osc})`;l.fillRect(0,0,FW,FH);l.globalCompositeOperation='destination-out';
  for(const q of luces){if(!(q.r>0))continue;const g=l.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r);g.addColorStop(0,`rgba(0,0,0,${q.f??1})`);g.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=g;l.fillRect(q.x-q.r,q.y-q.r,q.r*2,q.r*2)}
  l.globalCompositeOperation='source-over';f.drawImage(L,0,0);f.save();f.globalCompositeOperation='lighter';
  for(const q of luces)if(q.col&&q.r>0){const g=f.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r*.8);g.addColorStop(0,q.col);g.addColorStop(1,'rgba(0,0,0,0)');f.globalAlpha=q.a??.35;f.fillStyle=g;f.fillRect(q.x-q.r,q.y-q.r,q.r*2,q.r*2)}f.restore()}
 const cono=(ox,oy,a,ab,Lg,col)=>{f.fillStyle=col;f.beginPath();f.moveTo(ox,oy);f.lineTo(ox+Math.cos(a-ab)*Lg,oy+Math.sin(a-ab)*Lg);f.lineTo(ox+Math.cos(a+ab)*Lg,oy+Math.sin(a+ab)*Lg);f.fill()};
 const andar=(t,v)=>(t*v|0)%2;let pasoT=0;const pasos=(t,cada,vol)=>{if(t-pasoT>cada||t<pasoT){pasoT=t;if(AC&&BUS&&OPC.sonido)PASO.metal(BUS.sfx,AC.currentTime+.01,vol)}};
 const alarma={on:0,ult:-9};const sonarAlarma=t=>{if(alarma.on&&(t-alarma.ult>1.1||t<alarma.ult)){alarma.ult=t;sfx('alarma')}};
 const luzAlarma=(t,cx,cy,k=1)=>{const a=t*3.2;cono(cx,cy,a,.35,800,`rgba(255,40,30,${.12*k})`);f.fillStyle=`rgba(255,30,30,${(.05+Math.max(0,Math.sin(t*6.4))*.1)*k})`;f.fillRect(0,0,FW,FH)};
 const humo=Array.from({length:9},(_,i)=>({x:Math.random()*FW,y:40+Math.random()*90,r:30+Math.random()*40,v:4+Math.random()*6,p:i}));
 let sacude=0;

 /* ---------- recursos ---------- */
 const capA=k=>SOB(capArte(cap,k));
 const pasosPrep=[
  ()=>{A.cap=[0,1].map(k=>spr2(capA(k),28,36,2));A.capCoge=spr2([...capA(0),['l',19,15,29,16,2.4,'#2a2028'],['e',30,16,1.8,1.7,'#d49a6a']],34,36,2);A.cap3=[0,1].map(k=>spr2(capA(k),28,36,3))},
  ()=>{A.capCara=spr2(capA(0),28,19,13);const a=spr2(capA(0),28,36,6),b=spr2(capA(0),28,36,6,true);A.sil=vContraluz(a,b,'#ffb35a')},
  ()=>{A.pir=[0,1].map(k=>spr2(SOB(PIR(k)),29,35,2));A.pirN=[0,1].map(k=>spr2(SOB(sinEspada(PIR(k))),29,35,2));A.pirS=[0,1].map(k=>oscuro(spr2(SOB(PIR(k)),29,35,4),.9));A.guardia=spr2([...SOB(PIR(0)),['l',4,22,4,27,.6,'#5a4a3a'],['r',2,27,5,5,'#3a3030'],['r',2.8,28,3.4,3.4,'#ffd34d',{glow:1}]],29,35,2)},
  ()=>{A.ojo=[0,1].map(k=>spr2(SOB(OJO(k)),60,72,2.2));A.ojoG=spr2(SOB(OJO(0)),60,72,3.4)},
  ()=>{A.triA=[0,1].map(k=>spr2(artTrip(tA,k),31,35,2));A.triB=[0,1].map(k=>spr2(artTrip(tB,k),31,35,2));A.triA3=[0,1].map(k=>spr2(artTrip(tA,k),31,35,3));A.triB3=[0,1].map(k=>spr2(artTrip(tB,k),31,35,3))},
  ()=>{A.bgEsp=fondo('espacio');A.garfio=raster(442,236,garfioP())},
  ()=>{const cz=c2=>girar(raster(33,30,SC(CAZA(c2),.84)),-Math.PI/2);A.caz=cz();A.cazL=girar(raster(33,30,SC(CAZA(),.84)),Math.PI/2);A.patr=girar(oscuro(raster(160,140,SCN(CAZA('#3a7a72',1),4)),.55),-Math.PI/2)},
  ()=>{const d=SHIPS.find(s=>s.id===P.nave.id)||SHIPS[0],nv=shipP(P.nave.up,d,P.nave.salas),[w,h]=tamNave(d);A.nave=girar(raster(Math.ceil(w*2.5),Math.ceil(h*2.5),SCN(nv,2.5)),-Math.PI/2);A.caja=raster(20,16,CRATE)},
  ()=>{A.cantina=raster(FW,FH,cantinaP());A.mesa=raster(150,68,mesaP())},
  ()=>{A.hangar=raster(FW,FH,hangarP())},
  ()=>{A.pasillo=raster(1280,FH,pasilloP(1280));A.cajas=raster(100,84,cajasP())},
  ()=>{A.camarote=raster(800,FH,camaroteP())},
  ()=>{A.cerr=raster(FW,FH,cerraduraP());A.mano=raster(152,98,manoP())},
  ()=>{A.inter=raster(FW,FH,interP());A.comp=raster(FW,FH,compuertaP());A.hoja=raster(290,176,hojaP())}];

 /* ---------- piezas que se repiten ---------- */
 const Z={can:{pir:[[300,112,0,0],[348,116,1,2],[130,116,0,1.3],[520,118,1,.6],[440,110,0,2.4],[70,122,1,3]],ojo:[222,38]},py:128,cy:128,hy:200,nave:[320,128],ped:[706,148]},p2=k=>A.p2&&A.p2[k];
 function cantina(t,rojo){f.drawImage(A.cantina,-1,-1);const q=rojo?0:1;
  /* piratas del fondo: brindan y ríen */
  for(const[X,Y,fl,ph]of Z.can.pir){const b=q*Math.round(Math.abs(Math.sin(t*7+ph))*2);pon(A.pirN[q&&Math.sin(t*5+ph)>0?1:0],X,Y-b,fl)}
  /* Ojo Rojo, en el centro, con la jarra */
  const ob=q*Math.round(Math.abs(Math.sin(t*9))*2),ox=Z.can.ojo[0],oy=Z.can.ojo[1]-ob;pon(A.ojo[0],ox,oy);
  const jy=rojo?oy+100+Math.min(14,t*30):oy+66-Math.round(Math.abs(Math.sin(t*2.2))*16);f.fillStyle='#0f0e16';f.fillRect(ox-9,jy-1,18,18);f.fillStyle='#b8a880';f.fillRect(ox-8,jy,16,16);f.fillStyle='#e8dcc0';f.fillRect(ox-8,jy,16,2.4);f.fillStyle='#8a7858';f.fillRect(ox-12,jy+4,4,8);
  if(A.mesa){f.drawImage(A.mesa,180,186);f.drawImage(A.mesa,392,198)}if(A.cantinaF)f.drawImage(A.cantinaF,-1,-1);
  for(const h of humo){const X=((h.x+t*h.v)%(FW+160))-80;f.globalAlpha=.05;f.fillStyle=rojo?'#ffb0a0':'#e8d8c0';f.beginPath();f.ellipse(X,h.y+Math.sin(t*.4+h.p)*6,h.r,h.r*.4,0,0,6.283);f.fill()}f.globalAlpha=1;
  return[ox+23.2*2.2+1,oy+14*2.2+1]}
 function camarote(cam){f.drawImage(A.camarote,-1-cam,-1);if(A.pedestal)f.drawImage(A.pedestal,Z.ped[0]-5-cam,Z.ped[1]-1)}
 function ojoDeBuey(t,cam){if(p2('camarote'))return;f.save();f.beginPath();f.arc(590-cam,104,40,0,6.283);f.clip();estrellas(t,3,550-cam,64,82,82);f.restore()}
 function velaYFarol(t,cam){if(p2('camarote'))return;const fl=Math.sin(t*17)*.6+Math.sin(t*7.3)*.4;f.fillStyle='#ffd34d';f.fillRect(411-cam,149-fl,3,5+fl);f.fillStyle='#fff6d0';f.fillRect(412-cam,151-fl,1,3)}

 /* ---------- planos ---------- */
 const PLANOS=[
  /* P01 · cartón de título */
  {n:'P01 · Cartón de título',dur:4.4,musica:0,ton:[[.7,()=>motivo(.03)],[1.6,()=>motivo(.05)]],dib:t=>{f.fillStyle='#000';f.fillRect(0,0,FW,FH);
    const lat=Math.max(0,Math.sin((t-.5)*3.5))*(t>.5&&t<2.3?1:0),vivo=t<3.9?1:1-(t-3.9)/.4;f.save();f.globalCompositeOperation='lighter';const g=f.createRadialGradient(FW/2,96,0,FW/2,96,26+lat*30);g.addColorStop(0,`rgba(92,225,255,${(.35+lat*.6)*vivo})`);g.addColorStop(1,'rgba(0,0,0,0)');f.fillStyle=g;f.fillRect(FW/2-60,36,120,120);f.restore();
    f.fillStyle=`rgba(220,250,255,${vivo})`;f.fillRect(FW/2-.67,96-.67,1.34,1.34);
    f.globalAlpha=ease((t-1.4)/.7)*(1-ease((t-3.3)/.6));f.textAlign='center';f.font='7px Silkscreen';f.fillStyle='#6cc8dc';f.fillText('PRÓLOGO',FW/2,150);f.font='26px "Jersey 10"';f.fillStyle='#e8eef2';f.fillText('La huida de Puerto Garfio',FW/2,176);f.globalAlpha=1}},

  /* P02 · Puerto Garfio desde fuera: travelling lateral, la patrulla tapa la cámara */
  {n:'P02 · Puerto Garfio',dur:8,voz:['narr1',.6,'voz'],musica:1,dib:t=>{const pan=t*7,gx=150-pan,gy=22;if(p2('garfio'))f.drawImage(A.garfio2,-1-t*7,-1);else{f.drawImage(A.bgEsp,pan*.25,40,FW,FH,0,0,FW,FH);estrellas(t,2.2);
    for(const[ox,oy,ph]of[[gx+134,gy+14,0],[gx+286,gy+20,1.7]]){const a=Math.sin(t*.55+ph)*.6-1.57;cono(ox,oy,a,.11,420,'rgba(255,236,170,.06)');cono(ox,oy,a,.04,420,'rgba(255,240,190,.09)')}
    f.drawImage(A.garfio,gx,gy);
    pon(A.cazL,gx+396,gy+92);pon(A.cazL,gx+2,gy+158);pon(A.caz,gx+46,gy+196);
    if((t*2|0)%2){f.fillStyle='#ff4d4d';f.fillRect(gx+209,gy-3,3,3)}
    for(let i=0;i<5;i++)if(Math.sin(t*3+i*2.1)>.92){f.fillStyle='#0c0a10';f.fillRect(gx+176+i*18,gy+50,3,2.4)}
    /* resplandor del hangar y balizas */
    f.save();f.globalCompositeOperation='lighter';let g=f.createRadialGradient(gx+214,gy+152,0,gx+214,gy+152,70);g.addColorStop(0,'rgba(255,150,60,.28)');g.addColorStop(1,'rgba(0,0,0,0)');f.fillStyle=g;f.fillRect(gx+130,gy+90,170,130);f.restore()}
    /* patrulla lejana y, en primer término, otra que cruza y tapa la imagen */
    const px=-40+t*52;pon(A.caz,px,214+Math.sin(t)*3);f.fillStyle='rgba(127,216,255,.8)';f.fillRect(px-5,214+Math.sin(t)*3+17,5,2);
    const k=(t-4.6)/1.05;if(k>0&&k<1){const X=-260+k*1100,Y=60+k*30;pon(A.patr,X,Y);f.fillStyle='rgba(127,216,255,.7)';f.fillRect(X-70,Y+104,80,6);f.fillRect(X-70,Y+124,80,6)}
    luz(p2('garfio')?.22:.3,[{x:gx+214,y:gy+110,r:330},{x:FW/2,y:FH/2,r:420,f:.5}])},son:[[4.5,'caza']]},

  /* P03 · la cantina: Ojo Rojo de fiesta. La cámara entra entre dos piratas de espaldas */
  {n:'P03 · La cantina',dur:7,musica:1,dib:t=>{const[ex,ey]=cantina(t,0),k=ease(t/6.5);
    pon(A.pirS[andar(t,3)],-30-k*46,150);pon(A.pirS[andar(t+.5,3)],FW-86+k*46,146,1);
    if(A.cantinaF)luz(.2,[{x:320,y:150,r:380,f:.9},...FAROLES.map(([X,Y],i)=>({x:X,y:Y+10,r:62+Math.sin(t*9+i*2)*3,col:'rgba(255,170,80,.75)',a:.5})),{x:ex,y:ey,r:16+k*10,col:'rgba(255,60,70,.9)',a:.9}]);
    else if(p2('cantina'))luz(.42,[{x:320,y:150,r:330,f:.95},{x:ex,y:ey,r:16+k*10,col:'rgba(255,60,70,.9)',a:.9}]);else luz(.5,[{x:150,y:60,r:120,col:'rgba(255,200,120,.55)',a:.5},{x:320,y:60,r:130,col:'rgba(255,200,120,.55)',a:.5},{x:490,y:60,r:120,col:'rgba(255,200,120,.55)',a:.5},{x:290,y:150,r:150,f:.8},{x:ex,y:ey,r:16+k*10,col:'rgba(255,60,70,.9)',a:.9}])},
   ton:[[.1,()=>{for(let i=0;i<7;i++)nota([196,247,294,330,392,330,294][i],.2+i*.42,.38,.05,'triangle')}]]},

  /* P04 · el hangar: tu carguero amarrado; la tripulación espera en la escotilla */
  {n:'P04 · El hangar',dur:8.6,voz:['narr2',.5,'voz'],musica:1,dib:t=>{const cam=ease((t-5.2)/3)*26;f.save();f.translate(-cam,0);f.drawImage(A.hangar,-1,-1);const h2=p2('hangar'),hy=Z.hy;
    if(!h2){f.save();f.beginPath();f.rect(202,46,236,96);f.clip();estrellas(t,1.2,202,46,236,96);f.restore()}
    /* cadenas de las grúas */
    if(!h2)for(const[X,Y,ph,lg]of[[274,63,0,36],[376,77,1.4,24]]){const sw=Math.sin(t*.9+ph)*3;f.strokeStyle='#8a7a5a';f.lineWidth=1;f.beginPath();f.moveTo(X,Y);f.lineTo(X+sw,Y+lg);f.stroke();f.fillStyle='#4c4f58';f.fillRect(X+sw-3,Y+lg,6,5)}
    const nx=Z.nave[0]-A.nave.width/2+Math.sin(t*.5)*1,ny=Z.nave[1]-A.nave.height/2;pon(A.nave,nx,ny);
    /* tus dos tripulantes, agachados junto a la escotilla */
    f.save();f.beginPath();f.rect(0,0,FW+40,hy-14);f.clip();pon(oscA[0],392,hy-50+Math.round(Math.sin(t*1.3)*1));pon(oscB[0],420,hy-46+Math.round(Math.sin(t*1.1+1)*1),1);f.restore();
    f.drawImage(A.caja,372,hy-30,34,27);f.drawImage(A.caja,444,hy-28,30,24);
    /* piratas cargando cajas */
    for(let i=0;i<3;i++){const q=((t*.075+i*.33)%1),X=-60+q*760,fr=andar(t,5+i);pon(A.pirN[fr],X,hy+i*4);f.drawImage(A.caja,X+34,hy+22+i*4,24,19)}
    f.restore();
    if(h2)luz(.4,[{x:320-cam,y:140,r:360,f:.9},{x:420-cam,y:hy-36,r:46+cam*1.4,f:.5}]);else luz(.58,[{x:150-cam,y:66,r:150,col:'rgba(255,200,120,.5)'},{x:480-cam,y:80,r:150,col:'rgba(255,200,120,.5)'},{x:320-cam,y:130,r:190,f:.75},{x:320-cam,y:60,r:120,col:'rgba(120,160,255,.3)'},{x:420-cam,y:164,r:46+cam*1.4,f:.5}])}},

  /* P05 · el pasillo: el guardia bosteza; el capitán aguanta la respiración tras las cajas */
  {n:'P05 · El pasillo',dur:9.4,voz:['guardia1',1,'guardia'],musica:1,dib:t=>{const cam=60;f.drawImage(A.pasillo,-1-cam,-1);
    const gira=t>5.4,gx=470+Math.max(0,t-5.9)*44;const py=Z.py;if(gira)pon(A.pir[andar(t,5)],gx,py);else pon(A.guardia,gx,py+Math.round(Math.sin(t*1.4)*1),1);
    const quieto=t>2.6&&t<6.3,cx=t<2.6?-60+t*96:t<6.3?190:190+(t-6.3)*96;pon(A.cap[quieto?0:andar(t,5)],cx,py+(quieto?6:0));if(!quieto)pasos(t,.3,.5);
    f.drawImage(A.cajas,214,py-12);
    const fx=gira?gx+52:gx+6;luz(.84,[{x:fx,y:py+58,r:gira?110:118,col:'rgba(255,210,110,.6)',a:.5},...(p2('pasillo')?[{x:320,y:120,r:300,f:.3}]:[{x:114-cam+60,y:78,r:50,col:'rgba(255,60,60,.35)'},{x:434-cam+60,y:78,r:50,col:'rgba(255,60,60,.35)'}]),{x:cx+28,y:py+36,r:quieto?26:38,f:.55}])}},

  /* P06 · la cerradura */
  {n:'P06 · La cerradura',dur:4.2,musica:1,son:[[2.2,'click'],[2.7,'puerta']],ton:[[2.9,()=>motivo(.08)]],dib:t=>{const ab=ease((t-2.7)/1.3)*230;
    const g=f.createLinearGradient(FW-ab,0,FW,0);g.addColorStop(0,'#bff4ff');g.addColorStop(.5,'#5ce1ff');g.addColorStop(1,'#0c3442');f.fillStyle=g;f.fillRect(0,0,FW,FH);
    f.drawImage(A.cerr,-1-ab,-1);
    if(t<2.9){const j=t<2.2?Math.sin(t*23)*1.4:0,r=t<2.2?0:ease((t-2.2)/.5);pon(A.mano,(p2('cerradura')?Z.mano[0]:314)+j+r*90-ab*.4,(p2('cerradura')?Z.mano[1]:170)+Math.abs(j)*.6+r*70)}
    luz(.5,[{x:320-ab,y:130,r:200,f:.9},{x:FW-ab*.5,y:FH/2,r:ab*1.3,col:'rgba(92,225,255,.7)',a:.6}])}},

  /* P07 · el camarote: travelling que acompaña al capitán hasta el pedestal */
  {n:'P07 · El camarote',dur:7.4,musica:1,ton:[[1.5,()=>motivo(.04)],[4,()=>motivo(.06)],[6,()=>motivo(.08)]],dib:t=>{const cx=Math.min(650,6+t*98),parado=cx>=650,cam=cl(cx-250,0,160);camarote(cam);ojoDeBuey(t,cam);velaYFarol(t,cam);const dy=Z.cy-128,c2=p2('camarote');
    pon(A.cap[parado?0:andar(t,5)],cx-cam,128+dy);if(!parado)pasos(t,.32,.5);
    const gl=.5+Math.sin(t*4)*.5;gema(f,726-cam,128+dy,9,t*.8,{});
    luz(c2?.62:.74,[...(c2?[{x:320,y:130,r:340,f:.55}]:[{x:412-cam,y:150,r:92,col:'rgba(255,190,90,.6)',a:.5},{x:430-cam,y:70,r:70,col:'rgba(255,200,120,.5)',a:.4},{x:590-cam,y:104,r:70,col:'rgba(120,140,255,.3)'},{x:14-cam,y:150,r:t<1.6?80:0}]),{x:726-cam,y:134+dy,r:120+gl*12,col:'rgba(92,225,255,.65)',a:.55},{x:cx-cam+28,y:160+dy,r:34,f:.45}])}},

  /* P08 · la Carta del Vacío: siete caras, una encendida en rojo */
  {n:'P08 · La Carta del Vacío',dur:8,voz:['narr3',.6,'voz'],musica:1,son:[[.1,'escudo']],dib:t=>{f.fillStyle='#04060a';f.fillRect(0,0,FW,FH);const cx=FW/2,cy=130+Math.sin(t*1.5)*3,gl=.5+Math.sin(t*3)*.5;
    f.save();f.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const a=i/12*6.283+t*.2;cono(cx,cy,a,.07,400,'rgba(92,225,255,.055)')}f.restore();
    luz(.5,[{x:cx,y:cy,r:190+gl*16,col:'rgba(92,225,255,.6)',a:.4}]);
    gema(f,cx,cy,66,t*.55,{mapa:ease((t-1)/2)});
    for(let i=0;i<40;i++){const k=(t*.22+i/40)%1,a=i*2.4,X=cx+Math.cos(a)*(50+k*120),Y=cy-k*130+Math.sin(a)*20;f.fillStyle='#9ff0ff';f.globalAlpha=(1-k)*.8;f.fillRect(X,Y,i%4?.34:.67,i%4?.34:.67)}f.globalAlpha=1}},

  /* P09 · primer plano del capitán, iluminado por la carta */
  {n:'P09 · El capitán',dur:3,voz:['cap1_'+cap,.6,'cap'],musica:1,dib:t=>{f.fillStyle='#05060a';f.fillRect(0,0,FW,FH);pon(A.capCara,FW/2-A.capCara.width/2+6,30+Math.sin(t*1.3)*.8);
    const gl=.5+Math.sin(t*3)*.5;luz(.6,[{x:FW/2+90,y:310,r:300+gl*14,col:'rgba(92,225,255,.7)',a:.55},{x:FW/2,y:130,r:170,f:.7}])}},

  /* P10 · coge la carta: la luz se va con ella, silencio, y salta la alarma */
  {n:'P10 · Coge la carta',dur:4.4,musica:2,mudo:[0,2.5],son:[[2.2,'click'],[2.5,'alarma']],dib:t=>{const cam=160;camarote(cam);ojoDeBuey(t,cam);velaYFarol(t,cam);const coge=t>.5,k=ease((t-.5)/.45),guarda=ease((t-1.1)/.4),dy=Z.cy-128,c2=p2('camarote');
    pon(coge&&t<1.6?A.capCoge:A.cap[0],650-cam,128+dy);
    const hund=t>2.2?3:0;if(hund&&!c2){f.fillStyle='#120d10';f.fillRect(704-cam,146,44,3)}
    const gx=lerp(726,708,k)-cam,gy=lerp(128,158,k)+dy;if(guarda<1)gema(f,gx,gy,9*(1-guarda*.5),t*.8,{});
    if(t>2.5){alarma.on=1;luzAlarma(t,FW/2,20)}
    luz(lerp(.72,.93,guarda)-(t>2.5?.22:0),[...(c2?[{x:320,y:130,r:340,f:.5*(1-guarda*.7)}]:[{x:412-cam,y:150,r:92*(1-guarda*.5),col:'rgba(255,190,90,.6)',a:.5},{x:590-cam,y:104,r:70,col:'rgba(120,140,255,.3)'}]),{x:gx,y:gy,r:120*(1-guarda),col:'rgba(92,225,255,.65)',a:.55*(1-guarda)},{x:FW/2,y:20,r:t>2.5?300:0,col:'rgba(255,40,30,.4)',a:.45}])}},

  /* P11 · la cantina se calla */
  {n:'P11 · La cantina se calla',dur:3,musica:2,dib:t=>{const[ex,ey]=cantina(t,1);luzAlarma(t+1,FW/2,10,1.3);
    luz(p2('cantina')?.5:.6,[{x:320,y:130,r:p2('cantina')?330:260,f:p2('cantina')?.9:.7},{x:ex,y:ey,r:26-Math.min(12,t*8),col:'rgba(255,40,50,1)',a:1},{x:320,y:20,r:300,col:'rgba(255,40,30,.4)',a:.4}])}},

  /* P12 · Ojo Rojo por el intercomunicador */
  {n:'P12 · El intercomunicador',dur:5,voz:['ojo',.2,'ojo'],musica:2,dib:t=>{f.drawImage(A.inter,-1,-1);const golpeT=t-3.9,sx=(Math.random()-.5)*(golpeT>0&&golpeT<.3?10:2),sy=(Math.random()-.5)*2;
    f.save();f.beginPath();f.rect(160,42,320,178);f.clip();
    if(golpeT<.12){const z=golpeT>0?1+golpeT*4:1;f.save();f.translate(320+sx,150+sy+Math.sin(t*14)*1.2);f.scale(z,z);f.drawImage(A.ojoG,-A.ojoG.width/2+10,-112);f.restore();
     f.globalCompositeOperation='source-atop';f.fillStyle='rgba(255,60,60,.2)';f.fillRect(160,42,320,178);f.globalCompositeOperation='source-over'}
    else{for(let i=0;i<900;i++){const v=Math.random()*200|0;f.fillStyle=`rgb(${v},${v*.9|0},${v*.9|0})`;f.fillRect(160+Math.random()*320,42+Math.random()*178,2+Math.random()*5,.67)}}
    for(let y=42;y<220;y+=2){f.fillStyle='rgba(0,0,0,.22)';f.fillRect(160,y,320,.67)}if(Math.random()<.1){f.fillStyle='rgba(255,255,255,.1)';f.fillRect(160,42+Math.random()*170,320,6)}
    f.restore();luzAlarma(t+3,FW/2,10);luz(.5,[{x:320,y:130,r:230,col:'rgba(255,70,60,.45)',a:.35},{x:320,y:130,r:340,f:.6}])},son:[[3.9,'golpeM'],[4,'ruidoTV']]},

  /* P13 · la huida por el pasillo */
  {n:'P13 · La huida',dur:13,voz:[['trip1_'+vozT(tA)+'_'+(fem?'f':'m'),.4,'tripA'],['guardia2_'+(fem?'f':'m'),4.8,'guardia'],['trip2_'+vozT(tB),8.6,'tripB']],musica:3,dib:t=>{
    const fin=cl((t-10.2)/2.4),u=Math.max(0,t-10.2),uf=Math.min(u,2.4),camX=Math.min(t,10.2)*210+210*uf-147*uf*uf/4.8+63*(u-uf),cam=((camX%1280)+1280)%1280;
    f.drawImage(A.pasillo,-1-cam,-1);f.drawImage(A.pasillo,-1-cam+1280,-1);
    const b=Math.abs(Math.sin(t*14))*3,fr=andar(t,10),px=300+fin*110,ty=Z.py;
    /* la compuerta del fondo y el segundo tripulante esperando */
    if(t>9.6){const dx=FW+60-ease((t-9.6)/2.6)*200;f.fillStyle='#0b0a10';f.fillRect(dx,40,70,160);f.fillStyle='#4c4f58';f.fillRect(dx-8,30,10,172);f.fillRect(dx-8,30,90,10);for(let i=0;i<8;i++){f.fillStyle=i%2?'#c9a227':'#1a1a1a';f.fillRect(dx-8,40+i*20,10,10)}pon(A.triB[andar(t,4)],dx-70,ty)}
    /* estela de la carta */
    f.save();f.globalCompositeOperation='lighter';for(let i=1;i<9;i++){f.fillStyle=`rgba(92,225,255,${.2*(1-i/9)})`;f.fillRect(px+10-i*13,ty+30-b+Math.sin(t*14-i*.7)*3,13,5)}f.restore();
    if(t>.2)pon(A.triA[fr],px+86,ty-b);pon(A.cap[fr],px,ty-b);pasos(t,.18,.8);
    if(t>3.6){const k=cl((t-3.6)/1.5);for(let g=0;g<5;g++){if(g>2&&t<7)continue;pon(A.pir[(fr+g)%2],-90+g*-34+k*150+Math.sin(t*3+g)*8,ty-Math.abs(Math.sin(t*14+g))*3+(g%2)*4)}
     /* disparos que rebotan */
     if(Math.sin(t*9.1)>.86){const y=120+Math.sin(t*40)*40;f.strokeStyle='#ffd34d';f.lineWidth=1.34;f.beginPath();f.moveTo(80,y);f.lineTo(FW,y-30+Math.sin(t*77)*60);f.stroke();if(!disp.on){disp.on=1;sfx('pistola');sacude=.12}}else disp.on=0}
    luzAlarma(t,FW/2,10);luz(.62,[{x:px+60,y:ty+42,r:150,f:.9},{x:px+20,y:ty+32,r:70,col:'rgba(92,225,255,.6)',a:.5},{x:160,y:78,r:60,col:'rgba(255,60,60,.4)'},{x:480,y:78,r:60,col:'rgba(255,60,60,.4)'}])}},

  /* P14 · la compuerta */
  {n:'P14 · La compuerta',dur:4.2,musica:3,mudo:[1.15,9],son:[[1.12,'explosion'],[2,'golpeB'],[2.5,'golpeB'],[2.9,'golpeB'],[3.4,'golpeB']],ton:[[1.12,()=>golpe(.3)]],dib:t=>{f.drawImage(A.comp,-1,-1);
    /* al otro lado, el pasillo en rojo */
    if(t<1.2){f.fillStyle='rgba(120,20,20,.5)';f.fillRect(176,30,290,172);for(let g=0;g<3;g++)pon(A.pir[andar(t+g*.2,10)],250+g*50+t*30,130)}
    const hy=t<.75?-150:lerp(-150,26,cl((t-.75)/.37)**2);f.drawImage(A.hoja,176,hy);
    /* los tres salen rodando por debajo */
    const run=(im,x0,d)=>{const k=cl((t-d)/.75);if(k<=0)return;const X=lerp(240,700,k),Y=lerp(150,172,Math.min(1,k*2));if(X<FW+20)pon(im[andar(t,12)],X,Y-Math.abs(Math.sin(t*16))*4)};
    run(A.triA3,0,0);run(A.cap3,0,.14);run(A.triB3,0,.28);
    if(t>1.12&&!comp.on){comp.on=1;sacude=.5}
    if(t>1.12)for(let i=0;i<14;i++){const k=cl((t-1.12)/1.3),a=i*.9;f.fillStyle=`rgba(180,170,160,${.4*(1-k)})`;f.beginPath();f.ellipse(200+i*20,206-k*26*(1+(i%3)),10+k*14,5+k*6,0,0,6.283);f.fill()}
    for(const[d,X,Y]of[[2,260,110],[2.5,380,90],[2.9,300,140],[3.4,410,130]])if(t>d){const k=cl((t-d)/.25);f.fillStyle='rgba(10,10,16,.55)';f.beginPath();f.ellipse(X,Y,10,8,0,0,6.283);f.fill();if(k<1){f.fillStyle=`rgba(255,240,200,${.5*(1-k)})`;f.beginPath();f.ellipse(X,Y,14,11,0,0,6.283);f.fill();sacude=Math.max(sacude,.12*(1-k))}}
    luzAlarma(t,FW/2,4,.8);luz(.66,[{x:320,y:120,r:240,f:.8},{x:320,y:116,r:t<1.1?150:0,col:'rgba(255,50,40,.5)',a:.5}])}},

  /* P15 · a contraluz */
  {n:'P15 · A contraluz',dur:5.2,voz:['cap2_'+cap,.9,'cap'],musica:3,ton:[[4.6,()=>golpe(.35)]],dib:t=>{f.fillStyle='#06050a';f.fillRect(0,0,FW,FH);const g=f.createRadialGradient(FW/2,120,10,FW/2,120,300);g.addColorStop(0,'rgba(255,179,90,.4)');g.addColorStop(1,'rgba(0,0,0,0)');f.fillStyle=g;f.fillRect(0,0,FW,FH);
    /* el marco de la puerta de la bodega */
    f.fillStyle='#0a0810';f.fillRect(150,0,24,FH);f.fillRect(466,0,24,FH);f.fillRect(150,0,340,18);
    const sy=FH+6-A.sil.height+Math.round((1-ease(t/1.2))*8);pon(A.sil,FW/2-A.sil.width/2,sy);
    const ap=1-ease((t-.4)/1.4);if(ap>0){f.save();f.globalCompositeOperation='lighter';const q=f.createRadialGradient(FW/2+14,sy+110,0,FW/2+14,sy+110,60*ap+4);q.addColorStop(0,`rgba(92,225,255,${.85*ap})`);q.addColorStop(1,'rgba(0,0,0,0)');f.fillStyle=q;f.fillRect(FW/2-70,sy+30,170,160);f.restore()}
    luzAlarma(t,FW/2,10,.8)}}];

 const disp={on:0},comp={on:0};let oscA,oscB;
 pasosPrep.push(()=>{oscA=A.triA.map(i=>oscuro(i,.55));oscB=A.triB.map(i=>oscuro(i,.55))});
 const O2=!!opc.pintado;
 if(opc.detalle)pasosPrep.push(()=>{A.p2=A.p2||{};A.cantina=raster(FW,FH,cantinaDetP());hornea(A.cantina,LUCES_CANTINA)},()=>{A.cantinaF=raster(FW,FH,cantinaDetF());hornea(A.cantinaF,LUCES_CANTINA);A.mesa=null;A.p2.cantina=1;
   Z.can={pir:[[118,140,0,0],[300,138,1,2],[418,128,0,1.3],[498,126,1,.6],[592,148,1,2.4],[34,150,0,3]],ojo:[226,88]}});
 if(O2)pasosPrep.push(
  async()=>{A.p2={};const c=await fondoPintado('cantina',FW,FH,{fy:.8,osc:.85});if(c){A.cantina=c;A.mesa=null;A.p2.cantina=1;Z.can={pir:[[150,160,0,0],[214,150,1,2],[470,168,0,1.3],[556,160,1,.6],[404,150,0,2.4],[64,172,1,3]],ojo:[262,92]}}},
  async()=>{const c=await fondoPintado('garfio_b',700,FH,{rec:[150,40,907,360]});if(c){A.garfio2=c;A.p2.garfio=1}},
  async()=>{const c=await fondoPintado('hangar',FW,FH,{fy:.8,osc:.9});if(c){A.hangar=c;A.p2.hangar=1;Z.nave=[320,136];Z.hy=196}},
  async()=>{const c=await fondoPintado('pasillo',1280,FH,{fy:.7,espejo:1,osc:.9});if(c){A.pasillo=c;A.p2.pasillo=1;Z.py=164}},
  async()=>{const c=await fondoPintado('camarote',800,FH,{fy:.95,osc:.9});if(c){A.camarote=c;A.p2.camarote=1;Z.cy=180;Z.ped=[706,200];A.pedestal=raster(48,56,[['r',4,0,40,9,GM2],['r',12,9,24,40,GM3],['r',0,47,48,8,GM2],...DT([['r',4,0,40,.8,'#9da0a8',1]])])}},
  async()=>{const c=await fondoPintado('cerradura',FW,FH,{fy:.5,osc:.9});if(c){A.cerr=c;A.p2.cerradura=1;Z.mano=[479,126]}});

 /* ---------- textos y voces ---------- */
 const QUIEN={voz:['','#aab4be'],cap:[CAP.n,'#e0a040'],ojo:['Ojo Rojo · por el intercomunicador','#ff4d6d'],guardia:['Guardia pirata','#c88a6a'],tripA:[P.trip[0].n,'#6cc8dc'],tripB:[(P.trip[1]||P.trip[0]).n,'#6cc8dc']};
 const TEXTO={narr1:'Puerto Garfio. La guarida de Ojo Rojo, el pirata más temido del Cinturón de Kessa.',narr2:'Llevas meses siendo su contramaestre. Esta noche, por fin, te vas… y no piensas irte con las manos vacías.',
  narr3:'La Carta del Vacío. Un cristal que marca la ruta al tesoro del Leviatán.',guardia1:'Otra noche de guardia… y el jefe de juerga en la cantina.',ojo:'¿¡Quién anda en mi camarote!? ¡Que nadie salga del puerto!',
  guardia2_m:'¡Ahí está! ¡Es el contramaestre! ¡Cogedlo!',guardia2_f:'¡Ahí está! ¡Es la contramaestre! ¡Cogedla!'};
 const textoDe=n=>TEXTO[n]||(n.startsWith('cap1')?'Ya es mía.':n.startsWith('cap2')?'Pues abrámonos paso.':n.startsWith('trip1')?(fem?'¡Capitana':'¡Capitán')+', por aquí! Los guardias bajan a la bodega.':'Hay que llegar al puente del carguero y soltar amarras. ¡Ya!');
 PLANOS.forEach(p=>{p.voces=!p.voz?[]:Array.isArray(p.voz[0])?p.voz:[p.voz]});
 const necesarias=[...new Set(PLANOS.flatMap(p=>p.voces.map(v=>v[0])))],VOCES={};

 /* ---------- reproducción ---------- */
 let vivo=1,iP=opc.plano||0,t0=0,activas=[],sonados={},pausaT=opc.t;
 const volM=k=>{if(BUS)BUS.mus.gain.setTargetAtTime(volMus()*VM*k,AC.currentTime,.08)};
 const parar=()=>{for(const s of activas)try{s.parar()}catch(e){}activas=[];volM(1)};
 const cerrar=()=>{if(!vivo)return;vivo=0;parar();MUS.forzado=null;AMB.forzado=null;if(BUS)volumenes();c.remove();btn.remove();removeEventListener('keydown',tecla);escena=escPrev;cb&&cb()};
 const durDe=p=>Math.max(p.dur,...p.voces.map(([n,a])=>a+((VOCES[n]&&VOCES[n].dur)||2.5)+.5));
 const entra=()=>{t0=performance.now();sonados={};pasoT=0;disp.on=0;comp.on=0;const st=$('#estado');if(st&&PLANOS[iP])st.textContent=PLANOS[iP].n};
 const siguiente=()=>{parar();iP++;if(iP>=PLANOS.length){cerrar();return}entra()};
 const tecla=e=>{if(e.key==='Escape'){e.preventDefault();cerrar()}else if([' ','Enter'].includes(e.key)){e.preventDefault();siguiente()}};
 c.addEventListener('pointerdown',siguiente);btn.addEventListener('click',e=>{e.stopPropagation();cerrar()});addEventListener('keydown',tecla);
 window.A1cerrar=cerrar;window.A1ir=(p,t)=>{parar();iP=p;pausaT=t;alarma.on=0;entra()};
 function cuadro(){if(!vivo)return;const p=PLANOS[iP],t=pausaT!=null?pausaT:(performance.now()-t0)/1000,D=durDe(p);
  MUS.intForzado=p.musica;
  if(pausaT==null){
   p.voces.forEach(([n,a],k)=>{if(t>=a&&!sonados['v'+k]){sonados['v'+k]=1;const v=VOCES[n];if(v&&v.dur){activas.push({parar:v.play()});volM(.35);setTimeout(()=>{if(vivo)volM(1)},v.dur*1000)}}});
   (p.son||[]).forEach(([a,s],k)=>{if(t>=a&&!sonados['s'+k]){sonados['s'+k]=1;if(s==='ruidoTV'){for(let i=0;i<6;i++)nota(2000+Math.random()*4000,i*.05,.12,.03,'sawtooth')}else sfx(s)}});
   (p.ton||[]).forEach(([a,fn],k)=>{if(t>=a&&!sonados['t'+k]){sonados['t'+k]=1;fn()}});
   if(p.mudo){const m=t>=p.mudo[0]&&t<p.mudo[1];if(m!==!!sonados.mudo){sonados.mudo=m;volM(m?0:1)}}
   sonarAlarma(t)}
  f.setTransform(R,0,0,R,0,0);f.globalAlpha=1;f.globalCompositeOperation='source-over';
  const sh=sacude>0?[(Math.random()-.5)*sacude*30,(Math.random()-.5)*sacude*30]:[0,0];sacude=Math.max(0,sacude-.03);
  f.save();f.translate(Math.round(sh[0]),Math.round(sh[1]));try{p.dib(t)}catch(e){console.error(p.n,e)}f.restore();
  /* la película a la pantalla, en su banda panorámica, sin ampliar */
  x.fillStyle='#000';x.fillRect(0,0,W,H);x.drawImage(F,0,Y0);
  const hab=p.voces.filter(([n,a])=>t>=a&&t<a+((VOCES[n]&&VOCES[n].dur)||2.5)+.4).pop();
  if(hab){const[n,,q]=hab,[nom,col]=QUIEN[q],txt=textoDe(n);x.textAlign='center';if(nom){x.font='7px Silkscreen';x.fillStyle=col;x.fillText(nom.toUpperCase(),W/2,Y0+FH+11)}
   x.font=(q==='voz'?'italic ':'')+'13px "Jersey 10"';x.fillStyle=q==='voz'?'#aab4be':'#e8eef2';const pal=txt.split(' ');let l1='',l2='';for(const w of pal){if(!l2&&x.measureText(l1+' '+w).width<W-90)l1+=(l1?' ':'')+w;else l2+=(l2?' ':'')+w}
   x.fillText(l1,W/2,Y0+FH+(nom?24:20));if(l2)x.fillText(l2,W/2,Y0+FH+(nom?37:33))}
  if(pausaT==null){const fi=Math.max(0,1-t/.35),fo=Math.max(0,(t-(D-.35))/.35);if(fi||fo){x.globalAlpha=Math.min(1,Math.max(fi,fo));x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}
   if(t>=D){siguiente();if(!vivo)return}}
  requestAnimationFrame(cuadro)}
 /* se preparan los dibujos de uno en uno (para que la página no se quede colgada) y las voces */
 (async()=>{const T0=performance.now();for(let i=0;i<pasosPrep.length;i++){try{await pasosPrep[i]()}catch(e){console.error('recurso',i,e)}cartel('PREPARANDO LA PELÍCULA… '+Math.round((i+1)/pasosPrep.length*100)+' %');await new Promise(r=>setTimeout(r,0));if(!vivo)return}
  window.A1carga=Math.round(performance.now()-T0);
  if(pausaT==null)await Promise.race([Promise.all(necesarias.map(n=>cargarVoz(n).then(v=>{VOCES[n]=v}))),new Promise(r=>setTimeout(r,6000))]);
  if(!vivo)return;MUS.forzado='prologo';MUS.intForzado=0;AMB.forzado='pirata';if(BUS)volM(1);entra();window.A1lista=1;requestAnimationFrame(cuadro)})();
 return PLANOS.map(p=>p.n)}

/* ================= la barra de la prueba ================= */
const partidaDemo=cap=>({cap:{id:cap,vida:20,nivel:1,xp:0},trip:[{id:'rook',n:TRIPS.rook.n,rol:'artillera',ko:0},{id:'ondo',n:TRIPS.ondo.n,rol:'mecanico',ko:0}],sector:1,
 nave:{id:'mula',casco:0,up:{canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},salas:{camarotes:1,esclusa:1,armeria:1,bodega:1,enfermeria:0,puente:1}}});
const NOMBRES=['P01 · Cartón de título','P02 · Puerto Garfio','P03 · La cantina','P04 · El hangar','P05 · El pasillo','P06 · La cerradura','P07 · El camarote','P08 · La Carta del Vacío','P09 · El capitán','P10 · Coge la carta','P11 · La cantina se calla','P12 · El intercomunicador','P13 · La huida','P14 · La compuerta','P15 · A contraluz'];
function lanzar(fn,opc){if(window.A1cerrar)try{window.A1cerrar()}catch(e){}const prev=P;P=partidaDemo($('#selCap').value);if(!SHIPS.find(s=>s.id===P.nave.id))P.nave.id=SHIPS[0].id;OPC.dialogos=true;
 fn(()=>{P=prev;$('#estado').textContent='Fin. Puedes verla otra vez o cambiar de capitán.'},opc)}
let PINT=0;
addEventListener('load',()=>{const sc=$('#selCap'),sp=$('#selPlano');for(const[id,c]of Object.entries(CAPITANES))sc.insertAdjacentHTML('beforeend',`<option value="${id}">${c.n}</option>`);
 sp.insertAdjacentHTML('beforeend','<option value="">(desde el principio)</option>'+NOMBRES.map((n,i)=>`<option value="${i}">${n}</option>`).join(''));
 $('#btnOp1').onclick=()=>{PINT=0;lanzar(cinematicaA1,{plano:+sp.value||0})};$('#btnDet').onclick=()=>{PINT=0;lanzar(cinematicaA1,{plano:2,detalle:1})};$('#btnOp2').onclick=()=>{PINT=1;lanzar(cinematicaA1,{plano:+sp.value||0,pintado:1})};$('#btnAct').onclick=()=>lanzar(cb=>cinematicaPrologo(cb));
 sp.onchange=()=>{if(sp.value!=='')lanzar(cinematicaA1,{plano:+sp.value,pintado:PINT})};
 /* para comprobarla sin tocar nada: a1.html?plano=4&t=3.2&cap=nera enseña ese instante, quieto */
 const q=new URLSearchParams(location.search);if(q.get('cap'))sc.value=q.get('cap');
 if(q.has('plano'))setTimeout(()=>(PINT=q.get('op')==='2'?1:0,lanzar(cinematicaA1,{plano:+q.get('plano'),t:q.has('t')?+q.get('t'):undefined,pintado:PINT,detalle:q.get('op')==='d'?1:0})),300)});
})();
