/* La Sombra del Leviatán: terreno de los combates a pie.
   - Sólidos (C.sol): cajas, rocas, consolas… Cierran el paso a todos y paran las balas, también las tuyas. Los que vuelan pasan por encima y los jefes los rompen.
   - Bidones: revientan de un disparo y se encadenan. Hacen daño a todos.
   - Cristales (campaña del Velo): devuelven las balas enemigas y hacen rebotar las tuyas.
   - Membranas (campaña del Enjambre): zonas del suelo que frenan a quien no es de la colmena.
   Cada combate elige una disposición a mano (DISPOS), la gira y la viste con el tema del escenario (TEMAS_T).
   Un sólido es un rectángulo en el suelo: x, y (centro), w, h, y z (lo que levanta el dibujo). Los pies de quien camina están en y+PIE. */
const PIE=10;
/* ranuras: [tamaño, x, y]. Tamaños: g grande · m mediana · p pequeña · h larga · v alta · b bidón · x especial (cristal o membrana según el tema) */
const TAM={g:[54,30],m:[38,24],p:[24,20],h:[88,20],v:[20,62],b:[13,12]};
const DISPOS=[
 [['g',160,112],['g',480,248],['m',478,118],['m',162,246],['b',206,128],['b',434,238],['x',236,186]],
 [['v',206,130],['v',434,230],['m',120,236],['m',520,124],['p',250,286],['b',222,184],['b',418,176],['x',400,96]],
 [['h',176,130],['h',464,230],['p',250,240],['p',390,120],['b',120,146],['b',520,214],['x',150,250]],
 [['p',140,110],['p',220,150],['m',470,132],['p',420,236],['p',500,250],['m',170,244],['b',250,112],['b',392,252],['x',232,204]],
 [['h',176,94],['h',464,266],['v',128,206],['v',512,154],['b',236,118],['b',404,242],['x',216,196]],
 [['m',206,106],['m',434,106],['m',206,254],['m',434,254],['b',148,148],['b',492,212],['x',240,180]],
 [['g',136,230],['g',504,130],['p',226,104],['p',414,256],['b',182,212],['b',458,148],['x',410,170]],
 [['v',236,228],['v',404,132],['h',140,112],['h',500,248],['b',268,274],['b',372,86],['x',470,176]]];
/* temas por escenario. f: formas para g, m y p · l: formas para h y v · b: bidón · x: especial y cuántos */
const TEMAS_T={
 metal:{f:['contenedor','contenedor','consola'],l:['barricada','contenedor'],b:'bidon',col:['#5f6a74','#6b5e4b','#4e6163']},
 blindado:{f:['contenedor','contenedor','consola'],l:['barricada'],b:'bidon',col:['#4f5964','#5a4e3e','#3e4f52']},
 armada:{f:['contenedor','consola'],l:['barricada'],b:'bidon',col:['#3e4c5c','#46586a','#34424e']},
 chatarra:{f:['madera','contenedor','madera'],l:['barricada','madera'],b:'bidon',col:['#6c3b33','#5a4a36','#4a4a42']},
 madera:{f:['madera'],l:['madera'],b:'bidon',col:['#5a4430','#4c3a2a','#624a34']},
 mina:{f:['roca','madera','roca'],l:['roca'],b:'bidon',col:['#6e5648','#5c4638','#7a6050'],roca:['#33261f','#6a5142','#94745e','#b8937a']},
 rojo:{f:['roca'],l:['roca'],b:'bidon',roca:['#3a1812','#7a3a2a','#a8563c','#cc7a54']},
 hielo:{f:['roca'],l:['roca'],b:'bidon',roca:['#16323e','#3f7690','#7ab4c8','#d0ecf4'],brilla:1},
 selva:{f:['roca'],l:['roca'],b:'bidon',roca:['#16221a','#3c4a3a','#5e6c52','#84906c'],musgo:'#3f8a3e'},
 hueso:{f:['hueso','roca'],l:['hueso'],b:'bidon',roca:['#2e2a22','#6e6654','#a39880','#d6ccb0']},
 carne:{f:['hueso'],l:['hueso'],b:'vejiga',roca:['#2e1a1c','#84685c','#b8a088','#e0d0b4']},
 colonia:{f:['quitina','contenedor'],l:['barricada','quitina'],b:'vejiga',x:['membrana',1],col:['#7a6a44','#6a5a3a','#5a5640'],qui:['#2a1a22','#6a4a3a','#a87a44','#e0b060']},
 colmena:{f:['quitina'],l:['quitina'],b:'vejiga',x:['membrana',2],qui:['#1c1024','#4a2c58','#7a4c8c','#b07ac8']},
 lab:{f:['banco','consola'],l:['banco'],b:'capsula',x:['cristal',1],col:['#5a6a78','#4a5866','#667684']},
 niebla:{f:['roca'],l:['roca'],b:'capsula',x:['cristal',2],roca:['#26323e','#566a7a','#8498a8','#b8c8d4']},
 cristal:{f:['cristal','pilar'],l:['cristal'],b:'capsula',x:['cristal',2],pil:['#1c2a4a','#3e5c94','#6c90cc','#b8d4ff']},
 archivo:{f:['pilar'],l:['pilar'],b:'capsula',x:['cristal',2],pil:['#1c1838','#443c78','#6e64ac','#a8a0e8']},
 monasterio:{f:['pilar'],l:['pilar'],b:'capsula',x:['cristal',1],pil:['#1e1c2a','#4a465e','#78728e','#aaa2c0']},
 templo:{f:['pilar'],l:['pilar'],b:'orbe',pil:['#1c1626','#4a3e62','#786a96','#b0a0d0']},
 arca:{f:['pilar'],l:['pilar'],b:'orbe',pil:['#1c1812','#5a4a2c','#94763a','#e0b850']},
 jardin:{f:['roca','pilar'],l:['pilar'],b:'orbe',roca:['#12221c','#2e5244','#4c7c62','#8ab890'],musgo:'#5cb87a',pil:['#14221c','#3c5a48','#648a6c','#d0c078']}};
