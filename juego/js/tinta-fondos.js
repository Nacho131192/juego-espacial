/* La Sombra del Leviatán: los escenarios a tinta.
   entintaFondo() pasa a cómic un escenario ya pintado (cubiertas, espacio, interiores): junta los tonos en manchas planas,
   usa puntos de imprenta para ir de una a otra y saca la línea de tinta de los bordes. sueloTinta() pinta los planetas desde cero.
   Se trabaja a 1,5 puntos por unidad (960 × 540) y se pega al doble: cada punto mide 2 píxeles reales, el tamaño de la trama. */
const TF_L=960,TF_A=540;
const limT=(v,a=0,b=1)=>v<a?a:v>b?b:v,suavT=t=>{t=limT(t);return t*t*(3-2*t)};
/* trama de imprenta: umbral de 0 a 1 en una rejilla girada 45 grados */
const TRAMA_T=(()=>{const n=8,a=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++)a[j*n+i]=.5+.25*(Math.cos((i+j+.5)*Math.PI/4)+Math.cos((i-j)*Math.PI/4));return a})();
const punto=(i,j)=>TRAMA_T[((j&7)<<3)|(i&7)];
/* rgb a tono y saturación, sin crear objetos */
let _h=0,_s=0;function tonoSat(r,g,b){const mx=r>g?(r>b?r:b):(g>b?g:b),mn=r<g?(r<b?r:b):(g<b?g:b),d=mx-mn;_s=mx?d/mx:0;_h=!d?0:mx===r?((g-b)/d+(g<b?6:0))*60:mx===g?((b-r)/d+2)*60:((r-g)/d+4)*60}
/* lo que cambia de un escenario a otro: luz media del suelo (g: más alto, más oscuro), línea (b) y saturación (s) */
/* medio: a qué altura cae el tono del suelo (0 a 1); en el espacio, casi negro */
const TINTA_ESC={esp:{g:1.25,b:.13,s:1.35,neg:.34,medio:.09,bor:4},pla:{g:1.25,b:.085,s:1.45,neg:.08,medio:.4},esc:{g:1.35,b:.115,s:1.35,neg:.1},nue:{g:1.25,b:.11,s:1.3,neg:.1},pj:{g:1.25,b:.11,s:1.3,neg:.1}};
/* escenarios con mucho detalle pequeño: se funde más para que se lean las figuras */
const TINTA_PROPIA={'enjambre.cultivo':{g:1.25,b:.2,s:1.2,neg:.1,medio:.24,bor:4.6},'leviatan.ballenera':{g:1.25,b:.14,s:1.3,neg:.1,medio:.34,bor:2.8},
 'pj.bodegaG':{g:1.3,b:.11,s:1.5,neg:.1,medio:.34},'pj.muelle':{g:1.3,b:.11,s:1.5,neg:.1,medio:.34},'pj.espacio':{g:1.3,b:.12,s:1.5,neg:.3,medio:.13,bor:3}};
