/* LA SOMBRA DEL LEVIATÁN · intro de presentación (19 s)
   Se dibuja a 640×360 con el píxel del juego: 3 puntos reales por píxel (1920×1080). La trama va en celdas de 2 puntos reales,
   como en las cinemáticas. Usa las piezas del motor: la Carta (CINE.gema), el leviatán (CINE.B.pintaLev), la Mula y los cazas.
   - renderAt(t): pinta el instante t (función pura de t: lo mismo para el mismo t).
   - banda(): sintetiza la música y los efectos, a 48 kHz, con los mismos tiempos (T).
   - introJuego(cb): la intro al abrir el juego (la llama principal.js), con «Pulsa para empezar» y el salto al sello del estudio.
   Diseño: docs/superpowers/specs/2026-12-19-intro-sombra-leviatan-design.md. Grabación a vídeo: herramientas/intro/ (intro.html y grabar.js). */
(()=>{
const{cl,lerp,ease,azar,h2,fbm,ruido,rampa,q,Lam,tinte}=CINE;
const W=640,H=360,DUR=19,C=2/R;/* C: una celda de trama (2 puntos reales) en píxeles lógicos */

/* ================= el guion de tiempos: lo leen la imagen y el sonido ================= */
const T={
 estrella:.6, revela:1.0, amanece:2.6, nave:2.9,
 carta:5.2, motivo:[5.5,5.68,5.86], mapa:6.0, rayo:6.4,
 lev:7.6, canto:7.85,
 cazas:9.6, pasos:[9.74,9.98,10.22], silencio:10.85,
 titulo:11.6, destello:13.05, fundeT:14.85, finT:15.35,
 sello:15.45, posa:16.25, letras:16.5, fin:18.15, negro:18.85};

/* ================= utilidades de píxel ================= */
const HX={},rgb=c=>HX[c]||(HX[c]=[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]);
const bay=(i,j)=>BY[((j&3)<<2)|(i&3)]/16;
const sstep=(a,b,x)=>{const k=cl((x-a)/(b-a));return k*k*(3-2*k)};
/* pinta un lienzo w×h (lógico) celda a celda: fn(X,Y,i,j) → '#rrggbb' | [r,g,b] | null. X,Y: centro de la celda en píxeles lógicos */
function pinta(w,h,fn){const[c,x]=cv2(w,h),Wr=Math.round(w*R),Hr=Math.round(h*R),D=x.getImageData(0,0,Wr,Hr),d=D.data;
 for(let j=0;j*2<Hr;j++)for(let i=0;i*2<Wr;i++){let v=fn((i+.5)*C,(j+.5)*C,i,j);if(!v)continue;if(typeof v==='string')v=rgb(v);
  for(let b=0;b<2;b++)for(let a=0;a<2;a++){const X=i*2+a,Y=j*2+b;if(X>=Wr||Y>=Hr)continue;const k=(Y*Wr+X)*4;d[k]=v[0];d[k+1]=v[1];d[k+2]=v[2];d[k+3]=255}}
 x.putImageData(D,0,0);return c}
/* elige tono de una paleta con trama ordenada entre los dos vecinos */
const tonoP=(P,v,i,j)=>{const n=P.length-1,t=cl(v)*n,k=Math.min(n-1,t|0);return P[(t-k)>bay(i,j)?k+1:k]};

/* fundidos en trama (sin mezclar colores): cubre de negro con densidad k (0 nada, 1 todo) */
const TRAMAS=[];
function trama(n){if(TRAMAS[n])return TRAMAS[n];const c=document.createElement('canvas');c.width=c.height=8;const g=c.getContext('2d');g.fillStyle='#000';
 for(let j=0;j<4;j++)for(let i=0;i<4;i++)if(BY[(j<<2)|i]<n)g.fillRect(i*2,j*2,2,2);const p=f.createPattern(c,'repeat');p.setTransform(new DOMMatrix().scale(1/R));return TRAMAS[n]=p}
const negro=k=>{const n=Math.round(cl(k)*16);if(n<=0)return;f.save();f.setTransform(R,0,0,R,0,0);f.fillStyle=n>=16?'#000':trama(n);f.fillRect(0,0,W,H);f.restore()};

/* brillo: un halo tramado en cuatro escalones, que se suma (luz) */
const BRI={};
function brillo(r,col,a=1){r=Math.max(2,Math.round(r));a=Math.round(cl(a,0,2)*10)/10;const key=r+col+a;if(BRI[key])return BRI[key];const[cr,cg,cb]=rgb(col);
 return BRI[key]=pinta(r*2,r*2,(X,Y,i,j)=>{const d=Math.hypot(X-r,Y-r)/r;if(d>=1)return null;const v=(1-d)*(1-d)*a,L=Math.floor(v*4+bay(i,j))/4;if(L<=0)return null;return[Math.min(255,cr*L),Math.min(255,cg*L),Math.min(255,cb*L)]})}
const luzEn=(x,y,r,col,a=1)=>{if(a<=.04)return;const B=brillo(r,col,a);f.save();f.globalCompositeOperation='lighter';f.drawImage(B,Math.round((x-B.width/2)/C)*C,Math.round((y-B.height/2)/C)*C);f.restore()};
/* destello en cruz, de un punto real de grueso */
const cruz=(x,y,l,col,a=1)=>{if(l<1||a<=0)return;f.save();f.globalCompositeOperation='lighter';f.fillStyle=col;f.globalAlpha=a;const X=Math.round(x/C)*C,Y=Math.round(y/C)*C;
 f.fillRect(X-l,Y,l*2+C,C);f.fillRect(X,Y-l,C,l*2+C);f.globalAlpha=a*.6;f.fillRect(X-l*.4,Y-C,l*.8+C,C*3);f.fillRect(X-C,Y-l*.4,C*3,l*.8+C);f.restore()};
const px=(x,y,col,s=C)=>{f.fillStyle=col;f.fillRect(Math.round(x/C)*C,Math.round(y/C)*C,s,s)};

/* relieve: una forma (dentro(X,Y)) esculpida en la rejilla de trama: canto claro arriba a la izquierda, canto oscuro abajo a la derecha,
   cara con degradado tramado, contorno oscuro y, si se pide, grosor hacia abajo (ext). pal: 5 tonos, de oscuro a claro. */
function relieve(w,h,dentro,pal,o={}){const ni=Math.ceil(w/C),nj=Math.ceil(h/C),M=new Uint8Array(ni*nj),m=(i,j)=>i<0||j<0||i>=ni||j>=nj?0:M[j*ni+i];
 for(let j=0;j<nj;j++)for(let i=0;i<ni;i++)M[j*ni+i]=dentro((i+.5)*C,(j+.5)*C)?1:0;
 const ex=o.ext||0,y0=o.y0??0,y1=o.y1??h,cara=o.cara||((v)=>v);
 return pinta(w,h,(X,Y,i,j)=>{
  if(m(i,j)){const top=!m(i,j-1)||!m(i-1,j),bot=!m(i,j+1)||!m(i+1,j);if(top&&!bot)return pal[4];if(bot&&!top)return pal[1];
   const v=cara(1-(Y-y0)/(y1-y0),X,Y);return tonoP([pal[1],pal[2],pal[3],pal[4]],v,i,j)}
  for(let k=1;k<=ex;k++)if(m(i-k,j-k*1))return k===ex||!m(i-k+1,j-k+1)?(o.extC||'#081018'):(o.extC2||'#0c1826');
  for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(m(i+a,j+b))return o.borde||'#04050a';
  return null})}

/* ================= letras propias: 5×7 con chaflanes ================= */
/* '#' lleno; a,b,c,d: medio cuadro (a arriba-izq, b arriba-der, c abajo-izq, d abajo-der) */
const LET={
 S:['d####','#....','#....','b###c','....#','....#','####a'],
 T:['#####','..#..','..#..','..#..','..#..','..#..','..#..'],
 O:['d###c','#...#','#...#','#...#','#...#','#...#','b###a'],
 L:['#....','#....','#....','#....','#....','#....','b####'],
 E:['d####','#....','#....','####.','#....','#....','b####'],
 N:['#...#','#c..#','##c.#','#b#c#','#.b##','#..b#','#...#'],
 C:['d####','#....','#....','#....','#....','#....','b####'],
 U:['#...#','#...#','#...#','#...#','#...#','#...#','b###a'],
 R:['####c','#...#','#...#','####a','#.b#.','#..b#','#...#'],
 I:['#####','..#..','..#..','..#..','..#..','..#..','#####'],
 G:['d####','#....','#....','#.###','#...#','#...#','b###a'],
 A:['d###c','#...#','#...#','#####','#...#','#...#','#...#'],
 M:['#c.d#','##.##','#b#a#','#.#.#','#...#','#...#','#...#'],
 B:['####c','#...#','#...#','####.','#...#','#...#','####a'],
 D:['####c','#...#','#...#','#...#','#...#','#...#','####a'],
 V:['#...#','#...#','#...#','b#.#a','.#.#.','.b#a.','..#..']};
/* la Á es la A con su tilde encima (la dibuja quien escribe el texto: ver TILDE) */
LET['Á']=LET.A;const TILDE=['...d#','..d#a'];
const enCelda=(ch,u,v)=>ch==='#'||(ch==='a'&&u+v<1)||(ch==='b'&&u>v)||(ch==='c'&&u<v)||(ch==='d'&&u+v>1);
/* ancho de un texto en celdas */
const anchoTxt=s=>{let n=0;for(const ch of s)n+=ch===' '?3:6;return n-1};
const dentroTxt=(s,c,X,Y)=>{if(Y<0||Y>=7*c)return false;let x=0;for(const ch of s){if(ch===' '){x+=3*c;continue}const g=LET[ch],u=(X-x)/c;if(u>=0&&u<5){const cx=u|0,cy=(Y/c)|0;return enCelda(g[cy][cx],u-cx,Y/c-cy)}x+=6*c}return false};

/* ================= recursos (se preparan una vez) ================= */
const A={};let f,F;
const rota90=(im,izq)=>{const[c2,g]=cv2(im.height,im.width);if(izq){g.translate(0,im.width);g.rotate(-Math.PI/2)}else{g.translate(im.height,0);g.rotate(Math.PI/2)}g.drawImage(im,0,0);return c2};
const naveIm=lg=>{const sh=SHIPS.find(s=>s.id==='mula')||SHIPS[0],[w,h]=tamNave(sh),k=lg/h;
 return rota90(raster(Math.ceil(w*k),Math.ceil(h*k),SCN(shipP({canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},sh,{camarotes:1,esclusa:1,armeria:1,bodega:1,enfermeria:0,puente:1}),k)))};
const cazaIm=k=>rota90(raster(Math.ceil(36*k)+1,Math.ceil(33*k)+1,SCN(CAZA(),k)),true);

/* el cielo del primer plano: nebulosa fría con un rincón violeta, más ancha que la pantalla */
const NEB=['#04050c','#070a19','#0b112b','#121c42','#1b2c5a','#284670','#3d6888','#6a9aae'],NEV=['#04050c','#0a0718','#160b2a','#25113b','#38184e','#522462','#743870','#a86682'];
function nebulosa(w,h,sd,PA=NEB,PB=NEV,cor=.42){return pinta(w,h,(X,Y,i,j)=>{const wx=fbm(X*.004+sd,Y*.004)*3,wy=fbm(X*.004,Y*.004+sd+5)*3,n=fbm(X*.0075+wx,Y*.011+wy),
  banda=1-Math.abs((Y-(H*.42+Math.sin(X*.006+sd)*50-X*.06))/150),fil=fbm(X*.03+9,Y*.05+sd)*.5+fbm(X*.08,Y*.11+sd)*.5;
  let v=cl(n*1.25-.5+banda*cor)-(fil>.62?(fil-.62)*1.2:0);v=v*v*1.3;
  const vio=fbm(X*.005+sd*2,Y*.006+20)>.56+Math.sin(X*.01)*.02+(bay(i,j)-.5)*.05;
  return tonoP(vio?PB:PA,cl(v),i,j)})}
const NEC=['#03060a','#050d16','#081624','#0c2234','#123244','#1c4656','#2e6470','#5a9a9e'],NEA=['#03060a','#060a1a','#0a1230','#101a44','#182658','#22366e','#344c88','#5a70a8'];
const NER=['#060308','#0f050d','#1b0915','#2c0e1c','#401524','#561c2a','#742a32','#9a4040'],NEP=['#060308','#0c0614','#160a22','#220e32','#311444','#421c56','#5a2a6a','#844482'];

/* un planeta enorme en penumbra: el borde, la atmósfera y la luz del amanecer (puntos que se encienden por orden desde el sol) */
const PL={cx:400,cy:H+470,r:580};
const SOLA=-1.32;/* ángulo del sol sobre el limbo */
function planeta(){const{cx,cy,r}=PL,y0=cy-r-6,w=W+120,h=H-y0+2,rpN=['#020306','#03050a','#05070e','#080b14','#0b101c'];
 const cuerpo=pinta(w,h,(X,Y,i,j)=>{const x=X-60,y=Y+y0,d=Math.hypot(x-cx,y-cy);if(d>r)return null;
  const yy=(y-cy)/r,b=Math.sin(yy*40+fbm(x*.01,y*.03)*6)*.5+.5,v=.12+b*.1+(fbm(x*.02,y*.05)-.5)*.2;return tonoP(rpN,v,i,j)});
 /* la luz: la atmósfera (fuera del disco) y la media luna (dentro), cada punto con su orden de encendido */
 const pts=[],sx=cx+Math.cos(SOLA)*r,sy=cy+Math.sin(SOLA)*r,AT=['#0e3a4a','#1d6a7c','#3aa6b8','#8ae0ea','#e6fcff'],CR=['#0a1420','#14283a','#244a5c','#3e7488','#7ab4c4'];
 for(let j=Math.floor(y0/C);j*C<H;j++)for(let i=Math.floor(-60/C);i*C<W+60;i++){const x=(i+.5)*C,y=(j+.5)*C,d=Math.hypot(x-cx,y-cy),ang=Math.atan2(y-cy,x-cx),da=Math.abs(ang-SOLA);
  if(da>1.2)continue;const fu=Math.pow(Math.max(0,1-da/1.2),1.6);let col=null;
  if(d>r&&d<r+7){const e=1-(d-r)/7;const v=e*e*fu*1.05;if(v>bay(i,j)*.9)col=tonoP(AT,cl(v*1.3),i,j)}
  else if(d<=r&&d>r-30*fu){const e=1-(r-d)/(30*fu+.01),v=e*e*fu;if(v>bay(i,j)*.7)col=tonoP(CR,cl(v*1.2),i,j)}
  if(col)pts.push([x,y,col,Math.hypot(x-sx,y-sy)])}
 return{cuerpo,y0,pts,sol:[sx,sy]}}

/* estrellas: lejanas (un punto real), cercanas (dos) y algunas con cruz */
function estrellas(n,sd){const rnd=azar(sd),E=[];for(let k=0;k<n;k++){const z=rnd();E.push({x:rnd()*(W+200),y:rnd()*H,z,p:rnd()*6.28,th:rnd(),col:z>.93?'#ffffff':z>.8?'#c8d4ff':z>.55?'#7080b0':z>.3?'#465482':'#2c3456',c:rnd()<.04&&z>.85})}return E}
const pintaEst=(E,t,vel,rev=1,x0=0)=>{for(const s of E){if(s.th>rev)continue;const X=((s.x-x0-t*vel*(.4+s.z))%(W+200)+W+200)%(W+200)-100;if(X<-4||X>W+4)continue;
 const tw=.5+.5*Math.sin(t*(1.3+s.z*2)+s.p);f.fillStyle=s.col;const sz=s.z>.8?C:1/R;f.fillRect(Math.round(X/C)*C,Math.round(s.y/C)*C,sz,sz);if(s.c)cruz(X,s.y,2+tw*3,'#9ab0ff',.35+tw*.3)}};

/* la ruta: una línea de luz de dos puntos de grueso, con brillo tramado a los lados */
function ruta(x0,x1,y,a=1,col='#5ce1ff'){if(x1<=x0)return;const X0=Math.round(x0/C)*C,X1=Math.round(x1/C)*C,Y=Math.round(y/C)*C;f.save();
 f.globalCompositeOperation='lighter';f.globalAlpha=a*.55;f.fillStyle=col;
 for(let k=1;k<=3;k++){f.globalAlpha=a*[0,.32,.16,.07][k];f.fillRect(X0,Y-k*C,X1-X0,C);f.fillRect(X0,Y+k*C,X1-X0,C)}
 f.globalAlpha=a;f.fillStyle='#d8fbff';f.fillRect(X0,Y,X1-X0,C);f.restore()}

/* se prepara por tramos, cediendo el paso entre uno y otro para que la página no se quede colgada */
const pausa=()=>new Promise(r=>setTimeout(r,0));
async function prepara(){
 A.neb=nebulosa(W+160,H,3.7);await pausa();A.pl=planeta();await pausa();A.E1=estrellas(1100,11);A.E2=estrellas(140,23);
 A.mula=CINE.curte(naveIm(40),{pw:14,ph:8,s:6});A.mulaP=naveIm(20);A.mulaS=tinte(A.mula,'#06070e',.62);
 A.cz=[CINE.curte(cazaIm(3.3),{pw:22,ph:12,s:3}),CINE.curte(cazaIm(2.3),{pw:18,ph:10,s:4}),cazaIm(1.6)];await pausa();
 /* el leviatán: un cuerpo inmenso, a contraluz, con el lomo tocado por una luz fría */
 const L=new Lam(1700,H);const lv=CINE.B.pintaLev(L,820,112,1560,340,{col:'#4a5866',vientre:'#5a646c',s:5}),[oex,oey]=lv.ojo,rpL=rampa('#4a5866');A.ojo=[oex,oey];
 /* párpado cerrado sobre el ojo: piel, una ranura oscura y el pliegue de arriba */
 L.zona(oex-16,oey-10,oex+16,oey+10,(X,Y,i,j)=>{const u=(X-oex)/15,v=(Y-oey)/8.5;if(u*u+v*v>1)return null;const rn=Math.abs(Y-oey-u*u*2)<.8;return rn?'#07090e':q(rpL,.42-v*.2+(fbm(X*.2,Y*.2)-.5)*.2+(v<-.55?.12:0),i,j)});
 L.sdeg(0,150,1700,140,'aba',1.1,.55);L.luz([[700,-260,560,1.25,[150,190,255]],[1250,-200,420,.8,[150,190,255]]],.1,{osc:[.55,.3],frio:1.25});A.lev=L.fin();await pausa();
 A.nebC=nebulosa(W+200,H,8.3,NEC,NEA,.3);await pausa();A.nebR=nebulosa(W+520,H,5.1,NER,NEP,.5);await pausa();
 /* el título y el sello */
 /* el título, en dos líneas: «LA SOMBRA DEL» pequeña arriba y «LEVIATÁN» grande debajo, con la tilde encima de la A */
 const c1=6*C,c2=12*C,t1='LA SOMBRA DEL',t2='LEVIATÁN',w1=anchoTxt(t1)*c1,w2=anchoTxt(t2)*c2,tw=Math.max(w1,w2),x1=Math.round((tw-w1)/2/C)*C,x2=Math.round((tw-w2)/2/C)*C,
  y1=0,y2=Math.round((7*c1+12*C+2.6*c2)/C)*C,xA=x2+[...t2].indexOf('Á')*6*c2,
  tilde=(X,Y)=>{const u=(X-xA)/c2,v=(Y-y2)/c2+2.6;if(u<0||u>=5||v<0||v>=2)return false;const cx=u|0,cy=v|0;return enCelda(TILDE[cy][cx],u-cx,v-cy)},
  dentro=(X,Y)=>dentroTxt(t1,c1,X-x1,Y-y1)||dentroTxt(t2,c2,X-x2,Y-y2)||tilde(X,Y),th=y2+7*c2;
 A.tit=relieve(tw+12,th+14,(X,Y)=>dentro(X-4,Y-4),['#04121c','#123c52','#2f7e98','#86d8ec','#f2fdff'],{ext:4,extC:'#03080e',extC2:'#0a2232',
  /* cada línea con su propio degradado y su ranura a media altura */
  cara:(v,X,Y)=>{const g=Y-4<y2-c2?[y1,c1]:[y2,c2],yl=Y-4-g[0],k=1-yl/(7*g[1]);return k*.85+.12+(Math.abs(yl-g[1]*3.5)<C*.9?-.35:0)}});
 A.titW=tw;A.titM=null;
 const cs=4*C,st='SINGLE SEATER GAMES',sw=anchoTxt(st)*cs;
 A.est=relieve(sw+6,7*cs+8,(X,Y)=>dentroTxt(st,cs,X-2,Y-2),['#1a0e06','#6a4a24','#b08a52','#e8cc96','#fff6e2'],{ext:1,y0:2,y1:2+7*cs,extC:'#0a0604'});
 /* el sello: anillo y monoplaza */
 const rr=34,anc=4;
 A.anillo=relieve(rr*2+10,rr*2+10,(X,Y)=>{const d=Math.hypot(X-rr-5,Y-rr-5);return d<rr&&d>rr-anc},['#1a0e06','#6a4a24','#b08a52','#e8cc96','#fff6e2'],{y0:5,y1:5+rr*2});
 /* monoplaza visto de arriba, morro hacia arriba a la derecha: casco en punta, alerones y cabina de una plaza */
 const nav=[[0,-17],[4,-6],[5,2],[12,8],[12,12],[5,10],[3,14],[-3,14],[-5,10],[-12,12],[-12,8],[-5,2],[-4,-6]];
 const rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)],ang=.62,poly=nav.map(([x,y])=>rot(x,y,ang)),cab=[[0,-7],[2,-2],[0,2],[-2,-2]].map(([x,y])=>rot(x,y,ang));
 const pip=(X,Y,P)=>{let s=false;for(let a=0,b=P.length-1;a<P.length;b=a++){const[xa,ya]=P[a],[xb,yb]=P[b];if((ya>Y)!==(yb>Y)&&X<(xb-xa)*(Y-ya)/(yb-ya)+xa)s=!s}return s};
 A.mono=relieve(44,44,(X,Y)=>pip(X-22,Y-22,poly),['#1a0e06','#6a4a24','#b08a52','#e8cc96','#fff6e2'],{y0:4,y1:40});
 A.cab=relieve(44,44,(X,Y)=>pip(X-22,Y-22,cab),['#03101a','#0e3a52','#2a8ab0','#7ad8f2','#e8fbff'],{y0:14,y1:26});
}

