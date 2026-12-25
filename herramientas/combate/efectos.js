/* Laboratorio de estilos de combate · efectos: explosiones, fogonazos, proyectiles, luz y números.
   Todo sale de aquí ya pintado (se hace una vez y se guarda), así que en combate solo cuesta pegarlo. */
const FUEGO={A:['#2c211d','#4a352c','#7c3f24','#bf5a26','#ec9440','#ffd796','#fff6dc'],B:['#1a1220','#44202c','#96301c','#e85c1c','#ffa03e','#ffe08c','#ffffff'],C:['#4a3a48','#8a7a84','#d23c1c','#ff7a1e','#ffb52e','#ffe35a','#ffffff']};
/* el humo, de la sombra a la luz */
const HUMO={A:['#2e2320','#4a3a34','#6b564b','#8c7364'],B:['#171020','#2a1e34','#463349','#6a4a58'],C:['#4a3a48','#8a7a84','#c4b6b8']};
const EXPL={};
/* explosión: una docena de bocanadas que crecen, se enfrían y se deshacen en humo. El fuego mide lo mismo que el daño: r0 es el radio.
   La forma se calcula a media densidad y con las mismas bocanadas para todos los fotogramas, así que el humo sale del fuego que había */
function explosionF(est,rad,v=0){const r0=rad<=16?14:rad<=28?24:rad<=40?34:46,id=est+r0+v;if(EXPL[id])return EXPL[id];const N=12,rnd=rngE(r0*7+v*131+(est==='C'?5:0)),comic=est==='C',D=Math.ceil(r0*2.9/2)*2,r=comic?R:1.5,FR=FUEGO[est].slice(2).map(hex),HU=HUMO[est].map(hex),tin=hex('#0a0810'),out=[];
 const B=Array.from({length:comic?10:15},(_,i)=>{const a=i*2.4+rnd()*.8,q=i?Math.sqrt(rnd()*.85+.15):0;return{a,q,s:.3+rnd()*.26,k:rnd()*.12,v:.75+rnd()*.5}});
 for(let f=0;f<N;f++){const t=(f+.5)/N,[c,x]=lienzoR(D,D,r),L=Math.ceil(D*r),im=x.createImageData(L,L),d=im.data,cr=1-Math.pow(1-lim(t*2.4),3),cam=new Float32Array(L*L),lad=new Float32Array(L*L);
  const bb=B.map(b=>{const u=lim((t-b.k)/(1-b.k)),ab=r0*b.q*.72*(.4+.6*cr),fin=lim((t-.42)/.5*b.v),sz=r0*b.s*(.62+.75*cr)*(1-(comic?fin*fin*1.05:fin*.45));return[D/2+Math.cos(b.a)*ab,D/2+Math.sin(b.a)*ab*.82-u*u*r0*.3,Math.max(.01,sz)]});
  for(let j=0;j<L;j++)for(let i=0;i<L;i++){const X=(i+.5)/r,Y=(j+.5)/r;let m=0,g=0,lz=0;for(const[bx,by,s]of bb){const dx=X-bx,dy=Y-by,q2=dx*dx+dy*dy;if(q2<s*s){const q=1-Math.sqrt(q2)/s;if(q>g){g=q;lz=-(dx*.6+dy*.8)/s}m=m>q?m+q*.12:q+m*.12}}lad[j*L+i]=lz;
   if(m>0&&!comic)m-=(ruidoR(X*.24+v*9,Y*.24-t*2)-.3)*.5*lim(t*1.6)+Math.max(0,t-.5)*ruidoR(X*.42+9,Y*.42+v)*1.25;cam[j*L+i]=m}
  for(let j=0;j<L;j++)for(let i=0;i<L;i++){const n=j*L+i,m=cam[n];let col=null;
   if(m>0){const X=(i+.5)/r-D/2,Y=(j+.5)/r-D/2,cen=lim(1.1-Math.hypot(X,Y*1.15)/r0),lz=lad[n];
    /* calor: manda el centro; el ruido solo muerde los bordes */
    const cal=cen*1.05+m*.55+(est==='A'?.18:.27)-t*1.9+lz*.12+(comic?0:(ruidoR(X*.3+40,Y*.3+t*3)-.5)*.55),PAL=cal>0?FR:HU;let q=lim(cal>0?cal*1.15:.5+lz*.62+(comic?0:(ruidoR(X*.35,Y*.35+t*4)-.5)*.5-t*.12),0,.999)*(comic?PAL.length:PAL.length-1);
    if(comic)q|=0;else{const k=q|0;q=k+(q-k>(BY[((j&3)<<2)|(i&3)]+.5)/16?1:0)}col=PAL[Math.min(PAL.length-1,q)]}
   else if(comic){for(let e=1;e<=3&&!col;e++)if(cam[n-e]>0||cam[n+e]>0||cam[n-e*L]>0||cam[n+e*L]>0)col=tin}
   if(col){const a=n*4;d[a]=col[0];d[a+1]=col[1];d[a+2]=col[2];d[a+3]=!comic&&t>.55&&m>0?255*(1-(t-.55)*1.5):255}}
  x.putImageData(im,0,0);out.push(c)}
 return EXPL[id]={F:out,D,r0}}
