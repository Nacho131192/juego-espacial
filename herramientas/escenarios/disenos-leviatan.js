/* Catálogo de escenarios de combate · La ruta del Leviatán
   Abordajes (ballenera y factoría, templo de los Cantores, dentro del leviatán), tierra (lomo de un leviatán, playa de huesos)
   y una vista nueva del espacio de cada sector (estilos 4 a 7).
   Colores de la campaña (leviatan.js y herramientas/leviatan/disenos.js): balleneros en óxido y cuero (#a85a32 / #7a3e22),
   hueso LCAR1…LCAR4, ojos y sangre de leviatán azul (#7fe3ff), Cantores en violeta (#c79bff) y oro de vela (#ffe3a0). */
(()=>{
/* ---------- piezas comunes ---------- */
const NEG='#07080a',OXI='#a85a32',OXI2='#7a3e22',AZ='#7fe3ff',VIO='#c79bff',VELA='#ffe3a0';
const HU1='#c9c1aa',HU2='#b5ad95',HU3='#a89e86',HU4='#d8d0ba',HU0='#6a604e';
const el=(x,X,Y,rx,ry,col,a=0)=>{x.fillStyle=col;x.beginPath();x.ellipse(X,Y,Math.max(.1,rx),Math.max(.1,ry),a,0,6.283);x.fill()};
const re=(x,X,Y,w,h,col)=>{x.fillStyle=col;x.fillRect(X,Y,w,h)};
const ln=(x,x1,y1,x2,y2,lw,col)=>{x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()};
const cu=(x,x1,y1,cx,cy,x2,y2,lw,col)=>{x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(x1,y1);x.quadraticCurveTo(cx,cy,x2,y2);x.stroke()};
const sombra=(x,X,Y,rx,ry)=>alfa(x,.35,()=>el(x,X+3,Y+4,rx,ry,'#000'));
const lejosGrietas=([X,Y])=>CRACKS.every(([a,b])=>Math.hypot(X-a,Y-b)>34);
const libreCentro=(X,Y,m=0)=>Math.hypot(X-W/2,Y-H/2)>95+m;
/* suelo de ruido con trama, como el de los planetas del juego (RP: 5 tonos de oscuro a claro) */
/* (el ruido se calcula una vez por pixel lógico y la trama, por pixel real: así es varias veces más rápido) */
function ruido(x,RP,rnd,f=1){const s0=rnd()*10,r=x.canvas._r||1,BW=W*r,BH=H*r,im=x.createImageData(BW,BH),d=im.data,C=RP.map(hex),V=new Float32Array(W*H);
 for(let b=0;b<H;b++)for(let a=0;a<W;a++){const n=Math.sin(a*.035*f+s0)*Math.cos(b*.05*f)+Math.sin((a+b)*.014*f+s0)*.8+Math.sin(a*.2+b*.12)*.22+Math.sin(a*.8+b*.33)*Math.sin(b*.7-a*.3)*.1;V[b*W+a]=(n+2)/4*4}
 for(let j=0;j<BH;j++){const fila=((j/r)|0)*W;for(let i=0;i<BW;i++){const v=V[fila+((i/r)|0)];let k=v|0;if(dith(i,j,v-k))k++;const c=C[k<0?0:k>4?4:k],o=(j*BW+i)*4;d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255}}
 x.putImageData(im,0,0)}
/* fondo de espacio como el del juego (degradado, dos nebulosas tenues y estrellas) */
/* la misma nebulosa que nebulaE del juego, pero calculando la forma una vez por pixel lógico (la trama sigue siendo por pixel real) */
function nebula(x,NX,NY,NR,ramp,rnd){const s=rnd()*10,w=Math.ceil(NR*2)+2,M=new Float32Array(w*w).fill(-9),X0=Math.floor(NX-NR),Y0=Math.floor(NY-NR);
 pixR(x,NX-NR,NY-NR,NR*2,NR*2,(X,Y,I,J)=>{const a=X|0,b=Y|0,q=(b-Y0)*w+(a-X0);let d=M[q];if(d===-9){const i=a+.5-NX,j=b+.5-NY,n=Math.sin(i*.06+j*.035+s)*.15+Math.sin(i*.022-j*.08+s)*.15+Math.sin(i*.18+j*.15)*.04+Math.sin(i*.5-j*.37)*Math.sin(j*.55+i*.2)*.03;d=M[q]=Math.hypot(i,j*1.3)/NR+n}
  if(d>=1)return null;const v=(1-d)*ramp.length;let k=v|0;if(dith(I>>1,J>>1,v-k))k++;return k>0?ramp[Math.min(ramp.length-1,k-1)]:null})}
function fondoEsp(x,rnd,neb,n1=[W*.24,H*.3],n2=[W*.7,H*.66],estrellas=700){{const r=x.canvas._r||1,BW=W*r,BH=H*r,im=x.createImageData(BW,BH),d=im.data;for(let j=0;j<BH;j++){const v=(j+.5)/BH*.8;for(let i=0;i<BW;i++){const o=(j*BW+i)*4,cl=dith(i>>1,j>>1,v);d[o]=cl?10:6;d[o+1]=cl?13:8;d[o+2]=cl?19:11;d[o+3]=255}}x.putImageData(im,0,0)}
 nebula(x,n1[0]+rnd()*60,n1[1]+rnd()*40,W*.2,neb[0],rnd);nebula(x,n2[0]-rnd()*60,n2[1],W*.24,neb[1],rnd);
 for(let i=0;i<estrellas;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,i%11===0?1:.5,i%11===0?1:.5)}}
const NEB={4:[['#0a141c','#0e1c26','#132632','#18303e'],['#0c1a22','#10222c','#152c38','#1a3644']],5:[['#1a1224','#221830','#2c1f3e','#36264c'],['#1c1a12','#262214','#302a18','#3a321c']],
 6:[['#08121e','#0c1a2a','#102236','#142a42'],['#0a1620','#0e1e2c','#122838','#163244']],7:[['#0e0e12','#141418','#1a1a20','#202028'],['#121210','#181816','#1e1e1a','#24241e']]};
/* hueso curvo y grueso (costilla, colmillo): trazo con contorno, cuerpo y brillo */
function hueso(x,x1,y1,cx,cy,x2,y2,g){cu(x,x1,y1,cx,cy,x2,y2,g+1.6,NEG);cu(x,x1,y1,cx,cy,x2,y2,g,HU3);cu(x,x1-g*.15,y1-g*.15,cx-g*.15,cy-g*.15,x2-g*.15,y2-g*.15,g*.55,HU1);
 cu(x,x1-g*.3,y1-g*.3,cx-g*.3,cy-g*.3,x2-g*.3,y2-g*.3,Math.max(.5,g*.15),HU4)}
/* colmillo que se afila: varios tramos cada vez más finos */
function colmillo(x,x1,y1,cx,cy,x2,y2,g){const P=t=>[(1-t)*(1-t)*x1+2*(1-t)*t*cx+t*t*x2,(1-t)*(1-t)*y1+2*(1-t)*t*cy+t*t*y2];x.lineCap='round';
 for(const[c,k,o,n]of[[NEG,1,0,8],[HU3,.8,0,8],[HU1,.45,.12,7],[HU4,.14,.2,6]]){for(let i=0;i<n;i++){const[a,b]=P(i/8),[d,e]=P((i+1)/8),gg=Math.max(.5,g*(1-i/9)*k+(c===NEG?1.4:0));x.strokeStyle=c;x.lineWidth=gg;x.beginPath();x.moveTo(a-o*g,b-o*g);x.lineTo(d-o*g,e-o*g);x.stroke()}}x.lineCap='butt'}
/* cristal azul de leviatán (racimo que crece hacia arriba, como en el escenario «hueso») */
function cristales(x,X,Y,rnd,n,pools,c1='#3a98c0',c2='#a8f0ff',g=1){for(let k=0;k<n;k++){const a=X+(k-(n-1)/2)*5*g+(rnd()-.5)*2,h=(5+rnd()*9)*g,w=2*g;
 siluetaE(x,[[a-w-.6,Y+.6],[a,Y-h-.8],[a+w+.6,Y+.6]],NEG);siluetaE(x,[[a-w,Y],[a,Y-h],[a+w,Y]],c1,c2);siluetaE(x,[[a,Y],[a,Y-h],[a+w,Y]],'#2a7aa0');alfa(x,.6,()=>re(x,a-w*.5,Y-h*.7,.5,h*.5,'#e8fbff'))}
 if(pools)pools.push([X,Y-4*g,26*g,AZ,.4])}
/* pared de carne: misma banda de pared (WTE), con pliegues y un borde de cartílago */
function paredCarne(x,rnd,RP){const M=new Float32Array(W*H).fill(-9),f=(X,Y,I,J)=>{const a=X|0,b=Y|0,q=b*W+a;let v=M[q];if(v===-9){const n=Math.sin(a*.3+b*.05)*.5+Math.sin(b*.4-a*.07)*.4+Math.sin(a*.9+b*.7)*.2;v=M[q]=(n+1.1)/2.2*3}let k=v|0;if(dith(I,J,v-k))k++;return RP[Math.max(0,Math.min(3,k))]};
 pixR(x,0,0,W,WTE,f);pixR(x,0,H-WTE,W,WTE,f);pixR(x,0,WTE,WTE,H-2*WTE,f);pixR(x,W-WTE,WTE,WTE,H-2*WTE,f);
 alfa(x,.55,()=>{for(let X=4;X<W;X+=8+rnd()*7){cu(x,X,1,X+3,WTE/2,X+1,WTE-1,1,'#0c0408');cu(x,X,H-1,X+3,H-WTE/2,X+1,H-WTE+1,1,'#0c0408')}
  for(let Y=WTE;Y<H-WTE;Y+=8+rnd()*7){cu(x,1,Y,WTE/2,Y+3,WTE-1,Y+1,1,'#0c0408');cu(x,W-1,Y,W-WTE/2,Y+3,W-WTE+1,Y+1,1,'#0c0408')}});
 x.strokeStyle=NEG;x.lineWidth=2;x.strokeRect(WTE-1,WTE-1,W-2*WTE+2,H-2*WTE+2);x.strokeStyle=RP[3];x.lineWidth=.8;x.strokeRect(WTE-1.4,WTE-1.4,W-2*WTE+2.8,H-2*WTE+2.8)}
/* glifo del leviatán de los Cantores: cuerpo, cola y un ojo */
function glifoLev(x,X,Y,s,col,a=1){alfa(x,a,()=>{x.strokeStyle=col;x.fillStyle=col;x.lineWidth=Math.max(.5,s*.12);x.lineJoin='round';x.beginPath();
 x.moveTo(X+s,Y+s*.1);x.quadraticCurveTo(X+s,Y-s*.45,X,Y-s*.4);x.quadraticCurveTo(X-s*.7,Y-s*.35,X-s*1.05,Y-s*.05);x.lineTo(X-s*1.4,Y-s*.42);
 x.moveTo(X-s*1.05,Y-s*.05);x.lineTo(X-s*1.5,Y+s*.02);x.moveTo(X+s,Y+s*.1);x.quadraticCurveTo(X+s*.6,Y+s*.38,X,Y+s*.3);x.quadraticCurveTo(X-s*.7,Y+s*.2,X-s*1.05,Y-s*.05);
 x.moveTo(X+s*.15,Y+s*.3);x.lineTo(X-s*.2,Y+s*.62);x.stroke();x.fillRect(X+s*.6,Y-s*.12,s*.13,s*.13);
 for(const r of[.28,.5]){x.beginPath();x.arc(X+s*1.15,Y-s*.1,s*r,-.9,.9);x.stroke()}x.lineJoin='miter'})}

/* =====================================================================================
   ABORDAJE · BALLENERA Y FACTORÍA
   ===================================================================================== */
const PB={s:['#3a3028','#362c25','#322821'],junta:'#1a130e',brillo:'#4e4134',rem:'#6a5a48',pared:'#211a15',pared2:'#2c231c',tubo:'#5a4636',luz:'#ffcf8a',alerta:OXI,acento:AZ,caja:['#6a4a30','#5a4a36','#4a3a2a'],mancha:'#140f0c'};
const PF={s:['#33302e','#2f2c2a','#2b2826'],junta:'#161311',brillo:'#46413c',rem:'#625a52',pared:'#1c1816',pared2:'#28221e',tubo:'#5a4232',luz:'#ffb878',alerta:OXI,acento:'#ffa040',caja:['#5a3a26','#4a3e30','#3e3a34'],mancha:'#110e0c',oxido:'#7a4a2e',parche:['#3e3632','#38302c','#40342a']};
/* cubierta de tablones con juntas de brea, vetas y clavos */
function tablas(x,rnd,cols,junta,veta){for(let j=WTE;j<H-WTE;j+=10){let i=WTE-rnd()*70;while(i<W-WTE){const L=46+rnd()*90;re(x,i,j,L,10,cols[rnd()*cols.length|0]);
 alfa(x,.45,()=>{x.fillStyle=veta;for(let k=0;k<3;k++)x.fillRect(i+rnd()*L*.6,j+1.5+rnd()*7,8+rnd()*L*.4,.5)});
 re(x,i,j+9.4,L,.6,junta);re(x,i+L-.6,j,.6,10,junta);re(x,i,j,L,.5,veta);x.fillStyle=junta;for(const[a,b]of[[2,2],[2,7],[L-3,2],[L-3,7]])x.fillRect(i+a,j+b,.8,.8);i+=L}}}
/* rollo de cable visto desde arriba */
function rollo(x,X,Y,r,rnd){sombra(x,X,Y,r,r*.9);el(x,X,Y,r+.7,r+.7,NEG);for(let k=r;k>1.6;k-=1.5){x.strokeStyle=(k/1.5|0)%2?'#8a6a44':'#6a5034';x.lineWidth=1.3;x.beginPath();x.arc(X,Y,k-.6,0,6.283);x.stroke()}
 el(x,X,Y,1.6,1.6,'#1a130e');const a=rnd()*6.28;cu(x,X+Math.cos(a)*r,Y+Math.sin(a)*r,X+Math.cos(a)*(r+10),Y+Math.sin(a)*(r+2),X+Math.cos(a+.6)*(r+16),Y+Math.sin(a+.6)*(r+12),1.3,'#7a5c3c')}
/* barril de grasa (la tapa, con el aro y el tapón) */
function barril(x,X,Y,r=6.5){sombra(x,X,Y,r,r);el(x,X,Y,r+.7,r+.7,NEG);el(x,X,Y,r,r,'#5a3e28');x.strokeStyle='#7a7470';x.lineWidth=.8;x.beginPath();x.arc(X,Y,r-.8,0,6.283);x.stroke();
 x.strokeStyle='#3a281a';x.lineWidth=.5;for(let k=-r+3;k<r-2;k+=2.6){x.beginPath();x.moveTo(X+k,Y-Math.sqrt(r*r-k*k)+1.6);x.lineTo(X+k,Y+Math.sqrt(r*r-k*k)-1.6);x.stroke()}
 el(x,X+r*.3,Y+r*.2,1.3,1.3,'#2a1c12');alfa(x,.18,()=>el(x,X-r*.35,Y-r*.4,r*.4,r*.25,'#fff'))}
/* gancho de despiece con su cadena */
function gancho(x,X,Y,a,s=1){x.save();x.translate(X,Y);x.rotate(a);x.scale(s,s);const camino=()=>{x.beginPath();x.moveTo(0,-9);x.lineTo(0,3);x.arc(3.6,3,3.6,Math.PI,0,true);x.lineTo(7.2,-.5)};
 x.strokeStyle=NEG;x.lineWidth=2.8;camino();x.stroke();x.strokeStyle='#8a9098';x.lineWidth=1.5;camino();x.stroke();x.strokeStyle='#c8ccd4';x.lineWidth=.5;camino();x.stroke();
 for(let k=0;k<4;k++){x.strokeStyle=NEG;x.lineWidth=1.4;x.beginPath();x.ellipse(0,-11-k*3,1,1.6,0,0,6.283);x.stroke();x.strokeStyle='#6a6e74';x.lineWidth=.6;x.stroke()}x.restore()}
/* arpón tendido: asta de madera, punta de acero con lengüetas */
function arpon(x,X,Y,L,a){const c=Math.cos(a),s=Math.sin(a),tx=X+c*L,ty=Y+s*L;ln(x,X,Y,tx,ty,2.4,NEG);ln(x,X,Y,tx,ty,1.4,'#8a7050');ln(x,X,Y-.3,tx,ty-.3,.5,'#b89a70');
 siluetaE(x,[[tx-s*2.4,ty+c*2.4],[tx+c*7,ty+s*7],[tx+s*2.4,ty-c*2.4]],'#c8ccd4',NEG);for(const k of[-1,1])ln(x,tx+c*1.5,ty+s*1.5,tx-c*1.5+k*s*3.2,ty-s*1.5-k*c*3.2,.7,'#c8ccd4');
 re(x,X+c*L*.1-1,Y+s*L*.1-1,2,2,OXI2)}
/* trozo de leviatán a medio despiezar: piel gris azulada, grasa, carne y un hueso cortado, sobre un charco de sangre azul */
function losa(x,X,Y,rnd,pools,k=1){const pts=[];for(let i=0;i<11;i++){const a=i/11*6.283,r=1+(rnd()-.5)*.28;pts.push([X+Math.cos(a)*38*k*r,Y+Math.sin(a)*21*k*r])}
 alfa(x,.5,()=>{el(x,X+10,Y+14,48*k,17*k,'#0e3440');el(x,X+30*k,Y+22*k,20*k,6*k,'#0e3440')});alfa(x,.45,()=>{el(x,X+16,Y+16,18*k,4*k,'#2a7a8a');el(x,X+42*k,Y+23*k,6*k,1.5,'#4ab8c8')});
 siluetaE(x,pts.map(([a,b])=>[a+2,b+3]),'#00000070');siluetaE(x,pts,'#2c363e',NEG);
 alfa(x,.6,()=>{for(let i=0;i<18;i++){const a=rnd()*6.28,r=.75+rnd()*.2;re(x,X+Math.cos(a)*36*k*r,Y+Math.sin(a)*19*k*r,1,1,'#3e4a54')}});
 const sc=(f,dx)=>pts.map(([a,b])=>[X+dx+(a-X)*f,Y+(b-Y)*f]);siluetaE(x,sc(.8,3),'#c8b898');siluetaE(x,sc(.62,5),'#6a3a44');
 x.strokeStyle='#8a5058';x.lineWidth=.6;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(X-14*k+5,Y+i*3.2*k);x.quadraticCurveTo(X+5,Y+i*3.2*k+2,X+20*k,Y+i*2.6*k);x.stroke()}
 el(x,X+12*k,Y-3*k,6*k,5*k,NEG);el(x,X+12*k,Y-3*k,5.2*k,4.3*k,HU1);el(x,X+12*k,Y-3*k,2.6*k,2.2*k,'#8a6a5a');pools.push([X,Y+8,44*k,AZ,.14])}