/* ================= planos ================= */
const camino=(k,a,b)=>lerp(a,b,k);
function planoVacio(t){/* 0 → 5,2: la estrella, el cielo y el amanecer sobre el planeta; la Mula a contraluz */
 f.fillStyle='#000';f.fillRect(0,0,W,H);
 const rev=sstep(T.revela,T.revela+1.8,t),neb=sstep(1.7,3.6,t),cam=t*5;
 /* nebulosa, que aparece en trama */
 if(neb>0){f.drawImage(A.neb,-Math.round((20+cam)/C)*C,0);negro(1-neb*.92)}
 pintaEst(A.E1,t,3,rev);pintaEst(A.E2,t,7,rev*1.05);
 /* la primera estrella */
 const e0=sstep(T.estrella,T.estrella+.25,t),[ex,ey]=[236-cam*.7,118];
 if(e0>0){px(ex,ey,'#ffffff');luzEn(ex,ey,10,'#8ab4ff',e0*.9);cruz(ex,ey,3+e0*6*(1-.3*Math.sin(t*2)),'#bcd0ff',e0*.8)}
 /* el planeta: cuerpo negro y la luz que corre por el borde desde el sol */
 const P=A.pl,ox=-60-t*9,am=sstep(T.amanece-.3,T.amanece+1.6,t);f.globalAlpha=.2+.8*sstep(T.amanece-.6,T.amanece+.8,t);f.drawImage(P.cuerpo,ox,P.y0);f.globalAlpha=1;
 const _am=0,rad=am*760;
 for(const[x,y,col,d]of P.pts)if(d<rad)px(x+ox+60,y,col);
 const[sx,sy]=[P.sol[0]+ox+60,P.sol[1]];
 if(am>0){const fl=sstep(T.amanece-.2,T.amanece+.5,t);luzEn(sx,sy-2,70,'#3a8aa0',fl*.9);luzEn(sx,sy-2,26,'#cfefff',fl);cruz(sx,sy-2,6+fl*30,'#e8fbff',fl*.9);
  /* destello horizontal, de lente */
  f.save();f.globalCompositeOperation='lighter';f.fillStyle='#6ac8e0';f.globalAlpha=fl*.45;f.fillRect(Math.round((sx-200*fl)/C)*C,Math.round((sy-2)/C)*C,400*fl,C);f.restore()}
 /* la Mula cruza delante del amanecer, a contraluz */
 const kn=(t-T.nave)/2.6;if(kn>0){const x=lerp(-60,600,kn),y=lerp(204,186,kn),im=A.mulaS;
  luzEn(x-2,y+im.height/2,8,'#3a7aff',.9);f.fillStyle='#a8d8ff';f.fillRect(Math.round((x-4-Math.sin(t*40)*1)/C)*C,Math.round((y+im.height/2-C)/C)*C,4,C*2);
  /* el canto de arriba de la nave lo toca la luz: la silueta iluminada, un punto más arriba, y encima la oscura */
  if(!A.mulaL)A.mulaL=tinte(A.mula,'#5ab8c8',.85);f.drawImage(A.mulaL,Math.round(x/C)*C,Math.round(y/C)*C-C);f.drawImage(im,Math.round(x/C)*C,Math.round(y/C)*C)}
 negro(1-sstep(0,.05,t)*(1))}

