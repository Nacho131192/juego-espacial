/* Prueba de estilo · motor de dibujo mejorado (raster2). No toca el juego: es una copia de raster() (juego/js/gfx.js)
   con cuatro cambios, para comparar:
   1. Rectángulos con las esquinas redondeadas (radio automático, o el que diga o.rr; o.rr:0 los deja rectos).
   2. Volumen en rectángulos y polígonos: el borde de cada pieza se aclara del lado de la luz (arriba a la izquierda)
      y se oscurece del lado contrario, como si fuera una pieza abombada y no una lámina plana.
   3. Juntas más suaves: donde una pieza tapa a otra, la línea de separación es una sombra, no una raya negra.
   4. Contorno selectivo: del lado de la luz, el contorno toma un tono oscuro del color de la pieza en vez del negro.
   Además, chaikin() suaviza un polígono (lo usan los dibujos rehechos, no el motor). */

/* suaviza un polígono cortando sus esquinas (algoritmo de Chaikin); fijos: índices de vértices que se quedan en punta */
function chaikin(a,it=2,fijos=[]){let P=[];for(let i=0;i<a.length;i+=2)P.push([a[i],a[i+1],fijos.includes(i/2)]);
 for(let k=0;k<it;k++){const Q=[];for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];
  if(p[2])Q.push(p);else{Q.push([p[0]*.75+q[0]*.25,p[1]*.75+q[1]*.25,false])}
  if(q[2]){Q.push([p[0]*.25+q[0]*.75,p[1]*.25+q[1]*.75,false])}else Q.push([p[0]*.25+q[0]*.75,p[1]*.25+q[1]*.75,false])}P=Q}
 return P.flatMap(p=>[p[0],p[1]])}
/* distancia de un punto al borde de un polígono y normal hacia fuera del lado más cercano */
function bordePol2(X,Y,a){let best=1e9,nx=0,ny=0;for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){const x1=a[j],y1=a[j+1],x2=a[i],y2=a[i+1],d=segd(X,Y,x1,y1,x2,y2);
  if(d<best){best=d;const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1;nx=dy/L;ny=-dx/L}}
 /* orientación: que la normal apunte hacia fuera */
 let area=0;for(let i=0,j=a.length-2;i<a.length;j=i,i+=2)area+=(a[j]*a[i+1]-a[i]*a[j+1]);if(area>0){nx=-nx;ny=-ny}return[best,nx,ny]}