/* cabrestante: tambor con barras */
function cabrestante(x,X,Y,rnd){sombra(x,X,Y,13,12);const a0=rnd();for(let k=0;k<6;k++){const a=a0+k*1.047;ln(x,X,Y,X+Math.cos(a)*19,Y+Math.sin(a)*19,3,NEG);ln(x,X,Y,X+Math.cos(a)*18,Y+Math.sin(a)*18,1.8,'#7a5a3a')}
 el(x,X,Y,11.6,11.6,NEG);el(x,X,Y,11,11,'#4a3a2c');for(let r=10;r>5;r-=1.4){x.strokeStyle=r%2.8<1.4?'#8a6a44':'#6a5034';x.lineWidth=1.1;x.beginPath();x.arc(X,Y,r,0,6.283);x.stroke()}
 el(x,X,Y,4.6,4.6,NEG);el(x,X,Y,4,4,'#5a5450');el(x,X-1,Y-1,1.6,1.6,'#8a8480')}
/* rejilla de desagüe con un hilo de sangre azul */
function rejilla(x,X0,X1,Y){re(x,X0-.5,Y-.5,X1-X0+1,6,NEG);re(x,X0,Y,X1-X0,5,'#141618');for(let X=X0+1;X<X1;X+=2.5)re(x,X,Y,1,5,'#3e3a36');alfa(x,.5,()=>re(x,X0,Y+3,X1-X0,1.5,'#1e6a7a'))}
/* soporte de arpones contra la pared */
function soporteArpones(x,X0,X1,Y,rnd){re(x,X0-1,Y-1,X1-X0+2,11,NEG);re(x,X0,Y,X1-X0,9,'#3a2c20');re(x,X0,Y,X1-X0,.6,'#5a4836');for(let X=X0+10;X<X1-6;X+=22)re(x,X,Y,2,9,'#2a1e14');
 for(let k=0;k<3;k++){const L=(X1-X0)*(.55+rnd()*.3);arpon(x,X0+3+rnd()*(X1-X0-L-12),Y+2+k*2.6,L,0)}}
/* caldera de grasa: aro remachado, grasa hirviendo y trozos flotando */
function caldera(x,X,Y,r,rnd,pools){sombra(x,X,Y,r+2,r+1);el(x,X,Y,r+1.3,r+1.3,NEG);el(x,X,Y,r,r,'#4a3e36');el(x,X-r*.12,Y-r*.12,r*.9,r*.9,'#5a4c42');
 for(let a=0;a<6.28;a+=.36)re(x,X+Math.cos(a)*(r-2)-.6,Y+Math.sin(a)*(r-2)-.6,1.2,1.2,'#7a6a5a');el(x,X,Y,r-4.4,r-4.4,NEG);
 el(x,X,Y,r-5,r-5,'#5a4418');el(x,X+.6,Y+.6,r-7.5,r-7.5,'#6e521e');el(x,X+1.2,Y+1.2,r-11,r-11,'#8a6a28');el(x,X+1.6,Y+1.6,Math.max(1,r-15),Math.max(1,r-15),'#a07a30');
 for(let k=0;k<9;k++){const a=rnd()*6.28,d=rnd()*(r-8),bx=X+Math.cos(a)*d,by=Y+Math.sin(a)*d;x.strokeStyle='#e0b850';x.lineWidth=.5;alfa(x,.8,()=>{x.beginPath();x.arc(bx,by,.8+rnd()*1.8,0,6.283);x.stroke()})}
 for(let k=0;k<3;k++){const a=rnd()*6.28,d=rnd()*(r-9);el(x,X+Math.cos(a)*d,Y+Math.sin(a)*d,2.6,1.8,'#c8b898',rnd()*3)}
 ln(x,X+r-2,Y,X+r+8,Y+3,2.6,NEG);ln(x,X+r-2,Y,X+r+8,Y+3,1.4,'#6a6460');pools.push([X,Y,r*3.2,'#ffa040',.55],[X,Y,r,'#ffd08a',.45])}
/* horno de fundir pegado a la pared de abajo */
function horno(x,X0,X1,pools){const Y=H-WTE-22;re(x,X0-1,Y-1,X1-X0+2,23,NEG);re(x,X0,Y,X1-X0,22,'#2a2420');re(x,X0,Y,X1-X0,.6,'#4a403a');
 for(let X=X0+6;X<X1-10;X+=16){re(x,X-.5,Y+5.5,11,11,NEG);re(x,X,Y+6,10,10,'#ff7a2a');re(x,X+1.5,Y+7.5,7,5,'#ffb860');re(x,X+3,Y+9,4,2,'#fff0c0');for(let k=1;k<10;k+=3)re(x,X,Y+6+k,10,.7,'#2a1a14');pools.push([X+5,Y+11,30,'#ff8a3a',.55])}
 for(let X=X0+2;X<X1;X+=8)re(x,X,Y+2,4,1,'#6a5a50')}
/* raíl del techo con ganchos colgando (se ve desde arriba como una viga oscura) */
function railGanchos(x,X0,X1,Y,rnd){alfa(x,.35,()=>re(x,X0+4,Y+3,X1-X0,6,'#000'));re(x,X0,Y-3.5,X1-X0,7,NEG);re(x,X0,Y-3,X1-X0,6,'#4a423a');re(x,X0,Y-3,X1-X0,.8,'#6a6056');re(x,X0,Y,X1-X0,.6,'#2a2420');
 for(const X of[X0,X1-4]){re(x,X-.5,Y-6.5,5,13,NEG);re(x,X,Y-6,4,12,'#5a524a')}
 for(let X=X0+14;X<X1-10;X+=26+rnd()*16){re(x,X-3,Y-3,6,6,NEG);re(x,X-2.4,Y-2.4,4.8,4.8,'#5a524a');gancho(x,X,Y+15,(rnd()-.5)*.5,.9);if(rnd()<.25){el(x,X+3,Y+24,5,4,NEG);el(x,X+3,Y+24,4.4,3.4,'#6a3a44');el(x,X+2,Y+23,2,1.4,'#c8b898')}}}