const TEMA_ESC={mercante:'metal',mercante_f:'blindado',propia:'metal',pirata:'chatarra',pirata_j:'chatarra',colonial:'colonia',laboratorio:'lab',
 rojo:'rojo',hielo:'hielo',selva:'selva',hueso:'hueso',colonia:'colonia',galeria:'colmena',colmena:'colmena',niebla:'niebla',cristal:'cristal',archivo:'archivo',antesala:'arca',anillos:'arca',corazon:'arca',
 'ojorojo.corbeta':'armada','ojorojo.mina':'mina','leviatan.ballenera':'madera','leviatan.templo':'templo','leviatan.dentro':'carne','leviatan.lomo':'hueso','leviatan.playa':'hueso','enjambre.colmenaviva':'colmena','enjambre.cultivo':'colonia',
 'velo.venn':'lab','velo.monasterio':'monasterio','arca.insignia':'armada','arca.estacion':'arca','arca.cazadora':'armada','arca.jardin':'jardin'};
const temaTerreno=k=>{const[,a]=k.split('|');return TEMAS_T[TEMA_ESC[a]||'metal']};

/* ---------- dibujo de cada forma ---------- */
/* todas pintan en un lienzo de w × (h+z): la cara de arriba ocupa h y la de delante, z */
const mezclaC=(a,b,t)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const FORMAS={
 contenedor(x,w,h,z,T,rnd){const c=T.col[rnd()*T.col.length|0],cl=mezclaC(c,'#ffffff',.2),os=mezclaC(c,'#000000',.42),mo=mezclaC(c,'#000000',.68),dos=w>46&&rnd()<.6,m=Math.round(w/2);
  x.fillStyle='#07080a';x.fillRect(0,0,w,h+z);x.fillStyle=c;x.fillRect(.7,.7,w-1.4,h-.7);x.fillStyle=cl;x.fillRect(.7,.7,w-1.4,.7);x.fillRect(.7,.7,.7,h-1);
  x.fillStyle=mezclaC(c,'#000000',.24);for(let i=4;i<w-2;i+=4)x.fillRect(i,2.4,1,h-4.4);
  x.fillStyle=os;x.fillRect(.7,h,w-1.4,z-.7);x.fillStyle=mo;for(let i=3;i<w-2;i+=3)x.fillRect(i,h+1.4,1,z-3);x.fillStyle=cl;x.fillRect(.7,h,w-1.4,.5);
  x.fillStyle='#c9a227';x.fillRect(3,h+z*.38,5,1.6);x.fillRect(w-6,2.4,2.4,1.4);if(dos){x.fillStyle='#07080a';x.fillRect(m,.7,1.2,h+z-1.4)}
  for(const[a,b]of[[1.6,1.6],[w-3,1.6],[1.6,h-3],[w-3,h-3]]){x.fillStyle=mo;x.fillRect(a,b,1.4,1.4)}},
 madera(x,w,h,z,T,rnd){const c=T.col[rnd()*T.col.length|0],cl=mezclaC(c,'#f0d0a0',.26),os=mezclaC(c,'#000000',.4),mo=mezclaC(c,'#000000',.66);
  x.fillStyle='#07080a';x.fillRect(0,0,w,h+z);x.fillStyle=c;x.fillRect(.7,.7,w-1.4,h-.7);for(let j=.7;j<h-1;j+=4.6){x.fillStyle=mezclaC(c,'#000000',rnd()*.18);x.fillRect(.7,j,w-1.4,4.2);x.fillStyle=cl;x.fillRect(.7,j,w-1.4,.5);x.fillStyle=mo;x.fillRect(.7+rnd()*(w-6),j+2,3+rnd()*5,.5)}
  x.fillStyle=os;x.fillRect(.7,h,w-1.4,z-.7);x.fillStyle=mo;x.fillRect(.7,h+z*.5,w-1.4,.7);for(let i=8;i<w-3;i+=9)x.fillRect(i,h+.5,.6,z-1.4);x.fillStyle=cl;x.fillRect(.7,h,w-1.4,.5);
  x.fillStyle='#4a4c52';for(const i of w>40?[5,w/2-1.2,w-7.4]:[4,w-6.4]){x.fillRect(i,.7,2.4,h+z-1.4);x.fillStyle='#8a8f98';x.fillRect(i+.6,3,1,1);x.fillRect(i+.6,h-3,1,1);x.fillRect(i+.6,h+z-3.4,1,1);x.fillStyle='#4a4c52'}},
 consola(x,w,h,z,T,rnd,pt){x.fillStyle='#07080a';x.fillRect(0,0,w,h+z);x.fillStyle='#3a4450';x.fillRect(.7,.7,w-1.4,h-.7);x.fillStyle='#66727e';x.fillRect(.7,.7,w-1.4,.6);x.fillStyle='#232a32';x.fillRect(.7,h,w-1.4,z-.7);
  x.fillStyle='#081418';x.fillRect(3,3,w-6,h*.5);const cs=['#6cc8dc','#5cd48a','#ffb547'];for(let j=0;j<h*.5-2;j+=2)for(let i=4.4;i<w-6;i+=3.2)if(rnd()<.55){x.fillStyle=cs[rnd()*3|0];x.fillRect(i,4+j,2,.8)}
  for(let i=4;i<w-5;i+=3.6){x.fillStyle=['#8a94a0','#d0553c','#5a6672'][rnd()*3|0];x.fillRect(i,h*.5+5,1.8,1.6)}x.fillStyle='#11161b';for(let i=3;i<w-3;i+=2.4)x.fillRect(i,h+2.4,1.2,z-5);pt.luz=['#6cc8dc',w*.7]},
 banco(x,w,h,z,T,rnd,pt){x.fillStyle='#07080a';x.fillRect(0,0,w,h+z);x.fillStyle='#8a98a6';x.fillRect(.7,.7,w-1.4,h-.7);x.fillStyle='#c4d0da';x.fillRect(.7,.7,w-1.4,.7);x.fillStyle='#74828f';x.fillRect(2.4,2.4,w-4.8,h-4.4);x.fillStyle='#46525e';x.fillRect(.7,h,w-1.4,z-.7);x.fillStyle='#2c353e';for(let i=2.4;i<w-6;i+=8)x.fillRect(i,h+2,6.4,z-4.4);
  for(let j=5;j<h-3;j+=8)for(let i=5;i<w-5;i+=6+rnd()*5){const k=rnd();if(k<.4){x.fillStyle='#1c2630';x.fillRect(i-1.4,j-1,2.8,4);x.fillStyle=['#7ddcf7','#c79bff','#9fe870'][rnd()*3|0];x.fillRect(i-.9,j-.4,1.8,2.8)}else if(k<.6){x.fillStyle='#e8eef2';x.fillRect(i-2,j-.5,4,2.4);x.fillStyle='#8fa0ae';x.fillRect(i-1.4,j,2.8,.4)}}pt.luz=['#7ddcf7',w*.6]},
 barricada(x,w,h,z,T,rnd){x.fillStyle='#07080a';x.fillRect(0,0,w,h+z);x.fillStyle='#525a64';x.fillRect(.7,.7,w-1.4,h-.7);x.fillStyle='#7c8691';x.fillRect(.7,.7,w-1.4,.7);x.fillStyle='#3e454e';x.fillRect(w>h?3:3.4,3,w-6.6,h-6);x.fillStyle='#30363e';x.fillRect(.7,h,w-1.4,z-.7);
  const n=z-3;for(let i=-n;i<w;i+=7){x.fillStyle='#c9a227';x.beginPath();x.moveTo(Math.max(.7,i),h+1.6);x.lineTo(Math.min(w-.7,Math.max(.7,i+3.5)),h+1.6);x.lineTo(Math.min(w-.7,Math.max(.7,i+3.5+n)),h+1.6+n);x.lineTo(Math.min(w-.7,Math.max(.7,i+n)),h+1.6+n);x.fill()}
  for(const[a,b]of[[2,2],[w-3.4,2],[2,h-3.4],[w-3.4,h-3.4]]){x.fillStyle='#97a1ac';x.fillRect(a,b,1.4,1.4)}},
 roca(x,w,h,z,T,rnd){const[o,a,b,c]=T.roca,W2=w,H2=h+z,n=11,pts=[];for(let i=0;i<n;i++){const an=i/n*6.283,cu=Math.max(Math.abs(Math.cos(an)),Math.abs(Math.sin(an))),r=(.9+rnd()*.1)/Math.pow(cu,.62);pts.push([W2/2+Math.cos(an)*r*(W2/2-1)*.97,H2/2+Math.sin(an)*r*(H2/2-1)*.97])}
  const poli=(P,k)=>{x.fillStyle=k;x.beginPath();P.forEach(([X,Y],i)=>i?x.lineTo(X,Y):x.moveTo(X,Y));x.closePath();x.fill()},cl=(v,m)=>Math.max(.6,Math.min(m-.6,v));
  const P=pts.map(([X,Y])=>[cl(X,W2),cl(Y,H2)]);poli(P.map(([X,Y])=>[X+(X>W2/2?.6:-.6),Y+(Y>H2/2?.6:-.6)]),'#07080a');poli(P,a);
  const Q=P.map(([X,Y])=>[W2/2+(X-W2/2)*.86,(Y-H2/2)*.7+H2/2-z*.42]);poli(Q,b);poli(Q.map(([X,Y])=>[W2*.44+(X-W2/2)*.55,(Y-H2*.42)*.55+H2*.36]),mezclaC(b,c,.45));
  x.strokeStyle=c;x.lineWidth=.7;x.beginPath();Q.forEach(([X,Y],i)=>{if(Y<H2*.45){const[X2,Y2]=Q[(i+1)%n];if(Y2<H2*.5){x.moveTo(X,Y);x.lineTo(X2,Y2)}}});x.stroke();
  x.strokeStyle=o;x.lineWidth=.8;for(let i=0;i<3;i++){let X=W2*(.25+rnd()*.5),Y=H2*(.3+rnd()*.3);x.beginPath();x.moveTo(X,Y);for(let k=0;k<3;k++){X+=(rnd()-.4)*w*.16;Y+=3+rnd()*4;x.lineTo(X,Y)}x.stroke()}
  if(T.musgo)for(let i=0;i<9;i++){x.fillStyle=mezclaC(T.musgo,o,rnd()*.5);x.beginPath();x.ellipse(W2*(.2+rnd()*.6),H2*(.14+rnd()*.3),3+rnd()*4,1.6+rnd()*2,0,0,6.283);x.fill()}
  if(T.brilla)for(let i=0;i<4;i++){x.fillStyle='#ffffffb0';x.fillRect(W2*(.25+rnd()*.5),H2*(.15+rnd()*.3),.8,2.6)}},
 hueso(x,w,h,z,T,rnd){const[o,a,b,c]=T.roca,H2=h+z,lar=w>=h,L=lar?w:H2,n=Math.max(2,Math.round(L/19));
  for(let i=0;i<n;i++){const t=(i+.5)/n,X=lar?t*w:w/2,Y=lar?H2*.58:t*H2,rx=lar?w/n*.52:w*.46,ry=lar?H2*.38:H2/n*.52;x.fillStyle='#07080a';x.beginPath();x.ellipse(X,Y,rx+.8,ry+.8,0,0,6.283);x.fill();
   if(lar){x.beginPath();x.moveTo(X-3,Y-ry*.4);x.lineTo(X-1,.4);x.lineTo(X+2,.4);x.lineTo(X+4,Y-ry*.4);x.fill();x.fillStyle=b;x.beginPath();x.moveTo(X-2,Y-ry*.4);x.lineTo(X-.4,1.4);x.lineTo(X+1.2,1.4);x.lineTo(X+3,Y-ry*.4);x.fill()}
   x.fillStyle=a;x.beginPath();x.ellipse(X,Y,rx,ry,0,0,6.283);x.fill();x.fillStyle=b;x.beginPath();x.ellipse(X-.4,Y-ry*.22,rx*.86,ry*.7,0,0,6.283);x.fill();x.fillStyle=c;x.beginPath();x.ellipse(X-rx*.2,Y-ry*.42,rx*.5,ry*.3,0,0,6.283);x.fill();
   x.fillStyle=o;x.beginPath();x.ellipse(X+rx*.1,Y+ry*.12,rx*.2,ry*.2,0,0,6.283);x.fill()}},
 quitina(x,w,h,z,T,rnd){const[o,a,b,c]=T.qui,H2=h+z,n=Math.max(1,Math.round(w/24)),m=Math.max(1,Math.round(H2/34));
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const X=(i+.5)/n*w,Y=(j+.54)/m*H2,rx=w/n*.5,ry=H2/m*.47;x.fillStyle='#07080a';x.beginPath();x.ellipse(X,Y,rx,ry,0,0,6.283);x.fill();x.fillStyle=a;x.beginPath();x.ellipse(X,Y,rx-.8,ry-.8,0,0,6.283);x.fill();
   for(let k=0;k<4;k++){const q=1-k*.2;x.fillStyle=mezclaC(a,b,k*.33);x.beginPath();x.ellipse(X,Y-k*ry*.17,(rx-1.4)*q,(ry-1.6)*q*.82,0,0,6.283);x.fill();x.strokeStyle=o;x.lineWidth=.5;x.beginPath();x.ellipse(X,Y-k*ry*.17,(rx-1.4)*q,(ry-1.6)*q*.82,0,.3,2.84);x.stroke()}
   x.fillStyle=c;x.beginPath();x.ellipse(X-rx*.2,Y-ry*.62,rx*.24,ry*.12,-.3,0,6.283);x.fill();for(let k=0;k<3;k++){x.fillStyle='#9fe870';x.fillRect(X+(rnd()-.5)*rx,Y+ry*(.1+rnd()*.5),1,1+rnd()*2)}}},
 pilar(x,w,h,z,T,rnd,pt){const[o,a,b,c]=T.pil;x.fillStyle='#07080a';x.fillRect(0,0,w,h+z);x.fillStyle=b;x.fillRect(.7,.7,w-1.4,h-.7);x.fillStyle=mezclaC(b,'#ffffff',.25);x.fillRect(.7,.7,w-1.4,.7);x.fillRect(.7,.7,.7,h-1);x.fillStyle=a;x.fillRect(3,3,w-6,h-5.4);x.strokeStyle=c;x.lineWidth=.7;x.strokeRect(4.4,4.4,w-8.8,h-8.2);
  x.fillStyle=mezclaC(a,'#000000',.3);x.fillRect(.7,h,w-1.4,z-.7);x.fillStyle=o;for(let i=6;i<w-3;i+=8)x.fillRect(i,h+1.6,.8,z-3);x.fillStyle=c;x.fillRect(.7,h,w-1.4,.6);
  const k=Math.max(1,Math.round(Math.max(w,h)/30));for(let i=0;i<k;i++){const X=w>=h?(i+.5)/k*w:w/2,Y=w>=h?h/2:(i+.5)/k*h;x.save();x.translate(X,Y);x.rotate(.785);x.fillStyle=o;x.fillRect(-2.8,-2.8,5.6,5.6);x.fillStyle=c;x.fillRect(-1.7,-1.7,3.4,3.4);x.restore()}pt.luz=[c,Math.max(w,h)*.5]},
 cristal(x,w,h,z,T,rnd,pt){if(h>w*1.4){/* agrupación alta: varios manojos uno delante de otro */const m=Math.round(h/20),q=h/m;for(let i=0;i<m;i++){x.save();x.translate(0,i*q);FORMAS.cristal(x,w,q,z,T,rnd,{});x.restore()}pt.luz=['#8ad8ff',w*1.2];return}
  const H2=h+z,n=Math.max(3,Math.round(w/8));x.fillStyle='#0a1424';x.beginPath();x.ellipse(w/2,H2-h*.42,w/2-.6,h*.42,0,0,6.283);x.fill();const L=[];for(let i=0;i<n;i++)L.push([(i+.5)/n*w+(rnd()-.5)*4,H2-h*.2-rnd()*h*.5,H2*(.55+rnd()*.42),2.6+rnd()*2.6]);L.sort((p,q)=>p[1]-q[1]);
  for(const[X,Y,alto,an]of L){const T0=Math.max(.6,Y-alto),k=(X-w/2)/w*7,tri=(P,col)=>{x.fillStyle=col;x.beginPath();P.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill()};
   tri([[X-an-.8,Y],[X-an-.8+k*.6,T0+alto*.3],[X+k,T0-.6],[X+an+.8+k*.6,T0+alto*.32],[X+an+.8,Y]],'#07101c');tri([[X-an,Y],[X-an+k*.6,T0+alto*.3],[X+k,T0],[X+an+k*.6,T0+alto*.32],[X+an,Y]],'#4a8ac0');tri([[X-an,Y],[X-an+k*.6,T0+alto*.3],[X+k,T0],[X-.4,Y]],'#8accec');tri([[X-an,Y],[X-an+k*.6,T0+alto*.3],[X-an*.3+k*.5,T0+alto*.34],[X-an*.5,Y]],'#dcf6ff')}pt.luz=['#8ad8ff',w*.75]}
};
/* bidones: [ancho, alto, dibujo] (13 × 12 en el suelo y 8 de altura) */
const BIDONES={
 bidon(x){x.fillStyle='#07080a';x.beginPath();x.ellipse(6.5,16,6.5,4,0,0,6.283);x.fill();x.fillRect(0,4.5,13,11.5);x.fillStyle='#a83a24';x.fillRect(.8,4.5,11.4,11.4);x.beginPath();x.ellipse(6.5,15.8,5.7,3.2,0,0,6.283);x.fill();x.fillStyle='#d8583a';x.fillRect(2,5,2.2,12);x.fillStyle='#6a2014';x.fillRect(9.8,5,2.4,12);x.fillStyle='#f2c14e';x.fillRect(.8,9.4,11.4,3.4);x.fillStyle='#1a1210';for(let i=1;i<12;i+=3)x.fillRect(i,9.4,1.5,3.4);
  x.fillStyle='#07080a';x.beginPath();x.ellipse(6.5,4.6,6.5,4,0,0,6.283);x.fill();x.fillStyle='#c84a30';x.beginPath();x.ellipse(6.5,4.4,5.7,3.2,0,0,6.283);x.fill();x.fillStyle='#8a2c1c';x.beginPath();x.ellipse(6.5,4.4,4.2,2.2,0,0,6.283);x.fill();x.fillStyle='#ffd08a';x.fillRect(7.6,3.4,1.8,1.2)},
 vejiga(x){x.fillStyle='#07080a';x.beginPath();x.ellipse(6.5,11,6.5,8.6,0,0,6.283);x.fill();x.fillStyle='#3a6a2a';x.beginPath();x.ellipse(6.5,11,5.7,7.8,0,0,6.283);x.fill();x.fillStyle='#74b83e';x.beginPath();x.ellipse(6,9.6,4.4,5.6,0,0,6.283);x.fill();x.fillStyle='#c8f07a';x.beginPath();x.ellipse(5,7.4,2.2,2.8,0,0,6.283);x.fill();x.strokeStyle='#5a2a5a';x.lineWidth=.8;x.beginPath();x.moveTo(1.4,14);x.quadraticCurveTo(6,11,11.6,14.6);x.moveTo(3,17);x.quadraticCurveTo(7,14.6,10,17.6);x.stroke()},
 capsula(x){x.fillStyle='#07080a';x.fillRect(.6,1,11.8,18);x.fillStyle='#5a6876';x.fillRect(1.4,1.6,10.2,3.4);x.fillRect(1.4,15,10.2,3.4);x.fillStyle='#9fb0be';x.fillRect(1.4,1.6,10.2,.9);x.fillRect(1.4,15,10.2,.7);x.fillStyle='#8a3ad0';x.fillRect(2.2,5.4,8.6,9.2);x.fillStyle='#d8a0ff';x.fillRect(3.2,6,2,8);x.fillStyle='#f4e0ff';x.fillRect(7,8,1.4,1.4);x.fillRect(8.4,11,1,1);x.fillStyle='#f2c14e';x.fillRect(5,16.2,3,1.2)},
 orbe(x){x.fillStyle='#07080a';x.fillRect(1.4,13.4,10.2,6);x.beginPath();x.arc(6.5,7,6.4,0,6.283);x.fill();x.fillStyle='#6a5228';x.fillRect(2.2,14,8.6,4.6);x.fillStyle='#c9a24a';x.fillRect(2.2,14,8.6,1);x.fillStyle='#b87a20';x.beginPath();x.arc(6.5,7,5.6,0,6.283);x.fill();x.fillStyle='#ffd86a';x.beginPath();x.arc(6,6.4,3.9,0,6.283);x.fill();x.fillStyle='#fff6d8';x.beginPath();x.arc(5.2,5.4,1.8,0,6.283);x.fill()}
};
function sprSolido(s,T,rnd){const[c,x]=cv2(s.w,s.h+s.z);if(s.tipo==='bidon')BIDONES[T.b](x);else FORMAS[s.forma](x,s.w,s.h,s.z,T,rnd,s);return c}