const LUZ2=[-.6,-.8];
function raster2(w,h,P,flash=false,O2={}){const BV=O2.bisel??1.3,KV=O2.volumen??.48,W2=(w+2)*R,H2=(h+2)*R,N=W2*H2,id=new Int16Array(N).fill(-1),tv=new Float32Array(N);
 P.forEach((p,k)=>{const o=typeof p[p.length-1]==='object'&&!Array.isArray(p[p.length-1])?p[p.length-1]:{};p.o=o;p.c=o===p[p.length-1]?p[p.length-2]:p[p.length-1];
  let x0,y0,x1,y1;const t=p[0];
  if(t==='r'){x0=p[1];y0=p[2];x1=x0+p[3];y1=y0+p[4]}else if(t==='e'){x0=p[1]-p[3];x1=p[1]+p[3];y0=p[2]-p[4];y1=p[2]+p[4]}
  else if(t==='p'){const a=p[1];x0=1e9;y0=1e9;x1=-1e9;y1=-1e9;for(let i=0;i<a.length;i+=2){x0=Math.min(x0,a[i]);x1=Math.max(x1,a[i]);y0=Math.min(y0,a[i+1]);y1=Math.max(y1,a[i+1])}}
  else{const r=p[5]/2+1;x0=Math.min(p[1],p[3])-r;x1=Math.max(p[1],p[3])+r;y0=Math.min(p[2],p[4])-r;y1=Math.max(p[2],p[4])+r}
  p.sm=(x1-x0)*(y1-y0)<=4.5;const fino=o.n||p.sm,rc=t==='r'?(o.rr??(fino?0:Math.min(1.4,Math.min(x1-x0,y1-y0)*.38))):0;
  for(let j=Math.max(0,Math.floor(y0*R));j<Math.min(h*R,Math.ceil(y1*R));j++)for(let i=Math.max(0,Math.floor(x0*R));i<Math.min(w*R,Math.ceil(x1*R));i++){const X=(i+.5)/R,Y=(j+.5)/R;let ins=false,l=.5;
   const u=(X-x0)/(x1-x0||1),v=(Y-y0)/(y1-y0||1);
   if(t==='r'){ins=X>=x0&&X<x1&&Y>=y0&&Y<y1;
    /* esquinas redondeadas */
    if(ins&&rc>0){const cx=Math.min(Math.max(X,x0+rc),x1-rc),cy=Math.min(Math.max(Y,y0+rc),y1-rc);if(Math.hypot(X-cx,Y-cy)>rc)ins=false}
    l=.66-.32*v-.1*u;
    if(!fino&&o.t==null){const e=Math.min(X-x0,x1-X,Y-y0,y1-Y);if(e<BV){const nx=X-x0===e?-1:x1-X===e?1:0,ny=nx?0:(Y-y0===e?-1:1);l+=-(nx*LUZ2[0]+ny*LUZ2[1])*KV*(1-e/BV)}}}
   else if(t==='e'){const nx=(X-p[1])/p[3],ny=(Y-p[2])/p[4],d=nx*nx+ny*ny;ins=d<=1;const nz=Math.sqrt(Math.max(0,1-d));l=.5+.5*(-.45*nx-.6*ny+.66*nz)}
   else if(t==='p'){ins=pip(X,Y,p[1]);l=.7-.38*v-.1*u;
    if(ins&&!fino&&o.t==null){const[e,nx,ny]=bordePol2(X,Y,p[1]);if(e<BV)l+=-(nx*LUZ2[0]+ny*LUZ2[1])*KV*(1-e/BV)}}
   else{ins=segd(X,Y,p[1],p[2],p[3],p[4])<=p[5]/2;l=.62}
   if(ins){const n=(j+R)*W2+i+R;id[n]=k;tv[n]=o.t!=null?o.t:l}}});
 const[c,x]=cv2(w+2,h+2),im=x.createImageData(W2,H2),d=im.data,G=k=>P[k].o.g??k,O=hex(OUT);
 const selOut=k=>{const r=ramp(P[k].c)[0];return[(r[0]+O[0]*1.4)/2.4|0,(r[1]+O[1]*1.4)/2.4|0,(r[2]+O[2]*1.4)/2.4|0]};
 for(let j=0;j<H2;j++)for(let i=0;i<W2;i++){const n=j*W2+i,k=id[n];let col=null;
  if(k<0){const ab=j<H2-1?id[n+W2]:-1,de=i<W2-1?id[n+1]:-1,ar=j>0?id[n-W2]:-1,iz=i>0?id[n-1]:-1;
   if(ab>=0||de>=0||ar>=0||iz>=0){/* contorno: tintado del lado de la luz (encima o a la izquierda de la pieza) */
    const q=ab>=0?ab:de>=0?de:-1;col=q>=0&&!P[q].o.glow&&O2.selOut!==false?selOut(q):O}}
  else if(P[k].o.glow){col=id[n-1]===k&&id[n+1]===k&&id[n-W2]===k&&id[n+W2]===k?nucleo(P[k].c):hex(P[k].c)}
  else{const p=P[k],RP=ramp(p.c);const v=tv[n]*4;let ti=Math.floor(v);const fr=v-ti;if(fr>.64||(fr>.36&&((i+j)&1)))ti++;ti=Math.max(1,Math.min(4,ti));
   if(ti<4&&(id[n-1]<0||id[n-W2]<0))ti++;else if(ti>1&&(id[n+1]<0||id[n+W2]<0))ti--;
   /* junta: sombra suave bajo la pieza de encima (dos tonos menos), no una raya negra */
   for(const m of[n-1,n+1,n-W2,n+W2]){const q=id[m];if(q>k&&G(q)!==G(k)&&!P[q].o.glow&&!P[q].o.n&&!P[q].sm){ti=O2.juntas===false?0:Math.max(0,ti-2);break}}
   col=RP[ti]}
  if(col){const a=n*4;if(flash){d[a]=d[a+1]=d[a+2]=255}else{d[a]=col[0];d[a+1]=col[1];d[a+2]=col[2]}d[a+3]=255}}
 x.putImageData(im,0,0);return c}

