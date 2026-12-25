/* Laboratorio de estilos de combate · suelos.
   Un mismo relieve (barrancos en los bordes, camino, cráteres, barro cuarteado, restos) pintado de tres maneras. */
const AW=W*R,AH=H*R;
/* paletas del planeta rojo, de la sombra a la luz */
const PAL_S={
 A:['#2a1714','#3b201a','#4d2a21','#613528','#754230','#8a513b','#a06449','#b67c5c'],
 B:['#0d0a16','#171124','#231830','#33203a','#472a42','#5e3746','#7a4a4c','#9a6654'],
 C:['#3a1420','#6e2622','#a03c26','#c8562c','#e07a3c','#f0a058']};
const TINTA='#1a0a12';

/* ---------- el relieve, a tamaño lógico: se calcula una vez ---------- */
let RELIEVE=null;
function relieve(sem){if(RELIEVE)return RELIEVE;const rnd=rngE(sem),N=W*H,alt=new Float32Array(N),borde=new Float32Array(N),cam=new Float32Array(N),barro=new Float32Array(N),s=sem*.37;
 const cr=[];for(let t=0;cr.length<8&&t<400;t++){const r=11+rnd()*22,x=50+rnd()*(W-100),y=52+rnd()*(H-100);if(cr.every(c=>Math.hypot(c[0]-x,(c[1]-y)*1.6)>c[2]+r+16)&&Math.abs(y-yCam(x))>r*.7+16)cr.push([x,y,r])}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const n=y*W+x;
  let h=ruidoR(x*.016+s,y*.024)*5+ruidoR(x*.05+s,y*.075+9)*2.1+ruidoR(x*.16,y*.22+s)*.7+Math.sin((x*.5+y*1.6+ruidoR(x*.02,y*.03+s)*60)*.11)*.5*ruidoR(x*.012+3,y*.018+s);
  const dc=Math.abs(y-yCam(x))*.93+(ruidoR(x*.09,y*.09+s)-.5)*7;cam[n]=lim(1-dc/14);h-=cam[n]*1.2;
  for(const[cx,cy,r]of cr){const q=Math.hypot(x-cx,(y-cy)*1.6)/r;if(q<1)h-=(1-q*q)*r*.24;if(q>.8&&q<1.4)h+=(1-Math.abs(q-1.05)/.35)*r*.09}
  alt[n]=h;
  /* el barranco: lo que queda por encima de 0 es la meseta que cierra el escenario */
  borde[n]=9+ruidoR(x*.022+s,y*.022)*24+ruidoR(x*.11,y*.11+s)*7-Math.min(x*1.05,(W-x)*1.05,y*.86,(H-y)*1.25);
  barro[n]=lim((ruidoR(x*.013+s+40,y*.02+7)-.6)*7)*(1-cam[n])}
 /* luz del relieve: pendiente contra una luz que entra por arriba a la izquierda */
 const luz=new Float32Array(N);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const n=y*W+x;luz[n]=(alt[n+1]-alt[n-1])*.62+(alt[n+W]-alt[n-W])*.78}
 return RELIEVE={cr,luz,borde,cam,barro,alt,sem}}
const yCam=x=>206+Math.sin(x*.0105+.6)*34+Math.sin(x*.027)*11;
/* lectura suave de un campo lógico en coordenadas reales */
function toma(A,X,Y){X=lim(X-.5,0,W-1.001);Y=lim(Y-.5,0,H-1.001);const i=X|0,j=Y|0,u=X-i,v=Y-j,n=j*W+i;return(A[n]*(1-u)+A[n+1]*u)*(1-v)+(A[n+W]*(1-u)+A[n+W+1]*u)*v}
/* barro cuarteado: distancia a la junta más cercana entre placas */
function junta(X,Y){const T=9.5,ix=Math.floor(X/T),iy=Math.floor(Y/T);let a=1e9,b=1e9;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const cx=ix+i,cy=iy+j,d=Math.hypot((cx+.5+(h2r(cx,cy)-.5)*.86)*T-X,(cy+.5+(h2r(cx+71,cy+13)-.5)*.86)*T-Y);if(d<a){b=a;a=d}else if(d<b)b=d}return b-a}
/* trama de puntos de imprenta para el cómic: umbral de 0 a 1 */
const tramaP=(i,j)=>.5+.25*(Math.cos((i+j)*.5712)+Math.cos((i-j)*.5712));