const balleneraA=s=>{const rnd=rngE(s*977+31),[c,x]=cv2(W,H),pools=[],p=PB;
 tablas(x,rnd,['#3e3228','#3a2e25','#362b22','#413429'],'#17110c','#4c3f33');
 /* manchas de grasa y de sangre vieja */
 for(let k=0;k<10;k++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80);alfa(x,.2,()=>el(x,X,Y,6+rnd()*14,3+rnd()*6,rnd()<.5?'#0e2a34':'#120d0a',rnd()*3))}
 rejilla(x,40,W/2-42,74);rejilla(x,W/2+42,W-40,74);rejilla(x,40,W/2-42,H-80);rejilla(x,W/2+42,W-40,H-80);
 /* el trozo de leviatán: a un lado, cambia de lado con la semilla */
 const izq=rnd()<.5,LX=izq?135:W-140,LY=rnd()<.5?255:110;losa(x,LX,LY,rnd,pools);
 for(let k=0;k<5;k++)alfa(x,.4,()=>el(x,LX+(izq?1:-1)*(46+k*9),LY+(LY>180?14:-14)+(rnd()-.5)*6,2+rnd()*2,1.2,'#1e6a7a'));
 gancho(x,LX+(izq?-6:6),LY-30,izq?-.4:.4);gancho(x,LX+(izq?44:-44),LY+(LY>180?-26:26),izq?.9:-.9,.9);
 /* lo demás, en el otro lado y en las esquinas que quedan */
 const OX=izq?W-140:135,OY=LY>180?255:110;cabrestante(x,OX,OY,rnd);
 const cx=izq?W-210:210,cy=LY>180?110:255;
 /* una costilla entera arrastrada a cubierta, en la esquina que queda */
 const QX=LX+(izq?-10:10),QY=LY>180?112:250;hueso(x,QX-52,QY+10,QX-4,QY-20,QX+50,QY+4,7);for(let k=0;k<4;k++)alfa(x,.45,()=>el(x,QX-40+k*26,QY+12+rnd()*4,2.4,1.2,'#1e6a7a'));for(let k=0;k<5;k++)barril(x,cx+(k%3)*14-(k>2?7:0)+(rnd()-.5)*2,cy+(k>2?13:0));
 alfa(x,.3,()=>el(x,cx+14,cy+24,18,5,'#3a2a14'));
 for(const[X,Y]of sitiosE(rnd,6).filter(([a,b])=>Math.hypot(a-LX,b-LY)>70&&Math.hypot(a-QX,b-QY)>70&&Math.hypot(a-OX,b-OY)>50&&Math.hypot(a-cx,b-cy)>50).slice(0,3))rollo(x,X,Y,8+rnd()*3,rnd);
 paredesE(x,p);puertasE(x,p);
 soporteArpones(x,44,W/2-48,WTE+2,rnd);soporteArpones(x,W/2+48,W-44,WTE+2,rnd);
 for(const X of[60,W-60])for(const Y of[H-WTE-12])barril(x,X+(X<W/2?20:-20),Y,5);
 lamparasE(x,p,pools);for(const X of[160,W-160])pools.push([X,H-60,60,'#ffcf8a',.3]);
 light(x,W,H,pools,.6);return c};
const balleneraB=s=>{const rnd=rngE(s*977+57),[c,x]=cv2(W,H),pools=[],p=PF;
 sueloE(x,p,rnd);
 /* hollín alrededor de las calderas y regueros de grasa hacia los desagües */
 for(let k=0;k<14;k++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80);alfa(x,.22,()=>el(x,X,Y,8+rnd()*16,4+rnd()*8,rnd()<.6?'#0c0a08':'#4a3812',rnd()*3))}
 const dch=rnd()<.5,C1=[dch?W-112:112,122],C2=[dch?112:W-112,124];
 if(dch)tuboSuelo(x,C1[0]+28,C1[1],W-WTE,C1[1],p);else tuboSuelo(x,WTE,C1[1],C1[0]-28,C1[1],p);tuboSuelo(x,C2[0],WTE,C2[0],C2[1]-22,p);
 caldera(x,C1[0],C1[1],27,rnd,pools);caldera(x,C2[0],C2[1],22,rnd,pools);
 /* barriles apilados y grasa derramada en la esquina de abajo contraria al horno */
 const hx=rnd()<.5,BX=hx?W-150:150;alfa(x,.35,()=>{el(x,BX,H-100,34,10,'#5a4418');el(x,BX+20,H-92,12,4,'#7a5a1e')});
 for(let k=0;k<7;k++)barril(x,BX-20+(k%4)*13+(k>3?6:0),H-112+(k>3?13:0));
 for(const[X,Y]of sitiosE(rnd,8).filter(([a,b])=>b>170&&b<H-100&&Math.abs(a-BX)>70).slice(0,2))gancho(x,X,Y,rnd()*6,1.1);
 railGanchos(x,WTE+30,W/2-48,52,rnd);railGanchos(x,W/2+48,W-WTE-30,52,rnd);
 paredesE(x,p);puertasE(x,p);
 horno(x,hx?44:W/2+46,hx?W/2-46:W-44,pools);
 lamparasE(x,p,pools);for(const[X,Y]of[[60,60],[W-60,60]])pools.push([X,Y,40,'#ff6a3a',.25]);
 light(x,W,H,pools,.68);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'abordaje',id:'ballenera',n:'Ballenera y factoría',
 rol:'Dónde sale: «Abordaje a la ballenera» (destinos de carguero, los 4 sectores) y «Asalto a la factoría ballenera» (destinos de base); también los lugartenientes Tobías y Ámbar (otra vez). Hoy usan el carguero mercante (convoy blindado desde el sector 3) y la base pirata.',
 actual:s=>escenaCubierta('mercante',null,s),
 alts:{a:{n:'Cubierta de despiece',d:'Tablones con brea, rejillas de desagüe con sangre azul y un trozo de leviatán a medio despiezar; arpones en la pared, rollos de cable y un cabrestante. Luz cálida de farol.',f:balleneraA},
  b:{n:'Sala de calderas',d:'Planchas de hierro con hollín: dos calderas de grasa hirviendo, un horno al rojo pegado a la pared y un raíl de ganchos en el techo. Todo naranja y caliente.',f:balleneraB}}});

/* =====================================================================================
   ABORDAJE · TEMPLO DE LOS CANTORES
   ===================================================================================== */
const PT={s:['#2e2a36','#2b2733','#28242f'],junta:'#16131c',brillo:'#433c4e',rem:'#5a5068',pared:'#1c1822',pared2:'#272130',tubo:'#4a3a5a',luz:VELA,alerta:'#8a6ab0',acento:VIO,caja:['#4a3a5a','#5a4a36','#3a3442'],mancha:'#120f16'};
const PW={s:['#2a2420','#26201c','#221d1a'],junta:'#140e0a',brillo:'#4a3a2c',rem:'#7a6248',pared:'#221812',pared2:'#2e2218',tubo:'#6a5236',luz:'#ffd8a0',alerta:'#8a6ab0',acento:VIO,caja:['#5a4630','#4a3a2a','#3a2e22'],mancha:'#120c08'};
/* losas de piedra lila, con grietas y desgaste */
function losas(x,rnd){const T=30;for(let j=WTE;j<H-WTE;j+=T)for(let i=WTE;i<W-WTE;i+=T){re(x,i,j,T,T,PT.s[rnd()*3|0]);re(x,i,j,T,.5,PT.brillo);re(x,i,j,.5,T,PT.brillo);re(x,i,j+T-.6,T,.6,PT.junta);re(x,i+T-.6,j,.6,T,PT.junta);
 if(rnd()<.18){let X=i+rnd()*T,Y=j+rnd()*T;x.strokeStyle=PT.junta;x.lineWidth=.5;x.beginPath();x.moveTo(X,Y);for(let k=0;k<3;k++){X+=(rnd()-.5)*14;Y+=(rnd()-.5)*14;x.lineTo(X,Y)}x.stroke()}
 if(rnd()<.25)alfa(x,.25,()=>el(x,i+T/2+(rnd()-.5)*10,j+T/2+(rnd()-.5)*10,4+rnd()*6,3+rnd()*4,'#3a3446'))}}
function columna(x,X,Y,r=8){alfa(x,.4,()=>el(x,X+5,Y+6,r+4,r+3,'#000'));re(x,X-r-3.5,Y-r-3.5,2*r+7,2*r+7,NEG);re(x,X-r-3,Y-r-3,2*r+6,2*r+6,'#463e52');re(x,X-r-3,Y-r-3,2*r+6,.6,'#6a6078');re(x,X-r-3,Y-r-3,.6,2*r+6,'#5a5068');
 el(x,X,Y,r+.8,r+.8,NEG);el(x,X,Y,r,r,'#544a64');el(x,X-r*.18,Y-r*.18,r*.78,r*.78,'#665c78');el(x,X-r*.36,Y-r*.36,r*.36,r*.36,'#7a7090');
 x.strokeStyle='#b8943a';x.lineWidth=.6;x.beginPath();x.arc(X,Y,r-1.6,0,6.283);x.stroke()}
function cojin(x,X,Y,col){re(x,X-.5,Y-.5,10,8,NEG);re(x,X,Y,9,7,col);re(x,X,Y,9,.8,'#8a6aa0');re(x,X+.5,Y+6,8,1,'#2a1e34');re(x,X-.5,Y-.5,1.2,1.2,'#c9a24a');re(x,X+8.3,Y-.5,1.2,1.2,'#c9a24a')}
function incensario(x,X,Y,rnd,pools){sombra(x,X,Y,5,5);el(x,X,Y,5.6,5.6,NEG);el(x,X,Y,5,5,'#8a6a3a');el(x,X,Y,3.4,3.4,'#3a2a1a');el(x,X,Y,2,2,'#ff9a5a');el(x,X,Y,.9,.9,'#ffe0a0');
 for(let k=0;k<3;k++){let a=X,b=Y;alfa(x,.22,()=>{x.strokeStyle='#c8b8e0';x.lineWidth=1.2;x.beginPath();x.moveTo(a,b);for(let i=0;i<5;i++){a+=4+rnd()*3;b+=-4+(rnd()-.5)*6;x.lineTo(a,b)}x.stroke()})}pools.push([X,Y,34,'#ffb878',.4])}
function velas(x,X,Y,rnd,pools,col=VELA){for(let k=0;k<5;k++){const a=X+(rnd()-.5)*12,b=Y+(rnd()-.5)*8,h=2+rnd()*2;re(x,a-1.1,b-1.1,2.2,2.2+h*.2,NEG);re(x,a-.8,b-.8,1.6,1.6,'#e8dcc0');re(x,a-.4,b-.5,.8,.8,col)}pools.push([X,Y,26,col,.5])}
function tapiz(x,X){re(x,X-.5,0,15,WTE+15,NEG);re(x,X,0,14,WTE+13,'#3e2a56');x.beginPath();x.moveTo(X,WTE+13);x.lineTo(X+7,WTE+9);x.lineTo(X+14,WTE+13);x.fillStyle='#3e2a56';x.fill();
 re(x,X,0,14,.8,'#c9a24a');re(x,X+1,0,.6,WTE+12,'#5a3e7a');glifoLev(x,X+7.5,WTE+2,3.6,'#e0c070',.95)}
/* luz de una vidriera: manchas de colores en el suelo */
function vidriera(x,X,Y,rnd,pools){const cols=[VIO,VELA,AZ,'#ff8aa8'],o=rnd()*4|0,n=10;
 for(let k=0;k<n;k++){const a=k/n*6.283,c=cols[(k+o)%4];for(const[r,s,al]of[[22,6,.16],[12,4,.2]]){const cx=X+Math.cos(a)*r*1.2,cy=Y+Math.sin(a)*r*.8;alfa(x,al,()=>{x.fillStyle=r>20?c:cols[(k+o+1)%4];x.beginPath();x.moveTo(cx+Math.cos(a)*s,cy+Math.sin(a)*s*.7);x.lineTo(cx-Math.sin(a)*s*.5,cy+Math.cos(a)*s*.35);x.lineTo(cx-Math.cos(a)*s,cy-Math.sin(a)*s*.7);x.lineTo(cx+Math.sin(a)*s*.5,cy-Math.cos(a)*s*.35);x.fill()})}}
 alfa(x,.22,()=>el(x,X,Y,5,3.6,VELA));pools.push([X,Y,44,VIO,.3],[X,Y,16,VELA,.35])}
const temploA=s=>{const rnd=rngE(s*977+83),[c,x]=cv2(W,H),pools=[],p=PT;
 losas(x,rnd);
 /* alfombras de las puertas de arriba y de abajo hasta el mosaico */
 for(const[y0,y1]of[[WTE,H/2-82],[H/2+82,H-WTE]]){re(x,W/2-16,y0,32,y1-y0,'#2e2238');re(x,W/2-16,y0,1.2,y1-y0,'#8a6a30');re(x,W/2+14.8,y0,1.2,y1-y0,'#8a6a30');for(let j=y0+6;j<y1-4;j+=12)alfa(x,.35,()=>{x.fillStyle='#6a4a8a';x.beginPath();x.moveTo(W/2,j);x.lineTo(W/2+5,j+5);x.lineTo(W/2,j+10);x.lineTo(W/2-5,j+5);x.fill()})}
 /* mosaico del canto en el centro: anillos y el leviatán, muy tenue (es suelo) */
 alfa(x,.22,()=>{x.strokeStyle='#c9a24a';x.lineWidth=1;for(const r of[44,62,78]){x.beginPath();x.ellipse(W/2,H/2,r,r*.82,0,0,6.283);x.stroke()}
  for(let k=0;k<24;k++){const a=k/24*6.283;ln(x,W/2+Math.cos(a)*62,H/2+Math.sin(a)*62*.82,W/2+Math.cos(a)*78,H/2+Math.sin(a)*78*.82,.6,'#c9a24a')}});
 glifoLev(x,W/2+4,H/2,22,VIO,.2);
 /* dos filas de columnas y cojines de rezo a los lados, dejando libre el pasillo de las puertas laterales */
 for(const Y of[74,H-74])for(const X of[100,196,W-196,W-100])columna(x,X,Y,8+rnd()*.6);
 const col=['#4a3460','#523a6a','#44305a'];for(const lado of[-1,1])for(const Y0 of[H/2-66,H/2+40])for(let k=0;k<4;k++)for(let f=0;f<2;f++){const X=W/2+lado*(132+k*13)-(lado<0?9:0);if(rnd()<.88)cojin(x,X,Y0+f*12,col[rnd()*3|0])}
 for(const[X,Y]of[[150,H/2],[W-150,H/2]])incensario(x,X,Y,rnd,pools);
 const vx=rnd()<.5?1:-1;vidriera(x,W/2+vx*150,112,rnd,pools);vidriera(x,W/2-vx*170,H-112,rnd,pools);
 paredesE(x,p);puertasE(x,p);
 for(const X of[W/2-60,W/2+46])velas(x,X+7,WTE+8,rnd,pools);
 for(const X of[60,140,W-154,W-74])tapiz(x,X);
 for(const[X,Y]of[[WTE+8,80],[WTE+8,H-80],[W-WTE-8,80],[W-WTE-8,H-80]])velas(x,X,Y,rnd,pools);
 pools.push([W/2,H/2,110,VIO,.16]);
 light(x,W,H,pools,.6);return c};
