/* La Sombra del Leviatán: la carta del sector con niebla (maqueta elegida en maquetas/mapa-kessa.html).
   - Dibujos de los destinos del Cinturón de Kessa y de los lugares de su jefe (el buque de Ojo Rojo) y su lugarteniente (La Forja).
     Se pintan con trazos de canvas y luego se «pixelan»: cada píxel opaco o transparente, contorno oscuro y luz/sombra en el borde.
   - Lo mismo para Leviatán, Enjambre, Velo y Arca (maquetas/carta-campanas.html; dibujos en js/carta-campanas.js).
   - Fondos lejanos (galaxia, gigante gaseoso, agujero negro, cúmulo y los de cada campaña), uno al azar en cada sector.
   - Niebla: lo que no conoces se ve borroso y sin color bajo una nebulosa. */
const CARTA=(()=>{
const C=(g,x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const E=(g,x,y,rx,ry,col,rot=0)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,rot,0,7);g.fill()};
const R=(g,x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
const PL=(g,pts,col)=>{g.fillStyle=col;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const L=(g,x1,y1,x2,y2,col,w=1.4)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
const A=(g,x,y,r,a0,a1,col,w=1.4)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a0,a1);g.stroke()};

/* deja cada píxel opaco o transparente, añade contorno oscuro y aclara/oscurece el borde (luz arriba a la izquierda) */
function pixela(c){const W=c.width*(c._r||1),H=c.height*(c._r||1),g=c.getContext('2d'),d=g.getImageData(0,0,W,H),a=d.data;
 for(let i=3;i<a.length;i+=4)a[i]=a[i]>96?255:0;
 const m=new Uint8Array(W*H);for(let i=0;i<W*H;i++)m[i]=a[i*4+3]?1:0;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(m[i])continue;if((x>0&&m[i-1])||(x<W-1&&m[i+1])||(y>0&&m[i-W])||(y<H-1&&m[i+W])){a[i*4]=10;a[i*4+1]=7;a[i*4+2]=16;a[i*4+3]=255}}
 const o=m,borde=(x,y)=>x<0||y<0||x>=W||y>=H||!o[y*W+x];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!o[i])continue;let k=1;if(borde(x,y-1)||borde(x-1,y))k=1.28;else if(borde(x,y+1)||borde(x+1,y))k=.7;
  if(k!==1)for(let j=0;j<3;j++)a[i*4+j]=Math.min(255,a[i*4+j]*k+(k>1?14:0))}
 g.putImageData(d,0,0);return c}
/* lienzo del juego (cv2: tamaño lógico w×h, R píxeles reales por lado) con un dibujo hecho en un espacio de «diseño» de lado d */
function hacer(w,h,d,f){const[c,g]=cv2(w,h);g.save();g.scale(w/d,w/d);f(g);g.restore();return pixela(c)}
function roca2(g,x,y,r,cols=['#5a5048','#776a5e','#3e3630','#8a7c6e'],sem=1){const pts=[];for(let i=0;i<14;i++){const a=i/14*6.283,k=.8+.2*Math.abs(Math.sin(i*1.7+sem))-.06*Math.abs(Math.cos(i*3.1+sem));pts.push([x+Math.cos(a)*r*k,y+Math.sin(a)*r*k*.86])}
 PL(g,pts,cols[0]);g.save();g.clip();E(g,x-r*.25,y-r*.3,r*.8,r*.5,cols[1]);E(g,x+r*.4,y+r*.45,r*.7,r*.4,cols[2]);
 [[.3,-.05,.17],[-.35,.3,.12],[.05,.45,.1],[-.1,-.45,.09]].forEach(([dx,dy,rr],i)=>{const cx=x+dx*r,cy=y+dy*r;C(g,cx,cy,r*rr,cols[2]);A(g,cx,cy,r*rr,3.6,5.6,cols[3],1)});g.restore()}