/* estallido de tinta: la estrella de picos que sale un instante antes de la explosión en el cómic */
const PICOS={};function estrella(rad,n,col,borde){const id=[rad,n,col].join();if(PICOS[id])return PICOS[id];const D=rad*2+8,[c,x]=lienzoR(D,D,R),pt=(k,m)=>{const a=k/(n*2)*6.2832,q=(k%2?.5:.82+h2r(k*7,rad)*.3)*rad*m;return[D/2+Math.cos(a)*q,D/2+Math.sin(a)*q*.86]};
 for(const[m,co]of[[1.12,borde],[1,col],[.62,'#ffffff']]){x.fillStyle=co;x.beginPath();for(let k=0;k<n*2;k++){const[a,b]=pt(k,m);k?x.lineTo(a,b):x.moveTo(a,b)}x.fill()}return PICOS[id]=c}

/* ---------- luz ---------- */
/* mancha de luz tramada, para sumar */
const HALOS={};function halo(col,rad){const id=col+rad;if(HALOS[id])return HALOS[id];const D=rad*2,r=1.5,[c,x]=lienzoR(D,D,r),L=Math.ceil(D*r),im=x.createImageData(L,L),d=im.data,C=hx(col);
 for(let j=0;j<L;j++)for(let i=0;i<L;i++){const q=Math.hypot(i+.5-L/2,(j+.5-L/2)*1.25)/(L/2);if(q>=1)continue;const v=Math.pow(1-q,1.7)*5,k=v|0,n=k+(v-k>(BY[((j&3)<<2)|(i&3)]+.5)/16?1:0);if(!n)continue;const a=(j*L+i)*4;d[a]=C[0];d[a+1]=C[1];d[a+2]=C[2];d[a+3]=n*30}
 x.putImageData(im,0,0);return HALOS[id]=c}
/* mapa de luz: la noche de fondo, y cada luz suma encima. Se tiñe por escalones con trama, al tamaño lógico */
const[MLUZ,MX]=lienzoR(W,H,1),SUAVES={};
function luzSuave(col){if(SUAVES[col])return SUAVES[col];const[c,x]=lienzoR(128,128,1),g=x.createRadialGradient(64,64,0,64,64,64),C=hx(col).join(',');g.addColorStop(0,`rgba(${C},1)`);g.addColorStop(.3,`rgba(${C},.62)`);g.addColorStop(.65,`rgba(${C},.2)`);g.addColorStop(1,`rgba(${C},0)`);x.fillStyle=g;x.fillRect(0,0,128,128);return SUAVES[col]=c}
function mapaLuz(noche,L,trama){MX.globalCompositeOperation='source-over';MX.globalAlpha=1;MX.fillStyle=noche;MX.fillRect(0,0,W,H);MX.globalCompositeOperation='screen';/* sumar sin quemar */
 for(const[x,y,r,col,a=1]of L){MX.globalAlpha=lim(a);MX.drawImage(luzSuave(col),x-r,y-r*.8,r*2,r*1.6)}MX.globalAlpha=1;MX.globalCompositeOperation='source-over';if(!trama)return MLUZ;
 const im=MX.getImageData(0,0,W,H),d=im.data,E=16;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const a=(j*W+i)*4,b=(BY[((j&3)<<2)|(i&3)]+.5)/16;for(let q=0;q<3;q++){const v=d[a+q]/E,k=v|0;d[a+q]=Math.min(255,(k+(v-k>b?1:0))*E)}}
 MX.putImageData(im,0,0);return MLUZ}