function planoCarta(t){/* 5,2 → 7,6: la Carta. Tres caras se encienden con el motivo; sale la ruta */
 const tt=t-T.carta;f.fillStyle='#000';f.fillRect(0,0,W,H);
 f.drawImage(A.neb,-Math.round((100+tt*4)/C)*C,0);negro(.86);
 pintaEst(A.E1,t,2,1,300);
 const cx=232,cy=166+Math.sin(tt*1.4)*2,rad=60,ang=.4+tt*.42;
 /* luz de la carta: halo y motas */
 const pul=.75+.25*Math.sin(tt*3);luzEn(cx,cy+10,150,'#0e4a5a',.9);luzEn(cx,cy+10,80,'#1a7a90',.8*pul);
 const rnd=azar(5);for(let i=0;i<60;i++){const a=rnd()*6.28,d=40+rnd()*170,sp=.3+rnd(),X=cx+Math.cos(a+tt*.08*sp)*d+tt*6*sp,Y=cy+Math.sin(a+tt*.08*sp)*d*.6-tt*4*sp;px(X,Y,d<110?'#7ae4f8':'#2a7a90')}
 const caras={};T.motivo.forEach((m,k)=>{const e=t-m;if(e>=0&&e<1.4)caras[[0,2,4][k]]=e<.5?'f':'c'});
 const mapa=sstep(T.mapa,T.mapa+.8,t);
 CINE.gema(f,cx,cy,rad,ang,{caras,mapa,rojaOn:0});
 T.motivo.forEach((m,k)=>{const e=t-m;if(e>=0&&e<.8){const a=1-e/.8;luzEn(cx+[-18,8,22][k],cy+[-30,-6,18][k],30,'#9af0ff',a);cruz(cx+[-18,8,22][k],cy+[-30,-6,18][k],8+a*10,'#e8fdff',a)}});
 /* la ruta sale de la carta hacia la derecha */
 const kr=sstep(T.rayo,T.rayo+.55,t);if(kr>0){const x1=lerp(cx+20,W+20,kr);ruta(cx+20,x1,cy+4,1);luzEn(x1,cy+4,22,'#5ce1ff',1);cruz(x1,cy+4,10,'#e8fdff',.9);luzEn(cx+20,cy+4,40,'#5ce1ff',.8)}
 negro(1-sstep(0,.08,tt))}