/* ---------- montaje ---------- */
/* ¿lleva terreno este combate? No lo llevan el espacio, el prólogo, las pruebas de destreza ni las cerraduras del Arca */
const conTerreno=cfg=>cfg.modo!=='B'&&!cfg.guion&&!cfg.fondoPJ&&!cfg.sinArmas&&!cfg.sinTerreno&&!cfg.cerradura&&!window.__sinTerreno;/* window.__sinTerreno: solo para las pruebas */
function montaTerreno(){C.sol=[];C.memb=[];C.terreno=conTerreno(C.cfg)?1:0;if(!C.terreno)return;
 const cfg=C.cfg,sala=C.salas?cfg.salas[C.sala]:null,T=temaTerreno(C.fondoK),rnd=Math.random,D=pick(DISPOS),fx=rnd()<.5,fy=rnd()<.5;
 /* sitios que no se pueden tapar: el centro, las puertas, las grietas por donde salen, la consola y las torretas del puente */
 const no=[[CW/2,CH/2,cfg.jefe?92:56]];
 if(cfg.modo==='A')no.push(...LOCKS.map(([a,b])=>[a,b,60]));else no.push(...CRACKS.map(([a,b])=>[a,b,34]));
 if(cfg.jefe)no.push([CW/2,80,80]);if(cfg.obj||C.obj)no.push([490,88,46]);if(sala==='puente')no.push([CW/2-130,92,34],[CW/2+130,92,34]);
 const libre=(x,y,w,h,m=0)=>x-w/2>26&&x+w/2<CW-26&&y-h/2>40&&y+h/2<CH-30&&!no.some(([a,b,r])=>Math.hypot(Math.max(0,Math.abs(a-x)-w/2),Math.max(0,Math.abs(b-y)-h/2))<r)&&!C.sol.some(s=>Math.abs(s.x-x)<(s.w+w)/2+26+m&&Math.abs(s.y-y)<(s.h+h)/2+30+m);
 const pon=(tipo,forma,x,y,w,h,z)=>{const s={tipo,forma,x:Math.round(x),y:Math.round(y),w,h,z,hp:1};s.spr=sprSolido(s,T,rnd);C.sol.push(s);return s};
 /* salas con mobiliario fijo */
 if(sala==='maquinas'&&C.fondoK.startsWith('esc'))C.sol.push({tipo:'mudo',x:CW/2,y:CH/2,w:54,h:50,z:0});
 if(sala==='puente')for(const X of[161,241,399,479])if(rnd()<.7)pon('solido','consola',X,252,30,16,8);
 let nb=0,nx=0;for(const[t,X,Y]of D){const x=(fx?CW-X:X)+(rnd()-.5)*14,y=(fy?CH-Y:Y)+(rnd()-.5)*10;
  if(t==='x'){if(!T.x)continue;for(let i=0;i<T.x[1];i++){const a=i?CW-x:x,b=i?CH-y:y;if(T.x[0]==='membrana')C.memb.push({x:a,y:b,rx:44+rnd()*14,ry:26+rnd()*8,s:rnd()*9});else if(libre(a,b,30,16,-8))pon('cristal','cristal',a,b,30,16,16)}continue}
  if(t==='b'){if(nb<(cfg.jefe?1:2)&&rnd()<.8&&libre(x,y,13,12,-14)){pon('bidon','bidon',x,y,13,12,8);nb++}continue}
  const[w,h]=TAM[t],L=t==='h'||t==='v';if(cfg.jefe&&L&&rnd()<.5)continue;if(!libre(x,y,w,h))continue;
  const forma=pick(L?T.l:T.f);pon(forma==='cristal'?'cristal':'solido',forma,x,y,w,h,forma==='cristal'?16:forma==='pilar'?14:t==='p'?9:11);nx++}
 /* polvorín: bidones repartidos por la sala */
 for(let i=0,g=0;i<(cfg.polvorin||0)&&g<80;g++){const x=50+rnd()*(CW-100),y=60+rnd()*(CH-130);if(!libre(x,y,13,12,-12))continue;pon('bidon','bidon',x,y,13,12,8);i++}}