/* ---------- restos: se dibujan con el motor del juego ---------- */
const HUESO_='#c8b48e';
const RESTOS={
 chapa:()=>[26,16,[['p',[2,11,9,3,22,5,24,12,14,14],GM2,{m:'metal',s:1.2}],['p',[9,3,13,1.5,17,4],GM3,{m:'metal'}],['l',6,10,20,7,.6,GM4],['e',18,9.4,1.1,1,RUST],['l',11,12,10,15,.7,RUST]]],
 costillar:()=>[34,20,[['l',3,16,30,13,1.7,HUESO_],...[0,1,2,3,4].flatMap(i=>[['l',7+i*5,15.4-i*.5,5.5+i*5,8-i*.3,1.3,HUESO_],['l',5.5+i*5,8-i*.3,8+i*5,3.6,1.1,HUESO_]]),['e',31,12.6,2.4,2,HUESO_]]],
 caja:()=>[18,15,[['p',[2,6,9,3,16,6,16,12,9,14,2,12],'#5a4430',{m:'cuero',s:1}],['p',[2,6,9,3,16,6,9,9],'#7a5c3c'],['l',9,9,9,14,.7,'#3a2a1c'],['l',4,5,11,8,.6,LAT2]]],
 mata:()=>[16,14,[...[-1.1,-.6,-.2,.2,.7,1.15].map((a,i)=>['l',8,13,8+Math.sin(a)*8,13-Math.cos(a)*(8+i%2*3),1,i%2?'#6a5a2e':'#86743a'])]],
 sonda:()=>[20,22,[['l',10,9,4,20,1.1,GM1],['l',10,9,16,20,1.1,GM1],['l',10,9,11,21,1.1,GM1],['r',6,5,8,6,GM2,{m:'metal'}],['p',[5,5,10,1,15,5],LAT2],['r',8,7,3,1.6,'#3a6a7a']]]};