function planoLev(t){/* 7,6 → 9,6: la ruta sigue; la nave diminuta bajo un leviatán que pasa */
 const tt=t-T.lev;f.drawImage(A.nebC,-Math.round((60+tt*10)/C)*C,0);pintaEst(A.E1,t,4,1,700);
 /* la ruta llega desde la izquierda, igual que salió de la carta */
 const yR=318,xn=170+tt*22;ruta(-10,xn-12,yR,.9);
 for(let x=xn+20;x<W;x+=8)px(x,yR,'#2a8aa0');
 /* el leviatán (mira a la izquierda): avanza sobre la nave; luz fría desde arriba */
 const lx=Math.round((60-tt*48)/C)*C;
 f.save();f.translate(lx+1700,0);f.scale(-1,1);f.drawImage(A.lev,0,0);f.restore();
 /* el ojo se entreabre con el canto: una ranura de luz fría */
 const op=sstep(T.canto+.55,T.canto+.85,t)*(1-sstep(T.canto+1.45,T.canto+1.75,t));if(op>0){const ex=lx+1700-A.ojo[0],ey=A.ojo[1];f.fillStyle='#bff4ff';for(let u=-10;u<=10;u+=C){const yy=ey+(u*u/225)*2,hh=op*(1-u*u/110)*3;if(hh>C*.5)f.fillRect(Math.round((ex+u)/C)*C,Math.round((yy-hh/2)/C)*C,C,Math.max(C,Math.round(hh/C)*C))}luzEn(ex,ey,26,'#3ab8d8',op*.9);cruz(ex,ey,4+op*8,'#e8fdff',op*.7)}
 luzEn(W*.62,-20,150,'#1a4a66',.6);
 /* la nave, bajo la panza: un punto con su fuego */
 const im=A.mulaP,y=yR-im.height/2;luzEn(xn-3,yR,6,'#3a7aff',.9);f.drawImage(im,Math.round(xn/C)*C,Math.round(y/C)*C);
 negro(1-sstep(0,.06,tt))}

function planoCazas(t){/* 9,6 → 10,85: tres cazas de Ojo Rojo pasan rozando la cámara tras la Mula */
 const tt=t-T.cazas,sh=t>T.pasos[2]&&t<T.pasos[2]+.4?Math.round((h2(t*60|0,3)-.5)*4/C)*C:0;
 f.save();f.translate(sh,Math.round((h2(t*60|0,7)-.5)*(sh?3:0)/C)*C);
 f.drawImage(A.nebR,-Math.round((tt*240)/C)*C,0);pintaEst(A.E1,t,30,1,900);
 /* estrellas en estela, por la velocidad */
 const rnd=azar(31);for(let i=0;i<70;i++){const z=rnd(),y=rnd()*H,x=((rnd()*W*2-tt*(500+z*900))%(W+100)+W+100)%(W+100)-50,l=8+z*30;f.fillStyle=z>.7?'#ffd8d0':'#7a5a7a';f.fillRect(Math.round(x/C)*C,Math.round(y/C)*C,l,C)}
 /* tinte de alarma */
 f.save();f.globalCompositeOperation='multiply';f.fillStyle='#ff6a5a';f.globalAlpha=.25+.15*Math.sin(tt*14);f.fillRect(0,0,W,H);f.restore();
 /* la Mula, lejos, huyendo */
 const im=A.mulaP,mx=470+tt*30,my=150;luzEn(mx-3,my,7,'#3a7aff',.9);f.drawImage(im,Math.round(mx/C)*C,Math.round((my-im.height/2)/C)*C);
 /* los tres cazas: del más pequeño (lejos) al más grande (casi encima) */
 const Y=[118,236,190],V=[1500,1900,2500];
 T.pasos.forEach((p,k)=>{const e=t-p+.25;if(e<0||e>.9)return;const im=A.cz[2-k],x=-im.width-40+e*V[k],y=Y[k]-im.height/2;
  /* estela roja y toberas */
  f.save();f.globalCompositeOperation='lighter';f.fillStyle='#ff4a2a';for(const d of[.32,.68]){const yy=Math.round((y+im.height*d)/C)*C;f.globalAlpha=.55;f.fillRect(x-160,yy,160,C*(k===2?2:1));f.globalAlpha=.25;f.fillRect(x-320,yy,160,C)}f.restore();
  for(const d of[.32,.68])luzEn(x+2,y+im.height*d,10+k*6,'#ff5a2a',1);
  f.drawImage(im,Math.round(x/C)*C,Math.round(y/C)*C)});
 f.restore();negro(1-sstep(0,.04,tt))}