/* dibuja el objetivo y los solidos: el orden por profundidad lo pone dibujaCombate */
function dibujaSolido(g,s){if(!s.spr)return;const X=s.x-s.w/2,Y=s.y-s.h/2-s.z,v=s.mecha>0;
 g.fillStyle='#00000055';g.fillRect(X-1,s.y+s.h/2-1,s.w+4,3.5);g.fillRect(X+s.w,s.y-s.h/2+2,3,s.h);
 const tem=v?(Math.random()-.5)*1.6:0;g.drawImage(s.spr,X+tem,Y);
 if(v&&(C.t*22|0)%2){g.globalAlpha=.6;g.fillStyle='#fff0c0';g.fillRect(X+1,Y+2,s.w-2,s.h+s.z-3);g.globalAlpha=1}
 if(s.luz){g.globalCompositeOperation='lighter';g.globalAlpha=.07+.03*Math.sin(C.t*2+s.x);g.fillStyle=s.luz[0];g.beginPath();g.ellipse(s.x,s.y-s.z/2,s.luz[1],s.luz[1]*.6,0,0,6.283);g.fill();g.globalCompositeOperation='source-over';g.globalAlpha=1}
 if(s.tipo==='cristal'){const q=(C.t*.5+s.x*.01)%2;if(q<1){g.globalAlpha=.75;g.fillStyle='#fff';g.fillRect(X+q*s.w,Y+4+Math.abs(q-.5)*8,1.4,3);g.globalAlpha=1}}}
