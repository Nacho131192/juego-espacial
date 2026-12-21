/* La Sombra del Leviatán: base común de las cinemáticas (decorados pintados, materiales, luz, objetos y personajes)
   Guion: docs/guion/. La usan cine-decorados.js y cine-a1.js.

   Tres reglas que cumple todo lo que se dibuja aquí:
   1. ESCALA. Cada decorado declara cuántos píxeles mide un metro (s). Los muebles y las puertas se dibujan con su medida
      real en metros, y los personajes se rasterizan a la escala que les toca: una persona mide 1,75 m (35 unidades de
      dibujo), así que su escala es k = s/20.
   2. SUELO. Un personaje o un objeto se coloca por el punto donde pisa (x, ySuelo), nunca por su esquina. Bajo cada uno
      se pinta su sombra de contacto.
   3. LUZ. La luz y la sombra de los decorados van pintadas en el propio dibujo, con tramado. */
(()=>{
const FW=640,FH=278;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k,ease=k=>k<=0?0:k>=1?1:k*k*(3-2*k);
const rep=(n,fn)=>{const a=[];for(let i=0;i<n;i++){const r=fn(i);if(!r)continue;if(Array.isArray(r[0]))a.push(...r);else a.push(r)}return a};
function azar(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const h2=(x,y)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const ruido=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
 return lerp(lerp(h2(xi,yi),h2(xi+1,yi),u),lerp(h2(xi,yi+1),h2(xi+1,yi+1),u),v)};
const fbm=(x,y)=>ruido(x,y)*.5+ruido(x*2.13+7,y*2.13+3)*.3+ruido(x*4.31+1,y*4.31+9)*.2;

/* ---------- color ---------- */
const RMP={};
/* ocho tonos de un color, del más oscuro (frío) al más claro (cálido). El color dado queda en el índice 4 */
function rampa(c){if(RMP[c])return RMP[c];const[h,s,l]=rgb2hsl(hex(c));
 return RMP[c]=[-.36,-.26,-.17,-.08,0,.08,.16,.25].map(d=>hex(hsl2hex(d<0?toward(h,235,-d*40):toward(h,50,d*35),s*(d<0?1:.85),cl(l+d,.015,.97))))}
const tono=(c,d,ds=1)=>{const[h,s,l]=rgb2hsl(hex(c));return hsl2hex(h,cl(s*ds),cl(l+d,.01,.98))};
/* elige un tono de la rampa para un valor 0..1, tramando entre dos tonos vecinos (celdas de 2×2 puntos reales) */
const q=(rp,v,i,j)=>{const n=rp.length-1,t=v*n;if(t<=0)return rp[0];if(t>=n)return rp[n];const k=t|0;return rp[(t-k)*16>BY[(((j>>1)&3)<<2)|((i>>1)&3)]?k+1:k]};

/* ---------- lámina: un dibujo que se pinta punto a punto, se le pegan piezas rasterizadas y se ilumina ---------- */
class Lam{
 constructor(w,h){[this.c,this.x]=cv2(w,h);this.w=w;this.h=h;this.W=w*R;this.H=h*R;this.im=null}
 get d(){if(!this.im)this.im=this.x.getImageData(0,0,this.W,this.H);return this.im.data}
 vuelca(){if(this.im){this.x.putImageData(this.im,0,0)}}
 /* fn(X,Y,i,j,d,a): X,Y en píxeles de película; i,j en puntos reales. Devuelve [r,g,b] o nada (puede escribir en d) */
 zona(x0,y0,x1,y1,fn){const d=this.d,W=this.W,i0=Math.max(0,Math.floor(x0*R)),j0=Math.max(0,Math.floor(y0*R)),i1=Math.min(W,Math.ceil(x1*R)),j1=Math.min(this.H,Math.ceil(y1*R));
  for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const a=(j*W+i)*4,r=fn((i+.5)/R,(j+.5)/R,i,j,d,a);if(r){d[a]=r[0];d[a+1]=r[1];d[a+2]=r[2];d[a+3]=255}}return this}
 rect(x,y,w,h,fn){return this.zona(x,y,x+w,y+h,fn)}
 pol(p,fn){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1])}
  return this.zona(x0,y0,x1,y1,(X,Y,i,j,d,a)=>pip(X,Y,p)?fn(X,Y,i,j,d,a):null)}
 /* piezas del rasterizador del juego (con su contorno y su volumen) */
 piezas(P){if(!P.length)return this;this.vuelca();this.im=null;this.x.drawImage(raster(this.w,this.h,P),-1,-1);return this}
 img(im,x,y){this.vuelca();this.im=null;this.x.drawImage(im,x,y);return this}
 /* oscurece donde k(X,Y)>0; entre 0 y 1 se trama */
 osc(x0,y0,x1,y1,k,f=.58){return this.zona(x0,y0,x1,y1,(X,Y,i,j,d,a)=>{if(!d[a+3])return;const v=k(X,Y);if(v>0&&(v>=1||dith(i>>1,j>>1,v))){d[a]*=f;d[a+1]*=f;d[a+2]=Math.min(255,d[a+2]*f*1.1)}})}
 /* sombra de contacto elíptica */
 selip(cx,cy,rx,ry,fu=1,f=.58){return this.osc(cx-rx,cy-ry,cx+rx,cy+ry,(X,Y)=>{const nx=(X-cx)/rx,ny=(Y-cy)/ry;return(1-nx*nx-ny*ny)*1.5*fu},f)}
 spol(p,fu=1,f=.58){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1])}
  return this.osc(x0,y0,x1,y1,(X,Y)=>pip(X,Y,p)?fu:0,f)}
 /* degradado de sombra en un rectángulo: de k0 (en el lado «de») a 0. de: 'arr','aba','izq','der' */
 sdeg(x,y,w,h,de,k0=.9,f=.6){return this.osc(x,y,x+w,y+h,(X,Y)=>{const u=de==='arr'?1-(Y-y)/h:de==='aba'?(Y-y)/h:de==='izq'?1-(X-x)/w:(X-x)/w;return u*u*k0},f)}
 /* luz pintada. lamps: [x,y,radio,fuerza=1,[r,g,b] de tinte]. Lejos de las luces el dibujo se oscurece y se enfría;
    cerca, se tiñe del color de la luz. amb: claridad sin luces (0..1). */
 luz(lamps,amb=.42,o={}){const d=this.d,W=this.W,H=this.H,L=lamps.map(l=>[l[0]*R,l[1]*R,l[2]*R,l[3]??1,l[4]||[255,170,80]]),ap=o.ap??1.15,os=o.osc??[.72,.48],fr=o.frio??1.12;
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=(j*W+i)*4;if(!d[k+3])continue;let v=amb,cr=0,cg=0,cb=0,cw=0;
   for(let n=0;n<L.length;n++){const l=L[n],dx=i-l[0],dy=(j-l[1])*ap;if(dx>l[2]||dx<-l[2]||dy>l[2]||dy<-l[2])continue;const dd=Math.sqrt(dx*dx+dy*dy);if(dd<l[2]){const e=1-dd/l[2],w=e*e*l[3];v+=w;cr+=l[4][0]*w;cg+=l[4][1]*w;cb+=l[4][2]*w;cw+=w}}
   if(v<1){const lv=v*2,t=dith(i>>1,j>>1,lv>1?lv-1:lv),m=lv>1?(t?1:os[0]):(t?os[0]:os[1]);d[k]*=m;d[k+1]*=m*.96;d[k+2]=Math.min(255,d[k+2]*m*fr)}
   else if(v>1.25&&cw>0&&dith(i>>1,j>>1,Math.min(1,(v-1.25)*1.3))){const g=.09;d[k]=Math.min(255,d[k]*1.06+cr/cw*g);d[k+1]=Math.min(255,d[k+1]*1.06+cg/cw*g);d[k+2]=Math.min(255,d[k+2]*1.06+cb/cw*g)}}
  return this}
 fin(){this.vuelca();this.im=null;return this.c}}