function planoTitulo(t){/* 11,6 → 15,35: la ruta cruza y revela LA SOMBRA DEL LEVIATÁN */
 const tt=t-T.titulo;f.fillStyle='#000';f.fillRect(0,0,W,H);
 pintaEst(A.E1,t,1.2,.45,500);
 const tw=A.tit.width,th=A.tit.height,X0=Math.round((W-tw)/2/C)*C,Y0=Math.round((168-th/2)/C)*C,yR=Y0+th+12;
 /* la ruta: cruza en un instante, de izquierda a derecha */
 const kr=1-Math.pow(1-cl(tt/.42),3),xh=lerp(-30,W+30,kr),xa=X0-6,xb=X0+tw-14;
 /* el título aparece a medida que pasa la cabeza de la ruta, con su resplandor */
 const golpe=Math.max(0,1-tt/1.4);
 luzEn(W/2,Y0+th/2,200,'#0a3a4a',.9*(.5+golpe));
 if(kr>=1)f.drawImage(A.tit,X0,Y0);
 else{f.save();f.beginPath();f.rect(0,0,xh-X0>0?xh:0,H);f.clip();f.drawImage(A.tit,X0,Y0);f.restore();
  /* el filo, en trama */
  if(!A.filo)A.filo=cv2(W,H);const[fc,fg]=A.filo;fg.setTransform(R,0,0,R,0,0);fg.globalCompositeOperation='source-over';fg.clearRect(0,0,W,H);fg.save();fg.beginPath();fg.rect(xh,0,14,H);fg.clip();fg.drawImage(A.tit,X0,Y0);fg.restore();
  /* las letras del filo, a medias en trama: se quita lo que cubriría la trama de negro */
  fg.globalCompositeOperation='destination-out';fg.fillStyle=trama(9);fg.fillRect(xh,0,14,H);fg.globalCompositeOperation='source-over';f.drawImage(fc,0,0)}
 const rA=kr<1?1:Math.max(.45,1-(tt-.42)*.9);
 ruta(Math.max(xa,-10),Math.min(xh,xb),yR,rA);
 if(kr<1){luzEn(xh,yR,30,'#5ce1ff',1);cruz(xh,yR,14,'#e8fdff',1)}
 /* destello en el golpe */
 if(tt<.5)luzEn(W/2,yR,160,'#5ce1ff',(.5-tt)*1.2);
 /* la Carta, pequeña, al final de la ruta */
 const ga=sstep(.3,.9,tt);if(ga>0){const gx=xb+10,gy=yR-1;luzEn(gx,gy,24,'#1a7a90',ga);CINE.gema(f,gx,gy,6.5,tt*.9,{rojaOn:0});}
 /* destello que recorre las letras */
 const ks=(t-T.destello)/.7;if(ks>0&&ks<1){const sx=lerp(X0-60,X0+tw+60,ease(ks));f.save();
  const[m,g]=cv2(tw,th);g.drawImage(A.tit,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='#ffffff';g.globalAlpha=.75;
  g.beginPath();g.moveTo(sx-X0,0);g.lineTo(sx-X0+14,0);g.lineTo(sx-X0+14-th*.6,th);g.lineTo(sx-X0-th*.6,th);g.fill();
  g.globalAlpha=.35;g.beginPath();g.moveTo(sx-X0+20,0);g.lineTo(sx-X0+24,0);g.lineTo(sx-X0+24-th*.6,th);g.lineTo(sx-X0+20-th*.6,th);g.fill();
  f.drawImage(m,X0,Y0);f.restore();cruz(xb+10,yR-1,6+12*Math.sin(ks*3.14),'#e8fdff',Math.sin(ks*3.14))}
 negro(sstep(T.fundeT,T.finT,t))}

function planoSello(t){/* 15,45 → 19: el sello de SINGLE SEATER GAMES */
 const tt=t-T.sello;f.fillStyle='#000';f.fillRect(0,0,W,H);
 const cx=W/2,cy=148,an=A.anillo,rr=34;
 /* la estela: llega desde la izquierda en curva y se posa en el centro del anillo */
 const kp=cl((t-T.sello)/(T.posa-T.sello)),ke=1-Math.pow(1-kp,3);
 const pos=k=>{const a=lerp(3.6,6.28+1.2,k),r=lerp(210,0,k);return[cx+Math.cos(a)*r*1.4,cy+Math.sin(a)*r*.45]};
 if(kp<1){for(let i=0;i<26;i++){const k=Math.max(0,ke-i*.012),[x,y]=pos(k);px(x,y,i<3?'#fff6e2':i<10?'#e8cc96':'#6a4a24')}const[x,y]=pos(ke);luzEn(x,y,14,'#e8b860',1);cruz(x,y,6,'#fff6e2',.9)}
 /* el anillo se dibuja siguiendo a la estela (barrido en ángulo) y queda entero al posarse */
 const kA=sstep(T.posa-.55,T.posa,t);
 if(kA>0){const ox=Math.round((cx-an.width/2)/C)*C,oy=Math.round((cy-an.height/2)/C)*C;f.save();f.beginPath();f.moveTo(cx,cy);f.arc(cx,cy,rr+8,-Math.PI/2,-Math.PI/2+kA*6.2832+.001);f.closePath();f.clip();f.drawImage(an,ox,oy);f.restore()}
 const kv=sstep(T.posa-.05,T.posa+.25,t);
 if(kv>0){const m=A.mono,ox=Math.round((cx-m.width/2)/C)*C,oy=Math.round((cy-m.height/2)/C)*C;
  f.save();f.beginPath();f.rect(0,0,W,cy-28+kv*56);f.clip();f.drawImage(m,ox,oy);f.drawImage(A.cab,ox,oy);f.restore()}
 const fl=t>=T.posa?Math.max(0,1-(t-T.posa)/.9):0;if(fl>0){luzEn(cx,cy,90,'#e8b860',fl*.8);cruz(cx,cy,8+fl*40,'#fff6e2',fl)}
 /* SINGLE SEATER GAMES, que entra de izquierda a derecha en trama */
 const kl=sstep(T.letras,T.letras+.55,t);if(kl>0){const e=A.est,ox=Math.round((cx-e.width/2)/C)*C,oy=Math.round(212/C)*C,xr=ox+(e.width+40)*kl;
  f.save();f.beginPath();f.rect(0,0,xr-20,H);f.clip();f.drawImage(e,ox,oy);f.restore();
  if(kl<1){f.save();f.beginPath();f.rect(xr-20,0,20,H);f.clip();f.drawImage(e,ox,oy);f.fillStyle=trama(9);f.fillRect(xr-20,0,20,H);f.restore()}}
 /* una luz cálida y quieta debajo del sello */
 luzEn(cx,cy+10,120,'#2a1a08',.8*sstep(T.posa,T.posa+.6,t));
 negro(sstep(T.fin,T.negro,t))}

function renderAt(t){f.setTransform(R,0,0,R,0,0);f.globalAlpha=1;f.globalCompositeOperation='source-over';f.imageSmoothingEnabled=false;
 if(t<T.carta)planoVacio(t);else if(t<T.lev)planoCarta(t);else if(t<T.cazas)planoLev(t);else if(t<T.silencio)planoCazas(t);
 else if(t<T.titulo){f.fillStyle='#000';f.fillRect(0,0,W,H)}else if(t<T.finT)planoTitulo(t);else if(t<T.sello){f.fillStyle='#000';f.fillRect(0,0,W,H)}else planoSello(t)}

/* ================= sonido: todo sintetizado, con los tiempos de T ================= */
async function banda(){const SR=48000,ctx=new OfflineAudioContext(2,SR*DUR,SR),rnd=azar(99);
 const ruidoB=(()=>{const b=ctx.createBuffer(1,SR*3,SR),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=rnd()*2-1;return b})();
 const reverb=(seg,dec)=>{const b=ctx.createBuffer(2,SR*seg,SR);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(rnd()*2-1)*Math.pow(1-i/d.length,dec)}const cv=ctx.createConvolver();cv.buffer=b;return cv};
 const master=ctx.createGain();master.gain.value=.9;const comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=3;comp.attack.value=.01;comp.release.value=.25;master.connect(comp);comp.connect(ctx.destination);
 /* dos mitades: lo de antes del silencio (con su reverb) se corta en seco; lo de después tiene la suya */
 const mk=(corte)=>{const dry=ctx.createGain(),rv=reverb(4,2.6),send=ctx.createGain(),out=ctx.createGain();send.gain.value=.55;dry.connect(out);send.connect(rv);rv.connect(out);out.connect(master);
  if(corte!=null){out.gain.setValueAtTime(1,corte-.03);out.gain.linearRampToValueAtTime(0,corte)}return{dry,send}};
 const B1=mk(T.silencio),B2=mk(null);
 const bus=t=>t<T.silencio?B1:B2;
 const env=(g,t0,at,pk,dur,rel)=>{g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(pk,t0+at);g.gain.setValueAtTime(pk,t0+Math.max(at,dur));g.gain.exponentialRampToValueAtTime(.0001,t0+Math.max(at,dur)+rel)};
 const sale=(node,t,rev=.5,pan=0)=>{const b=bus(t),p=ctx.createStereoPanner();p.pan.value=pan;node.connect(p);p.connect(b.dry);const s=ctx.createGain();s.gain.value=rev;p.connect(s);s.connect(b.send);return p};
 /* colchón: dos sierras desafinadas por nota, por un filtro que se abre */
 const colchon=(t0,dur,fr,o={})=>{const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.Q.value=.7;lp.frequency.setValueAtTime(o.c0||300,t0);lp.frequency.exponentialRampToValueAtTime(o.c1||1400,t0+(o.ca||dur*.6));
  const g=ctx.createGain();env(g,t0,o.at||1,o.v||.05,dur-(o.rel||1.5),o.rel||1.5);lp.connect(g);sale(g,t0,o.rev??.6);
  for(const fq of fr)for(const d of[-6,6]){const os=ctx.createOscillator();os.type=o.tipo||'sawtooth';os.frequency.value=fq;os.detune.value=d+(rnd()-.5)*4;os.connect(lp);os.start(t0);os.stop(t0+dur+.1)}};
 /* campana: parciales inarmónicos */
 const campana=(t,fq,v=.08,dur=2.5,pan=0,rev=.8)=>{for(const[m,a,dd]of[[1,1,1],[2.01,.45,.7],[2.76,.3,.5],[5.4,.14,.3],[.5,.25,1.2]]){const os=ctx.createOscillator(),g=ctx.createGain();os.frequency.value=fq*m;env(g,t,.004,v*a,0,dur*dd);os.connect(g);sale(g,t,rev,pan);os.start(t);os.stop(t+dur*dd+.1)}};
 /* golpe grave: seno que cae y ruido de cuerpo */
 const golpe=(t,v=.6,f0=90,f1=30,dur=1.6)=>{const os=ctx.createOscillator(),g=ctx.createGain();os.frequency.setValueAtTime(f0,t);os.frequency.exponentialRampToValueAtTime(f1,t+dur*.6);env(g,t,.005,v,0,dur);os.connect(g);sale(g,t,.25);os.start(t);os.stop(t+dur+.1);
  const n=ctx.createBufferSource(),lp=ctx.createBiquadFilter(),gn=ctx.createGain();n.buffer=ruidoB;lp.type='lowpass';lp.frequency.setValueAtTime(2400,t);lp.frequency.exponentialRampToValueAtTime(120,t+.5);env(gn,t,.002,v*.5,0,.6);n.connect(lp);lp.connect(gn);sale(gn,t,.5);n.start(t,rnd()*2);n.stop(t+.8)};
 /* timbal */
 const timbal=(t,fq=65,v=.35)=>{const os=ctx.createOscillator(),g=ctx.createGain();os.frequency.setValueAtTime(fq*1.5,t);os.frequency.exponentialRampToValueAtTime(fq,t+.08);env(g,t,.003,v,0,.7);os.connect(g);sale(g,t,.35);os.start(t);os.stop(t+.8);
  const n=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),gn=ctx.createGain();n.buffer=ruidoB;bp.type='bandpass';bp.frequency.value=900;bp.Q.value=.8;env(gn,t,.001,v*.35,0,.12);n.connect(bp);bp.connect(gn);sale(gn,t,.3);n.start(t,rnd()*2);n.stop(t+.2)};
 /* soplo: ruido por un pasabanda que barre, con paneo que viaja */
 const soplo=(t,dur,f0,f1,v=.2,p0=0,p1=0,q=1.4)=>{const n=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),g=ctx.createGain(),p=ctx.createStereoPanner();n.buffer=ruidoB;bp.type='bandpass';bp.Q.value=q;
  bp.frequency.setValueAtTime(f0,t);bp.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+dur*.55);g.gain.linearRampToValueAtTime(0,t+dur);
  p.pan.setValueAtTime(p0,t);p.pan.linearRampToValueAtTime(p1,t+dur);n.connect(bp);bp.connect(g);g.connect(p);const b=bus(t);p.connect(b.dry);const s=ctx.createGain();s.gain.value=.35;p.connect(s);s.connect(b.send);n.start(t,rnd()*1.5);n.stop(t+dur+.05)};
 /* metales: sierras con un filtro que se abre de golpe */
 const metal=(t,fr,v=.06,dur=1.2)=>{const lp=ctx.createBiquadFilter(),g=ctx.createGain();lp.type='lowpass';lp.Q.value=2;lp.frequency.setValueAtTime(300,t);lp.frequency.exponentialRampToValueAtTime(2600,t+.12);lp.frequency.exponentialRampToValueAtTime(700,t+dur);
  env(g,t,.02,v,dur*.3,dur*.7);lp.connect(g);sale(g,t,.45);for(const fq of fr)for(const d of[-9,0,9]){const os=ctx.createOscillator();os.type='sawtooth';os.frequency.value=fq;os.detune.value=d;os.connect(lp);os.start(t);os.stop(t+dur+.1)}};
 /* canto de leviatán: voz grave con formantes, que sube y vuelve, con vibrato */
 const canto=(t,dur)=>{const os=ctx.createOscillator(),vib=ctx.createOscillator(),vg=ctx.createGain(),g=ctx.createGain(),f1=ctx.createBiquadFilter(),f2=ctx.createBiquadFilter(),mx=ctx.createGain();os.type='sawtooth';
  os.frequency.setValueAtTime(98,t);os.frequency.exponentialRampToValueAtTime(147,t+dur*.4);os.frequency.exponentialRampToValueAtTime(131,t+dur*.7);os.frequency.exponentialRampToValueAtTime(87,t+dur);
  vib.frequency.value=4.5;vg.gain.value=2.2;vib.connect(vg);vg.connect(os.frequency);f1.type='bandpass';f1.frequency.setValueAtTime(400,t);f1.frequency.linearRampToValueAtTime(700,t+dur*.4);f1.frequency.linearRampToValueAtTime(350,t+dur);f1.Q.value=6;
  f2.type='bandpass';f2.frequency.value=1100;f2.Q.value=8;os.connect(f1);os.connect(f2);f1.connect(mx);f2.connect(mx);mx.gain.value=1;env(g,t,dur*.3,.22,dur*.4,dur*.4);mx.connect(g);sale(g,t,1);os.start(t);vib.start(t);os.stop(t+dur+.1);vib.stop(t+dur+.1)};
 /* subida: ruido que se abre y un seno que sube */
 const subida=(t0,t1,v=.12)=>{const n=ctx.createBufferSource(),hp=ctx.createBiquadFilter(),g=ctx.createGain();n.buffer=ruidoB;hp.type='bandpass';hp.Q.value=1.2;hp.frequency.setValueAtTime(300,t0);hp.frequency.exponentialRampToValueAtTime(6000,t1);
  g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t1);n.connect(hp);hp.connect(g);sale(g,t0,.3);n.loop=true;n.start(t0);n.stop(t1);
  const os=ctx.createOscillator(),go=ctx.createGain();os.type='triangle';os.frequency.setValueAtTime(110,t0);os.frequency.exponentialRampToValueAtTime(880,t1);go.gain.setValueAtTime(0,t0);go.gain.linearRampToValueAtTime(v*.5,t1);os.connect(go);sale(go,t0,.3);os.start(t0);os.stop(t1)};
 const motivo=(t,v=.07,oct=1)=>{campana(t,1318.5*oct,v,2.2,-.2);campana(t+.18,1760*oct,v,2.2,0);campana(t+.36,2637*oct,v,3,.2)};

 /* --- 0 → 5,2: el vacío --- */
 colchon(0,T.carta+.6,[36.71,55,73.42],{c0:120,c1:420,at:2.2,v:.06,rel:1,rev:.3});
 campana(T.estrella,2637,.05,4,-.3,1);campana(T.estrella+.002,3951,.018,3,-.3,1);
 colchon(T.amanece-.6,T.carta-T.amanece+1.6,[146.8,174.6,220,329.6],{c0:250,c1:2200,ca:1.8,at:1.4,v:.034,rel:1.2});
 soplo(T.amanece-.5,1.6,400,3000,.05,-.5,.5);campana(T.amanece+.1,1174.7,.03,3,.3,1);
 soplo(T.nave+.6,2.2,180,900,.05,-.8,.6,.9);
 /* --- 5,2 → 7,6: la Carta --- */
 golpe(T.carta,.22,70,40,1.4);colchon(T.carta,T.lev-T.carta+.8,[58.27,116.5,146.8,174.6,220],{c0:300,c1:1600,at:.6,v:.04,rel:.9});
 T.motivo.forEach((m,k)=>campana(m,[1318.5,1760,2637][k],.07,2.4,[-.25,0,.25][k],.9));
 soplo(T.rayo-.05,.7,500,8000,.12,-.4,.9,2);campana(T.rayo+.5,2637,.03,2,.8,1);
 /* --- 7,6 → 9,6: el leviatán --- */
 colchon(T.lev,T.cazas-T.lev+.3,[49,98,146.8,220,233.1],{c0:200,c1:900,at:.5,v:.045,rel:.6});
 canto(T.canto,1.75);golpe(T.lev,.3,55,30,2);
 /* --- 9,6 → 10,85: los cazas --- */
 metal(T.cazas,[77.78,155.6,196,233.1],.05,.9);golpe(T.cazas,.35,80,36,1);
 const pulsos=[0,.24,.46,.66,.84,1,1.13];pulsos.forEach((d,k)=>{if(T.cazas+d<T.silencio-.02)timbal(T.cazas+d,65+k*2,.14+k*.03)});
 T.pasos.forEach((p,k)=>{soplo(p-.22,.5,[700,500,260][k],[2600,2000,1400][k],[.16,.22,.34][k],-.9,.9,1.1)});
 subida(T.cazas+.25,T.silencio,.07);metal(T.pasos[2],[73.42,146.8,174.6,207.7],.06,.6);
 /* --- 10,85 → 11,6: silencio --- */
 /* --- 11,6 → 15,35: el título --- */
 golpe(T.titulo,1,95,28,2.8);timbal(T.titulo,55,.6);soplo(T.titulo-.02,.5,800,9000,.16,-.8,.8,1.6);
 colchon(T.titulo,3.9,[36.71,73.42,110,146.8,174.6,220,329.6],{c0:600,c1:2400,ca:.4,at:.03,v:.05,rel:2.2});
 colchon(T.titulo,3.9,[293.7,440,587.3],{c0:900,c1:3000,ca:.5,at:.2,v:.018,rel:2.2,tipo:'triangle'});
 metal(T.titulo,[73.42,110,146.8,174.6],.075,2.4);
 motivo(T.titulo+.32,.06);
 campana(T.destello,2637,.025,1.8,-.5,1);campana(T.destello+.12,3520,.02,1.6,0,1);campana(T.destello+.24,5274,.015,1.4,.5,1);
 /* --- 15,45 → 19: el sello --- */
 soplo(T.sello,T.posa-T.sello,300,2400,.05,-.9,0,1.8);
 campana(T.posa,587.3,.15,3.4,0,.9);campana(T.posa,880,.07,3,.1,.9);campana(T.posa+.004,1174.7,.035,2.6,-.1,.9);
 colchon(T.posa-.1,DUR-T.posa+.1,[73.42,146.8,185,220,293.7,370],{c0:500,c1:1800,ca:.6,at:.5,v:.032,rel:1.6,tipo:'triangle'});
 golpe(T.posa,.4,60,34,1.8);
 const buf=await ctx.startRendering();return[buf.getChannelData(0),buf.getChannelData(1)]}