/* ---------- pintar ---------- */
/* devuelve {c: lienzo, luces: [[x,y,radio,color]…] fijas del suelo} */
function pintaSuelo(est,sem=11){const T=relieve(sem),pal=PAL_S[est],np=pal.length,RP=pal.map(hex),[c,x]=cv2(W,H),im=x.createImageData(AW,AH),d=im.data,comic=est==='C',PARED=comic?17:15;
 const cima=new Int32Array(AW).fill(-99999),tin=hex(TINTA),luces=[];
 /* fisuras con brillo: solo en el estilo de luz */
 const fis=[];if(est==='B'){const rnd=rngE(sem+5);for(let k=0;k<6;k++){let X=70+k*96+rnd()*40,Y=k%2?278+rnd()*30:92+rnd()*46;const L=[[X,Y]];let a=rnd()*6.28;for(let s=0;s<6;s++){a+=(rnd()-.5)*1.5;X+=Math.cos(a)*9;Y+=Math.sin(a)*6;L.push([X,Y])}fis.push(L);luces.push([L[3][0],L[3][1],58,'#ff6a2a'],[L[1][0],L[1][1],30,'#ffb347'])}}
 for(let j=0;j<AH;j++){const Y=(j+.5)/R;for(let i=0;i<AW;i++){const X=(i+.5)/R,e=toma(T.borde,X,Y),a=(j*AW+i)*4;let t,col=null;
   const med=comic?1-tramaP(i,j):(BY[((j>>1&3)<<2)|(i>>1&3)]+.5)/16;
   if(e>0){/* la meseta de los bordes */
    if(j-cima[i]!==1&&cima[i]!==j-1&&j>0){/* nada */}
    cima[i]=j;t=(comic?.16:est==='B'?.1:.2)+toma(T.luz,X,Y)*.11+(ruidoR(X*.35,Y*.35)-.5)*(comic?.05:.16);
    const filoB=toma(T.borde,X,Y+1.7)<=0,filoA=toma(T.borde,X,Y-1.3)<=0;if(filoB)t=comic?.86:.74;else if(filoA&&!comic)t=.56;
    if(comic&&(toma(T.borde,X,Y-1.1)<=0||toma(T.borde,X-1.1,Y)<=0||toma(T.borde,X+1.1,Y)<=0))col=tin}
   else{const prof=(j-cima[i])/R;
    if(prof<PARED&&cima[i]>-9999){/* la pared del barranco: estratos y grietas verticales */
     const q=prof/PARED,ve=ruidoR(X*.55,Y*.09+3);t=(comic?.5:.46)-q*.34+(ve-.5)*.34+(Math.sin((prof+ruidoR(X*.07,2)*5)*1.5)>.55?.1:0);
     if(comic){t=q<.55?.46:.26;if(ve>.7&&ve<.76||prof<1||q>.93)col=tin}else if(ve>.72&&ve<.755)t-=.22;if(!comic&&q>.9)t-=.1}
    else{/* el terreno */
     t=(comic?.6:.5)+toma(T.luz,X,Y)*(comic?.2:.17);const cm=toma(T.cam,X,Y),br=toma(T.barro,X,Y);
     if(!comic)t+=(ruidoR(X*.9,Y*.9)-.5)*.1+(ruidoR(X*.23,Y*.31+5)-.5)*.13;
     /* el camino: más claro y liso, con dos rodadas */
     if(cm>0){t+=Math.min(cm,.5)*(comic?.22:.17);const rod=Math.abs(Math.abs(Y-yCam(X))-4.6);if(rod<1.3&&(X*.8|0)%5<4&&ruidoR(X*.06,7)>.32)t-=comic?.2:.15}
     if(br>.12&&!cm){const g=junta(X,Y);if(g<(comic?1:.75)*Math.min(1,br*1.6)){if(comic)col=tin;else t-=.3*Math.min(1,br*1.5)}else t+=.04*br+(g<1.6?.07:0)*br}
     /* sombra que arroja la meseta */
     if(prof<PARED+9&&cima[i]>-9999)t-=.2*(1-(prof-PARED)/9);else if(toma(T.borde,X-6,Y-3)>0)t-=.15;
     if(comic)for(const[cx,cy,r]of T.cr){const q=Math.hypot(X-cx,(Y-cy)*1.6);if(Math.abs(q-r)<1.1+Math.max(0,(X-cx+(Y-cy)*1.6)/r)*.7){col=tin;break}}}}
   if(!col){const v=lim(t,0,.999)*(np-1),k=v|0;col=RP[Math.min(np-1,k+(v-k>med?1:0))]}
   d[a]=col[0];d[a+1]=col[1];d[a+2]=col[2];d[a+3]=255}}
 x.putImageData(im,0,0);
 /* fisuras: brasa por dentro */
 for(const L of fis)for(const[an,co]of[[3.6,'#2a0e14'],[2.2,'#8a2a14'],[1.3,'#ff6a2a'],[.6,'#ffd08a']]){x.strokeStyle=co;x.lineWidth=an;x.lineJoin='bevel';x.beginPath();L.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()}
 /* piedras sueltas, con su sombra */
 const rnd=rngE(sem+9),libre=(X,Y,m)=>toma(T.borde,X,Y)<-m&&toma(T.borde,X,Y-PARED)<0;
 const PI=[0,1,2,3].map(k=>raster(7+k,5+k,[['e',3.5+k/2,3+k/2,1.5+k*.55,1.1+k*.45,mezclaC(pal[np-3],'#8a7a70',.25)]]));
 for(let k=0;k<(comic?70:170);k++){const X=20+rnd()*(W-40),Y=30+rnd()*(H-50),q=Math.pow(rnd(),2.2)*3.9|0;if(!libre(X,Y,4))continue;x.fillStyle=comic?TINTA:'#00000055';x.fillRect(X+1.5,Y+3+q*.8,3+q,1.2);x.drawImage(PI[q],X,Y)}
 /* restos grandes, siempre en los mismos sitios */
 const claves=['costillar','chapa','mata','caja','mata','sonda','mata','chapa','mata','mata'];let n=0;for(let t=0;t<200&&n<claves.length;t++){const X=46+rnd()*(W-100),Y=58+rnd()*(H-108);if(!libre(X,Y,16)||Math.abs(Y+10-yCam(X+10))<22||T.cr.some(c=>Math.hypot(c[0]-X-12,(c[1]-Y-10)*1.5)<c[2]+12)||Math.hypot(X-W/2,Y-H/2)<54)continue;
  const[w,h,P_]=RESTOS[claves[n++]]();let s=raster(w,h,P_);if(comic)s=contorno(vivo(s),[['#0a0810',3]]);x.fillStyle=comic?'#1a0a12':'#00000060';x.beginPath();x.ellipse(X+w/2+2,Y+h-.5,w*.46,2.6,0,0,6.283);x.fill();x.drawImage(s,X-(comic?3:0),Y-(comic?3:0))}
 /* viñeta suave en los bordes, menos en el cómic */
 if(!comic)light(x,W,H,luces.map(([a,b,r,k])=>[a,b,r*.7,k,.3]),est==='B'?.6:.35);
 return{c,luces}}