/* ---------- materiales: devuelven una función (u,v,i,j) → color. u,v en píxeles sobre la superficie ---------- */
/* tablas de madera: u cruza las tablas, v va a lo largo */
function madera(col,o={}){const rp=rampa(col),an=o.an||10,la=o.la||110,sd=o.s||1,con=o.con??1,base=o.base??.52,junta=o.junta??.45,fu_=o.fu||1;
 return(u,v,i,j,ex=0,jn=0)=>{const jt=jn||junta;const iu=Math.floor(u/an),fu=u-iu*an,off=h2(iu,sd)*la,jv=Math.floor((v+off)/la),fv=v+off-jv*la;
  let t=base+(h2(iu*7+jv*13,sd+3)-.5)*.2*con;
  t+=(ruido(u*1.9*fu_+iu*31,v*.085*fu_+jv*17)-.5)*.26*con+(ruido(u*4.7*fu_,v*.6*fu_)-.5)*.07;
  if(h2(iu+9,jv+sd)>.7){const kx=(.25+h2(iu,jv*5+sd)*.5)*an,ky=(.15+h2(iu*3,jv+sd)*.7)*la,d=Math.hypot((fu-kx)*1.5,(fv-ky)*.45);if(d<3.2/fu_)t-=.2*(1-d*fu_/3.2)+(Math.sin(d*fu_*4.2)>.2?.05:0)}
  if(fu<jt)t=.1;else if(fu<jt*2.1)t+=.13;else if(fu>an-jt)t-=.1;
  if(fv<jt*1.1)t=.12;else if(fv<jt*2.4)t+=.08;
  if(((fv>jt*5&&fv<jt*7)||(fv>la-jt*7&&fv<la-jt*5))&&(Math.abs(fu-an*.28)<jt||Math.abs(fu-an*.74)<jt))t=.08;
  return q(rp,t+ex,i,j)}}
/* chapa metálica en paneles remachados, con churretes, arañazos y óxido */
function chapa(col,o={}){const rp=rampa(col),ro=rampa(o.oxido||'#6a3e26'),pw=o.pw||60,ph=o.ph||60,sd=o.s||1,rem=o.rem??1,base=o.base??.5,oxi=o.oxi??.5;
 return(u,v,i,j,ex=0)=>{const iu=Math.floor(u/pw),fu=u-iu*pw,jv=Math.floor(v/ph),fv=v-jv*ph,e=Math.min(fu,pw-fu,fv,ph-fv);
  let t=base+(h2(iu*5+sd,jv*11)-.5)*.1+(ruido(u*.95,v*.05+iu*3.3)-.5)*.2+(fbm(u*.07+sd,v*.07)-.5)*.2-.08*(fv/ph);
  /* arañazos */
  const ar=ruido(u*.21+v*.13+sd,v*.31-u*.07);if(ar>.82&&ruido(u*3.1,v*3.3)>.45)t+=.14;
  let R2=rp;
  /* óxido: baja desde las juntas y los remaches */
  const ox=fbm(u*.045+sd*3,v*.03)+(fv<ph*.3?.1:0)-(e>8?.06:0);if(ox>1-.36*oxi-.08){R2=ro;t=.42+(ox-.6)*.6+(ruido(u*1.3,v*.2)-.5)*.2}
  if(e<.42)t=.1;else if(e<1.05)t+=(fu<1.05||fv<1.05)?.16:-.12;
  if(rem){const rx=Math.min(fu,pw-fu)-3.4,ry=Math.min(fv,ph-fv)-3.4,mx=((fu+pw*.5)%(pw/2))-pw/4,dd=Math.hypot(rx,ry),d2=Math.hypot(mx,ry);const dm=Math.min(dd,rem>1?d2:9);
   if(dm<.95){t=dm<.5?.78:.3;R2=rp}else if(dm<1.5&&ry>0)t-=.12}
  return q(R2,t+ex,i,j)}}