/* tablas de una pasarela: tablones cruzados con huecos por los que se ve la piel */
function pasarela(x,X0,Y0,X1,Y1,rnd){const v=X1-X0<Y1-Y0;const L=v?Y1-Y0:X1-X0,ancho=v?X1-X0:Y1-Y0;
 for(let t=0;t<L;t+=5){const col=['#4a3a2c','#46362a','#504030'][rnd()*3|0];if(v){re(x,X0-.5,Y0+t-.5,ancho+1,5,NEG);re(x,X0+(rnd()-.5),Y0+t,ancho,4,col);re(x,X0,Y0+t,ancho,.5,'#6a5440')}else{re(x,X0+t-.5,Y0-.5,5,ancho+1,NEG);re(x,X0+t,Y0+(rnd()-.5),4,ancho,col);re(x,X0+t,Y0,.5,ancho,'#6a5440')}}
 x.strokeStyle='#8a7a5a';x.lineWidth=.7;if(v){ln(x,X0-1,Y0,X0-1,Y1,.7,'#8a7a5a');ln(x,X1+1,Y0,X1+1,Y1,.7,'#8a7a5a')}else{ln(x,X0,Y0-1,X1,Y0-1,.7,'#8a7a5a');ln(x,X0,Y1+1,X1,Y1+1,.7,'#8a7a5a')}}
function campanilla(x,X,Y){el(x,X,Y,2.6,2.6,NEG);el(x,X,Y,2.1,2.1,'#c9a24a');el(x,X-.5,Y-.5,.8,.8,'#ffe9a8');el(x,X+.4,Y+.6,.6,.6,'#5a4418')}
const temploB=s=>{const rnd=rngE(s*977+109),[c,x]=cv2(W,H),pools=[],p=PW;
 ruido(x,['#1c1e28','#20222d','#242632','#282a37','#2d2f3d'],rnd,1.3);
 /* escamas grandes de la piel del leviatán */
 for(let j=WTE;j<H;j+=22)for(let i=WTE-((j/22|0)%2)*14;i<W;i+=28){alfa(x,.35,()=>{x.strokeStyle='#14161e';x.lineWidth=.8;x.beginPath();x.arc(i,j,15,.3,2.84);x.stroke()});alfa(x,.18,()=>{x.strokeStyle='#3e4256';x.lineWidth=.5;x.beginPath();x.arc(i,j-1,15,.5,2.6);x.stroke()})}
 /* poros que respiran luz azul */
 for(const[X,Y]of sitiosE(rnd,9)){el(x,X,Y,3,2,NEG);el(x,X,Y,2.2,1.4,'#1e4a5a');el(x,X,Y,1,.7,AZ);pools.push([X,Y,18,AZ,.35])}
 /* pasarelas de madera de las cuatro puertas a una plataforma redonda */
 pasarela(x,W/2-13,WTE,W/2+13,H/2-58,rnd);pasarela(x,W/2-13,H/2+58,W/2+13,H-WTE,rnd);pasarela(x,WTE,H/2-11,W/2-70,H/2+11,rnd);pasarela(x,W/2+70,H/2-11,W-WTE,H/2+11,rnd);
 el(x,W/2,H/2,72,60,NEG);x.save();x.beginPath();x.ellipse(W/2,H/2,71,59,0,0,6.283);x.clip();for(let X=W/2-72;X<W/2+72;X+=6){re(x,X,H/2-60,6,120,['#4a3a2c','#46362a','#4e3e2e'][rnd()*3|0]);re(x,X,H/2-60,.6,120,'#2a2018')}x.restore();
 x.strokeStyle='#8a7a5a';x.lineWidth=.8;x.beginPath();x.ellipse(W/2,H/2,69,57,0,0,6.283);x.stroke();
 alfa(x,.3,()=>{x.strokeStyle=VIO;x.lineWidth=1;x.beginPath();x.ellipse(W/2,H/2,48,40,0,0,6.283);x.stroke()});glifoLev(x,W/2+3,H/2,16,'#c9a24a',.28);
 /* faroles de papel y ofrendas en los rincones */
 for(const[X,Y]of[[90,95],[W-90,95],[90,H-95],[W-90,H-95]]){velas(x,X,Y,rnd,pools,VIO);el(x,X+16,Y-8,4.2,4.2,NEG);el(x,X+16,Y-8,3.6,3.6,'#d8a050');el(x,X+16,Y-8,1.6,1.6,'#fff0c0');pools.push([X+16,Y-8,30,'#ffcf8a',.4])}
 paredesE(x,p);puertasE(x,p);
 /* costillas de un leviatán viejo usadas como arcos, con cuerdas y campanillas */
 const xs=[70,150,230,W-230,W-150,W-70];for(const X of xs){colmillo(x,X,WTE-8,X+4,WTE+16,X+(X<W/2?18:-18),WTE+28,6);colmillo(x,X,H-WTE+8,X+4,H-WTE-16,X+(X<W/2?18:-18),H-WTE-28,6)}
 for(const[Y,d]of[[WTE+22,1],[H-WTE-22,-1]])for(let i=0;i<xs.length-1;i++){if(i===2)continue;const a=xs[i]+(xs[i]<W/2?14:-14),b=xs[i+1]+(xs[i+1]<W/2?14:-14);cu(x,a,Y,(a+b)/2,Y+d*9,b,Y,.6,'#8a7a5a');for(let k=1;k<4;k++){const t=k/4;campanilla(x,a+(b-a)*t,Y+d*9*2*t*(1-t)+d*2)}}
 pools.push([W/2,H/2,90,'#ffcf8a',.2]);
 light(x,W,H,pools,.62);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'abordaje',id:'templo',n:'Templo de los Cantores',
 rol:'Nuevo: hoy ningún combate pasa dentro de un templo. Encaja en «El asalto al santuario» (jefe del sector 2, el Contramaestre), que hoy se juega en tierra con el fondo selvático de nido, y en una defensa del templo si los balleneros lo asaltan.',
 actual:s=>escenaPlaneta('selva',true,s),
 alts:{a:{n:'Nave de piedra',d:'Losas lilas, dos filas de columnas, cojines de rezo y tapices con el leviatán; luz de vidriera en el suelo y velas junto a las puertas.',f:temploA},
  b:{n:'Claustro sobre la piel',d:'El templo está encima del leviatán: pasarelas de madera sobre su piel, que respira luz azul, y costillas viejas como arcos, con cuerdas y campanillas.',f:temploB}}});

/* =====================================================================================
   ABORDAJE · DENTRO DEL LEVIATÁN
   ===================================================================================== */
const PC={s:['#3a1e28','#361c25','#321a22'],junta:'#14080c',brillo:'#4e2a36',rem:'#6a3a48',pared:'#1e0e14',pared2:'#2a141c',tubo:'#5a2836',luz:'#9ae8ff',alerta:HU3,acento:AZ,caja:['#4a2a34','#3a2a30','#2a2028'],mancha:'#12080c'};
/* labios de carne alrededor de las puertas (no las tapan) */
function labios(x){for(const[X,Y]of LOCKS){const hz=X===W/2,w=hz?58:22,h=hz?22:58;for(const s of[-1,1]){const cx=hz?X+s*(w/2+3):X,cy=hz?Y:Y+s*(h/2+3);
 el(x,cx,cy,hz?7:w/2+5,hz?h/2+5:7,NEG);el(x,cx,cy,hz?6:w/2+4,hz?h/2+4:6,'#4a2430');el(x,cx-1,cy-1,hz?3:w/2,hz?h/2:3,'#6a3444')}}}
/* vena: rama oscura con un brillo */
function vena(x,X,Y,rnd,L=60){let a=rnd()*6.28;const pts=[[X,Y]];for(let k=0;k<6;k++){a+=(rnd()-.5)*.9;const[px,py]=pts[pts.length-1];pts.push([px+Math.cos(a)*L/6,py+Math.sin(a)*L/6])}
 alfa(x,.55,()=>{x.strokeStyle='#1a080e';x.lineWidth=2.4;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.strokeStyle='#6a2a3a';x.lineWidth=.8;x.stroke()});
 const[mx,my]=pts[3];alfa(x,.45,()=>{x.strokeStyle='#1a080e';x.lineWidth=1.2;x.beginPath();x.moveTo(mx,my);x.lineTo(mx+(rnd()-.5)*30,my+(rnd()-.5)*30);x.stroke()})}
const dentroA=s=>{const rnd=rngE(s*977+131),[c,x]=cv2(W,H),pools=[],p=PC;
 ruido(x,['#2a1620','#301a24','#361e28','#3c222d','#432832'],rnd,1.2);
 /* pliegues de la carne */
 for(let k=0;k<16;k++){const X=rnd()*W,Y=rnd()*H,L=30+rnd()*50,a=rnd()*3;alfa(x,.35,()=>{cu(x,X,Y,X+Math.cos(a)*L*.5+8,Y+Math.sin(a)*L*.5-8,X+Math.cos(a)*L,Y+Math.sin(a)*L,1.6,'#1c0c12')});alfa(x,.25,()=>cu(x,X,Y-1.4,X+Math.cos(a)*L*.5+8,Y+Math.sin(a)*L*.5-9.4,X+Math.cos(a)*L,Y+Math.sin(a)*L-1.4,.6,'#5a3040'))}
 for(let k=0;k<11;k++)vena(x,40+rnd()*(W-80),40+rnd()*(H-80),rnd,50+rnd()*60);
 /* membranas translúcidas y racimos de cristal */
 for(const[X,Y]of sitiosE(rnd,4)){alfa(x,.16,()=>el(x,X,Y,16+rnd()*10,9+rnd()*6,'#a86a7a',rnd()));x.strokeStyle='#a86a7a';x.lineWidth=.5;alfa(x,.4,()=>{for(let k=0;k<5;k++)ln(x,X,Y,X+Math.cos(k*1.3)*16,Y+Math.sin(k*1.3)*9,.5,'#a86a7a')})}
 for(const[X,Y]of sitiosE(rnd,5))cristales(x,X,Y,rnd,3+(rnd()*2|0),pools,undefined,undefined,1.4+rnd()*.5);
 paredesE(x,p);paredCarne(x,rnd,['#1a0a10','#221016','#2c141c','#3a1c26']);puertasE(x,p);labios(x);
 /* costillas que salen de las paredes de arriba y de abajo */
 for(const X of[60,140,220,W-220,W-140,W-60]){const d=X<W/2?1:-1;colmillo(x,X,WTE-12,X+d*4,WTE+22,X+d*24,WTE+40,9);colmillo(x,X,H-WTE+12,X+d*4,H-WTE-22,X+d*24,H-WTE-40,9)}
 for(const Y of[110,H-110]){colmillo(x,WTE-10,Y,WTE+22,Y+(Y<H/2?-4:4),WTE+36,Y+(Y<H/2?-20:20),8);colmillo(x,W-WTE+10,Y,W-WTE-22,Y+(Y<H/2?-4:4),W-WTE-36,Y+(Y<H/2?-20:20),8)}
 for(const[X,Y]of[[60,60],[W-60,60],[60,H-60],[W-60,H-60]])pools.push([X,Y,50,'#ff6a8a',.18]);
 light(x,W,H,pools,.72);return c};