const BLANCO_T=[255,255,255];
const NIV_L=[.028,.105,.2,.315,.47,.68],NIV_S=[.55,.8,.86,.84,.86,.75];
/* o.fino: a densidad completa (láminas y viñetas), devolviendo el lienzo tal cual */
function entintaFondo(src,o={}){const RW=Math.round(src.width*(src._r||1)),RH=Math.round(src.height*(src._r||1)),TF_L=o.fino?RW:960,TF_A=o.fino?RH:540,FI=o.fino?2:1,e1=o.fino?2:1;const g0=o.g||1.25,bo=o.b||.11,sa=o.s||1.3,neg=o.neg??.1;
 const c=document.createElement('canvas');c.width=TF_L;c.height=TF_A;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 const pinta=(f)=>{x.filter=f;_di.call(x,src,0,0,RW,RH,0,0,TF_L,TF_A);x.filter='none';return x.getImageData(0,0,TF_L,TF_A)};
 const A=pinta('blur('+(o.bor||2.2)*FI+'px)'),B=pinta('blur('+(o.linea||1.1)*FI+'px)'),a=A.data,b=B.data,N=TF_L*TF_A,lum=new Float32Array(N),fin=new Float32Array(N),H=new Uint32Array(256),TO=new Float32Array(36);
 for(let n=0,k=0;n<N;n++,k+=4){lum[n]=a[k]*.34+a[k+1]*.5+a[k+2]*.24;fin[n]=b[k]*.34+b[k+1]*.5+b[k+2]*.24;H[lum[n]|0]++;tonoSat(a[k],a[k+1],a[k+2]);TO[(_h/10|0)%36]+=_s*(.2+lum[n]/255)}
 /* la luz del escenario, de la sombra más honda a la lámpara más clara */
 let ac=0,lo=0,hi=255,me=0;for(let i=0;i<256;i++){ac+=H[i];if(!lo&&ac>N*.02)lo=i||.5;if(!me&&ac>N*.5)me=i;if(ac>N*.993){hi=i;break}}const ga=1/Math.max(18,hi-lo),mn=limT((me-lo)*ga,.03,.9),
  /* el tono medio del suelo cae siempre en el mismo sitio, venga de donde venga */ex=limT(Math.log(o.medio||.36)/Math.log(mn),.55,2.4);
 let base=0;for(let i=1;i<36;i++)if(TO[i]>TO[base])base=i;base=base*10+5;if(o.tono!=null)base=o.tono;
 const out=x.createImageData(TF_L,TF_A),d=out.data,mem=new Map(),TN=hex(TINTA_N);
 for(let j=0;j<TF_A;j++)for(let i=0;i<TF_L;i++){const n=j*TF_L+i,k=n*4;const chispa=fin[n]-lum[n]>.055/ga;/* lamparita, estrella o brillo: se queda en luz, sin línea */let v=Math.pow(limT(((chispa?fin[n]*1.5-lum[n]*.5:lum[n])-lo)*ga),chispa?Math.min(1,ex*.7):ex*g0/1.25);if(v<neg*.5)v=0;
  const f=v*5,q=f|0,nv=Math.min(5,q+(f-q>punto(i/FI,j/FI)*.62+.19?1:0));
  if(chispa)tonoSat(b[k],b[k+1],b[k+2]);else tonoSat(a[k],a[k+1],a[k+2]);let dh=Math.abs(((_h-base+540)%360)-180),h=_s>.3&&dh>34?Math.round(_h/20)*20:base,s=limT(Math.max(_s,o.gris?0:.42)*sa,0,.95);if(o.gris&&_s<.2)s=Math.min(s,_s*1.5);
  const id=nv*100000+(h|0)*100+(s*20|0);let col=o.blanco&&fin[n]>o.blanco&&_s<.3?BLANCO_T:mem.get(id);if(!col){col=hex(hsl2hex(h,(s*20|0)/20*NIV_S[nv],NIV_L[nv]));mem.set(id,col)}
  /* línea de tinta donde la luz salta de golpe */
  if(!chispa&&i>=e1&&j>=e1&&i<TF_L-e1&&j<TF_A-e1){const gx=fin[n+e1]-fin[n-e1],gy=fin[n+e1*TF_L]-fin[n-e1*TF_L];if((gx<0?-gx:gx)+(gy<0?-gy:gy)>bo/ga*(1.25-.5*v))col=TN}
  d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=255}
 x.putImageData(out,0,0);if(o.fino)return c;const r=aLogico(c);if(src._gr)r._gr=1;return r}
/* la tinta de las viñetas: aquí mandan las caras y los gestos. Respeta el color del dibujo, junta la luz en escalones con trama entre uno y otro,
   hunde las sombras en negro y refuerza el contorno sin embarrar lo pequeño. o.luz: aclara (1 = como es) · o.neg: hasta dónde llega el negro · o.sat: viveza */