/* rejilla de suelo metálico: placas con rombos antideslizantes */
function rejilla(col,o={}){const rp=rampa(col),pw=o.pw||40,ph=o.ph||14,sd=o.s||2;
 return(u,v,i,j,ex=0)=>{const jv=Math.floor(v/ph),iu=Math.floor((u+(jv%2)*pw/2)/pw),fu=u+(jv%2)*pw/2-iu*pw,fv=v-jv*ph;
  let t=.46+(h2(iu+sd,jv*3)-.5)*.12+(fbm(u*.05,v*.12+sd)-.5)*.24;
  const a=(u+v*1.6)%4.5,b=(u-v*1.6+900)%4.5;if(a<.75||b<.75)t+=.1;
  if(fu<.5||fv<.5)t=.1;else if(fu<1.1||fv<1.1)t+=.14;
  if(fbm(u*.06+3,v*.2+sd)>.66)t-=.14;
  return q(rp,t+ex,i,j)}}
/* pared enlucida o piedra: manchas grandes y grano */
function piedra(col,o={}){const rp=rampa(col),e=o.e||1,sd=o.s||1,con=o.con??1;
 return(u,v,i,j,ex=0)=>{let t=.5+(fbm(u*.03*e+sd,v*.03*e)-.5)*.5*con+(fbm(u*.13*e,v*.13*e+sd)-.5)*.28*con+(ruido(u*.9,v*.9)-.5)*.09;return q(rp,t+ex,i,j)}}
/* tela: trama fina con arrugas verticales */
function tela(col,o={}){const rp=rampa(col),sd=o.s||1;
 return(u,v,i,j,ex=0)=>{let t=.52+Math.sin(u*(o.pl||.42)+ruido(v*.02,sd)*4)*.11+(ruido(u*.2+sd,v*.03)-.5)*.2+(((i>>1)+(j>>1))&1?.02:-.02);return q(rp,t+ex,i,j)}}
const liso=(col,o={})=>{const rp=rampa(col),b=o.base??.5,g=o.gr??.1,sd=o.s||1;return(u,v,i,j,ex=0)=>q(rp,b+(fbm(u*.06+sd,v*.06)-.5)*g+ex,i,j)};

/* ---------- objetos (piezas para el rasterizador). x = centro, yb = donde apoyan, s = píxeles por metro ---------- */
const MAD='#6b4a30',MAD2='#7a5234',MADO='#3a2418',LAT='#b8923a',HIE=GM2;
const BOT=['#2f6b3a','#7a4a22','#245a7a','#8a2a36','#a8842a','#3a3a52','#5a7a3a','#6a3a5a','#9a5a2a','#2a5a5a'];
const U={};
/* botella de 30 cm (h en metros si se quiere otra) */
U.botella=(x,yb,s,col,hm=.3)=>{const h=hm*s,w=Math.max(1.6,.085*s*(hm/.3+1)/2),X=x-w/2;
 return[['r',X,yb-h*.62,w,h*.62,col],['r',x-w*.2,yb-h,w*.4,h*.42,col],['r',x-w*.3,yb-h-.5,w*.6,Math.max(.7,h*.07),'#c8b890',{n:1,t:.8}],['r',X+w*.14,yb-h*.55,Math.max(.4,w*.16),h*.36,'#f4ecd8',{n:1,t:1}],
  ...(s>40?[['r',X,yb-h*.4,w,h*.18,'#d8cfb0',{n:1,t:.7}]]:[])]};
U.jarra=(x,yb,s,col='#b8a880')=>{const h=.17*s,w=.12*s;return[['r',x-w/2,yb-h,w,h,col],['r',x+w/2-.3,yb-h*.78,w*.42,h*.55,col],['r',x+w/2,yb-h*.62,w*.2,h*.26,'#2a1c14',{n:1,t:.2}],...DT([['r',x-w/2,yb-h,w,Math.max(.6,h*.14),'#f0e8d0',1],['r',x-w/2,yb-h*.3,w,.5,'#8a7858',.3]])]};
U.barril=(x,yb,s,c=MAD,o={})=>{const w=(o.w||.62)*s,h=(o.h||.9)*s,X=x-w/2,Y=yb-h,n=Math.max(4,Math.round(w/5.5)),ar=h*.055;
 return[['p',[X+w*.1,Y,X+w*.9,Y,X+w,Y+h*.3,X+w,Y+h*.7,X+w*.9,yb,X+w*.1,yb,X,Y+h*.7,X,Y+h*.3],c,{g:'ba'}],
  ['e',x,Y+w*.03,w*.41,Math.max(1,w*.09),tono(c,.07),{g:'ba'}],['e',x,Y+w*.04,w*.33,Math.max(.7,w*.06),tono(c,-.08),{g:'ba'}],
  ['p',[X+w*.065,Y+h*.1,X+w*.935,Y+h*.1,X+w*.955,Y+h*.1+ar,X+w*.045,Y+h*.1+ar],HIE,{g:'ar'}],['p',[X-.2,Y+h*.34,X+w+.2,Y+h*.34,X+w+.2,Y+h*.34+ar,X-.2,Y+h*.34+ar],HIE,{g:'ar'}],
  ['p',[X-.2,Y+h*.62,X+w+.2,Y+h*.62,X+w+.2,Y+h*.62+ar,X-.2,Y+h*.62+ar],HIE,{g:'ar'}],['p',[X+w*.045,Y+h*.86,X+w*.955,Y+h*.86,X+w*.935,Y+h*.86+ar,X+w*.065,Y+h*.86+ar],HIE,{g:'ar'}],
  ...DT([...rep(n-1,i=>{const u=(i+1)/n,bx=(u-.5)*w*.16;return['p',[X+w*(.1+u*.8),Y+1,X+w*u+bx*.2,Y+h*.3,X+w*u+bx*.2,Y+h*.7,X+w*(.1+u*.8),yb-1,X+w*(.1+u*.8)+.5,yb-1,X+w*u+bx*.2+.5,Y+h*.7,X+w*u+bx*.2+.5,Y+h*.3,X+w*(.1+u*.8)+.5,Y+1],tono(c,-.16),.2]}),
   ...[.1,.34,.62,.86].map(u=>['r',X+w*.08,Y+h*u,w*.84,.5,'#9da0a8',1]),['r',X+w*.12,Y+h*.18,.7,h*.14,tono(c,.16),.95],['r',X+w*.1,Y+h*.42,.7,h*.18,tono(c,.16),.95],
   ['e',x+w*.05,Y+h*.5,Math.max(.7,w*.045),Math.max(.7,w*.045),'#2a1810',.15]])]};
