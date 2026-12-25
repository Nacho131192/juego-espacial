/* La Sombra del Leviatán: motor gráfico (rasterizado de pixel art por código) */
/* ---------- color y rasterizado ---------- */
const OUT='#0f0e16';
const hex=h=>{h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
const sh=(h,f)=>{const c=hex(h).map(v=>Math.round(f>0?v+(255-v)*f:v*(1+f)));return'rgb('+c.join(',')+')'};
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];const dith=(x,y,v)=>v*16>BY[((y&3)<<2)|(x&3)];
function rgb2hsl([r,g,b]){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0,l=(mx+mn)/2;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function hsl2hex(h,s,l){h=((h%360)+360)%360;s=Math.max(0,Math.min(1,s));l=Math.max(0,Math.min(1,l));const f=n=>{const k=(n+h/30)%12,a=s*Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};return'#'+[f(0),f(8),f(4)].map(v=>v.toString(16).padStart(2,'0')).join('')}
const toward=(h,t,a)=>{const d=((t-h+540)%360)-180;return h+Math.sign(d)*Math.min(Math.abs(d),a)};
/* rampa de seis tonos: tres de sombra (hacia el azul), el color y dos de luz (hacia el amarillo).
   La piel clara se sombrea sin irse al rojo: gira menos el tono y pierde algo de color. */
const RC={};function ramp(c){if(RC[c])return RC[c];const[h,s,l]=rgb2hsl(hex(c)),k=Math.min(1,l*2.4+.1),piel=h>=12&&h<=36&&l>.5&&s>.25;
 return RC[c]=[-.36,-.25,-.13,0,.1,.2].map(d=>hsl2hex(d<0?toward(h,235,-d*(piel?14:55)):toward(h,48,d*40),s*(d<0?(piel?.82:1):.85),l+(d<0?d*k*(piel?.85:1):d))).map(hex)}
const NC={};function nucleo(c){if(NC[c])return NC[c];const[h,s,l]=rgb2hsl(hex(c));return NC[c]=hex(hsl2hex(h,s,Math.min(.9,l+.17)))}
const R=3;/* densidad: cada pixel logico son RxR pixeles reales */
function cv2(w,h){const c=document.createElement('canvas');c.width=w*R;c.height=h*R;Object.defineProperty(c,'width',{value:w});Object.defineProperty(c,'height',{value:h});c._r=R;const x=c.getContext('2d');x.setTransform(R,0,0,R,0,0);x.imageSmoothingEnabled=false;return[c,x]}
const _di=CanvasRenderingContext2D.prototype.drawImage;
CanvasRenderingContext2D.prototype.drawImage=function(im,...a){const r=im&&im._r;if(r){if(a.length===2)return _di.call(this,im,a[0],a[1],im.width,im.height);if(a.length===8)return _di.call(this,im,a[0]*r,a[1]*r,a[2]*r,a[3]*r,a[4],a[5],a[6],a[7])}return _di.apply(this,[im,...a])};
function hiCanvas(c){const w=c.width,h=c.height;c.width=w*R;c.height=h*R;const x=c.getContext('2d');x.setTransform(R,0,0,R,0,0);x.imageSmoothingEnabled=false;return x}
const HX={};const hx=c=>HX[c]||(HX[c]=c[0]==='#'?hex(c):c.match(/\d+/g).slice(0,3).map(Number));
/* pinta pixel a pixel real: fn(X,Y logicos, i,j reales) devuelve color o null */
function pixR(x,X0,Y0,w,h,fn){const r=x.canvas._r||1,BW=x.canvas.width*r,BH=x.canvas.height*r,i0=Math.max(0,Math.floor(X0*r)),j0=Math.max(0,Math.floor(Y0*r)),i1=Math.min(BW,Math.ceil((X0+w)*r)),j1=Math.min(BH,Math.ceil((Y0+h)*r));if(i1<=i0||j1<=j0)return;
 const IW=i1-i0,im=x.getImageData(i0,j0,IW,j1-j0),d=im.data;
 for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const c=fn((i+.5)/r,(j+.5)/r,i,j);if(c){const v=hx(c),a=((j-j0)*IW+i-i0)*4;d[a]=v[0];d[a+1]=v[1];d[a+2]=v[2];d[a+3]=255}}
 x.putImageData(im,i0,j0)}