function entintaVineta(src,o={}){const L=src.width,A=src.height,c=document.createElement('canvas');c.width=L;c.height=A;const x=c.getContext('2d',{willReadFrequently:true}),pinta=r=>{x.filter='blur('+r+'px)';_di.call(x,src,0,0);x.filter='none';return x.getImageData(0,0,L,A).data};
 const a=pinta(o.bor||1.5),b=pinta(4.5),N=L*A,Y=new Float32Array(N),Z=new Float32Array(N),H=new Uint32Array(256);for(let n=0,k=0;n<N;n++,k+=4){Y[n]=a[k]*.32+a[k+1]*.54+a[k+2]*.2;Z[n]=b[k]*.32+b[k+1]*.54+b[k+2]*.2;H[Math.min(255,Y[n])|0]++}
 let ac=0,lo=-1,hi=255;for(let i=0;i<256;i++){ac+=H[i];if(lo<0&&ac>N*.03)lo=i;if(ac>N*.985){hi=i;break}}lo=Math.min(lo,40);hi=Math.max(hi,lo+70);const ga=1/(hi-lo),luz=1/(o.luz||1.08),neg=o.neg??.17,sat=o.sat||1.25,NV=o.niv||6,out=x.createImageData(L,A),d=out.data,bo=o.b||26;
 for(let j=0;j<A;j++)for(let i=0;i<L;i++){const n=j*L+i,k=n*4;/* la luz de la mancha grande decide el escalón; el detalle lo afina */let v=Math.pow(limT((Y[n]*.72+Z[n]*.28-lo)*ga),luz);const f=v*NV,q=f|0;let e=Math.min(NV,q+(f-q>punto(i>>1,j>>1)*.66+.17?1:0))/NV;
  let R1=5,G1=4,B1=9;if(e>neg){let r=a[k],g=a[k+1],bl=a[k+2];const y=r*.32+g*.54+bl*.2||1,me=(r+g+bl)/3;r=me+(r-me)*sat;g=me+(g-me)*sat;bl=me+(bl-me)*sat;const q2=(8+e*247)/y,q3=Math.min(q2,255/Math.max(r,g,bl,1)*1.06);R1=r*q3;G1=g*q3;B1=bl*q3;if(q2>q3){const m=limT((q2-q3)/q2*.9);R1+=(255-R1)*m*.5;G1+=(255-G1)*m*.5;B1+=(255-B1)*m*.5}}
  if(i>1&&j>1&&i<L-2&&j<A-2){const gx=Y[n+1]-Y[n-1],gy=Y[n+L]-Y[n-L],h=(gx<0?-gx:gx)+(gy<0?-gy:gy);if(h>bo&&Y[n]<Z[n]+4){R1=5;G1=4;B1=9}}
  d[k]=R1<0?0:R1;d[k+1]=G1<0?0:G1;d[k+2]=B1<0?0:B1;d[k+3]=255}
 x.putImageData(out,0,0);return c}
/* lo mismo para un dibujo suelto con transparencia (una capa que se mueve sobre el fondo): conserva su recorte y le pone contorno */
function entintaCapa(c,o){const q=entintaFondo(c,{...o,fino:1}),[r,x]=cv2(c.width,c.height);x.save();x.setTransform(1,0,0,1,0,0);_di.call(x,q,0,0);x.restore();x.globalCompositeOperation='destination-in';x.drawImage(c,0,0);return filoT(r,'#050409',4)}
/* pega un lienzo de 960 × 540 en uno del juego */
function aLogico(c){const[r,x]=cv2(W,H);x.imageSmoothingEnabled=false;_di.call(x,c,0,0,c.width,c.height,0,0,W,H);return r}