function dibujaMembranas(g){for(const m of C.memb||[]){const la=1+Math.sin(C.t*1.6+m.s)*.03;g.globalAlpha=.5;g.fillStyle='#2a1430';g.beginPath();g.ellipse(m.x,m.y,m.rx*la,m.ry*la,0,0,6.283);g.fill();g.globalAlpha=.42;g.fillStyle='#7a3a6a';g.beginPath();g.ellipse(m.x,m.y-1,m.rx*.9*la,m.ry*.86*la,0,0,6.283);g.fill();
  g.globalAlpha=.6;g.strokeStyle='#c87aa8';g.lineWidth=.7;for(let i=0;i<7;i++){const a=i*.9+m.s,b=a+1.7;g.beginPath();g.moveTo(m.x+Math.cos(a)*m.rx*.86,m.y+Math.sin(a)*m.ry*.82);g.quadraticCurveTo(m.x+Math.cos(a+.8)*6,m.y+Math.sin(a+.8)*4,m.x+Math.cos(b)*m.rx*.86,m.y+Math.sin(b)*m.ry*.82);g.stroke()}g.globalAlpha=1}}
const enMembrana=p=>(C.memb||[]).some(m=>Math.hypot((p.x-m.x)/m.rx,(p.y+PIE-m.y)/m.ry)<1);