const pip=(X,Y,a)=>{let n=false;for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){const xi=a[i],yi=a[i+1],xj=a[j],yj=a[j+1];if((yi>Y)!==(yj>Y)&&X<(xj-xi)*(Y-yi)/(yj-yi)+xi)n=!n}return n};
function segd(X,Y,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,t=Math.max(0,Math.min(1,((X-x1)*dx+(Y-y1)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(X-x1-dx*t,Y-y1-dy*t)}
/* primitivas: ['r',x,y,w,h,col,o] ['e',cx,cy,rx,ry,col,o] ['p',[pts],col,o] ['l',x1,y1,x2,y2,ancho,col,o]
   o: {g:grupo, t:tono fijo 0..1, glow:1, n:1 detalle fino, rr:radio de las esquinas de un rectángulo (0 = rectas),
       m:material ('tela', 'cuero', 'metal'; sin él, un grano suave), s:largo de la sombra que arroja, en píxeles lógicos (0.7 si no se dice)}
   Estilo «motor B» (elegido en herramientas/estilo/prueba.html):
   1. los rectángulos llevan las esquinas redondeadas (radio automático, o el de o.rr);
   2. rectángulos y polígonos tienen volumen: el borde se aclara del lado de la luz (arriba a la izquierda) y se oscurece del otro;
   3. donde una pieza tapa a otra, la junta es una sombra (dos tonos menos), no una raya negra;
   4. del lado de la luz, el contorno toma un tono oscuro del color de la pieza en vez del negro.
   5. cada pieza tiene material: el tono no es liso, lleva grano y tramado;
   6. una pieza arroja sombra sobre la que tiene debajo, del lado contrario a la luz. */
const BISEL=1.3,VOLUMEN=.48,LUZ=[-.6,-.8];
/* distancia de un punto al borde de un polígono (solo si está a menos de m) y normal hacia fuera de ese lado */
function bordePol(X,Y,a,m,hor){let best=m,nx=0,ny=0;for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){const x1=a[j],y1=a[j+1],x2=a[i],y2=a[i+1];
  if(X<Math.min(x1,x2)-m||X>Math.max(x1,x2)+m||Y<Math.min(y1,y2)-m||Y>Math.max(y1,y2)+m)continue;
  const d=segd(X,Y,x1,y1,x2,y2);if(d<best){best=d;const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1;nx=dy/L*hor;ny=-dx/L*hor}}
 return[best,nx,ny]}
/* ruido suave para los materiales */
const h2r=(x,y)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const ruidoR=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=h2r(xi,yi),b=h2r(xi+1,yi),c=h2r(xi,yi+1),d=h2r(xi+1,yi+1);return a+(b-a)*u+(c+(d-c)*u-a-(b-a)*u)*v};
/* ---------- tinta ----------
   Desde la 0.63.0 todo se dibuja como un cómic (docs/plan-comic.md). Las reglas de arriba siguen mandando en la forma y el volumen; encima:
   a. el color va plano, en tres tonos por pieza (luz, color y sombra), sin grano ni tramado, y con más saturación;
   b. por fuera corre un contorno de tinta de 3 píxeles reales, que cabe en el margen de siempre: ningún dibujo cambia de tamaño;
   c. donde una pieza tapa a otra hay una línea de tinta; en los dibujos ampliados (P.esc) la línea y el contorno engordan con ellos.
   MOTOR.tinta=false devuelve el dibujo de antes (para comparar en las maquetas). */
const TINTA_N='#0a0810';
const MOTOR={mat:true,somb:true,tinta:true};
const VIVOS={};/* el color, con más tinta: los grises apenas cambian y los tonos medios se separan */
const vivoC=c=>VIVOS[c]||(VIVOS[c]=(([h,s,l])=>{const piel=h>=10&&h<=38&&l>.42&&s>.2,q=s<.12?s*1.15:piel?Math.min(.8,s*1.08):Math.min(.92,s*1.42+.03);return hsl2hex(h,q,Math.max(.05,Math.min(.95,l<.5?l*1.08+.012:l+.02)))})(rgb2hsl(hex(c))));
const RAMPT={};/* sombra, color, luz y brillo */
const rampaT=c=>RAMPT[c]||(RAMPT[c]=(([h,s,l])=>[[toward(h,265,h>=10&&h<=38?14:26),s*(h>=10&&h<=38&&l>.42?.7:.95),l*.5],[toward(h,265,h>=10&&h<=38?5:10),s*(h>=10&&h<=38&&l>.42?.82:1),l*.76],[h,s,l],[toward(h,52,12),s*.96,Math.min(.97,l+(1-l)*.26)],[toward(h,52,18),s*.8,Math.min(.985,l+(1-l)*.56)]].map(v=>hex(hsl2hex(...v))))(rgb2hsl(hex(vivoC(c)))));
function raster(w,h,P,flash=false){const W2=(w+2)*R,H2=(h+2)*R,N=W2*H2,id=new Int16Array(N).fill(-1),tv=new Float32Array(N),E=P.esc||1,EG=Math.sqrt(E);let smax=0;
 P.forEach((p,k)=>{const o=typeof p[p.length-1]==='object'&&!Array.isArray(p[p.length-1])?p[p.length-1]:{};p.o=o;p.c=o===p[p.length-1]?p[p.length-2]:p[p.length-1];
  let x0,y0,x1,y1,hor=1;const t=p[0];
  if(t==='r'){x0=p[1];y0=p[2];x1=x0+p[3];y1=y0+p[4]}else if(t==='e'){x0=p[1]-p[3];x1=p[1]+p[3];y0=p[2]-p[4];y1=p[2]+p[4]}
  else if(t==='p'){const a=p[1];x0=1e9;y0=1e9;x1=-1e9;y1=-1e9;let ar=0;for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){x0=Math.min(x0,a[i]);x1=Math.max(x1,a[i]);y0=Math.min(y0,a[i+1]);y1=Math.max(y1,a[i+1]);ar+=a[j]*a[i+1]-a[i]*a[j+1]}hor=ar>0?-1:1}
  else{const r=p[5]/2+1;x0=Math.min(p[1],p[3])-r;x1=Math.max(p[1],p[3])+r;y0=Math.min(p[2],p[4])-r;y1=Math.max(p[2],p[4])+r}
  p.sm=(x1-x0)*(y1-y0)<=4.5;const fino=o.n||p.sm,vol=!fino&&o.t==null,rc=t==='r'?(o.rr??(fino?0:Math.min(1.4,Math.min(x1-x0,y1-y0)*.38))):0;
  const mat=MOTOR.mat&&!MOTOR.tinta&&!flash&&vol&&!o.glow?(o.m||'liso'):null,sem=k*7.3;p.sl=fino||o.glow?0:(o.s??.7)*R*E;if(p.sl>smax)smax=p.sl;
  for(let j=Math.max(0,Math.floor(y0*R));j<Math.min(h*R,Math.ceil(y1*R));j++)for(let i=Math.max(0,Math.floor(x0*R));i<Math.min(w*R,Math.ceil(x1*R));i++){const X=(i+.5)/R,Y=(j+.5)/R;let ins=false,l=.5;
   const u=(X-x0)/(x1-x0||1),v=(Y-y0)/(y1-y0||1);
   if(t==='r'){ins=X>=x0&&X<x1&&Y>=y0&&Y<y1;
    if(ins&&rc>0){const cx=Math.min(Math.max(X,x0+rc),x1-rc),cy=Math.min(Math.max(Y,y0+rc),y1-rc);if((X-cx)*(X-cx)+(Y-cy)*(Y-cy)>rc*rc)ins=false}
    l=.66-.32*v-.1*u;
    if(ins&&vol){const e=Math.min(X-x0,x1-X,Y-y0,y1-Y);if(e<BISEL){const nx=X-x0===e?-1:x1-X===e?1:0,ny=nx?0:(Y-y0===e?-1:1);l+=-(nx*LUZ[0]+ny*LUZ[1])*VOLUMEN*(1-e/BISEL)}}}
   else if(t==='e'){const nx=(X-p[1])/p[3],ny=(Y-p[2])/p[4],d=nx*nx+ny*ny;ins=d<=1;const nz=Math.sqrt(Math.max(0,1-d));l=.5+.5*(-.45*nx-.6*ny+.66*nz)}
   else if(t==='p'){ins=pip(X,Y,p[1]);l=.7-.38*v-.1*u;
    if(ins&&vol){const[e,nx,ny]=bordePol(X,Y,p[1],BISEL,hor);if(e<BISEL)l+=-(nx*LUZ[0]+ny*LUZ[1])*VOLUMEN*(1-e/BISEL)}}
   else{ins=segd(X,Y,p[1],p[2],p[3],p[4])<=p[5]/2;l=.62}
   if(ins){
    /* materiales: la tela hace pliegues a lo largo, el cuero se mancha, el metal tiene más contraste y un brillo en banda;
       lo que no declara material lleva un grano suave. Con el dibujo ampliado (P.esc) el grano crece, pero menos
       que el dibujo (con su raíz), para que un primer plano no salga a manchas */
    if(mat){const A=X/EG,B=Y/EG;
     if(mat==='tela')l+=(ruidoR(A*.95+sem,B*.33+sem)-.5)*.42+(ruidoR(A*2.3,B*2.3+sem)-.5)*.1;
     else if(mat==='cuero')l+=(ruidoR(A*1.5+sem,B*1.5)-.5)*.34+(h2r(i,j)-.5)*.1;
     else if(mat==='metal'){l=(l-.5)*1.5+.52+(ruidoR(A*1.2+sem,B*1.2)-.5)*.12;if(Math.abs(((A*.8+B)%4+4)%4-1)<.42)l+=.2}
     else l+=(ruidoR(A*1.3+sem,B*1.3)-.5)*.14}
    const n=(j+R)*W2+i+R;id[n]=k;tv[n]=o.t!=null?o.t:l}}});
 const[c,x]=cv2(w+2,h+2),im=x.createImageData(W2,H2),d=im.data,G=k=>P[k].o.g??k,O=hex(OUT),SO={};
 if(MOTOR.tinta){entinta(W2,H2,id,tv,d,P,G,E,flash);x.putImageData(im,0,0);return c}
 /* contorno tintado: el tono más oscuro de la pieza, mezclado con el negro del contorno */
 const selOut=k=>SO[k]||(SO[k]=(r=>[(r[0]+O[0]*1.4)/2.4|0,(r[1]+O[1]*1.4)/2.4|0,(r[2]+O[2]*1.4)/2.4|0])(ramp(P[k].c)[0]));
 const tapa=(q,k)=>q>k&&G(q)!==G(k)&&!P[q].o.glow&&!P[q].o.n&&!P[q].sm;
 const somb=MOTOR.somb&&!flash;smax=Math.min(90,Math.ceil(smax));
 for(let j=0;j<H2;j++)for(let i=0;i<W2;i++){const n=j*W2+i,k=id[n];let col=null;
  if(k<0){const ab=j<H2-1?id[n+W2]:-1,de=i<W2-1?id[n+1]:-1;
   if(ab>=0||de>=0||(j>0&&id[n-W2]>=0)||(i>0&&id[n-1]>=0)){const q=ab>=0?ab:de;col=q>=0&&!P[q].o.glow?selOut(q):O}}
  else if(flash)col=O;
  else if(P[k].o.glow){/* luz: el borde conserva su color y solo el centro de las luces grandes se aclara */
   col=id[n-1]===k&&id[n+1]===k&&id[n-W2]===k&&id[n+W2]===k?nucleo(P[k].c):hex(P[k].c)}
  else{const p=P[k],RP=ramp(p.c);let ti;
   if(p.o.t!=null)ti=Math.round(p.o.t*4)+1;
   else{const v=tv[n]*5;ti=Math.floor(v);const fr=v-ti;if(fr>.64||(fr>.36&&((i+j)&1)))ti++;ti=Math.max(1,Math.min(5,ti));
    if(ti<5&&(id[n-1]<0||id[n-W2]<0))ti++;else if(ti>1&&(id[n+1]<0||id[n+W2]<0))ti--}
   /* donde una pieza tapa a otra, la junta baja dos tonos; más allá, la pieza de encima arroja su sombra
      (un tono menos) hacia abajo a la derecha, tan larga como diga su o.s */
   let junta=false;for(const m of[n-1,n+1,n-W2,n+W2]){if(tapa(id[m],k)){junta=true;break}}
   if(junta)ti=Math.max(0,ti-2);
   else if(somb&&!p.o.n&&!p.sm){for(let s=2;s<=smax;s++){const dx=Math.round(s*.7);if(i<dx||j<s)break;const q=id[n-s*W2-dx];if(q>=0&&tapa(q,k)&&s<=P[q].sl){ti=Math.max(0,ti-1);break}}}
   col=RP[Math.max(0,Math.min(5,ti))]}
  if(col){const a=n*4;if(flash){d[a]=d[a+1]=d[a+2]=255}else{d[a]=col[0];d[a+1]=col[1];d[a+2]=col[2]}d[a+3]=255}}
 x.putImageData(im,0,0);return c}