/* ---------- proyectiles propios, uno por tipo de arma, dibujados con el motor ---------- */
const PROY={};function proyectil(est,b){const t=b.gr?'granada':b.mis?'misil':b.area&&b.gordo?'cargado':b.gordo?'gordo':'bala',col=b.col,id=est+t+col;if(PROY[id])return PROY[id];const cl='#'+nucleo(col).map(v=>v.toString(16).padStart(2,'0')).join(''),bl='#fffbe8';let s;
 if(t==='granada')s=raster(9,9,[['e',4.5,4.8,3.4,3.4,'#4a5a3a',{m:'metal'}],['r',3.4,.6,2.4,1.6,LAT2],['e',3.4,3.8,.8,.8,'#a8c080',{n:1}],['r',5.8,1,1.4,.9,'#ff9a3c',{glow:1}]]);
 else if(t==='misil')s=raster(12,6,[['p',[2,1.4,8,1.4,11,3,8,4.6,2,4.6],GM4,{m:'metal'}],['r',.6,2.2,1.8,1.6,'#ff9a3c',{glow:1}]]);
 else{const L=t==='cargado'?15:t==='gordo'?14:11,A=t==='bala'?1.35:2.3,y=A+1;s=raster(L+2,Math.ceil(y*2),[['p',[.6,y,L*.55,y-A*.72,L*.55,y+A*.72],col,{glow:1}],['e',L*.72,y,L*.27,A,col,{glow:1}],['e',L*.77,y,L*.18,A*.62,cl,{glow:1}],['e',L*.82,y,L*.1,A*.34,bl,{glow:1}]])}
 if(est==='C')s=contorno(vivo(s,1.2),[['#0a0810',3]]);return PROY[id]=s}
/* bala enemiga: conserva el ribete rojo; en el cómic, además, tinta */
const BALC={};function balaEn(est,col){if(est!=='C')return sprBala(col);return BALC[col]||(BALC[col]=contorno(sprBala(col),[['#0a0810',3]]))}
/* fogonazo del cañón: estrella alargada en tres tamaños */
const FOGO={};function fogonA(est,col,k){const id=est+col+k;if(FOGO[id])return FOGO[id];const e=[1,.72,.42][k],c1=est==='A'?col:'#ffb347',P_=[['p',[2,9,8,9-3.4*e,9,9-7*e,11,9-2.6*e,20*e+3,9,11,9+2.6*e,9,9+7*e,8,9+3.4*e],c1,{glow:1}],['p',[3,9,8,9-1.8*e,15*e+3,9,8,9+1.8*e],'#fff2c0',{glow:1}]];let s=raster(24,18,P_);if(est==='C')s=contorno(s,[['#0a0810',3]]);return FOGO[id]=s}

/* rayo eléctrico a píxel: quiebros por tramos, sin suavizado */
function rayoPix(g,pts,col,an,sem){const rnd=rngE(sem);for(let i=1;i<pts.length;i++){const[x0,y0]=pts[i-1],[x1,y1]=pts[i],n=Math.max(2,Math.hypot(x1-x0,y1-y0)/13|0),nx=-(y1-y0)/n/13,ny=(x1-x0)/n/13;let a=x0,b=y0;for(let k=1;k<=n;k++){const q=k<n?(rnd()-.5)*11:0,c=x0+(x1-x0)*k/n+nx*q,d=y0+(y1-y0)*k/n+ny*q,m=Math.max(Math.abs(c-a),Math.abs(d-b))|0;g.fillStyle=col;for(let s=0;s<=m;s++)g.fillRect(Math.round(a+(c-a)*s/(m||1)-an/2),Math.round(b+(d-b)*s/(m||1)-an/2),an,an);a=c;b=d}}}

/* ---------- números de daño ---------- */
const NUMS={};function numero(est,v,col,crit){const id=est+v+col+crit;if(NUMS[id])return NUMS[id];const t=String(v),tam=est==='C'?(crit?19:14):(crit?13:10),[c,x]=lienzoR(t.length*tam*.62+8,tam+6,R);x.font=tam+'px "Jersey 10"';x.textBaseline='middle';x.textAlign='center';x.lineJoin='round';const X=c.width/2,Y=c.height/2;
 x.strokeStyle='#0a0810';x.lineWidth=est==='C'?4:2.4;x.strokeText(t,X,Y+(est==='C'?1:.6));x.strokeText(t,X,Y);x.fillStyle=est==='C'&&crit?'#ffe35a':col;x.fillText(t,X,Y);return NUMS[id]=c}
