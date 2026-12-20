/* Maqueta · carta de la campaña «El canto del Enjambre» (docs/campana-enjambre.md, juego/js/enjambre.js)
   Destinos en diseño 48 (se pintan a 36 px); lugares de jefe y lugarteniente en diseño 96 (se pintan a 54 px).
   Colores: la quitina morada del Enjambre, la luz ámbar enferma de las colonias, el verde de la colmena y el gris y oro de la Armada. */
(()=>{
/* ---------- paleta (la del juego) ---------- */
const Q1='#6a40b0',Q2='#8e5be0',Q3='#4a2a80',Q4='#3a2470',Q5='#2a1650',QL='#c0a0ff',
 OJ='#ffe94a',VE='#7dff9a',VE2='#2a5a3a',ME='#9a6a8a',ME2='#6a4a6a',ME3='#3e2448',AM='#d8a040',AM2='#a87428',AM3='#e8b860',
 AR1='#5a6470',AR2='#3e4650',AR3='#2a3038',ARO='#c9a227',SEDA='#e8e0f0',SEDA2='#b8aac8',CRIS='#8ab4c8',TIERRA=['#6a4a22','#8a6430','#4a3418','#a8803e'];
/* ---------- piezas ---------- */
/* ojo del Enjambre: amarillo con brillo */
const ojo=(g,x,y,r=1.6)=>{C(g,x,y,r+.9,Q5);C(g,x,y,r,OJ);C(g,x-r*.35,y-r*.35,r*.4,'#ffffff')};
const ojos=(g,pts,r)=>pts.forEach(([x,y])=>ojo(g,x,y,r));
/* luz verde de la colmena */
const verde=(g,x,y,r)=>{C(g,x,y,r+1.2,VE2);C(g,x,y,r,VE);C(g,x-r*.3,y-r*.3,r*.45,'#e8ffd0')};
/* membrana del Enjambre: mancha morada con venas */
const memb=(g,x,y,rx,ry,sem=1,w=1)=>{E(g,x,y,rx,ry,ME3);E(g,x-rx*.15,y-ry*.2,rx*.75,ry*.6,ME2);E(g,x-rx*.3,y-ry*.35,rx*.35,ry*.25,ME);
 for(let k=0;k<4;k++){const a=k*1.6+sem;L(g,x,y,x+Math.cos(a)*rx*.9,y+Math.sin(a)*ry*.9,'#b07ba0',w)}};
/* trozo de suelo (la colonia, vista de lado): tierra con un borde de cultivos */
const suelo=(g,x,y,rx,ry,cols=TIERRA)=>{E(g,x,y+ry*.5,rx*.92,ry*1.3,cols[2]);E(g,x,y,rx,ry,cols[0]);E(g,x-rx*.1,y-ry*.3,rx*.85,ry*.55,cols[1]);
 for(let i=-3;i<=3;i++)L(g,x+i*rx*.24-rx*.08,y-ry*.55,x+i*rx*.24+rx*.08,y+ry*.25,cols[3],1.2)};
/* cúpula de cristal (media esfera) con brillo; rota=true le arranca un trozo */
function cupula(g,x,y,r,rota,col=CRIS){g.fillStyle='#4a6a7a';g.beginPath();g.arc(x,y,r,Math.PI,0);g.closePath();g.fill();
 g.fillStyle=col;g.beginPath();g.arc(x,y,r*.88,Math.PI,0);g.closePath();g.fill();
 g.fillStyle='#e8f4fa';g.beginPath();g.arc(x-r*.35,y-r*.45,r*.22,0,7);g.fill();A(g,x,y,r*.6,3.5,4.3,'#e8f4fa',1);
 [-.5,0,.5].forEach(k=>L(g,x+k*r*.9,y,x+k*r*.45,y-r*.85,'#5a7a8a',1));
 if(rota){PL(g,[[x+r*.1,y-r*.92],[x+r*.75,y-r*.62],[x+r*.5,y-r*.2],[x+r*.25,y-r*.45]],'#1a1014');L(g,x+r*.25,y-r*.45,x-r*.1,y-r*.1,'#1a1014',1)}
 R(g,x-r,y,r*2,r*.18,'#5a5a4a')}
/* colono infestado (silueta pequeña con caparazón a la espalda) */
const colono=(g,x,y,k=1)=>{E(g,x+1.6*k,y-1*k,3.4*k,4.4*k,Q3);E(g,x+1.2*k,y-1.8*k,2.2*k,2.6*k,Q1);R(g,x-2*k,y-2*k,4*k,6*k,'#5a5a52');C(g,x-.4*k,y-4.4*k,2.2*k,'#8a8a78');
 C(g,x-.8*k,y-4.6*k,.8*k,OJ);R(g,x-2*k,y+4*k,1.6*k,2*k,'#3a3a40');R(g,x+.6*k,y+4*k,1.6*k,2*k,'#3a3a40')};
/* lanzadera de colonos (la de la defensa en el juego) */
function lanzadera(g,x,y,k=1,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);
 PL(g,[[-12,-8],[8,-8],[14,-2],[14,6],[-12,6]],'#6a6a5a');PL(g,[[-12,-8],[8,-8],[13,-3],[-12,-3]],'#8a8a78');R(g,-12,2,26,4,'#4a4a3e');
 R(g,2,-6,9,3.4,CRIS);R(g,3,-5.6,3,1.4,'#e8f4fa');[-9,-5].forEach(px=>R(g,px,-4,2.4,2.4,'#3a3a32'));R(g,-15,-6,3,4,'#5a5a4a');R(g,-15,0,3,4,'#5a5a4a');
 R(g,-11,6,3,2,AM);R(g,9,6,3,2,AM);g.restore()}
/* hilo de seda (trazo claro con sombra) */
const hilo=(g,x1,y1,x2,y2,w=1.6)=>{L(g,x1,y1+.6,x2,y2+.6,SEDA2,w);L(g,x1,y1,x2,y2,SEDA,w*.75)};
/* telaraña: radios y anillos */
function tela(g,x,y,r,ry=r,n=8,anillos=[.35,.68,1],w=1.6){for(let i=0;i<n;i++){const a=i/n*6.283+.2;hilo(g,x,y,x+Math.cos(a)*r,y+Math.sin(a)*ry,w)}
 anillos.forEach(k=>{for(let i=0;i<n;i++){const a=i/n*6.283+.2,b=(i+1)/n*6.283+.2;hilo(g,x+Math.cos(a)*r*k,y+Math.sin(a)*ry*k,x+Math.cos(b)*r*k,y+Math.sin(b)*ry*k,w*.85)}})}
/* corona de púas doradas (las reinas hermanas) */
const corona=(g,x,y,w,h,n=5)=>{for(let i=0;i<n;i++){const px=x-w/2+i*w/(n-1),hh=i%2?h*.65:h;PL(g,[[px-w/(n*1.4),y],[px,y-hh],[px+w/(n*1.4),y]],'#e8b030');L(g,px,y-hh+1,px-.6,y-1,'#fff0a0',.9)}R(g,x-w/2-1,y-1,w+2,2.4,'#a87a20')};
/* roca violeta de las Galerías */
const RV=['#4a3e58','#5e5070','#2e2638','#7a6a8a'],RV2=['#3a3046','#4e425e','#241e2c','#6a5c7a'];
/* panal: celdas de colmena (círculos con borde) */
const celdas=(g,x0,y0,w,h,r,c1,c2)=>{for(let j=0;j*r*1.7<h;j++)for(let i=0;i*r*2<w;i++){const cx=x0+i*r*2+(j%2?r:0),cy=y0+j*r*1.7;C(g,cx,cy,r*.92,c1);C(g,cx+.3,cy+.4,r*.55,c2)}};
/* llama (franja de fuego de la incineradora) */
const llama=(g,pts,k=1)=>{PL(g,pts,'#c83a1a');PL(g,pts.map(([x,y],i)=>[x+(i%2?-1:1)*k*.8,y+k*.6]),'#ff7a2a');PL(g,pts.map(([x,y],i)=>[x+(i%2?-1:1)*k*1.8,y+k*1.4]),'#ffd34d')};
/* franjas de cuarentena (amarillo y negro) en un rectángulo */
const franjas=(g,x,y,w,h,paso=4)=>{R(g,x,y,w,h,'#1a1a1a');g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let i=-h;i<w;i+=paso*2)PL(g,[[x+i,y+h],[x+i+h,y],[x+i+h+paso,y],[x+i+paso,y+h]],ARO);g.restore()};
/* baliza roja de la Armada */
const baliza=(g,x,y,k=1)=>{R(g,x-2*k,y-1*k,4*k,7*k,AR2);R(g,x-2*k,y+2*k,4*k,1.4*k,ARO);C(g,x,y-2*k,2.2*k,'#ff3a2a');C(g,x-.6*k,y-2.6*k,.9*k,'#ffd0c0')};