/* ---------- el relieve de los planetas ---------- */
/* por tipo de suelo: borde de barranco, camino, cráteres, barro cuarteado y piedras sueltas. Lo que no está aquí es obra (paneles, celdas…) y no lleva relieve */
const RELIEVE_T={rojo:{cra:7,barro:.62,camino:1,pie:46},hielo:{cra:3,barro:.7,camino:0,pie:26},selva:{cra:2,barro:0,camino:1,pie:20},hueso:{cra:2,barro:.5,camino:0,pie:18},colonia:{cra:2,barro:.66,camino:1,pie:26},niebla:{cra:5,barro:.6,camino:1,pie:34},cristal:{cra:4,barro:.64,camino:0,pie:22}};
/* distancia a la junta más cercana entre placas de barro */
function juntaT(X,Y){const T=11,ix=Math.floor(X/T),iy=Math.floor(Y/T);let a=1e9,b=1e9;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const cx=ix+i,cy=iy+j,d=Math.hypot((cx+.5+(h2r(cx,cy)-.5)*.86)*T-X,(cy+.5+(h2r(cx+71,cy+13)-.5)*.86)*T-Y);if(d<a){b=a;a=d}else if(d<b)b=d}return b-a}
/* pinta el relieve con la rampa del planeta (cinco tonos, de oscuro a claro) */
function relieveT(x,tipo,rp,rnd){const o=RELIEVE_T[tipo];if(!o)return false;const s=rnd()*40,fa=rnd()*6,fb=rnd()*6,yCam=X=>192+Math.sin(X*.0105+fa)*36+Math.sin(X*.027+fb)*11,cr=[];
 for(let t=0;cr.length<o.cra&&t<300;t++){const r=11+rnd()*20,a=50+rnd()*(W-100),b=52+rnd()*(H-100);if(cr.every(c=>Math.hypot(c[0]-a,(c[1]-b)*1.6)>c[2]+r+16)&&(!o.camino||Math.abs(b-yCam(a))>r*.7+16))cr.push([a,b,r])}
 const N=W*H,alt=new Float32Array(N),bor=new Float32Array(N);
 for(let y=0;y<H;y++)for(let X=0;X<W;X++){const n=y*W+X;let h=ruidoR(X*.016+s,y*.024)*5+ruidoR(X*.05+s,y*.075+9)*2.1;for(const[a,b,r]of cr){const q=Math.hypot(X-a,(y-b)*1.6)/r;if(q<1)h-=(1-q*q)*r*.24;if(q>.8&&q<1.4)h+=(1-Math.abs(q-1.05)/.35)*r*.1}alt[n]=h;
  bor[n]=5+ruidoR(X*.022+s,y*.022)*17+ruidoR(X*.11,y*.11+s)*6-Math.min(X*1.05,(W-X)*1.05,y*.95,(H-y)*1.2)}
 /* cinco tonos de la rampa más tinta y brillo: el pase a tinta los separa */
 const T=[hex('#050308'),...rp.map(hex),hex(rp[4]).map(v=>Math.min(255,v*1.45+16))],L=TF_L,A=TF_A,c=document.createElement('canvas');c.width=L;c.height=A;const g=c.getContext('2d'),im=g.createImageData(L,A),d=im.data,cima=new Int32Array(L).fill(-9999);
 for(let j=0;j<A;j++){const Y=(j+.5)/1.5,y=Math.min(H-2,Math.max(1,Y|0));for(let i=0;i<L;i++){const X=(i+.5)/1.5,q=Math.min(W-2,Math.max(1,X|0)),n=y*W+q,k=(j*L+i)*4;let t;
  if(bor[n]>0){cima[i]=j;t=bor[n]<1.6?3.4:.35}
  else{const prof=(j-cima[i])/1.5;if(prof<11&&cima[i]>-9000)t=prof<1?.2:1.5-prof*.08+(ruidoR(X*.55,Y*.09)-.5)*1.1;
   else{t=3.05+((alt[n+1]-alt[n-1])*.62+(alt[n+W]-alt[n-W])*.78)*1.15+(ruidoR(X*.05+3,Y*.07+s)-.5)*1.1;
    if(o.camino){const dc=Math.abs(Y-yCam(X))+(ruidoR(X*.09,Y*.09)-.5)*7;if(dc<13){t+=.75;const rd=Math.abs(Math.abs(Y-yCam(X))-4.6);if(rd<1.2&&(X*.7|0)%5<4)t-=1.5}}
    if(o.barro&&ruidoR(X*.013+s+40,Y*.02+7)>o.barro&&(!o.camino||Math.abs(Y-yCam(X))>17)&&juntaT(X,Y)<1)t=.3;
    for(const[a,b,r]of cr){const u=Math.hypot(X-a,(Y-b)*1.6);if(Math.abs(u-r)<1.2+Math.max(0,(X-a+(Y-b)*1.6)/r)*.9){t=.2;break}}
    if(prof<20&&cima[i]>-9000)t-=.9*(1-(prof-11)/9)}}
  const v=Math.max(0,Math.min(5.99,t)),m=v|0,f=v-m,p=T[m],r=T[m+1];d[k]=p[0]+(r[0]-p[0])*f;d[k+1]=p[1]+(r[1]-p[1])*f;d[k+2]=p[2]+(r[2]-p[2])*f;d[k+3]=255}}
 g.putImageData(im,0,0);x.imageSmoothingEnabled=false;_di.call(x,c,0,0,L,A,0,0,W,H);
 /* piedras sueltas con su cara de luz */
 for(let k=0;k<o.pie;k++){const X=26+rnd()*(W-52),Y=34+rnd()*(H-60),r=1.4+Math.pow(rnd(),2.4)*4.2;if(bor[(Y|0)*W+(X|0)]>-6)continue;x.fillStyle='#050308';x.beginPath();x.ellipse(X+r*.4,Y+r*.45,r*1.25,r*.95,0,0,6.283);x.fill();x.fillStyle=rp[3];x.beginPath();x.ellipse(X,Y,r,r*.78,0,0,6.283);x.fill();x.fillStyle=`rgb(${T[6].join()})`;x.beginPath();x.ellipse(X-r*.25,Y-r*.25,r*.55,r*.36,0,0,6.283);x.fill()}
 return true}