const PIX2={
 estacion:g=>{R(g,1,21,11,8,'#2a4a7a');R(g,36,21,11,8,'#2a4a7a');[4,7,10].forEach(x=>{R(g,x,21,1,8,'#1a2a4a');R(g,x+35,21,1,8,'#1a2a4a')});R(g,1,24.5,11,1,'#1a2a4a');R(g,36,24.5,11,1,'#1a2a4a');R(g,2,22,3,2,'#5a8ac8');R(g,37,22,3,2,'#5a8ac8');
  R(g,12,24,6,2,'#7a8494');R(g,30,24,6,2,'#7a8494');E(g,24,28,17,6.5,'#4a5262');E(g,24,27,17,5,'#8a94a4');E(g,24,26.6,12,2.8,'#2a3040');
  C(g,24,22,9,'#9aa3b4');C(g,22,20,6,'#c8cfd8');C(g,21,18,2.4,'#eef2f6');R(g,15,22,18,3,'#3a4252');[17,20,23,26,29].forEach(x=>R(g,x,22.5,2,2,'#5ce1ff'));
  L(g,24,3,24,13,'#9aa3b4',1.4);L(g,21,8,27,8,'#9aa3b4',1);C(g,24,3,2.2,'#5ce1ff');C(g,24,3,1,'#e0fbff');[[9,28],[39,28],[24,33]].forEach(([x,y])=>R(g,x,y,2,1.6,'#ffd34d'))},
 mercante:g=>{R(g,3,20,8,16,'#6a5a46');R(g,4,22,5,3,'#ffe9a0');R(g,4,27,2,2,'#ffe9a0');R(g,6,14,4,6,'#5a4a3a');R(g,7,11,1.5,3,'#9a9488');C(g,7.7,10,1.4,'#ff6a4a');
  R(g,10,26,26,4,'#5a5040');
  [[11,'#c8842a'],[19,'#3a7a9a'],[27,'#d8b040']].forEach(([x,c])=>{R(g,x,18,7.5,8,c);R(g,x+1,19,5.5,1,'rgba(255,255,255,.25)');[2,4,6].forEach(d=>R(g,x+d,20,.8,5,'rgba(0,0,0,.25)'))});
  [[11,'#a85a2a'],[19,'#d8b040'],[27,'#5a8a4a']].forEach(([x,c])=>{R(g,x,30,7.5,7,c);[2,4,6].forEach(d=>R(g,x+d,31,.8,5,'rgba(0,0,0,.25)'))});
  PL(g,[[35,19],[42,22],[46,27],[42,33],[35,37]],'#8a7a5a');PL(g,[[35,19],[42,22],[44,25],[35,25]],'#a89670');R(g,39,24,4,2,'#5ce1ff');
  R(g,0,22,3,4,'#ff9a3c');R(g,0,30,3,4,'#ff9a3c');R(g,0,23,1.5,2,'#ffe9a0');R(g,0,31,1.5,2,'#ffe9a0')},
 pecio:g=>{PL(g,[[3,12],[19,16],[22,21],[19,24],[21,28],[16,31],[5,27],[2,20]],'#6a6e78');PL(g,[[3,12],[19,16],[20,19],[4,17]],'#8a8e98');C(g,6,18,2.4,'#3a4a5a');C(g,5.5,17.5,1,'#7aa0b8');
  [9,13].forEach(x=>R(g,x,20,2,2,'#2a2e38'));L(g,8,24,17,26,'#4a4e58',1);
  [[19,17,22,15],[21,21,25,20],[19,24,23,25],[21,28,24,30]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#9a9ea8',1));
  PL(g,[[27,25],[38,20],[45,23],[46,33],[39,38],[28,36],[30,31]],'#585c66');PL(g,[[38,20],[45,23],[45,26],[37,24]],'#7a7e88');R(g,45,25,3,8,'#3a3e48');R(g,46,26,2,2,'#1a1e28');R(g,46,30,2,2,'#1a1e28');
  [[33,29],[38,30]].forEach(([x,y])=>R(g,x,y,2,2,'#2a2e38'));[[29,26,32,36],[31,25,34,37]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#8a8e98',1));
  C(g,25,25,3.2,'#ff7a2a');C(g,25,25,1.8,'#ffd34d');C(g,25,25,.8,'#ffffff');[[23,21],[28,22],[22,29],[27,30]].forEach(([x,y])=>R(g,x,y,1,1,'#ffb547'));
  L(g,10,38,18,42,'#7a7e88',1.4);R(g,30,6,3,2,'#7a7e88');R(g,40,42,2,2,'#6a6e78');R(g,14,6,2,1,'#6a6e78')},
 planeta:g=>{C(g,24,25,17,'#5a2e22');g.save();g.beginPath();g.arc(24,25,17,0,7);g.clip();C(g,20,21,16,'#8a4a3a');C(g,18,19,13,'#a8664a');E(g,24,15,18,2.4,'#b8765a');E(g,22,27,18,2,'#94523e');E(g,26,33,18,1.8,'#7a3e2e');
  C(g,13,15,4,'#c27a5a');[[28,22,3.2],[16,29,2.4],[30,32,1.8],[22,12,1.6]].forEach(([x,y,r])=>{C(g,x,y,r,'#6a3426');A(g,x,y,r,3.4,5.8,'#c88a6a',1)});
  L(g,8,24,14,27,'#5a2a1e',1);L(g,14,27,19,26,'#5a2a1e',1);C(g,34,34,14,'rgba(30,8,8,.45)');g.restore();
  C(g,42,8,4,'#7a746a');C(g,41,7,2,'#9a948a');[[3,40],[44,40],[6,6]].forEach(([x,y],i)=>roca2(g,x,y,2.6,undefined,i))},
 base:g=>{roca2(g,24,32,20,undefined,2);R(g,11,15,26,14,'#3a3038');R(g,11,15,26,2,'#5a4e58');R(g,15,7,6,8,'#4a3e48');R(g,15,7,6,1.5,'#6a5e68');R(g,29,10,5,19,'#4a3e48');R(g,29,10,5,1.5,'#6a5e68');
  [[13,19],[17,19],[21,19],[25,19],[13,23],[21,23],[17,10],[30,14],[30,19],[30,24]].forEach(([x,y],i)=>R(g,x,y,2,2,i%3?'#ff4d6d':'#ffb547'));
  E(g,22,31,6,3,'#1a1014');E(g,22,31.5,4.5,2,'#ff6a4a');R(g,4,19,7,4,'#5a5060');L(g,7,19,2,12,'#8a8090',1.6);R(g,37,20,5,3,'#5a5060');L(g,40,20,45,15,'#8a8090',1.4);
  L(g,33,1,33,10,'#9a9aa0',1);PL(g,[[33,1],[42,3],[33,6]],'#1a1014');R(g,36,2.5,2,2,'#e8e0d0')},
 evento:g=>{[[16,'#3a2a5a'],[12,'#6a48a0'],[8,'#9a6ad8']].forEach(([r,c])=>{A(g,24,24,r,-2.4,-.75,c,1.6);A(g,24,24,r,.75,2.4,c,1.6)});
  R(g,22,16,4,2,'#6a6a7a');L(g,24,6,24,16,'#9a9aa8',1.2);C(g,24,6,2.4,'#d8b8ff');C(g,24,6,1,'#ffffff');C(g,24,25,6.5,'#3a2a5a');C(g,24,24,5.5,'#5a4a8a');C(g,23,23,3,'#9a7ae0');C(g,22,22,1.2,'#e0d0ff');
  R(g,17,30,3,5,'#4a3a6a');R(g,28,30,3,5,'#4a3a6a');R(g,18,34,2,1,'#ff9a3c');R(g,29,34,2,1,'#ff9a3c')},
 tormenta:g=>{C(g,14,20,9,'#3e3e2a');C(g,26,15,11,'#4a4a32');C(g,36,22,8,'#3e3e2a');E(g,24,27,20,7,'#34341f');C(g,22,12,6,'#6a6a48');C(g,13,17,4,'#5a5a3e');C(g,34,17,5,'#5a5a3e');E(g,24,31,15,3,'#2a2a18');
  PL(g,[[24,22],[18,34],[23,33],[19,45],[31,29],[25,30],[29,22]],'#ffe25a');PL(g,[[24,24],[20,32],[24,31],[22,38],[28,30]],'#ffffff');PL(g,[[38,26],[35,33],[38,32],[36,38],[41,30],[39,30],[40,26]],'#c8b040');
  [[10,30],[40,14],[8,12]].forEach(([x,y])=>R(g,x,y,1,1,'#ffe25a'))},
 negro:g=>{roca2(g,24,27,19,['#3a3440','#4e4658','#2a2430','#6a6078'],5);R(g,13,21,22,11,'#1a1420');R(g,13,21,22,1.5,'#3a3048');[[15,24],[19,24],[27,24],[31,24]].forEach(([x,y])=>R(g,x,y,3,5,'#2a2034'));[[16,25],[28,25]].forEach(([x,y])=>R(g,x,y,1,1,'#ffb547'));
  R(g,20,23,8,4,'#5a2a7a');R(g,21,24,6,2,'#e0a8ff');L(g,24,6,24,21,'#6a6070',1.2);C(g,24,6,3,'#7a3aa8');C(g,24,6,1.6,'#e0a8ff');R(g,40,18,6,3,'#5a5468');R(g,43,15,1,3,'#8a8494')},
 astillero:g=>{R(g,6,8,3,34,'#6a7484');R(g,39,8,3,34,'#6a7484');R(g,6,8,36,3,'#7a8494');[16,24,32].forEach(y=>R(g,6,y,36,1.5,'#3a4454'));L(g,9,11,39,40,'#3a4454',1);L(g,39,11,9,40,'#3a4454',1);
  PL(g,[[13,22],[30,22],[36,27],[30,32],[13,32]],'#8a94a4');PL(g,[[13,22],[30,22],[33,25],[13,25]],'#aab3c0');[[16,24],[19,24],[22,24]].forEach(([x,y])=>R(g,x,y,2,2,'#3a4252'));R(g,24,25,6,7,'#4a5262');[26,28].forEach(x=>R(g,x,25,.8,7,'#7a8494'));
  R(g,22,11,2,8,'#c8cdd8');R(g,16,11,14,1.5,'#c8cdd8');L(g,17,12,17,18,'#9aa3b4',.8);R(g,16,18,3,2,'#ffd34d');C(g,30,28,2,'#5ce1ff');C(g,30,28,1,'#ffffff');[[32,26],[31,31],[33,29]].forEach(([x,y])=>R(g,x,y,1,1,'#5ce1ff'))},
 refugio:g=>{roca2(g,24,27,20,['#5a4a3a','#7a6248','#3e3026','#9a8060'],3);E(g,24,31,8,9,'#2a1810');E(g,24,32,6.5,7.5,'#ff8a2c');E(g,24,33,4.5,5.5,'#ffc34d');R(g,22,32,4,7,'#3a2414');R(g,23,33,2,6,'#ff9a3c');
  [[12,18],[34,17],[15,30]].forEach(([x,y])=>{R(g,x,y,3,3,'#2a1810');R(g,x+.5,y+.5,2,2,'#ffb547')});R(g,30,9,10,6,'#6a4a2a');R(g,31,10,8,4,'#c8a050');R(g,33,10.5,3,3,'#ffffff');R(g,36,11,1.5,2,'#ffffff');L(g,35,15,35,18,'#6a5a4a',1)},
 patrulla:g=>{const n=(x,y,k=1)=>{PL(g,[[x,y-9*k],[x+7*k,y+6*k],[x+3*k,y+4*k],[x,y+5*k],[x-3*k,y+4*k],[x-7*k,y+6*k]],'#b8c4d8');PL(g,[[x,y-9*k],[x+7*k,y+6*k],[x+3*k,y+4*k],[x,y-2*k]],'#8a98b0');
  E(g,x,y-2*k,1.6*k,3*k,'#3a6aa0');R(g,x-.6,y-3.5*k,1.2,1.4,'#9ff0ff');R(g,x-5*k,y+4*k,2*k,1.2,'#e84040');R(g,x+3*k,y+4*k,2*k,1.2,'#e84040');R(g,x-2*k,y+5*k,4*k,2*k,'#7cc4ff');R(g,x-1*k,y+6*k,2*k,2.5*k,'#e0f6ff')};
  n(14,20,1);n(34,28,1);n(24,10,.7)},
 arena:g=>{for(let i=0;i<10;i++){const a=i/10*6.283;roca2(g,24+Math.cos(a)*17,25+Math.sin(a)*13,4.2,undefined,i)}g.globalAlpha=.5;E(g,24,25,13,9,'#4a3a1a');g.globalAlpha=1;
  L(g,15,16,33,34,'#e8e0c8',2);L(g,33,16,15,34,'#e8e0c8',2);L(g,15,16,33,34,'#ffffff',.6);R(g,12,30,7,2.4,'#a87a2a');R(g,29,30,7,2.4,'#a87a2a');C(g,15,34,1.6,'#d8b040');C(g,33,34,1.6,'#d8b040');
  [[6,8],[42,8]].forEach(([x,y])=>{R(g,x-1,y,2,4,'#6a645a');g.globalAlpha=.35;PL(g,[[x,y],[24,25],[x<24?x+10:x-10,y]],'#ffe9a0');g.globalAlpha=1})},
 faro:g=>{roca2(g,24,41,12,undefined,4);PL(g,[[19,40],[29,40],[27,13],[21,13]],'#c8c0b0');[[16,'#a83a2a'],[26,'#a83a2a'],[34,'#a83a2a']].forEach(([y,c])=>PL(g,[[21.5-(y-13)*.07,y],[26.5+(y-13)*.07,y],[26.7+(y-13)*.07,y+4],[21.3-(y-13)*.07,y+4]],c));
  R(g,23,22,2,3,'#2a2428');L(g,26,30,28,35,'#4a4448',.8);R(g,18,11,12,3,'#4a5464');R(g,20,5,8,6,'#2a3444');R(g,21,6,6,4,'#6cc8dc');C(g,24,8,1.6,'#e0fbff');PL(g,[[19,5],[24,1],[29,5]],'#4a5464');
  g.globalAlpha=.45;PL(g,[[28,6],[48,0],[48,14]],'#6cc8dc');g.globalAlpha=1},
 contrab:g=>{roca2(g,24,27,19,['#4a4250','#5e5468','#342e3a','#7a7088'],7);R(g,6,12,3,11,'#8a8490');R(g,4,12,7,2,'#a8a2b0');R(g,39,10,3,13,'#8a8490');R(g,37,10,7,2,'#a8a2b0');
  [[14,24,'#a8743a'],[20,25,'#8a5a2a'],[17,19,'#b8844a'],[28,26,'#a8743a']].forEach(([x,y,c])=>{R(g,x,y,6,6,c);L(g,x,y,x+6,y+6,'rgba(0,0,0,.35)',.8);L(g,x+6,y,x,y+6,'rgba(0,0,0,.35)',.8)});
  R(g,25,15,4,4,'#2a1a3a');R(g,26,16,2,2,'#c27aff');L(g,27,10,27,15,'#6a6070',1);C(g,27,10,1.6,'#c27aff');E(g,33,36,4,2,'#1a1420')},
 nebciega:g=>{[[14,26,10,'#1e4a32'],[28,18,11,'#24583c'],[34,30,9,'#1e4a32'],[22,33,9,'#24583c'],[24,24,9,'#2e6a48'],[18,18,6,'#3a8458'],[30,27,6,'#3a8458'],[25,22,4,'#5cd48a']].forEach(([x,y,r,c])=>C(g,x,y,r,c));
  A(g,24,24,13,3.6,5.2,'#5cd48a',1);A(g,24,24,9,.4,2,'#5cd48a',1);[[19,24],[29,22]].forEach(([x,y])=>{R(g,x,y,2,1.4,'#d8ffe0');R(g,x+.5,y+.2,1,1,'#ffffff')});[[8,12],[40,38],[42,12]].forEach(([x,y])=>C(g,x,y,1.4,'#2e6a48'))}};
const LUGAR2={
 buque:g=>{/* estela de los motores */g.globalAlpha=.5;PL(g,[[2,44],[12,40],[12,58],[2,54]],'#ff9a3c');g.globalAlpha=1;R(g,8,41,6,6,'#ffb547');R(g,8,51,6,6,'#ffb547');R(g,6,43,3,2,'#fff0c0');R(g,6,53,3,2,'#fff0c0');
  PL(g,[[12,36],[24,28],[70,28],[86,40],[90,49],[86,58],[70,68],[24,68],[12,62]],'#4a141a');PL(g,[[16,38],[26,32],[68,32],[82,42],[85,49],[82,56],[68,64],[26,64],[16,60]],'#7a2a30');PL(g,[[16,38],[26,32],[68,32],[82,42],[84,46],[16,46]],'#9a3a3e');
  [28,40,52,64].forEach(x=>L(g,x,33,x,63,'#5a1a20',1));L(g,18,52,82,52,'#5a1a20',1);
  [24,32,40,48,56,64].forEach(x=>{R(g,x,55,3,3,'#2a0a0e');R(g,x+.5,55.5,2,2,'#ffb547')});
  R(g,30,18,22,12,'#3a1014');R(g,30,18,22,2,'#5a2026');[33,38,43,48].forEach(x=>R(g,x,22,3,3,'#ffd34d'));R(g,38,8,8,10,'#4a1a20');R(g,39,11,6,2,'#ff6a4a');L(g,42,0,42,8,'#9a9488',1.4);PL(g,[[42,1],[54,4],[42,8]],'#14080a');R(g,46,3,3,2,'#e8e0d0');
  [[24,26],[58,26]].forEach(([x,y])=>{R(g,x,y,8,4,'#3a3038');L(g,x+4,y,x+12,y-5,'#8a8090',2)});[[30,70],[58,70]].forEach(([x,y])=>{R(g,x,y-2,8,4,'#3a3038');L(g,x+4,y+2,x+12,y+7,'#8a8090',2)});
  /* el ojo de la proa */C(g,86,49,9,'#2a0608');C(g,86,49,7,'#8a1018');C(g,86,49,5,'#ff3030');C(g,87,48,2.6,'#ff9a8a');C(g,88,47,1.2,'#ffffff');A(g,86,49,9,-1.2,1.2,'#5a2026',2)},
 forja:g=>{C(g,48,54,34,'#2a120c');g.save();g.beginPath();g.arc(48,54,34,0,7);g.clip();C(g,42,48,31,'#4a2216');C(g,38,44,24,'#5e2c1c');E(g,46,40,34,4,'#6a3424');E(g,50,64,34,3,'#3a1a10');
  [[20,58,36,46],[36,46,44,52],[44,52,62,40],[30,70,48,62],[48,62,58,72],[62,40,74,48],[56,28,64,36]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#ff5a1a',3);L(g,a,b,c,d,'#ffd34d',1)});
  E(g,58,64,9,5,'#ff6a2a');E(g,58,64,6,3,'#ffd34d');C(g,70,70,30,'rgba(20,4,2,.4)');[[28,40,3],[66,52,2.4]].forEach(([x,y,r])=>{C(g,x,y,r,'#3a1a10');A(g,x,y,r,3.4,5.8,'#7a4a34',1)});g.restore();
  /* la forja clavada arriba */R(g,38,14,22,10,'#3e3436');R(g,38,14,22,2,'#5e5456');R(g,42,6,6,8,'#2e2628');R(g,52,9,5,5,'#2e2628');[[40,18],[45,18],[50,18],[55,18]].forEach(([x,y])=>R(g,x,y,3,3,'#ff7a2a'));R(g,44,20,10,4,'#ff5a1a');R(g,45,21,8,2,'#ffd34d');
  [[45,2,3.4],[50,-1,2.6],[40,0,2]].forEach(([x,y,r])=>C(g,x,y+1,r,'#5a5052'));L(g,60,16,72,10,'#7a7072',1.6);L(g,72,10,72,18,'#7a7072',1);R(g,70,18,4,3,'#a89a8a')}};

/* lo que se ve a lo lejos, detrás de todo (tenue, para no competir con los destinos) */
function lejano(g,k){let s=17;const r=()=>{s=(s*9301+49297)%233280;return s/233280},gau=()=>(r()+r()+r()-1.5)/1.5;
 if(k==='galaxia'){const cx=392,cy=62;g.save();g.translate(cx,cy);g.rotate(-.35);g.scale(1,.42);
  const h=g.createRadialGradient(0,0,0,0,0,90);h.addColorStop(0,'rgba(255,230,180,.55)');h.addColorStop(.25,'rgba(200,170,220,.18)');h.addColorStop(1,'rgba(80,110,200,0)');g.fillStyle=h;g.beginPath();g.arc(0,0,90,0,7);g.fill();
  for(let b=0;b<2;b++)for(let i=0;i<1400;i++){const t=r()*4.2,rad=6+t*19,a=t*1.15+b*Math.PI+gau()*.35,x=Math.cos(a)*rad+gau()*4,y=Math.sin(a)*rad+gau()*4,cerca=Math.max(0,1-rad/86);
   g.fillStyle=r()<.06?`rgba(255,150,190,${.5*cerca+.15})`:`rgba(${170+cerca*85|0},${190+cerca*50|0},255,${.08+cerca*.32})`;g.fillRect(x,y,.7,.7)}
  const n=g.createRadialGradient(0,0,0,0,0,12);n.addColorStop(0,'rgba(255,250,230,.95)');n.addColorStop(1,'rgba(255,220,160,0)');g.fillStyle=n;g.beginPath();g.arc(0,0,12,0,7);g.fill();g.restore()}
 if(k==='gigante'){const cx=40,cy=330,R=150;g.save();g.globalAlpha=.55;g.beginPath();g.arc(cx,cy,R,0,7);g.clip();
  const cols=['#6a4a3a','#8a6448','#a88458','#7a5a44','#c49a68','#8a6a50','#5a3e30'];let k2=0;for(let y=cy-R;y<cy+R;y+=5){g.fillStyle=cols[(k2++*3+(k2>>2))%cols.length];g.fillRect(cx-R,y+Math.sin(y*.3)*1.5,R*2,5.5)}
  E(g,cx+60,cy-95,14,7,'#d8a878');E(g,cx+58,cy-96,8,3.5,'#f0c898');
  const sh=g.createRadialGradient(cx-70,cy-120,20,cx,cy,R);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(.7,'rgba(0,0,0,.25)');sh.addColorStop(1,'rgba(0,0,0,.8)');g.fillStyle=sh;g.fillRect(cx-R,cy-R,R*2,R*2);g.restore();
  g.save();g.globalAlpha=.4;g.strokeStyle='#c8a880';g.lineWidth=2.4;g.beginPath();g.ellipse(cx,cy-30,R*1.45,26,-.32,3.6,6.0);g.stroke();g.strokeStyle='#8a7058';g.lineWidth=1.2;g.beginPath();g.ellipse(cx,cy-30,R*1.55,30,-.32,3.6,6.0);g.stroke();g.restore()}
 if(k==='agujero'){const cx=420,cy=80;g.save();
  const h=g.createRadialGradient(cx,cy,10,cx,cy,70);h.addColorStop(0,'rgba(255,170,90,.35)');h.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=h;g.beginPath();g.arc(cx,cy,70,0,7);g.fill();
  for(let i=0;i<1600;i++){const a=r()*6.283,rad=16+Math.pow(r(),1.6)*44,x=cx+Math.cos(a)*rad,y=cy+Math.sin(a)*rad*.28,cal=1-(rad-16)/44;if(Math.sin(a)<0&&rad<22)continue;
   g.fillStyle=`rgba(255,${150+cal*100|0},${80+cal*120|0},${.12+cal*.4})`;g.fillRect(x,y,.8,.6)}
  g.strokeStyle='rgba(255,210,150,.55)';g.lineWidth=1.2;g.beginPath();g.arc(cx,cy,15,0,7);g.stroke();g.fillStyle='#000';g.beginPath();g.arc(cx,cy,13.5,0,7);g.fill();
  for(let i=0;i<500;i++){const a=r()*3.3+3,rad=16+r()*10,x=cx+Math.cos(a)*rad,y=cy-3+Math.sin(a)*rad*.9;g.fillStyle=`rgba(255,200,140,${.1+r()*.2})`;g.fillRect(x,y,.7,.7)}g.restore()}
 if(k==='cumulo'){const cx=150,cy=70;g.save();for(let i=0;i<30;i++){const x=cx+gau()*90,y=cy+gau()*45,rad=20+r()*40,col=r()<.5?'210,90,170':'90,130,230',h=g.createRadialGradient(x,y,0,x,y,rad);h.addColorStop(0,`rgba(${col},.16)`);h.addColorStop(1,`rgba(${col},0)`);g.fillStyle=h;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
  for(let i=0;i<260;i++){const x=cx+gau()*40,y=cy+gau()*22,z=r()<.15?1:.6;g.fillStyle=`rgba(${200+r()*55|0},${210+r()*45|0},255,${.3+r()*.6})`;g.fillRect(x,y,z,z)}
  const sx=cx+18,sy=cy-6,h=g.createRadialGradient(sx,sy,0,sx,sy,18);h.addColorStop(0,'rgba(255,255,255,.9)');h.addColorStop(.2,'rgba(180,210,255,.4)');h.addColorStop(1,'rgba(120,160,255,0)');g.fillStyle=h;g.beginPath();g.arc(sx,sy,18,0,7);g.fill();
  g.strokeStyle='rgba(220,235,255,.6)';g.lineWidth=.6;g.beginPath();g.moveTo(sx-26,sy);g.lineTo(sx+26,sy);g.moveTo(sx,sy-20);g.lineTo(sx,sy+20);g.stroke();g.restore()}}

/* iconos del Cinturón de Kessa (36 lógicos) y lugares de su jefe y lugarteniente (54 lógicos) */
let IK=null;
function iconosKessa(){if(IK)return IK;const N={};for(const k in PIX2)N[k]=hacer(36,36,48,PIX2[k]);N.jefe=hacer(54,54,96,LUGAR2.buque);N.elite=hacer(54,54,96,LUGAR2.forja);return IK=N}
/* ---------- las demás campañas (Leviatán, Enjambre, Velo y Arca): dibujos en js/carta-campanas.js ----------
   También los sectores 2 y 3 de Ojo Rojo (el 1, Kessa, va aparte).
   Lo elegido en maquetas/carta-campanas.html: lugar del jefe y del lugarteniente de cada sector (en orden de sector)
   y dibujo de cada destino propio. Los destinos de siempre son los del Cinturón de Kessa, con el planeta de cada sector
   y los que en la campaña son otra cosa (bases, cargueros, pecios, patrullas) adaptados. */
const ELEGIDO={
 ojorojo:{jefe:'ba',elite:'ac',propios:{}},
 leviatan:{jefe:'baaa',elite:'aaaa',propios:{templo:'a',manada:'a',restos:'b'}},
 enjambre:{jefe:'aaa',elite:'aaa',propios:{colonia:'a',nido:'a'}},
 velo:{jefe:'aaa',elite:'aaa',propios:{prueba:'a',memoria:'a'}},
 arca:{jefe:'aaa',elite:'aaa',propios:{control:'a',cerrZ:'a',cerrR:'a',cerrE:'a'}}};
const dibCamp=id=>ELEGIDO[id]&&typeof CARTA_CAMP!=='undefined'?CARTA_CAMP.find(c=>c.id===id):null;
const ICAMP={};
function iconosCampana(id,s){const c=dibCamp(id),i=c?s-(c.desde||1):-1,sec=c&&c.sectores[i];if(!sec)return null;const k=id+s;if(ICAMP[k])return ICAMP[k];
 const el=ELEGIDO[id],N={...iconosKessa()};
 for(const t in c.adaptados)N[t]=hacer(36,36,48,c.adaptados[t].f);
 N.planeta=hacer(36,36,48,sec.planeta.f);
 for(const t in el.propios)if(c.propios[t])N[t]=hacer(36,36,48,c.propios[t].ops[el.propios[t]].f);
 N.jefe=hacer(54,54,96,sec.jefe.ops[el.jefe[i]].f);N.elite=hacer(54,54,96,sec.elite.ops[el.elite[i]].f);
 return ICAMP[k]=N}
const LEJANOS=['galaxia','gigante','agujero','cumulo'];
/* fondo lejano para un sector nuevo: al azar, sin repetir el del sector anterior. Cada campaña suma los suyos («campaña:clave») en los sectores que trae */
const lejanoNuevo=(prev,s=1)=>{const c=dibCamp(typeof P!=='undefined'&&P&&P.campana),propios=c&&c.lejanos&&s>=(c.desde||1)?Object.keys(c.lejanos).map(k=>c.id+':'+k):[];
 const ops=[...LEJANOS,...propios].filter(k=>k!==prev);return ops[Math.random()*ops.length|0]};
const pintaLej=(g,k)=>{const[id,clave]=k.split(':'),c=clave&&dibCamp(id);if(clave){if(c&&c.lejanos[clave])c.lejanos[clave].f(g)}else lejano(g,k)};
/* pinta el fondo lejano encima del espacio del sector. La maqueta medía 512×288; aquí se encaja en la parte de la carta
   que se ve dentro del monitor (de x 10 a 466 y de y 34 a 318; el resto queda bajo el panel lateral y las barras) */
function pintaLejano(g,k){if(!k)return;g.save();g.translate(10,34);g.scale(456/512,284/288);pintaLej(g,k);g.restore()}
/* textura de nebulosa para tapar lo que no conoces */
let NEB=null;function nebulosa(){if(NEB)return NEB;const c=document.createElement('canvas');c.width=640;c.height=360;const g=c.getContext('2d');let s=11;const r=()=>{s=(s*9301+49297)%233280;return s/233280};
 for(let i=0;i<46;i++){const x=r()*640,y=r()*360,rad=40+r()*90,gr=g.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,`rgba(${60+r()*40|0},${50+r()*30|0},${80+r()*40|0},.35)`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,640,360)}return NEB=c}
/* capa de niebla: se rehace solo cuando cambia lo que conoces. huecos: [[x,y,r,a],...] en coordenadas de la carta */
let NIE=null,NIEk='';
function niebla(huecos,clave){if(NIE&&NIEk===clave)return NIE;NIEk=clave;const c=NIE||document.createElement('canvas');c.width=640;c.height=360;const g=c.getContext('2d');
 g.globalCompositeOperation='source-over';g.fillStyle='rgba(6,8,12,.5)';g.fillRect(0,0,640,360);g.globalAlpha=.9;g.drawImage(nebulosa(),0,0);g.globalAlpha=1;g.globalCompositeOperation='destination-out';
 for(const[x,y,r,a]of huecos){const gr=g.createRadialGradient(x,y,r*.35,x,y,r);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 g.globalCompositeOperation='source-over';return NIE=c}
return{iconosKessa,iconosCampana,lejanoNuevo,pintaLejano,niebla}})();