/* ================= sector 1 · las Colonias Caídas ================= */
const s1={
 n:'Las Colonias Caídas',d:'Colonias humanas infestadas: cúpulas rotas, cultivos cubiertos de membrana y una luz ámbar y enferma.',
 cielo:['#21160a','#070403','rgba(216,150,60,.15)'],
 planeta:{n:'Mundo de cultivo infestado',f:g=>{C(g,24,25,17,'#5a3a14');g.save();g.beginPath();g.arc(24,25,17,0,7);g.clip();C(g,20,21,16,AM2);C(g,18,19,13,'#c8903a');
  /* campos de cultivo en franjas */for(let i=0;i<7;i++)L(g,4+i*4,34,12+i*4,10,i%2?'#e8b860':'#b8822e',1.4);
  memb(g,30,31,8,5.5,2,.9);memb(g,13,14,4,3,4,.8);E(g,22,40,14,3,'#4a2a5a');
  cupula(g,17,25,4,1);C(g,34,35,14,'rgba(30,10,0,.45)');g.restore();
  /* satélite de la cuarentena */R(g,37,6,8,3,AR1);R(g,35,6.5,2,2,AR2);R(g,45,6.5,2,2,AR2);C(g,41,5,1.6,'#ff3a2a');
  [[4,40],[44,41]].forEach(([x,y],i)=>roca2(g,x,y,2.4,TIERRA,i))}},
 propios:['colonia','nido'],
 jefe:{n:'La Reina Hiladora',ops:{
  a:{n:'A · La torre tejida',d:'La torre de comunicaciones de la colonia, envuelta en una telaraña enorme. Entre los hilos brillan los ojos de la reina y asoma su corona.',f:g=>{
   suelo(g,48,82,44,9);cupula(g,16,78,11,1);cupula(g,82,79,8,1);
   /* la torre */R(g,44,24,8,56,AR2);R(g,44,24,3,56,AR1);for(let y=28;y<78;y+=8){L(g,44,y,52,y+8,AR3,1.4);L(g,52,y,44,y+8,AR3,1.4)}
   E(g,60,20,9,4.5,'#8a94a4',-.5);E(g,60,20,6,2.6,'#5a6470',-.5);L(g,52,24,60,20,AR1,1.6);L(g,48,24,48,8,'#9aa3b4',1.6);C(g,48,8,2.4,'#ff3a2a');
   /* la telaraña */tela(g,48,42,36,30,9,[.3,.6,.9],1.8);
   /* la reina, en el centro */E(g,48,46,10,8,Q3);E(g,48,44,7,5,Q1);ojos(g,[[44,44],[52,44],[46,41],[50,41],[48,47]],1.4);corona(g,48,37,14,6);
   /* un colono atrapado en un capullo */E(g,22,46,4.4,7,SEDA2);E(g,21.4,45,3.6,6,SEDA);[42,46,50].forEach(y=>L(g,18,y,26,y+1,SEDA2,1));hilo(g,22,39,26,30)}},
  b:{n:'B · La cúpula capullo',d:'La cúpula grande de la colonia, envuelta entera en seda como un capullo. Por un desgarrón se ven el huso verde y los ojos de la reina.',f:g=>{
   suelo(g,48,80,44,10);memb(g,18,80,10,4,1);memb(g,80,81,9,3.5,3);
   /* el capullo */g.fillStyle='#8a7a98';g.beginPath();g.ellipse(48,76,38,48,0,Math.PI,0);g.fill();g.fillStyle='#cfc4da';g.beginPath();g.ellipse(46,76,34,44,0,Math.PI,0);g.fill();
   g.fillStyle=SEDA;g.beginPath();g.ellipse(38,52,12,16,-.3,0,7);g.fill();
   for(let k=0;k<7;k++){const y=34+k*6.5;g.strokeStyle='#9a8aa8';g.lineWidth=1.6;g.beginPath();g.moveTo(12+k*.8,y+10+k*2);g.quadraticCurveTo(48,y-6,84-k*.8,y+12+k*2);g.stroke()}
   /* el desgarrón */PL(g,[[52,48],[64,44],[70,56],[62,66],[52,62]],'#1a0e20');verde(g,60,56,3.6);ojos(g,[[56,51],[65,50],[59,61]],1.4);
   /* la corona asoma por arriba */corona(g,48,30,16,8);
   /* hilos que cuelgan hasta el suelo */[[16,62,12,82],[80,60,86,82],[28,48,22,72]].forEach(([a,b,c,d])=>hilo(g,a,b,c,d,1.4));
   /* lucecitas ámbar de la colonia, aún encendidas */[[20,74],[74,74]].forEach(([x,y])=>R(g,x,y,3,3,AM3))}},
  c:{n:'C · La red entre las lunas',d:'Una telaraña tendida en el espacio entre dos lunas de colonia. En los hilos ha quedado atrapada una lanzadera de colonos.',f:g=>{
   /* las dos lunas */C(g,14,16,12,'#7a5420');C(g,12,14,10,'#a8702a');C(g,10,11,4,'#c8903a');memb(g,16,20,5,3,1,.9);cupula(g,9,20,3.4);
   C(g,84,80,11,'#6a4a1c');C(g,82,78,9,'#a07028');memb(g,86,82,4.4,3,3,.9);
   /* la red */[[22,24],[76,72],[12,58],[86,30],[50,8],[46,90]].forEach(([x,y])=>hilo(g,48,48,x,y,1.8));tela(g,48,48,28,26,8,[.35,.7,1],1.7);
   /* la lanzadera atrapada, medio envuelta */lanzadera(g,30,62,1,-.35);E(g,26,64,8,5,SEDA2,-.35);E(g,25,63,6.5,3.6,SEDA,-.35);
   /* la reina en el centro de la red */E(g,48,48,8,7,Q3);E(g,48,46,5.5,4.4,Q1);ojos(g,[[45,47],[51,47],[48,44]],1.3);corona(g,48,40,11,5,3);
   [[60,20],[70,52]].forEach(([x,y])=>{E(g,x,y,2.6,3.4,SEDA2);E(g,x-.4,y-.4,2,2.6,SEDA)})}}}},
 elite:{n:'El Pastor',ops:{
  a:{n:'A · El redil',d:'Un corral de la colonia, con la valla cosida de membrana. Dentro, su rebaño de colonos infestados; en el centro, clavado, su cayado de quitina.',f:g=>{
   suelo(g,48,72,44,16);cupula(g,78,52,10);R(g,70,52,16,4,'#5a5a4a');
   /* valla de atrás */for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI,x=48+Math.cos(a)*36,y=70+Math.sin(a)*12;R(g,x-1.5,y-12,3,12,'#7a5a3a');R(g,x-1.5,y-12,3,2,'#9a7a54')}
   L(g,12,62,84,62,'#6a4a2a',1.8);
   /* el rebaño */[[28,70],[40,64],[62,66],[34,80],[66,79]].forEach(([x,y],i)=>colono(g,x,y,1.7+(i%2)*.15));
   /* el cayado: una pata de bicho */L(g,50,82,52,26,Q3,3.4);L(g,51,80,53,28,Q1,1.4);g.strokeStyle=Q3;g.lineWidth=3.4;g.beginPath();g.arc(58,26,6,Math.PI,-0.2);g.stroke();PL(g,[[63,24],[67,30],[62,29]],Q1);verde(g,52,22,2.4);
   /* valla de delante, con membrana */for(let i=0;i<7;i++){const x=16+i*10.6,y=82+Math.sin(i/6*Math.PI)*5;R(g,x-1.6,y-11,3.2,12,'#8a6a44');R(g,x-1.6,y-11,3.2,2,'#aa8a5e')}
   L(g,14,76,84,76,'#7a5a3a',1.8);memb(g,26,80,6,3,1,.8);memb(g,70,81,7,3,2,.8)}},
  b:{n:'B · La torre del guarda',d:'Era el guarda de la colonia: su torre de vigía sigue con el foco ámbar encendido. La membrana trepa por las patas y abajo brillan los ojos de su rebaño.',f:g=>{
   suelo(g,48,84,40,8);
   /* patas */[[30,84,38,38],[66,84,58,38]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#6a5a46',3.4));L(g,34,64,62,64,'#6a5a46',2.2);L(g,36,64,60,84,'#5a4a3a',1.6);L(g,60,64,36,84,'#5a4a3a',1.6);
   /* garita */R(g,32,26,32,14,'#5a5a52');R(g,32,26,32,3,'#7a7a6e');R(g,36,30,10,6,AM3);R(g,50,30,10,6,'#2a2420');R(g,28,22,40,4,'#4a4a42');PL(g,[[30,22],[48,12],[66,22]],'#6a4a36');
   /* el foco y su haz */R(g,64,30,6,5,'#4a4a42');PL(g,[[70,30],[94,22],[94,42],[70,35]],'#e8b86088');C(g,69,32.5,2.4,'#fff0c0');
   /* la campana del guarda */L(g,40,40,40,44,'#4a4a42',1);E(g,40,47,3.4,3.4,AM);R(g,36.6,47,6.8,2,AM2);
   /* la membrana que trepa */memb(g,32,74,7,8,1,.9);memb(g,64,72,6,9,3,.9);memb(g,48,44,8,3,2,.8);
   /* el cayado apoyado */L(g,74,86,68,46,Q3,3);g.strokeStyle=Q3;g.lineWidth=3;g.beginPath();g.arc(72,44,4.4,Math.PI*1.1,-.2);g.stroke();verde(g,68,46,2);
   /* el rebaño, a oscuras */[[22,80],[48,78],[82,80],[14,74]].forEach(([x,y])=>{E(g,x,y,6,3.6,'#1a1020');ojo(g,x-2,y-.4,1.1);ojo(g,x+2,y-.4,1.1)})}},
  c:{n:'C · La lanzadera varada',d:'Una lanzadera que no llegó a despegar, clavada de lado en el campo. La membrana sale por la escotilla y en las ventanillas hay ojos; su cayado, clavado al lado como una bandera.',f:g=>{
   suelo(g,48,78,44,12);
   /* la lanzadera, grande e inclinada */lanzadera(g,46,56,2.4,-.42);
   /* polvo y surco */E(g,70,76,12,3.4,'#4a3418');E(g,24,74,8,2.6,'#8a6430');
   /* la membrana que sale de ella */memb(g,58,62,10,7,2,1);memb(g,30,66,7,4,4,.9);
   /* ojos en las ventanillas */ojos(g,[[33,58],[42,54]],1.5);
   /* el cayado clavado */L(g,80,82,82,26,Q3,3.4);L(g,81,80,83,28,Q1,1.2);g.strokeStyle=Q3;g.lineWidth=3.4;g.beginPath();g.arc(88,26,6,Math.PI,-.3);g.stroke();verde(g,82,22,2.2);
   hilo(g,82,40,92,50,1.2);
   /* sus colonos alrededor */colono(g,16,80,1.2);colono(g,90,80,1.1);
   /* luces de aviso que aún parpadean */[[18,44],[60,30]].forEach(([x,y])=>R(g,x,y,3,3,AM3))}}}}};