/* barril tumbado (se ve la tapa) */
U.barrilT=(x,yb,s,c=MAD)=>{const r=.33*s;return[['e',x,yb-r,r,r,c],['e',x,yb-r,r*.86,r*.86,tono(c,.05)],['e',x,yb-r,r*.16,r*.16,'#2a1810'],...DT([['e',x,yb-r,r*.93,r*.93,'#7d8088',.5],['e',x,yb-r,r*.86,r*.86,tono(c,.05),.6],...rep(5,i=>['l',x-r*.8+i*r*.4,yb-r-Math.sqrt(Math.max(0,r*r*.72-(r*.8-i*r*.4)**2)),x-r*.8+i*r*.4,yb-r+Math.sqrt(Math.max(0,r*r*.72-(r*.8-i*r*.4)**2)),.5,tono(c,-.14),.2]),['e',x,yb-r,r*.16,r*.16,'#2a1810',.1]])]};
U.taburete=(x,yb,s,c=MAD2)=>{const h=.62*s,w=.36*s,Y=yb-h,g=Math.max(.9,.045*s);
 return[['l',x-w*.36,Y+2,x-w*.52,yb-g/2,g,MADO],['l',x+w*.36,Y+2,x+w*.52,yb-g/2,g,MADO],['l',x,Y+2,x,yb-g*.9,g,tono(MADO,-.03)],['l',x-w*.46,Y+h*.6,x+w*.46,Y+h*.6,g*.75,MADO],
  ['e',x,Y+.02*s,w/2,Math.max(1,.05*s),c],['r',x-w/2,Y+.02*s,w,.045*s,tono(c,-.1),{rr:0}],...DT([['e',x-w*.06,Y+.012*s,w*.36,Math.max(.5,.028*s),tono(c,.14),.9]])]};
/* mesa de taberna: tablero grueso sobre dos caballetes */
U.mesa=(x,yb,s,o={})=>{const w=(o.w||1.6)*s,h=(o.h||.76)*s,X=x-w/2,Y=yb-h,g=.07*s,p=Math.max(1.4,.09*s),c=o.c||MAD2;
 return[['r',X+w*.1,Y+g,p,h-g,MADO],['r',X+w*.9-p,Y+g,p,h-g,MADO],['l',X+w*.1+p,Y+h*.62,X+w*.9-p,Y+h*.62,p*.6,tono(MADO,-.03)],['r',X+w*.1-p*.7,yb-p*.6,p*2.4,p*.6,MADO],['r',X+w*.9-p*1.7,yb-p*.6,p*2.4,p*.6,MADO],
  ['r',X,Y,w,g,c,{rr:.4}],...DT([['r',X,Y,w,Math.max(.5,g*.22),tono(c,.16),1],['r',X,Y+g-.5,w,.5,tono(c,-.2),.15],...rep(Math.round(w/14),i=>['r',X+7+i*14+h2(i,3)*4,Y+g*.45,3+h2(i,9)*5,.4,tono(c,-.14),.25])])]};
U.silla=(x,yb,s,o={})=>{const fl=o.fl?-1:1,a=.46*s,r=1.0*s,w=.44*s,g=Math.max(1,.05*s),c=o.c||MAD2,X=x-w/2*fl;
 return[['r',Math.min(X,X+g*fl),yb-r,g,r,MADO],['r',Math.min(X+w*fl,X+w*fl-g*fl),yb-a,g,a,MADO],['r',Math.min(X,X+w*fl),yb-a-g,w,g*1.2,c],
  ['r',Math.min(X,X+g*1.6*fl),yb-r,g*1.6,(r-a)*.26,c],['r',Math.min(X,X+g*1.3*fl),yb-r+(r-a)*.42,g*1.3,(r-a)*.2,c],...DT([['r',Math.min(X,X+w*fl),yb-a-g,w,.5,tono(c,.16),1]])]};