/* ================= arranque ================= */
/* lienzo de la película: 640×360 lógicos, 1920×1080 reales */
const lienzo=()=>{if(!F){[F,f]=cv2(W,H)}return F};
let preparada=null;
const preparar=()=>preparada||(preparada=(async()=>{lienzo();await prepara();return true})());
/* suelta los dibujos grandes al acabar (son varias decenas de megas) */
const liberar=()=>{for(const k in A)delete A[k];for(const k in BRI)delete BRI[k];preparada=null};
window.INTRO={T,DUR,W,H,renderAt:t=>renderAt(t),banda,preparar,lienzo:()=>lienzo(),liberar};

/* ================= la intro al arrancar el juego =================
   1. «Pulsa para empezar» (el navegador no deja sonar nada hasta que el jugador toca la pantalla); mientras, se preparan dibujos y sonido.
   2. Al pulsar, la intro con su sonido. El reloj es el del audio, así que imagen y sonido no se separan.
   3. Un clic (o una tecla) durante la parte del juego salta al sello del estudio; el sello no se salta.
   Al acabar llama a cb. Mientras dura, escena='intro' y el bucle del juego no pinta ni pone música. */
/* ================= la pantalla de inicio («Pulsa para empezar»), como en las consolas =================
   El navegador no deja sonar nada hasta que el jugador toca la pantalla: esta es la pantalla que pide ese toque.
   Un cielo quieto con tres capas de estrellas que derivan despacio, el aviso en oro que parpadea a golpes (no se difumina),
   cómo se empieza (clic, espacio o Intro; o tocar), «Mejor con sonido», el estudio y la versión. Mientras se preparan los dibujos
   y la banda sonora, abajo a la izquierda pone «Preparando». Al pulsar, el aviso destella deprisa y todo se apaga a negro,
   que es como empieza la intro. Todo en píxeles enteros del lienzo de 640×360. */
