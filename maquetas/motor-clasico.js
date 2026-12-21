/* El rasterizado del juego tal como era hasta la versión 0.48.0 (antes de los materiales, las sombras arrojadas
   y la rampa de seis tonos). Solo lo usan las maquetas, para enseñar el antes: motor.html y capitan.html. */
const RCC={};function rampClasica(c){if(RCC[c])return RCC[c];const[h,s,l]=rgb2hsl(hex(c));return RCC[c]=[-.27,-.13,0,.11,.21].map(d=>hsl2hex(d<0?toward(h,235,-d*45):toward(h,50,d*35),s*(d<0?.95:.85),l+d)).map(hex)}
function rasterClasico(w,h,P,flash=false){const W2=(w+2)*R,H2=(h+2)*R,N=W2*H2,id=new Int16Array(N).fill(-1),tv=new Float32Array(N);
 P.forEach((p,k)=>{const o=typeof p[p.length-1]==='object'&&!Array.isArray(p[p.length-1])?p[p.length-1]:{};p.o=o;p.c=o===p[p.length-1]?p[p.length-2]:p[p.length-1];
  let x0,y0,x1,y1,hor=1;const t=p[0];
  if(t==='r'){x0=p[1];y0=p[2];x1=x0+p[3];y1=y0+p[4]}else if(t==='e'){x0=p[1]-p[3];x1=p[1]+p[3];y0=p[2]-p[4];y1=p[2]+p[4]}
  else if(t==='p'){const a=p[1];x0=1e9;y0=1e9;x1=-1e9;y1=-1e9;let ar=0;for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){x0=Math.min(x0,a[i]);x1=Math.max(x1,a[i]);y0=Math.min(y0,a[i+1]);y1=Math.max(y1,a[i+1]);ar+=a[j]*a[i+1]-a[i]*a[j+1]}hor=ar>0?-1:1}
  else{const r=p[5]/2+1;x0=Math.min(p[1],p[3])-r;x1=Math.max(p[1],p[3])+r;y0=Math.min(p[2],p[4])-r;y1=Math.max(p[2],p[4])+r}
  p.sm=(x1-x0)*(y1-y0)<=4.5;const fino=o.n||p.sm,vol=!fino&&o.t==null,rc=t==='r'?(o.rr??(fino?0:Math.min(1.4,Math.min(x1-x0,y1-y0)*.38))):0;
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
   if(ins){const n=(j+R)*W2+i+R;id[n]=k;tv[n]=o.t!=null?o.t:l}}});
 const[c,x]=cv2(w+2,h+2),im=x.createImageData(W2,H2),d=im.data,G=k=>P[k].o.g??k,O=hex(OUT),SO={};
 /* contorno tintado: el tono más oscuro de la pieza, mezclado con el negro del contorno */
 const selOut=k=>SO[k]||(SO[k]=(r=>[(r[0]+O[0]*1.4)/2.4|0,(r[1]+O[1]*1.4)/2.4|0,(r[2]+O[2]*1.4)/2.4|0])(rampClasica(P[k].c)[0]));
 for(let j=0;j<H2;j++)for(let i=0;i<W2;i++){const n=j*W2+i,k=id[n];let col=null;
  if(k<0){const ab=j<H2-1?id[n+W2]:-1,de=i<W2-1?id[n+1]:-1;
   if(ab>=0||de>=0||(j>0&&id[n-W2]>=0)||(i>0&&id[n-1]>=0)){const q=ab>=0?ab:de;col=q>=0&&!P[q].o.glow?selOut(q):O}}
  else if(P[k].o.glow){/* luz: el borde conserva su color y solo el centro de las luces grandes se aclara */
   col=id[n-1]===k&&id[n+1]===k&&id[n-W2]===k&&id[n+W2]===k?nucleo(P[k].c):hex(P[k].c)}
  else{const p=P[k],RP=rampClasica(p.c);const v=tv[n]*4;let ti=Math.floor(v);const fr=v-ti;if(fr>.64||(fr>.36&&((i+j)&1)))ti++;ti=Math.max(1,Math.min(4,ti));
   if(ti<4&&(id[n-1]<0||id[n-W2]<0))ti++;else if(ti>1&&(id[n+1]<0||id[n+W2]<0))ti--;
    for(const m of[n-1,n+1,n-W2,n+W2]){const q=id[m];if(q>k&&G(q)!==G(k)&&!P[q].o.glow&&!P[q].o.n&&!P[q].sm){ti=Math.max(0,ti-2);break}}
   col=RP[ti]}
  if(col){const a=n*4;if(flash){d[a]=d[a+1]=d[a+2]=255}else{d[a]=col[0];d[a+1]=col[1];d[a+2]=col[2]}d[a+3]=255}}
 x.putImageData(im,0,0);return c}