/* farol de cristal con asa. y = argolla de arriba (cuelga hacia abajo) */
U.farol=(x,y,s)=>{const w=.2*s,h=.3*s,t=Math.max(1,.035*s);
 return[['p',[x-w*.28,y+t,x+w*.28,y+t,x+w*.55,y+t*2.6,x-w*.55,y+t*2.6],'#3a2618'],['r',x-w*.6,y+t*2.6,w*1.2,t*.9,'#2a1c16'],
  ['r',x-w*.46,y+t*3.5,w*.92,h,'#ff9a3c',{glow:1}],['r',x-w*.2,y+t*3.5+h*.22,w*.4,h*.6,'#ffe9a8',{glow:1}],
  ['r',x-w*.6,y+t*3.5+h,w*1.2,t*.9,'#2a1c16'],['r',x-w*.22,y+t*4.4+h,w*.44,t*.8,'#2a1c16'],
  ...DT([['e',x,y+t*.4,t*.9,t*.9,'#5a4a3a',.6],['l',x-w*.48,y+t*3.5,x-w*.48,y+t*3.5+h,.6,'#2a1c16',0],['l',x+w*.48,y+t*3.5,x+w*.48,y+t*3.5+h,.6,'#2a1c16',0],['l',x,y+t*3.5,x,y+t*3.5+h,.4,'#7a3a16',.2],['l',x-w*.46,y+t*3.5+h*.5,x+w*.46,y+t*3.5+h*.5,.4,'#7a3a16',.2]])]};
/* cofre con herrajes */
U.cofre=(x,yb,s,o={})=>{const w=(o.w||.8)*s,h=(o.h||.5)*s,X=x-w/2,Y=yb-h,c=o.c||'#5a3a20',t=h*.36;
 return[['r',X,Y+t,w,h-t,c,{rr:.5}],['p',[X,Y+t,X+w*.04,Y+t*.3,X+w*.2,Y,X+w*.8,Y,X+w*.96,Y+t*.3,X+w,Y+t],tono(c,.05)],
  ['r',X+w*.12,Y,w*.07,h,LAT,{rr:0}],['r',X+w*.81,Y,w*.07,h,LAT,{rr:0}],['r',X,Y+t-.6,w,1.2,tono(c,-.14),{rr:0}],['r',x-w*.07,Y+t-1,w*.14,h*.26,LAT],
  ...DT([['r',x-.5,Y+t+h*.07,1,h*.1,'#1a1010',0],['r',X+w*.2,Y+.4,w*.6,.5,tono(c,.2),1],...rep(4,i=>['r',X+w*.03,Y+t+2+i*(h-t-3)/3.4,w*.94,.4,tono(c,-.12),.25]),['e',X+w*.155,Y+t*.6,.6,.6,'#f4e8a0',1],['e',X+w*.845,Y+t*.6,.6,.6,'#f4e8a0',1],['e',X+w*.155,yb-2,.6,.6,'#f4e8a0',1],['e',X+w*.845,yb-2,.6,.6,'#f4e8a0',1]])]};
/* caja de carga de madera, de lado m metros */
U.caja=(x,yb,s,m=.8,c='#9a6c40')=>{const w=m*s,X=x-w/2,Y=yb-w*.82,h=w*.82,b=Math.max(1.4,w*.13);
 return[['r',X,Y,w,h,c,{rr:.6}],['r',X+b,Y+b,w-2*b,h-2*b,tono(c,-.1),{g:'cj',rr:0}],['l',X+b+1,Y+b+1,X+w-b-1,Y+h-b-1,b*.8,tono(c,.06),{g:'cj'}],['l',X+w-b-1,Y+b+1,X+b+1,Y+h-b-1,b*.8,tono(c,.06),{g:'cj'}],
  ['r',X,Y,b,b,STEEL,{rr:0}],['r',X+w-b,Y,b,b,STEEL,{rr:0}],['r',X,Y+h-b,b,b,STEEL,{rr:0}],['r',X+w-b,Y+h-b,b,b,STEEL,{rr:0}],
  ...DT([['r',X+b,Y+.4,w-2*b,.5,tono(c,.2),1],['r',X+b,Y+h*.36,w-2*b,.4,tono(c,-.2),.2],['r',X+b,Y+h*.64,w-2*b,.4,tono(c,-.2),.2],['r',X+b*.4,Y+b*.4,.5,.5,'#2a2f48',0],['r',X+w-b*.6,Y+b*.4,.5,.5,'#2a2f48',0],['r',X+b*.4,Y+h-b*.6,.5,.5,'#2a2f48',0],['r',X+w-b*.6,Y+h-b*.6,.5,.5,'#2a2f48',0]])]};
/* saco */
U.saco=(x,yb,s,c='#8a7858')=>{const w=.55*s,h=.42*s;return[['p',[x-w/2,yb,x-w*.46,yb-h*.7,x-w*.2,yb-h,x+w*.26,yb-h*.94,x+w*.5,yb-h*.6,x+w/2,yb],c],['p',[x-w*.08,yb-h*.98,x+w*.12,yb-h*.98,x+w*.16,yb-h*1.2,x-w*.1,yb-h*1.16],tono(c,.04)],...DT([['l',x-w*.3,yb-h*.3,x+w*.1,yb-h*.4,.5,tono(c,-.14),.25],['l',x+w*.1,yb-h*.7,x+w*.3,yb-h*.2,.5,tono(c,-.14),.25],['r',x-w*.1,yb-h,w*.24,.6,'#4a3a28',.2]])]};
/* rollo de cuerda */
U.cuerda=(x,yb,s)=>{const r=.24*s;return[['e',x,yb-r*.32,r,r*.34,'#9a8458'],['e',x,yb-r*.5,r*.86,r*.3,'#a89462'],['e',x,yb-r*.66,r*.7,r*.26,'#9a8458'],['e',x,yb-r*.7,r*.36,r*.13,'#2a2018'],...DT([['e',x,yb-r*.4,r*.94,r*.32,'#6a5a3a',.2]])]};