/* el acabado a tinta de raster(): id dice qué pieza hay en cada punto y tv su luz */
function entinta(W2,H2,id,tv,d,P,G,E,flash){const TN=hex(TINTA_N),N=W2*H2,gr=Math.max(1,Math.round(Math.sqrt(E)*1.15)),dentro=Math.round((E-1)*1.1),pon=(n,c)=>{const a=n*4;d[a]=c[0];d[a+1]=c[1];d[a+2]=c[2];d[a+3]=255};
 /* por pieza: a qué grupo pertenece, si tapa a otras y hasta dónde arroja sombra (se mira millones de veces en un dibujo grande) */
 const NP=P.length,GR=new Int32Array(NP),TP=new Uint8Array(NP),SL=new Float32Array(NP),GI=new Map();let smx=0;for(let q=0;q<NP;q++){const g=G(q);if(!GI.has(g))GI.set(g,GI.size);GR[q]=GI.get(g);TP[q]=!P[q].o.glow&&!P[q].o.n&&!P[q].sm?1:0;SL[q]=P[q].sl||0;if(TP[q]&&SL[q]>smx)smx=SL[q]}
 const tapa=(q,k)=>q>k&&TP[q]&&GR[q]!==GR[k],DISCO=[];for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++)if(x*x+y*y<=10&&(x||y))DISCO.push([x,y]);
 /* solo se recorre el rectángulo con dibujo; el contorno de fuera se estampa desde el borde, no se busca punto por punto */
 let x0=W2,x1=-1,y0=H2,y1=-1;for(let j=0;j<H2;j++){const f=j*W2;let a=0;while(a<W2&&id[f+a]<0)a++;if(a===W2)continue;let b=W2-1;while(id[f+b]<0)b--;if(a<x0)x0=a;if(b>x1)x1=b;if(j<y0)y0=j;y1=j}
 for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const n=j*W2+i,k=id[n];if(k<0)continue;
  if(i>0&&id[n-1]<0||i<W2-1&&id[n+1]<0||j>0&&id[n-W2]<0||j<H2-1&&id[n+W2]<0){const lz=P[k].o.glow;for(let u=0;u<DISCO.length;u++){const x=DISCO[u][0],y=DISCO[u][1],X=i+x,Y=j+y;if(X<0||Y<0||X>=W2||Y>=H2||lz&&x*x+y*y>=3)continue;const m=Y*W2+X;if(id[m]<0)pon(m,TN)}}
  if(flash){pon(n,[255,255,255]);continue}
  const p=P[k],o=p.o;
  if(o.glow){pon(n,id[n-1]===k&&id[n+1]===k&&id[n-W2]===k&&id[n+W2]===k?nucleo(vivoC(p.c)):hex(vivoC(p.c)));continue}
  /* en los dibujos ampliados el contorno crece hacia dentro */
  if(dentro>0){let b=false;for(let s=1;s<=dentro&&!b;s++)b=id[n-s]<0||id[n+s]<0||id[n-s*W2]<0||id[n+s*W2]<0;if(b){pon(n,TN);continue}}
  let ti,junta=false;for(let s=1;s<=gr&&!junta;s++)for(const m of[n-s,n+s,n-s*W2,n+s*W2])if(tapa(id[m],k)){junta=true;break}
  if(junta&&!p.sm&&!o.n){pon(n,TN);continue}
  const l=tv[n],RP=rampaT(p.c);
  if(o.t!=null)ti=o.t<.2?0:o.t<.45?1:o.t<.68?2:o.t<.88?3:4;
  else{ti=l>.98?4:l>.7?3:l>.36?2:1;
   /* sombra arrojada, de un solo escalón */if(MOTOR.somb&&!o.n&&!p.sm&&ti>0){const L=Math.min(12*E,60,smx),kg=GR[k];for(let s=2;s<=L;s+=s<12?1:2){const dx=(s*.7+.5)|0;if(i<dx||j<s)break;const q=id[n-s*W2-dx];if(q>k&&TP[q]&&s<=SL[q]&&GR[q]!==kg){ti=Math.max(0,ti-1);break}}}}
  pon(n,RP[ti])}}