/* ---------- choques ---------- */
/* saca a quien camina fuera de los sólidos por el lado más corto. Devuelve [sólido, eje] si ha chocado */
function chocaSol(o,r=6){let q=null;for(const s of C.sol){const dx=o.x-s.x,dy=o.y+PIE-s.y,ox=s.w/2+r-Math.abs(dx),oy=s.h/2+r*.7-Math.abs(dy);if(ox<=0||oy<=0)continue;
  if(ox<oy){o.x+=ox*(dx<0?-1:1);q=[s,'x']}else{o.y+=oy*(dy<0?-1:1);q=[s,'y']}}return q}
/* rodea el sólido por la esquina que deja más cerca del destino */
function rodea(o,tx,ty,q,v,dt){const[s,eje]=q;o.rodT=(o.rodT||0)-dt;
 const lado=(a,c,m,t)=>Math.abs(a-(c-m))+Math.abs(t-(c-m))<Math.abs(a-(c+m))+Math.abs(t-(c+m))?-1:1;
 if(!(o.rodT>0)||o.rodE!==eje||o.rodS!==s){o.rod=eje==='x'?lado(o.y+PIE,s.y,s.h/2+8,ty+PIE):lado(o.x,s.x,s.w/2+8,tx);o.rodE=eje;o.rodS=s;o.rodT=.5}
 if(eje==='x')o.y+=o.rod*v*dt;else o.x+=o.rod*v*dt}