/* ---------- personajes ---------- */
/* dibuja un personaje a la escala k. ax, ay: punto de apoyo en unidades del dibujo (centro de los pies) */
/* silueta a contraluz: el cuerpo casi negro con un borde de luz del color que se diga (spr: el dibujo; flash: el mismo en blanco) */
function vContraluz(spr,flash,luz){const w=spr.width,h=spr.height,[c,x]=cv2(w+2,h);
 const[t,tx]=cv2(w,h);tx.drawImage(flash,0,0);tx.globalCompositeOperation='source-atop';tx.fillStyle=luz;tx.fillRect(0,0,w,h);
 x.drawImage(t,2,0);x.drawImage(t,0,0);x.drawImage(spr,1,0);x.globalCompositeOperation='source-atop';x.globalAlpha=.86;x.fillStyle='#08070d';x.fillRect(1,0,w,h);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 return c}
function figura(prims,w,h,k,o={}){const im=raster(Math.ceil(w*k)+1,Math.ceil(h*k)+1,SCN(prims,k));return{im,k,ax:(o.ax??13.2)*k+1,ay:(o.ay??35)*k+1,w:im.width,h:im.height,an:(o.an??7.4)*k}}
const tinte=(im,col,a)=>{const[c,x]=cv2(im.width,im.height);x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,im.width,im.height);return c};
const figTinte=(F,col,a)=>({...F,im:tinte(F.im,col,a)});
const girar=(s,a)=>{const d=Math.ceil(Math.hypot(s.width,s.height)),[c,x]=cv2(d,d);x.translate(d/2,d/2);x.rotate(a);x.drawImage(s,-s.width/2,-s.height/2);return c};
const sn=v=>Math.round(v*3)/3;
/* pone la figura pisando en (x,ySuelo). o: {fl: mira a la izquierda, so: fuerza de la sombra (0 = sin), dy: agachado (hunde), rec: [y] recorta por debajo} */
function pisa(g,F,x,y,o={}){const so=o.so??.42;
 if(so>0){g.fillStyle=`rgba(4,3,9,${so})`;g.beginPath();g.ellipse(sn(x),sn(y+.3),F.an*(o.sa||1),Math.max(1,F.an*(o.sy??.2)),0,0,6.283);g.fill()}
 const X=sn(x-(o.fl?F.w-F.ax:F.ax)),Y=sn(y-F.ay+(o.dy||0));
 g.save();if(o.rec!=null){g.beginPath();g.rect(X-2,Y-2,F.w+4,o.rec-Y+2);g.clip()}
 if(o.al!=null)g.globalAlpha=o.al;
 if(o.ex!=null){g.translate(sn(x),0);g.scale(o.ex,1);g.translate(-sn(x),0)}
 if(o.fl){g.translate(X+F.w,Y);g.scale(-1,1);g.drawImage(F.im,0,0)}else g.drawImage(F.im,X,Y);g.restore()}

/* ---------- cielos ----------
   Un cielo por lugar, con el oficio del fondo del juego (nebulosas en cuatro tonos tramados, estrellas de un punto) pero más ancho
   que la pantalla (960) y sin nada que cruce el borde, para poder desplazarlo sin que se vea la costura. El planeta va en una capa
   aparte, que se mueve más deprisa que el fondo (está más cerca). cieloLugar(id) → {fondo, planeta:{im,x,y}|null} */
const SKY_W=960,SKY_H=360,LUGARES={
 /* Cinturón de Kessa: el cielo del juego (violeta y azul, planeta rojo) */
 kessa:{base:['#05061a','#0b0d2a'],neb:[[141,108,128,['#1c1040','#2e1858','#46226e','#5e3088'],0],[448,234,154,['#0a2238','#0f3a5a','#18557a','#2a7098'],0],[822,118,96,['#1a1038','#281650','#3a2064','#4c2a78'],2.3]],
  pl:[580,390,125,['#7a3a5a','#9a4a62','#b85e6a','#8a405e'],'#ffb0c0','#d88a9c'],est:['#3a4070','#5a6090','#9aa3d4','#ffffff','#ffd34d','#ffb0c0']},
 /* Corriente de los Ecos: frío, verde mar y azul, una luna de hielo pequeña y lejana */
 eco:{base:['#04080f','#081624'],neb:[[150,104,132,['#0a1c2c','#0f3044','#16485e','#24647a'],1.3],[470,236,160,['#0c1436','#141e50','#1e2c6a','#2c4086'],4.1],[826,110,100,['#0a2426','#103a3a','#18524e','#266c64'],7.7]],
  pl:[92,330,44,['#7d98ac','#98b2c4','#b8cedb','#8aa4b8'],'#eaf6ff','#c0d6e4'],est:['#2a4a60','#4a7088','#9ac8dc','#ffffff','#c8f0ff','#a0b8ff']},
 /* Cementerio de leviatanes: casi sin color, polvo de hueso */
 cementerio:{base:['#060609','#0e0e16'],neb:[[160,112,130,['#14121c','#1e1a28','#2a2436','#383046'],2.2],[480,240,156,['#101418','#181e24','#222a32','#2e3842'],5.5],[820,124,92,['#16141a','#201c22','#2a262c','#36323a'],8.1]],
  est:['#3a3a48','#5a5a6a','#9a9aa8','#e8e8f0','#d8d0b8','#b0b0c8'],polvo:['#3a3640','#4a4650','#6a6670']},
 /* Las colonias: polvo ocre y verde apagado (el planeta lo pinta cada plano) */
 colonias:{base:['#0a0705','#180f09'],neb:[[146,100,126,['#24140a','#3a200e','#523014','#6a421c'],3.1],[466,238,150,['#12160a','#1c2410','#283416','#36461e'],6.3],[818,126,98,['#1e1210','#2e1a14','#40241a','#523022'],9.4]],
  est:['#4a3a2a','#7a6248','#c8a880','#ffffff','#ffd9a0','#e0b890']},
 /* Alrededor de la colmena: violeta enfermo y verde */
 colmena:{base:['#08050f','#120920'],neb:[[150,106,130,['#1a0c2a','#2a1240','#3c1a56','#50246c'],1.9],[472,236,152,['#0c1a10','#122a18','#1a3c22','#24502e'],5.2],[824,116,96,['#1c0c22','#2c1232','#3e1a44','#502456'],7.3]],
  est:['#3a2a50','#5a4878','#a890c8','#ffffff','#b8ffc8','#d8b0ff']},
 /* Delante del Velo: añil, y un resplandor blanco azulado */
 velo:{base:['#050818','#0a1030'],neb:[[144,108,128,['#161040','#221858','#32226e','#443088'],0.7],[462,232,156,['#0c1c3c','#122c58','#1a4074','#285a94'],3.9],[820,120,100,['#141a3a','#1e2850','#2a3866','#3a4c80'],6.6]],
  est:['#3a4070','#5a6a98','#a0b4e0','#ffffff','#d8e8ff','#b0c0ff']}};