/* barbas de ballena: peines de láminas que cuelgan de la pared */
function barbas(x,X0,X1,Y,d,rnd){for(let X=X0+1;X<X1-2;X+=3.2){const L=16+rnd()*8+Math.sin(X*.06)*4;siluetaE(x,[[X-1.6,Y],[X+1.6,Y],[X+2.2,Y+d*L*.7],[X+1.2,Y+d*L]],NEG);siluetaE(x,[[X-1.1,Y],[X+1.1,Y],[X+1.6,Y+d*L*.7],[X+1,Y+d*(L-1)]],rnd()<.5?'#4a4234':'#5a5040');if(rnd()<.4)ln(x,X-.4,Y+d,X+.6,Y+d*L*.7,.4,'#8a8068')}}
/* arpón viejo clavado en la carne, con el cable roto */
function arponClavado(x,X,Y,a,rnd,pools){alfa(x,.55,()=>{el(x,X,Y,12,6,'#0e3440',a);el(x,X+Math.cos(a+1.6)*10,Y+Math.sin(a+1.6)*10,4,2,'#0e3440',a)});el(x,X,Y,4,3,NEG,a);el(x,X,Y,3,2,'#6a2a3a',a);const L=30+rnd()*12,ex=X+Math.cos(a)*L,ey=Y+Math.sin(a)*L;
 ln(x,X,Y,ex,ey,3.6,NEG);ln(x,X,Y,ex,ey,2.2,'#6a5a48');ln(x,X,Y-.4,ex,ey-.4,.5,'#9a8a70');el(x,ex,ey,2.4,2.4,NEG);el(x,ex,ey,1.8,1.8,'#7a7470');
 cu(x,ex,ey,ex+Math.cos(a+.8)*20,ey+Math.sin(a+.8)*20,ex+Math.cos(a+.3)*34,ey+Math.sin(a+.3)*34,.8,'#5a4a36');pools.push([X,Y,16,AZ,.2])}
const dentroB=s=>{const rnd=rngE(s*977+157),[c,x]=cv2(W,H),pools=[],p=Object.assign({},PC,{s:['#30242e','#2d222b','#2a1f28'],pared:'#1a1218',pared2:'#261a22',brillo:'#463440',tubo:'#3a5a6a'});
 ruido(x,['#2a2028','#2f232d','#342732','#392b37','#3f303c'],rnd,.9);
 /* surcos del paladar: arrugas en V a los dos lados de una costura central */
 alfa(x,.3,()=>ln(x,W/2,WTE,W/2,H-WTE,1.2,'#1a1018'));
 for(let Y=WTE-30;Y<H;Y+=15){const ph=rnd()*6,f=X=>Y+Math.abs(X-W/2)*.28+Math.sin(X*.05+ph)*2;for(const sg of[-1,1]){const xs=[];for(let X=W/2+sg*2;sg>0?X<=W-WTE:X>=WTE;X+=sg*8)xs.push(X);
  alfa(x,.45,()=>{x.strokeStyle='#170e16';x.lineWidth=2.4;x.beginPath();xs.forEach((X,i)=>x[i?'lineTo':'moveTo'](X,f(X)));x.stroke()});
  alfa(x,.3,()=>{x.strokeStyle='#5e4a5c';x.lineWidth=.7;x.beginPath();xs.forEach((X,i)=>x[i?'lineTo':'moveTo'](X,f(X)-1.8));x.stroke()})}}
 /* red de venas de cristal que brillan, desde las esquinas */
 for(const[X0,Y0]of[[WTE,WTE],[W-WTE,WTE],[WTE,H-WTE],[W-WTE,H-WTE]])for(let k=0;k<3;k++){let X=X0,Y=Y0,a=Math.atan2(H/2-Y0,W/2-X0)+(rnd()-.5)*1.4;alfa(x,.75,()=>{x.strokeStyle='#3a8aa8';x.lineWidth=.9;x.beginPath();x.moveTo(X,Y);
  for(let i=0;i<8;i++){a+=(rnd()-.5)*.8;X+=Math.cos(a)*14;Y+=Math.sin(a)*14;if(!libreCentro(X,Y,10))break;x.lineTo(X,Y)}x.stroke()});pools.push([X,Y,14,AZ,.3])}
 /* grandes cristales en las cuatro esquinas */
 for(const[X,Y]of[[70,96],[W-70,96],[70,H-58],[W-70,H-58]]){cristales(x,X-10,Y,rnd,3,null,undefined,undefined,1.6);cristales(x,X+8,Y+6,rnd,4,null,'#2a7aa8','#c8f8ff',2);pools.push([X,Y-10,56,AZ,.5])}
 for(const[X,Y]of sitiosE(rnd,7).filter(([a,b])=>Math.abs(a-64)>40&&Math.abs(a-W+64)>40).slice(0,3))arponClavado(x,X,Y,rnd()*6.28,rnd,pools);
 paredesE(x,p);paredCarne(x,rnd,['#140c12','#1c1018','#24141e','#2e1a26']);puertasE(x,p);labios(x);
 for(const[y,h]of[[WTE,6],[H-WTE-6,6]]){re(x,WTE,y,W/2-38-WTE,h,'#4a2430');re(x,W/2+38,y,W/2-38-WTE,h,'#4a2430')}
 barbas(x,WTE,W/2-38,WTE-2,1,rnd);barbas(x,W/2+38,W-WTE,WTE-2,1,rnd);barbas(x,WTE,W/2-38,H-WTE+2,-1,rnd);barbas(x,W/2+38,W-WTE,H-WTE+2,-1,rnd);
 light(x,W,H,pools,.75);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'abordaje',id:'dentro',n:'Dentro del leviatán',
 rol:'Donde mejor encaja: «El corazón del Anciano» (segundo combate del jefe del sector 4: el Anciano te traga y luchas dentro de él). Hoy es un combate en tierra con el fondo «hueso» (el leviatán muerto, con nido); con este fondo pasaría a ser un abordaje, con paredes y puertas.',
 actual:s=>escenaPlaneta('hueso',true,s),
 alts:{a:{n:'Bajo las costillas',d:'Carne oscura con pliegues y venas, membranas y racimos de cristal azul; las costillas salen de las paredes y las puertas son labios de carne.',f:dentroA},
  b:{n:'La garganta de cristal',d:'Suelo de surcos como un paladar, barbas de ballena colgando de las paredes, cristales grandes en las esquinas con venas de luz y arpones viejos clavados.',f:dentroB}}});

/* =====================================================================================
   TIERRA · LOMO DE UN LEVIATÁN
   ===================================================================================== */
/* espiráculo (donde salen los géiseres del combate: mismas posiciones que las grietas) */
function espiraculo(x,X,Y,pools,escarcha){alfa(x,.5,()=>el(x,X,Y+2,20,10,'#0c1216'));el(x,X,Y,17,9,escarcha?'#4e5e6a':'#34424e');el(x,X-1,Y-1,15,7,escarcha?'#5e707c':'#3e4c58');
 for(const s of[-1,1]){const cx=X+s*4.2;x.save();x.translate(cx,Y);x.rotate(1.57+s*.22);el(x,0,0,6.4,2.6,escarcha?'#7a8c98':'#4e5e6a');el(x,0,0,5.6,1.9,NEG);el(x,.6,0,4.6,1.2,'#05070a');x.restore()}
 alfa(x,.28,()=>{for(let k=0;k<4;k++)el(x,X+(k-1.5)*5,Y-6-k*2.5,4+k,2.6+k*.5,'#d8f0ff')});pools.push([X,Y,30,'#bfe8ff',.4])}
/* percebes: conos de hueso con un agujero oscuro */
function percebes(x,X,Y,rnd,n){for(let k=0;k<n;k++){const a=X+(rnd()-.5)*22,b=Y+(rnd()-.5)*14,r=1.6+rnd()*2.4;el(x,a+.6,b+.8,r+.6,r*.85+.6,NEG);el(x,a,b,r,r*.85,HU3);el(x,a-r*.25,b-r*.25,r*.6,r*.5,HU1);el(x,a+.2,b+.2,r*.35,r*.3,'#1a1c20')}}
/* placa de hueso de la coraza */
function placa(x,X,Y,rx,ry,a,d=1){x.save();x.translate(X,Y);x.rotate(a);const P=[[-rx,0],[-rx*.6,-ry*d],[rx*.2,-ry*1.25*d],[rx*.9,-ry*.4*d],[rx,ry*.3*d],[0,ry*.5*d],[-rx*.8,ry*.4*d]];
 siluetaE(x,P.map(([a,b])=>[a+2,b+3]),'#00000070');siluetaE(x,P,'#4a4436',NEG);siluetaE(x,P.map(([a,b])=>[a*.8-1,b*.7-d]),'#6e6654');siluetaE(x,P.map(([a,b])=>[a*.45-3,b*.4-2*d]),'#847a64');
 x.strokeStyle='#3a3428';x.lineWidth=.5;for(let k=1;k<4;k++){x.beginPath();x.moveTo(-rx*.7,0);x.quadraticCurveTo(0,-ry*k*.3*d,rx*.8,-ry*.2*d+k);x.stroke()}x.restore()}
const lomoA=s=>{const rnd=rngE(s*313+11),[c,x]=cv2(W,H),pools=[];
 ruido(x,['#1a222c','#1e2731','#222c37','#27323d','#2d3844'],rnd);
 for(let j=0;j<H+20;j+=24)for(let i=-((j/24|0)%2)*16;i<W+20;i+=32){alfa(x,.4,()=>{x.strokeStyle='#121820';x.lineWidth=.9;x.beginPath();x.arc(i,j,18,.35,2.8);x.stroke()});alfa(x,.2,()=>{x.strokeStyle='#3a4856';x.lineWidth=.5;x.beginPath();x.arc(i,j-1.2,18,.5,2.6);x.stroke()})}
 /* cicatrices viejas de arpón */
 for(let k=0;k<5;k++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80),L=14+rnd()*20,a=rnd()*3;if(!libreCentro(X,Y,10))continue;alfa(x,.5,()=>{ln(x,X,Y,X+Math.cos(a)*L,Y+Math.sin(a)*L,2,'#3a4654');ln(x,X,Y+.8,X+Math.cos(a)*L,Y+Math.sin(a)*L+.8,.6,'#0e1216')})}
 /* la cresta de placas de hueso por el borde de arriba (cambia de lado con la semilla) */
 const arriba=rnd()<.5,yc=arriba?16:H-16,d=arriba?-1:1;
 alfa(x,.5,()=>el(x,W/2,arriba?0:H,W*.6,34,'#141a22'));for(let X=-10;X<W+30;X+=34+rnd()*8)placa(x,X,yc+(rnd()-.5)*5,20,13,(rnd()-.5)*.25,d);
 for(let X=30;X<W;X+=90+rnd()*40)placa(x,X,arriba?H-4:4,11,6,(rnd()-.5)*.4,-d);
 for(const[X,Y]of sitiosE(rnd,9).filter(lejosGrietas).slice(0,6))percebes(x,X,Y,rnd,6+(rnd()*6|0));
 /* parásitos: agujeros con el borde rosado */
 for(const[X,Y]of sitiosE(rnd,7).filter(lejosGrietas).slice(0,5)){el(x,X,Y,4,3,NEG);el(x,X,Y,3.2,2.3,'#5a2a3a');el(x,X,Y,2,1.4,'#0a0608')}
 for(const[X,Y]of CRACKS)espiraculo(x,X,Y,pools,false);
 for(let i=0;i<5;i++)pools.push([rnd()*W,rnd()*H,60,'#7fb8d8',.18]);
 light(x,W,H,pools,.5);return c};