const PUERTA={dur:.9};
const hashP=(i,k)=>{let h=(i*374761393+k*668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const CAPAS=[{n:110,v:1.6,col:['#1c2130','#262c3a']},{n:55,v:4.2,col:['#3a4256','#59637a']},{n:18,v:9.5,col:['#8f9ab0','#c8d2e4']}];
/* texto en píxel limpio: el borde izquierdo cae en un píxel entero */
const txtP=(s,x,y,px,col,al='center')=>{f.font=px+'px Silkscreen';f.textAlign='left';f.fillStyle=col;const w=Math.round(f.measureText(s).width);
 f.fillText(s,Math.round(al==='center'?x-w/2:al==='right'?x-w:x),Math.round(y));return w};
/* altavoz de 9×7 con dos ondas */
const ALTAVOZ=['....#.....','...##..#..','#####.#.#.','#####.#.#.','#####.#.#.','...##..#..','....#.....'];
function pintaPuerta(t,{listo,pide,kc,tPide}){f.setTransform(R,0,0,R,0,0);f.globalAlpha=1;f.globalCompositeOperation='source-over';f.imageSmoothingEnabled=false;
 f.fillStyle='#020308';f.fillRect(0,0,W,H);
 /* estrellas: cada capa deriva a su paso; las cercanas centellean en tres escalones */
 CAPAS.forEach((c,k)=>{for(let i=0;i<c.n;i++){const x0=hashP(i,k*7+1)*W,y=Math.floor(hashP(i,k*7+2)*H),x=Math.floor(((x0-t*c.v)%W+W)%W);
  const fase=hashP(i,k*7+3),on=((t*.35+fase)%1)<(k===2?.12:.06);f.fillStyle=on?c.col[1]:c.col[0];f.fillRect(x,y,1,1);
  if(k===2&&on){f.fillStyle='#4a5468';f.fillRect(x-1,y,1,1);f.fillRect(x+1,y,1,1);f.fillRect(x,y-1,1,1);f.fillRect(x,y+1,1,1)}}});
 const tactil=typeof TACTIL!=='undefined'&&TACTIL,cy=Math.round(H/2);
 /* el aviso: encendido 0,9 s, apagado a medias 0,45 s; al confirmar, destella deprisa */
 const espera=pide&&!listo,conf=kc>=0;let col='#f2c14e';
 if(conf)col=kc<.45?(Math.floor(kc/.075)%2?'#5a4618':'#fff1c2'):'#f2c14e';
 else if(espera)col='#8a7536';
 else col=((t%1.35)<.9)?'#f2c14e':'#5a4618';
 const msg=espera?'UN MOMENTO…':tactil?'TOCA PARA EMPEZAR':'PULSA PARA EMPEZAR';
 const w=txtP(msg,W/2,cy+6,16,col);
 /* corchetes que laten hacia dentro, como un cursor de menú */
 const d=conf||espera?0:Math.floor(t*2)%2,xl=Math.round(W/2-w/2)-16+d,xr=Math.round(W/2+w/2)+12-d;f.fillStyle=col;
 for(let j=0;j<7;j++){const a=j<4?j:6-j;f.fillRect(xl,cy-2+j,a+1,1);f.fillRect(xr+(3-a),cy-2+j,a+1,1)}
 if(!espera)txtP(tactil?'TOCA EN CUALQUIER PARTE':'CLIC · ESPACIO · INTRO',W/2,cy+26,8,'#6c7586');
 /* abajo: mejor con sonido, preparando o listo, y la versión */
 const ys=cy+62,ws=txtP('MEJOR CON SONIDO',W/2+7,ys,8,'#4f586a'),xa=Math.round(W/2+7-ws/2)-15;f.fillStyle='#4f586a';
 ALTAVOZ.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='#')f.fillRect(xa+i,ys-7+j,1,1)});
 const yb=H-18;txtP('© 2026 SINGLE SEATER GAMES',W/2,yb,8,'#3a4256');
 if(!listo){const n=Math.floor(t*4)%4,wp=txtP('PREPARANDO',16,yb,8,'#4f586a','left');for(let i=0;i<3;i++){f.fillStyle=i<n?'#8a93a0':'#262c3a';f.fillRect(16+wp+5+i*5,yb-4,3,3)}}
 else{f.fillStyle='#5cff9a';f.fillRect(16,yb-5,3,3);txtP('LISTO',24,yb,8,'#4f586a','left')}
 if(typeof VERSION!=='undefined')txtP('V '+VERSION,W-16,yb,8,'#3a4256','right');
 /* al confirmar, todo se apaga a negro en cuatro escalones */
 if(conf&&kc>.45){f.fillStyle='#000';f.globalAlpha=Math.min(1,Math.ceil((kc-.45)/(PUERTA.dur-.45)*4)/4);f.fillRect(0,0,W,H);f.globalAlpha=1}}