const SKY={};
function cieloLugar(id){if(SKY[id])return SKY[id];const L=LUGARES[id]||LUGARES.kessa,rnd=azar(id.length*977+id.charCodeAt(0)*31),[c,x]=cv2(SKY_W,SKY_H);
 pixR(x,0,0,SKY_W,SKY_H,(X,Y,i,j)=>dith(i>>1,j>>1,Y/SKY_H)?L.base[1]:L.base[0]);
 for(const[NX,NY,NR,rp,s]of L.neb)pixR(x,NX-NR,NY-NR,NR*2,NR*2,(X,Y,I,J)=>{const i=X-NX,j=Y-NY,n=Math.sin(i*.07+j*.04+s)*.15+Math.sin(i*.025-j*.09+s*1.7)*.15+Math.sin(i*.2+j*.17)*.04+Math.sin(i*.55-j*.4)*Math.sin(j*.6+i*.2)*.035,d=Math.hypot(i,j*1.3)/NR+n;
  if(d>=1)return null;const v=(1-d)*4,k=Math.min(3,v|0),fr=v-k;if(k===0)return dith(I>>1,J>>1,fr+.1)?rp[0]:null;return fr>.6||(fr>.3&&(((I>>1)+(J>>1))&1))?rp[Math.min(3,k)]:rp[k-1]});
 if(L.polvo)for(let i=0;i<420;i++){const u=rnd(),X=u*SKY_W,Y=SKY_H*(.25+.5*Math.sin(u*5.1+1)*.5+.25)+(rnd()-.5)*70,s=rnd()<.15?1:.5;x.fillStyle=L.polvo[rnd()*3|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,s,s)}
 for(let i=0;i<1350;i++){const X=(rnd()*SKY_W*2|0)/2,Y=(rnd()*SKY_H*2|0)/2,s=i%9===0?1:.5;x.fillStyle=L.est[rnd()*6|0];x.fillRect(X,Y,s,s);
  if(i%45===0){x.fillStyle='#ffffff55';x.fillRect(X-2.5,Y+.25,6,.5);x.fillRect(X+.25,Y-2.5,.5,6);x.fillStyle='#ffffffaa';x.fillRect(X-1,Y+.25,3,.5);x.fillRect(X+.25,Y-1,.5,3)}}
 let planeta=null;
 if(L.pl){const[PX,PY,PR,bd,b1,b2]=L.pl,[pc,px]=cv2(PR*2+2,PR*2+2),C=PR+1;
  pixR(px,0,0,PR*2+2,PR*2+2,(X,Y,I,J)=>{const i=X-C,j=Y-C,d=Math.hypot(i,j);if(d>=PR)return null;const yy=j+PR+Math.sin(i*.05)*4+Math.sin(i*.17+j*.05)*1.2,band=(yy/10|0)%4,base=bd[band],l=(-i-j)/PR*.6+.3+(yy%10<.8?.12:0);
   return d>PR-1?b1:d>PR-2.5?b2:(dith(I,J,1-l)?sh(base,-.55):base)});
  planeta={im:pc,x:PX-C,y:PY-C}}
 return SKY[id]={fondo:c,planeta}}
/* pinta el cielo de un lugar desplazado (sx,sy) en el lienzo g; el planeta corre a 1,5 veces la velocidad del fondo */
function pintaCielo(g,id,sx,sy){const S=cieloLugar(id),b=S.fondo,x=sn(((sx%SKY_W)+SKY_W)%SKY_W),y=sn(cl(sy,0,SKY_H-FH));g.drawImage(b,-x,-y);if(x>SKY_W-FW)g.drawImage(b,-x+SKY_W,-y);
 if(S.planeta){const T=SKY_W*1.5,px=sn((((sx*1.5)%T)+T)%T),X=S.planeta.x-px;for(const k of[0,T]){if(X+k<FW&&X+k+S.planeta.im.width>0)g.drawImage(S.planeta.im,X+k,S.planeta.y-y)}}}

/* ---------- curtir un dibujo del juego ----------
   Las naves y las criaturas del juego son formas lisas pensadas para verse pequeñas. Ampliadas para un plano de cine se quedan planas,
   así que aquí se trabajan punto a punto como los decorados: volumen con la luz arriba a la izquierda, canto claro y canto oscuro,
   y la materia de cada cosa. tipo 'chapa': planchas con junta, bisel y remaches, y mugre tramada. tipo 'piel': manchas, poros y vientre
   en sombra. Solo se trabaja el color del casco o de la piel (los que más superficie ocupan); luces, ventanas y cañones quedan limpios.
   pw,ph: tamaño de la plancha o de la mancha, en píxeles de película. */