const lomoB=s=>{const rnd=rngE(s*313+37),[c,x]=cv2(W,H),pools=[];
 ruido(x,['#283440','#2d3945','#323f4b','#384551','#3e4b57'],rnd,.8);
 /* escarcha: costras pálidas y agujas de hielo */
 const ES=[];for(let k=0;k<10;k++)ES.push([rnd()*W,rnd()*H,14+rnd()*26]);
 for(const[a,b,r]of ES)pixR(x,a-r,b-r/1.5,r*2,r*2/1.5,(X,Y,i,j)=>{const d=Math.hypot(X-a,(Y-b)*1.5)/r;return d<1&&dith(i,j,(1-d)*.55)?((i+j)%5?'#4e5e6a':'#6a7c88'):null});
 x.strokeStyle='#b8d4e0';for(let k=0;k<16;k++){let X=rnd()*W,Y=rnd()*H;alfa(x,.35,()=>{x.lineWidth=.5;x.beginPath();x.moveTo(X,Y);for(let s=0;s<4;s++){X+=(rnd()-.5)*30;Y+=(rnd()-.5)*20;x.lineTo(X,Y)}x.stroke()})}
 for(let k=0;k<220;k++)alfa(x,.4,()=>re(x,rnd()*W,rnd()*H,.6,.6,'#d8ecf4'));
 /* la línea que brilla: dos hileras de puntos de luz a lo largo del cuerpo */
 const ph=rnd()*6;for(const[Y0,d]of[[64,1],[H-60,-1]]){for(let X=-6;X<W+6;X+=7){const Y=Y0+Math.sin(X*.012+ph)*14*d;el(x,X,Y,1.6,1.2,NEG);el(x,X,Y,1.1,.8,(X/7|0)%3?'#3a98c0':AZ);if((X/7|0)%6===0)pools.push([X,Y,18,AZ,.3])}}
 /* arpones de los balleneros clavados, con sangre azul y el cable que se pierde */
 for(const[X,Y]of sitiosE(rnd,8).filter(([a,b])=>b>90&&b<H-90&&lejosGrietas([a,b])).slice(0,4)){const a=rnd()*6.28;alfa(x,.5,()=>{el(x,X+3,Y+3,10,4,'#1e6a7a',a);el(x,X-6,Y+5,3,1.5,'#2a8a9a')});el(x,X,Y,2.4,1.8,NEG);el(x,X,Y,1.6,1.1,'#5a2a3a');
  const L=28+rnd()*10,ex=X+Math.cos(a)*L,ey=Y+Math.sin(a)*L;sombra(x,(X+ex)/2,(Y+ey)/2,L*.4,2);ln(x,X,Y,ex,ey,3.6,NEG);ln(x,X,Y,ex,ey,2.2,'#8a7050');ln(x,X,Y-.5,ex,ey-.5,.6,'#b89a70');el(x,ex,ey,2.8,2.8,NEG);el(x,ex,ey,2,2,OXI);el(x,ex-.5,ey-.5,.8,.8,'#d8905a');
  const lado=[[X,0],[X,H],[0,Y],[W,Y]].sort((p,q)=>Math.hypot(p[0]-ex,p[1]-ey)-Math.hypot(q[0]-ex,q[1]-ey))[0];const qx=(ex+lado[0])/2+(rnd()-.5)*50,qy=(ey+lado[1])/2+(rnd()-.5)*50;alfa(x,.8,()=>{cu(x,ex,ey,qx,qy,lado[0],lado[1],1.6,NEG);cu(x,ex,ey,qx,qy,lado[0],lado[1],.9,'#6a5a44')})}
 for(const[X,Y]of sitiosE(rnd,5).filter(lejosGrietas).slice(0,3))percebes(x,X,Y,rnd,5);
 for(const[X,Y]of CRACKS)espiraculo(x,X,Y,pools,true);
 for(let i=0;i<5;i++)pools.push([rnd()*W,rnd()*H,70,'#c8e4f0',.2]);
 light(x,W,H,pools,.5);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'tierra',id:'lomo',n:'Lomo de un leviatán',
 rol:'Dónde sale: «Desembarcar en su lomo» en los leviatanes de la manada (sector 3, la Migración). Hoy se usa el planeta helado del sector. Los géiseres del combate salen de los espiráculos (mismas posiciones que las grietas).',
 actual:s=>escenaPlaneta('hielo',false,s),
 alts:{a:{n:'Piel y placas',d:'Piel oscura de escamas grandes con una cresta de placas de hueso en un borde, racimos de percebes, cicatrices viejas, parásitos y los espiráculos echando vaho.',f:lomoA},
  b:{n:'Escarcha y arpones',d:'La piel helada, más clara, cruzada por dos hileras de luces azules; arpones balleneros clavados con su sangre azul y los cables que se pierden.',f:lomoB}}});

/* =====================================================================================
   TIERRA · PLAYA DE HUESOS
   ===================================================================================== */
function vertebra(x,X,Y,k,a){x.save();x.translate(X,Y);x.rotate(a);x.scale(k,k);sombra(x,0,0,14,9);
 for(const s of[-1,1]){siluetaE(x,[[s*5,-4.5],[s*14,-5],[s*16,-1.5],[s*15,3],[s*5,4.5]],HU3,NEG);siluetaE(x,[[s*6,-3.5],[s*13,-4],[s*14,-1.5],[s*6,0]],HU1)}
 siluetaE(x,[[-3.4,-5],[-1.2,-15],[1.6,-15],[3.4,-5]],HU2,NEG);el(x,0,0,8.6,7.6,NEG);el(x,0,0,8,7,HU3);el(x,-1,-1,6,5,HU1);el(x,-2.4,-2.4,2.4,1.8,HU4);el(x,.5,1,3,2.4,'#4a4234');el(x,.5,1.3,2,1.5,'#2a2620');x.restore()}
/* costillar medio enterrado: la columna y las costillas a los dos lados, que se hunden en la arena */
function costillar(x,X,Y,a,n,rnd){x.save();x.translate(X,Y);x.rotate(a);for(let i=0;i<n;i++){const cx=i*16-n*8,L=26-Math.abs(i-n/2)*2.4;for(const s of[-1,1]){hueso(x,cx,s*3,cx+5,s*L*.7,cx+2,s*L,3.2);alfa(x,.7,()=>el(x,cx+2,s*L,4,2.2,'#4e473c'))}}
 for(let i=0;i<n;i++){const cx=i*16-n*8;el(x,cx,0,5.6,4.4,NEG);el(x,cx,0,5,3.8,HU3);el(x,cx-.8,-.8,3,2.2,HU1)}x.restore()}
function craneo(x,X,Y,k,izq,pools){x.save();x.translate(X,Y);x.scale(izq?k:-k,k);sombra(x,0,0,70,40);
 const P=[[-70,-30],[-20,-44],[40,-38],[80,-18],[96,0],[80,18],[40,36],[-20,42],[-70,28],[-84,0]];siluetaE(x,P.map(([a,b])=>[a*1.02,b*1.04]),NEG);siluetaE(x,P,HU0);
 siluetaE(x,P.map(([a,b])=>[a*.92-4,b*.86-4]),HU3);siluetaE(x,P.map(([a,b])=>[a*.6-14,b*.5-10]),HU2);
 for(const s of[-1,1]){el(x,30,s*20,15,10,NEG);el(x,30,s*20,13,8.4,'#1a1814');el(x,32,s*20,4,3,'#1e4a5a');el(x,32,s*20,1.6,1.2,AZ)}
 x.strokeStyle='#4a4234';x.lineWidth=.8;x.beginPath();x.moveTo(-60,-6);x.lineTo(-20,0);x.lineTo(10,-4);x.moveTo(-40,18);x.lineTo(-10,10);x.stroke();
 for(let i=0;i<7;i++){const a=88-i*3;re(x,a,-14+i*4.4,4,2,HU4)}x.restore();for(const s of[-1,1])pools.push([X+(izq?1:-1)*30*k,Y+s*20*k,20,AZ,.45])}
const playaA=s=>{const rnd=rngE(s*313+61),[c,x]=cv2(W,H),pools=[];
 ruido(x,['#38332c','#3e3831','#443e36','#4a443b','#504940'],rnd,.9);
 /* ondas de la arena de hueso molido */
 for(let k=0;k<12;k++){const Y0=20+rnd()*(H-60),ph=rnd()*6;alfa(x,.35,()=>{x.strokeStyle='#2a2620';x.lineWidth=.8;x.beginPath();for(let X=0;X<=W;X+=8)x[X?'lineTo':'moveTo'](X,Y0+Math.sin(X*.025+ph)*7);x.stroke()});
  alfa(x,.25,()=>{x.strokeStyle='#6a6252';x.lineWidth=.5;x.beginPath();for(let X=0;X<=W;X+=8)x[X?'lineTo':'moveTo'](X,Y0-1.2+Math.sin(X*.025+ph)*7);x.stroke()})}
 /* la orilla: polvo fino y oscuro que llega en olas (abajo) */
 const ph=rnd()*6,ola=X=>H-34+Math.sin(X*.018+ph)*7+Math.sin(X*.05)*3;
 const OL=new Float32Array(W+1);for(let X=0;X<=W;X++)OL[X]=ola(X);
 pixR(x,0,H-80,W,80,(X,Y,i,j)=>{const d=OL[X|0]-Y;if(d>0)return d<40&&dith(i>>1,j>>1,(1-d/40)*.6)?'#36312a':null;return-d<10&&dith(i>>1,j>>1,(1+d/10)*.5)?'#2a2a2e':'#1a1a1e'});
 for(const[o,a]of[[0,.55],[-6,.25]])alfa(x,a,()=>{x.strokeStyle='#8a8270';x.lineWidth=.8;x.beginPath();for(let X=0;X<=W;X+=6)x[X?'lineTo':'moveTo'](X,ola(X)+o+Math.sin(X*.2)*.6);x.stroke()});
 /* un cráneo enorme en una esquina de arriba, con las mandíbulas abiertas hacia el centro */
 const izq=rnd()<.5,KX=izq?70:W-70;for(const s of[-1,1])hueso(x,KX+(izq?50:-50),62+s*22,KX+(izq?110:-110),62+s*44,KX+(izq?150:-150),62+s*36,6);craneo(x,KX,62,.62,izq,pools);
 /* un costillar medio enterrado en el otro lado, vértebras sueltas y astillas */
 const CX=izq?W-150:150,CY=H-110;costillar(x,CX,CY,(rnd()-.5)*.4,5,rnd);
 const libre=([a,b])=>!(Math.abs(a-KX)<200&&b<140)&&Math.hypot(a-CX,b-CY)>80&&b<H-80;
 const SS=sitiosE(rnd,14).filter(libre);for(const[X,Y]of SS.slice(0,3))vertebra(x,X,Y,.8+rnd()*.3,rnd()*6.28);
 for(const[X,Y]of SS.slice(3,4)){hueso(x,X-28,Y+5,X,Y-20,X+28,Y+3,5);for(const e of[-28,28])alfa(x,.7,()=>el(x,X+e,Y+5,6,3,'#4e473c'))}
 for(let k=0;k<70;k++){const X=rnd()*W,Y=rnd()*(H-50);if(!libreCentro(X,Y,-20))continue;alfa(x,.6,()=>re(x,X,Y,1+rnd()*3,.7,rnd()<.5?HU3:HU2))}
 for(const[X,Y]of SS.slice(4,7))cristales(x,X,Y,rnd,2+(rnd()*2|0),pools);
 for(let i=0;i<4;i++)pools.push([rnd()*W,rnd()*(H-60),70,'#e8dcc0',.15]);
 light(x,W,H,pools,.5);return c};
/* montón de piedras de los Cantores con una vela violeta */
function ofrenda(x,X,Y,pools,rnd){for(let k=0;k<7;k++){const a=k/7*6.283;el(x,X+Math.cos(a)*18,Y+Math.sin(a)*11,2.6,1.8,NEG);el(x,X+Math.cos(a)*18,Y+Math.sin(a)*11,2,1.3,'#4a4a52')}
 sombra(x,X,Y,12,7);for(const[r,dy,col]of[[12,0,'#34343a'],[9,-3,'#44444c'],[6.6,-5.4,'#55555e'],[4.4,-7.4,'#66666f']]){el(x,X,Y+dy,r+.7,r*.6+.7,NEG);el(x,X,Y+dy,r,r*.6,col);el(x,X-r*.25,Y+dy-r*.15,r*.45,r*.2,'#7a7a84')}
 for(const[dx,dy]of[[0,-12],[-8,-4],[7,-3]]){re(x,X+dx-1,Y+dy-1,2,4,NEG);re(x,X+dx-.7,Y+dy-.6,1.4,3.4,'#e8dcc0');el(x,X+dx,Y+dy-1.4,.9,1.3,VIO)}
 cu(x,X+10,Y-2,X+22,Y+4,X+30,Y-4,1,'#6a4a8a');pools.push([X,Y-8,36,VIO,.5])}
/* poza de marea que brilla */
function poza(x,X,Y,rx,ry,pools){el(x,X,Y+1,rx+1.5,ry+1.5,'#14181c');el(x,X,Y,rx,ry,'#0c141a');el(x,X,Y,rx*.8,ry*.75,'#123040');el(x,X+rx*.1,Y,rx*.45,ry*.4,'#1a4a5a');
 alfa(x,.6,()=>{x.strokeStyle='#4ab8c8';x.lineWidth=.5;x.beginPath();x.ellipse(X,Y,rx*.9,ry*.85,0,3.5,5.6);x.stroke()});pools.push([X,Y,rx*1.8,AZ,.42])}