function chocaEnemigo(e,tg,dt){const E=e.E;if(E.vuela||E.nave||E.fija||e.bajo||e.entra||E.ia==='torreta')return;
 if(E.jefe){for(const s of C.sol)if(s.tipo!=='mudo'&&Math.abs(e.x-s.x)<s.w/2+E.r*.6&&Math.abs(e.y+PIE-s.y)<s.h/2+E.r*.5)rompeSol(s);return}
 const q=chocaSol(e,Math.min(9,E.r*.6));if(q)rodea(e,tg.x,tg.y,q,Math.max(20,Math.hypot(e.vx,e.vy)),dt)}
function rompeSol(s){if(s.fin)return;if(s.tipo==='bidon'){prendeBidon(s,.05);return}s.fin=1;sfx('explosion',s.x);if(OPC.sacudida)C.shake=Math.max(C.shake,.14);
 for(let i=0;i<22;i++)C.fx.push({x:s.x+(Math.random()-.5)*s.w,y:s.y-s.z/2+(Math.random()-.5)*s.h,vx:(Math.random()-.5)*150,vy:-30-Math.random()*90,life:.35+Math.random()*.35,col:s.tipo==='cristal'?(i%2?'#a8e0f4':'#4a8ac0'):(i%2?'#6a6058':'#3a342e')})}