function curte(im,o={}){const r=im._r||1,w=im.width,h=im.height,Wr=Math.round(w*r),Hr=Math.round(h*r),[c,x]=cv2(w,h);x.drawImage(im,0,0);
 const D=x.getImageData(0,0,Wr,Hr),d=D.data,src=new Uint8ClampedArray(d),tipo=o.tipo||'chapa',pw=Math.max(6,Math.round((o.pw||24)*r)),ph=Math.max(4,Math.round((o.ph||13)*r)),sd=o.s||7,fu=o.fu??1;
 const al=(i,j)=>i<0||j<0||i>=Wr||j>=Hr?0:src[(j*Wr+i)*4+3];
 /* los colores que más superficie ocupan son la materia */
 const cu={};let tot=0;for(let k=0;k<src.length;k+=16){if(src[k+3]<200)continue;const q2=(src[k]>>3)<<10|(src[k+1]>>3)<<5|(src[k+2]>>3);cu[q2]=(cu[q2]||0)+1;tot++}
 const mat=new Set(Object.entries(cu).filter(e=>e[1]>tot*(o.min??.035)).map(e=>+e[0]));
 for(let j=0;j<Hr;j++)for(let i=0;i<Wr;i++){const k=(j*Wr+i)*4;if(src[k+3]<200)continue;const R0=src[k],G0=src[k+1],B0=src[k+2],lum=R0*.3+G0*.59+B0*.11,X=i/r,Y=j/r;
   const esMat=mat.has((R0>>3)<<10|(G0>>3)<<5|(B0>>3));let m=1,az=0;
   if(esMat){
    if(tipo==='chapa'){const fila=Math.floor(j/ph),ox=Math.floor(h2(fila,sd)*pw),u=(i+ox)%pw,v=j%ph,col=Math.floor((i+ox)/pw);
     m*=.93+h2(col*3+1,fila*5+sd)*.14;/* cada plancha, un tono */
     if(u<1||v<1)m*=.62;else if(u<2||v<2)m*=1.16;else if(u>=pw-1||v>=ph-1)m*=.86;
     else if((u===3||u===4||u===pw-5||u===pw-4)&&(v===3||v===4)){m*=v===3?1.3:.7}/* remaches */
     const g=fbm(X*.11+sd,Y*.11)*.6+fbm(X*.4+sd*2,Y*.4)*.4,ch=fbm(X*.05+sd*3,Y*.22);/* mugre y chorreones */
     const su=(g-.42)*1.5+(ch>.62?(ch-.62)*1.6:0);if(su>0&&dith(i>>1,j>>1,Math.min(1,su*fu))){m*=.8;az=.04}}
    else{const g=fbm(X/pw*r*3+sd,Y/ph*r*3)*.55+fbm(X/pw*r*9+sd*2,Y/ph*r*9)*.45;
     if(g>.56){if(g>.63||dith(i>>1,j>>1,(g-.56)/.07))m*=1.13}else if(g<.44){if(g<.37||dith(i>>1,j>>1,(.44-g)/.07)){m*=.84;az=.04}}
     if(h2(i>>1,(j>>1)+sd)<.022)m*=.7;else if(h2((i>>1)+9,(j>>1)+sd)<.012)m*=1.22}
    /* volumen: se oscurece hacia abajo y a la derecha */
    const vol=(i/Wr*.4+j/Hr*.6-.38)*1.5*fu;if(vol>0&&dith(i>>1,j>>1,Math.min(1,vol))){m*=.8;az+=.03}}
   else if(lum<170){const vol=(i/Wr*.4+j/Hr*.6-.5)*1.3*fu;if(vol>0&&dith(i>>1,j>>1,Math.min(1,vol)))m*=.84}
   /* cantos: claro arriba y a la izquierda, oscuro abajo y a la derecha */
   if(lum<215){if(!al(i-2,j)||!al(i,j-2))m*=esMat?1.3:1.12;else if(!al(i+3,j)||!al(i,j+3))m*=.66}
   d[k]=Math.min(255,R0*m*(1-az));d[k+1]=Math.min(255,G0*m*(1-az*.4));d[k+2]=Math.min(255,B0*m*(1+az))}
 x.putImageData(D,0,0);return c}

/* cómo entra cada plano (el reproductor está en cine-a1.js). Lo que no está aquí entra por fundido a negro.
   tramado: el plano anterior se deshace en trama (misma escena, o una cosa lleva a la otra). corte: seco, para los golpes de acción */
const TRANS={};
for(const n of['A2 P05','A2 P06','A3 P07','A3 P08','A3 P09','B1 P02','B1 P04','B1 P05','B1 P08','B2 P03','B2 P05','B2 P08','B2 P10','C1 P02','C1 P03','C1 P07','C2 P02','C2 P03','C2 P08',
 'D1 P02','D1 P04','D1 P08','D2 P02','D2 P03','D2 P05','D3 P02','D3 P03','D3 P04'])TRANS[n]='tramado';
for(const n of['A2 P02','A3 P02','A3 P03','B1 P06','B2 P02','C1 P05'])TRANS[n]='corte';

window.CINE={FW,FH,TRANS,curte,cieloLugar,pintaCielo,LUGARES,cl,lerp,ease,rep,azar,h2,ruido,fbm,rampa,tono,q,Lam,madera,chapa,rejilla,piedra,tela,liso,U,BOT,MAD,MAD2,MADO,LAT,HIE,figura,vContraluz,tinte,figTinte,girar,sn,pisa};
})();