const playaB=s=>{const rnd=rngE(s*313+89),[c,x]=cv2(W,H),pools=[];
 ruido(x,['#1e2328','#23282d','#282d33','#2d3238','#33383e'],rnd,1.1);
 for(let k=0;k<14;k++){const Y0=rnd()*H,ph=rnd()*6;alfa(x,.3,()=>{x.strokeStyle='#14181c';x.lineWidth=.8;x.beginPath();for(let X=0;X<=W;X+=10)x[X?'lineTo':'moveTo'](X,Y0+Math.sin(X*.04+ph)*4);x.stroke()})}
 const PZ=sitiosE(rnd,7).slice(0,4);for(const[X,Y]of PZ)poza(x,X,Y,12+rnd()*12,6+rnd()*5,pools);
 /* costillas gigantes clavadas en el suelo, arriba y abajo, como una columnata */
 const off=rnd()*30;for(const X of[40,150,260,380,490,600].map(v=>v+off-15)){const d=X<W/2?1:-1;
  alfa(x,.6,()=>el(x,X+d*30,40,14,5,'#3a4048'));colmillo(x,X,-14,X+d*14,26,X+d*40,46,12);
  alfa(x,.6,()=>el(x,X+d*30,H-38,14,5,'#3a4048'));colmillo(x,X,H+14,X+d*14,H-26,X+d*40,H-46,12)}
 const SB=sitiosE(rnd,12).filter(([a,b])=>b>80&&b<H-80&&PZ.every(([c,d])=>Math.hypot(a-c,b-d)>50));for(const[X,Y]of SB.slice(0,3))ofrenda(x,X,Y,pools,rnd);
 for(const[X,Y]of SB.slice(3,5)){const a=rnd()*6.28;hueso(x,X-Math.cos(a)*20,Y-Math.sin(a)*10,X,Y-8,X+Math.cos(a)*20,Y+Math.sin(a)*10,4);vertebra(x,X+24,Y+10,.6,rnd()*6)}
 for(let k=0;k<50;k++){const X=rnd()*W,Y=rnd()*H;if(!libreCentro(X,Y,-20))continue;alfa(x,.5,()=>re(x,X,Y,1+rnd()*2.5,.7,HU3))}
 for(let i=0;i<4;i++)pools.push([rnd()*W,rnd()*H,80,'#7fb8d8',.15]);
 light(x,W,H,pools,.6);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'tierra',id:'playa',n:'Playa de huesos',
 rol:'Dónde sale: combates en tierra del Cementerio (sector 4). Hoy los restos de leviatán usan el fondo «hueso» (dentro del cadáver); la playa serviría para alternarlo o para un desembarco «fuera» del cadáver.',
 actual:s=>escenaPlaneta('hueso',false,s),
 alts:{a:{n:'La arena de marfil',d:'Arena de hueso molido con ondas, un cráneo enorme en una esquina con los ojos azules, costillas medio enterradas y vértebras; abajo, la orilla de polvo oscuro.',f:playaA},
  b:{n:'Las costillas varadas',d:'Limo gris azulado con pozas que brillan; costillas gigantes clavadas arriba y abajo como una columnata, y montones de piedras de los Cantores con velas violetas.',f:playaB}}});

/* =====================================================================================
   ESPACIO · UNA VISTA NUEVA DE CADA SECTOR (estilos 4 a 7)
   ===================================================================================== */
/* leviatán nadando, visto de lado y lejos (como los del estilo 6), orientable */
function leviatanLejos(x,X,Y,L,a,cuerpo='#101a24',lomo='#182634',ojo=AZ,pools){x.save();x.translate(X,Y);x.rotate(a);
 x.fillStyle=cuerpo;x.beginPath();x.ellipse(0,0,L,L*.26,0,0,6.283);x.fill();x.beginPath();x.moveTo(-L*.92,0);x.lineTo(-L-L*.28,-L*.2);x.lineTo(-L-L*.16,0);x.lineTo(-L-L*.28,L*.2);x.fill();
 x.beginPath();x.moveTo(L*.1,L*.18);x.lineTo(-L*.15,L*.42);x.lineTo(-L*.25,L*.2);x.fill();x.fillStyle=lomo;x.beginPath();x.ellipse(0,-L*.06,L*.85,L*.14,0,3.14,6.283);x.fill();
 x.fillStyle=ojo;x.fillRect(L*.7,-1.5,1.2,1.2);x.restore();if(pools)pools.push([X+Math.cos(a)*L*.7,Y+Math.sin(a)*L*.7,12+L*.1,ojo,.3])}
/* sector 1 · la corriente: líneas de corriente y anillos de eco */
const esp1A=s=>{const rnd=rngE(s*131+401),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[4]);
 const inc=.25+rnd()*.2;for(let k=0;k<26;k++){const y0=-H*.4+rnd()*H*1.4,ph=rnd()*6,am=10+rnd()*16;const f=X=>y0+X*inc+Math.sin(X*.011+ph)*am;
  alfa(x,.55,()=>{x.strokeStyle='#0f1e28';x.lineWidth=2.4;x.beginPath();for(let X=-10;X<=W+10;X+=8)x[X<0?'moveTo':'lineTo'](X,f(X));x.stroke()});
  alfa(x,.35,()=>{x.strokeStyle='#1e3c4c';x.lineWidth=.5;x.beginPath();for(let X=-10;X<=W+10;X+=8)x[X<0?'moveTo':'lineTo'](X,f(X)-.6);x.stroke()});
  for(let i=0;i<4;i++){const X=rnd()*W;alfa(x,.7,()=>re(x,X,f(X)-.4,2+rnd()*4,.6,rnd()<.3?AZ:'#4a8aa8'))}}
 for(let i=0;i<2;i++){const X=60+rnd()*(W-120),Y=50+rnd()*(H-100);for(let r=14;r<90;r+=13)alfa(x,.45*(1-r/100),()=>{x.strokeStyle='#3a7a98';x.lineWidth=.6;x.beginPath();x.arc(X,Y,r,rnd()*6,rnd()*6+2.4);x.stroke()});pools.push([X,Y,24,AZ,.3])}
 for(let i=0;i<5;i++){const X=rnd()*W,Y=rnd()*H,r=6+rnd()*8,a=rnd()*6;x.strokeStyle='#16222c';x.lineWidth=1.6;x.beginPath();x.arc(X,Y,r,a,a+2);x.stroke();x.strokeStyle='#2a3c48';x.lineWidth=.5;x.stroke()}
 light(x,W,H,pools,.45);return c};
const esp1B=s=>{const rnd=rngE(s*131+433),[c,x]=cv2(W,H),pools=[];const izq=rnd()<.5;fondoEsp(x,rnd,NEB[4],[izq?W*.6:W*.2,H*.3]);
 /* un cráneo de leviatán a la deriva, cortado por el borde, y su columna que se aleja */
 const X=izq?110:W-110,Y=H*.3+rnd()*40,k=izq?-1:1;x.save();x.translate(X,Y);x.scale(k,1);x.rotate(.15);
 const P=[[-110,-34],[-40,-56],[40,-48],[96,-22],[118,0],[96,24],[40,44],[-40,52],[-110,30],[-130,0]];siluetaE(x,P,'#161c22','#343e48');siluetaE(x,P.map(([a,b])=>[a*.82-6,b*.7-6]),'#1a2128');
 for(const s of[-1,1]){x.strokeStyle='#161c22';x.lineWidth=7;x.beginPath();x.moveTo(60,s*30);x.quadraticCurveTo(150,s*60,200,s*40);x.stroke();x.strokeStyle='#343e48';x.lineWidth=.6;x.stroke();
  for(let t=.15;t<.95;t+=.08){const bx=(1-t)*(1-t)*60+2*(1-t)*t*150+t*t*200,by=s*((1-t)*(1-t)*30+2*(1-t)*t*60+t*t*40);x.fillStyle='#2a323a';x.fillRect(bx-.6,by-s*5,1.2,s*-3)}}
 for(const s of[-1,1]){x.fillStyle='#070a0e';x.beginPath();x.ellipse(40,s*24,17,11,0,0,6.283);x.fill();x.fillStyle='#16384a';x.fillRect(41,s*24-1.5,3,3);x.fillStyle=AZ;x.fillRect(42,s*24-.5,1,1)}
 for(let i=0;i<9;i++){x.fillStyle='#1c2a34';x.fillRect(110-i*3,-16+i*4,3,2)}
 x.strokeStyle='#22323e';x.lineWidth=1.4;x.beginPath();x.moveTo(-120,-20);x.quadraticCurveTo(-60,-60,30,-46);x.stroke();for(const s of[-1,1]){x.beginPath();x.arc(40,s*24,20,s>0?.3:3.6,s>0?2.6:5.9);x.stroke()}
 x.strokeStyle='#0a1016';x.lineWidth=.8;x.beginPath();x.moveTo(-90,-10);x.lineTo(-40,0);x.lineTo(0,-8);x.moveTo(-70,20);x.lineTo(-30,12);x.lineTo(-10,24);x.moveTo(60,0);x.lineTo(110,0);x.stroke();
 x.fillStyle='#070a0e';x.beginPath();x.ellipse(-60,0,10,6,0,0,6.283);x.fill();x.restore();
 for(const s of[-1,1])pools.push([X+k*40,Y+s*24+6,20,AZ,.35]);
 let vx=X-k*125,vy=Y+10,a=Math.atan2(H*.8-vy,(izq?W*.85:W*.15)-vx);for(let i=0;i<14;i++){const r=9-i*.45;a+=(rnd()-.5)*.25;vx+=Math.cos(a)*r*2.4;vy+=Math.sin(a)*r*2.4;
  x.fillStyle='#0e161c';x.beginPath();x.ellipse(vx,vy,r,r*.8,a,0,6.283);x.fill();x.strokeStyle='#22323c';x.lineWidth=.5;x.stroke();x.strokeStyle='#121c24';x.lineWidth=1.4;x.beginPath();x.moveTo(vx-Math.sin(a)*r*1.8,vy+Math.cos(a)*r*1.8);x.lineTo(vx+Math.sin(a)*r*1.8,vy-Math.cos(a)*r*1.8);x.stroke()}
 for(let i=0;i<80;i++){alfa(x,.6,()=>re(x,rnd()*W,rnd()*H,.8,.6,rnd()<.5?'#2a3c48':'#3a4a54'))}
 for(let i=0;i<3;i++)pools.push([rnd()*W,rnd()*H,50,AZ,.15]);
 light(x,W,H,pools,.45);return c};
/* sector 2 · el santuario */
function templete(x,X,Y,h,pools,rnd){x.fillStyle='#1c1828';x.fillRect(X-h*.4,Y-h,h*.8,h);x.beginPath();x.moveTo(X-h*.55,Y-h);x.lineTo(X,Y-h*1.7);x.lineTo(X+h*.55,Y-h);x.fill();
 x.fillStyle='#241e34';x.fillRect(X-h*.4,Y-h,h*.15,h);for(let k=0;k<2;k++){x.fillStyle=k?VIO:VELA;x.fillRect(X-h*.15+k*h*.18,Y-h*.7,1.2,2)}pools.push([X,Y-h*.6,5+h*.6,rnd()<.5?VIO:VELA,.35])}
const esp2A=s=>{const rnd=rngE(s*131+467),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[5],[W*.25,H*.25],[W*.75,H*.3]);
 /* un leviatán dormido lejos, pequeño */
 {const X=90+rnd()*120,Y=60+rnd()*40;leviatanLejos(x,X,Y,46,0,'#100e16','#18141f','#3a2e4a');templete(x,X-4,Y-9,5,pools,rnd)}
 /* y el lomo de otro, enorme, de cerca: cruza la parte de abajo con su ciudad-templo */
 const cy=H+95+rnd()*20,rx=480,ry=210;el(x,W/2,cy,rx,ry,'#0e0c14');x.strokeStyle='#1e1a2a';x.lineWidth=2;x.beginPath();x.ellipse(W/2,cy,rx,ry,0,3.5,5.93);x.stroke();
 x.strokeStyle='#2a2438';x.lineWidth=.6;x.beginPath();x.ellipse(W/2,cy-2,rx,ry,0,3.6,5.82);x.stroke();
 const top=X=>cy-ry*Math.sqrt(Math.max(0,1-((X-W/2)/rx)**2));
 for(let X=40;X<W-30;X+=34+rnd()*14){const Y=top(X);x.fillStyle='#16121e';x.beginPath();x.ellipse(X,Y+3,9,4,0,3.14,6.283);x.fill()}
 const cx=W/2+(rnd()-.5)*200;for(let k=-4;k<=4;k++){const X=cx+k*19+(rnd()-.5)*4,Y=top(X)+3,h=7+(4-Math.abs(k))*3.4+rnd()*2;templete(x,X,Y,h,pools,rnd)}
 for(let X=30;X<W;X+=24+rnd()*20){const Y=top(X)+14+rnd()*40;x.strokeStyle='#16121e';x.lineWidth=.8;x.beginPath();x.arc(X,Y,6+rnd()*10,3.6,5.8);x.stroke()}
 for(let k=0;k<10;k++){const X=cx-110+rnd()*220,Y=top(X)+6+rnd()*20;x.fillStyle=rnd()<.5?VELA:VIO;x.fillRect(X,Y,.8,.8)}
 for(let k=0;k<2;k++){const X=cx+(k?1:-1)*(70+rnd()*30),Y=top(X)+4;for(let i=0;i<5;i++){x.fillStyle='#1c1828';x.fillRect(X-3+i*.5,Y+i*2,6,1)}}
 pools.push([cx,top(cx)-10,60,VIO,.16]);
 light(x,W,H,pools,.45);return c};
