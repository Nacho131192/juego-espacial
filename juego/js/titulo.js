/* La Sombra del Leviatán: el espacio de la pantalla de inicio.
   En órbita sobre un gigante gaseoso: su horizonte iluminado abajo a la izquierda, los anillos cruzando el cielo
   por detrás de la nave, dos lunas y un cielo de estrellas que titilan. Se pinta una sola vez, píxel a píxel,
   a 960×540 (cada punto son 2×2 píxeles reales) y a ratos cortos para no congelar el arranque;
   hasta que está listo, principal.js sigue usando la nebulosa de siempre. */
const TITULO=(()=>{
 const AW=960,AH=540,AS=1.5;
 const rp=a=>a.map(h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
 const h2=(x,y,s)=>{let h=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(s,1442695041);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
 const vn=(x,y,s)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),a=h2(xi,yi,s),b=h2(xi+1,yi,s),c=h2(xi,yi+1,s),d=h2(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 const fbm=(x,y,s,o)=>{let a=.5,r=0,n=0;for(let i=0;i<o;i++){r+=a*vn(x,y,s+i*31);n+=a;a*=.5;x*=2.03;y*=2.03}return r/n};
 /* trama de Bayer 8×8 para degradar entre dos tonos de la paleta */
 const BAY=(()=>{let m=[[0]];for(let k=0;k<3;k++){const n=m.length,r=[];for(let y=0;y<2*n;y++){r.push([]);for(let x=0;x<2*n;x++)r[y].push(m[y%n][x%n]*4+[[0,2],[3,1]][y/n|0][x/n|0])}m=r}return m.flat().map(v=>(v+.5)/64)})();
 const bay=(ax,ay)=>BAY[(ay&7)*8+(ax&7)];
 const pick=(pal,v,ax,ay)=>{const n=pal.length-1;v=v<0?0:v>.9999?.9999:v;const f=v*n,i=f|0;return pal[(f-i)>bay(ax,ay)?i+1:i]};
 const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},sq=x=>x*x,cl=x=>x<0?0:x>1?1:x;
 const azar=seed=>{let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
 /* paletas */
 const SP=rp(['#03040a','#05070f','#070a16','#0a0f20']),WIS=rp(['#05070f','#07101c','#0a1a2c','#0e2a3e','#154354','#1f6270']),
  P1=rp(['#08060d','#170a12','#321319','#5a2020','#893a20','#b9622a','#e09444','#f7cb7c','#fff0c4']),P2=rp(['#08060d','#150914','#2b0f24','#4c1736','#742642','#9f424a','#c96e56','#ebaa78','#ffe0b0']),
  RI=rp(['#191420','#342834','#5e4a4c','#927564','#c8a986','#f2dcb0','#fff6dc']),AT=rp(['#2a1418','#5e2a22','#a85a2c','#e8a050','#ffe0a0']);
 /* el planeta (coordenadas lógicas 640×360), la luz y el plano de los anillos */
 const CX=150,CY=522,RAD=330,L=[.70,-.50,.51],PH=-28*Math.PI/180,CP=Math.cos(PH),SPH=Math.sin(PH),KK=.38,R2=RAD*RAD;
 function punto(ax,ay,x,y){const dx=x-CX,dy=y-CY,d2=dx*dx+dy*dy;
  if(d2<R2){const nx=dx/RAD,ny=dy/RAD,nz=Math.sqrt(1-nx*nx-ny*ny),lam=nx*L[0]+ny*L[1]+nz*L[2];
   /* bandas de nubes siguiendo la latitud, con turbulencia, y un óvalo de tormenta */
   const lat=ny*.94-nx*.34,w=(fbm(nx*7+lat*4,lat*60,7,4)-.5)*.045,b=fbm((lat+w)*52,nx*1.4+lat*2,13,4),b2=fbm((lat+w*.6)*23+9,nx*.8,29,3);
   const st=Math.exp(-(sq((nx-.34)/.085)+sq((lat+.905)/.012)));
   let v=cl(lam*1.32+.07)*(.52+.62*b)*(.5+.5*Math.pow(nz,.45))+st*.18*cl(lam*2);
   const borde=RAD-Math.sqrt(d2);if(borde<1.6&&lam>-.05)v=Math.min(1,v+.34*cl(lam*3+.3));
   return pick(b2>.52?P1:P2,v,ax,ay)}
  /* la atmósfera, un filo de luz por fuera del limbo */
  const dd=Math.sqrt(d2),fuera=dd-RAD;
  if(fuera<8){const ll=(dx/dd)*L[0]+(dy/dd)*L[1],a=(1-fuera/8)*cl(ll*1.9+.32);if(a*a>bay(ax,ay)*.95+.03)return pick(AT,a*a,ax,ay)}
  /* los anillos: el arco lejano, que asoma por detrás del planeta, con sus divisiones */
  const xr=dx*CP+dy*SPH,yr=-dx*SPH+dy*CP,rho=Math.hypot(xr,yr/KK);
  if(rho>540&&rho<735&&yr<0){const t=(rho-540)/195,pr=fbm(rho*.085,3.3,5,4),fino=fbm(rho*.6,1.1,19,2);
   let den=sm(0,.05,t)*sm(1,.94,t)*(.25+1.05*pr)*(.75+.5*fino);if(t>.36&&t<.425)den*=.06;if(t>.71&&t<.735)den*=.1;if(t>.86&&t<.875)den*=.25;
   const luz=.42+.5*sm(250,640,x);if(den>bay(ax,ay)*.8+.2)return pick(RI,den*luz*.86,ax,ay)}
  /* el cielo: jirones azulados muy tenues hacia el cristal */
  const wx=fbm(x*.005+1.7,y*.005+4.2,61,4)-.5,n=fbm(x*.008+wx*3,y*.011+wx*2,67,5),gg=Math.exp(-(sq((x-500)/260)+sq((y-90)/150)));
  const dv=(n*1.5-.62)*(gg+.12);if(dv>.04)return pick(WIS,dv*1.3,ax,ay);
  return pick(SP,.25+.5*vn(x*.02,y*.02,3)+(y/360)*.25,ax,ay)}
 /* estrellas, a píxel real (1920×1080); devuelve las que titilan */
 const COL_E=['#ffffff','#ffffff','#dbe6ff','#b9ccff','#ffeccb','#ffd2a0','#ffb0a0'];
 function estrellas(g,seed,n){const r=azar(seed),tw=[];let k=0,guard=0;
  while(k<n&&guard++<n*30){const x=r()*1920|0,y=r()*1080|0,lx=x/3,ly=y/3;if(Math.hypot(lx-CX,ly-CY)<RAD+10||r()>.35+.5*Math.exp(-sq((lx-520)/300)))continue;k++;const m=r(),col=COL_E[r()*COL_E.length|0];g.fillStyle=col;
   if(m<.7){g.globalAlpha=.28+r()*.3;g.fillRect(x,y,2,2)}
   else if(m<.955){g.globalAlpha=.75+r()*.25;g.fillRect(x,y,2,2);if(r()<.5)tw.push([x,y,2,r()*6.28,1+r()*2])}
   else if(m<.992){g.globalAlpha=1;g.fillRect(x,y,3,3);g.globalAlpha=.5;g.fillRect(x-2,y+1,2,1);g.fillRect(x+3,y+1,2,1);g.fillRect(x+1,y-2,1,2);g.fillRect(x+1,y+3,1,2);tw.push([x,y,3,r()*6.28,.6+r()*1.6])}
   else{const q=g.createRadialGradient(x+2,y+2,0,x+2,y+2,22);q.addColorStop(0,'rgba(190,210,255,.34)');q.addColorStop(1,'rgba(190,210,255,0)');g.globalAlpha=1;g.fillStyle=q;g.fillRect(x-20,y-20,44,44);g.fillStyle='#fff';g.fillRect(x,y,4,4);g.fillStyle=col;
    for(let i=1;i<=7;i++){g.globalAlpha=.85-i*.11;g.fillRect(x-i*2,y+1,2,2);g.fillRect(x+2+i*2,y+1,2,2);g.fillRect(x+1,y-i*2,2,2);g.fillRect(x+1,y+2+i*2,2,2)}
    g.globalAlpha=.4;g.fillRect(x-2,y-2,2,2);g.fillRect(x+4,y-2,2,2);g.fillRect(x-2,y+4,2,2);g.fillRect(x+4,y+4,2,2);tw.push([x,y,4,r()*6.28,.4+r()])}}
  g.globalAlpha=1;return tw}
 function luna(g,mx,my,mr,pal){for(let py=-mr;py<=mr;py++)for(let px=-mr;px<=mr;px++){if(px*px+py*py>mr*mr)continue;const nx=px/mr,ny=py/mr,nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny)),lam=nx*L[0]+ny*L[1]+nz*L[2],cr=vn(px*.55+mx,py*.55+my,5);
   const c=pick(pal,cl(lam*1.2+.05)*(.7+.4*cr),px+64,py+64);g.fillStyle=`rgb(${c})`;g.fillRect(mx*3+px*2,my*3+py*2,2,2)}}
 let lienzo=null,tw=[],listo=false,empezado=false;
 /* pinta a ratos de pocos milisegundos, para que el arranque no se quede parado */
 function empezar(){if(empezado)return;empezado=true;let im,c,g,ay=0;
  try{c=document.createElement('canvas');c.width=AW;c.height=AH;g=c.getContext('2d');im=g.createImageData(AW,AH)}catch(e){return}
  const d=im.data,paso=()=>{const t0=performance.now();
   while(ay<AH&&performance.now()-t0<10){let i=ay*AW*4;for(let ax=0;ax<AW;ax++){const q=punto(ax,ay,ax/AS,ay/AS);d[i++]=q[0];d[i++]=q[1];d[i++]=q[2];d[i++]=255}ay++}
   if(ay<AH){setTimeout(paso,0);return}
   g.putImageData(im,0,0);const o=document.createElement('canvas');o.width=1920;o.height=1080;const og=o.getContext('2d');og.imageSmoothingEnabled=false;og.drawImage(c,0,0,1920,1080);
   tw=estrellas(og,19,900);luna(og,322,64,13,rp(['#0b0a12','#1c1a26','#3a3644','#6a6470','#a39a9c','#d8cfc4']));luna(og,598,96,6,rp(['#0b0a12','#2a1c1c','#5e3c30','#a8744e','#e8be8c']));
   lienzo=o;listo=true};
  paso()}
 const POLVO=(()=>{const r=azar(99);return Array.from({length:46},()=>({x:r()*640,y:r()*262,z:.35+r()*1.3,f:r()*6.28}))})();
 /* dibuja el cielo en el lienzo del juego (640×360 lógicos); devuelve false si aún no está pintado */
 function dibuja(g,t){if(!listo)return false;g.drawImage(lienzo,0,0,640,360);
  for(const[x,y,s,f,v]of tw){const a=.5+.5*Math.sin(t*v+f);if(a<.35){g.globalAlpha=(.35-a)*2.2;g.fillStyle='#04050a';g.fillRect(x/3,y/3,s/3,s/3)}else if(a>.8){g.globalAlpha=(a-.8)*3.5;g.fillStyle='#fff';g.fillRect((x-1)/3,(y-1)/3,(s+2)/3,(s+2)/3)}}
  /* polvo fino que deriva despacio: se nota que la nave avanza */
  g.fillStyle='#ffe2b8';for(const p of POLVO){const x=((p.x-t*5*p.z)%660+660)%660-10,s=p.z>1.2?1:.67;g.globalAlpha=(.18+.22*Math.sin(t*.8+p.f))*Math.min(1,p.z);g.fillRect(x,p.y+Math.sin(t*.3+p.f)*2,s,s)}
  g.globalAlpha=1;return true}
 return{empezar,dibuja,get listo(){return listo}}})();
if(typeof document!=='undefined'&&typeof setTimeout==='function')setTimeout(()=>{try{TITULO.empezar()}catch(e){}},400);