function introJuego(cb){const escPrev=escena;escena='intro';
 const cv=lienzo();cv.className='cine-trans intro-juego';cv.style.background='#000';JUEGO.appendChild(cv);
 let estado='puerta',listo=false,pide=false,buf=null,src=null,gn=null,t0=0,tP=0,vivo=true;
 const reloj=()=>AC&&AC.state==='running'&&src?AC.currentTime-t0:(performance.now()-tP)/1000;
 /* la banda sonora, sintetizada aparte (no necesita el permiso del navegador) */
 Promise.all([preparar(),banda().then(([l,r])=>{let pk=0;for(let i=0;i<l.length;i++)pk=Math.max(pk,Math.abs(l[i]),Math.abs(r[i]));const g=pk>0?.89/pk:1;for(let i=0;i<l.length;i++){l[i]*=g;r[i]*=g}buf=[l,r]}).catch(e=>console.error('intro: sonido',e))])
  .then(()=>{listo=true;if(pide)confirma()}).catch(e=>{console.error('intro',e);cerrar()});
 const suena=desde=>{if(!AC||!buf)return;try{const B=AC.createBuffer(2,buf[0].length,48000);B.copyToChannel(buf[0],0);B.copyToChannel(buf[1],1);
   const s=AC.createBufferSource(),g=AC.createGain(),lim=AC.createDynamicsCompressor();lim.threshold.value=-6;lim.ratio.value=12;lim.attack.value=.002;lim.release.value=.15;
   g.gain.value=1.7*Math.min(1,(OPC.sonido??.6)/.6);s.buffer=B;s.connect(g);g.connect(lim);lim.connect(AC.destination);s.start(0,desde);src=s;gn=g;t0=AC.currentTime-desde}catch(e){console.error('intro: audio',e)}};
 const empieza=()=>{if(estado==='juega'||!vivo)return;estado='juega';tP=performance.now();suena(0)};
 /* como en las consolas: el aviso parpadea deprisa, las estrellas se apagan y entra la intro (que empieza en negro) */
 let tPide=0,tConf=0;const confirma=()=>{if(estado!=='puerta'||!vivo)return;estado='confirma';tConf=performance.now();if(typeof sfx==='function')try{sfx('click')}catch(e){}};
 const salta=()=>{const t=reloj();if(t>=T.sello-.15)return;if(src&&AC){const g=gn,s=src,ta=AC.currentTime;g.gain.setTargetAtTime(0,ta,.04);setTimeout(()=>{try{s.stop()}catch(e){}},200);src=null}
  tP=performance.now()-T.sello*1000;suena(T.sello)};
 const toque=e=>{if(e&&e.type==='keydown'&&!['Escape',' ','Enter'].includes(e.key))return;if(e){e.preventDefault();e.stopPropagation()}audio();
  if(estado==='puerta'){if(!pide){pide=true;tPide=performance.now()}if(listo)confirma()}else if(estado==='juega')salta()};
 cv.addEventListener('pointerdown',toque);addEventListener('keydown',toque,true);
 const cerrar=()=>{if(!vivo)return;vivo=false;cv.removeEventListener('pointerdown',toque);removeEventListener('keydown',toque,true);if(src)try{src.stop(AC.currentTime+.05)}catch(e){}
  cv.remove();liberar();if(escena==='intro')escena=escPrev==='intro'?'titulo':escPrev;cb&&cb()};
 window.INTROcerrar=cerrar;
 const cuadro=()=>{if(!vivo)return;
  if(estado==='puerta'||estado==='confirma'){const ahora=performance.now(),kc=estado==='confirma'?(ahora-tConf)/1000:-1;
   if(kc>=PUERTA.dur){empieza()}else pintaPuerta(ahora/1000,{listo,pide,kc,tPide:tPide/1000})}
  else{const t=reloj();if(t>=DUR){cerrar();return}renderAt(t)}
  requestAnimationFrame(cuadro)};
 cuadro()}
window.introJuego=introJuego;
})();