const esp2B=s=>{const rnd=rngE(s*131+491),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[5]);
 /* la nave-templo de los Cantores al final del camino, con su vidriera */
 const der=rnd()<.5,TX=der?W*.8:W*.2,TY=H*.24+rnd()*20;for(let r=20;r<110;r+=16)alfa(x,.4*(1-r/120),()=>{x.strokeStyle='#5a3e7a';x.lineWidth=.8;x.beginPath();x.arc(TX,TY,r,0,6.283);x.stroke()});
 siluetaE(x,[[TX-46,TY+4],[TX-30,TY-6],[TX+30,TY-6],[TX+48,TY+2],[TX+30,TY+10],[TX-30,TY+10]],'#16121e','#2a2438');siluetaE(x,[[TX-6,TY-6],[TX,TY-26],[TX+6,TY-6]],'#1c1828','#2a2438');
 for(let k=0;k<5;k++){x.fillStyle=[VIO,VELA,AZ,'#ff8aa8',VIO][k];x.fillRect(TX-14+k*6,TY-1,2,3)}pools.push([TX,TY,50,VIO,.35],[TX,TY-20,14,VELA,.5]);
 /* el camino de faroles: dos hileras que se acercan desde el otro lado */
 const P0=[der?20:W-20,H*.9],P1=[W*.5,H*.75],P2=[TX,TY+14];const B=t=>[(1-t)**2*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)**2*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];
 for(let i=0;i<=22;i++){const t=i/22,[X,Y]=B(t),[X2,Y2]=B(Math.min(1,t+.01)),a=Math.atan2(Y2-Y,X2-X),w=(1-t)*22+5;for(const sg of[-1,1]){const lx=X-Math.sin(a)*w*sg,ly=Y+Math.cos(a)*w*sg,sz=1.6-t;
  x.fillStyle='#1c1828';x.fillRect(lx-sz,ly-sz,sz*2,sz*2);x.fillStyle=VELA;x.fillRect(lx-sz*.4,ly-sz*.4,sz*.8,sz*.8);if(i%3===0)pools.push([lx,ly,9-t*5,VELA,.35])}}
 /* cintas de oración a la deriva */
 for(let i=0;i<5;i++){const X=rnd()*W,Y=rnd()*H,a=rnd()*6;alfa(x,.5,()=>cu(x,X,Y,X+Math.cos(a)*20,Y+Math.sin(a)*20+8,X+Math.cos(a)*36,Y+Math.sin(a)*36,.8,rnd()<.5?'#5a3e7a':'#6a5a2a'))}
 light(x,W,H,pools,.45);return c};
/* sector 3 · la migración */
const esp3A=s=>{const rnd=rngE(s*131+523),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[6]);
 /* la manada en fila: de cerca (grandes) a lejos (pequeños), siguiendo una curva */
 const inv=rnd()<.5,P0=[inv?W+50:-50,H*.85],P1=[W*.5,-H*.15+rnd()*40],P2=[inv?-10:W+10,H*.62];const B=t=>[(1-t)**2*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)**2*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];
 for(let t=0;t<=1;t+=.004){const[X,Y]=B(t);if(rnd()<.5)alfa(x,.5,()=>re(x,X+(rnd()-.5)*30*(1-t),Y+(rnd()-.5)*30*(1-t),.6,.6,'#2a4a60'))}
 for(let i=0;i<10;i++){const t=.06+i*.095+(rnd()-.5)*.02,[X,Y]=B(t),[X2,Y2]=B(t+.01),a=Math.atan2(Y2-Y,X2-X),L=46*(1-t)+8,off=(rnd()-.5)*30*(1-t);
  leviatanLejos(x,X-Math.sin(a)*off,Y+Math.cos(a)*off,L,a,'#0e1822','#162434',AZ,pools);if(rnd()<.35)leviatanLejos(x,X-Math.sin(a)*(off+L*.6),Y+Math.cos(a)*(off+L*.6),L*.4,a,'#0e1822','#162434',AZ)}
 light(x,W,H,pools,.45);return c};
const esp3B=s=>{const rnd=rngE(s*131+557),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[6],[W*.2,H*.7],[W*.75,H*.75]);
 /* el costado de un leviatán que pasa muy cerca, por arriba: el ojo, las aletas, los percebes y las cicatrices */
 const d=rnd()<.5?1:-1,cy=-40-rnd()*20;el(x,W/2,cy,W*.75,120,'#0c141c');x.strokeStyle='#18242e';x.lineWidth=2;x.beginPath();x.ellipse(W/2,cy,W*.75,120,0,.25,2.9);x.stroke();
 for(let i=0;i<7;i++){const X=60+i*90+rnd()*20;alfa(x,.6,()=>{x.strokeStyle='#121c26';x.lineWidth=1;x.beginPath();x.moveTo(X,cy+60);x.quadraticCurveTo(X+10,cy+90,X+4,cy+112);x.stroke()})}
 const fx=W/2-d*120;x.fillStyle='#0c141c';x.beginPath();x.moveTo(fx-30,cy+110);x.quadraticCurveTo(fx-d*10,cy+190,fx-d*70,cy+200);x.quadraticCurveTo(fx-d*40,cy+150,fx+30,cy+110);x.fill();x.strokeStyle='#18242e';x.lineWidth=.8;x.stroke();
 const ox=W/2+d*210,oy=cy+88;el(x,ox,oy,16,9,'#070a0e');el(x,ox,oy,10,6,'#0e2a3a');el(x,ox+d*2,oy,4,4,'#1e5a70');el(x,ox+d*2,oy,1.6,1.6,AZ);pools.push([ox,oy,40,AZ,.45]);
 for(let k=0;k<6;k++){const X=W/2-d*40+(rnd()-.5)*300,Y=cy+100+rnd()*14;for(let i=0;i<4;i++){x.fillStyle=i%2?'#1e262c':'#262e34';x.beginPath();x.arc(X+(rnd()-.5)*10,Y+(rnd()-.5)*5,1+rnd()*1.5,0,6.283);x.fill()}}
 for(let k=0;k<3;k++){const X=80+rnd()*(W-160),Y=cy+80+rnd()*26;alfa(x,.7,()=>{ln(x,X,Y,X+10,Y+5,1,'#2a3640');re(x,X+9,Y+4,1.4,1.4,'#5a4a36')})}
 /* su cría, debajo */
 leviatanLejos(x,W/2+d*(60+rnd()*80),H*.62+rnd()*30,30,d>0?0:Math.PI,'#0e1822','#18283a',AZ,pools);
 light(x,W,H,pools,.45);return c};
/* sector 4 · el cementerio */
const esp4A=s=>{const rnd=rngE(s*131+601),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[7]);
 /* una columna vertebral del tamaño de una cordillera, que se aleja en curva */
 const inv=rnd()<.5,P0=[inv?W+30:-30,H*.2+rnd()*30],P1=[W*.5,H*.95],P2=[inv?W*.08:W*.92,H*.1];const B=t=>[(1-t)**2*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)**2*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];
 for(let i=0;i<26;i++){const t=i/26,[X,Y]=B(t),[X2,Y2]=B(t+.01),a=Math.atan2(Y2-Y,X2-X),r=16*(1-t*.7);if(rnd()<.08)continue;
  x.save();x.translate(X,Y);x.rotate(a);x.fillStyle='#16161b';x.beginPath();x.moveTo(-2,-r*.5);x.lineTo(-r*.4,-r*2.2);x.lineTo(r*.3,-r*2.1);x.lineTo(2,-r*.5);x.fill();
  for(const sg of[-1,1]){x.beginPath();x.moveTo(-r*.2,sg*r*.3);x.lineTo(-r*.5,sg*r*1.7);x.lineTo(r*.3,sg*r*1.6);x.lineTo(r*.3,sg*r*.3);x.fill()}
  x.fillStyle='#1c1c22';x.beginPath();x.ellipse(0,0,r*.5,r*.62,0,0,6.283);x.fill();x.strokeStyle='#30303a';x.lineWidth=.6;x.beginPath();x.ellipse(0,0,r*.5,r*.62,0,3.4,5.6);x.stroke();x.restore()}
 for(let i=0;i<6;i++){const X=rnd()*W,Y=rnd()*H,r=3+rnd()*6;x.fillStyle='#141418';x.beginPath();x.ellipse(X,Y,r,r*.7,rnd()*3,0,6.283);x.fill();x.strokeStyle='#22222a';x.lineWidth=.5;x.stroke()}
 for(let i=0;i<4;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle='#3a98c0';x.fillRect(X,Y,.8,1.2);pools.push([X,Y,12,AZ,.3])}
 light(x,W,H,pools,.45);return c};
const esp4B=s=>{const rnd=rngE(s*131+643),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[7],[W*.3,H*.7],[W*.4,H*.3]);
 /* un astro muerto, pálido, con un anillo hecho de polvo de hueso */
 const der=rnd()<.5,PX=der?W-40:40,PY=H*.3+rnd()*30,PR=120,inc=.28,ang=der?-.32:.32;
 const anillo=(delante)=>{const a0=delante?0:Math.PI,a1=delante?Math.PI:2*Math.PI;
  for(let r=PR*1.35;r<PR*2.25;r+=2.2){const v=Math.sin((r-PR*1.35)/(PR*.9)*Math.PI);alfa(x,.18+.3*v*(.6+.4*Math.sin(r*.7)),()=>{x.strokeStyle=r%9<4?'#2a2a30':'#34343a';x.lineWidth=1.6;x.beginPath();x.ellipse(PX,PY,r,r*inc,ang,a0,a1);x.stroke()})}
  for(let i=0;i<900;i++){const t=a0+rnd()*Math.PI,r=PR*1.35+rnd()*PR*.9,ex=Math.cos(t)*r,ey=Math.sin(t)*r*inc;
  const X=PX+ex*Math.cos(ang)-ey*Math.sin(ang),Y=PY+ex*Math.sin(ang)+ey*Math.cos(ang);x.fillStyle=['#2a2a2e','#3a3a40','#4a4a50'][rnd()*3|0];x.fillRect(X,Y,rnd()<.06?1.4:.6,rnd()<.06?1:.6)}};
 anillo(false);pixR(x,PX-PR,PY-PR,PR*2,PR*2,(X,Y,i,j)=>{const dx=X-PX,dy=Y-PY,d=Math.hypot(dx,dy);if(d>PR)return null;const l=(-dx*(der?1:-1)*.2-dy)/(PR*2)+.4-d/PR*.35+Math.sin(dx*.08+dy*.03)*.04;const v=Math.max(0,Math.min(2.99,l*3));let k=v|0;if(dith(i,j,v-k)&&k<2)k++;return d>PR-1?'#0a0c10':['#141416','#1a1a1e','#222226'][k]});
 for(let k=0;k<6;k++){const a=rnd()*6.28,d=rnd()*PR*.8;x.strokeStyle='#121214';x.lineWidth=1;x.beginPath();x.ellipse(PX+Math.cos(a)*d,PY+Math.sin(a)*d,4+rnd()*8,3+rnd()*5,0,0,6.283);x.stroke()}
 anillo(true);
 for(let i=0;i<7;i++){const X=rnd()*W,Y=rnd()*H,L=8+rnd()*20,a=rnd()*6.28;x.strokeStyle='#18181c';x.lineWidth=2.4;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*L,Y+Math.sin(a)*L);x.stroke();x.strokeStyle='#26262c';x.lineWidth=.6;x.stroke()}
 for(let i=0;i<5;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle='#3a98c0';x.fillRect(X,Y,.8,1);pools.push([X,Y,10,AZ,.3])}
 light(x,W,H,pools,.45);return c};
const ESP=[['La Corriente de los Ecos',4,{n:'La corriente',d:'La corriente se ve: líneas azuladas que arrastran polvo en diagonal y anillos de eco donde canta un leviatán. Pocos huesos.',f:esp1A},{n:'El cráneo a la deriva',d:'Un cráneo de leviatán enorme, cortado por el borde, con un brillo azul en los ojos; su columna se aleja entre la escarcha.',f:esp1B}],
 ['El Santuario de los Cantores',5,{n:'El lomo de cerca',d:'El lomo de un leviatán dormido cruza la parte de abajo con una ciudad-templo encima, de luces violetas y doradas.',f:esp2A},{n:'El camino de faroles',d:'Dos hileras de faroles dorados llevan a una nave-templo con vidriera y anillos de canto; cintas de oración a la deriva.',f:esp2B}],
 ['La Migración',6,{n:'La manada en fila',d:'Diez leviatanes nadan en fila por una curva, de cerca a lejos, con sus crías y la estela de la migración.',f:esp3A},{n:'El costado que pasa',d:'Un leviatán pasa tan cerca que solo se ve su costado por arriba: el ojo azul, una aleta, percebes y arpones viejos. Su cría nada debajo.',f:esp3B}],
 ['El Cementerio',7,{n:'La columna',d:'Una columna vertebral del tamaño de una cordillera se aleja en curva por todo el cielo; algún cristal azul suelto.',f:esp4A},{n:'El anillo de marfil',d:'Un astro muerto y pálido con un anillo hecho de polvo de hueso que lo rodea; huesos sueltos alrededor.',f:esp4B}]];
ESP.forEach(([nom,est,A,B],i)=>ESCENARIOS.push({camp:'leviatan',tipo:'espacio',id:'esp'+(i+1),n:'Sector '+(i+1)+' · '+nom,
 rol:`Dónde sale: los combates en el espacio del sector ${i+1} (emboscadas, pecios, patrullas${i===1?', la insignia de Ámbar':i===2?', las Fauces':i===3?', el Leviatán Anciano':''}) y el fondo del mapa. Hoy: estilo ${est}.`,
 actual:s=>escenaEspacio(est,'emboscada',s),alts:{a:A,b:B}}));
})();