const T=(P,dx,dy)=>P.map(p=>{const q=[...p];if(q[0]==='p')q[1]=q[1].map((v,i)=>v+(i%2?dy:dx));else{q[1]+=dx;q[2]+=dy;if(q[0]==='l'){q[3]+=dx;q[4]+=dy}}return q});
const RE=(P,map)=>P.map(p=>p.map(v=>typeof v==='string'&&map[v]?map[v]:v));
function light(x,W0,H0,pools0,vign=.35){const r=x.canvas._r||1,W=W0*r,H=H0*r,im=x.getImageData(0,0,W,H),d=im.data;
 /* cada charco de luz recorre solo su recuadro (mismo orden y mismo resultado que recorrer toda la imagen) */
 for(const[a,b,c,col,s]of pools0){const px=a*r,py=b*r,R=c*r,C=hex(col),i0=Math.max(0,Math.floor(px-R)),i1=Math.min(W-1,Math.ceil(px+R)),j0=Math.max(0,Math.floor(py-R/1.3)),j1=Math.min(H-1,Math.ceil(py+R/1.3));
  for(let j=j0;j<=j1;j++){const dy=(j-py)*1.3;for(let i=i0;i<=i1;i++){const dd=Math.hypot(i-px,dy);if(dd<R&&dith(i>>1,j>>1,(1-dd/R)*s)){const k=(j*W+i)*4;d[k]=(d[k]*1.2+C[0])/2.2;d[k+1]=(d[k+1]*1.2+C[1])/2.2;d[k+2]=(d[k+2]*1.2+C[2])/2.2}}}}
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const v=Math.hypot((i-W/2)/(W/2),(j-H/2)/(H/2));if(v>.8&&dith(i>>1,j>>1,(v-.8)*vign*2.5)){const k=(j*W+i)*4;d[k]*=.6;d[k+1]*=.6;d[k+2]*=.7}}
 x.putImageData(im,0,0)}


