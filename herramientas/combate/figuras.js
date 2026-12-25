/* Laboratorio de estilos de combate · figuras.
   Saca de los mismos dibujos del juego un paso de seis fotogramas, el retroceso al atacar, los contornos y los filos de luz.
   Los humanos llevan sus piezas etiquetadas (o.k: piernas, brazoAtras, arma, cuerpo…): basta con mover cada una. */
const LAB={};
/* lienzo con la densidad que se pida (r píxeles reales por píxel lógico); drawImage del juego entiende _r */
function lienzoR(w,h,r){const c=document.createElement('canvas');c.width=Math.ceil(w*r);c.height=Math.ceil(h*r);Object.defineProperty(c,'width',{value:w});Object.defineProperty(c,'height',{value:h});c._r=r;
 const x=c.getContext('2d',{willReadFrequently:true});x.setTransform(r,0,0,r,0,0);x.imageSmoothingEnabled=false;return[c,x]}
const lim=(v,a=0,b=1)=>v<a?a:v>b?b:v,suav=t=>{t=lim(t);return t*t*(3-2*t)};

/* ---------- el paso ---------- */
/* fi: momento del paso (0 a 2π) · z: zancada · e: escala del dibujo (el bruto va ampliado) */
function posa(P,o){const e=o.e||1,z=(o.z??3.1)*e,al=(o.al??2.6)*e,fi=o.fi,an=fi!=null,bote=an?-Math.abs(Math.sin(fi))*1.1*e:0,ret=o.ret||0;
 const mueve=(p,f)=>{const q=[...p];if(q[0]==='p')q[1]=q[1].map((v,i,a)=>i%2?f(a[i-1],v)[1]:f(v,a[i+1])[0]);
  else if(q[0]==='l'){[q[1],q[2]]=f(p[1],p[2]);[q[3],q[4]]=f(p[3],p[4])}
  else if(q[0]==='r'){const cx=p[1]+p[3]/2,cy=p[2]+p[4]/2,[a,b]=f(cx,cy);q[1]+=a-cx;q[2]+=b-cy}
  else{const[a,b]=f(p[1],p[2]);q[1]=a;q[2]=b}return q};
 const centro=p=>p[0]==='p'?p[1].reduce((s,v,i)=>s+(i%2?0:v),0)/(p[1].length/2):p[0]==='l'?(p[1]+p[3])/2:p[0]==='r'?p[1]+p[3]/2:p[1];
 return P.map(p=>{const m=p[p.length-1],k=m&&typeof m==='object'&&!Array.isArray(m)?m.k:'',g=m&&m.g||'';
  if(k==='piernas'){if(!an)return p;if(g==='forro')return mueve(p,(x,y)=>[x+Math.cos(fi)*lim((y-24*e)/(8*e))*z*.3,y+bote]);
   const del=/^(pc|bc)/.test(g)||!/^(pl|bl)/.test(g)&&centro(p)<17.2*e,f=del?fi:fi+Math.PI,dx=Math.cos(f)*z,sube=Math.max(0,Math.sin(f))*al;
   return mueve(p,(x,y)=>[x+dx*lim((y-23*e)/(9*e)),y-sube*lim((y-26*e)/(6*e))+(y<27*e?bote:0)])}
  /* el brazo del arma y el arma dan el retroceso; el de delante acompaña el paso */
  if(k==='brazoAtras'||k==='arma'||k==='pistola'||k==='manoAtras')return mueve(p,(x,y)=>[x-ret*(k==='brazoAtras'?.5:1),y+bote-ret*.35+(an?Math.sin(fi*2)*.25*e:0)]);
  if(k==='brazoDelante')return mueve(p,(x,y)=>[x-(an?Math.cos(fi)*lim((y-14*e)/(9*e))*z*.34:0)-ret*.3,y+bote]);
  return bote||ret?mueve(p,(x,y)=>[x-ret*.22,y+bote]):p})}

/* ---------- de quién es cada dibujo ---------- */
/* devuelve [ancho, alto, función(fotograma), escala, humano] */
function arteDe(k){if(k==='cap')return[CW2,CH2,f=>SOB(capArte2(P.cap.id,f)),1,1];
 if(k.startsWith('c_'))return[CW2,CH2,f=>artTrip2(k.slice(2),f),1,1];
 if(ENE2[k])return[ENE2[k][0],ENE2[k][1],f=>SOB(ENE2[k][2](f)),ENE2[k][1]/CH2,1];return null}