/* bidones: una mecha corta y revientan; se encadenan unos a otros */
function prendeBidon(s,t=.3){if(s.mecha>0||s.fin)return;s.mecha=t;sfx('carga',s.x)}
function revientaBidon(s){s.fin=1;const sc=escala(),R=50;explosion(s.x,s.y,R,15*sc.v,null,1);if(OPC.sacudida)C.shake=Math.max(C.shake,.22);C.bidones=(C.bidones||0)+1;
 for(let i=0;i<26;i++){const a=i/26*6.283;C.fx.push({x:s.x+Math.cos(a)*8,y:s.y+Math.sin(a)*6,vx:Math.cos(a)*150,vy:Math.sin(a)*105,life:.32,ramp:1})}
 const p=C.pl;if(Math.hypot(p.x-s.x,p.y+PIE-s.y)<R*.85)herirJugador(5*sc.d,s.x,s.y);for(const a of C.al)if(!a.ko&&!a.guion&&Math.hypot(a.x-s.x,a.y+PIE-s.y)<R*.85)herirAliado(a,4*sc.d);
 for(const o of C.sol)if(o!==s&&!o.fin&&Math.hypot(o.x-s.x,o.y-s.y)<R+16&&o.tipo==='bidon')prendeBidon(o,.14)}
/* una bala contra los sólidos. mia: la disparaste tú. Devuelve true si se queda ahí */
function balaSol(b,mia){const Y=b.y+PIE+1;for(const s of C.sol){if(s.fin||Math.abs(b.x-s.x)>s.w/2+1||Math.abs(Y-s.y)>s.h/2+1)continue;
  if(s.tipo==='bidon'){prendeBidon(s);return true}
  if(s.tipo==='cristal'&&(b.eco||0)<3){const px=s.w/2-Math.abs(b.x-s.x),py=s.h/2-Math.abs(Y-s.y);if(px<py){b.vx=Math.abs(b.vx)*Math.sign(b.x-s.x||1);b.x+=Math.sign(b.x-s.x||1)*(px+2)}else{b.vy=Math.abs(b.vy)*Math.sign(Y-s.y||1);b.y+=Math.sign(Y-s.y||1)*(py+2)}
   b.eco=(b.eco||0)+1;C.fx.push({x:b.x,y:b.y,vx:0,vy:0,life:.12,col:'#dcf6ff',big:1});
   if(!mia){/* la bala enemiga devuelta pasa a ser tuya */C.bl.push({x:b.x,y:b.y,vx:b.vx*1.3,vy:b.vy*1.3,col:'#8ad8ff',life:1.4,dmg:Math.max(4,b.dmg*2.2),area:0,perf:1,hit:[],eco:1});C.devueltas=(C.devueltas||0)+1;sfx('escudo',b.x);return true}
   b.hit=[];return false}
  if(!b.llama)C.fx.push({x:b.x,y:b.y,vx:-b.vx*.12,vy:-b.vy*.12,life:.13,col:mia?'#ffe0a0':'#ff8a6a',big:1});return true}
 return false}
/* ¿hay línea de tiro limpia entre dos puntos? */
function veo(x0,y0,x1,y1){for(const s of C.sol){if(s.tipo==='bidon'||s.fin)continue;let t0=0,t1=1,ok=1;for(const[a,b,lo,hi]of[[x0,x1,s.x-s.w/2,s.x+s.w/2],[y0+8,y1+8,s.y-s.h/2,s.y+s.h/2]]){const d=b-a;if(Math.abs(d)<1e-6){if(a<lo||a>hi){ok=0;break}continue}let u=(lo-a)/d,v=(hi-a)/d;if(u>v)[u,v]=[v,u];t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>t1){ok=0;break}}if(ok)return false}return true}
/* el blanco más cercano con línea de tiro; si no hay ninguno, el más cercano a secas */
const cercaVisto=(x,y,max)=>C.sol&&C.sol.length?near(x,y,C.en,max,e=>veo(x,y,e.x,e.y))||near(x,y,C.en,max):near(x,y,C.en,max);
/* deja el botín donde se pueda coger */
function sacaDe(o){for(const s of C.sol||[])if(Math.abs(o.x-s.x)<s.w/2+4&&Math.abs(o.y-s.y)<s.h/2+4){const ox=s.w/2+6-Math.abs(o.x-s.x),oy=s.h/2+6-Math.abs(o.y-s.y);if(ox<oy)o.x+=ox*(o.x<s.x?-1:1);else o.y+=oy*(o.y<s.y?-1:1)}return o}
function actualizaTerreno(dt){if(!C.terreno)return;const p=C.pl;let roto=0;
 for(const s of C.sol){if(s.mecha>0){s.mecha-=dt;if(Math.random()<.7)C.fx.push({x:s.x+(Math.random()-.5)*6,y:s.y-s.z-4,vx:(Math.random()-.5)*30,vy:-40,life:.25,ramp:1});if(s.mecha<=0)revientaBidon(s)}if(s.fin)roto=1}
 if(roto)C.sol=C.sol.filter(s=>!s.fin);
 /* avisos la primera vez que se ve cada cosa */
 if(C.t>2&&C.inter<=0){for(const s of C.sol)if(Math.hypot(s.x-p.x,s.y-p.y)<120){if(s.tipo==='bidon'){grito('bidon','¡Bidones! Un disparo y revientan. ¡Que les pille a ellos!');break}if(s.tipo==='cristal'){grito('cristalT','¡Esos cristales devuelven las balas! ¡Ponte detrás!');break}}
  if(enMembrana(p))grito('membrana','¡La membrana se pega a las botas! ¡Sal, que te frena!')}}