/* ================= sector 2 · las Galerías ================= */
const s2={
 n:'Las Galerías',d:'Asteroides huecos convertidos en nidos: túneles, raíces de colmena y ojos que brillan en la oscuridad.',
 cielo:['#110c1a','#030206','rgba(120,80,170,.13)'],
 planeta:{n:'Asteroide hueco',f:g=>{roca2(g,24,25,19,RV,3);
  [[17,20,4.4,3.4],[30,16,3,2.4],[29,31,5,3.6],[14,32,2.6,2]].forEach(([x,y,rx,ry],i)=>{E(g,x,y+.8,rx+1,ry+.8,'#241e2c');E(g,x,y,rx,ry,'#08060c');if(i<3){R(g,x-2,y-.6,1.4,1.4,OJ);R(g,x+.8,y-.6,1.4,1.4,OJ)}});
  [[17,23,11,30],[29,34,34,42],[30,18,38,12]].forEach(([a,b,c,d])=>L(g,a,b,c,d,ME,1.3));verde(g,36,24,1.6);
  [[42,8],[6,10],[44,40]].forEach(([x,y],i)=>roca2(g,x,y,2.6,RV2,i+2))}},
 propios:[],
 jefe:{n:'El Gusano de las Galerías',ops:{
  a:{n:'A · La boca del túnel',d:'Un asteroide hueco con la entrada de un túnel enorme. Por ella asoma el Gusano, con su boca abierta en cinco pétalos.',f:g=>{
   roca2(g,48,50,44,RV,1);E(g,52,56,26,20,'#241e2c');E(g,52,56,22,17,'#08060c');
   /* raíces de colmena alrededor de la boca */[[26,40,14,24],[76,40,90,30],[30,72,16,84],[74,72,86,84]].forEach(([a,b,c,d])=>L(g,a,b,c,d,ME,1.8));
   /* anillos del cuerpo saliendo del túnel */[[52,66,14,8],[52,60,16,9],[51,53,18,10]].forEach(([x,y,rx,ry],i)=>{E(g,x,y,rx,ry,i%2?Q1:Q3);E(g,x-2,y-2,rx*.7,ry*.4,i%2?Q2:Q1)});
   /* la boca de flor */for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.72,cx=51,cy=44;PL(g,[[cx+Math.cos(a-.32)*9,cy+Math.sin(a-.32)*7],[cx+Math.cos(a)*26,cy+Math.sin(a)*22],[cx+Math.cos(a+.32)*9,cy+Math.sin(a+.32)*7]],i%2?Q2:ME);
    L(g,cx+Math.cos(a)*10,cy+Math.sin(a)*8,cx+Math.cos(a)*22,cy+Math.sin(a)*18,i%2?QL:'#c898b0',1.2)}
   E(g,51,45,10,6.5,'#2a0a1a');for(let i=0;i<6;i++)PL(g,[[43+i*3,42],[44.5+i*3,46.5],[46+i*3,42]],'#f0d8ff');verde(g,51,47,2.8);
   ojos(g,[[18,58],[82,56]],1.2)}},
  b:{n:'B · El asteroide horadado',d:'El Gusano sale de un agujero del asteroide y vuelve a hundirse en otro, como una serpiente de mar. Se ve lo grande que es.',f:g=>{
   roca2(g,48,62,40,RV2,4);[[22,58],[74,58]].forEach(([x,y])=>{E(g,x,y,10,7,'#241e2c');E(g,x,y,8,5.4,'#08060c')});
   /* el cuerpo en arco, de un agujero al otro */for(let i=0;i<=12;i++){const t=i/12,x=24+t*50,y=56-Math.sin(t*Math.PI)*42;E(g,x,y,8-Math.abs(t-.5)*3,7.4-Math.abs(t-.5)*3,i%2?Q1:Q3);E(g,x-1.4,y-2,4,2,i%2?Q2:Q1)}
   /* la cabeza bajando, con la boca entreabierta */PL(g,[[66,46],[82,48],[78,58],[70,58]],ME);PL(g,[[66,46],[76,40],[82,48]],Q2);E(g,74,52,4,3,'#2a0a1a');verde(g,74,52.6,1.4);
   [[20,74],[50,84],[70,76]].forEach(([x,y])=>{E(g,x,y,2.6,2,'#08060c');R(g,x-1.6,y-.6,1.2,1.2,OJ);R(g,x+.4,y-.6,1.2,1.2,OJ)});
   L(g,40,72,52,80,ME,1.6);L(g,60,70,64,82,ME,1.6);[[10,22],[86,18]].forEach(([x,y],i)=>roca2(g,x,y,4,RV,i))}},
  c:{n:'C · El suelo que respira',d:'El fondo de las Galerías visto en corte: túneles bajo la roca y, enroscado en su cámara, el Gusano. Arriba, el suelo brilla donde va a salir.',f:g=>{
   /* bloque de roca en corte */PL(g,[[6,28],[22,22],[48,24],[72,20],[90,26],[92,80],[70,88],[30,90],[4,82]],'#2e2638');PL(g,[[6,28],[22,22],[48,24],[72,20],[90,26],[88,34],[48,32],[8,36]],'#5e5070');
   PL(g,[[10,38],[88,36],[90,44],[8,46]],'#3a3046');
   /* túneles */[[12,52,40,48],[40,48,60,58],[60,58,84,50],[30,70,52,66]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#08060c',6);L(g,a,b-1.6,c,d-1.6,'#1a1420',1)});
   /* la cámara y el Gusano enroscado */E(g,52,68,20,12,'#08060c');for(let i=0;i<10;i++){const a=i/10*6.283,x=52+Math.cos(a)*12,y=68+Math.sin(a)*6;E(g,x,y,5,4,i%2?Q1:Q3)}E(g,52,68,7,4,Q3);
   PL(g,[[58,64],[66,58],[70,64]],ME);verde(g,52,68,2);
   /* el aviso: la superficie brilla y se agrieta */E(g,48,24,12,3,'#c8d040');E(g,48,24,7,1.8,'#ffffa0');[[38,30,44,24],[58,30,52,24],[48,34,48,26]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#c8d040',1.4));
   /* pedruscos que saltan */[[40,12],[56,10],[48,6]].forEach(([x,y],i)=>roca2(g,x,y,2.4,RV,i));
   /* ojos en los túneles */[[20,51],[78,51],[36,69]].forEach(([x,y])=>{R(g,x-2,y-.6,1.6,1.4,OJ);R(g,x+.6,y-.6,1.6,1.4,OJ)})}}}},
 elite:{n:'La Reina Zumbadora',ops:{
  a:{n:'A · Alas en la galería',d:'La boca de una galería oscura y, dentro, dos alas enormes abiertas, con los ojos pintados que brillan en ámbar y verde.',f:g=>{
   roca2(g,48,52,44,RV2,5);E(g,48,54,34,28,'#1a1420');E(g,48,55,31,25,'#07050a');
   /* las alas */PL(g,[[46,46],[16,30],[12,52],[22,70],[44,58]],Q3);PL(g,[[50,46],[80,30],[84,52],[74,70],[52,58]],Q3);PL(g,[[46,46],[18,34],[16,48],[44,52]],Q4);PL(g,[[50,46],[78,34],[80,48],[52,52]],Q4);
   [[28,46],[68,46]].forEach(([x,y])=>{E(g,x,y,8,6.6,AM2);E(g,x,y,5,4.4,VE);E(g,x,y,2,2,'#ffffff')});[[24,62],[72,62]].forEach(([x,y])=>{E(g,x,y,4,3,AM);C(g,x,y,1.4,'#fff0c0')});
   /* el cuerpo */E(g,48,54,5,14,Q1);E(g,48,40,4.4,4,Q2);ojos(g,[[46,40],[50,40]],1.2);L(g,46,37,40,28,QL,1.2);L(g,50,37,56,28,QL,1.2);
   /* corona */corona(g,48,36,9,4,3);
   /* raíces de colmena en la roca */[[10,40,4,26],[86,40,92,26],[20,84,12,92]].forEach(([a,b,c,d])=>L(g,a,b,c,d,ME,1.6))}},
  b:{n:'B · El panal del techo',d:'Un panal enorme cuelga del techo de una caverna, entre estalactitas. A su alrededor revolotean los zánganos de la reina.',f:g=>{
   /* techo de la caverna */PL(g,[[2,4],[94,4],[94,16],[84,22],[78,16],[70,26],[60,16],[36,18],[26,28],[18,16],[2,20]],RV2[0]);PL(g,[[2,4],[94,4],[94,10],[2,12]],RV2[1]);
   /* el panal */g.fillStyle=Q4;g.beginPath();g.moveTo(40,16);g.bezierCurveTo(20,30,22,70,48,86);g.bezierCurveTo(74,70,76,30,56,16);g.closePath();g.fill();
   g.save();g.clip();celdas(g,22,20,56,70,4.4,Q3,Q1);[[48,40,5],[40,60,4],[56,66,3.6]].forEach(([x,y,r])=>{C(g,x,y,r,'#08060c');R(g,x-2,y-.6,1.6,1.4,OJ);R(g,x+.6,y-.6,1.6,1.4,OJ)});E(g,36,36,6,18,'rgba(255,255,255,.12)');g.restore();
   verde(g,48,80,2.4);L(g,48,16,48,6,ME,2.4);
   /* zánganos */[[16,46],[82,40],[20,74],[78,74],[86,58]].forEach(([x,y],i)=>{const f=i%2?2:-1;PL(g,[[x,y],[x-6,y-4+f],[x-4,y+1]],'#b8a0e8');PL(g,[[x+1,y],[x+7,y-4+f],[x+5,y+1]],'#b8a0e8');E(g,x,y+1,2,3,Q1);R(g,x-1,y,2,1.2,OJ)})}},
  c:{n:'C · La lámpara de la mina',d:'Una vieja plataforma minera con el foco encendido. Como las polillas, la reina y su enjambre dan vueltas a la luz, igual que a la de la carta.',f:g=>{
   roca2(g,48,80,26,RV,6);
   /* la plataforma */R(g,30,58,36,6,AR2);R(g,30,58,36,2,AR1);L(g,34,64,30,78,AR3,2.4);L(g,62,64,66,78,AR3,2.4);L(g,48,58,48,30,AR1,2.4);L(g,48,40,58,32,AR1,1.6);
   franjas(g,30,62,36,3,3);
   /* el foco */C(g,48,28,8,'#8a7a5a');C(g,48,28,6,'#ffd88a');C(g,47,27,3.4,'#fff6d8');
   /* el enjambre en círculo alrededor de la luz */for(let i=0;i<16;i++){const a=i/16*6.283,x=48+Math.cos(a)*24,y=30+Math.sin(a)*14;C(g,x,y,1.6,i%3?Q2:QL)}
   /* la reina: alas con ojos pintados, posada a un lado */PL(g,[[78,30],[92,16],[94,36],[82,42]],Q3);PL(g,[[78,30],[64,14],[62,30],[74,40]],Q3);E(g,86,28,3.4,3,AM2);E(g,86,28,1.8,1.6,VE);E(g,68,26,3.4,3,AM2);E(g,68,26,1.8,1.6,VE);E(g,77,34,2.4,7,Q1);
   /* zánganos que llegan */[[14,22],[20,40],[10,54]].forEach(([x,y])=>{PL(g,[[x,y],[x-5,y-3],[x-3,y+1]],'#b8a0e8');E(g,x+1,y+1,1.8,2.4,Q1);R(g,x,y,1.6,1.2,OJ)})}}}}};

/* ================= sector 3 · la Colmena Madre ================= */
const s3={
 n:'La Colmena Madre',d:'Una colmena viva del tamaño de una luna: paredes que laten, membranas y luz verde.',
 cielo:['#07100b','#010302','rgba(80,190,110,.09)'],
 planeta:{n:'Luna-colmena',f:g=>{C(g,24,25,17,'#2a1636');g.save();g.beginPath();g.arc(24,25,17,0,7);g.clip();C(g,21,22,16,'#4a2a5a');
  celdas(g,6,8,38,36,2.6,'#3a2048','#6a3a6a');E(g,16,13,10,5,ME);[[20,28,30,40],[28,16,40,22],[12,26,6,36]].forEach(([a,b,c,d])=>L(g,a,b,c,d,VE2,1.4));
  verde(g,28,27,2.4);verde(g,15,33,1.4);verde(g,33,14,1.2);C(g,34,34,14,'rgba(0,10,4,.5)');g.restore();
  A(g,24,25,20,3.8,5.4,'#3a8a52',1);[[43,10],[5,42]].forEach(([x,y])=>{C(g,x,y,2,Q3);C(g,x-.6,y-.6,.9,VE)})}},
 propios:[],
 jefe:{n:'La Colmena Madre',ops:{
  a:{n:'A · La flor de quitina',d:'La luna entera es una flor cerrada de pétalos acorazados. Entre ellos se escapa la luz verde y, en el centro, el ojo enorme mira.',f:g=>{
   for(let i=0;i<8;i++){const a=i*Math.PI/4+.39,cx=48,cy=48;PL(g,[[cx+Math.cos(a-.42)*16,cy+Math.sin(a-.42)*16],[cx+Math.cos(a)*44,cy+Math.sin(a)*44],[cx+Math.cos(a+.42)*16,cy+Math.sin(a+.42)*16]],i%2?Q1:Q3);
    L(g,cx+Math.cos(a)*18,cy+Math.sin(a)*18,cx+Math.cos(a)*38,cy+Math.sin(a)*38,i%2?QL:Q2,1.4)}
   for(let i=0;i<8;i++){const a=i*Math.PI/4,cx=48,cy=48;verde(g,cx+Math.cos(a)*24,cy+Math.sin(a)*24,1.8)}
   C(g,48,48,19,Q4);C(g,48,48,17,Q5);celdas(g,32,34,32,28,2.6,Q4,Q3);
   /* el ojo */E(g,48,48,12,10,'#2a1a10');E(g,48,48,11,9,'#f0e0a0');E(g,48,48,7,8,OJ);E(g,48,48,2.6,7,'#1a1020');C(g,44,44,2,'#ffffff')}},
  b:{n:'B · La luna de los cinco nidos',d:'Una luna de panal que late. Cinco nidos verdes en su superficie la protegen; el latido se ve como ondas alrededor.',f:g=>{
   [44,40].forEach((r,i)=>A(g,48,50,r,3.5+i*.2,5.9-i*.2,i?'#3a8a52':VE,1.8));A(g,48,50,44,.5,2.6,'#3a8a52',1.8);
   C(g,48,50,34,'#241030');g.save();g.beginPath();g.arc(48,50,34,0,7);g.clip();C(g,44,46,32,'#4a2a5a');celdas(g,12,14,74,74,4.2,'#3a2048','#6a3a6a');
   E(g,36,30,18,8,ME,-.4);E(g,34,28,10,4,'#b88aa8',-.4);[[48,50,30,80],[48,50,78,64],[48,50,26,40]].forEach(([a,b,c,d])=>L(g,a,b,c,d,VE2,2));C(g,72,74,30,'rgba(0,8,4,.5)');g.restore();
   /* los cinco nidos */[[30,38],[62,32],[70,56],[46,72],[24,62]].forEach(([x,y])=>{E(g,x,y+1,7,6,Q5);E(g,x,y,6,5,Q3);E(g,x,y-1,3.6,3,'#08060c');verde(g,x,y-1,2)});
   verde(g,48,50,3.4)}},
  c:{n:'C · El corazón y el fragmento',d:'Dentro de la colmena: un corazón de membrana colgado de venas, entre celdas de panal. Dentro brilla el fragmento del Zumbido, lo que se viene a buscar.',f:g=>{
   /* paredes de celdas */g.save();g.beginPath();g.arc(48,48,44,0,7);g.clip();C(g,48,48,46,'#1a0c22');celdas(g,4,4,92,92,6,'#2a1636','#4a2a5a');g.restore();
   /* venas */[[48,48,10,18],[48,48,86,16],[48,48,12,80],[48,48,86,82],[48,48,48,4]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#4a1a3a',4);L(g,a,b,c,d,'#8a3a6a',1.6)});
   /* el corazón */E(g,48,52,22,24,'#5a1a4a');E(g,46,50,19,21,'#8a3a6a');E(g,42,44,9,10,'#b85a8a');L(g,36,58,44,70,'#5a1a4a',1.6);L(g,58,40,62,60,'#5a1a4a',1.6);
   /* el fragmento dentro */E(g,48,54,10,12,'#2a0a2a');PL(g,[[48,42],[55,52],[50,66],[43,56]],'#5ce1ff');PL(g,[[48,42],[55,52],[48,54]],'#c8f8ff');L(g,48,44,47,62,'#ffffff',1);
   verde(g,26,30,1.8);verde(g,72,72,1.8);verde(g,70,28,1.4)}}}},
 elite:{n:'La incineradora de la cuarentena',ops:{
  a:{n:'A · La nave incineradora',d:'La nave de la comandante Vasko: una cuña gris de la Armada con franjas de cuarentena y dos toberas en la proa que escupen fuego.',f:g=>{
   /* motores */[[4,38],[4,54]].forEach(([x,y])=>{R(g,x,y,8,6,'#ff9a3c');R(g,x-2,y+1.4,4,3,'#fff0c0')});
   PL(g,[[10,30],[60,30],[80,42],[84,48],[80,54],[60,66],[10,66]],AR3);PL(g,[[12,32],[58,32],[78,43],[80,48],[12,48]],AR1);PL(g,[[12,48],[80,48],[78,53],[58,64],[12,64]],AR2);
   franjas(g,14,44,52,5,3.4);[24,38,52].forEach(x=>L(g,x,33,x,62,AR3,1));
   /* puente */R(g,24,20,26,12,AR3);R(g,24,20,26,2,AR1);R(g,28,24,18,3.4,'#9fd8ff');R(g,30,24.6,5,1.4,'#e0f6ff');L(g,38,8,38,20,'#8a96a6',1.4);C(g,38,8,2.2,'#ff3a2a');
   R(g,20,30,40,2,ARO);R(g,20,64,40,2,ARO);
   /* toberas y fuego */[[70,36],[70,58]].forEach(([x,y])=>{R(g,x,y-3,10,6,AR3);R(g,x+8,y-2,3,4,'#1a1a1a');llama(g,[[81,y-3],[90,y-5],[95,y],[90,y+5],[81,y+3]],1)})}},
  b:{n:'B · El cordón de cuarentena',d:'Una barrera de balizas rojas de la Armada unidas por rayos, con el aviso de cuarentena. Detrás, pequeña, espera la incineradora.',f:g=>{
   /* la incineradora al fondo */PL(g,[[52,12],[78,12],[88,18],[78,24],[52,24]],AR2);PL(g,[[52,12],[78,12],[86,17],[52,17]],AR1);R(g,54,17,22,2,ARO);llama(g,[[88,16],[94,15],[95,18],[94,21],[88,20]],.6);
   /* rayos de la barrera */[[14,36,48,52],[48,52,82,38],[14,36,30,82],[82,38,68,84]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#ff3a2a',1.8);L(g,a,b,c,d,'#ffb0a0',.8)});
   /* balizas */[[14,36],[48,52],[82,38],[30,82],[68,84]].forEach(([x,y])=>baliza(g,x,y,2.2));
   /* el cartel de cuarentena */PL(g,[[48,62],[60,74],[48,86],[36,74]],'#1a1a1a');PL(g,[[48,64.5],[57.5,74],[48,83.5],[38.5,74]],ARO);C(g,48,74,3.4,'#1a1a1a');C(g,48,74,1.6,ARO);[0,2.09,4.19].forEach(a=>C(g,48+Math.cos(a-1.57)*4.6,74+Math.sin(a-1.57)*4.6,1.8,'#1a1a1a'));
   /* bichos al otro lado */[[24,58],[74,62]].forEach(([x,y])=>{E(g,x,y,4,3,Q3);R(g,x-2,y-1,1.4,1.2,OJ);R(g,x+.6,y-1,1.4,1.2,OJ)})}},
  c:{n:'C · La colmena en llamas',d:'Un trozo de colmena con las franjas de fuego que deja la incineradora a su paso. Así es como la Armada «limpia».',f:g=>{
   /* el trozo de colmena */g.save();PL(g,[[8,56],[20,30],[46,22],[74,28],[90,52],[80,80],[48,90],[16,80]],'#2a1636');g.clip();C(g,44,48,40,'#4a2a5a');celdas(g,6,20,90,74,5,'#3a2048','#6a3a6a');
   memb(g,30,40,12,7,1,1.2);verde(g,62,46,2.4);
   /* quemado */[[20,54,76,36],[18,72,84,60]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#140808',9));g.restore();
   /* franjas de fuego */llama(g,[[14,56],[30,44],[44,48],[60,36],[78,34],[80,40],[62,44],[46,56],[30,54],[16,62]],1.6);
   llama(g,[[14,74],[32,64],[50,68],[66,58],[86,58],[86,64],[68,66],[50,76],[32,74],[16,80]],1.6);
   /* humo y chispas */[[30,16,6],[40,10,5],[50,12,4]].forEach(([x,y,r])=>C(g,x,y,r,'#3a3434'));C(g,38,12,3,'#5a5252');[[66,20],[72,26],[24,30],[84,46]].forEach(([x,y])=>R(g,x,y,2,2,'#ffd34d'));
   /* la incineradora que se aleja */PL(g,[[68,6],[86,6],[92,10],[86,14],[68,14]],AR2);R(g,70,9,14,1.6,ARO);R(g,64,7,4,2,'#ff9a3c');R(g,64,11,4,2,'#ff9a3c')}}}}};

/* ================= destinos propios ================= */
const propios={
 colonia:{n:'Colonia asediada',t:'RESCATE',col:'#e8b860',ops:{
  a:{n:'A · La cúpula con luces',d:'Una cúpula agrietada con las luces encendidas, casas al lado y la antena que aún pide ayuda.',f:g=>{
   suelo(g,24,38,21,6);R(g,6,26,9,10,'#6a6a5a');R(g,6,26,9,2,'#8a8a78');R(g,8,29,2.4,2.4,AM3);R(g,11.4,29,2.4,2.4,AM3);
   cupula(g,26,36,14);[[20,32],[26,30],[31,33]].forEach(([x,y])=>R(g,x,y,2.6,2.6,AM3));
   R(g,38,28,6,8,'#5a5a4a');R(g,39,30,2,2,AM3);L(g,41,28,41,12,'#9aa3b4',1.4);L(g,38,16,44,16,'#9aa3b4',1);C(g,41,11,2,'#7dff9a');C(g,41,11,.9,'#ffffff');
   memb(g,8,40,5,2.4,1,.8)}},
  b:{n:'B · La lanzadera en la pista',d:'La lanzadera de los colonos, de pie en su pista, con las luces de aviso. Por un lado ya asoma la membrana del Enjambre.',f:g=>{
   suelo(g,24,40,21,5);R(g,12,36,26,3,'#5a5a4a');franjas(g,12,37,26,2,2.4);
   /* torre de lanzamiento */R(g,32,10,3,26,AR1);[14,20,26].forEach(y=>L(g,32,y,28,y+2,AR1,1));
   /* la lanzadera, vertical */PL(g,[[20,8],[26,14],[27,34],[17,34],[18,14]],'#8a8a78');PL(g,[[20,8],[26,14],[26,34],[22,34],[22,10]],'#6a6a5a');R(g,19,15,5,3,CRIS);R(g,19.6,15.4,2,1,'#e8f4fa');
   PL(g,[[17,28],[12,36],[17,34]],'#5a5a4a');PL(g,[[27,28],[31,36],[27,34]],'#5a5a4a');R(g,14,36,2,1.6,AM);R(g,29,36,2,1.6,AM);
   /* la membrana que llega */memb(g,6,38,5,4,2,.8);ojo(g,5,36,1.1);ojo(g,9,37,1.1);
   [[37,8],[9,14]].forEach(([x,y])=>R(g,x,y,2.4,2.4,'#ffb547'))}}}},
 nido:{n:'Colonia perdida',t:'NIDO',col:'#b07bff',ops:{
  a:{n:'A · La cúpula tomada',d:'Una colonia que nadie defendió: la cúpula está rota y la membrana se sale por las grietas, con ojos y luz verde.',f:g=>{
   suelo(g,24,38,21,6,['#4a3418','#5a4222','#2e2010','#6a5028']);cupula(g,24,36,15,1,'#6a8a98');
   memb(g,24,28,10,7,1,1);memb(g,34,22,5,4,2,.8);E(g,24,37,16,3,ME3);ojos(g,[[20,28],[27,27],[23,32]],1.2);verde(g,33,21,1.6);
   [[8,38,4,30],[40,38,45,32]].forEach(([a,b,c,d])=>L(g,a,b,c,d,ME,1.4));R(g,6,30,4,6,'#4a4a42')}},
  b:{n:'B · La colmena de cera',d:'Sobre las casas caídas ha crecido una colmena de cera del Enjambre, con una boca oscura llena de ojos.',f:g=>{
   suelo(g,24,40,21,5,['#4a3418','#5a4222','#2e2010','#6a5028']);R(g,4,32,10,8,'#4a4a42');R(g,36,33,8,7,'#4a4a42');
   [[24,36,15,5],[24,30,13,5],[24,24,11,4.6],[24,18,8,4],[24,13,5,3]].forEach(([x,y,rx,ry],i)=>{E(g,x,y,rx,ry,i%2?'#b08038':'#8a5a28');E(g,x-rx*.25,y-ry*.3,rx*.55,ry*.4,i%2?'#d8a850':'#a87430')});
   E(g,24,30,5,4,'#1a0c10');ojos(g,[[22,29.6],[26,29.6]],1);E(g,24,37,16,2.4,ME3);memb(g,10,38,4,2,1,.7);verde(g,24,10,1.4)}}}}};

/* ================= destinos de siempre, adaptados ================= */
const adaptados={
 base:{n:'Colonia tomada',d:'Lo que era una colonia y ahora es del Enjambre: membrana sobre las casas, ojos en las ventanas y un nido en el tejado.',f:g=>{
  roca2(g,24,34,19,TIERRA,2);R(g,10,18,28,14,'#4a4a42');R(g,10,18,28,2,'#6a6a5e');R(g,16,10,8,8,'#5a5a4e');R(g,30,13,6,6,'#5a5a4e');
  [[12,22],[18,22],[24,26],[32,22],[18,13]].forEach(([x,y])=>{R(g,x,y,3,3,'#1a1014');R(g,x+.4,y+.8,1,1,OJ);R(g,x+1.6,y+.8,1,1,OJ)});
  memb(g,30,30,8,4,1,.9);memb(g,14,30,6,3,3,.8);E(g,26,13,6,4,'#8a5a28');E(g,25,12,4,2.4,'#b08038');E(g,26,14,1.8,1.4,'#1a0c10');verde(g,34,9,1.4);
  L(g,6,22,2,14,ME,1.4)}},
 mercante:{n:'Nave colonial infestada',d:'Un transporte de colonos a la deriva, con capullos pegados al casco, membrana en las escotillas y luces de emergencia.',f:g=>{
  R(g,3,22,6,10,'#4a4a42');R(g,1,24,3,2.4,'#ff6a4a');R(g,1,29,3,2.4,'#ff6a4a');
  PL(g,[[8,16],[36,16],[44,22],[46,27],[44,32],[36,38],[8,38]],'#5a5a52');PL(g,[[8,16],[36,16],[43,22],[44,25],[8,25]],'#7a7a6e');[16,24,32].forEach(x=>L(g,x,17,x,37,'#3a3a34',1));
  R(g,36,22,6,3,CRIS);[[11,28],[19,28],[27,28]].forEach(([x,y])=>R(g,x,y,3,3,'#ff6a4a'));
  memb(g,22,34,7,3.4,1,.8);[[14,12],[30,40],[40,14]].forEach(([x,y])=>{E(g,x,y,3,4,SEDA2);E(g,x-.4,y-.4,2.4,3.2,SEDA);R(g,x-.4,y-1,1,2,VE)});
  ojo(g,23,33,1.1)}},
 patrulla:{n:'Control de cuarentena',d:'Corbetas grises de la Armada con la baliza roja de la cuarentena: buscan a los colonos que llevas.',f:g=>{
  const n=(x,y,k)=>{PL(g,[[x-9*k,y-5*k],[x+5*k,y-5*k],[x+10*k,y],[x+5*k,y+5*k],[x-9*k,y+5*k]],AR2);PL(g,[[x-9*k,y-5*k],[x+5*k,y-5*k],[x+9*k,y-1*k],[x-9*k,y-1*k]],AR1);
   R(g,x-7*k,y-.6*k,12*k,1.4*k,ARO);R(g,x-3*k,y-8*k,6*k,3*k,AR3);R(g,x-2*k,y-7.4*k,3*k,1.2*k,'#9fd8ff');C(g,x+1*k,y-8.6*k,1.6*k,'#ff3a2a');R(g,x-12*k,y-3*k,3*k,2*k,'#ff9a3c');R(g,x-12*k,y+1*k,3*k,2*k,'#ff9a3c')};
  n(18,18,1.1);n(30,34,1.1);baliza(g,41,10,1.2);L(g,41,14,38,26,'#ff3a2a',1)}},
 pecio:{n:'Restos entre el Enjambre',d:'Los restos de una nave, cubiertos de sacos de esporas verdes y con langostas del Enjambre posadas encima.',f:g=>{
  PL(g,[[4,14],[22,18],[24,24],[20,30],[6,28],[2,20]],'#5a5e66');PL(g,[[4,14],[22,18],[23,21],[4,18]],'#7a7e88');R(g,9,21,2,2,'#2a2e38');R(g,14,22,2,2,'#2a2e38');
  PL(g,[[26,26],[40,20],[46,26],[44,36],[30,38]],'#4e525c');PL(g,[[40,20],[46,26],[44,28],[38,23]],'#6a6e78');
  [[20,32,4],[34,24,3.4],[12,14,2.6]].forEach(([x,y,r])=>{L(g,x,y+r,x-2,y+r+4,VE2,1);L(g,x,y+r,x+2,y+r+5,VE2,1);C(g,x,y,r+.8,VE2);C(g,x,y,r,'#5ac87a');C(g,x-r*.3,y-r*.3,r*.4,'#e8ffd0')});
  /* langosta */PL(g,[[36,8],[28,4],[30,9]],'#b8a0e8');PL(g,[[37,8],[44,3],[43,9]],'#b8a0e8');E(g,37,10,2,4,Q1);R(g,36,8,2,1.2,OJ);
  L(g,30,40,34,44,'#5a5e66',1.4)}}};

/* ================= fondos lejanos (512×288, tenues) ================= */
const lejanos={
 lunacolmena:{n:'La luna-colmena a lo lejos',d:'Una luna de panal, morada y en sombra, con puntos de luz verde que laten. Siempre a lo lejos, como un aviso de adónde lleva el canto.',f:g=>{let s=29;const r=()=>{s=(s*9301+49297)%233280;return s/233280};
  const cx=410,cy=78,R0=46;g.save();
  const h=g.createRadialGradient(cx,cy,R0*.6,cx,cy,R0*2.2);h.addColorStop(0,'rgba(110,220,140,.16)');h.addColorStop(1,'rgba(80,200,120,0)');g.fillStyle=h;g.beginPath();g.arc(cx,cy,R0*2.2,0,7);g.fill();
  g.globalAlpha=.5;g.beginPath();g.arc(cx,cy,R0,0,7);g.clip();g.fillStyle='#3a2048';g.fillRect(cx-R0,cy-R0,R0*2,R0*2);
  for(let j=0;j<20;j++)for(let i=0;i<20;i++){const x=cx-R0+i*5+(j%2?2.5:0),y=cy-R0+j*4.4;g.fillStyle=(i+j)%3?'#4e2c5e':'#5e3870';g.beginPath();g.arc(x,y,1.9,0,7);g.fill()}
  for(let i=0;i<14;i++){const a=r()*6.283,rr=r()*R0*.85,x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;g.fillStyle='#7dff9a';g.fillRect(x-.6,y-.6,1.4,1.2)}
  const sh=g.createRadialGradient(cx-20,cy-24,8,cx,cy,R0);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(.7,'rgba(0,0,0,.35)');sh.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=sh;g.fillRect(cx-R0,cy-R0,R0*2,R0*2);g.restore();
  g.save();g.globalAlpha=.35;g.strokeStyle='#7dff9a';g.lineWidth=.8;g.beginPath();g.arc(cx,cy,R0+7,3.5,5.6);g.stroke();g.globalAlpha=.2;g.beginPath();g.arc(cx,cy,R0+14,3.7,5.4);g.stroke();g.restore()}},
 nube:{n:'La nube del Enjambre',d:'Un río de millones de bichos que cruza el cielo como una nube morada, con algún brillo amarillo de ojos.',f:g=>{let s=41;const r=()=>{s=(s*9301+49297)%233280;return s/233280},gau=()=>(r()+r()+r()-1.5)/1.5;
  g.save();const P=t=>[30+t*300,210-t*120-Math.sin(t*5)*34];
  for(let i=0;i<10;i++){const[x,y]=P(r()),rad=30+r()*40,h=g.createRadialGradient(x,y,0,x,y,rad);h.addColorStop(0,'rgba(110,60,170,.1)');h.addColorStop(1,'rgba(110,60,170,0)');g.fillStyle=h;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
  for(let i=0;i<2600;i++){const t=r(),[x,y]=P(t),w=10+Math.sin(t*3.14)*26,dx=gau()*w,dy=gau()*w*.6,d=Math.min(1,Math.hypot(dx,dy)/w);
   g.fillStyle=r()<.03?`rgba(255,233,74,${.5-.3*d})`:`rgba(${150+r()*50|0},${110+r()*40|0},${220},${.32-.24*d})`;g.fillRect(x+dx,y+dy,.8,.8)}
  g.restore()}}};

CAMPANAS.push({id:'enjambre',n:'El canto del Enjambre',col:'#b07bff',sectores:[s1,s2,s3],propios,adaptados,lejanos});
})();