/* ---------- acabados ---------- */
/* silueta de un color */
function silueta(c,col){const[s,x]=lienzoR(c.width,c.height,c._r);x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);return s}
/* contorno de n píxeles reales alrededor de la figura. Deja 3 píxeles lógicos de margen por lado */
function contorno(c,capas){const m=3,[s,x]=lienzoR(c.width+m*2,c.height+m*2,R);
 for(const[col,n]of capas){const q=silueta(c,col);for(let a=0;a<24;a++){const an=a/24*6.2832;x.drawImage(q,m+Math.round(Math.cos(an)*n)/R,m+Math.round(Math.sin(an)*n)/R)}}
 x.drawImage(c,m,m);return s}
/* más color y más contraste, por escalones: tinta de cómic */
function vivo(c,sat=1.3,esc=22){const[s,x]=lienzoR(c.width,c.height,R);x.drawImage(c,0,0);const W2=Math.ceil(c.width*R),H2=Math.ceil(c.height*R),im=x.getImageData(0,0,W2,H2),d=im.data;
 for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const g=d[i]*.3+d[i+1]*.59+d[i+2]*.11;for(let q=0;q<3;q++){let v=g+(d[i+q]-g)*sat;v=128+(v-128)*1.16+7;d[i+q]=lim(Math.round(v/esc)*esc,0,255)}}
 x.putImageData(im,0,0);return s}
/* filo de luz: los píxeles del borde que miran hacia (dx,dy), por dentro del contorno negro */
function filo(c,dx,dy,n=3){const W2=Math.ceil(c.width*R),H2=Math.ceil(c.height*R),[s,x]=lienzoR(c.width,c.height,R),src=c.getContext('2d').getImageData(0,0,W2,H2).data,im=x.createImageData(W2,H2),d=im.data,op=(i,j)=>i>=0&&j>=0&&i<W2&&j<H2&&src[(j*W2+i)*4+3]>40;
 for(let j=0;j<H2;j++)for(let i=0;i<W2;i++){if(!op(i,j)||!op(i+Math.round(dx),j+Math.round(dy))||op(i+Math.round(dx*n),j+Math.round(dy*n)))continue;const a=(j*W2+i)*4;d[a]=d[a+1]=d[a+2]=255;d[a+3]=255}
 x.putImageData(im,0,0);return s}

/* ---------- juego de fotogramas de una figura en un estilo ---------- */
/* {paso:[6], quieto, ataque, golpe, filos:{fotograma:[izq, der]}}. Se hace la primera vez que hace falta */
const FIG={};
function figuraL(k,est){const id=k+est;if(FIG[id])return FIG[id];const A=arteDe(k),comic=est==='C';
 const m0=MOTOR.mat,s0=MOTOR.somb;if(comic){MOTOR.mat=false}
 let F;const hum=!!A;
 if(hum){const[w,h,fn,e]=A,r=o=>raster(w,h,posa(fn(o.fi!=null?.5:0),{...o,e}).map(p=>p));
  F={paso:[0,1,2,3,4,5].map(i=>r({fi:i/6*6.2832,z:comic?3.9:3.1,al:comic?3.4:2.6})),quieto:r({}),ataque:r({ret:comic?3.2:2})}}
 else{const S=spr[k];F={paso:[S[0],S[0],S[0],S[1],S[1],S[1]],quieto:S[0],ataque:S[1]}}
 MOTOR.mat=m0;MOTOR.somb=s0;
 const cap=k==='cap',todas=f=>{F.paso=F.paso.map(f);F.quieto=f(F.quieto);F.ataque=f(F.ataque)};
 F.base={...F,paso:[...F.paso]};
 if(comic){todas(c=>contorno(vivo(c),cap?[['#ffffff',6.4],['#0a0810',3.6]]:[['#0a0810',3.4]]));F.m=3}else F.m=0;
 F.golpe=silueta(F.quieto,comic?'#ffffff':'#fff4e0');F.hum=hum;F.filos=new Map();return FIG[id]=F}
function filosDe(F,c){let q=F.filos.get(c);if(!q){q=[filo(c,-1,-.4),filo(c,1,-.4)];F.filos.set(c,q)}return q}
/* un filo teñido: se guardan por color */
const TENIDOS=new Map();function tenido(c,col){let m=TENIDOS.get(c);if(!m)TENIDOS.set(c,m={});return m[col]||(m[col]=silueta(c,col))}