const W=640,H=360;
const DG={0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001001001',8:'111101111101111',9:'111101111001111'};
function num(g,n,x,y,col){String(n).split('').forEach((d,k)=>{const m=DG[d];if(!m)return;for(let i=0;i<15;i++)if(m[i]==='1'){g.fillStyle=OUT;g.fillRect(x+k*8+(i%3)*2+1,y+(i/3|0)*2+1,2,2);g.fillStyle=col;g.fillRect(x+k*8+(i%3)*2,y+(i/3|0)*2,2,2)}})}
/* escala entera de un sprite dentro de un lienzo cuadrado (para la interfaz) */
function big(s,size,hh){const[c,x]=cv2(size,hh||size);const q=Math.max(1,Math.floor(Math.min(size/s.width,(hh||size)/s.height)));x.drawImage(s,(size-s.width*q)/2|0,((hh||size)-s.height*q)/2|0,s.width*q,s.height*q);return c}
/* SCN y SC apuntan en la lista su escala (esc), para que el grano y las sombras del rasterizado crezcan con el dibujo */
/* escala de naves: las piezas crecen, pero los detalles finos (DT) mantienen su grosor,
   así que una nave más grande gana resolución en lugar de engordar sus líneas */
const conEsc=(Q,P,k)=>{Q.esc=(P.esc||1)*k;return Q};
const SCN=(P,k)=>conEsc(P.map(p=>{const q=[...p],o=q[q.length-1],fino=o&&typeof o==='object'&&!Array.isArray(o)&&o.n,f=v=>fino&&Math.abs(v)<=.6?v:v*k;
 if(q[0]==='p')q[1]=q[1].map(v=>v*k);else if(q[0]==='l'){for(let i=1;i<5;i++)q[i]*=k;if(!fino)q[5]*=k}else{q[1]*=k;q[2]*=k;q[3]=f(q[3]);q[4]=f(q[4])}return q}),P,k);
/* escala de primitivas */
const SC=(P,k)=>conEsc(P.map(p=>{const q=[...p];if(q[0]==='p')q[1]=q[1].map(v=>v*k);else{const n=q[0]==='l'?6:5;for(let i=1;i<n;i++)q[i]*=k}return q}),P,k);

/* sobriedad: baja la saturación de un sprite (los brillos se respetan) */
const SOBC={};const sobC=(c,k)=>SOBC[c+k]||(SOBC[c+k]=(([h,s,l])=>hsl2hex(h,s*k,l))(rgb2hsl(hex(c))));
const SOB=(P,k=.78)=>MOTOR.tinta?P:P.map(p=>p.some(v=>v&&typeof v==='object'&&!Array.isArray(v)&&v.glow)?p:p.map(v=>typeof v==='string'&&v[0]==='#'?sobC(v,k):v));
const rS=(w,h,P,k=.7)=>raster(w,h,SOB(P,k));const rICN=I=>rS(I[0],I[1],I[2]);

/* opacidad de un fogonazo a pantalla completa: con «Menos destellos» se queda en un velo */
const fogonazo=a=>OPC.calma?a*.22:a;

/* rótulo suelto en el lienzo del juego: letra del cómic con tinta alrededor */
function letraT(g,t,x,y,tam,col='#ffffff',ali='center',an=0){g.save();g.font=tam+'px "Jersey 10"';g.textAlign=ali;g.textBaseline='alphabetic';g.lineJoin='round';g.lineWidth=an||Math.max(2.2,tam*.24);g.strokeStyle='#050409';g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y);g.restore()}