/* el motor de antes (versión A), para comparar: copia de raster() tal como estaba en la versión 0.22.0 */
function rasterA(w,h,P,flash=false){const W2=(w+2)*R,H2=(h+2)*R,N=W2*H2,id=new Int16Array(N).fill(-1),tv=new Float32Array(N);
 P.forEach((p,k)=>{const o=typeof p[p.length-1]==='object'&&!Array.isArray(p[p.length-1])?p[p.length-1]:{};p.o=o;p.c=o===p[p.length-1]?p[p.length-2]:p[p.length-1];
  let x0,y0,x1,y1;const t=p[0];
  if(t==='r'){x0=p[1];y0=p[2];x1=x0+p[3];y1=y0+p[4]}else if(t==='e'){x0=p[1]-p[3];x1=p[1]+p[3];y0=p[2]-p[4];y1=p[2]+p[4]}
  else if(t==='p'){const a=p[1];x0=1e9;y0=1e9;x1=-1e9;y1=-1e9;for(let i=0;i<a.length;i+=2){x0=Math.min(x0,a[i]);x1=Math.max(x1,a[i]);y0=Math.min(y0,a[i+1]);y1=Math.max(y1,a[i+1])}}
  else{const r=p[5]/2+1;x0=Math.min(p[1],p[3])-r;x1=Math.max(p[1],p[3])+r;y0=Math.min(p[2],p[4])-r;y1=Math.max(p[2],p[4])+r}
  p.sm=(x1-x0)*(y1-y0)<=4.5;
  for(let j=Math.max(0,Math.floor(y0*R));j<Math.min(h*R,Math.ceil(y1*R));j++)for(let i=Math.max(0,Math.floor(x0*R));i<Math.min(w*R,Math.ceil(x1*R));i++){const X=(i+.5)/R,Y=(j+.5)/R;let ins=false,l=.5;
   const u=(X-x0)/(x1-x0||1),v=(Y-y0)/(y1-y0||1);
   if(t==='r'){ins=X>=x0&&X<x1&&Y>=y0&&Y<y1;l=.72-.42*v-.14*u;if(j===Math.floor(y0*R))l+=.22;if(j===Math.ceil(y1*R)-1)l-=.18;if(i===Math.ceil(x1*R)-1)l-=.1}
   else if(t==='e'){const nx=(X-p[1])/p[3],ny=(Y-p[2])/p[4],d=nx*nx+ny*ny;ins=d<=1;const nz=Math.sqrt(Math.max(0,1-d));l=.5+.5*(-.45*nx-.6*ny+.66*nz)}
   else if(t==='p'){ins=pip(X,Y,p[1]);l=.74-.46*v-.14*u}
   else{ins=segd(X,Y,p[1],p[2],p[3],p[4])<=p[5]/2;l=.62}
   if(ins){const n=(j+R)*W2+i+R;id[n]=k;tv[n]=o.t!=null?o.t:l}}});
 const[c,x]=cv2(w+2,h+2),im=x.createImageData(W2,H2),d=im.data,G=k=>P[k].o.g??k,O=hex(OUT);
 for(let j=0;j<H2;j++)for(let i=0;i<W2;i++){const n=j*W2+i,k=id[n];let col=null;
  if(k<0){if((i>0&&id[n-1]>=0)||(i<W2-1&&id[n+1]>=0)||(j>0&&id[n-W2]>=0)||(j<H2-1&&id[n+W2]>=0))col=O}
  else if(P[k].o.glow){/* luz: el borde conserva su color y solo el centro de las luces grandes se aclara */
   col=id[n-1]===k&&id[n+1]===k&&id[n-W2]===k&&id[n+W2]===k?nucleo(P[k].c):hex(P[k].c)}
  else{const p=P[k],R=ramp(p.c);const v=tv[n]*4;let ti=Math.floor(v);const fr=v-ti;if(fr>.64||(fr>.36&&((i+j)&1)))ti++;ti=Math.max(1,Math.min(4,ti));
   if(ti<4&&(id[n-1]<0||id[n-W2]<0))ti++;else if(ti>1&&(id[n+1]<0||id[n+W2]<0))ti--;
    for(const m of[n-1,n+1,n-W2,n+W2]){const q=id[m];if(q>k&&G(q)!==G(k)&&!P[q].o.glow&&!P[q].o.n&&!P[q].sm){ti=0;break}}
   col=R[ti]}
  if(col){const a=n*4;if(flash){d[a]=d[a+1]=d[a+2]=255}else{d[a]=col[0];d[a+1]=col[1];d[a+2]=col[2]}d[a+3]=255}}
 x.putImageData(im,0,0);return c}
