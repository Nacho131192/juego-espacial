/* La Sombra del Leviatán: dibujos de la carta de los sectores 2 y 3 de Ojo Rojo y de las campañas Leviatán, Enjambre, Velo y Arca.
   GENERADO por herramientas/carta-campanas.js a partir de maquetas/carta-campanas/: no se edita a mano.
   Cada campaña trae todas las alternativas de la maqueta; las que se usan las elige ELEGIDO en js/carta.js. */
const CARTA_CAMP=(()=>{
const C=(g,x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const E=(g,x,y,rx,ry,col,rot=0)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,rot,0,7);g.fill()};
const R=(g,x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
const PL=(g,pts,col)=>{g.fillStyle=col;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const L=(g,x1,y1,x2,y2,col,w=1.4)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
const A=(g,x,y,r,a0,a1,col,w=1.4)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a0,a1);g.stroke()};
function roca2(g,x,y,r,cols=['#5a5048','#776a5e','#3e3630','#8a7c6e'],sem=1){const pts=[];for(let i=0;i<14;i++){const a=i/14*6.283,k=.8+.2*Math.abs(Math.sin(i*1.7+sem))-.06*Math.abs(Math.cos(i*3.1+sem));pts.push([x+Math.cos(a)*r*k,y+Math.sin(a)*r*k*.86])}
 PL(g,pts,cols[0]);g.save();g.clip();E(g,x-r*.25,y-r*.3,r*.8,r*.5,cols[1]);E(g,x+r*.4,y+r*.45,r*.7,r*.4,cols[2]);
 [[.3,-.05,.17],[-.35,.3,.12],[.05,.45,.1],[-.1,-.45,.09]].forEach(([dx,dy,rr],i)=>{const cx=x+dx*r,cy=y+dy*r;C(g,cx,cy,r*rr,cols[2]);A(g,cx,cy,r*rr,3.6,5.6,cols[3],1)});g.restore()}
const CAMPANAS=[];
/* Maqueta · carta de la campaña «La Carta del Vacío» (Ojo Rojo): sectores 2 y 3 (el 1, el Cinturón de Kessa, ya está en el juego)
   Datos: juego/js/datos.js (SECTORES), sprites REINA, ESCARCHA, ACORAZADO y CENTINELA en juego/js/arte.js, escenas en juego/js/campana.js.
   Destinos en diseño 48 (se pintan a 36 px); lugares de jefe y lugarteniente en diseño 96 (se pintan a 54 px).
   Colores: el hielo azul del planeta helado del juego (no el «hielo blanco» de la campaña del Velo), el rojo y oro de la Reina
   con sus ojos verdes, el azul helado de Escarcha con ojos cian, y el gris, oro y luces azules de la Armada de Hask. */
(()=>{
/* ---------- colores (los del juego) ---------- */
const HI0='#e8f6ff',HI1='#9ac8e8',HI2='#6a9ac8',HI3='#4a7aa8',HI4='#2a4a6a',HI5='#1a2c3c';          /* hielo del planeta helado */
const ICE=[HI0,HI1,HI3],ICE2=['#c8e4f4','#6a9ac8','#2a4a6a'];
const RE1='#e86a3a',RE2='#c8482a',RE3='#8a2a20',RE4='#5a1a14',RE5='#ffb08a',VER='#5cff9a';           /* la Reina */
const ES1='#a8d8f8',ES2='#6aa8d8',ES3='#3a6a9a',ES4='#2a4a78',CIA='#5ce1ff';                          /* Escarcha */
const AU='#f2c14e',AU2='#a87a20',AUL='#fff0a0';                                                       /* oro de las coronas */
const AR1='#5f6c7c',AR2='#424d5c',AR3='#2e3642',AR4='#8a97a6',ARY='#d0a82a',ARE='#9fe8ff';            /* la Armada */
const MINA1='#3a3040',MINA2='#5a4a5a';
const SEL=['#18241c','#2a3c2e','#3a7a4a','#5a9a5a','#8ac87a'];                                         /* selva de la Frontera */

/* ---------- piezas ---------- */
/* aguja de hielo: base en x,y, medio ancho w, alto h; cara izquierda con luz */
const aguja=(g,x,y,w,h,c=ICE)=>{PL(g,[[x-w,y],[x,y-h],[x+w,y]],c[1]);PL(g,[[x-w,y],[x,y-h],[x-w*.1,y]],c[0]);PL(g,[[x+w*.4,y],[x,y-h],[x+w,y]],c[2])};
/* suelo de hielo con grietas */
const hielo=(g,x,y,rx,ry,sem=1)=>{E(g,x,y+ry*.45,rx*.96,ry*1.15,HI4);E(g,x,y,rx,ry,HI3);E(g,x-rx*.12,y-ry*.3,rx*.8,ry*.5,HI2);E(g,x-rx*.34,y-ry*.45,rx*.3,ry*.18,HI1);
 for(let i=0;i<4;i++){const px=x+(i-1.5)*rx*.42+Math.sin(i*2.3+sem)*rx*.08;L(g,px,y-ry*.2,px+rx*.12,y+ry*.35,HI5,1);L(g,px+rx*.12,y+ry*.35,px+rx*.04,y+ry*.7,HI5,1)}};
/* géiser: boca y columna de vapor */
const geiser=(g,x,y,h,k=1)=>{E(g,x,y,5*k,2*k,HI5);for(let i=0;i<6;i++){const t=i/5,r=(2+t*4.4)*k;C(g,x+Math.sin(i*1.7)*1.6*k,y-t*h,r,i%2?'#c8e4f4':HI0)}
 C(g,x-2*k,y-h-2*k,3*k,HI0);C(g,x+3*k,y-h+1*k,3.4*k,'#c8e4f4');R(g,x-1*k,y-3*k,2*k,2*k,CIA)};
/* ojos */
const ojoV=(g,x,y,r=1.8)=>{C(g,x,y,r+1,'#0a1a10');C(g,x,y,r,VER);C(g,x-r*.35,y-r*.35,r*.42,'#ffffff')};
const ojoC=(g,x,y,r=1.8)=>{C(g,x,y,r+1,'#0a1420');C(g,x,y,r,CIA);C(g,x-r*.35,y-r*.35,r*.42,'#ffffff')};
/* la corona de la Reina: tres púas de oro con una gema roja (como su sprite) */
const coronaR=(g,x,y,w,h)=>{R(g,x-w/2,y-h*.22,w,h*.32,AU2);[[-.36,.7],[0,1],[.36,.7]].forEach(([dx,k])=>{const px=x+dx*w;PL(g,[[px-w*.17,y],[px,y-h*k],[px+w*.17,y]],AU);L(g,px-w*.04,y-h*k+1.6,px-w*.1,y-1,AUL,.9)});
 C(g,x,y-h*.42,Math.max(1.4,h*.14),'#ff4d6d');C(g,x-.4,y-h*.45,.7,'#ffd0d8')};
/* la corona de hielo de Escarcha */
const coronaE=(g,x,y,w,h)=>{[[-.36,.7],[0,1],[.36,.7]].forEach(([dx,k],i)=>aguja(g,x+dx*w,y,w*.17,h*k,i===1?['#ffffff',ES1,ES3]:ICE));C(g,x,y-h*.55,Math.max(1.3,h*.12),CIA)};
/* bicho pequeño (cría): cols = [sombra, cuerpo, luz] */
const bicho=(g,x,y,k=1,c=[RE4,RE3,RE2],ojo=VER)=>{[-1,1].forEach(s=>{L(g,x+s*2*k,y+.5*k,x+s*5*k,y+3*k,c[0],1.1*k);L(g,x+s*2*k,y-1*k,x+s*5*k,y-3.4*k,c[0],1.1*k)});
 E(g,x,y,3.2*k,2.6*k,c[0]);E(g,x-.4*k,y-.6*k,2.4*k,1.8*k,c[1]);E(g,x-1.1*k,y-1.2*k,1.1*k,.7*k,c[2]);R(g,x-1.8*k,y-.6*k,1.2*k,1.2*k,ojo);R(g,x+.6*k,y-.6*k,1.2*k,1.2*k,ojo)};
/* celdas de quitina (círculos con borde) dentro de un recorte */
const celdas=(g,x0,y0,w,h,r,c1,c2)=>{for(let j=0;j*r*1.7<h;j++)for(let i=0;i*r*2<w;i++){const cx=x0+i*r*2+(j%2?r:0),cy=y0+j*r*1.7;C(g,cx,cy,r*.9,c1);C(g,cx+.3*r,cy+.35*r,r*.5,c2)}};
/* copos */
const copos=(g,pts,c=HI0)=>pts.forEach(([x,y])=>R(g,x,y,1.6,1.6,c));
/* larva (las crías de Escarcha, verdes como en el juego) */
const larva=(g,x,y,k=1)=>{E(g,x,y,3.4*k,2*k,'#2a5a3a');E(g,x-.4*k,y-.5*k,2.6*k,1.3*k,'#5ac87a');R(g,x-2.4*k,y-.8*k,1*k,1*k,'#e8ffd0')};

/* Armada: corbeta en cuña (proa a la derecha) */
function corbeta(g,x,y,k=1,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);
 R(g,-13,-3.4,4,2.4,ARE);R(g,-13,1,4,2.4,ARE);
 PL(g,[[-10,-6],[5,-6],[11,0],[5,6],[-10,6]],AR3);PL(g,[[-9,-5],[5,-5],[10,0],[-9,0]],AR1);PL(g,[[-9,0],[10,0],[5,5],[-9,5]],AR2);
 R(g,-8,-.6,14,1.4,ARY);R(g,-5,-9,7,4,AR3);R(g,-4,-8,4,1.4,ARE);C(g,0,-9.6,1.4,'#ff4d4d');g.restore()}
/* mina: esfera con púas y luz roja */
const mina=(g,x,y,r=3)=>{for(let i=0;i<6;i++){const a=i/6*6.283+.3;L(g,x,y,x+Math.cos(a)*r*1.55,y+Math.sin(a)*r*1.55,AR3,Math.max(1,r*.4))}
 C(g,x,y,r,MINA1);C(g,x-r*.2,y-r*.25,r*.65,MINA2);C(g,x,y,Math.max(.9,r*.32),'#ff4d6d')};
/* baliza de la Armada (poste con luz roja) */
const balizaA=(g,x,y,k=1)=>{R(g,x-2*k,y-1*k,4*k,9*k,AR2);R(g,x-2*k,y-1*k,1.4*k,9*k,AR1);R(g,x-2.4*k,y+2.6*k,4.8*k,1.6*k,ARY);R(g,x-3*k,y+7*k,6*k,2*k,AR3);
 C(g,x,y-2.4*k,2.4*k,'#ff3a2a');C(g,x-.7*k,y-3*k,.9*k,'#ffd0c0')};
/* el Acorazado del Almirante, visto desde arriba con la proa a la izquierda (como su sprite, pero de lado en la carta) */
function acorazado(g,cx,cy,k=1){g.save();g.translate(cx,cy);g.scale(k,k);
 /* motores */[-13,-4.5,4.5,13].forEach(y=>{R(g,34,y-2.6,8,5.2,ARE);R(g,40,y-1.4,4,2.8,'#ffffff')});
 /* alerones */PL(g,[[-8,-17],[18,-26],[28,-26],[30,-16]],AR2);PL(g,[[-8,17],[18,26],[28,26],[30,16]],AR3);L(g,18,-26,28,-26,ARY,1.4);L(g,18,26,28,26,ARY,1.4);
 /* casco */PL(g,[[-43,0],[-29,-11],[-10,-19],[30,-20],[37,-14],[37,14],[30,20],[-10,19],[-29,11]],AR3);
 PL(g,[[-40,0],[-28,-9.6],[-10,-17],[29,-18],[35,-12.6],[35,0]],AR1);PL(g,[[-40,0],[35,0],[35,12.6],[29,18],[-10,17],[-28,9.6]],AR2);
 PL(g,[[-30,-7.6],[-12,-14],[10,-14.6],[10,-9],[-12,-8]],AR4);
 L(g,-28,-9.6,-10,-17,ARY,1.4);L(g,-28,9.6,-10,17,ARY,1.4);L(g,-10,-17,29,-18,'#b5c0cc',1);
 /* cañón espinal */R(g,-42,-2.2,30,4.4,AR3);R(g,-41,-1.2,26,1.4,AR4);C(g,-43,0,2.6,'#fff3a0');C(g,-43,0,1.2,'#ffffff');
 /* torre escalonada */R(g,-4,-9.6,22,19.2,AR3);R(g,-2,-7.6,18,15.2,AR2);R(g,2,-5.4,11,10.8,AR1);R(g,3,-3.4,9,1.8,'#7fe6ff');R(g,3,.4,9,1.4,'#7fe6ff');R(g,-2,-7.6,18,1.6,AR4);
 /* cuatro torretas con cañones dobles hacia la proa */[[-19,-9.4],[-19,9.4],[22,-12],[22,12]].forEach(([x,y])=>{R(g,x-10,y-2.2,9,1.4,AR3);R(g,x-10,y+.8,9,1.4,AR3);C(g,x,y,4.4,AR3);C(g,x-.4,y-.4,3.2,AR4);C(g,x,y,1.3,'#ff4d4d')});
 R(g,-12,-20,2,2,'#ff5a4a');R(g,-12,18,2,2,'#6aff9a');g.restore()}
/* la Corbeta Centinela (casco en herradura alrededor del ojo láser); local: el ojo mira hacia abajo */
function centinela(g,cx,cy,k=1,rot=0){g.save();g.translate(cx,cy);g.rotate(rot);g.scale(k,k);
 R(g,-10,-29,7,5,ARE);R(g,3,-29,7,5,ARE);R(g,-9,-30,5,2,'#ffffff');R(g,4,-30,5,2,'#ffffff');
 PL(g,[[-14,-18],[-28,-8],[-27,2],[-13,-1]],AR2);PL(g,[[14,-18],[28,-8],[27,2],[13,-1]],AR3);L(g,-27,1,-14,-2,ARY,1.2);L(g,27,1,14,-2,ARY,1.2);
 PL(g,[[-12,5],[-20,27],[-15,30],[-5,14]],AR2);PL(g,[[12,5],[20,27],[15,30],[5,14]],AR3);L(g,-17,24,-12,17,ARY,1.2);L(g,17,24,12,17,ARY,1.2);
 PL(g,[[-11,-25],[11,-25],[15,-12],[13,7],[7,14],[-7,14],[-13,7],[-15,-12]],AR1);PL(g,[[0,-22],[7,-22],[8,-2],[0,4]],AR2);PL(g,[[-7,-22],[0,-22],[0,4],[-7,-2]],AR4);
 R(g,-6,-17,12,2.4,'#7fe6ff');
 C(g,0,19,8,AR3);C(g,0,19,5.8,'#1a3a4a');C(g,0,19,4.4,CIA);C(g,-1,18,1.9,'#ffffff');g.restore()}
/* nube de nebulosa (círculos unidos, sombra abajo) */
const nube=(g,cs,c1,c2,c3)=>{cs.forEach(([x,y,r])=>C(g,x,y+r*.25,r,c2));cs.forEach(([x,y,r])=>C(g,x,y,r*.9,c1));cs.forEach(([x,y,r])=>C(g,x-r*.3,y-r*.3,r*.42,c3))};

/* ===================== sector 2 · la Nebulosa del Velo ===================== */
const s2={
 n:'Nebulosa del Velo',d:'Hielo, niebla iónica y algo que anida en los planetas.',
 cielo:['#0b1622','#03060a','rgba(106,154,200,.15)'],
 planeta:{n:'Planeta helado con nido',f:g=>{C(g,24,25,17,HI4);g.save();g.beginPath();g.arc(24,25,17,0,7);g.clip();C(g,21,22,16,HI3);C(g,19,20,12,HI2);
  E(g,17,10,14,5,HI0);E(g,15,10,8,2.4,'#ffffff');
  [[30,30,4,2.4],[12,30,3,1.8]].forEach(([x,y,rx,ry])=>{E(g,x,y,rx,ry,HI5);A(g,x,y,rx,3.6,5.6,HI1,1)});
  L(g,6,22,16,26,HI5,1);L(g,16,26,22,24,HI5,1);L(g,26,18,36,20,HI5,1);
  /* el nido: una mancha roja con luz verde */E(g,30,19,5,3.6,RE4);E(g,29.4,18.4,3.6,2.4,RE2);C(g,30,19,1.4,VER);
  C(g,35,35,14,'rgba(6,14,26,.5)');g.restore();
  [[42,8],[6,42],[43,40]].forEach(([x,y],i)=>aguja(g,x,y+2,1.8,5-i,ICE))}},
 propios:[],
 jefe:{n:'La Reina del Enjambre',ops:{
  a:{n:'A · El nido en el hielo',d:'Un montículo de quitina roja ha reventado la capa de hielo de un planeta. En su boca brillan ojos verdes y arriba asoma la corona de oro de la Reina. Alrededor, géiseres.',f:g=>{
   aguja(g,12,76,7,30,ICE2);aguja(g,86,78,6,24,ICE2);
   hielo(g,48,80,46,11,2);
   /* el nido */g.fillStyle=RE4;g.beginPath();g.moveTo(18,82);g.bezierCurveTo(20,50,32,32,48,30);g.bezierCurveTo(64,32,76,50,78,82);g.closePath();g.fill();
   g.save();g.clip();g.fillStyle=RE3;g.beginPath();g.moveTo(20,82);g.bezierCurveTo(22,52,33,34,47,33);g.bezierCurveTo(60,35,70,52,72,82);g.closePath();g.fill();
   celdas(g,18,34,62,50,4.2,RE3,RE2);E(g,34,48,6,16,'rgba(255,176,138,.28)',-.3);g.restore();
   /* hielo roto alrededor de la base */[[22,80,6,9],[30,82,4,6],[66,82,5,8],[74,80,6,10]].forEach(([x,y,w,h])=>aguja(g,x,y,w,h,ICE));
   /* boca con ojos */E(g,48,60,12,9,'#1a0806');E(g,48,58,9,5,'#2a0a08');ojoV(g,43,58,2.2);ojoV(g,53,58,2.2);ojoV(g,48,63,1.8);ojoV(g,48,54,1.4);
   /* la corona */coronaR(g,48,30,22,14);
   /* géiseres */geiser(g,8,90,22,.9);geiser(g,90,90,26,1);
   /* crías */bicho(g,30,90,1.5);bicho(g,66,91,1.4);copos(g,[[30,14],[70,18],[18,40],[82,46]])}},
  b:{n:'B · El planeta anidado',d:'Un planeta helado visto entero: desde el cráter del nido, venas rojas se extienden por el hielo. En el borde asoma la corona de oro y las crías dan vueltas alrededor.',f:g=>{
   C(g,48,52,36,HI4);g.save();g.beginPath();g.arc(48,52,36,0,7);g.clip();C(g,44,48,34,HI3);C(g,40,44,27,HI2);E(g,36,22,28,8,HI0);E(g,32,21,16,3.4,'#ffffff');
   /* venas desde el nido */[[58,46,22,40],[58,46,30,70],[58,46,46,86],[58,46,84,60],[58,46,80,30],[58,46,52,20],[40,58,22,58],[70,54,78,74]].forEach(([a,b,c,d],i)=>{
    const mx=(a+c)/2+(i%2?6:-6),my=(b+d)/2+(i%2?-4:4);g.strokeStyle=RE4;g.lineWidth=3.4;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(mx,my,c,d);g.stroke();g.strokeStyle=RE2;g.lineWidth=1.4;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(mx,my,c,d);g.stroke()});
   /* el cráter */E(g,58,46,12,9,RE4);E(g,57,45,9.4,6.6,RE3);E(g,58,47,6,4,'#1a0806');ojoV(g,55,46.4,1.8);ojoV(g,61,46.4,1.8);ojoV(g,58,49,1.4);
   E(g,26,74,5,2.6,HI5);A(g,26,74,5,3.6,5.6,HI1,1);
   C(g,66,70,34,'rgba(4,10,20,.55)');g.restore();
   /* la corona asoma por el borde */coronaR(g,60,18,18,12);
   /* crías en órbita */g.strokeStyle='rgba(200,72,42,.55)';g.lineWidth=1;g.beginPath();g.ellipse(48,52,44,12,-.35,3.4,6.4);g.stroke();
   bicho(g,10,62,1.4);bicho(g,86,34,1.3);bicho(g,20,30,1.1);copos(g,[[84,82],[10,88],[90,12]])}},
  c:{n:'C · La corona de hielo',d:'Un témpano a la deriva en la niebla, con un círculo de agujas de hielo como una corona gigante. En el centro late la cámara roja de la Reina, con sus ojos verdes.',f:g=>{
   /* bruma de debajo */[[6,84,30,84],[64,88,92,86],[18,92,40,94]].forEach(([a,b,c,d])=>{L(g,a,b+1,c,d+1,'#8aa6bc',4);L(g,a,b,c,d,'#c8dce8',2.4)});
   /* el témpano, con la punta hacia abajo */PL(g,[[10,56],[86,56],[74,72],[56,90],[44,92],[26,74]],HI3);PL(g,[[10,56],[44,56],[40,70],[44,92],[26,74]],HI2);PL(g,[[56,56],[86,56],[74,72],[56,90]],HI4);
   E(g,48,56,38,8,HI2);E(g,44,54,32,5,HI1);
   /* agujas de atrás */[[24,54,5,26],[40,50,5,34],[58,50,5,34],[72,54,5,26]].forEach(([x,y,w,h])=>aguja(g,x,y,w,h,ICE2));
   /* la cámara roja */E(g,48,52,14,10,RE4);E(g,47,50,11,7.4,RE3);celdas(g,36,44,24,14,3,RE3,RE2);E(g,48,54,7,4.4,'#1a0806');ojoV(g,45,53.4,1.8);ojoV(g,51,53.4,1.8);
   C(g,48,40,3,RE2);coronaR(g,48,40,12,8);
   /* agujas de delante */[[14,62,6,22],[30,64,6,30],[66,64,6,30],[82,62,6,22],[48,66,5,14]].forEach(([x,y,w,h])=>aguja(g,x,y,w,h,ICE));
   /* luz roja que se escapa entre las agujas */[[22,44],[74,44]].forEach(([x,y])=>{R(g,x,y,2,2,RE5)});copos(g,[[10,20],[86,14],[60,10]])}}}},
 elite:{n:'Escarcha',ops:{
  a:{n:'A · El campo de géiseres',d:'Una llanura helada llena de géiseres. Por un agujero del hielo asoma el lomo azul de Escarcha, con su corona de agujas y los ojos cian; las larvas se arrastran alrededor.',f:g=>{
   hielo(g,48,72,46,20,4);
   /* géiseres */geiser(g,14,70,40,1.2);geiser(g,82,66,46,1.3);geiser(g,62,84,18,.8);
   /* el agujero y el lomo */E(g,46,74,24,9,HI5);E(g,46,73,21,7,'#06080c');
   [[26,72,18,80],[66,72,74,80],[30,66,20,70],[62,66,72,70]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#0a1420',4);L(g,a,b,c,d,ES3,2)});
   g.fillStyle='#0a1420';g.beginPath();g.ellipse(46,74,23,27,0,Math.PI,0);g.fill();g.fillStyle=ES3;g.beginPath();g.ellipse(46,74,21,25,0,Math.PI,0);g.fill();
   g.fillStyle=ES2;g.beginPath();g.ellipse(43,73,16,20,0,Math.PI,0);g.fill();
   [[33,64],[46,56],[59,64],[40,52],[52,52]].forEach(([x,y])=>{E(g,x,y,5,3.4,'#0a1420');E(g,x-.4,y-.6,4,2.4,ES1)});E(g,34,58,3,6,'#dff4ff',-.5);
   ojoC(g,38,68,3.2);ojoC(g,54,68,3.2);ojoC(g,46,64,2);
   coronaE(g,46,49,24,20);
   /* larvas */larva(g,20,86,1.3);larva(g,74,80,1.2);larva(g,34,90,1.1);copos(g,[[24,26],[56,20],[40,34],[90,30]])}},
  b:{n:'B · La mina helada',d:'La mina de hielo que abandonaron con prisa: la torre de perforación medio congelada, un foco aún encendido y, en la boca del pozo, arañazos y ojos cian.',f:g=>{
   hielo(g,48,80,46,12,1);
   /* la torre de perforación */[[28,80,40,22],[60,80,48,22]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#8a6a3a',3.4));for(let y=30;y<78;y+=10){const w=(y-22)/58*10+4;L(g,44-w,y,44+w,y+10,'#6a4a2a',1.4);L(g,44+w,y,44-w,y+10,'#6a4a2a',1.4)}
   R(g,38,18,12,5,'#c8a040');R(g,38,18,12,1.6,'#e8c860');franjaN(g,30,76,28,4);
   /* hielo sobre la torre */[[36,24],[50,24],[33,50],[55,50]].forEach(([x,y])=>{E(g,x,y,4,2,HI0);PL(g,[[x-2,y+1],[x-1,y+6],[x,y+1]],HI1);PL(g,[[x+1,y+1],[x+2,y+4],[x+3,y+1]],HI1)});
   /* caseta y foco */R(g,64,60,18,14,'#5a5a52');R(g,64,60,18,2.4,'#7a7a6e');E(g,73,59,10,3,HI0);R(g,67,64,5,4,'#2a2420');R(g,74,64,5,4,'#ffe9a0');
   R(g,80,52,4,4,'#4a4a42');PL(g,[[84,53],[95,47],[95,61],[84,55]],'#8a8460');PL(g,[[84,53.4],[95,51],[95,57],[84,54.6]],'#ffe9a0');C(g,83,54,2,'#fff6d8');
   /* la boca del pozo */E(g,44,82,14,5,HI5);E(g,44,82,11,3.6,'#06080c');ojoC(g,40,82,1.8);ojoC(g,48,82,1.8);
   /* arañazos en el hielo */[[22,84],[26,88],[62,86]].forEach(([x,y])=>{for(let i=0;i<3;i++)L(g,x+i*2.6,y-3,x+i*2.6+3,y+3,HI5,1.2)});
   copos(g,[[14,20],[70,14],[86,34],[20,50]])}},
  c:{n:'C · El capullo de escarcha',d:'Un capullo de hielo enorme, de pie sobre una aguja helada. Dentro se ve a Escarcha encogida, con los ojos cian abiertos; por las grietas sale vaho frío y abajo se mueven sus larvas.',f:g=>{
   hielo(g,48,84,40,9,3);aguja(g,48,86,20,24,ICE2);
   /* el capullo */E(g,48,46,22,32,HI4);E(g,46,44,19,29,HI3);E(g,44,40,14,22,HI2);
   /* Escarcha encogida dentro */E(g,49,50,12,15,ES4);E(g,48,48,9,11,ES3);[[44,40],[52,40]].forEach(([x,y])=>L(g,x,y,x+(x<48?-5:5),y-6,ES4,2));ojoC(g,45,48,2.2);ojoC(g,52,48,2.2);
   coronaE(g,48,38,12,9);
   /* brillo y grietas */E(g,36,32,4,12,'rgba(232,246,255,.55)',-.25);[[58,26,64,40],[64,40,60,52],[30,58,38,66]].forEach(([a,b,c,d])=>L(g,a,b,c,d,HI0,1.4));
   /* vaho */[[66,40,5],[72,34,6],[78,26,4.6],[28,64,4],[22,58,5]].forEach(([x,y,r])=>C(g,x,y,r,'#c8e4f4'));
   /* larvas */larva(g,22,88,1.3);larva(g,74,90,1.2);larva(g,62,94,1);copos(g,[[12,14],[86,12],[14,40]])}}}}};

/* franja amarilla y negra de la mina (aviso) */
function franjaN(g,x,y,w,h,paso=3){R(g,x,y,w,h,'#1a1a1a');g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let i=-h;i<w;i+=paso*2)PL(g,[[x+i,y+h],[x+i+h,y],[x+i+h+paso,y],[x+i+paso,y+h]],'#e8c040');g.restore()}

/* ===================== sector 3 · la Frontera de la Armada ===================== */
const s3={
 n:'Frontera de la Armada',d:'Patrullas, minas y el Acorazado del Almirante.',
 cielo:['#0f131b','#040507','rgba(150,170,200,.11)'],
 planeta:{n:'Mundo selvático vigilado',f:g=>{C(g,24,25,17,SEL[1]);g.save();g.beginPath();g.arc(24,25,17,0,7);g.clip();C(g,21,22,16,SEL[2]);
  [[14,16,7,5],[28,26,8,6],[18,32,5,3.6],[32,12,4,3]].forEach(([x,y,rx,ry])=>{E(g,x,y,rx,ry,SEL[3]);E(g,x-rx*.25,y-ry*.3,rx*.5,ry*.45,SEL[4])});
  [[18,13,10,1.6],[26,22,12,1.4],[20,36,9,1.4]].forEach(([x,y,rx,ry])=>E(g,x,y,rx,ry,'#e0eee6'));
  C(g,34,34,14,'rgba(4,12,6,.5)');g.restore();
  /* satélite de vigilancia de la Armada */R(g,36,4,10,4,AR2);R(g,36,4,10,1.4,AR4);R(g,33,4.6,3,2.6,'#3a6a9a');R(g,46,4.6,3,2.6,'#3a6a9a');R(g,38,7.4,6,1.2,ARY);C(g,41,3,1.4,'#ff4d4d');
  mina(g,6,8,2.2);mina(g,43,40,2.2)}},
 propios:[],
 jefe:{n:'El Acorazado del Almirante',ops:{
  a:{n:'A · El Acorazado',d:'La nave insignia de Hask tal cual: un casco gris enorme con franjas de oro, cuatro torretas dobles, la torre de mando escalonada y el cañón espinal brillando en la proa.',f:g=>{
   acorazado(g,46,50,1);mina(g,10,16,3);mina(g,86,84,3);mina(g,14,86,2.4)}},
  b:{n:'B · La fortaleza de la Frontera',d:'Una estación de la Armada en forma de cruz, con el escudo de oro del Almirante. Amarrado en su muelle, el Acorazado; alrededor, corbetas de guardia.',f:g=>{
   /* brazos de la estación */R(g,8,40,80,10,AR3);R(g,8,40,80,4,AR1);R(g,43,8,10,74,AR3);R(g,43,8,4,74,AR1);
   [[10,36],[78,36]].forEach(([x,y])=>{R(g,x,y,10,18,AR2);R(g,x,y,10,2,AR4);R(g,x+3,y+6,4,2,ARE)});
   /* anillo central */C(g,48,45,17,AR3);C(g,47,44,15,AR2);C(g,46,43,11,AR1);
   /* escudo de oro: chevron y estrella */PL(g,[[38,40],[48,50],[58,40],[58,45],[48,55],[38,45]],ARY);PL(g,[[48,32],[50,37],[55,37],[51,40],[52,45],[48,42],[44,45],[45,40],[41,37],[46,37]],AU);
   /* luces */[[12,44],[20,44],[28,44],[66,44],[74,44],[82,44],[47,14],[47,22],[47,70],[47,78]].forEach(([x,y],i)=>R(g,x,y,2,2,i%3?ARE:'#ff4d4d'));
   L(g,48,8,48,2,AR4,1.4);C(g,48,2,1.8,'#ff4d4d');
   /* el Acorazado amarrado abajo */acorazado(g,58,82,.42);L(g,52,62,54,74,AR4,1.4);L(g,68,62,68,74,AR4,1.4);
   corbeta(g,18,20,.9,.2);corbeta(g,80,20,.9,-.2)}},
  c:{n:'C · La puerta de la Frontera',d:'Dos torres de balizas cierran el paso con una cortina roja de energía y minas delante. Detrás de la cortina asoma la proa del Acorazado con sus focos.',f:g=>{
   /* el Acorazado detrás, en sombra */g.save();g.globalAlpha=.85;acorazado(g,78,48,.9);g.restore();
   PL(g,[[38,48],[18,38],[18,58]],'#8a8460');PL(g,[[38,48],[22,43],[22,53]],'#fff3a0');
   /* cortina de energía */for(let y=16;y<86;y+=12){L(g,16,y,76,y+3,'#ff3a2a',1.2)}
   /* las dos torres */[[12,8],[80,10]].forEach(([x,y],i)=>{R(g,x-4,y,8,82,AR3);R(g,x-4,y,3,82,AR1);for(let k=0;k<5;k++)R(g,x-5,y+10+k*16,10,2.4,ARY);C(g,x,y-1,4,'#ff3a2a');C(g,x-1,y-2,1.6,'#ffd0c0')});
   /* minas delante */[[30,26],[34,66],[56,86]].forEach(([x,y])=>mina(g,x,y,4.6))}}}},
 elite:{n:'Corbeta Centinela',ops:{
  a:{n:'A · La Corbeta Centinela',d:'La corbeta tal cual: un casco gris en herradura alrededor de un ojo láser cian, que barre el espacio con su rayo. Dos kamikazes la escoltan.',f:g=>{
   /* el rayo */L(g,36,64,2,92,'rgba(92,225,255,.5)',5);L(g,36,64,2,92,CIA,2);L(g,36,64,2,92,'#ffffff',.8);
   centinela(g,52,44,1.15,.6);
   /* kamikazes */[[14,22],[84,80]].forEach(([x,y])=>{C(g,x,y,4.4,'#6a3a34');C(g,x-.8,y-.8,3,'#8a5a50');C(g,x,y,1.6,'#ffcf5a');PL(g,[[x-2,y-4],[x,y-8],[x+2,y-4]],'#d0a82a')})}},
  b:{n:'B · El campo de minas',d:'Minas en hilera unidas por cables láser rojos. En medio, quieta como una araña en su tela, la Centinela con el ojo encendido.',f:g=>{
   const M=[[12,14],[48,8],[84,14],[8,48],[88,50],[14,84],[48,90],[84,84]];
   M.forEach(([x,y],i)=>{const[x2,y2]=M[(i+1)%M.length];L(g,x,y,x2,y2,'rgba(255,58,42,.7)',1.2)});[[12,14,84,84],[84,14,14,84],[48,8,48,90],[8,48,88,50]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'rgba(255,58,42,.45)',1));
   M.forEach(([x,y])=>mina(g,x,y,4.2));
   centinela(g,48,46,.85,0);C(g,48,62,9,'rgba(92,225,255,.18)')}},
  c:{n:'C · El ojo en la nebulosa',d:'Una nube de la nebulosa y, dentro, el ojo cian de la Centinela mirando. De la nube salen sus cazas.',f:g=>{
   /* la Centinela asoma por debajo de la nube: se ven las pinzas y el ojo */centinela(g,48,47,1,0);
   nube(g,[[18,34,13],[36,24,15],[58,22,15],[78,32,13],[28,46,11],[48,42,13],[68,46,11]],'#3e3868','#241f40','#4e4884');
   L(g,44,70,6,92,'#0a1420',3.4);L(g,44,70,6,92,CIA,1.8);L(g,44,70,6,92,'#ffffff',.6);
   /* cazas saliendo */corbeta(g,14,20,.7,-.5);corbeta(g,84,24,.7,.4);corbeta(g,86,82,.6,.8)}}}}};

/* ===================== destinos de siempre, adaptados ===================== */
const adaptados={
 patrulla:{n:'Puesto de control',d:'Un aro de control de la Armada con sus luces y una corbeta que escanea a quien pasa. Las patrullas solo salen desde el sector 2, así que vale para los dos.',f:g=>{
  /* aro */g.strokeStyle=AR3;g.lineWidth=5;g.beginPath();g.ellipse(30,22,9,15,0,0,7);g.stroke();g.strokeStyle=AR1;g.lineWidth=2.4;g.beginPath();g.ellipse(30,22,9,15,0,0,7);g.stroke();
  g.strokeStyle=AR4;g.lineWidth=1.4;g.beginPath();g.ellipse(30,22,9,15,0,3.4,4.6);g.stroke();R(g,26,5,8,3,ARY);R(g,26,36,8,3,ARY);
  C(g,30,7,1.8,'#ff4d4d');C(g,30,37.4,1.8,'#6aff9a');C(g,21,22,1.4,ARE);C(g,39,22,1.4,ARE);
  /* haz de escaneo */g.globalAlpha=.4;PL(g,[[16,34],[30,10],[30,34]],ARE);g.globalAlpha=1;
  corbeta(g,13,36,.95,-.3);balizaA(g,44,30,.8)}},
 pecio:{n:'Corbeta escarchada',d:'Los restos de una corbeta de la Armada partida en dos y cubierta de escarcha, con carámbanos. Pega sobre todo en el Velo; en la Frontera valdría igual el de Kessa.',f:g=>{
  /* trozo de proa */g.save();g.translate(30,18);g.rotate(.25);PL(g,[[-8,-7],[8,-7],[16,0],[8,7],[-8,7],[-5,2],[-9,-1]],AR2);PL(g,[[-8,-7],[8,-7],[15,-1],[-8,-1]],AR1);R(g,-6,-1.4,14,1.6,ARY);R(g,-2,-10,6,3.6,AR3);
   E(g,2,-7,8,2,HI0);E(g,10,-4,4,1.4,'#c8e4f4');g.restore();
  /* trozo de popa */g.save();g.translate(14,34);g.rotate(-.35);PL(g,[[-10,-6],[6,-6],[9,-2],[5,1],[8,5],[-10,6]],AR3);PL(g,[[-10,-6],[6,-6],[8,-3],[-10,-3]],AR1);R(g,-13,-4,3,2.4,'#3a4a5a');R(g,-13,1,3,2.4,'#3a4a5a');
   E(g,-2,-6,8,1.8,HI0);g.restore();
  /* carámbanos y cristales en la rotura */[[24,26,4],[28,27,6],[33,27,3]].forEach(([x,y,h])=>PL(g,[[x-1.2,y],[x,y+h],[x+1.2,y]],HI1));
  aguja(g,22,30,2,7,ICE);aguja(g,19,24,1.6,5,ICE);
  [[40,8],[8,10],[42,40]].forEach(([x,y])=>R(g,x,y,2,2,HI0));L(g,36,40,42,44,AR2,1.4)}},
 tormenta:{n:'Niebla iónica',d:'En el Velo la tormenta es un banco de niebla azul con rayos cian dentro. En la Frontera encaja peor: ahí se podría dejar la tormenta de Kessa.',f:g=>{
  nube(g,[[14,22,9],[26,16,11],[37,23,9],[24,28,10]],'#5a7a92','#34506a','#a8c4d4');E(g,24,33,18,4,'#2a4258');
  PL(g,[[25,22],[19,33],[24,32],[20,44],[31,29],[26,30],[29,22]],CIA);PL(g,[[25,24],[21,32],[25,31],[23,38],[28,30]],'#ffffff');
  PL(g,[[38,28],[36,34],[39,33],[37,39],[42,31],[40,31],[41,28]],'#8ae8ff');[[8,32],[42,12],[6,12],[44,40]].forEach(([x,y])=>R(g,x,y,1.6,1.6,'#c8f4ff'))}},
 faro:{n:'Baliza de la Armada',d:'Una baliza de navegación de la Armada, abandonada sobre una roca, que todavía emite. Vale para los dos sectores: en el Velo guiaba entre la niebla; en la Frontera marca la raya.',f:g=>{
  roca2(g,24,41,12,['#4a5260','#6a7484','#2e3440','#8a94a4'],2);
  PL(g,[[19,38],[29,38],[27,12],[21,12]],AR2);PL(g,[[19,38],[23,38],[23,12],[21,12]],AR1);[16,24,32].forEach(y=>R(g,20.5-(y-12)*.04,y,8+(y-12)*.08,2,ARY));
  R(g,18,9,12,4,AR3);R(g,18,9,12,1.4,AR4);R(g,21,3,6,6,AR3);C(g,24,5.6,3,'#ff3a2a');C(g,23,4.6,1.2,'#ffd0c0');
  [6,10,14].forEach((r,i)=>A(g,24,6,r,-.7,.5,`rgba(255,90,70,${.75-i*.2})`,1.4));L(g,24,3,24,0,AR4,1)}}};

/* ===================== fondos lejanos (512×288, tenues) ===================== */
const lejanos={
 cortinas:{n:'Las cortinas iónicas',d:'Para el Velo: cortinas de luz como auroras, en cian, azul y violeta, colgando a lo lejos sobre la niebla.',f:g=>{let s=53;const r=()=>{s=(s*9301+49297)%233280;return s/233280};
  g.save();const cols=['120,230,210','130,180,255','180,140,255'];
  for(let b=0;b<3;b++){const x0=200+b*80;for(let i=0;i<150;i++){const t=i/150,x=x0+t*150+Math.sin(t*6+b)*16,y=18+b*10+Math.sin(t*9+b*2)*10,h=60+Math.sin(t*5+b*1.3)*24+r()*8;
   const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,`rgba(${cols[b]},0)`);gr.addColorStop(.75,`rgba(${cols[b]},${.09+.05*Math.sin(t*20)})`);gr.addColorStop(1,`rgba(${cols[b]},.2)`);g.fillStyle=gr;g.fillRect(x,y,1.2,h)}}
  /* niebla baja */for(let i=0;i<12;i++){const x=180+r()*330,y=110+r()*40,rad=40+r()*50,h=g.createRadialGradient(x,y,0,x,y,rad);h.addColorStop(0,'rgba(140,180,210,.07)');h.addColorStop(1,'rgba(140,180,210,0)');g.fillStyle=h;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
  g.restore()}},
 balizas:{n:'La muralla de balizas',d:'Para la Frontera: una hilera de balizas rojas de la Armada que cruza el cielo de punta a punta, unida por un hilo de luz. Muy al fondo, una estación con luces de oro.',f:g=>{
  g.save();const P=(t,dy=0)=>[t*512,138-t*58+Math.sin(t*3.14)*20+dy];
  for(let fila=1;fila>=0;fila--){const a=fila?.5:1,dy=fila?-26:0;
   g.strokeStyle=`rgba(255,70,60,${.1*a})`;g.lineWidth=fila?.6:1;g.beginPath();for(let i=0;i<=60;i++){const[x,y]=P(i/60,dy);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
   const n=fila?30:22;for(let i=0;i<=n;i++){const t=i/n,[x,y]=P(t,dy),k=(1.5-t*.8)*(fila?.6:1);
    const h=g.createRadialGradient(x,y,0,x,y,7*k);h.addColorStop(0,`rgba(255,80,60,${.28*a})`);h.addColorStop(1,'rgba(255,80,60,0)');g.fillStyle=h;g.fillRect(x-7*k,y-7*k,14*k,14*k);
    g.fillStyle=`rgba(150,160,175,${.35*a})`;g.fillRect(x-.5*k,y,1*k,4*k);g.fillStyle=`rgba(255,110,90,${.7*a})`;g.fillRect(x-.8*k,y-.8*k,1.6*k,1.6*k)}}
  /* la estación al fondo */const sx=420,sy=46;g.globalAlpha=.4;g.fillStyle='#6a7686';g.fillRect(sx-22,sy-2,44,4);g.fillRect(sx-2,sy-14,4,28);g.beginPath();g.arc(sx,sy,6,0,7);g.fill();
  g.fillStyle='#d0a82a';[[-18,0],[-10,0],[10,0],[18,0],[0,-10],[0,10]].forEach(([dx,dy])=>g.fillRect(sx+dx-.6,sy+dy-.6,1.2,1.2));g.restore()}}};

CAMPANAS.push({id:'ojorojo',n:'La Carta del Vacío',col:'#ff6a5a',desde:2,sectores:[s2,s3],propios:{},adaptados,lejanos});
})();

/* Maqueta · carta de la campaña «La ruta del Leviatán» (docs/campana-leviatan.md, juego/js/leviatan.js).
   Mismo estilo que el Cinturón de Kessa: trazos de canvas que luego se pixelan (contorno oscuro, luz arriba a la izquierda).
   Destinos en diseño 48, lugares de jefe y lugarteniente en diseño 96, fondos lejanos en 512×288. */
(()=>{
/* ---------- colores de la campaña (los del juego) ---------- */
const LB1='#a85a32',LB2='#7a3e22',LB3='#4e2414',LCUE='#5a3a24',LCAB='#8a7a5a',MAD='#6b4a30',HIE='#4a4e56',HIE2='#2a2c32',ACE='#c8ccd4',LLAM='#ffcf5a',OJO='#7fe3ff',
 H1='#ece6da',H2='#d8d0ba',H3='#b5ad95',H4='#968c76',H5='#6a6250',VIO='#c79bff',VIO2='#6a5a7a',VIO3='#4a3a5a',ROJ='#a83a2a',ORO='#c8a040',ORO2='#ffd34d';
/* ---------- utilidades propias ---------- */
const Q=(g,x1,y1,cx,cy,x2,y2,col,w=1.4)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo(cx,cy,x2,y2);g.stroke()};
const BZ=(g,p,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(p[0],p[1]);g.bezierCurveTo(p[2],p[3],p[4],p[5],p[6],p[7]);g.stroke()};
/* dibuja fn en coordenadas locales: origen en x,y, escala s, f=-1 lo voltea */
const T=(g,x,y,s,f,fn)=>{g.save();g.translate(x,y);g.scale(s*(f||1),s);fn();g.restore()};
/* hueso curvo con volumen: sombra, cuerpo y brillo */
const hueso=(g,x1,y1,cx,cy,x2,y2,w)=>{Q(g,x1,y1,cx,cy,x2,y2,H5,w+1.6);Q(g,x1,y1,cx,cy,x2,y2,H3,w);Q(g,x1-w*.18,y1-w*.18,cx-w*.25,cy-w*.25,x2-w*.18,y2-w*.18,H2,w*.42)};
/* rayos de luz alrededor de un punto (brillo sin manchar de color todo el fondo) */
const rayos=(g,x,y,r1,r2,n,col,w=1)=>{for(let i=0;i<n;i++){const a=i/n*6.283+.3;L(g,x+Math.cos(a)*r1,y+Math.sin(a)*r1,x+Math.cos(a)*r2,y+Math.sin(a)*r2,col,w)}};
/* un leviatán de perfil, la cabeza a la derecha (unos 46×19 a escala 1) */
function lev(g,x,y,s,f=1,o={}){const c=o.c||[H4,H3,H2,'#7a7260'],ojo=o.ojo||OJO;T(g,x,y,s,f,()=>{
 PL(g,[[-16,-1.4],[-27,-8.6],[-24.6,-.6],[-28,7.4],[-16,2.8]],c[0]);PL(g,[[-25.6,-7.4],[-21,-3.6],[-24,-1.2]],c[1]);
 E(g,-2,0,16,6.6,c[0]);E(g,-3,-2,14,4,c[1]);E(g,9,.4,8.4,6,c[0]);E(g,8.4,-1.2,7.2,4.2,c[1]);
 E(g,0,4,13,2.2,c[3]);E(g,10,3.6,6,1.8,c[3]);
 for(let i=0;i<6;i++){const xx=-12+i*4.4;PL(g,[[xx-1.8,-5.4],[xx+.4,-8.8-(i%2)*1.2],[xx+2,-5.4]],c[2])}
 PL(g,[[0,4],[-6.6,10.8],[-1,10],[4,5]],c[0]);
 L(g,12.4,3,17.4,1.2,c[3],.9);if(!o.sinMarcas)[-10,-5.4,-.8].forEach(xx=>E(g,xx,.8,1.2,.8,o.marca||'#5ac8e8'));
 if(o.ojos!==0){C(g,13.6,-1,1.7,'#14202a');C(g,13.8,-1.2,1.1,ojo)}})}
/* una ballenera de perfil, la proa a la derecha (unos 47×23 a escala 1) */
function ball(g,x,y,s,f=1,o={}){const c=o.c||[LB2,LB1];T(g,x,y,s,f,()=>{
 R(g,-21.6,-1.4,3,4.4,'#ffb547');R(g,-23,-.4,2,2.4,'#fff0c0');
 PL(g,[[-19,-3],[13,-3],[19,0],[14,5],[-15,5.6],[-19.4,2]],c[0]);PL(g,[[-19,-3],[13,-3],[16.6,-1.2],[-19,-1.2]],c[1]);L(g,-17,2.6,15,2.6,LB3,.8);
 [-12,-7,-2,3,8].forEach(xx=>R(g,xx,.1,1.8,1.5,o.luz?LLAM:'#24140c'));
 R(g,-15,-9.4,10,6.4,'#5a4c3e');R(g,-15,-9.4,10,1.6,'#7a6a58');R(g,-13.6,-7.2,7.4,2,'#3a3e46');[-13,-10.8,-8.6].forEach(xx=>R(g,xx,-7,1.2,1.4,LLAM));
 L(g,0,-3,5,-14,HIE,1.5);L(g,5,-14,10.6,-7.6,'#8a8f98',.7);R(g,9.6,-7.6,2,1.6,ACE);
 C(g,-1,-4.8,2.7,LCAB);C(g,-1,-4.8,1.2,HIE2);
 if(o.canon!==0){R(g,10,-6.8,5,3.8,HIE);R(g,10,-6.8,5,1,'#6a7078');L(g,12.6,-5,21,-6.6,ACE,1.4);PL(g,[[20,-8.6],[24.6,-6.8],[20,-5]],ACE)}
 if(o.flag){L(g,-10,-9.4,-10,-18.6,'#9a9488',1.1);PL(g,[[-10,-18.6],[-2.4,-17],[-4,-15.4],[-10,-14]],ROJ);C(g,-6.6,-16.4,.9,H2)}})}
/* cráneo de leviatán de perfil, mirando a la derecha (unos 40×24 a escala 1) */
function craneo(g,x,y,s,f=1,o={}){T(g,x,y,s,f,()=>{
 if(o.boca)PL(g,[[-6,1],[16,0],[22,6],[2,8]],o.boca);
 PL(g,[[-18,-5],[-8,-11.4],[8,-10.6],[19,-5],[23,.4],[10,1.6],[-4,2.6],[-16,4]],H4);PL(g,[[-17,-5],[-8,-10.4],[8,-9.6],[17,-5.4],[-15,-3]],H3);
 PL(g,[[-14,4.6],[-2,4],[22,8.4],[20,12],[-4,11],[-15,8.6]],H4);PL(g,[[-13,5.4],[-2,5],[20,9],[-4,7.6]],H3);
 for(let i=0;i<6;i++){const xx=-1+i*3.8;PL(g,[[xx,1.8-i*.2],[xx+1,5-i*.1],[xx+2,1.6-i*.2]],H1);PL(g,[[xx+1,7.6+i*.4],[xx+2,4.8+i*.4],[xx+3,7.8+i*.4]],H2)}
 E(g,-7,-4.4,4.4,3.2,'#2a2620');if(o.ojo){C(g,-7,-4.4,1.8,o.ojo);C(g,-7.6,-5,.7,'#ffffff')}
 L(g,-14,-6,-8,-9.4,H2,.8);L(g,4,-7,14,-6,'#7a7260',.7);L(g,-16,0,-10,1.6,'#7a7260',.7)})}
/* témpano de hielo */
const IC=['#7aa0bc','#b8d8ea','#4a6a88','#e0f4ff'];

/* ================= DESTINOS «PLANETA» DE CADA SECTOR (diseño 48) ================= */
const planeta1=g=>{/* hielo con una costilla helada que sale de la superficie */
 C(g,22,26,16,'#24425a');g.save();g.beginPath();g.arc(22,26,16,0,7);g.clip();C(g,18,22,15,'#4a7a98');C(g,16,20,12,'#8ac0d8');E(g,18,12,15,4.6,'#e8f6ff');E(g,15,11,8,2.4,'#ffffff');
 E(g,22,30,17,1.8,'#6a9ab8');E(g,24,36,17,1.4,'#5a8aa8');L(g,8,22,13,25,'#3a6a88',.9);L(g,13,25,12,30,'#3a6a88',.9);L(g,20,22,27,24,'#3a6a88',.9);L(g,27,24,30,30,'#3a6a88',.9);
 C(g,32,35,13,'rgba(8,16,30,.5)');g.restore();
 hueso(g,30,15,44,12,43,32,3);[[38,9],[44,36]].forEach(([x,y],i)=>roca2(g,x,y,2.6,IC,i+2));C(g,6,6,2.4,'#9ab8d0');C(g,5.4,5.4,1,'#e0f4ff')};
const planeta2=g=>{/* selva violeta de los Cantores, con un lago que brilla */
 C(g,24,25,17,'#24142e');g.save();g.beginPath();g.arc(24,25,17,0,7);g.clip();C(g,20,21,16,'#4a3a68');C(g,18,19,13,'#6a4a88');
 [[12,16,4,'#8a6aa8'],[22,12,3.6,'#b89ad8'],[28,20,4.4,'#8a6aa8'],[16,28,4,'#5a3a78'],[30,30,3.4,'#7a5a98'],[20,22,3,'#9a7ac0'],[9,24,2.6,'#b89ad8']].forEach(([x,y,r,c])=>{C(g,x,y,r,c);C(g,x-r*.3,y-r*.35,r*.45,'#d8c0f0')});
 E(g,24,32,5,2.2,'#2a6a7a');E(g,24,31.6,3.4,1.2,OJO);Q(g,10,32,16,30,20,33,'#3a2a5a',1);
 C(g,34,35,14,'rgba(16,6,24,.5)');g.restore();C(g,24,8,1.2,ORO2);C(g,42,9,3.6,'#7a6a8a');C(g,41,8,1.8,'#a89ac0');[[5,40],[43,40]].forEach(([x,y],i)=>roca2(g,x,y,2.4,['#4a3a5a','#6a5a7a','#2a2232','#8a7aa0'],i))};
const planeta3=g=>{/* luna helada con la sombra de un leviatán bajo el hielo y un anillo */
 g.strokeStyle='#4a6a88';g.lineWidth=2;g.beginPath();g.ellipse(24,26,23,6,-.25,3.3,6.1);g.stroke();
 C(g,24,25,16,'#1a3048');g.save();g.beginPath();g.arc(24,25,16,0,7);g.clip();C(g,20,21,15,'#3a5a78');C(g,18,19,12,'#5a7a98');
 [[10,14,18,18],[18,18,16,26],[18,18,28,16],[16,26,26,30],[26,30,34,24],[8,30,16,26]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#8aaac8',.8));
 lev(g,25,25,.42,1,{c:['#22384e','#28405a','#22384e','#1a2c40'],sinMarcas:1});C(g,30.8,24.6,.9,OJO);
 C(g,33,34,13,'rgba(4,10,20,.5)');g.restore();
 g.strokeStyle='#8aaac8';g.lineWidth=2;g.beginPath();g.ellipse(24,26,23,6,-.25,-.2,3.3);g.stroke();g.strokeStyle='#c8e0f0';g.lineWidth=.7;g.beginPath();g.ellipse(24,25.6,22,5.6,-.25,.2,2.4);g.stroke()};
const planeta4=g=>{/* luna de hueso con cuencas como de calavera y una vértebra que flota */
 C(g,22,26,16,'#4a4438');g.save();g.beginPath();g.arc(22,26,16,0,7);g.clip();C(g,18,22,15,H4);C(g,16,20,12,H3);E(g,14,14,6,3.4,H2);
 E(g,15,25,4,3.4,'#3a3428');E(g,26,23,3.6,3,'#3a3428');C(g,15,25,1.2,OJO);C(g,26,23,1,OJO);L(g,8,32,20,34,'#5e5848',1);L(g,20,34,28,31,'#5e5848',1);L(g,28,14,32,20,'#5e5848',.8);
 C(g,32,35,13,'rgba(10,8,4,.5)');g.restore();
 /* vértebra */E(g,41,12,4.6,3,H4);E(g,40.4,11.2,3.4,2,H2);PL(g,[[39,9],[40.6,3],[42.4,9]],H3);PL(g,[[37,12],[32.6,10],[37,10.6]],H3);PL(g,[[45,12],[47,10],[45,10.4]],H3);C(g,41,12,1,'#5e5848');
 C(g,40,40,2.6,H4);C(g,39.4,39.4,1.2,H2);C(g,5,41,1.8,H4)};

/* ================= SECTOR 1 · la capitana Ámbar y el viejo Tobías ================= */
const ambar1a=g=>{/* su flota: la ballenera de la capitana y dos chalupas de escolta */
 ball(g,68,17,.9,1,{luz:1});ball(g,30,82,.95,1,{luz:1});
 ball(g,46,52,1.65,1,{flag:1,luz:1});
 /* farol de ámbar en la grúa de proa */rayos(g,55,28,3.6,6.6,8,'#ffcf5a',1);C(g,55,28,3,'#7a4a1a');C(g,55,28,2.2,'#ffb547');C(g,54.4,27.4,1,'#fff4d0')};
const ambar1b=g=>{/* su muelle bajo un costillar a la deriva */
 Q(g,6,22,48,6,90,24,H5,6);Q(g,6,22,48,6,90,24,H3,4);Q(g,6,20.6,48,4.6,90,22.6,H2,1.6);
 [10,22,34,46,58,70,82].forEach(x=>{const y0=14+Math.abs(x-48)*.2;C(g,x,y0+1,2.6,H4);C(g,x-.6,y0+.4,1.4,H2)});
 [[14,8],[28,4],[42,2],[56,2],[70,4],[84,8]].forEach(([x,dx])=>{const y0=15+Math.abs(x-48)*.2;hueso(g,x,y0+3,x+dx+8,52,x+dx-2,84-Math.abs(x-48)*.25,3.4)});
 R(g,8,48,80,3.4,MAD);R(g,8,48,80,1,'#8a6a4a');[16,32,48,64,80].forEach(x=>R(g,x,51,1.6,6,LCUE));
 R(g,20,40,10,8,LCUE);R(g,20,40,10,1.6,'#7a5a3a');R(g,23,43,3,3,LLAM);R(g,60,38,14,10,LB2);R(g,60,38,14,2,LB1);[62,66,70].forEach(x=>R(g,x,42,2,2.4,LLAM));
 [[12,46],[44,46],[86,46]].forEach(([x,y])=>{L(g,x,y,x,y-6,'#3a3e46',.8);C(g,x,y-7,1.8,'#ffb547');C(g,x-.4,y-7.4,.8,'#fff4d0')});
 L(g,40,51,40,62,'#8a8f98',.7);ball(g,50,70,1.05,1,{luz:1})};
const ambar1c=g=>{/* la boya de ámbar con la que marca la ruta de la migración */
 for(let i=0;i<5;i++){const y=74+i*4;g.strokeStyle=i%2?'#5a5e66':'#7a7e88';g.lineWidth=1.3;g.beginPath();g.ellipse(48+Math.sin(i)*1.2,y,1.6,2.2,0,0,7);g.stroke()}
 E(g,48,68,22,8,LB3);E(g,48,66,22,6.6,LB2);E(g,44,64.6,15,3,LB1);R(g,26,66,44,2,ROJ);[30,38,58,66].forEach(x=>C(g,x,69,1,'#24140c'));
 [[24,70,12,88],[72,70,84,88],[34,73,30,92],[62,73,66,92]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,MAD,1.2);PL(g,[[c-2,d-2],[c+(c<48?-1:1)*1.2,d+2.6],[c+2,d-2]],ACE)});
 PL(g,[[38,64],[42,34],[54,34],[58,64]],'#3e3436');PL(g,[[38,64],[42,34],[46,34],[44,64]],'#5e5456');L(g,41,60,55,40,'#2a2428',1);L(g,55,60,41,40,'#2a2428',1);R(g,38,46,20,1.4,'#2a2428');
 rayos(g,48,24,11,17,12,'#ffcf5a',1.2);
 R(g,39,15,18,18,'#3e3436');C(g,48,24,8,'#7a4a1a');C(g,48,24,6.6,'#ffb547');C(g,47,23,4.2,'#ffe08a');C(g,46,22,1.8,'#fff8e0');[42,48,54].forEach(x=>R(g,x-.7,16,1.4,16,'#2a2428'));
 PL(g,[[36,15],[48,6],[60,15]],LB2);PL(g,[[36,15],[48,6],[48,15]],LB1);L(g,48,6,48,1.6,'#9a9488',1);C(g,48,2.4,1.4,H2)};
const tobias1a=g=>{/* su chalupa vieja y remendada, con un arpón de hueso más largo que el barco */
 L(g,12,54,12,34,'#9a9488',1.8);C(g,12,33,2.6,'#ffb547');C(g,11.4,32.4,1.1,'#fff4d0');rayos(g,12,33,3.6,6,6,'#ffcf5a',.9);
 ball(g,40,60,1.75,1,{c:[LCUE,'#7a5434'],canon:0});
 [[14,58,8,5,'#8a6a4a'],[36,62,7,4,'#9a7a54'],[56,57,6,5,'#a8885c']].forEach(([x,y,w,h,c])=>{R(g,x,y,w,h,c);R(g,x,y,w,1,'#c8a878');[0,w-1.2].forEach(d=>{R(g,x+d+.2,y+1.4,1,1,'#2a1a10');R(g,x+d+.2,y+h-1.4,1,1,'#2a1a10')})});
 L(g,10,67,64,67,'#3a2a1a',1);for(let i=0;i<10;i++)PL(g,[[11+i*5.2,67],[13.2+i*5.2,73],[15.4+i*5.2,67]],H1);
 L(g,30,48,84,34,'#2a1810',5);L(g,30,48,84,34,MAD,3);L(g,30,47,84,33,'#8a6a48',1);PL(g,[[82,29],[95,34],[84,39.4]],H2);PL(g,[[82,29],[95,34],[84,34]],H1);PL(g,[[83,30],[78,24],[82,31.4]],H3);PL(g,[[83.6,38.4],[79,44],[83,37]],H3);
 R(g,26,44,8,7,HIE);R(g,26,44,8,1.4,'#6a7078');C(g,30,47.5,2,LCAB);
 Q(g,86,38,92,54,80,66,H2,1.2)};
const tobias1b=g=>{/* su puesto de vigía en lo alto de una costilla suelta */
 hueso(g,14,90,6,30,62,22,9);C(g,14,88,4.6,H4);C(g,13,87,2.4,H2);
 R(g,44,10,28,14,LCUE);R(g,44,10,28,2,'#7a5a3a');[48,54,60,66].forEach(x=>R(g,x,12,.8,12,'#3a2418'));R(g,52,15,6,5,'#24140c');R(g,53,16,4,3,LLAM);
 PL(g,[[40,11],[58,2],[76,11]],LB2);PL(g,[[40,11],[58,2],[58,11]],LB1);
 [[76,4],[80,6],[84,8]].forEach(([x,y])=>{L(g,x,y+22,x,y,MAD,1.2);PL(g,[[x-1.6,y+1],[x,y-4],[x+1.6,y+1]],H2)});R(g,74,20,12,2,'#3a2418');
 L(g,36,26,36,60,'#8a7a5a',1.3);L(g,41,26,41,60,'#8a7a5a',1.3);for(let y=30;y<60;y+=5)L(g,36,y,41,y,'#8a7a5a',1.2);
 ball(g,56,72,.85,1,{c:[LCUE,'#7a5434'],canon:0});L(g,38,60,46,68,'#c8b898',1.1);
 L(g,28,20,28,27,'#3a3e46',1.2);C(g,28,29,2.4,'#ffb547');C(g,27.4,28.4,1,'#fff4d0');rayos(g,28,29,3.4,5.8,6,'#ffcf5a',.9)};
const tobias1c=g=>{/* la mandíbula de un leviatán llena de arpones: cuarenta años de trofeos */
 const U=[16,12,8,94,88,94,80,12];
 for(let i=0;i<13;i++){const t=.1+i*.067,mt=1-t,x=mt*mt*mt*U[0]+3*mt*mt*t*U[2]+3*mt*t*t*U[4]+t*t*t*U[6],y=mt*mt*mt*U[1]+3*mt*mt*t*U[3]+3*mt*t*t*U[5]+t*t*t*U[7],nx=48-x,ny=-Math.max(0,y-58)*1.4,k=Math.hypot(nx,ny);
  const ux=nx/k,uy=ny/k;PL(g,[[x-uy*3,y+ux*3],[x+ux*13,y+uy*13],[x+uy*3,y-ux*3]],H1);PL(g,[[x-uy*3,y+ux*3],[x+ux*13,y+uy*13],[x+ux*4,y+uy*4]],H2)}
 BZ(g,U,H5,15);BZ(g,U,H4,12);BZ(g,U,H3,9);BZ(g,[14,11,6,90,86,90,78,11],H2,2.6);
 [[16,10],[80,10]].forEach(([x,y])=>{C(g,x,y,6.4,H4);C(g,x-1,y-1,4.6,H3);C(g,x-2,y-2,2,H2)});
 [[10,30,24,40,LB1],[86,36,70,44,ROJ],[18,62,32,58,LB1],[80,66,66,60,LB1],[40,86,46,72,ROJ],[60,88,56,74,LB1],[6,48,22,50,ROJ]].forEach(([a,b,c,d,cin])=>{L(g,a,b,c,d,MAD,1.6);
  const ang=Math.atan2(d-b,c-a);PL(g,[[c+Math.cos(ang)*4,d+Math.sin(ang)*4],[c+Math.cos(ang+2)*2,d+Math.sin(ang+2)*2],[c+Math.cos(ang-2)*2,d+Math.sin(ang-2)*2]],ACE);L(g,a+Math.cos(ang)*2,b+Math.sin(ang)*2,a+Math.cos(ang)*2-2,b+Math.sin(ang)*2+3,cin,1.2)});
 L(g,48,92,48,40,'#3a2418',3);L(g,48,92,48,40,MAD,1.8);PL(g,[[44,42],[48,28],[52,42]],H1);PL(g,[[44,42],[48,28],[48,42]],H2);PL(g,[[44.6,41],[41,46],[45.6,43]],H3);PL(g,[[51.4,41],[55,46],[50.4,43]],H3)};

/* ================= SECTOR 2 · el Contramaestre y la insignia de Ámbar ================= */
const contra2a=g=>{/* el asalto: balleneras enganchadas al templo de un leviatán dormido */
 lev(g,55,66,1.72,1,{ojo:'#3a5a6a'});
 R(g,32,46,32,5,H3);R(g,32,46,32,1.4,H2);[35,43,51,59].forEach(x=>R(g,x,34,3,12,'#5a4a6a'));R(g,34,32,28,3,VIO3);PL(g,[[30,32],[48,20],[66,32]],VIO2);PL(g,[[30,32],[48,20],[48,32]],'#8a7a9a');
 R(g,45,38,6,8,'#ffe3a0');R(g,46,39,4,6,'#fff6d8');[39,56].forEach(x=>R(g,x,37,2.4,4,VIO));C(g,48,17,1.6,VIO);
 [[60,26],[38,30],[64,42]].forEach(([x,y])=>{PL(g,[[x-3,y+2],[x-1.4,y-4],[x,y-1],[x+1.4,y-6],[x+3,y+2]],'#ff7a2a');PL(g,[[x-1.4,y+2],[x,y-2],[x+1.4,y+2]],'#ffd34d')});
 ball(g,16,16,.7,1);ball(g,82,12,.7,-1);
 L(g,33,11,36,34,'#c8b898',1.2);L(g,65,8,60,30,'#c8b898',1.2);L(g,24,22,32,46,'#c8b898',1.2);
 [[35,34],[60,30],[32,46]].forEach(([x,y])=>{L(g,x-2,y-1,x+2,y-1,ACE,1.2);L(g,x,y-1,x,y+1.4,ACE,1.2)})};
const contra2b=g=>{/* su barcaza de abordaje, con el escudo de omóplato y el ancla-garfio */
 R(g,4,36,4,8,'#ffb547');R(g,2.4,38,2,4,'#fff0c0');R(g,4,52,4,8,'#ffb547');R(g,2.4,54,2,4,'#fff0c0');
 PL(g,[[8,30],[64,30],[72,40],[72,62],[62,70],[10,70],[6,60],[6,36]],LB2);PL(g,[[8,30],[64,30],[69,36],[8,36]],LB1);
 [[14,40],[30,40],[46,40]].forEach(([x,y])=>{R(g,x,y,13,10,HIE);R(g,x,y,13,1.6,'#6a7078');[2,10].forEach(d=>{C(g,x+d,y+4,.8,'#8a8f98');C(g,x+d,y+8,.8,'#8a8f98')})});
 L(g,8,58,70,58,LB3,1);[14,24,34,44,54].forEach(x=>R(g,x,61,3,3,LLAM));
 R(g,16,18,22,12,'#5a4c3e');R(g,16,18,22,2,'#7a6a58');R(g,18,22,18,3,'#3a3e46');[19,23,27,31].forEach(x=>R(g,x,22.6,2,1.8,LLAM));
 [[42,30,46,14],[50,30,54,14]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#8a7a5a',1.3);L(g,a+4,b,c+4,d,'#8a7a5a',1.3);for(let k=0;k<4;k++)L(g,a+(c-a)*k/4,b+(d-b)*k/4,a+4+(c-a)*k/4,b+(d-b)*k/4,'#8a7a5a',1.2)});
 PL(g,[[66,24],[84,30],[90,48],[84,68],[66,74],[74,50]],H4);PL(g,[[67,26],[82,31],[87,46],[76,48]],H3);PL(g,[[68,27],[80,31],[76,38]],H2);[[72,36,84,40],[74,50,88,50],[72,62,84,62]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#7a7260',.8));
 L(g,60,30,76,10,HIE,2);L(g,76,10,84,14,HIE,1.4);for(let i=0;i<7;i++){g.strokeStyle=i%2?'#5a5e66':'#8a8f98';g.lineWidth=1;g.beginPath();g.ellipse(84.6,17+i*3.6,1.2,1.8,0,0,7);g.stroke()}
 L(g,85,41,85,88,HIE,2.2);C(g,85,40,2.2,HIE);Q(g,76,80,78,90,85,90,HIE,2.2);Q(g,94,80,92,90,85,90,HIE,2.2);PL(g,[[73,78],[76,76],[77,82]],ACE);PL(g,[[95,78],[92,76],[91.4,82]],ACE);L(g,80,48,90,48,HIE,1.6)};
const contra2c=g=>{/* el ancla clavada en el lomo de un leviatán dormido */
 E(g,48,74,44,15,H4);E(g,44,70,38,10,H3);E(g,40,66,24,4,H2);PL(g,[[6,72],[0,62],[2,74],[0,86],[8,78]],H4);E(g,88,76,6,8,H4);C(g,90,74,1.4,'#3a5a6a');
 for(let i=0;i<8;i++){const x=14+i*9;PL(g,[[x-2,64+Math.abs(x-48)*.12],[x,58+Math.abs(x-48)*.12],[x+2,64+Math.abs(x-48)*.12]],H2)}
 [[60,66,70,70],[60,66,64,74],[60,66,52,72],[60,66,68,62]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#5e5848',1));
 [[14,64],[22,61],[30,59]].forEach(([x,y])=>{R(g,x,y-6,5,6,VIO3);PL(g,[[x-1,y-6],[x+2.5,y-10],[x+6,y-6]],VIO2);R(g,x+1.6,y-4.6,1.8,3,VIO)});
 L(g,60,66,52,22,HIE2,7);L(g,60,66,52,22,HIE,5);L(g,58,62,50.6,24,'#6a7078',1.4);L(g,42,32,62,35,HIE2,5);L(g,42,32,62,35,HIE,3.4);
 Q(g,44,58,56,78,72,64,HIE2,6);Q(g,44,58,56,78,72,64,HIE,4.4);PL(g,[[39,52],[44,64],[49,58]],ACE);PL(g,[[78,58],[72,70],[67,62]],ACE);
 g.strokeStyle=HIE;g.lineWidth=3.4;g.beginPath();g.arc(51,17,5,0,7);g.stroke();
 for(let i=0;i<8;i++){const x=55+i*4.6,y=14-i*1.4-Math.sin(i*.5)*1.2;g.strokeStyle=i%2?'#5a5e66':'#8a8f98';g.lineWidth=1.3;g.beginPath();g.ellipse(x,y,2.2,1.4,-.3,0,7);g.stroke()}};
const insig2a=g=>{/* la insignia: más grande que una ballenera, con castillo de dos pisos, tres cañones arponeros y el emblema rojo en la proa */
 [[44,'#ffb547'],[58,'#ffb547']].forEach(([y,c])=>{R(g,2,y,5,6,c);R(g,1,y+1.6,2,2.8,'#fff0c0')});
 PL(g,[[6,40],[72,40],[94,52],[80,68],[12,70],[6,62]],LB3);PL(g,[[7,41],[72,41],[92,52],[78,66],[13,68],[7,61]],LB2);PL(g,[[7,41],[72,41],[84,47],[7,47]],LB1);
 L(g,8,58,86,58,LB3,1.2);[12,20,28,36,44,52,60,68].forEach(x=>R(g,x,61,3,2.4,LLAM));
 R(g,14,22,30,18,'#5a4c3e');R(g,14,22,30,2,'#7a6a58');R(g,17,26,24,3,'#3a3e46');[18,22,26,30,34,38].forEach(x=>R(g,x,26.6,2,1.8,LLAM));
 R(g,20,10,18,12,'#4a3e34');R(g,20,10,18,1.8,'#6a5a48');R(g,22,14,14,3,'#3a3e46');[23,27,31].forEach(x=>R(g,x,14.6,2.4,1.8,'#ffe08a'));
 L(g,29,10,29,2,'#9a9488',1.2);PL(g,[[29,2],[40,4],[37,6],[29,7]],ROJ);C(g,33.6,4.6,1,H2);
 [[48,36,-.3],[62,36,-.2],[74,40,-.15]].forEach(([x,y,a])=>{R(g,x-3,y,7,4,HIE);R(g,x-3,y,7,1,'#6a7078');L(g,x,y+1.6,x+Math.cos(a)*12,y+1.6+Math.sin(a)*12,ACE,1.6)});
 C(g,56,46,2.8,LCAB);C(g,56,46,1.2,HIE2);
 C(g,80,54,6,'#3a1a10');C(g,80,54,5,ROJ);C(g,80,54,2.8,LLAM);C(g,79.2,53.2,1.1,'#fff4d0');
 const caza=(x,y)=>{PL(g,[[x+8,y],[x-5,y-5],[x-3,y],[x-5,y+5]],LB2);PL(g,[[x+8,y],[x-5,y-5],[x-3,y]],LB1);R(g,x-7,y-1,2.4,2,'#ffb547');C(g,x+2,y,1,'#9ff0ff')};
 caza(62,14);caza(78,24);caza(30,84)};
const insig2b=g=>{/* el muelle del Comprador: hecho con huesos de leviatán, la insignia amarrada */
 hueso(g,12,92,4,40,22,6,5);hueso(g,84,92,92,40,74,6,5);Q(g,18,10,48,0,78,10,H5,6.4);Q(g,18,10,48,0,78,10,H3,4.6);Q(g,18,8.6,48,-1.4,78,8.6,H2,1.6);
 R(g,34,8,28,10,'#1e1a24');R(g,34,8,28,1.4,ORO);[[41,13],[55,13]].forEach(([x,y])=>{C(g,x,y,3.4,'#2a2214');C(g,x,y,2.4,'#fff4c0');C(g,x,y,1.1,'#ffffff');rayos(g,x,y,4,6.4,8,'#ffe9a0',.9)});
 ball(g,48,46,1.15,1,{luz:1});L(g,22,42,30,46,'#c8b898',.7);L(g,76,40,70,44,'#c8b898',.7);
 R(g,18,72,60,4,MAD);R(g,18,72,60,1.2,'#8a6a4a');[22,74].forEach(x=>R(g,x,76,2,12,LCUE));
 [[28,64,8,'#8a5a2a'],[38,66,6,'#a8743a'],[56,64,8,'#8a5a2a'],[66,66,6,'#a8743a']].forEach(([x,y,w,c])=>{R(g,x,y,w,72-y,c);L(g,x,y,x+w,72,'rgba(0,0,0,.35)',.7)});
 E(g,48,70,6,2.4,H3);PL(g,[[42,70],[38,66],[44,68]],H2);PL(g,[[54,70],[58,66],[52,68]],H2);[[30,63],[59,63]].forEach(([x,y])=>{C(g,x+2,y,1.4,ORO2)})};
const insig2c=g=>{/* el bloqueo: boyas-mina erizadas de arpones, unidas por cable, con la bandera de Ámbar */
 const B=[[10,76],[28,62],[48,50],[68,40],[86,30]];
 for(let i=0;i<B.length-1;i++)Q(g,B[i][0],B[i][1],(B[i][0]+B[i+1][0])/2,(B[i][1]+B[i+1][1])/2+6,B[i+1][0],B[i+1][1],'#8a7a5a',1.6);
 B.forEach(([x,y],i)=>{const r=i===2?8:5;for(let k=0;k<8;k++){const a=k/8*6.283+.2;L(g,x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(a)*(r+4),y+Math.sin(a)*(r+4),MAD,1);C(g,x+Math.cos(a)*(r+4.4),y+Math.sin(a)*(r+4.4),1,ACE)}
  C(g,x,y,r,LB3);C(g,x-r*.15,y-r*.15,r*.85,LB2);C(g,x-r*.35,y-r*.35,r*.4,LB1);R(g,x-r,y-.6,r*2,1.2,'#3a1a10');C(g,x+r*.2,y+r*.3,r*.22,'#ff4d4d')});
 L(g,48,42,48,14,'#9a9488',1.4);PL(g,[[48,14],[70,18],[64,22],[70,27],[48,26]],ROJ);PL(g,[[48,14],[70,18],[66,20],[48,19]],'#c84a3a');
 PL(g,[[52,22],[56,18.6],[62,18.6],[66,22]],'#2a2420');R(g,55,17,6,2.4,'#2a2420');C(g,58.6,17.8,.9,H2)};

/* ================= SECTOR 3 · las Fauces y la capitana Ámbar, otra vez ================= */
const fauces3a=g=>{/* las Fauces de frente: boca de cuchillas abierta y el horno al fondo */
 [18,32,58,72].forEach(x=>{R(g,x,4,7,6,'#2e3036');R(g,x+1.4,4.4,4.2,2,'#ffb547')});
 L(g,8,30,3,58,HIE,2.6);L(g,88,30,93,58,'#3e4248',2.6);PL(g,[[3,58],[1,66],[5,62]],ACE);PL(g,[[3,58],[7,66],[8,60]],ACE);PL(g,[[93,58],[95,66],[91,62]],ACE);PL(g,[[93,58],[89,66],[88,60]],ACE);
 PL(g,[[12,9],[84,9],[90,18],[90,42],[78,50],[18,50],[6,42],[6,18]],'#5a5048');PL(g,[[48,9],[84,9],[90,18],[90,42],[78,50],[48,50]],'#4c443e');PL(g,[[12,9],[84,9],[86,12],[10,12]],'#7a7066');
 for(let i=0;i<9;i++)L(g,10+i*9,46,13+i*9,49,LB1,1.6);
 R(g,38,14,20,9,'#3a3e46');R(g,40,16.4,16,2.6,'#9ad8f0');[41,44,47,50,53].forEach(x=>R(g,x,16.8,1.2,.8,'#ffe0a0'));
 [[18,24],[78,24]].forEach(([x,y])=>{E(g,x,y,6,4.4,'#3a2420');E(g,x,y,4,2.8,'#ff9a3c');E(g,x-1,y-1,1.6,1,'#fff0a0')});
 [[14,36],[82,36],[32,34],[64,34]].forEach(([x,y])=>{C(g,x,y,3.6,HIE2);C(g,x,y,2.4,HIE);R(g,x-.6,y+1,1.2,5,ACE);C(g,x,y,.9,'#ff5a3a')});
 E(g,48,66,13,11,'#3a1a10');E(g,48,66,9.4,7.6,'#ff6a2a');E(g,48,66,6,4.8,'#ffb547');E(g,48,66,3,2.4,'#fff4c0');[42,48,54].forEach(x=>R(g,x-.6,58,1.2,16,'#5a2a1a'));
 PL(g,[[16,46],[42,50],[38,78],[24,74],[12,60]],HIE);PL(g,[[16,46],[42,50],[40,58],[14,52]],'#6a7078');PL(g,[[80,46],[54,50],[58,78],[72,74],[84,60]],'#3e4248');
 for(let i=0;i<5;i++){PL(g,[[40-i*3.6,52+i*5],[45-i*3.2,54+i*5],[40.4-i*3.6,56.4+i*5]],H1);PL(g,[[56+i*3.6,52+i*5],[51+i*3.2,54+i*5],[55.6+i*3.6,56.4+i*5]],H1)}
 [[36,78],[60,78]].forEach(([x,y])=>{PL(g,[[x-3,y],[x,y+12],[x+3,y]],H2)})};
const fauces3b=g=>{/* despiezando un leviatán: la factoría de perfil, con grúas y chimeneas */
 [[22,8,5],[28,4,4],[34,6,3],[60,6,4.6],[66,2,3.4]].forEach(([x,y,r])=>{C(g,x,y,r,'#4a4448');C(g,x-r*.3,y-r*.3,r*.55,'#6a6468')});
 R(g,22,12,7,12,'#3a3438');R(g,22,12,7,2,ROJ);R(g,58,10,7,14,'#3a3438');R(g,58,10,7,2,ROJ);
 R(g,2,26,4,10,'#ffb547');R(g,0.6,28,2,6,'#fff0c0');
 PL(g,[[6,22],[80,22],[92,30],[88,42],[8,44]],'#5a5048');PL(g,[[6,22],[80,22],[86,26],[6,27]],'#7a7066');for(let i=0;i<9;i++)L(g,10+i*9,40,13+i*9,43,LB1,1.6);
 [12,20,28,36,44,52,60,68,76].forEach(x=>R(g,x,31,3,3,LLAM));E(g,84,34,3,3,'#3a1a10');E(g,84,34,2,2,'#ff9a3c');
 L(g,30,44,22,58,HIE,2.4);L(g,64,44,74,58,HIE,2.4);L(g,22,58,30,66,'#8a8f98',1);L(g,74,58,66,66,'#8a8f98',1);
 lev(g,48,76,1.4,1,{ojos:0,sinMarcas:1});[[34,70,34,84],[46,68,46,86],[58,70,58,84]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#7a3a34',1.4));
 PL(g,[[26,64],[34,62],[36,68],[28,70]],H3);PL(g,[[62,64],[70,64],[70,70],[63,70]],H3);R(g,28,62,4,1.4,'#7a3a34');R(g,64,62,4,1.4,'#7a3a34');C(g,67.4,74,1.4,'#3a3a40')};
const fauces3c=g=>{/* el horno: su corazón de fuego y su punto débil */
 C(g,48,48,42,HIE2);C(g,48,48,39,HIE);C(g,46,46,36,'#5a5e66');
 for(let i=0;i<16;i++){const a=i/16*6.283;C(g,48+Math.cos(a)*38,48+Math.sin(a)*38,1.3,'#8a8f98')}
 C(g,48,48,30,'#2a1410');C(g,48,48,27,'#7a2a10');C(g,48,50,22,'#c84a1a');C(g,48,52,16,'#ff7a2a');C(g,48,54,10,'#ffb547');C(g,48,56,5,'#fff0b0');
 for(let i=0;i<14;i++){const a=i/14*6.283;PL(g,[[48+Math.cos(a-.16)*31,48+Math.sin(a-.16)*31],[48+Math.cos(a)*22,48+Math.sin(a)*22],[48+Math.cos(a+.16)*31,48+Math.sin(a+.16)*31]],i%2?ACE:H1)}
 [-12,0,12].forEach(d=>{R(g,48+d-1.2,22,2.4,52,'#3a1a10');R(g,48+d-.4,22,.8,52,'#5a2a1a')});R(g,22,47,52,2.4,'#3a1a10');
 [[30,30],[64,34],[40,66]].forEach(([x,y])=>{R(g,x,y,1.4,1.4,'#fff0b0')});A(g,48,48,40,3.6,4.8,'#8a8f98',1.4)};
const ambar3a=g=>{/* a la caza: dos balleneras arponean a un leviatán de la manada */
 lev(g,36,60,1.55,1);
 [[44,56],[58,60],[30,54]].forEach(([x,y])=>{L(g,x,y,x+3,y-5,MAD,1.2);C(g,x+3,y-5,.9,ACE)});
 ball(g,76,22,.78,-1,{luz:1});ball(g,78,84,.78,-1,{luz:1,flag:1});
 Q(g,59,17.6,52,36,47,51,'#e8d8a8',1.3);Q(g,61,79.6,62,70,61,55,'#e8d8a8',1.3);Q(g,59,17.6,40,30,33,49,'#e8d8a8',1.3);
 [[12,40],[20,80],[86,48]].forEach(([x,y])=>{R(g,x,y,1.4,1.4,'#9fe8ff')})};
const ambar3b=g=>{/* la cubierta: su ballenera vista desde arriba, con su emblema pintado */
 PL(g,[[6,30],[66,24],[92,48],[66,72],[6,66]],LB3);PL(g,[[9,32],[65,27],[88,48],[65,69],[9,64]],'#8a6a4a');
 for(let y=36;y<64;y+=5)L(g,10,y,80-Math.abs(y-48)*1.2,y,'#6b4a30',.8);
 R(g,1,36,6,6,'#ffb547');R(g,1,54,6,6,'#ffb547');
 PL(g,[[18,52],[38,46],[58,52],[52,57],[38,54],[24,57]],'#1e1a18');PL(g,[[26,50],[29,36],[38,32],[47,36],[50,50]],'#2a2420');PL(g,[[26,50],[29,36],[38,32],[38,50]],'#3e3632');R(g,27,45,22,3.4,ROJ);R(g,27,45,22,1,'#d85a4a');E(g,38,40,3,2,H1);C(g,35.4,40,1.4,H1);C(g,40.6,40,1.4,H1);
 [[16,30],[16,62],[58,30],[58,62]].forEach(([x,y])=>{C(g,x,y,3,LCAB);C(g,x,y,1.2,HIE2)});
 R(g,74,44,8,8,HIE);C(g,78,48,2.4,'#6a7078');L(g,78,48,94,48,ACE,1.8);PL(g,[[91,45],[95,48],[91,51]],ACE);
 R(g,58,42,6,12,'#5a4c3e');R(g,59,44,4,8,'#3a3e46');[[12,46],[12,50]].forEach(([x,y])=>R(g,x,y,3,2,'#24140c'))};
const ambar3c=g=>{/* su lanza clavada en un témpano, en la estela de la manada */
 [[4,80,40,62,92,70],[10,90,50,74,94,82],[2,68,30,56,60,58]].forEach(([a,b,c,d,e,f])=>Q(g,a,b,c,d,e,f,'#3a6a88',1));
 [[14,78],[30,68],[52,72],[70,64],[84,78],[40,86]].forEach(([x,y])=>{C(g,x,y,1,OJO)});
 PL(g,[[16,70],[26,52],[48,46],[70,52],[80,68],[64,84],[30,84]],'#4a6a88');PL(g,[[18,69],[27,53],[48,47],[69,53],[50,64],[30,66]],'#b8d8ea');PL(g,[[27,53],[48,47],[44,56]],'#e0f4ff');PL(g,[[50,64],[69,53],[78,68],[62,82]],'#7aa0bc');PL(g,[[30,66],[50,64],[62,82],[32,82]],'#9ac0d8');L(g,30,66,50,64,'#e0f4ff',.8);
 L(g,34,64,64,10,'#3a2418',3);L(g,34,64,64,10,MAD,1.8);PL(g,[[62,14],[70,2],[67,15]],H2);PL(g,[[62,14],[70,2],[65,10]],H1);
 PL(g,[[58,20],[80,26],[74,30],[84,38],[60,32]],ROJ);PL(g,[[58,20],[80,26],[76,28],[59,25]],'#c84a3a');
 L(g,50,37,50,43,'#3a3e46',1.2);C(g,50,45,2.6,'#ffb547');C(g,49.4,44.4,1.1,'#fff4d0');rayos(g,50,45,3.6,6,6,'#ffcf5a',.9)};

/* ================= SECTOR 4 · el Leviatán Anciano y Ojo Rojo reconstruido ================= */
const anciano4a=g=>{/* el Anciano visto desde arriba: coraza de hueso, cristales azules, cuatro ojos y cien arpones */
 T(g,-1,4,1,1,()=>{
  PL(g,[[50,12],[30,0],[34,8],[50,18],[66,8],[70,0]],H4);
  PL(g,[[28,32],[4,40],[8,50],[30,42]],H4);PL(g,[[72,32],[96,40],[92,50],[70,42]],'#857c66');
  PL(g,[[50,10],[66,16],[76,32],[74,48],[66,58],[50,62],[34,58],[26,48],[24,32],[34,16]],H3);PL(g,[[50,10],[66,16],[76,32],[74,48],[66,58],[50,62]],'#9a917a');
  PL(g,[[36,52],[64,52],[66,62],[58,71],[50,73],[42,71],[34,62]],H2);PL(g,[[50,52],[64,52],[66,62],[58,71],[50,73]],H3);
  for(let i=0;i<6;i++)PL(g,[[46,14+i*6.4],[50,11+i*6.4],[54,14+i*6.4],[50,17.6+i*6.4]],H1);
  for(let i=0;i<4;i++){E(g,38,22+i*8,3.4,2,H2);E(g,62,22+i*8,3.4,2,'#c9c1aa')}
  [[30,30],[70,36],[34,46],[66,22]].forEach(([x,y])=>{PL(g,[[x-2.4,y+3],[x-3,y-1],[x,y-5],[x+3,y-1],[x+2.4,y+3]],'#3a98c0');PL(g,[[x-3,y-1],[x,y-5],[x,y+3],[x-2.4,y+3]],'#5ac8e8');C(g,x-.8,y-1.6,.9,'#e8fbff')});
  [[42,60,2],[58,60,2],[45,65,1.4],[55,65,1.4]].forEach(([x,y,r])=>{C(g,x,y,r+.8,'#14202a');C(g,x,y,r,OJO)});R(g,40,69,20,2,'#5a4030');
  [[22,30,32,36],[78,46,68,50],[36,50,28,58],[58,26,66,18],[44,36,36,30]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,HIE,1.4);L(g,a,b,a-(c-a)*.3,b-(d-b)*.3,'#8a7a5a',.6)});
  L(g,60,40,72,28,ORO,1.8);PL(g,[[71,26],[75,24],[73,29]],ORO2);C(g,60,40,1.2,ORO2)})};
const anciano4b=g=>{/* el corazón del Anciano, con el arpón de oro del Comprador clavado */
 [[10,6,-6,48,10,90],[86,6,102,48,86,90]].forEach(([a,b,c,d,e,f])=>hueso(g,a,b,c,d,e,f,4.4));
 [[18,20,6,48,18,76],[78,20,90,48,78,76]].forEach(([a,b,c,d,e,f])=>hueso(g,a,b,c,d,e,f,3));
 E(g,50,52,26,23,'#4a1a24');E(g,48,50,24,21,'#7a3a44');E(g,44,45,15,12,'#9a4a56');E(g,40,40,6,4,'#c86a7a');
 for(let i=0;i<6;i++){const a=i*1.05+.3;Q(g,50+Math.cos(a)*10,50+Math.sin(a)*8,50+Math.cos(a+.3)*18,50+Math.sin(a+.3)*16,50+Math.cos(a)*26,50+Math.sin(a)*22,'#4a1a24',1.6)}
 [[34,18,30,30],[66,18,62,30],[50,14,50,28]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#5a2a34',4);L(g,a,b,c,d,'#7a3a44',2.4)});
 L(g,12,12,62,62,'#5a4010',4.4);L(g,12,12,62,62,ORO,3);L(g,12,11,61,60,'#fff0b0',.8);PL(g,[[58,54],[74,70],[62,62]],'#e0c060');PL(g,[[66,58],[74,70],[58,66]],ORO);
 PL(g,[[6,4],[16,6],[8,16]],'#8a6a2a');[[24,24,2.6],[36,36,1.8]].forEach(([x,y,r])=>{C(g,x,y,r,ORO2);C(g,x-.5,y-.5,r*.4,'#ffffff')})};
const anciano4c=g=>{/* el trono de huesos: un corro de colmillos gigantes con una luz azul en medio */
 const P=[[48,16,.6],[26,22,.7],[70,22,.7],[12,40,.85],[84,40,.85],[22,62,1],[74,62,1]];
 const colm=(x,y,k)=>{PL(g,[[x-6*k,y+14*k],[x-5*k,y-4*k],[x+1*k,y-16*k],[x+4*k,y-2*k],[x+6*k,y+14*k]],H4);PL(g,[[x-5*k,y+14*k],[x-4*k,y-4*k],[x+1*k,y-15*k],[x,y+14*k]],H3);L(g,x-3*k,y-2*k,x,y-12*k,H2,1.2*k)};
 E(g,48,52,40,16,'#2a2a30');E(g,48,52,32,12,'#1a2a38');
 P.slice(0,5).forEach(([x,y,k])=>colm(x,y+8,k));
 [[48,50,6],[42,54,4],[55,53,4.4]].forEach(([x,y,r])=>{PL(g,[[x-r*.7,y+r],[x-r*.8,y-r*.3],[x,y-r*1.8],[x+r*.8,y-r*.3],[x+r*.7,y+r]],'#3a98c0');PL(g,[[x-r*.8,y-r*.3],[x,y-r*1.8],[x,y+r],[x-r*.7,y+r]],'#5ac8e8');C(g,x-r*.2,y-r*.5,r*.25,'#e8fbff')});
 rayos(g,48,46,12,18,10,'#7fe3ff',.9);
 P.slice(5).forEach(([x,y,k])=>colm(x,y+8,k));craneo(g,48,82,.7,1,{ojo:OJO})};
/* el buque de Ojo Rojo (de juego/js/carta.js), para remendarlo */
const BUQUE=g=>{g.globalAlpha=.5;PL(g,[[2,44],[12,40],[12,58],[2,54]],'#ff9a3c');g.globalAlpha=1;R(g,8,41,6,6,'#ffb547');R(g,8,51,6,6,'#ffb547');R(g,6,43,3,2,'#fff0c0');R(g,6,53,3,2,'#fff0c0');
 PL(g,[[12,36],[24,28],[70,28],[86,40],[90,49],[86,58],[70,68],[24,68],[12,62]],'#4a141a');PL(g,[[16,38],[26,32],[68,32],[82,42],[85,49],[82,56],[68,64],[26,64],[16,60]],'#7a2a30');PL(g,[[16,38],[26,32],[68,32],[82,42],[84,46],[16,46]],'#9a3a3e');
 [28,40,52,64].forEach(x=>L(g,x,33,x,63,'#5a1a20',1));L(g,18,52,82,52,'#5a1a20',1);
 [24,32,40,48,56,64].forEach(x=>{R(g,x,55,3,3,'#2a0a0e');R(g,x+.5,55.5,2,2,'#ffb547')});
 R(g,30,18,22,12,'#3a1014');R(g,30,18,22,2,'#5a2026');[33,38,43,48].forEach(x=>R(g,x,22,3,3,'#ffd34d'));R(g,38,8,8,10,'#4a1a20');R(g,39,11,6,2,'#ff6a4a');L(g,42,0,42,8,'#9a9488',1.4);PL(g,[[42,1],[54,4],[42,8]],'#14080a');R(g,46,3,3,2,'#e8e0d0');
 [[24,26],[58,26]].forEach(([x,y])=>{R(g,x,y,8,4,'#3a3038');L(g,x+4,y,x+12,y-5,'#8a8090',2)});[[30,70],[58,70]].forEach(([x,y])=>{R(g,x,y-2,8,4,'#3a3038');L(g,x+4,y+2,x+12,y+7,'#8a8090',2)});
 C(g,86,49,9,'#2a0608');C(g,86,49,7,'#8a1018');C(g,86,49,5,'#ff3030');C(g,87,48,2.6,'#ff9a8a');C(g,88,47,1.2,'#ffffff');A(g,86,49,9,-1.2,1.2,'#5a2026',2)};
const ojorec4a=g=>{/* su buque de Kessa, reconstruido por el Comprador: placas de metal, el ojo medio tapado y un garfio de grúa */
 BUQUE(g);
 [[[18,38],[30,32],[40,32],[38,46],[18,46]],[[52,46],[66,46],[70,58],[54,62]],[[24,56],[36,56],[34,64],[22,62]]].forEach(p=>{PL(g,p,'#6a6e76');PL(g,p.slice(0,3).concat([[p[1][0],p[1][1]+3]]),'#8a8f98');p.forEach(([x,y])=>C(g,x+(x<48?2:-2),y+(y<48?2:-2),.8,'#c8cfd8'))});
 PL(g,[[78,38],[92,44],[93,49],[78,49]],'#6a6e76');PL(g,[[78,38],[92,44],[92,46],[78,42]],'#8a8f98');[[82,42],[88,45]].forEach(([x,y])=>C(g,x,y,.8,'#c8cfd8'));
 L(g,62,30,74,10,HIE,2.4);L(g,74,10,82,12,HIE,1.6);for(let i=0;i<5;i++){g.strokeStyle=i%2?'#5a5e66':'#8a8f98';g.lineWidth=1;g.beginPath();g.ellipse(82.6,15+i*3.4,1.1,1.7,0,0,7);g.stroke()}
 Q(g,80,32,79,38,84,38,ACE,2);Q(g,86,32,87,38,84,38,ACE,2);L(g,83,30,83,34,ACE,2)};
const ojorec4b=g=>{/* el taller del Comprador, donde lo reconstruyeron: brazos de grúa y los dos puntos de luz */
 PL(g,[[20,14],[76,14],[90,34],[90,62],[76,82],[20,82],[6,62],[6,34]],'#1e1a24');PL(g,[[20,14],[76,14],[82,22],[14,22]],'#3a3444');PL(g,[[8,34],[20,16],[22,20],[12,36]],'#2e2836');
 [[20,14,76,14],[6,62,20,82],[90,62,76,82]].forEach(([a,b,c,d])=>L(g,a,b,c,d,ORO,1.2));
 [[38,30],[58,30]].forEach(([x,y])=>{C(g,x,y,4,'#2a2214');C(g,x,y,2.6,'#fff4c0');C(g,x-.6,y-.6,1.2,'#ffffff');rayos(g,x,y,4.6,7,8,'#ffe9a0',.6)});
 R(g,28,52,40,22,'#0e0c12');R(g,30,54,36,18,'#2a1418');E(g,48,66,12,4,'#4a2a30');
 L(g,22,40,34,50,HIE,2.4);L(g,34,50,42,58,HIE,1.6);L(g,74,40,62,50,HIE,2.4);L(g,62,50,54,58,HIE,1.6);[[42,58],[54,58]].forEach(([x,y])=>{L(g,x,y,x+(x<48?2:-2),y+3,ACE,1)});
 C(g,48,62,5,'#6a6e76');C(g,47,61,3.4,'#8a8f98');C(g,49.6,61.6,1.8,'#ff4d6d');C(g,49.2,61.2,.7,'#ffffff');
 [[12,48],[84,48]].forEach(([x,y])=>{R(g,x-2,y-6,4,12,'#3a3444');R(g,x-1,y-4,2,2,'#ff4d6d')});
 L(g,48,82,48,92,HIE,1.6);C(g,48,92,2,'#ff4d6d')};
const ojorec4c=g=>{/* su garfio de grúa clavado en un cráneo de leviatán, que arrastra como escudo */
 craneo(g,46,62,2.1,1,{ojo:'#ff4d6d',boca:'#2a1418'});
 for(let i=0;i<9;i++){const x=24-i*2,y=34-i*3.4;g.strokeStyle=i%2?'#5a5e66':'#8a8f98';g.lineWidth=1.3;g.beginPath();g.ellipse(x,y,1.4,2.2,.5,0,7);g.stroke()}
 L(g,26,36,30,42,HIE,2.6);Q(g,30,42,40,46,38,40,ACE,2.6);PL(g,[[36,36],[40,40],[37,42]],ACE);
 PL(g,[[2,4],[18,2],[22,6],[18,10],[2,8]],'#7a2a30');PL(g,[[2,4],[18,2],[20,4],[2,6]],'#9a3a3e');C(g,20,6,2,'#ff3030');R(g,0,4,2,4,'#ffb547');
 [[64,48],[76,56],[54,70]].forEach(([x,y])=>{L(g,x-3,y,x+3,y,'#ff4d6d',.7)});E(g,80,82,6,2,'#5a1a20')};

/* ================= DESTINOS PROPIOS (diseño 48) ================= */
const temploA=g=>{/* sobre el lomo de un leviatán dormido */
 E(g,24,37,22,7,H4);E(g,22,35,19,5,H3);E(g,18,33,10,2,H2);PL(g,[[2,37],[-2,32],[0,40]],H4);C(g,42,37,1,'#3a5a6a');
 R(g,13,29,22,4,H3);R(g,13,29,22,1,H2);[15,21,27,32].forEach(x=>R(g,x,19,2,10,VIO3));R(g,14,18,20,2.4,VIO3);PL(g,[[11,18],[24,8],[37,18]],VIO2);PL(g,[[11,18],[24,8],[24,18]],'#8a7a9a');
 R(g,22,21,4,8,'#ffe3a0');R(g,22.6,22,2.8,6,'#fff6d8');R(g,17.4,22,1.8,3,VIO);R(g,28.8,22,1.8,3,VIO);L(g,24,8,24,4,ORO,1);C(g,24,3.4,1.6,VIO);C(g,23.6,3,.6,'#ffffff')};
const temploB=g=>{/* dentro de un cráneo de leviatán, con luz violeta en las cuencas */
 PL(g,[[4,30],[8,14],[20,6],[34,6],[44,14],[46,30],[38,40],[10,40]],H4);PL(g,[[6,28],[9,14],[20,7],[34,7],[42,14],[26,18],[8,30]],H3);
 E(g,15,20,5,4.4,'#2a2232');E(g,33,20,5,4.4,'#2a2232');E(g,15,21,3,2.6,VIO);E(g,33,21,3,2.6,VIO);C(g,14,20,1,'#ffffff');C(g,32,20,1,'#ffffff');
 R(g,16,30,16,10,'#2a2232');PL(g,[[16,30],[24,25],[32,30]],'#2a2232');R(g,21,32,6,8,'#ffe3a0');R(g,22,33,4,7,'#fff6d8');
 for(let i=0;i<5;i++){PL(g,[[8+i*2,36],[9+i*2,41],[10+i*2,36]],H1);PL(g,[[34+i*2,36],[35+i*2,41],[36+i*2,36]],H1)}
 L(g,24,6,24,1,ORO,1);C(g,24,1.6,1.3,VIO)};
const manadaA=g=>{/* un leviatán grande con su cría */
 lev(g,27,20,.9,1);lev(g,30,38,.42,1,{c:[H3,H2,H1,H4]});Q(g,6,44,20,47,40,44,'#3a6a88',.9)};
const manadaB=g=>{/* la manada en fila, cantando */
 lev(g,32,11,.5,1);lev(g,30,24,.62,1);lev(g,24,38,.5,1);
 [[40,6],[44,8],[42,30],[46,32]].forEach(([x,y],i)=>A(g,x-2,y+4,3+i%2*2,-.9,.9,'#7fe3ff',.8))};
const restosA=g=>{/* el cadáver abierto: costillas al aire y algo azul que brilla dentro */
 E(g,24,26,18,8,'#3a3430');C(g,22,26,3,'#3a98c0');C(g,22,26,1.8,OJO);C(g,21.4,25.4,.7,'#ffffff');
 Q(g,4,20,24,14,40,20,H4,3);Q(g,4,19,24,13,40,19,H2,1.2);
 for(let i=0;i<6;i++){const x=8+i*5.4;Q(g,x,18,x+5,26,x+1,36,H3,2);Q(g,x-.4,18,x+4.4,25,x+.6,34,H2,.8)}
 E(g,41,24,6,5,H4);E(g,40.4,22.6,4.6,3,H2);PL(g,[[42,27],[48,30],[40,31]],H4);C(g,42,22,1.1,'#2a2620');L(g,2,40,10,38,H4,1.4);R(g,30,38,2,2,H4)};
const restosB=g=>{/* un cráneo enorme con la boca abierta; dentro brilla algo azul */
 craneo(g,25,26,1.05,1,{boca:'#14303a'});C(g,30,31,3,'#3a98c0');C(g,30,31,1.8,OJO);C(g,29.4,30.4,.7,'#ffffff');
 PL(g,[[46,34],[40,30.6],[40,37.4]],'#8a94a4');R(g,46,33,2,2,'#ffb547')};

/* ================= DESTINOS DE SIEMPRE ADAPTADOS (diseño 48) ================= */
const baseFact=g=>{/* factoría ballenera montada sobre un cadáver de leviatán */
 E(g,24,36,21,7,H4);E(g,22,34,18,4.6,H3);for(let i=0;i<5;i++)Q(g,10+i*6,34,12+i*6,40,10+i*6,43,H2,1.4);PL(g,[[3,36],[-1,31],[0,41]],H4);
 R(g,10,18,22,14,'#5a5048');R(g,10,18,22,2,'#7a7066');[12,16,20,24,28].forEach(x=>R(g,x,22,2,2,LLAM));R(g,14,27,12,3,'#3a1a10');R(g,15,27.6,10,1.6,'#ff7a2a');
 R(g,13,8,4,10,'#3a3438');R(g,13,8,4,1.4,ROJ);R(g,22,11,3,7,'#3a3438');C(g,15,5,3,'#4a4448');C(g,13,2.6,2,'#5e5858');C(g,24,8,2,'#4a4448');
 L(g,32,20,42,8,HIE,1.6);L(g,42,8,44,24,'#8a8f98',.8);R(g,43,24,2.4,2,ACE);R(g,36,26,6,6,'#7a3a34');R(g,36,26,6,1.4,'#9a5a4a');
 [[8,18],[33,19]].forEach(([x,y])=>R(g,x,y,2,1.6,'#ff4d6d'))};
const mercBall=g=>{/* ballenera de carga, remolcando un hueso */
 Q(g,6,26,10,36,10,40,'#c8b898',.8);E(g,10,42,7,3,H4);E(g,9,41.4,5.6,1.8,H2);C(g,3.6,42,2,H3);C(g,16.4,42,2,H3);
 ball(g,25,24,.86,1,{luz:1})};
const pecioHue=g=>{/* una ballenera partida, enganchada entre costillas */
 hueso(g,6,6,2,30,14,44,2.6);hueso(g,38,4,46,26,40,44,2.6);
 T(g,14,26,.8,1,()=>{PL(g,[[-9,-6],[6,-3],[9,3],[5,8],[-10,6]],LB2);PL(g,[[-9,-6],[6,-3],[7,0],[-9,-2]],LB1);R(g,-7,-12,7,6,'#5a4c3e');R(g,-6,-10.6,5,1.6,'#3a3e46');[-6,-2,2].forEach(x=>R(g,x,1,1.6,1.4,'#24140c'))});
 T(g,34,30,.8,1,()=>{g.rotate(.5);PL(g,[[-6,-4],[12,-4],[18,0],[13,5],[-6,5],[-3,1]],LB2);PL(g,[[-6,-4],[12,-4],[15,-2],[-6,-2]],LB1);L(g,14,-3,22,-5,ACE,1.4);C(g,4,-5.4,2.2,LCAB)});
 C(g,24,28,3,'#ff7a2a');C(g,24,28,1.6,'#ffd34d');C(g,24,28,.7,'#ffffff');[[21,24],[27,25],[22,32],[27,32]].forEach(([x,y])=>R(g,x,y,1,1,'#ffb547'));
 Q(g,20,10,26,14,32,10,H4,2);L(g,10,44,16,46,H4,1.4)};

/* ================= FONDOS LEJANOS (512×288, tenues) ================= */
const lejSombra=g=>{/* la sombra enorme de un leviatán que cruza a lo lejos */
 g.save();g.globalAlpha=.11;lev(g,330,96,6,1,{c:['#8ab0d0','#a8c8e0','#9ab8d0','#6a90b0'],ojos:0,sinMarcas:1});g.globalAlpha=.06;lev(g,108,58,2.2,1,{c:['#8ab0d0','#8ab0d0','#8ab0d0','#8ab0d0'],ojos:0,sinMarcas:1});lev(g,150,214,1.6,-1,{c:['#8ab0d0','#8ab0d0','#8ab0d0','#8ab0d0'],ojos:0,sinMarcas:1});
 g.globalAlpha=.55;[[412,90,4],[412,90,2]].forEach(([x,y,r],i)=>{const h=g.createRadialGradient(x,y,0,x,y,r*4);h.addColorStop(0,i?'rgba(220,250,255,.9)':'rgba(127,227,255,.7)');h.addColorStop(1,'rgba(127,227,255,0)');g.fillStyle=h;g.beginPath();g.arc(x,y,r*4,0,7);g.fill()});
 g.globalAlpha=.08;g.strokeStyle='#7fe3ff';g.lineWidth=1.4;for(let i=0;i<4;i++){g.beginPath();g.arc(430,100,40+i*22,-.7,.7);g.stroke()}
 g.globalAlpha=.25;for(let i=0;i<14;i++){g.fillStyle='#7fe3ff';g.fillRect(200+i*14+Math.sin(i)*6,98+Math.cos(i*1.7)*10,1,1)}g.restore()};
const lejCostillas=g=>{/* un campo de costillas gigantes y una luna de hueso */
 g.save();let s=5;const r=()=>{s=(s*9301+49297)%233280;return s/233280};
 g.globalAlpha=.22;const h=g.createRadialGradient(80,60,0,80,60,46);h.addColorStop(0,'#c9c1aa');h.addColorStop(.85,'#7a7260');h.addColorStop(1,'rgba(90,80,70,0)');g.fillStyle=h;g.beginPath();g.arc(80,60,44,0,7);g.fill();
 g.globalAlpha=.25;g.fillStyle='#2a2620';g.beginPath();g.ellipse(68,58,9,7,0,0,7);g.fill();g.beginPath();g.ellipse(94,56,8,6.4,0,0,7);g.fill();
 g.globalAlpha=.12;g.strokeStyle='#c9c1aa';g.lineCap='round';
 g.lineWidth=9;g.beginPath();g.moveTo(170,300);g.quadraticCurveTo(330,150,520,190);g.stroke();
 for(let i=0;i<9;i++){const t=i/8,x=190+t*310,y=268-Math.sin(t*2.2)*70-t*20;g.lineWidth=6-t*2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+30,y+40,x+10+r()*10,y+90);g.stroke()}
 g.globalAlpha=.07;g.lineWidth=4;for(let i=0;i<5;i++){const x=20+i*36;g.beginPath();g.moveTo(x,288);g.quadraticCurveTo(x+18,230,x+40,220);g.stroke()}
 g.globalAlpha=.3;for(let i=0;i<30;i++){g.fillStyle='#d8d0ba';g.fillRect(150+r()*360,140+r()*140,1,1)}g.restore()};

/* ================= REGISTRO ================= */
CAMPANAS.push({
 id:'leviatan',n:'La ruta del Leviatán',col:'#7fd8e8',
 sectores:[
  {n:'La Corriente de los Ecos',d:'Costillas de leviatán a la deriva, luz fría y la flota ballenera tras la migración.',
   cielo:['#0a1824','#03070c','rgba(90,170,210,.17)'],planeta:{n:'Planeta helado',f:planeta1},propios:[],
   jefe:{n:'La capitana Ámbar',ops:{
    a:{n:'A · Su flota',d:'La ballenera de la capitana, con su bandera roja y un farol de ámbar en la grúa, escoltada por dos chalupas.',f:ambar1a},
    b:{n:'B · El muelle del costillar',d:'Su base: un costillar de leviatán a la deriva con pasarelas, casetas y faroles colgados. Debajo, su ballenera amarrada.',f:ambar1b},
    c:{n:'C · La boya de ámbar',d:'La señal con la que marca la ruta de la migración a su flota: una boya de hierro erizada de arpones con un farol de ámbar enorme.',f:ambar1c}}},
   elite:{n:'El viejo Tobías Espina',ops:{
    a:{n:'A · Su vieja chalupa',d:'Una chalupa de cuero remendada, con un collar de dientes de leviatán colgando del casco y un arpón de hueso más largo que el barco.',f:tobias1a},
    b:{n:'B · El puesto de vigía',d:'Una caseta de tablas en lo alto de una costilla suelta, con su estante de arpones y su chalupa atada abajo.',f:tobias1b},
    c:{n:'C · La mandíbula de los trofeos',d:'La mandíbula de un leviatán con decenas de arpones clavados: cuarenta años de caza. En medio, su arpón de hueso.',f:tobias1c}}}},
  {n:'El Santuario de los Cantores',d:'Templos sobre lomos de leviatanes dormidos. Los Cantores rezan; los balleneros afilan los arpones.',
   cielo:['#170e24','#06040c','rgba(170,120,220,.16)'],planeta:{n:'Planeta selvático',f:planeta2},propios:['templo'],
   jefe:{n:'El Contramaestre',ops:{
    a:{n:'A · El asalto al templo',d:'Un templo de los Cantores sobre un leviatán dormido, en llamas, con dos balleneras enganchadas por cables de abordaje.',f:contra2a},
    b:{n:'B · Su barcaza de abordaje',d:'Una nave pesada y blindada con su escudo de omóplato de leviatán en la proa, escalas de abordaje y el ancla-garfio colgando.',f:contra2b},
    c:{n:'C · El ancla en el lomo',d:'Su ancla-garfio clavada en el lomo de un leviatán dormido, con la cadena tensa. Al fondo, las capillas de los Cantores.',f:contra2c}}},
   elite:{n:'La insignia de Ámbar',ops:{
    a:{n:'A · La insignia',d:'La nave de la capitana: una ballenera enorme con su emblema rojo encendido, más cañones arponeros y cazas de escolta.',f:insig2a},
    b:{n:'B · El muelle del Comprador',d:'«La pagó el Comprador con huesos de leviatán»: la insignia amarrada en un muelle de huesos, bajo los dos puntos de luz del Comprador y su paga en cajas.',f:insig2b},
    c:{n:'C · El bloqueo de arpones',d:'Una fila de boyas-mina erizadas de arpones, unidas por cable, cierra el paso al santuario. En la del medio ondea la bandera de Ámbar.',f:insig2c}}}},
  {n:'La Migración',d:'Leviatanes vivos nadan por todas partes. Donde va la manada, van los balleneros… y su factoría.',
   cielo:['#08141f','#02050a','rgba(110,170,230,.15)'],planeta:{n:'Luna helada',f:planeta3},propios:['manada','templo'],
   jefe:{n:'Las Fauces',ops:{
    a:{n:'A · Las Fauces',d:'La factoría de frente, como en el combate: un casco del tamaño de una estación con la boca de cuchillas abierta y el horno brillando al fondo.',f:fauces3a},
    b:{n:'B · Despiezando',d:'La factoría de perfil, con chimeneas humeando y dos grúas que despiezan un leviatán muerto bajo su casco.',f:fauces3b},
    c:{n:'C · El horno',d:'Su corazón y su punto débil: la gran puerta redonda del horno, con un anillo de cuchillas y el fuego dentro.',f:fauces3c}}},
   elite:{n:'La capitana Ámbar, otra vez',ops:{
    a:{n:'A · A la caza',d:'Ámbar en plena caza: dos de sus balleneras tiran con cables de un leviatán de la manada arponeado. (En el sector 1 era su flota; aquí la vemos cazando.)',f:ambar3a},
    b:{n:'B · Su cubierta',d:'La cubierta de su ballenera vista desde arriba, con su sombrero pintado en grande: es donde se pelea con ella en este combate.',f:ambar3b},
    c:{n:'C · La lanza en el témpano',d:'Su lanza-arpón clavada en un témpano, con un trapo rojo y un farol, en la estela de la manada: Ámbar deja su marca y espera.',f:ambar3c}}}},
  {n:'El Cementerio',d:'Huesos del tamaño de lunas y un silencio que pesa. Aquí vienen a morir los leviatanes; aquí manda el Anciano.',
   cielo:['#15130f','#050403','rgba(200,190,160,.12)'],planeta:{n:'Luna de hueso',f:planeta4},propios:['restos'],
   jefe:{n:'El Leviatán Anciano',ops:{
    a:{n:'A · El Anciano',d:'El guardián del cementerio visto desde arriba: coraza de hueso con cristales azules, cuatro ojos y arpones clavados. Uno brilla en oro.',f:anciano4a},
    b:{n:'B · Su corazón',d:'El corazón del Anciano entre sus costillas, con el arpón de oro del Comprador clavado: lo que hay que romper para liberarlo.',f:anciano4b},
    c:{n:'C · El trono de huesos',d:'El centro del cementerio: un corro de colmillos gigantes alrededor de cristales azules que brillan, con un cráneo a la entrada.',f:anciano4c}}},
   elite:{n:'Ojo Rojo, reconstruido',ops:{
    a:{n:'A · Su buque, remendado',d:'El buque del ojo rojo de Kessa, reconstruido por el Comprador: placas de metal, el ojo medio tapado y un garfio de grúa en la proa.',f:ojorec4a},
    b:{n:'B · El taller del Comprador',d:'La estación oscura donde lo reconstruyeron: brazos de grúa sobre una camilla, su ojo rojo nuevo y los dos puntos de luz del Comprador.',f:ojorec4b},
    c:{n:'C · El garfio en el cráneo',d:'Su garfio de grúa clavado en un cráneo de leviatán que arrastra con su nave y usa de escudo; dentro brilla su ojo rojo.',f:ojorec4c}}}}],
 propios:{
  templo:{n:'Templo de los Cantores',t:'SANTUARIO',col:'#c79bff',ops:{
   a:{n:'A · Sobre el lomo',d:'Un templo con tejado violeta y puerta dorada sobre el lomo de un leviatán dormido, como lo cuenta el juego.',f:temploA},
   b:{n:'B · En un cráneo',d:'Un templo construido dentro de un cráneo de leviatán, con luz violeta en las cuencas de los ojos.',f:temploB}}},
  manada:{n:'Leviatán de la manada',t:'MANADA',col:'#7fe3ff',ops:{
   a:{n:'A · Madre y cría',d:'Un leviatán grande de ojos azules nadando con su cría.',f:manadaA},
   b:{n:'B · La manada en fila',d:'Tres leviatanes en fila, cantando: se lee de un vistazo que se mueven en grupo.',f:manadaB}}},
  restos:{n:'Restos de leviatán',t:'CADÁVER',col:'#d8d0ba',ops:{
   a:{n:'A · El cadáver abierto',d:'Un leviatán muerto con las costillas al aire y algo azul que brilla dentro.',f:restosA},
   b:{n:'B · La boca abierta',d:'Un cráneo enorme con la boca abierta por la que se entra; al fondo brilla algo azul y una nave se asoma.',f:restosB}}}},
 adaptados:{
  base:{n:'Factoría ballenera',d:'En esta campaña las bases son factorías balleneras («Asalto a la factoría ballenera»): montadas sobre un leviatán muerto, con chimeneas, horno y grúa.',f:baseFact},
  mercante:{n:'Ballenera',d:'Los abordajes son a balleneras («Abordaje a la ballenera»): una chalupa remolcando un hueso.',f:mercBall},
  pecio:{n:'Pecio entre los huesos',d:'Los pecios llevan balleneros («Balleneros entre los huesos»): una ballenera partida, enganchada entre costillas.',f:pecioHue}},
 lejanos:{
  sombra:{n:'La sombra del leviatán',d:'La silueta enorme y tenue de un leviatán que cruza a lo lejos, con un ojo azul y las ondas de su canto; dos más pequeños detrás.',f:lejSombra},
  costillas:{n:'El campo de costillas',d:'Un espinazo y costillas gigantes muy tenues abajo, y una luna de hueso con dos cuencas arriba.',f:lejCostillas}}
});
})();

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

/* Maqueta · cartas de las campañas: El corazón del Velo (juego/js/velo.js, docs/campana-velo.md).
   Paleta «hielo blanco» elegida para el Velo: cristal casi blanco con reflejos azules; violeta en el Archivo;
   gris y oro para la expedición de la Armada del capitán Venn. Destinos en diseño 48, lugares en diseño 96. */
(()=>{
/* colores */
const HB='#f4fbff',H1='#d8eef8',H2='#a8d4ea',H3='#6a9cbc',H4='#3e6888',H5='#22405c',GL='#7ddcf7',GL2='#e8fbff',
 VI1='#e8dcff',VI2='#c79bff',VI3='#8a6ad8',VI4='#4e3a98',VI5='#2a2050',
 OR='#c9a227',OR2='#ffd34d',OR3='#8a6a18',G1='#8a94a0',G2='#5a6470',G3='#3e4650',G4='#2a3038',ROSA='#ff7ab6',LUZ='#fff4c8';
const CRI=[H1,H2,H4,HB],CRV=[VI1,VI2,VI4,'#ffffff'],CRA=[H2,H3,H5,H1];
/* cristal de tres caras (base en x,y; w medio ancho; h alto), cara izquierda iluminada */
function cris(g,x,y,w,h,c=CRI,rot=0){g.save();g.translate(x,y);g.rotate(rot);const s=Math.min(w*1.1,h*.4);
 PL(g,[[0,-h],[-w*.25,-h+s],[-w*.25,w*.2],[-w,0],[-w,-h+s]],c[0]);
 PL(g,[[0,-h],[w*.4,-h+s],[w*.4,w*.25],[0,w*.45],[-w*.25,w*.2],[-w*.25,-h+s]],c[1]);
 PL(g,[[0,-h],[w,-h+s],[w,0],[w*.4,w*.25],[w*.4,-h+s]],c[2]);
 if(h>5)L(g,-w*.62,-h+s+.6,-w*.62,-.8,c[3],Math.max(.7,w*.22));g.restore()}
/* punto de luz: halo, color y centro blanco */
function luz(g,x,y,r,col=GL,halo){if(halo){C(g,x,y,r*1.7,halo)}C(g,x,y,r,col);C(g,x-r*.15,y-r*.15,r*.55,'#ffffff')}
/* banco de niebla: círculos unidos, con la parte de abajo más oscura */
function bruma(g,cs,c1='#c8dce6',c2='#8aa6b8',c3='#e8f4fa'){cs.forEach(([x,y,r])=>C(g,x,y+r*.25,r,c2));cs.forEach(([x,y,r])=>C(g,x,y,r*.92,c1));cs.forEach(([x,y,r])=>C(g,x-r*.25,y-r*.3,r*.45,c3))}
/* silueta de un capitán (de pie, gabán) */
function figura(g,x,y,k,c1,c2,brillo){E(g,x,y-9*k,2.6*k,2.8*k,c1);PL(g,[[x-3.2*k,y-6*k],[x+3.2*k,y-6*k],[x+4.4*k,y+5*k],[x-4.4*k,y+5*k]],c1);
 PL(g,[[x,y-6*k],[x+3.2*k,y-6*k],[x+4.4*k,y+5*k],[x,y+5*k]],c2);R(g,x-3*k,y+5*k,2*k,3*k,c2);R(g,x+1*k,y+5*k,2*k,3*k,c2);
 R(g,x+3.6*k,y-3*k,2.6*k,3.6*k,brillo||OR2)}
/* roca helada */
const HIELO=['#6a8aa0','#9ab8c8','#44607a','#c8e0ec'],ROCAV=['#3a3450','#544a70','#241e36','#7a6a98'];

/* ===================== destinos: el planeta de cada sector (diseño 48) ===================== */
const planNiebla=g=>{C(g,24,26,16,'#4a6a82');g.save();g.beginPath();g.arc(24,26,16,0,7);g.clip();C(g,21,23,15,'#7aa0b8');C(g,19,21,11,'#a0c4d6');
 E(g,16,13,12,4,'#e8f4fa');E(g,24,40,16,3,'#c8dce6');[[30,22,2.4],[18,30,1.8],[28,33,1.5]].forEach(([x,y,r])=>{C(g,x,y,r,'#5a7e96');A(g,x,y,r,3.4,5.8,'#c8e0ec',1)});
 C(g,34,35,14,'rgba(10,20,34,.5)');g.restore();
 /* bandas de niebla que envuelven el planeta, con luces dentro */
 bruma(g,[[5,27,4],[11,25,5],[18,27,4.4],[25,24.5,4.6],[32,26.5,4.4],[39,25,4.8],[44,27,3.4]]);bruma(g,[[29,9,3],[34,8,3.6],[39,10,2.6]]);
 luz(g,14,25,1.5,OR2);luz(g,33,25.5,1.5,GL);luz(g,37,8.5,1.1,GL);R(g,8,40,1.4,1.4,H2);R(g,42,40,1.2,1.2,H2)};
const planCristal=g=>{C(g,24,26,15,'#2e5a7a');g.save();g.beginPath();g.arc(24,26,15,0,7);g.clip();
 PL(g,[[8,20],[20,9],[28,18],[18,28]],'#8ac0dc');PL(g,[[20,9],[34,10],[28,18]],'#b8e0f0');PL(g,[[28,18],[34,10],[40,22],[32,30]],'#5a92b4');PL(g,[[8,20],[18,28],[12,38]],'#6aa4c4');
 PL(g,[[18,28],[32,30],[26,42],[12,38]],'#4a7c9c');PL(g,[[32,30],[40,22],[40,36],[26,42]],'#2a4a68');L(g,20,9,18,28,'#e8fbff',.8);L(g,18,28,32,30,'#c8ecf8',.7);g.restore();
 /* agujas de cristal que salen de la superficie */
 cris(g,12,15,2.6,10,CRI,-.7);cris(g,21,12,2.2,9,CRI,-.15);cris(g,36,14,2.4,9,CRA,.6);cris(g,39,33,2,7,CRA,2.1);
 L(g,6,4,6,10,'#ffffff',1);L(g,3,7,9,7,'#ffffff',1);C(g,6,7,1,'#ffffff');R(g,42,6,1.4,1.4,GL)};
const planArchivo=g=>{C(g,24,25,16,'#2a2246');g.save();g.beginPath();g.arc(24,25,16,0,7);g.clip();C(g,21,22,15,'#3e3266');C(g,18,19,10,'#4e4280');
 /* estanterías talladas en la superficie, con glifos encendidos */
 [14,20,26,32,38].forEach((y,i)=>{R(g,4,y,40,1.4,'#1a1430');for(let x=6+i%2*3;x<44;x+=5)R(g,x,y-3.6,3,3.4,(x+i)%3?'#6a5aa8':'#9a8ad8')});
 [[13,16.4],[27,22.4],[19,28.4],[34,34.4],[24,10.4]].forEach(([x,y])=>R(g,x,y,1.6,1.8,VI2));C(g,34,34,14,'rgba(8,4,20,.5)');g.restore();
 /* anillo de glifos */
 g.save();g.strokeStyle='#8a7ac8';g.lineWidth=1.4;g.beginPath();g.ellipse(24,27,22,5,-.18,.1,3.04);g.stroke();g.restore();
 [[5,29],[12,31],[21,32],[30,30.5],[39,27.5],[44,24]].forEach(([x,y],i)=>{R(g,x-1.2,y-1.4,2.4,2.8,i%2?VI2:GL);R(g,x-.4,y-.8,.8,1.6,'#ffffff')})};

/* ===================== sector 1 · los Bancos de niebla ===================== */
/* el Faro */
const faroA=g=>{/* el haz dorado */g.globalAlpha=.5;PL(g,[[50,16],[95,0],[95,42],[50,30]],'#fff0b0');g.globalAlpha=1;g.globalAlpha=.75;PL(g,[[50,20],[95,13],[95,28],[50,26]],'#fffbe6');g.globalAlpha=1;
 /* la torre de cristal, ancha abajo */PL(g,[[22,84],[58,84],[46,38],[34,38]],H4);PL(g,[[22,84],[40,84],[40,38],[34,38]],H2);PL(g,[[30,84],[40,84],[40,38],[37,38]],H1);
 [50,62,74].forEach(y=>L(g,23+(84-y)*.24,y,57-(84-y)*.24,y,H5,1.4));L(g,28,80,36,44,HB,1.6);
 cris(g,20,86,5,18,CRI,-.35);cris(g,60,86,5,16,CRA,.35);cris(g,29,88,4,12,CRI,-.1);cris(g,52,88,4,11,CRA,.15);
 /* la lente */R(g,30,34,20,5,G3);C(g,40,22,15,'#3a4a64');C(g,40,22,12.5,'#c8ecf8');A(g,40,22,9.5,0,7,'#8ac4e0',1.6);A(g,40,22,6.5,0,7,'#8ac4e0',1.4);C(g,40,22,4.5,'#fff4b0');C(g,39,21,2.2,'#ffffff');
 PL(g,[[28,10],[40,3],[52,10]],G3);R(g,39,0,2,4,G1);
 /* la niebla tapa el pie */bruma(g,[[6,84],[16,88],[30,91],[46,90],[60,91],[74,88],[86,85],[92,90]].map(([x,y],i)=>[x,y,7+i%3]));luz(g,14,82,1.8,OR2);luz(g,80,83,1.8,GL)};
const faroB=g=>{/* el ojo de la niebla: una lente gigante medio hundida en un banco de niebla, con el haz girando */
 g.globalAlpha=.5;PL(g,[[52,34],[94,4],[95,30],[60,46]],'#fff0b0');g.globalAlpha=1;
 A(g,48,48,42,3.5,4.6,'#8ab0c8',2.4);A(g,48,48,42,4.75,5.0,'#8ab0c8',2.4);PL(g,[[60,4],[67,8],[59,10]],'#8ab0c8');
 /* el marco con sus radios */for(let i=0;i<12;i++){const a=i/12*6.283;L(g,48+Math.cos(a)*22,46+Math.sin(a)*22,48+Math.cos(a)*31,46+Math.sin(a)*31,G2,3)}
 C(g,48,46,28,'#2a3a52');C(g,48,46,25,'#4a6a8a');C(g,48,46,23,'#a8dcf0');C(g,45,43,19,'#c8ecf8');
 [19,14,9].forEach((r,i)=>A(g,48,46,r,0,7,i%2?'#e8fbff':'#7ab8d8',1.6));C(g,48,46,6.5,OR2);C(g,48,46,4.5,'#fff4b0');C(g,46,44,2.4,'#ffffff');
 PL(g,[[30,30],[38,24],[34,34]],'#ffffff');
 /* la niebla */bruma(g,[[4,74],[14,70],[26,74],[38,70],[50,74],[62,70],[74,74],[86,70],[94,76],[10,86],[30,86],[50,86],[70,86],[88,86]].map(([x,y],i)=>[x,y,8+i%3*2]));
 luz(g,20,72,2,OR2);luz(g,66,73,2,GL);luz(g,44,84,1.6,GL)};
const faroC=g=>{/* el iceberg encendido: la lente atrapada dentro de un témpano, la luz sale por las grietas */
 g.globalAlpha=.5;PL(g,[[64,40],[95,26],[95,56],[66,50]],'#fff0b0');g.globalAlpha=1;
 PL(g,[[8,60],[16,30],[30,14],[46,6],[60,16],[72,12],[84,34],[80,62],[66,80],[40,86],[20,80]],H4);
 PL(g,[[8,60],[16,30],[30,14],[46,6],[52,30],[38,44],[24,62]],H2);PL(g,[[16,30],[30,14],[46,6],[40,22],[26,32]],H1);PL(g,[[52,30],[60,16],[72,12],[84,34],[66,44]],H3);
 PL(g,[[24,62],[38,44],[52,30],[66,44],[80,62],[66,80],[40,86],[20,80]],'#4e7898');L(g,22,36,14,56,HB,1.8);L(g,34,18,28,26,HB,1.4);
 /* la lente dentro del hielo */C(g,46,48,15,'#6aa0c0');C(g,46,48,12,'#c8ecf8');A(g,46,48,8.5,0,7,'#8ac4e0',1.4);C(g,46,48,5.6,'#fff4b0');C(g,45,47,2.6,'#ffffff');
 /* grietas por las que sale la luz */[[46,48,30,74],[46,48,66,44],[46,48,58,24],[46,48,22,56],[46,48,52,80]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#ffe9a0',2);L(g,a,b,c,d,'#ffffff',.8)});
 /* jirones de niebla */bruma(g,[[4,82],[14,86],[24,90],[70,88],[82,86],[92,82]].map(([x,y],i)=>[x,y,6+i%2*2]));bruma(g,[[78,8],[86,6],[92,10]].map(([x,y])=>[x,y,4.5]));
 cris(g,88,72,2.6,8,CRI,.5);cris(g,6,24,2.4,8,CRI,-.5)};
/* la corbeta de Venn: cuña gris y oro de la Armada, con el plato tractor dorado bajo la proa */
function corbeta(g,x,y,k,cristal){g.save();g.translate(x,y);g.scale(k,k);
 R(g,-44,-14,8,8,'#ffb547');R(g,-44,4,8,8,'#ffb547');R(g,-47,-12,4,4,'#fff0c0');R(g,-47,6,4,4,'#fff0c0');
 PL(g,[[-38,-20],[18,-20],[44,0],[18,18],[-38,18]],G3);PL(g,[[-36,-17],[16,-17],[40,0],[16,15],[-36,15]],G2);PL(g,[[-36,-17],[16,-17],[38,-2],[-36,-2]],G1);
 R(g,-36,3,52,3,OR);PL(g,[[16,3],[38,3],[34,6],[16,6]],OR);[-28,-18,-8,2].forEach(x=>{R(g,x,8,4,3,'#1a1e26');R(g,x+.8,8.6,2.4,1.8,'#9ff0ff')});
 R(g,-24,-28,26,10,G2);R(g,-24,-28,26,2.4,G1);R(g,-18,-24,16,3,'#2a3a48');[-16,-10,-4].forEach(x=>R(g,x,-23.6,3,2,'#9ff0ff'));
 L(g,-16,-28,-22,-40,'#9aa3b4',1.6);L(g,-6,-28,2,-42,'#9aa3b4',1.6);C(g,-22,-40,2,OR2);C(g,2,-42,2,'#ff6a4a');
 if(cristal){cris(g,-32,-17,5,16,CRI,-.35);cris(g,-14,-17,4.4,14,CRV,.05);cris(g,6,-16,4,12,CRA,.45);cris(g,-26,17,4.6,14,CRI,3.0);cris(g,-6,17,4.4,13,CRV,3.2);cris(g,12,15,3.6,10,CRA,3.5);
  L(g,-30,0,30,0,H2,1.4);C(g,36,-4,6.5,OR);C(g,36,-4,5,'#3a4a64');C(g,36,-4,3.8,GL);C(g,35,-5,1.8,'#ffffff');L(g,40,0,44,10,OR,1.2)}
 else{/* el plato tractor */R(g,22,14,4,6,G3);E(g,24,22,10,4,OR3);E(g,24,21,9,3,OR);E(g,24,21,5,1.6,OR2)}
 g.restore()}
const venn1A=g=>{g.globalAlpha=.45;PL(g,[[66,58],[82,58],[88,80],[60,80]],GL);g.globalAlpha=1;roca2(g,74,84,8,HIELO,2);corbeta(g,48,38,1,0);
 cris(g,10,82,3,9,CRI,-.4);cris(g,30,88,2.4,7,CRI,.3)};
const venn1B=g=>{/* la perforadora: la expedición taladrando un témpano para sacar cristales */
 roca2(g,48,64,32,HIELO,4);PL(g,[[30,60],[46,70],[58,62],[66,76]],'#2a4058');[[30,60],[46,70],[58,62]].forEach(([x,y])=>cris(g,x,y,3,8,CRI,-.2));
 /* la torre de la perforadora */L(g,40,46,47,6,G1,3);L(g,56,46,49,6,G1,3);[16,26,36].forEach(y=>L(g,40+(46-y)*.175,y,56-(46-y)*.175,y,G2,2));
 L(g,42,36,54,26,G3,1.6);L(g,54,36,42,26,G3,1.6);R(g,44,2,8,6,G3);R(g,44,2,8,2,OR);L(g,48,8,48,58,'#c8ccd4',2.4);PL(g,[[45,56],[51,56],[48,64]],OR2);
 /* módulo de la expedición y su bandera */R(g,62,38,22,12,G2);R(g,62,38,22,3,G1);R(g,62,46,22,2,OR);[65,71,77].forEach(x=>R(g,x,41.5,3,3,'#9ff0ff'));
 E(g,22,46,11,7,G2);E(g,20,44,8,4,G1);R(g,11,46,22,4,G3);R(g,14,47,3,2,'#ffd34d');R(g,24,47,3,2,'#ffd34d');
 L(g,82,38,82,20,'#9aa3b4',1.4);PL(g,[[82,20],[94,23],[82,27]],OR);
 /* cajas de muestras con cristales */[[64,52],[72,54]].forEach(([x,y])=>{R(g,x,y,7,6,'#6a6250');R(g,x+2,y+1.5,3,3,GL)});
 /* focos */luz(g,12,40,1.8,OR2);luz(g,86,48,1.6,OR2);bruma(g,[[4,90],[14,92],[82,92],[92,90]].map(([x,y])=>[x,y,5]))};
const venn1C=g=>{/* el cristal remolcado: la corbeta arrastra con el rayo tractor un cristal enjaulado */
 corbeta(g,56,24,.72,0);g.globalAlpha=.42;PL(g,[[66,40],[78,40],[60,70],[24,70]],GL);g.globalAlpha=1;
 cris(g,38,90,10,32,CRI,-.12);cris(g,24,90,5,14,CRI,-.5);cris(g,52,90,5,12,CRA,.5);luz(g,36,70,3,GL);
 /* la jaula de oro */[16,28,40,52,60].forEach((x,i)=>L(g,x,54+(i%2)*2,x+(i<2?-2:2),92,OR,1.8));L(g,14,56,62,54,OR2,2.4);L(g,12,92,64,92,OR,2.4);L(g,38,54,38,46,OR,1.6);L(g,30,46,48,46,OR,1.6);
 bruma(g,[[74,82],[84,86],[92,80]].map(([x,y])=>[x,y,6]));bruma(g,[[4,30],[10,26],[16,31]].map(([x,y])=>[x,y,5]));luz(g,10,28,1.6,OR2)};

/* ===================== sector 2 · las Salas de Cristal ===================== */
/* el Coro: tres cristales que cantan una secuencia (rosa, azul y oro) */
const BOCA=[ROSA,GL,OR2];
function cantor(g,x,y,w,h,col,rot=0,c=CRI){cris(g,x,y,w,h,c,rot);g.save();g.translate(x,y);g.rotate(rot);E(g,0,-h*.42,w*.42,w*.7,'#1e2a40');E(g,0,-h*.42,w*.3,w*.5,col);E(g,-w*.08,-h*.46,w*.13,w*.22,'#ffffff');g.restore()}
const ondas=(g,x,y,r,col,a0,a1)=>{A(g,x,y,r,a0,a1,col,2.2);A(g,x,y,r+5,a0+.15,a1-.15,col,2)};
const coroA=g=>{/* el trío en órbita: tres cristales en triángulo alrededor de una luz, unidos por su canto */
 g.save();g.strokeStyle='#5a8ab0';g.lineWidth=2.2;g.beginPath();g.ellipse(48,52,38,20,0,0,7);g.stroke();g.restore();
 L(g,48,26,20,64,'#8ab8d8',1.4);L(g,20,64,76,64,'#8ab8d8',1.4);L(g,76,64,48,26,'#8ab8d8',1.4);luz(g,48,52,6,GL2,'#4a7aa0');
 cantor(g,48,38,8,30,BOCA[1]);cantor(g,20,78,7,24,BOCA[0],-.25);cantor(g,76,78,7,24,BOCA[2],.25,CRA);
 ondas(g,48,26,9,GL,3.6,5.8);ondas(g,14,62,8,ROSA,3.2,4.9);ondas(g,82,62,8,OR2,4.5,6.2);[[6,10],[90,20],[86,92],[4,92]].forEach(([x,y])=>R(g,x,y,1.6,1.6,H2))};
const coroB=g=>{/* el anfiteatro: una geoda partida, forrada de cristales, con los tres cantores en el fondo */
 g.save();g.beginPath();g.moveTo(2,40);g.arc(48,40,46,0,Math.PI);g.closePath();g.fillStyle='#3a3450';g.fill();g.beginPath();g.moveTo(10,40);g.arc(48,40,38,0,Math.PI);g.closePath();g.fillStyle='#1a2236';g.fill();g.restore();
 PL(g,[[2,40],[10,40],[14,60],[6,58]],'#544a70');A(g,48,40,42,.2,2.9,'#6a5e88',2.6);
 for(let i=1;i<12;i++){const a=i/12*Math.PI,x=48+Math.cos(a)*37,y=40+Math.sin(a)*37;cris(g,x,y,3,8,i%2?CRI:CRA,a-Math.PI/2)}
 [[54,3],[66,4],[74,5]].forEach(([y,i])=>R(g,48-(80-y)*.7,y,(80-y)*1.4,2,'#2e3a54'));
 cantor(g,28,64,7,24,BOCA[0],-.2);cantor(g,48,62,8,32,BOCA[1]);cantor(g,68,64,7,24,BOCA[2],.2,CRA);
 ondas(g,48,26,10,GL,3.7,5.7);ondas(g,48,26,20,'#5a8ab0',3.9,5.5);[[16,16,ROSA],[80,14,OR2],[48,6,GL]].forEach(([x,y,c])=>PL(g,[[x,y-3],[x+2,y],[x,y+3],[x-2,y]],c))};
const coroC=g=>{/* el órgano: tubos de cristal que salen de una roca; tres tienen boca de luz */
 roca2(g,48,84,40,['#3a3450','#544a70','#241e36','#7a6a98'],3);
 [[12,20,CRA],[22,34,CRI],[32,50,CRI],[42,64,CRI],[54,70,CRI],[64,54,CRA],[74,40,CRI],[84,26,CRA]].forEach(([x,h,c])=>{PL(g,[[x-4.4,82],[x-4.4,82-h],[x,86-h-4],[x+4.4,82-h],[x+4.4,82]],c[2]);PL(g,[[x-4.4,82],[x-4.4,82-h],[x,86-h-4],[x,82]],c[0]);L(g,x-2.8,80,x-2.8,84-h,c[3],1.2);
  R(g,x-4.4,78-h*.35,8.8,1.6,c[2])});
 [[32,50,ROSA],[54,70,GL],[74,40,OR2]].forEach(([x,h,col])=>{E(g,x,82-h+12,3,4.6,'#1e2a40');E(g,x,82-h+12,2.1,3.4,col);R(g,x-1,82-h+10,1,1.4,'#ffffff')});
 [[30,18,ROSA],[52,6,GL],[76,22,OR2],[40,10,ROSA],[66,12,OR2]].forEach(([x,y,c])=>PL(g,[[x,y-3],[x+2.4,y],[x,y+3],[x-2.4,y]],c))};
/* el Espejo: tu capitán en cristal; a media vida se divide en dos y solo uno es el bueno */
const espejoA=g=>{/* el espejo flotante: un óvalo enorme con marco de cristal que refleja tu nave */
 E(g,48,48,30,40,'#3a4a64');for(let i=0;i<10;i++){const a=i/10*6.283-1.57;cris(g,48+Math.cos(a)*30,48+Math.sin(a)*40,3,9,i%2?CRI:CRA,a+1.57)}
 E(g,48,48,25,35,'#8ac0dc');E(g,46,46,22,32,'#a8d8ee');E(g,46,46,18,28,'#c8ecf8');
 /* la nave reflejada, del revés y en cristal */g.save();g.translate(50,52);g.scale(-1,1);PL(g,[[-6,-6],[2,-20],[8,-20],[4,-6]],'#3a6a90');PL(g,[[-6,6],[2,20],[8,20],[4,6]],'#2a5070');PL(g,[[-14,0],[-8,-7],[12,-5],[18,0],[12,5],[-8,7]],'#5a8ab0');PL(g,[[-14,0],[-8,-7],[12,-5],[18,0]],'#8abede');R(g,2,-2.4,7,4.8,'#1e3a56');R(g,3,-2,3,2,GL);R(g,-18,-5,5,3.4,GL);R(g,-18,1.6,5,3.4,GL);g.restore();
 L(g,30,30,40,20,'#ffffff',2.4);L(g,30,40,46,22,'#ffffff',1.2);L(g,58,78,66,68,'#ffffff',1.4);
 /* el pie */PL(g,[[40,86],[56,86],[52,94],[44,94]],'#3a4a64');cris(g,48,94,4,8,CRI)};
const espejoB=g=>{/* la sala de los reflejos: un portal tallado en un acantilado de cristal; dentro, tu figura repetida */
 PL(g,[[2,94],[2,30],[14,12],[30,18],[40,4],[56,4],[66,16],[82,10],[94,28],[94,94]],H3);PL(g,[[2,94],[2,30],[14,12],[30,18],[40,4],[48,4],[34,46],[20,94]],H2);PL(g,[[14,12],[30,18],[40,4],[34,26]],H1);PL(g,[[66,16],[82,10],[94,28],[94,94],[76,94]],H4);
 L(g,8,40,10,80,HB,1.8);L(g,22,22,18,40,HB,1.4);
 /* el arco */g.save();g.beginPath();g.moveTo(26,94);g.lineTo(26,50);g.arc(48,50,22,Math.PI,0);g.lineTo(70,94);g.closePath();g.fillStyle='#1e3a56';g.fill();g.beginPath();g.moveTo(30,94);g.lineTo(30,50);g.arc(48,50,18,Math.PI,0);g.lineTo(66,94);g.closePath();g.fillStyle='#0e1a2c';g.fill();g.restore();
 A(g,48,50,20,Math.PI,0,'#c8ecf8',1.6);
 /* tres reflejos que se alejan */figura(g,60,82,1.1,'#2e5070','#24405a',H3);figura(g,36,82,1.1,'#2e5070','#24405a',H3);figura(g,48,80,1.6,'#a8dcf0','#6aa4c8',GL);
 luz(g,48,32,2.2,GL)};
const espejoC=g=>{/* el prisma partido: un prisma enorme roto en dos mitades; en cada una, una figura; solo una brilla de verdad */
 g.globalAlpha=.6;PL(g,[[0,38],[22,42],[20,48],[0,46]],'#ffffff');g.globalAlpha=1;
 PL(g,[[6,88],[40,8],[45,88]],H5);PL(g,[[6,88],[40,8],[32,88]],H4);PL(g,[[6,88],[40,8],[12,88]],H2);L(g,14,80,36,22,H1,1.4);L(g,40,8,45,88,H5,1.4);
 PL(g,[[52,88],[57,8],[92,88]],H5);PL(g,[[57,8],[72,88],[52,88]],H3);L(g,57,8,52,88,H2,1.4);
 figura(g,28,70,1.6,'#f4fbff','#b8ecff',GL);luz(g,28,48,2.2,GL);figura(g,66,72,1.6,'#4a6a88','#3a5470','#4a6a88');
 /* el rayo sale partido en dos */g.globalAlpha=.65;PL(g,[[74,40],[95,30],[95,37],[77,47]],GL);PL(g,[[80,56],[95,58],[95,65],[83,63]],ROSA);g.globalAlpha=1;
 [[48,30],[49,60],[47,80]].forEach(([x,y],i)=>cris(g,x,y,1.8,5,CRI,i-1))};

/* ===================== sector 3 · el Archivo ===================== */
/* el Archivero: un núcleo de luz dentro de tres anillos de glifos */
function anillo(g,cx,cy,rx,ry,rot,n,c1,c2){g.save();g.translate(cx,cy);g.rotate(rot);g.strokeStyle=c2;g.lineWidth=2.6;g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.stroke();
 for(let k=0;k<n;k++){const a=k/n*6.283,x=Math.cos(a)*rx,y=Math.sin(a)*ry;R(g,x-2.4,y-3,4.8,6,c1);R(g,x-2.4,y-3,4.8,1.2,'#ffffff');R(g,x-.6,y-1.4,1.2,3,k%3?c2:GL)}g.restore()}
const archA=g=>{C(g,48,48,40,'#141a2e');C(g,48,48,32,'#1e2840');
 anillo(g,48,48,42,16,-.35,12,H2,H4);anillo(g,48,48,30,30,0,10,VI2,VI4);anillo(g,48,48,22,10,.6,8,H1,H3);
 for(let k=0;k<6;k++){const a=k/6*6.283+.3;cris(g,48+Math.cos(a)*11,48+Math.sin(a)*11,2.4,8,k%2?CRI:CRV,a+1.57)}
 C(g,48,48,10,'#9aa8d8');C(g,48,48,8,GL);C(g,48,48,5,'#e8fbff');C(g,47,47,2.6,'#ffffff')};
const archB=g=>{/* la geoda: el Archivo visto desde fuera, una roca del tamaño de una estación partida por la mitad */
 roca2(g,48,52,44,['#3a3844','#56525e','#26242e','#76727e'],6);
 g.save();g.beginPath();g.ellipse(50,50,30,24,-.2,0,7);g.fillStyle='#1a1430';g.fill();g.clip();E(g,50,58,30,16,'#2a2050');
 for(let i=0;i<18;i++){const a=i/18*6.283,x=50+Math.cos(a)*28,y=50+Math.sin(a)*22;cris(g,x,y,4,12,i%3?CRV:CRI,a-1.57)}
 luz(g,50,50,7,VI2,'#4e3a98');C(g,50,50,4,'#ffffff');g.restore();
 /* banda de glifos tallada en la corteza */[0,1,2,3,4,5,6,7].map(i=>{const a=i/8*6.283+.4;return[50+Math.cos(a)*36,52+Math.sin(a)*29]}).forEach(([x,y],i)=>{R(g,x-2.4,y-3,4.8,6,'#24202e');R(g,x-1.2,y-2,2.4,4,i%2?VI2:GL)});
 cris(g,6,90,2.6,8,CRV,-.5);cris(g,92,10,2.4,8,CRV,.7)};
const archC=g=>{/* la torre de estanterías: estantes de cristal que suben en espiral alrededor de una luz */
 PL(g,[[22,92],[74,92],[66,16],[30,16]],'#1e1a34');PL(g,[[22,92],[48,92],[48,16],[30,16]],'#2a2448');
 for(let y=24;y<90;y+=11){const w=22+(y-16)*.32;R(g,48-w,y,w*2,2.4,'#5a4a98');for(let x=48-w+2;x<48+w-3;x+=4.6)R(g,x,y-7.6,3.4,7.4,((x*7+y)|0)%3?(x<48?'#8a7ac8':'#5e50a0'):(x<48?H2:H3));
  R(g,48-w+3+((y*3)%17),y-6,1.6,4,VI1)}
 /* el anillo que da vueltas a la torre */g.save();g.strokeStyle='#c79bff';g.lineWidth=2.4;g.beginPath();g.ellipse(48,54,40,9,-.15,.15,3.0);g.stroke();g.restore();[[10,56],[28,62],[50,63],[72,60],[86,52]].forEach(([x,y],i)=>{R(g,x-2,y-2.6,4,5.2,i%2?VI1:GL);R(g,x-.6,y-1.4,1.2,2.8,'#ffffff')});
 /* la luz de arriba */cris(g,48,16,7,14,CRV);luz(g,48,8,5,VI2,'#4e3a98');C(g,48,8,2.4,'#ffffff');PL(g,[[26,16],[70,16],[66,12],[30,12]],'#3a3264')};
/* Venn, en armadura de cristal robado */
const venn3A=g=>{/* el taller de tallado: un módulo de la Armada clavado en una veta de cristal, cortándola con láser */
 roca2(g,48,70,32,ROCAV,2);[[22,70,5,22],[34,62,6,28],[50,58,5,20],[64,66,6,24],[76,72,4,14]].forEach(([x,y,w,h],i)=>cris(g,x,y,w,h,i%2?CRV:CRI,(i-2)*.2));
 L(g,46,30,40,50,G3,3);L(g,74,30,80,52,G3,3);R(g,38,48,6,4,OR3);R(g,78,50,6,4,OR3);R(g,40,10,40,22,G2);R(g,40,10,40,4,G1);R(g,40,26,40,3,OR);[44,52,60,68].forEach(x=>{R(g,x,16,5,4,'#1a1e26');R(g,x+1,17,3,2,'#9ff0ff')});R(g,76,4,4,8,G3);R(g,46,4,8,6,G3);
 /* el brazo y el láser */L(g,46,32,40,40,G1,3);R(g,36,38,8,6,G3);L(g,38,44,30,56,'#ff5a7a',2.4);L(g,38,44,30,56,'#ffffff',.8);[[28,56],[32,58],[26,52]].forEach(([x,y])=>R(g,x,y,1.6,1.6,OR2));
 /* placas de cristal cortadas, apiladas */[[84,40],[84,46],[84,52]].forEach(([x,y],i)=>{PL(g,[[x-8,y],[x+6,y-2],[x+8,y+3],[x-6,y+5]],i%2?H2:VI2);L(g,x-6,y+1,x+4,y-1,'#ffffff',.8)});
 L(g,20,8,20,36,'#9aa3b4',1.4);PL(g,[[20,8],[32,11],[20,15]],OR)};
const venn3B=g=>{/* la estantería saqueada: un trozo del Archivo con huecos donde arrancaron los cristales */
 PL(g,[[6,92],[6,8],[90,8],[90,92]],'#1e1a34');PL(g,[[6,92],[6,8],[48,8],[48,92]],'#2a2448');
 [22,40,58,76].forEach((y,j)=>{R(g,6,y,84,3,'#5a4a98');for(let x=9,k=0;x<86;x+=7,k++){const roto=(k*3+j*5)%7<2;
  if(roto){R(g,x,y-12,5,12,'#0e0a18');L(g,x,y-12,x+5,y-6,'#3a3264',.8)}else{R(g,x,y-12,5,12,x<48?'#8a7ac8':'#5e50a0');R(g,x+1,y-11,1.4,9,(k+j)%3?VI1:GL)}}});
 /* el andamio de la Armada */L(g,62,92,62,12,G1,2.4);L(g,84,92,84,12,G1,2.4);[30,50,70].forEach(y=>L(g,62,y,84,y,G1,2));L(g,62,30,84,50,G2,1.4);L(g,62,50,84,70,G2,1.4);
 R(g,58,6,30,6,G2);R(g,58,6,30,2,OR);L(g,74,6,74,0,'#9aa3b4',1);
 /* cajas con lo robado */[[14,82,'#6a6250'],[26,84,'#5a5446'],[18,74,'#6a6250']].forEach(([x,y,c])=>{R(g,x,y,10,8,c);R(g,x,y,10,2,OR);R(g,x+3,y+3,4,3,VI2)});
 L(g,42,92,42,60,'#9aa3b4',1.4);PL(g,[[42,60],[56,64],[42,68]],OR);R(g,46,63,3,2,'#2a3038')};
const venn3C=g=>{/* la corbeta acorazada: la misma corbeta, ahora cubierta de cristal robado; en la proa, su monóculo */
 corbeta(g,48,50,1,1);[[10,12],[86,18],[84,86],[14,84]].forEach(([x,y],i)=>cris(g,x,y,2.2,6,i%2?CRV:CRI,i));luz(g,8,12,1.6,VI2)};

/* ===================== destinos propios ===================== */
const pruebaA=g=>{/* el cristal que examina, con las tres pruebas girando a su alrededor */
 roca2(g,24,40,11,HIELO,1);g.save();g.strokeStyle='#5a8ab0';g.lineWidth=1.4;g.beginPath();g.ellipse(24,26,20,7,-.15,0,7);g.stroke();g.restore();
 cris(g,24,38,8,32,CRI);E(g,24,22,3.4,3.4,'#1e2a40');luz(g,24,22,2.4,GL);
 [[5,28,ROSA],[42,22,OR2],[30,32,VI2]].forEach(([x,y,c])=>{PL(g,[[x,y-3.4],[x+2.6,y],[x,y+3.4],[x-2.6,y]],c);R(g,x-.6,y-1.4,1,1.6,'#ffffff')})};
const pruebaB=g=>{/* la sala tallada: una puerta de luz en un témpano, entre dos columnas de cristal */
 roca2(g,24,28,21,HIELO,5);g.save();g.beginPath();g.moveTo(15,42);g.lineTo(15,24);g.arc(24,24,9,Math.PI,0);g.lineTo(33,42);g.closePath();g.fillStyle='#1e3450';g.fill();
 g.beginPath();g.moveTo(18,42);g.lineTo(18,24);g.arc(24,24,6,Math.PI,0);g.lineTo(30,42);g.closePath();g.fillStyle=GL;g.fill();g.restore();R(g,21,26,6,16,'#c8f6ff');figura(g,24,34,.7,'#1e3450','#1e3450','#1e3450');
 cris(g,7,45,3.6,24,CRI,-.08);cris(g,41,45,3.6,24,CRA,.08);g.globalAlpha=.45;PL(g,[[18,42],[30,42],[36,47],[12,47]],GL);g.globalAlpha=1;luz(g,24,11,1.4,GL)};
const memoriaA=g=>{/* la proyección: un cristal violeta proyecta en el aire a alguien que llevaba la carta */
 g.globalAlpha=.42;PL(g,[[22,30],[26,30],[42,3],[6,3]],VI1);g.globalAlpha=1;
 figura(g,24,15,1.05,'#3a2a6a','#2a1e50',OR2);
 roca2(g,24,42,10,ROCAV,2);cris(g,24,40,5,12,CRV);cris(g,16,42,3,8,CRV,-.4);cris(g,32,42,3,8,CRV,.4);luz(g,24,31,1.6,VI2)};
const memoriaB=g=>{/* el orbe de recuerdos: una esfera violeta con una silueta dentro y las caras de la carta alrededor */
 C(g,24,22,15,'#3a2a6a');C(g,24,22,13,'#6a52b8');C(g,22,20,10,'#8a72d0');figura(g,24,24,.95,'#2a1e50','#1e1640','#2a1e50');PL(g,[[13,15],[17,10],[16,17]],'#e8dcff');
 PL(g,[[16,38],[32,38],[28,44],[20,44]],'#3a3264');R(g,22,36,4,3,'#5a4a98');
 [[4,10,'#ff4d6d'],[44,12,'#7dff9a'],[44,32,'#7ddcf7'],[4,34,OR2]].forEach(([x,y,c])=>{R(g,x-2.4,y-3,4.8,6,c);R(g,x-1.6,y-2.2,1.4,2,'#ffffff')})};

/* ===================== destinos de siempre, adaptados ===================== */
const baseV=g=>{/* el campamento de la expedición en un témpano */
 roca2(g,24,32,20,HIELO,2);[[12,30],[34,32],[20,38]].forEach(([x,y])=>cris(g,x,y,2.4,7,CRI));
 E(g,16,22,8,6,G2);E(g,15,20,6,3.6,G1);R(g,8,22,16,4,G3);R(g,10,23,2,2,'#9ff0ff');R(g,18,23,2,2,'#9ff0ff');
 R(g,26,14,14,12,G2);R(g,26,14,14,2,G1);R(g,26,22,14,2,OR);R(g,29,17,2,2,'#ff4d6d');R(g,34,17,2,2,'#ffb547');
 L(g,38,14,38,3,'#9aa3b4',1);PL(g,[[38,3],[46,5],[38,8]],OR);
 R(g,22,27,5,4,'#6a6250');R(g,23,28,3,2,GL);g.globalAlpha=.45;PL(g,[[10,18],[2,4],[8,2]],LUZ);g.globalAlpha=1;R(g,9,17,3,3,OR2)};
const mercanteV=g=>{/* la nave laboratorio: casco gris de la Armada con cápsulas de cristales */
 R(g,0,20,4,4,'#ffb547');R(g,0,28,4,4,'#ffb547');PL(g,[[4,16],[34,16],[46,26],[34,36],[4,36]],G3);PL(g,[[5,17],[33,17],[43,25],[5,25]],G1);R(g,5,25,38,2,OR);
 [[8,GL],[16,VI2],[24,GL]].forEach(([x,c])=>{R(g,x,18,6,6,'#2a3a48');PL(g,[[x+3,18.6],[x+5,21],[x+3,23.4],[x+1,21]],c)});
 [9,15,21,27].forEach(x=>R(g,x,29,3,3,'#9ff0ff'));R(g,12,10,14,6,G2);R(g,12,10,14,1.6,G1);R(g,15,12,8,2,'#9ff0ff');L(g,22,10,26,4,'#9aa3b4',1);C(g,26,4,1.4,OR2);
 R(g,34,24,6,2,'#5ce1ff');E(g,36,38,4,1.6,OR)};
const pecioV=g=>{/* restos de una nave de la Armada atravesada por cristales */
 PL(g,[[4,24],[22,14],[34,18],[40,30],[28,38],[10,36]],G2);PL(g,[[4,24],[22,14],[34,18],[30,24],[8,28]],G1);R(g,12,24,22,2,OR);[[14,30],[22,30]].forEach(([x,y])=>R(g,x,y,3,3,'#1a1e26'));
 L(g,26,16,30,10,'#9aa3b4',1);cris(g,20,40,4,22,CRI,-.25);cris(g,34,38,3,14,CRA,.5);cris(g,10,40,2.4,9,CRI,-.7);
 C(g,30,26,2.6,'#ff7a2a');C(g,30,26,1.4,'#ffd34d');[[40,10],[6,10],[44,40]].forEach(([x,y])=>R(g,x,y,2,1.6,G1))};

/* ===================== fondos lejanos (512×288, tenues) ===================== */
function muro(g){let s=29;const r=()=>{s=(s*9301+49297)%233280;return s/233280};g.save();
 /* un muro de niebla iónica que sube desde abajo a la derecha */
 for(let i=0;i<34;i++){const t=i/33,x=170+t*360+(r()-.5)*40,y=300-t*120-r()*60,rad=50+r()*60,h=g.createRadialGradient(x,y,0,x,y,rad);h.addColorStop(0,`rgba(${150+r()*30|0},${180+r()*20|0},210,.13)`);h.addColorStop(1,'rgba(150,180,210,0)');g.fillStyle=h;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
 /* el borde del muro, más claro */for(let i=0;i<40;i++){const t=r(),x=200+t*320,y=260-t*130+(r()-.5)*22,rad=12+r()*20,h=g.createRadialGradient(x,y,0,x,y,rad);h.addColorStop(0,'rgba(210,230,240,.10)');h.addColorStop(1,'rgba(210,230,240,0)');g.fillStyle=h;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
 /* luces que se mueven dentro de la bruma */for(let i=0;i<9;i++){const t=r(),x=260+t*240,y=270-t*110+r()*30,col=r()<.4?'255,220,140':'125,220,247',h=g.createRadialGradient(x,y,0,x,y,9);h.addColorStop(0,`rgba(${col},.55)`);h.addColorStop(1,`rgba(${col},0)`);g.fillStyle=h;g.fillRect(x-9,y-9,18,18);g.fillStyle=`rgba(${col},.8)`;g.fillRect(x-.5,y-.5,1.2,1.2)}
 g.restore()}
function granCristal(g){let s=41;const r=()=>{s=(s*9301+49297)%233280;return s/233280};const cx=400,cy=96;g.save();
 const h=g.createRadialGradient(cx,cy,0,cx,cy,120);h.addColorStop(0,'rgba(170,220,245,.16)');h.addColorStop(1,'rgba(170,220,245,0)');g.fillStyle=h;g.fillRect(cx-120,cy-120,240,240);
 g.translate(cx,cy);g.rotate(.35);const cara=(pts,a,col='200,235,250')=>{g.fillStyle=`rgba(${col},${a})`;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 cara([[0,-86],[-26,-50],[-26,50],[0,70]],.2);cara([[0,-86],[26,-50],[26,50],[0,70]],.1);cara([[0,-86],[-8,-50],[-8,56],[0,70]],.12,'240,250,255');
 g.strokeStyle='rgba(230,248,255,.32)';g.lineWidth=.8;g.beginPath();g.moveTo(0,-86);g.lineTo(0,70);g.moveTo(-26,-50);g.lineTo(0,-86);g.lineTo(26,-50);g.stroke();g.rotate(-.35);
 /* esquirlas que lo acompañan y estrellas reflejadas */for(let i=0;i<10;i++){const a=r()*6.283,d=90+r()*70,x=Math.cos(a)*d,y=Math.sin(a)*d*.6,k=3+r()*6;cara([[x,y-k],[x+k*.4,y],[x,y+k*.7],[x-k*.4,y]],.16+r()*.12)}
 [[-14,-40],[10,10],[-6,40]].forEach(([x,y])=>{const q=g.createRadialGradient(x,y,0,x,y,10);q.addColorStop(0,'rgba(255,255,255,.7)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x-10,y-10,20,20)});
 g.restore()}

CAMPANAS.push({id:'velo',n:'El corazón del Velo',col:'#7ddcf7',
 sectores:[
  {n:'Los Bancos de niebla',d:'Las afueras del Velo: niebla iónica, hielo y luces que se mueven dentro de la bruma.',
   cielo:['#0e1a26','#05080c','rgba(140,175,205,.17)'],
   planeta:{n:'Hielo en la niebla',f:planNiebla},propios:['prueba'],
   jefe:{n:'El Faro',ops:{
    a:{n:'A · La torre-lente',d:'Una torre de cristal, ancha abajo, que asoma de un banco de niebla. Arriba, una lente enorme lanza un haz dorado.',f:faroA},
    b:{n:'B · El ojo en la niebla',d:'Una lente gigante medio hundida en la niebla, como un ojo. Su haz gira, y se ve la estela del giro.',f:faroB},
    c:{n:'C · El iceberg encendido',d:'Un témpano con la lente atrapada dentro: la luz se escapa por las grietas del hielo.',f:faroC}}},
   elite:{n:'La corbeta del capitán Venn',ops:{
    a:{n:'A · La corbeta insignia',d:'La corbeta gris y oro de la expedición, con el plato tractor dorado bajo la proa arrastrando un trozo de hielo.',f:venn1A},
    b:{n:'B · La perforadora',d:'La expedición ha clavado una torre de perforación en un témpano para sacarle los cristales. Módulos grises y la bandera de oro.',f:venn1B},
    c:{n:'C · El cristal remolcado',d:'La corbeta se lleva a rastras, con su rayo tractor, un cristal enorme metido en una jaula de oro.',f:venn1C}}}},
  {n:'Las Salas de Cristal',d:'Salas talladas en cristal vivo, con reflejos por todas partes. Aquí las pruebas son más frecuentes.',
   cielo:['#0a1a2c','#04080e','rgba(100,195,240,.16)'],
   planeta:{n:'Mundo de cristal',f:planCristal},propios:['prueba'],
   jefe:{n:'El Coro',ops:{
    a:{n:'A · El trío en órbita',d:'Tres cristales cantores en triángulo, girando alrededor de una luz. Cada uno canta con su color: rosa, azul y oro.',f:coroA},
    b:{n:'B · El anfiteatro',d:'Una geoda partida por la mitad, forrada de cristales. En el fondo, los tres cantores, y su canto sale hacia arriba.',f:coroB},
    c:{n:'C · El órgano de cristal',d:'Tubos de cristal que salen de una roca, como un órgano. Tres tienen boca de luz y sueltan notas.',f:coroC}}},
   elite:{n:'El Espejo',ops:{
    a:{n:'A · El espejo flotante',d:'Un espejo ovalado enorme con marco de cristal, flotando. En él se ve tu nave, del revés.',f:espejoA},
    b:{n:'B · La sala de los reflejos',d:'Un portal tallado en un acantilado de cristal. Dentro estás tú, en cristal, repetido hacia el fondo.',f:espejoB},
    c:{n:'C · El prisma partido',d:'Un prisma gigante roto en dos mitades, con una figura en cada una. Solo una brilla: la buena.',f:espejoC}}}},
  {n:'El Archivo',d:'Una biblioteca de cristal del tamaño de una estación: glifos que se encienden y memorias proyectadas en el aire.',
   cielo:['#120e24','#06040c','rgba(160,130,235,.17)'],
   planeta:{n:'Ala del Archivo',f:planArchivo},propios:['prueba','memoria'],
   jefe:{n:'El Archivero',ops:{
    a:{n:'A · Los anillos de glifos',d:'El Archivero tal cual: un núcleo de luz dentro de tres anillos de glifos que se cruzan, con una corona de esquirlas.',f:archA},
    b:{n:'B · La geoda',d:'El Archivo visto desde fuera: una roca del tamaño de una estación, abierta, llena de cristales y con una luz dentro.',f:archB},
    c:{n:'C · La torre de estanterías',d:'Estantes de cristal que suben como una torre. Un anillo de glifos la rodea y arriba brilla una luz violeta.',f:archC}}},
   elite:{n:'Venn, en armadura de cristal',ops:{
    a:{n:'A · El taller de tallado',d:'Un módulo de la Armada clavado en una veta de cristal, cortándola con un láser. Al lado, las placas ya talladas.',f:venn3A},
    b:{n:'B · La estantería saqueada',d:'Un trozo del Archivo con huecos donde han arrancado los cristales, un andamio gris y cajas con lo robado.',f:venn3B},
    c:{n:'C · La corbeta acorazada',d:'La corbeta de Venn, ahora cubierta de cristal robado, con un monóculo de cristal en la proa.',f:venn3C}}}}],
 propios:{
  prueba:{n:'Sala de prueba',t:'PRUEBA',col:'#7ddcf7',ops:{
   a:{n:'A · El cristal que examina',d:'Un cristal alto con un ojo de luz; a su alrededor giran las tres pruebas: destreza, memoria y verdad.',f:pruebaA},
   b:{n:'B · La sala tallada',d:'Una puerta de luz abierta en un témpano, entre dos columnas de cristal.',f:pruebaB}}},
  memoria:{n:'Memoria del Archivo',t:'MEMORIA',col:'#c79bff',ops:{
   a:{n:'A · La proyección',d:'Un cristal violeta proyecta en el aire a alguien que llevaba la carta antes que tú.',f:memoriaA},
   b:{n:'B · El orbe de recuerdos',d:'Una esfera violeta con una silueta dentro y las caras de la carta alrededor.',f:memoriaB}}}},
 adaptados:{
  base:{n:'Campamento de la expedición',d:'Módulos grises y oro de la Armada en un témpano, con cristales en cajas.',f:baseV},
  mercante:{n:'Nave laboratorio',d:'Una nave de la expedición con cápsulas llenas de cristales.',f:mercanteV},
  pecio:{n:'Restos entre los cristales',d:'Una nave de la Armada atravesada por cristales.',f:pecioV}},
 lejanos:{
  muro:{n:'A · Muro de niebla',d:'Un muro de niebla iónica que sube desde una esquina, con luces que se mueven dentro.',f:muro},
  cristal:{n:'B · El gran cristal',d:'Un cristal del tamaño de una luna a lo lejos, con esquirlas alrededor y estrellas reflejadas en sus caras.',f:granCristal}}
});
})();

/* Maqueta · cartas de las campañas: el Arca (docs/campana-arca.md, juego/js/arca.js)
   Estética precursora: obsidiana casi negra con vetas y anillos de oro, luz dorada y la luz blanca de la puerta.
   La Armada de Hask en gris acero con luces azules, el Comprador en negro con sus dos puntos de oro,
   Ojo Rojo en granate. Las tres gemas de la llave: verde (Zumbido), azul (Reflejo) y cian (Eco); como el azul y el
   cian se parecen, cada fragmento lleva además su símbolo: panal (Zumbido), cristal (Reflejo) y ondas (Eco). */
(()=>{
/* ---------- colores ---------- */
const OB0='#16131c',OB1='#221e2a',OB2='#302a3a',OB3='#433b52',OB4='#5c5270';          /* obsidiana, de sombra a luz */
const G0='#4a3818',G1='#7a5c24',G2='#a8842e',G3='#e0b84a',G4='#ffd86a',GB='#fff4d0';  /* oro */
const A0='#262c34',A1='#3a424e',A2='#56606e',A3='#7a8696',AO='#c9a227',AL='#9fd8ff';  /* la Armada de Hask */
const N0='#100e14',N1='#1c1a22',N2='#2a2732',N3='#3a3644';                             /* el Comprador */
const R0='#3a1016',R1='#5a1c22',R2='#7a2a30',R3='#9a3a3e',RO='#ff3a3a';               /* Ojo Rojo */
const HU0='#6a604e',HU1='#9a8e74',HU2='#c8bc9c',HU3='#e6dcc0';                        /* hueso de leviatán */
const GZ=['#1e6a38','#3cc06a','#7dff9a'],GR=['#1e3e94','#3a7ae0','#7ddcf7'],GE=['#0e6a70','#2ab4bc','#7fe3ff'];
const FR={zumbido:GZ,reflejo:GR,eco:GE};

/* ---------- utilidades propias ---------- */
const ring=(g,x,y,rx,ry,col,w,rot=0,a0=0,a1=7)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.ellipse(x,y,rx,ry,rot,a0,a1);g.stroke()};
const luz=(g,x,y,r,col=G4)=>{C(g,x,y,r,col);C(g,x-r*.2,y-r*.2,r*.45,'#ffffff')};
const glifo=(g,x,y,w,h,col=G3,fondo=OB0)=>{R(g,x,y,w,h,col);R(g,x+w/2-w*.14,y+h*.22,w*.28,h*.56,fondo)};
const gema=(g,x,y,s,F)=>{PL(g,[[x,y-s*1.35],[x+s*1.05,y],[x,y+s*1.35],[x-s*1.05,y]],OB0);PL(g,[[x,y-s],[x+s*.8,y],[x,y+s],[x-s*.8,y]],F[1]);PL(g,[[x,y-s],[x-s*.8,y],[x,y]],F[2]);R(g,x-s*.3,y-s*.55,s*.3,s*.3,'#ffffff')};
/* los símbolos de los fragmentos: panal, cristal y ondas */
const hexa=(cx,cy,r,rot=0)=>[...Array(6)].map((_,i)=>[cx+Math.cos(i*1.0472+rot)*r,cy+Math.sin(i*1.0472+rot)*r]);
function simbolo(g,f,x,y,s){const F=FR[f];
 if(f==='zumbido'){PL(g,hexa(x,y,s*1.25),OB0);PL(g,hexa(x,y,s),F[1]);PL(g,hexa(x-s*.15,y-s*.15,s*.72),F[2]);PL(g,hexa(x,y,s*.38),F[0]);
  [[-1,-1],[1,-1],[0,1]].forEach(([dx,dy])=>R(g,x+dx*s*.55-s*.08,y+dy*s*.5-s*.08,s*.16,s*.16,F[0]))}
 if(f==='reflejo'){PL(g,[[x,y-s*1.5],[x+s*1.05,y-s*.3],[x+s*.7,y+s*1.2],[x-s*.7,y+s*1.2],[x-s*1.05,y-s*.3]],OB0);
  PL(g,[[x,y-s*1.2],[x+s*.8,y-s*.25],[x+s*.5,y+s*.95],[x-s*.5,y+s*.95],[x-s*.8,y-s*.25]],F[1]);PL(g,[[x,y-s*1.2],[x-s*.8,y-s*.25],[x-s*.25,y+s*.2],[x,y-s*.1]],F[2]);
  PL(g,[[x,y-s*.1],[x+s*.8,y-s*.25],[x+s*.5,y+s*.95],[x+s*.1,y+s*.6]],F[0]);R(g,x-s*.45,y-s*.6,s*.24,s*.24,'#ffffff')}
 if(f==='eco'){C(g,x,y,s*1.25,OB0);C(g,x,y,s*.45,F[2]);C(g,x-s*.1,y-s*.1,s*.18,'#ffffff');
  [[.75,F[1]],[1.1,F[2]]].forEach(([k,c])=>{A(g,x,y,s*k,-.85,.85,c,s*.22);A(g,x,y,s*k,2.29,3.99,c,s*.22)})}}
/* naves de la Armada vistas de lado (proa a la derecha) */
function naveA(g,x,y,k,proa=1){const P=pts=>pts.map(([a,b])=>[x+a*k*proa,y+b*k]);
 PL(g,P([[-10,-3],[4,-4],[11,0],[4,3],[-10,3]]),A1);PL(g,P([[-10,-3],[4,-4],[11,0],[-10,0]]),A2);R(g,Math.min(x-6*k*proa,x-2*k*proa),y-6*k,4*k,3*k,A1);
 R(g,x+(proa>0?-12*k:10*k),y-2*k,2*k,4*k,AL);L(g,x-8*k*proa,y+1*k,x+4*k*proa,y+1*k,AO,.9*k)}

/* =====================================================================================
   SECTOR 1 · LA ANTESALA
   ===================================================================================== */
/* el planeta: ruinas de obsidiana sobre polvo de hueso, con un costillar de leviatán medio enterrado */
const planetaAntesala=g=>{C(g,24,26,17,'#2e2826');g.save();g.beginPath();g.arc(24,26,17,0,7);g.clip();C(g,21,23,16,'#5a5046');C(g,18,20,12,'#7a705e');C(g,15,17,6,'#968a72');
 E(g,24,30,18,1.8,'#4a4238');[[31,22,2.6],[14,32,2]].forEach(([x,y,r])=>{C(g,x,y,r,'#3e3630');A(g,x,y,r,3.4,5.8,'#a89c82',1)});
 /* un costillar de leviatán tendido sobre el suelo */L(g,8,35,40,30,HU1,2);[12,18,24,30,36].forEach((x,i)=>{const y=34.4-i*1;A(g,x+4,y,5,3.3,5.2,HU1,2);A(g,x+4,y,5,3.5,4.4,HU3,.9)});
 /* línea de glifos de oro */[[9,21],[13,20],[17,19.4],[21,19],[25,19]].forEach(([x,y],i)=>{R(g,x,y,2.6,2,i%2?G2:G3);R(g,x+.9,y+.5,.8,1,OB0)});
 C(g,36,37,16,'rgba(14,8,14,.55)');g.restore();
 /* pilar de obsidiana roto en el borde de arriba */PL(g,[[13,15],[14,4],[17,1.5],[19,5],[20,15]],OB2);PL(g,[[13,15],[14,4],[17,1.5],[16,15]],OB4);
 [5,10].forEach(y=>{R(g,15,y,3,2.4,G3);R(g,16.2,y+.5,.8,1.4,OB0)});C(g,17,3,1,G4);PL(g,[[30,12],[32,5],[35,7],[35,13]],OB2);R(g,32,8,2,2,G2);
 [[43,8],[4,42],[44,41]].forEach(([x,y],i)=>roca2(g,x,y,2.2,['#2a2630','#3e3750','#1e1a26','#5c5270'],i))};

/* ---------- la nave insignia de Hask (crucero con lanza) ---------- */
/* A · El bloqueo: la insignia atravesada en el paso, con dos fragatas y una línea de balizas */
const insBloqueo=g=>{
 /* balizas del bloqueo, de lado a lado */L(g,4,84,92,74,'#2a5a8a',1.6);[[6,84],[28,81.5],[50,79],[72,76.5],[90,74.5]].forEach(([x,y])=>{PL(g,[[x,y-4],[x+3,y],[x,y+4],[x-3,y]],A2);PL(g,[[x,y-4],[x-3,y],[x,y]],A3);luz(g,x,y-5,1.6,AL)});
 /* fragatas de escolta */naveA(g,24,18,1.5);naveA(g,70,90,1.2);
 /* estela */g.globalAlpha=.55;PL(g,[[2,40],[12,38],[12,56],[2,54]],'#5aa8e8');g.globalAlpha=1;R(g,8,40,6,5,AL);R(g,8,50,6,5,AL);R(g,6,42,3,2,'#eaf8ff');R(g,6,52,3,2,'#eaf8ff');
 /* casco */PL(g,[[12,32],[18,28],[60,28],[88,45],[62,62],[18,62],[12,58]],A0);PL(g,[[14,34],[19,31],[59,31],[83,45],[61,59],[19,59],[14,56]],A1);
 PL(g,[[14,34],[19,31],[59,31],[80,43],[14,43]],A2);L(g,59,31,83,45,A3,1.2);[26,38,50,62].forEach(x=>L(g,x,32,x,60,A0,1));R(g,16,48,60,2,AO);
 [22,30,38,46,54].forEach(x=>{R(g,x,53,4,3,A0);R(g,x+.6,53.6,2.8,1.8,AL)});
 /* puente de mando */R(g,32,18,20,11,A1);R(g,32,18,20,2.4,A3);[35,40,45].forEach(x=>R(g,x,22,3,3,AL));R(g,38,10,7,8,A0);R(g,39,12,5,2,AO);L(g,41,2,41,10,A3,1.6);PL(g,[[41,2],[51,4],[41,7]],A1);R(g,44,3.4,3,2,AO);
 /* baterías laterales */[[24,26],[56,26]].forEach(([x,y])=>{R(g,x,y,8,4,A0);L(g,x+4,y,x+12,y-5,A3,2)});
 /* la lanza de oro bajo la proa */R(g,58,60,30,5,G1);R(g,58,60,30,2.4,G3);[64,70,76].forEach(x=>R(g,x,60,1.4,5,G0));PL(g,[[88,59],[94,62.5],[88,66]],G4);luz(g,92,62.5,2.2,GB)};
/* B · El dique de hueso: la insignia fondeada dentro del costillar de un leviatán muerto */
const insDique=g=>{
 const costilla=(x,col,w,lado)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,16+Math.abs(x-48)*.12);g.quadraticCurveTo(x+lado*16,40,x+lado*4,84);g.stroke()};
 /* costillas de detrás */[14,26,38,58,70,82].forEach(x=>costilla(x,HU0,4,x<48?-1:1));
 /* espinazo */g.strokeStyle=HU1;g.lineWidth=6;g.beginPath();g.moveTo(4,22);g.quadraticCurveTo(48,6,92,22);g.stroke();g.strokeStyle=HU3;g.lineWidth=2;g.beginPath();g.moveTo(8,19);g.quadraticCurveTo(48,4,88,19);g.stroke();
 [16,28,40,52,64,76].forEach(x=>{const y=19-Math.sin((x-4)/88*Math.PI)*7;C(g,x,y,3,HU2);R(g,x-1,y-2,2,1.4,HU3)});
 /* cráneo al principio del espinazo */PL(g,[[0,24],[6,16],[14,18],[14,28],[6,30]],HU2);C(g,7,23,2,'#2a2420');
 /* focos de la Armada colgados del hueso */g.globalAlpha=.5;PL(g,[[34,20],[24,62],[42,62]],'#2e4a6a');PL(g,[[62,20],[56,62],[74,62]],'#2e4a6a');g.globalAlpha=1;[34,62].forEach(x=>{R(g,x-2,15,4,4,A1);luz(g,x,19,1.6,AL)});
 /* la insignia, de lado */
 PL(g,[[16,54],[22,48],[58,48],[80,56],[60,66],[22,66],[16,62]],A0);PL(g,[[18,55],[23,50.5],[57,50.5],[75,56],[18,56]],A2);R(g,18,59,54,1.6,AO);
 [24,32,40,48].forEach(x=>{R(g,x,61,3,2.4,A0);R(g,x+.5,61.4,2,1.4,AL)});R(g,32,40,16,8,A1);R(g,32,40,16,2,A3);[35,40].forEach(x=>R(g,x,43,3,2.4,AL));L(g,40,32,40,40,A3,1.4);
 R(g,60,63,24,3.4,G2);R(g,60,63,24,1.4,G4);luz(g,86,64.7,1.8,GB);R(g,11,54,5,8,AL);
 /* amarras al hueso */L(g,24,48,22,24,A3,1);L(g,58,48,60,20,A3,1);
 /* costillas de delante */[20,76].forEach(x=>costilla(x,HU2,4.4,x<48?-1:1));[20,76].forEach(x=>costilla(x,HU3,1.4,x<48?-1:1))};
/* C · El arco tomado: la flota ha convertido un gran arco precursor en su puerta de control */
const insArco=g=>{
 /* el arco de obsidiana con su anillo de oro */
 g.strokeStyle=OB1;g.lineWidth=14;g.beginPath();g.arc(48,58,38,Math.PI,0);g.stroke();g.strokeStyle=OB3;g.lineWidth=5;g.beginPath();g.arc(48,58,42,Math.PI*1.05,Math.PI*1.6);g.stroke();
 A(g,48,58,32,Math.PI,0,G2,2.4);A(g,48,58,32,Math.PI*1.08,Math.PI*1.55,G4,1.2);
 for(let i=0;i<9;i++){const a=Math.PI+(i+.5)/9*Math.PI,x=48+Math.cos(a)*38,y=58+Math.sin(a)*38;glifo(g,x-2,y-2,4,4,i%2?G2:G3)}
 R(g,4,58,16,30,OB1);R(g,76,58,16,30,OB2);R(g,4,58,16,3,G2);R(g,76,58,16,3,G2);R(g,4,58,4,30,OB3);R(g,76,58,4,30,OB3);[66,74].forEach(y=>{glifo(g,10,y,4,5);glifo(g,82,y,4,5)});
 /* andamios y focos de la Armada sobre la piedra */L(g,6,56,22,28,A3,1.6);L(g,90,56,74,28,A3,1.6);L(g,10,46,20,46,A3,1.2);L(g,86,46,76,46,A3,1.2);
 [[14,20],[82,20]].forEach(([x,y])=>{R(g,x-3,y,6,5,A1);luz(g,x,y+2.5,1.8,AL)});L(g,48,20,48,6,A3,1.6);PL(g,[[48,6],[60,9],[48,12]],A2);R(g,51,8,4,2,AO);
 /* la insignia, de frente y fondeada en el arco */
  PL(g,[[34,62],[40,52],[56,52],[62,62],[56,74],[40,74]],A0);PL(g,[[36,62],[41,54.5],[55,54.5],[60,62],[55,72],[41,72]],A2);PL(g,[[36,62],[41,54.5],[55,54.5],[60,62]],A3);
 R(g,44,46,8,7,A1);R(g,45,48,6,2,AL);R(g,36,63,24,1.8,AO);[[39,67],[54,67]].forEach(([x,y])=>R(g,x,y,3,3,AL));
 R(g,46.5,70,3,14,G2);R(g,47.2,70,1.4,14,G4);luz(g,48,86,2.2,GB);
 /* amarras */L(g,36,58,12,50,A3,1);L(g,60,58,84,50,A3,1)};

/* ---------- el Heraldo (autómata precursor de cuatro brazos) ---------- */
/* el Heraldo en pequeño: cuerpo, ojo y cuatro brazos con su anillo */
function heraldo(g,x,y,k,abierto=1){const brazos=abierto?[[-1,-6,-17,-12],[1,-6,17,-12],[-1,4,-15,10],[1,4,15,10]]:[[-1,-6,-8,4],[1,-6,8,4],[-1,4,-7,12],[1,4,7,12]];
 brazos.forEach(([s,y0,dx,dy],i)=>{L(g,x+s*5*k,y+y0*k,x+dx*k,y+dy*k,OB3,2.6*k);ring(g,x+dx*k,y+dy*k,4*k,4*k,i%2?G3:G2,1.6*k);C(g,x+dx*k,y+dy*k,1.2*k,G4)});
 PL(g,[[x-6*k,y-9*k],[x+6*k,y-9*k],[x+5*k,y+14*k],[x-5*k,y+14*k]],OB1);PL(g,[[x-6*k,y-9*k],[x,y-9*k],[x,y+14*k],[x-5*k,y+14*k]],OB3);R(g,x-5*k,y+1*k,10*k,1.6*k,G3);glifo(g,x-1.6*k,y+5*k,3.2*k,5*k);
 C(g,x,y-15*k,6*k,OB2);C(g,x-1.5*k,y-16.5*k,3.4*k,OB4);luz(g,x,y-15*k,2.8*k);A(g,x,y-15*k,7.4*k,3.6,5.8,G3,1.4*k)}
/* A · El nicho: un monolito con el Heraldo dormido dentro, que abre el ojo al oír la llave */
const herNicho=g=>{roca2(g,48,86,26,['#2a2630','#3e3750','#1e1a26','#5c5270'],2);
 PL(g,[[20,82],[22,14],[48,4],[74,14],[76,82]],OB1);PL(g,[[20,82],[22,14],[48,4],[46,82]],OB2);PL(g,[[22,14],[48,4],[48,9],[25,17]],OB4);
 L(g,22,14,48,4,G3,1.6);L(g,48,4,74,14,G2,1.6);L(g,21,30,75,30,G1,1);
 /* el nicho arqueado */PL(g,[[32,78],[32,40],[48,26],[64,40],[64,78]],OB0);A(g,48,44,16,Math.PI*1.12,Math.PI*1.88,G3,1.8);
 heraldo(g,48,56,1.05,0);
 /* glifos que se encienden por los lados */[[26,38],[26,50],[26,62],[66,38],[66,50],[66,62]].forEach(([x,y],i)=>glifo(g,x,y,4,6,i%3===1?G4:G2));
};
/* B · Los tres portales: una losa de obsidiana flotante con tres portales de oro abiertos y el ojo encima */
const herPortales=g=>{
 /* losa */PL(g,[[6,70],[48,56],[90,70],[48,86]],OB1);PL(g,[[6,70],[48,56],[90,70],[48,74]],OB3);PL(g,[[6,70],[48,86],[48,92],[6,75]],OB0);PL(g,[[90,70],[48,86],[48,92],[90,75]],OB1);
 L(g,10,70,48,58,G2,1.2);L(g,48,58,86,70,G1,1.2);[[30,68],[48,72],[66,68]].forEach(([x,y])=>glifo(g,x-2,y-1,4,3,G2));
 /* portales */[[22,52,9],[48,44,11],[74,52,9]].forEach(([x,y,r])=>{E(g,x,y+r*1.25,r*.9,2.4,OB0);ring(g,x,y,r,r*1.3,G1,4);E(g,x,y,r*.75,r*1.05,'#2a1e0c');E(g,x,y,r*.55,r*.85,G4);E(g,x,y,r*.28,r*.5,'#ffffff');ring(g,x,y,r,r*1.3,G3,1.6,0,3.4,5.6)});
 /* vigías saliendo por el portal del centro */[[38,58],[58,60]].forEach(([x,y])=>{PL(g,[[x-3,y-3],[x+3,y-3],[x+2,y+4],[x-2,y+4]],OB2);C(g,x,y-1,1.4,G4)});
 /* el ojo del Heraldo encima, con sus cuatro anillos */C(g,48,14,8,OB1);C(g,46,12,5,OB3);luz(g,48,14,3.4);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sy],i)=>{const x=48+sx*16,y=14+sy*8;L(g,48+sx*6,14+sy*3,x,y,OB3,2);ring(g,x,y,3.6,3.6,i%2?G3:G2,1.6)})};
/* C · La torre que canta: una aguja de obsidiana con cuatro anillos de oro que giran y el ojo arriba */
const herTorre=g=>{roca2(g,48,84,24,['#2a2630','#3e3750','#1e1a26','#5c5270'],6);
 /* ondas del canto */[[12,.32],[19,.26]].forEach(([r,k])=>{A(g,48,16,r,-k,k,G2,1.6);A(g,48,16,r,Math.PI-k,Math.PI+k,G2,1.6)});
 /* mitad de atrás de los anillos */[[30,20,5],[46,17,4.4],[62,14,3.8]].forEach(([y,rx,ry])=>ring(g,48,y,rx,ry,G1,2.2,-.12,Math.PI,Math.PI*2));
 PL(g,[[38,80],[42,24],[48,8],[54,24],[58,80]],OB1);PL(g,[[38,80],[42,24],[48,8],[48,80]],OB3);L(g,42,24,48,8,G3,1.4);
 [34,44,54,66].forEach((y,i)=>glifo(g,45.5,y,5,5,i%2?G2:G3));R(g,40,72,16,2,G2);
 /* mitad de delante de los anillos */[[30,20,5],[46,17,4.4],[62,14,3.8]].forEach(([y,rx,ry],i)=>{ring(g,48,y,rx,ry,G3,2.2,-.12,0,Math.PI);C(g,48+rx*.7,y+ry*.6,1.4,G4)});
 /* el ojo */C(g,48,16,5.4,OB2);luz(g,48,16,2.8)};

/* ---------- control de la Armada ---------- */
/* A · La corbeta de guardia, con dos fragatas y el foco de inspección */
const ctlCorbeta=g=>{
 /* fragatas a los lados, de cara */[[7,30],[41,30]].forEach(([x,y],i)=>{PL(g,[[x,y+8],[x+5,y],[x+4,y-5],[x-4,y-5],[x-5,y]],i?A1:A2);R(g,x-4,y-2,8,1.2,AO);R(g,x-1,y+3,2,2,AL)});
 /* rayos de inspección */[[20,38],[24,40],[28,38]].forEach(([x,y])=>L(g,24,30,x,y+6,'#5a8ab8',1));
 PL(g,[[24,32],[37,16],[35,6],[13,6],[11,16]],A1);PL(g,[[24,32],[35,6],[24,6]],A0);PL(g,[[13,6],[24,6],[24,14],[12,14]],A3);
 R(g,12,13,24,1.8,AO);R(g,20,2,8,4,A1);R(g,21,3,6,1.4,AL);R(g,8,16,4,5,A0);R(g,36,16,4,5,A0);luz(g,24,26,2.2,AL);[16,30].forEach(x=>R(g,x,9,2,2,AL))};
/* B · La barrera de balizas: dos torres con rayos azules y la placa del almirante en medio */
const ctlBarrera=g=>{[8,40].forEach((x,i)=>{R(g,x-3,8,6,32,i?A1:A2);R(g,x-3,8,2,32,A3);R(g,x-4,38,8,4,A0);PL(g,[[x-4,8],[x,3],[x+4,8]],A2);luz(g,x,6,1.6,AL);[14,22,30].forEach(y=>R(g,x-1,y,2,2,AL))});
 [15,23,31].forEach(y=>{L(g,11,y,37,y,'#3a7ac8',1.6);L(g,11,y,37,y,AL,.6)});
 R(g,17,17,14,12,A0);R(g,18,18,12,10,A2);PL(g,[[24,19.5],[28,23],[24,26.5],[20,23]],AO);C(g,24,23,1.2,'#fff0b0')};

/* =====================================================================================
   SECTOR 2 · LOS ANILLOS
   ===================================================================================== */
/* el destino planeta: un tramo de anillo con estaciones precursoras en su cara */
const planetaAnillos=g=>{
 /* otro anillo, más lejos y más fino */ring(g,24,38,20,5,G1,1.6,-.3,Math.PI*1.05,Math.PI*1.95);
 /* el tramo de anillo: cara de dentro de obsidiana, borde de oro */
 const cx=24,cy=58,a0=4.0,a1=5.42;A(g,cx,cy,28,a0,a1,G0,12);A(g,cx,cy,28,a0,a1,G1,9);A(g,cx,cy,32,a0+.03,a1-.03,G3,2);A(g,cx,cy,23,a0,a1,OB1,4);A(g,cx,cy,23,a0,4.6,OB3,1.4);
 for(let i=0;i<8;i++){const a=4.06+i*.185;L(g,cx+Math.cos(a)*25,cy+Math.sin(a)*25,cx+Math.cos(a)*32,cy+Math.sin(a)*32,G0,1)}
 /* estaciones precursoras sobre el anillo */[[4.3,3.6],[4.71,4.4],[5.12,3.6]].forEach(([a,r])=>{const x=cx+Math.cos(a)*30,y=cy+Math.sin(a)*30-r*.7;E(g,x,y+r*.5,r+1.4,r*.5+1,OB0);C(g,x,y,r,OB2);C(g,x-r*.35,y-r*.35,r*.45,OB4);R(g,x-1,y,2,r*.6,G4);ring(g,x,y+r*.4,r+1.8,r*.45,G3,1)});
 [[4.1],[5.32]].forEach(([a])=>{const x=cx+Math.cos(a)*28,y=cy+Math.sin(a)*28;glifo(g,x-1.6,y-1.6,3.2,3.2,G4,G0)});
 [[42,6],[6,8],[44,44]].forEach(([x,y],i)=>roca2(g,x,y,2,['#4a3e30','#6a5a44','#2e261e','#8a7658'],i))};

/* el Cazador del Comprador: la raya negra con los dos puntos de oro */
function raya(g,x,y,k){const P=pts=>pts.map(([a,b])=>[x+a*k,y+b*k]);
 PL(g,P([[0,-14],[28,4],[18,12],[4,12],[0,36],[-4,12],[-18,12],[-28,4]]),N1);PL(g,P([[0,-14],[28,4],[18,12],[4,12],[0,36],[0,-14]]),N0);PL(g,P([[0,-14],[-28,4],[-20,4],[0,-6]]),N3);
 L(g,x-28*k,y+4*k,x-18*k,y+12*k,G2,1*k);L(g,x+28*k,y+4*k,x+18*k,y+12*k,G1,1*k);L(g,x,y+12*k,x,y+34*k,G1,.8*k);
 [-1,1].forEach(s=>{C(g,x+s*2.6*k,y,1.7*k,G4);C(g,x+s*2.6*k,y,.8*k,'#ffffff')})}
/* A · Bajo el anillo: la raya negra pegada a la cara de abajo de un anillo, solo se le ven los dos puntos */
const cazAnillo=g=>{
 /* el anillo por encima */A(g,48,-60,96,.62,2.52,G0,22);A(g,48,-60,96,.62,2.52,G1,16);A(g,48,-60,104,.7,2.44,G3,2.4);A(g,48,-60,86,.62,2.52,OB1,4);
 for(let i=0;i<12;i++){const a=.7+i*.155;L(g,48+Math.cos(a)*88,-60+Math.sin(a)*88,48+Math.cos(a)*103,-60+Math.sin(a)*103,G0,1.2)}
 [[.95,1],[1.35,2],[1.8,1],[2.2,2]].forEach(([a,k])=>{const x=48+Math.cos(a)*96,y=-60+Math.sin(a)*96;glifo(g,x-2,y-2,4,4,k===2?G4:G3,G0)});
 /* la sombra que proyecta */g.globalAlpha=.5;E(g,48,56,34,12,'#000000');g.globalAlpha=1;
 raya(g,48,52,1.25);
 /* naves cazadoras a los lados, en media luna */[[14,78,1],[82,76,-1]].forEach(([x,y,s])=>{PL(g,[[x-8,y-4],[x,y+2],[x+8,y-4],[x+5,y+3],[x,y+6],[x-5,y+3]],N2);C(g,x-6,y-3,1,G4);C(g,x+6,y-3,1,G4)})};
/* B · La red dorada: una trampa tendida entre dos estaciones, con un pecio atrapado y la marca del Comprador */
const cazRed=g=>{
 [[10,30],[86,62]].forEach(([x,y],i)=>{C(g,x,y,9,OB0);C(g,x,y,8,OB2);C(g,x-2,y-2,4,OB4);ring(g,x,y,11,3.6,G3,1.6,i?.2:-.2);C(g,x,y,2,G4)});
 /* la red: dos haces de hilos de oro cruzados */
 const P=(u,v)=>[14+u*68+v*-6,26+u*34+v*26];
 for(let i=0;i<=6;i++){const[a,b]=P(i/6,0),[c,d]=P(i/6,1);L(g,a,b,c,d,G2,1.1)}for(let j=0;j<=4;j++){const[a,b]=P(0,j/4),[c,d]=P(1,j/4);L(g,a,b,c,d,G2,1.1)}
 L(g,10,30,14,26,G3,1.6);L(g,86,62,82,60,G3,1.6);
 /* el pecio atrapado */PL(g,[[34,40],[52,34],[60,40],[58,48],[40,52],[30,48]],'#5a5e68');PL(g,[[34,40],[52,34],[56,38],[36,44]],'#7a7e88');R(g,40,44,3,3,'#2a2e38');R(g,48,42,3,3,'#2a2e38');C(g,56,44,2.4,'#ff7a2a');C(g,56,44,1.2,'#ffd34d');
 /* el nudo con los dos puntos de oro */const[nx,ny]=P(.75,.75);C(g,nx,ny,6,N0);ring(g,nx,ny,6,6,G3,1.2);[-1,1].forEach(s=>{C(g,nx+s*2.2,ny,1.5,G4);C(g,nx+s*2.2,ny,.7,'#ffffff')});
 /* una nave cazadora esperando */PL(g,[[66,10],[74,16],[82,10],[79,18],[74,22],[69,18]],N2);C(g,68,11,1,G4);C(g,80,11,1,G4)};
/* C · El puesto de escucha: una estación negra con una gran antena; desde aquí habla el Comprador */
const cazEscucha=g=>{roca2(g,48,78,22,['#2a2630','#3a3442','#1a1820','#4a4452'],4);
 /* brazos con naves cazadoras amarradas */L(g,30,60,8,52,N3,2.4);L(g,66,60,88,52,N3,2.4);[[8,52],[88,52]].forEach(([x,y])=>{PL(g,[[x-7,y-2],[x,y+3],[x+7,y-2],[x+4,y+4],[x,y+7],[x-4,y+4]],N2);C(g,x-5,y-1,1,G4);C(g,x+5,y-1,1,G4)});
 /* la torre */PL(g,[[34,72],[36,30],[60,30],[62,72]],N1);PL(g,[[34,72],[36,30],[46,30],[44,72]],N2);R(g,36,30,24,2,G2);R(g,34,52,28,1.6,G1);
 /* la cara de la torre con los dos puntos */R(g,40,36,16,12,N0);ring(g,48,42,7,5,G1,1);[-1,1].forEach(s=>{C(g,48+s*3.4,42,2.2,G4);C(g,48+s*3.4,42,1,'#ffffff')});
 /* la antena parabólica */L(g,48,30,48,22,N3,2);g.save();g.translate(48,18);g.rotate(-.5);E(g,0,0,18,7,N2);E(g,0,-1.5,15,4.6,N3);E(g,0,-2,10,2.4,N1);g.restore();L(g,48,18,58,6,G2,1.2);luz(g,58,6,1.8);
 /* señal que sale */[[8,.5],[13,.4]].forEach(([r])=>A(g,58,6,r,-1.2,.2,G1,1.6));
 [[40,62],[52,62],[40,66],[52,66]].forEach(([x,y])=>R(g,x,y,4,2,G1))};

/* ---------- Ojo Rojo reconstruido ---------- */
/* el ojo nuevo: anillo de oro precursor con el iris rojo */
const ojoNuevo=(g,x,y,r)=>{C(g,x,y,r+1.4,OB0);ring(g,x,y,r,r,G3,2.2);C(g,x,y,r-1.4,'#2a0608');C(g,x,y,r*.6,RO);C(g,x+r*.12,y-r*.12,r*.3,'#ffb0a0');C(g,x+r*.2,y-r*.25,r*.12,'#ffffff');A(g,x,y,r,3.6,4.6,G4,1.2)};
/* A · El buque remendado: el crucero de Ojo Rojo, rehecho por el Comprador: la mitad de atrás es negra y oro */
const ojoBuque=g=>{
 /* estela */g.globalAlpha=.55;PL(g,[[2,42],[12,40],[12,58],[2,56]],'#ff9a3c');g.globalAlpha=1;R(g,8,42,6,5,'#ffb547');R(g,8,51,6,5,'#ffd86a');
 /* la mitad de atrás, del Comprador */PL(g,[[12,36],[22,30],[46,30],[46,66],[22,66],[12,60]],N1);PL(g,[[14,38],[23,33],[46,33],[46,46],[14,46]],N3);R(g,14,48,32,1.6,G2);[22,30,38].forEach(x=>{R(g,x,54,4,4,N0);C(g,x+2,56,1.2,G4)});
 /* la mitad de delante, el granate de siempre, con parches */PL(g,[[46,30],[68,30],[82,40],[86,48],[82,58],[68,66],[46,66]],R0);PL(g,[[46,33],[67,33],[79,42],[82,48],[79,55],[67,63],[46,63]],R2);PL(g,[[46,33],[67,33],[79,42],[81,46],[46,46]],R3);
 [[52,50,6,5],[62,38,5,4]].forEach(([x,y,w,h])=>{R(g,x,y,w,h,'#6a6e78');R(g,x,y,w,1,'#9a9ea8');[[x+1,y+1],[x+w-2,y+h-2]].forEach(([a,b])=>R(g,a,b,1,1,'#2a2e38'))});
 /* la costura entre las dos mitades */L(g,46,30,46,66,G3,1.8);[34,42,50,58].forEach(y=>R(g,44.6,y,2.8,2,G4));
 /* el garfio encima y brazos mecánicos */R(g,30,20,14,10,N2);R(g,30,20,14,2,G1);L(g,50,30,58,14,'#8a8e98',2);PL(g,[[58,14],[66,10],[62,18]],'#9a9ea8');A(g,62,10,4,2.4,4.6,'#b8bcc6',1.6);
 L(g,38,66,32,78,N3,2);L(g,32,78,40,84,N3,2);C(g,40,84,2,G2);
 /* el ojo: oro precursor con el iris rojo */ojoNuevo(g,84,48,8)};
/* B · La guarida del anillo: chabolas piratas colgadas de la cara de dentro de un anillo de oro */
const ojoGuarida=g=>{
 /* el anillo, curvado, de abajo a la izquierda a arriba a la derecha */A(g,110,110,92,3.3,4.45,G0,24);A(g,110,110,92,3.3,4.45,G1,18);A(g,110,110,81,3.3,4.45,OB1,4);A(g,110,110,102,3.35,4.4,G3,2.4);
 for(let i=0;i<8;i++){const a=3.38+i*.14;glifo(g,110+Math.cos(a)*96-2,110+Math.sin(a)*96-2,4,4,i%3?G2:G3,G0)}
 /* chabolas de chatarra pegadas al anillo */[[3.55,12,10,R1],[3.85,14,12,'#6a5040'],[4.15,12,9,R2]].forEach(([a,w,h,c],i)=>{const x=110+Math.cos(a)*79,y=110+Math.sin(a)*79;g.save();g.translate(x,y);g.rotate(a+Math.PI/2);w+=4;h+=4;
  R(g,-w/2,0,w,h,c);R(g,-w/2,0,w,2,'#9a6a50');R(g,-w/2,h-2,w,2,R0);R(g,-w/2+2,4,3,3,'#ffb547');R(g,w/2-5,4,3,3,'#ffb547');if(i===1){C(g,1,h/2+1,4,'#2a0608');C(g,1,h/2+1,2.6,RO);C(g,1.8,h/2,.9,'#ffffff')}g.restore()});
 /* la bandera: negra con el ojo rojo */L(g,36,30,36,8,'#9a948a',1.4);PL(g,[[36,8],[54,10],[50,15],[54,20],[36,20]],'#1a1014');C(g,44,14,3,'#5a1a1a');C(g,44,14,1.8,RO);
 /* el ojo nuevo de vigía en lo alto */L(g,60,40,70,26,'#8a8e98',1.6);ojoNuevo(g,72,22,5.4);
 /* la nave de Ojo Rojo amarrada abajo */PL(g,[[52,76],[60,70],[78,70],[86,76],[78,82],[60,82]],R1);PL(g,[[54,76],[61,72],[77,72],[83,76]],R3);C(g,85,76,2.2,RO);L(g,52,76,46,70,'#8a8e98',1);
 [[66,58],[20,70]].forEach(([x,y])=>R(g,x,y,2,2,'#ffb547'))};
/* C · El cazadero: una estación precursora abandonada, atravesada por el garfio de Ojo Rojo */
const ojoCazadero=g=>{
 /* la cadena del garfio, que viene de fuera */for(let i=0;i<8;i++){const x=4+i*5.4,y=86-i*4.6;ring(g,x,y,2.6,1.6,'#8a8e98',1.4,-.7)}
 /* la estación: una esfera de obsidiana con su anillo */ring(g,56,42,36,9,G1,3,-.18,Math.PI,Math.PI*2);
 C(g,56,42,26,OB0);C(g,56,42,24,OB2);C(g,50,36,16,OB3);C(g,46,32,7,OB4);
 for(let i=0;i<6;i++){const a=-2.6+i*.55;glifo(g,56+Math.cos(a)*17-2,42+Math.sin(a)*17-2,4,4,G2)}A(g,56,42,24,3.4,5.4,G3,1.6);
 /* el ojo rojo pintado */C(g,62,48,6,'#2a0608');C(g,62,48,4,'#c21a1a');C(g,61,47,1.6,'#ffb0a0');
 /* el garfio clavado */L(g,42,52,26,66,'#6a6e78',4);L(g,42,52,26,66,'#a8acb6',1.6);PL(g,[[38,50],[46,46],[48,56]],'#c8ccd4');PL(g,[[40,52],[44,46],[46,48]],'#e8ecf0');
 /* chispas y grietas */L(g,46,50,54,58,OB0,1.4);L(g,48,46,58,40,OB0,1.2);[[48,44],[52,54],[44,58],[36,46]].forEach(([x,y],i)=>R(g,x,y,2,2,i%2?'#ffb547':RO));
 ring(g,56,42,36,9,G3,3,-.18,0,Math.PI);C(g,90,36,2,G4);
 /* rastros de luz del ojo nuevo */[[70,80],[78,76],[86,72]].forEach(([x,y],i)=>{R(g,x,y,4-i,1.6,i%2?RO:G4)})};

/* =====================================================================================
   SECTOR 3 · EL CORAZÓN DEL ARCA
   ===================================================================================== */
/* el destino planeta: una sala dorada que flota, con losas, glifos y columnas */
const planetaCorazon=g=>{
 g.globalAlpha=.5;PL(g,[[20,2],[28,2],[34,26],[14,26]],'#fff4d0');g.globalAlpha=1;
 PL(g,[[3,30],[24,20],[45,30],[24,40]],G1);PL(g,[[3,30],[24,20],[45,30],[24,36]],G2);PL(g,[[3,30],[24,40],[24,44],[3,34]],G0);PL(g,[[45,30],[24,40],[24,44],[45,34]],'#36280e');
 [[14,28],[24,25],[34,28],[24,32],[19,30.5],[29,30.5]].forEach(([x,y],i)=>{PL(g,[[x,y-2],[x+3.4,y],[x,y+2],[x-3.4,y]],i%3===1?G4:G3)});
 [[10,27],[38,27],[24,21]].forEach(([x,y],i)=>{R(g,x-2.4,y-17,4.8,17,OB2);R(g,x-2.4,y-17,1.6,17,OB4);R(g,x-3,y-18.5,6,2,G3);R(g,x-3,y-1,6,1.6,G2);R(g,x-.6,y-12,1.2,4,G4)});
 [[6,42],[42,44],[44,10]].forEach(([x,y])=>{R(g,x,y,2,2.4,G2);R(g,x+.6,y+.6,.8,1.2,OB0)})};

/* ---------- el Guardián del Arca ---------- */
/* A · La puerta: dos columnas de obsidiana, el arco con las tres gemas y la luz blanca por la rendija */
const guaPuerta=g=>{
 g.globalAlpha=.5;PL(g,[[38,88],[58,88],[76,94],[20,94]],'#fff4d0');g.globalAlpha=1;
 /* las hojas de la puerta */R(g,26,22,44,66,G0);R(g,28,24,19,62,G1);R(g,49,24,19,62,G1);R(g,28,24,19,2,G3);R(g,49,24,19,2,G2);
 [[32,34],[32,52],[32,70],[53,34],[53,52],[53,70]].forEach(([x,y])=>{R(g,x,y,11,10,G0);R(g,x+1,y+1,9,1.4,G2);glifo(g,x+3.6,y+3,4,5,G3,G0)});
 /* la rendija de luz */R(g,46.6,22,2.8,66,GB);R(g,47.4,22,1.2,66,'#ffffff');
 /* columnas */[[8,0],[70,1]].forEach(([x,s])=>{R(g,x,14,18,78,s?OB1:OB2);R(g,x,14,5,78,OB3);R(g,x-2,10,22,5,OB3);R(g,x-2,10,22,1.6,G3);R(g,x-2,88,22,5,OB1);R(g,x-2,88,22,1.6,G2);
  [28,42,56,70].forEach((y,i)=>glifo(g,x+7,y,5,7,i%2?G2:G4))});
 /* el arco con las tres gemas */g.strokeStyle=OB2;g.lineWidth=9;g.beginPath();g.arc(48,24,26,Math.PI,0);g.stroke();A(g,48,24,30,Math.PI*1.05,Math.PI*1.95,G3,1.8);A(g,48,24,22,Math.PI,0,G2,1.4);
 gema(g,30,14,3.4,GZ);gema(g,48,4.8,3.8,GR);gema(g,66,14,3.4,GE)};
/* B · La luna de anillos: el Guardián de fuera, del tamaño de una luna, con sus anillos que barren */
const guaLuna=g=>{
 ring(g,48,48,44,12,G1,3.4,-.22,Math.PI,Math.PI*2);ring(g,48,48,34,28,G1,2.2,.5,Math.PI*1.1,Math.PI*1.9);
 C(g,48,48,28,OB0);C(g,48,48,27,OB1);C(g,44,44,22,OB2);C(g,40,40,13,OB3);C(g,37,37,5,OB4);
 for(let i=0;i<10;i++){const a=i*.628+.2;glifo(g,48+Math.cos(a)*20-2,48+Math.sin(a)*20-2.4,4,4.8,i%3?G2:G3)}
 A(g,48,48,27,3.5,5.3,G3,1.6);C(g,48,48,9,OB0);ring(g,48,48,9,9,G2,1.6);luz(g,48,48,5);
 ring(g,48,48,44,12,G3,3.4,-.22,0,Math.PI);ring(g,48,48,34,28,G3,2.2,.5,Math.PI*.1,Math.PI*.9);
 /* drones a su alrededor */[[10,22],[86,70],[80,14]].forEach(([x,y])=>{ring(g,x,y,3.4,3.4,G2,1.6);C(g,x,y,1.2,G4)})};
/* C · El coloso dormido: arrodillado ante la luz de la puerta, con la máscara de oro y las tres gemas */
const guaColoso=g=>{
 /* la puerta, detrás, entreabierta */R(g,18,6,60,72,G0);R(g,20,8,27,70,G1);R(g,49,8,27,70,G1);[[23,12],[53,12]].forEach(([x,y])=>{R(g,x,y,21,8,G0);glifo(g,x+8,y+1.6,4,5,G3,G0)});R(g,46,6,4,72,GB);R(g,47.2,6,1.6,72,'#ffffff');
 /* el suelo */PL(g,[[4,84],[48,76],[92,84],[48,92]],G1);PL(g,[[4,84],[48,76],[92,84],[48,86]],G2);[[26,82],[48,80],[70,82]].forEach(([x,y])=>glifo(g,x-2,y-1,4,3,G4,G0));
 /* rodillas y piernas */E(g,30,76,10,6,OB1);E(g,66,76,10,6,OB2);R(g,22,70,16,8,OB1);R(g,58,70,16,8,OB2);
 /* cuerpo */PL(g,[[24,34],[72,34],[66,70],[30,70]],OB1);PL(g,[[24,34],[48,34],[48,70],[30,70]],OB3);R(g,28,60,40,2,G3);
 /* brazos apoyados */PL(g,[[16,38],[24,34],[28,62],[18,72]],OB2);PL(g,[[80,38],[72,34],[68,62],[78,72]],OB1);E(g,17,74,5,3.6,G2);E(g,79,74,5,3.6,G1);
 /* las tres gemas del pecho */gema(g,36,48,3.2,GZ);gema(g,48,48,3.6,GR);gema(g,60,48,3.2,GE);
 /* la máscara */PL(g,[[36,12],[60,12],[62,24],[48,34],[34,24]],G3);PL(g,[[48,12],[60,12],[62,24],[48,34]],G2);R(g,39,20,6,2,OB0);R(g,51,20,6,2,OB0);L(g,48,12,48,32,G1,1);
 PL(g,[[36,12],[48,12],[46,15],[37,15]],GB)};

/* ---------- Hask con armadura precursora ---------- */
/* A · El campamento: módulos de la Armada sobre las losas de oro, la lanzadera de Hask y su bandera */
const hasCampamento=g=>{
 /* losas del Arca */PL(g,[[2,72],[48,58],[94,72],[48,88]],G1);PL(g,[[2,72],[48,58],[94,72],[48,82]],G2);PL(g,[[2,72],[48,88],[48,93],[2,77]],G0);PL(g,[[94,72],[48,88],[48,93],[94,77]],'#36280e');
 [[22,72],[48,66],[74,72],[48,80]].forEach(([x,y])=>glifo(g,x-2,y-1.4,4,3,G4,G0));
 /* módulos */[[14,52,18,14],[34,46,20,18]].forEach(([x,y,w,h])=>{R(g,x,y,w,h,A1);R(g,x,y,w,2.4,A3);R(g,x,y+h-3,w,3,A0);R(g,x+3,y+5,4,3,AL);R(g,x+w-7,y+5,4,3,AL);R(g,x,y+h*.55,w,1.4,AO)});
 /* la lanzadera */PL(g,[[58,62],[74,46],[90,60],[84,66],[64,66]],A1);PL(g,[[58,62],[74,46],[76,60],[62,62]],A3);R(g,70,54,6,3,AL);L(g,64,66,62,72,A3,1.6);L(g,84,66,86,72,A3,1.6);R(g,72,60,2,6,AO);
 /* la bandera de la Armada */L(g,30,46,30,14,A3,1.6);PL(g,[[30,14],[52,16],[52,30],[30,28]],A2);PL(g,[[30,14],[52,16],[52,19],[30,17]],A3);R(g,30,23,22,2,AO);PL(g,[[40,18],[44,22],[40,26],[36,22]],AO);
 /* foco */L(g,10,52,10,22,A3,1.4);R(g,6,18,8,5,A0);luz(g,10,20.5,2,AL);g.globalAlpha=.45;PL(g,[[12,22],[30,44],[20,48]],'#9fd8ff');g.globalAlpha=1;
 /* el visor de Hask, en la puerta del módulo */R(g,40,54,8,10,A0);R(g,41,56,6,1.6,'#7fe3ff')};
/* B · La armería precursora: la exoarmadura vacía en su cuna de anillos, esperando a Hask */
const hasArmeria=g=>{
 /* pedestal */PL(g,[[20,82],[48,74],[76,82],[48,90]],OB2);PL(g,[[20,82],[48,90],[48,94],[20,86]],OB0);PL(g,[[76,82],[48,90],[48,94],[76,86]],OB1);[[34,82],[48,79],[62,82]].forEach(([x,y])=>glifo(g,x-2,y-1,4,3,G3));
 /* mitad de atrás de los anillos de la cuna */[[30,30,8],[56,28,7]].forEach(([y,rx,ry])=>ring(g,48,y,rx,ry,G1,3,0,Math.PI,Math.PI*2));
 /* la armadura de bronce */const B0='#4a3420',B1='#7a5a34',B2='#a8804a',B3='#d0a868';
 R(g,36,58,9,20,B0);R(g,51,58,9,20,B1);R(g,35,74,11,5,B1);R(g,50,74,11,5,B2);
 PL(g,[[32,30],[64,30],[61,60],[35,60]],B1);PL(g,[[32,30],[48,30],[48,60],[35,60]],B2);R(g,34,46,28,2,G3);C(g,48,40,3.4,B0);C(g,48,40,2,'#7fe3ff');
 E(g,28,34,6,7,B1);E(g,68,34,6,7,B0);R(g,23,38,7,16,B2);R(g,66,38,7,16,B1);E(g,26,56,4,3.4,B3);E(g,70,56,4,3.4,B2);
 R(g,40,14,16,15,B1);R(g,40,14,16,3,B3);R(g,42,19,12,5,'#10242c');R(g,42,20,12,1.6,'#7fe3ff');R(g,42,23,12,1,'#3ab0c8');
 L(g,32,30,35,60,B3,1.2);
 /* mitad de delante de los anillos */[[30,30,8],[56,28,7]].forEach(([y,rx,ry])=>ring(g,48,y,rx,ry,G3,3,0,0,Math.PI));
 /* brazos de la cuna */L(g,14,84,18,20,OB3,3);L(g,82,84,78,20,OB2,3);[20,40,60].forEach(y=>{glifo(g,14.4,y,4,6,G2);glifo(g,77.6,y,4,6,G2)});luz(g,18,18,2);luz(g,78,18,2)};
/* C · La barricada del pasillo: un pasillo dorado hacia la puerta, cerrado por los escudos de la guardia de Hask */
const hasBarricada=g=>{
 /* la luz de la puerta, al fondo */R(g,40,20,16,30,'#fff4d0');R(g,45,20,6,30,'#ffffff');
 /* el pasillo: costillas de oro que se acercan */for(let i=0;i<4;i++){const k=1-i*.22,w=46*k,h=44*k,cy=36+i*1;g.strokeStyle=i%2?G1:G2;g.lineWidth=5*k+1;g.beginPath();g.moveTo(48-w,cy+h);g.lineTo(48-w,cy-h*.3);g.quadraticCurveTo(48,cy-h*1.1,48+w,cy-h*.3);g.lineTo(48+w,cy+h);g.stroke()}
 g.strokeStyle=G3;g.lineWidth=1.6;g.beginPath();g.moveTo(4,80);g.lineTo(4,22);g.quadraticCurveTo(48,-12,92,22);g.lineTo(92,80);g.stroke();
 /* suelo */PL(g,[[6,82],[40,50],[56,50],[90,82]],G0);PL(g,[[16,82],[42,54],[54,54],[80,82]],G1);[[48,60],[48,70]].forEach(([x,y],i)=>glifo(g,x-2,y,4,3+i,G3,G0));
 /* la barricada: escudos de la Armada */[[14,66],[30,64],[46,63],[62,64],[78,66]].forEach(([x,y],i)=>{PL(g,[[x-7,y],[x+7,y],[x+6,y+18],[x-6,y+18]],i%2?A1:A2);R(g,x-7,y,14,2,A3);R(g,x-6,y+8,12,1.6,AO)});
 /* los visores de la guardia y el de Hask, más grande */[[22,61],[38,60],[58,60],[70,61]].forEach(([x,y])=>{R(g,x-3,y-3,6,4,A0);R(g,x-2.4,y-2,4.8,1.4,'#7fe3ff')});
 R(g,42,52,12,9,'#4a3420');R(g,43,54,10,2.4,'#7fe3ff');R(g,44,50,8,2,AO)};

/* =====================================================================================
   DESTINOS PROPIOS (diseño 48): el control de la Armada y las tres cerraduras
   ===================================================================================== */
/* A · La ranura con su símbolo: placa de obsidiana con su gema grande y las otras dos apagadas */
const cerrRanura=f=>g=>{const F=FR[f];C(g,24,24,21,G0);C(g,24,24,19.6,G2);C(g,23,23,19,G3);C(g,24,24,17,OB1);C(g,22,22,13,OB2);
 for(let i=0;i<12;i++){const a=i*.5236;R(g,24+Math.cos(a)*18.3-.8,24+Math.sin(a)*18.3-.8,1.6,1.6,G1)}
 /* las tres ranuras: la suya, encendida; las otras, apagadas */
 ['zumbido','reflejo','eco'].forEach((k,i)=>{const a=-1.5708+i*2.094,x=24+Math.cos(a)*11.5,y=24+Math.sin(a)*11.5;C(g,x,y,3.6,OB0);if(k===f){C(g,x,y,2.8,F[1]);C(g,x-.6,y-.6,1.2,F[2])}else C(g,x,y,2.2,OB3)});
 /* el símbolo grande en el centro */g.globalAlpha=.6;C(g,24,25,9,F[0]);g.globalAlpha=1;simbolo(g,f,24,25,6)};
/* B · El altar con su eco: un pedestal de obsidiana y, encima, algo de su campaña */
const cerrAltar=f=>g=>{const F=FR[f];
 /* pedestal */PL(g,[[8,40],[24,34],[40,40],[24,46]],OB2);PL(g,[[8,40],[24,46],[24,47.5],[8,42]],OB0);PL(g,[[40,40],[24,46],[24,47.5],[40,42]],OB1);
 PL(g,[[14,36],[34,36],[32,26],[16,26]],OB1);PL(g,[[14,36],[24,36],[24,26],[16,26]],OB3);R(g,15,26,18,1.6,G3);R(g,14,34,20,1.4,G2);gema(g,24,31,2.4,F);
 if(f==='zumbido'){/* una colmena de quitina verde con su panal */E(g,24,21,11,7,'#24402a');E(g,22,19,9,5.4,'#3a6a40');
  [[18,18],[24,16],[30,19],[21,23],[27,23]].forEach(([x,y])=>{PL(g,hexa(x,y,2.6),'#1a2a1c');PL(g,hexa(x,y,1.8),F[1]);R(g,x-.6,y-.6,1,1,F[2])});
  [[10,10],[38,8],[34,4]].forEach(([x,y],i)=>{E(g,x,y,2.2,1.6,'#2a4a2e');R(g,x-.4,y-.4,1,1,F[2]);L(g,x-2,y-1,x-3,y-3,'#7a9a7e',.8);L(g,x+2,y-1,x+3,y-3,'#7a9a7e',.8)})}
 if(f==='reflejo'){/* un manojo de cristales azules del Velo */[[24,4,30,26,18,26,F[1]],[15,12,20,26,11,26,F[0]],[34,10,38,26,29,26,F[1]],[29,16,32,26,26,26,F[2]]].forEach(([x,y,x1,y1,x2,y2,c])=>{PL(g,[[x,y],[x1,y1],[x2,y2]],c);PL(g,[[x,y],[(x1+x2)/2,y1],[x2,y2]],'rgba(255,255,255,.35)')});
  R(g,21.4,10,1.4,6,'#ffffff');[[8,18],[40,16]].forEach(([x,y])=>{PL(g,[[x,y-2.4],[x+1.6,y],[x,y+2.4],[x-1.6,y]],F[2])})}
 if(f==='eco'){/* un arco de hueso de leviatán y las ondas cian que canta */A(g,24,30,13,3.3,6.12,HU1,3.4);A(g,24,30,13,3.5,4.6,HU3,1.2);
  [[6,F[2]],[10,F[1]]].forEach(([r,c])=>{A(g,24,20,r,-.9,.9,c,1.6);A(g,24,20,r,2.24,4.04,c,1.6)});C(g,24,20,2.4,F[2]);C(g,23.4,19.4,1,'#ffffff');
  [[6,8],[42,10]].forEach(([x,y])=>{E(g,x,y,2.4,1.2,GE[0]);R(g,x+1,y-.4,.8,.8,F[2])})}};

/* =====================================================================================
   DESTINOS DE SIEMPRE ADAPTADOS (diseño 48)
   ===================================================================================== */
/* base: un puesto de la Armada atornillado a unas ruinas de obsidiana */
const basePuesto=g=>{roca2(g,24,34,18,['#2a2630','#3e3750','#1e1a26','#5c5270'],2);
 PL(g,[[6,30],[8,14],[12,10],[14,30]],OB2);R(g,9,16,3,3,G3);R(g,9,22,3,3,G2);PL(g,[[34,30],[36,8],[40,4],[42,30]],OB1);R(g,37,12,3,3,G3);R(g,37,19,3,3,G2);
 R(g,13,18,22,13,A1);R(g,13,18,22,2,A3);R(g,13,28,22,3,A0);[[15,22],[20,22],[25,22],[30,22]].forEach(([x,y],i)=>R(g,x,y,3,2.4,i===1?'#ff4d6d':AL));R(g,13,25.6,22,1.2,AO);
 R(g,18,10,8,8,A2);R(g,18,10,8,1.6,A3);R(g,20,12,4,2,AL);L(g,22,10,22,2,A3,1);PL(g,[[22,2],[30,3.6],[22,6]],A2);R(g,25,3,2,1.6,AO);
 E(g,24,33,5,2.4,A0);E(g,24,33.4,3.4,1.4,AL)};
/* patrulla: tres cazas de la Armada con piezas precursoras */
const patrullaA=g=>{const n=(x,y,k)=>{PL(g,[[x,y-9*k],[x+7*k,y+6*k],[x+3*k,y+4*k],[x,y+5*k],[x-3*k,y+4*k],[x-7*k,y+6*k]],A2);PL(g,[[x,y-9*k],[x+7*k,y+6*k],[x+3*k,y+4*k],[x,y-2*k]],A1);
  R(g,x-5*k,y+2.6*k,10*k,1.2*k,AO);E(g,x,y-2*k,1.6*k,3*k,A0);R(g,x-.6,y-3.6*k,1.2,1.4*k,AL);R(g,x-2*k,y+5*k,4*k,2*k,AL);R(g,x-1*k,y+6*k,2*k,2.4*k,'#eaf8ff');C(g,x,y+.6*k,1*k,G4)};
 n(14,20,1);n(34,28,1);n(24,10,.7)};
/* mercante: un carguero de suministros de la Armada */
const mercanteA=g=>{R(g,3,20,8,16,A1);R(g,4,22,5,3,AL);R(g,6,14,4,6,A0);L(g,8,14,8,9,A3,1);C(g,8,9,1.2,AL);R(g,10,26,26,4,A0);
 [[11,A2],[19,'#4a6a8a'],[27,A2]].forEach(([x,c])=>{R(g,x,18,7.5,8,c);R(g,x+1,19,5.5,1,'rgba(255,255,255,.25)');R(g,x,22,7.5,1.2,AO)});
 [[11,'#4a6a8a'],[19,A2],[27,'#3a5268']].forEach(([x,c])=>{R(g,x,30,7.5,7,c);R(g,x+2,32,3.4,2.4,A0)});
 PL(g,[[35,19],[42,22],[46,27],[42,33],[35,37]],A2);PL(g,[[35,19],[42,22],[44,25],[35,25]],A3);R(g,39,24,4,2,AL);R(g,0,22,3,4,AL);R(g,0,30,3,4,AL)};
/* pecio: los restos de un leviatán muerto ante el Arca, con un orbe precursor de guardia */
const pecioLev=g=>{
 /* cráneo */PL(g,[[2,22],[10,14],[20,14],[24,20],[22,28],[12,30],[4,28]],HU1);PL(g,[[2,22],[10,14],[20,14],[22,18],[6,20]],HU3);C(g,13,21,2.6,'#2a2420');C(g,13,21,1,'#7fe3ff');
 [[6,28],[10,30],[14,30],[18,29]].forEach(([x,y])=>PL(g,[[x,y],[x+2,y],[x+1,y+3.4]],HU2));
 /* espinazo y costillas */L(g,24,22,46,26,HU1,2.4);L(g,24,21.4,46,25.4,HU3,.8);[28,33,38,43].forEach((x,i)=>{const y=22.6+i*1.1;A(g,x,y+8,8-i,3.5,5.9,HU1,1.8);A(g,x,y-6,7-i,.4,2.8,HU0,1.4)});
 /* el orbe de guardia */ring(g,34,40,7,2.4,G1,1.2,0,Math.PI,Math.PI*2);C(g,34,40,4.4,OB1);C(g,33,39,2.4,OB3);luz(g,34,40,1.6);ring(g,34,40,7,2.4,G3,1.2,0,0,Math.PI);
 [[40,8],[6,40],[22,44]].forEach(([x,y])=>R(g,x,y,2,1.4,HU0))};

/* =====================================================================================
   FONDOS LEJANOS (512×288, tenues)
   ===================================================================================== */
function azarL(sem){let s=sem;return()=>{s=(s*9301+49297)%233280;return s/233280}}
/* el Arca entera, lejos: una puerta del tamaño de una luna, con sus anillos y la rendija de luz */
const lejArca=g=>{const cx=410,cy=78,r=azarL(29);g.save();
 const h=g.createRadialGradient(cx,cy,10,cx,cy,120);h.addColorStop(0,'rgba(255,230,160,.16)');h.addColorStop(1,'rgba(255,200,100,0)');g.fillStyle=h;g.fillRect(cx-130,cy-130,260,260);
 g.globalAlpha=.55;g.strokeStyle='#8a6a2a';g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,96,24,-.2,Math.PI,Math.PI*2);g.stroke();
 g.fillStyle='#0e0c12';g.beginPath();g.arc(cx,cy,44,0,7);g.fill();g.strokeStyle='#5a4a2a';g.lineWidth=1;g.beginPath();g.arc(cx,cy,44,0,7);g.stroke();
 for(let i=0;i<24;i++){const a=i/24*6.283;g.fillStyle='rgba(224,184,74,.5)';g.fillRect(cx+Math.cos(a)*36-1,cy+Math.sin(a)*36-1,2,2)}
 g.fillStyle='rgba(255,244,208,.7)';g.fillRect(cx-.6,cy-38,1.2,76);const sl=g.createLinearGradient(cx-14,0,cx+14,0);sl.addColorStop(0,'rgba(255,244,208,0)');sl.addColorStop(.5,'rgba(255,244,208,.22)');sl.addColorStop(1,'rgba(255,244,208,0)');g.fillStyle=sl;g.fillRect(cx-14,cy-40,28,80);
 g.strokeStyle='#c9a24a';g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,96,24,-.2,0,Math.PI);g.stroke();g.strokeStyle='#6a5428';g.lineWidth=1;g.beginPath();g.ellipse(cx,cy,74,62,.6,.3,2.4);g.stroke();
 /* la flota, lucecitas azules delante */for(let i=0;i<14;i++){const x=cx-150+r()*120,y=cy+40+r()*60;g.fillStyle=`rgba(159,216,255,${.25+r()*.35})`;g.fillRect(x,y,1,1)}
 g.restore()};
/* los anillos: arcos de oro gigantescos que cruzan el cielo, con glifos encendidos */
const lejAnillos=g=>{const r=azarL(41);g.save();
 [[620,420,470,26,.4,'rgba(168,132,46,.2)'],[620,420,420,10,.3,'rgba(224,184,74,.16)'],[-120,-260,420,14,.35,'rgba(122,92,36,.2)']].forEach(([cx,cy,R,w,a,col])=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke()});
 g.strokeStyle='rgba(255,216,106,.25)';g.lineWidth=1;g.beginPath();g.arc(620,420,483,3.4,4.7);g.stroke();
 for(let i=0;i<30;i++){const a=3.3+r()*1.5,R=462+r()*16,x=620+Math.cos(a)*R,y=420+Math.sin(a)*R;g.fillStyle=`rgba(255,216,106,${.2+r()*.35})`;g.fillRect(x,y,2,2)}
 for(let i=0;i<12;i++){const a=.5+r()*1.2,R=415+r()*10,x=-120+Math.cos(a)*R,y=-260+Math.sin(a)*R;g.fillStyle=`rgba(255,216,106,${.2+r()*.3})`;g.fillRect(x,y,2,2)}
 g.restore()};

/* =====================================================================================
   REGISTRO
   ===================================================================================== */
CAMPANAS.push({
 id:'arca',n:'El Arca',col:'#e0b84a',
 sectores:[
  {n:'La Antesala',d:'Más allá del cementerio: ruinas precursoras de obsidiana y oro, y la flota de la Armada bloqueando el paso.',
   cielo:['#120f18','#05040a','rgba(201,162,74,.12)'],
   planeta:{n:'Las ruinas de la Antesala',f:planetaAntesala},
   propios:['control'],
   jefe:{n:'La nave insignia de Hask',ops:{
    a:{n:'A · El bloqueo',d:'La insignia atravesada en el paso, con su lanza de oro bajo la proa, dos fragatas de escolta y una fila de balizas azules de lado a lado.',f:insBloqueo},
    b:{n:'B · El dique de hueso',d:'Fondeada dentro del costillar de un leviatán muerto, como en un dique seco, con los focos de la Armada encendidos sobre el hueso.',f:insDique},
    c:{n:'C · El arco tomado',d:'La flota ha convertido un gran arco precursor en su puerta: andamios y focos sobre la obsidiana, y la insignia de frente, amarrada en medio.',f:insArco}}},
   elite:{n:'El Heraldo',ops:{
    a:{n:'A · El nicho',d:'Un monolito de obsidiana con un nicho. Dentro duerme el Heraldo, con los cuatro brazos recogidos, y su ojo se enciende al oír la llave.',f:herNicho},
    b:{n:'B · Los tres portales',d:'Una losa de obsidiana que flota, con tres portales de oro abiertos de los que salen vigías. El ojo del Heraldo los vigila desde arriba.',f:herPortales},
    c:{n:'C · La torre que canta',d:'Una aguja de obsidiana con cuatro anillos de oro alrededor y el ojo en la punta, que suelta ondas: «que se abran los caminos».',f:herTorre}}}},
  {n:'Los Anillos',d:'Anillos gigantes giran alrededor del Arca. Dentro hay estaciones precursoras abandonadas, y Ojo Rojo caza entre ellas.',
   cielo:['#15110a','#060504','rgba(224,184,74,.13)'],
   planeta:{n:'Dentro de los anillos',f:planetaAnillos},
   propios:[],
   jefe:{n:'El Cazador del Comprador',ops:{
    a:{n:'A · Bajo el anillo',d:'La raya negra pegada a la cara de abajo de un anillo, en su sombra. Solo se le ven los dos puntos de oro del Comprador y dos naves cazadoras.',f:cazAnillo},
    b:{n:'B · La red dorada',d:'Una trampa: una red de hilos de oro tendida entre dos estaciones, con un pecio atrapado y la marca del Comprador en el nudo.',f:cazRed},
    c:{n:'C · El puesto de escucha',d:'Una torre negra con una gran antena y los dos puntos de oro en la cara, y naves cazadoras amarradas. Desde aquí habla el Comprador.',f:cazEscucha}}},
   elite:{n:'Ojo Rojo, con piezas precursoras',ops:{
    a:{n:'A · El buque remendado',d:'Su crucero granate, rehecho por el Comprador: la mitad de atrás es negra y oro, lleva parches y un garfio, y en la proa, el ojo nuevo de oro.',f:ojoBuque},
    b:{n:'B · La guarida del anillo',d:'Chabolas piratas colgadas de la cara de dentro de un anillo de oro, con su bandera del ojo rojo y el ojo nuevo vigilando en lo alto.',f:ojoGuarida},
    c:{n:'C · El cazadero',d:'Una estación precursora abandonada, atravesada por su garfio, con el ojo rojo pintado y rastros de luz alrededor: así caza entre los anillos.',f:ojoCazadero}}}},
  {n:'El Corazón del Arca',d:'Dentro del Arca: salas doradas, glifos que se encienden y, al fondo, la puerta.',
   cielo:['#1a1408','#070503','rgba(255,232,170,.12)'],
   planeta:{n:'Las salas doradas',f:planetaCorazon},
   propios:['cerrZ','cerrR','cerrE'],
   jefe:{n:'El Guardián del Arca',ops:{
    a:{n:'A · La puerta',d:'La puerta del Arca entre dos columnas de obsidiana con glifos, las tres gemas en el arco y una rendija de luz blanca. No se ve qué hay detrás.',f:guaPuerta},
    b:{n:'B · La luna de anillos',d:'El Guardián de fuera: una esfera de obsidiana del tamaño de una luna, con glifos, un ojo de oro y anillos que giran y barren.',f:guaLuna},
    c:{n:'C · El coloso dormido',d:'El coloso de la máscara de oro, arrodillado ante la luz de la puerta, con las tres gemas de los fragmentos en el pecho.',f:guaColoso}}},
   elite:{n:'Hask, con armadura precursora',ops:{
    a:{n:'A · El campamento',d:'La Armada ha acampado sobre las losas de oro: módulos grises, la bandera del almirante, un foco y la lanzadera en la que huyó.',f:hasCampamento},
    b:{n:'B · La armería precursora',d:'La exoarmadura de bronce, vacía, en su cuna de anillos de oro, con el visor cian encendido. Hask viene a por ella.',f:hasArmeria},
    c:{n:'C · La barricada',d:'Un pasillo dorado que lleva a la luz de la puerta, cerrado por los escudos de su guardia. En medio, el visor de Hask.',f:hasBarricada}}}}],
 propios:{
  control:{n:'Control de la Armada',t:'CONTROL',col:'#c9a227',ops:{
   a:{n:'A · Corbeta de guardia',d:'Una corbeta de la Armada con dos fragatas al lado y el foco de inspección encendido. Es el dibujo del juego, con más detalle.',f:ctlCorbeta},
   b:{n:'B · Barrera de balizas',d:'Dos torres de balizas con rayos azules de una a otra y la placa del almirante en medio, como un paso fronterizo.',f:ctlBarrera}}},
  cerrZ:{n:'Cerradura del Zumbido',t:'CERRADURA',col:'#7dff9a',ops:{
   a:{n:'A · La ranura con su símbolo',d:'Placa redonda de obsidiana y oro con su gema verde encendida (las otras dos, apagadas) y el panal del Enjambre en el centro.',f:cerrRanura('zumbido')},
   b:{n:'B · El altar con su eco',d:'Un altar de obsidiana con su gema; encima ha crecido una colmena de quitina verde, con bichos alrededor.',f:cerrAltar('zumbido')}}},
  cerrR:{n:'Cerradura del Reflejo',t:'CERRADURA',col:'#7ddcf7',ops:{
   a:{n:'A · La ranura con su símbolo',d:'La misma placa, con su gema azul encendida y un cristal tallado del Velo en el centro.',f:cerrRanura('reflejo')},
   b:{n:'B · El altar con su eco',d:'El mismo altar, coronado por un manojo de cristales azules del Velo.',f:cerrAltar('reflejo')}}},
  cerrE:{n:'Cerradura del Eco',t:'CERRADURA',col:'#7fe3ff',ops:{
   a:{n:'A · La ranura con su símbolo',d:'La misma placa, con su gema cian encendida y las ondas del canto del Leviatán en el centro.',f:cerrRanura('eco')},
   b:{n:'B · El altar con su eco',d:'El mismo altar, con un arco de hueso de leviatán encima y las ondas cian que canta.',f:cerrAltar('eco')}}}},
 adaptados:{
  base:{n:'Puesto de la Armada',d:'Un puesto de la Armada atornillado a unas ruinas de obsidiana (en los Anillos sería la guarida de Ojo Rojo, y en el Corazón, un campamento).',f:basePuesto},
  patrulla:{n:'Patrulla de la Armada',d:'Cazas grises de Hask con piezas precursoras de oro.',f:patrullaA},
  mercante:{n:'Carguero de la Armada',d:'Un carguero de suministros de la flota, gris y azul.',f:mercanteA},
  pecio:{n:'Restos de leviatán',d:'El cráneo y el costillar de un leviatán muerto ante el Arca, con un orbe precursor de guardia.',f:pecioLev}},
 lejanos:{
  arca:{n:'El Arca, a lo lejos',d:'Una puerta del tamaño de una luna, oscura, con su anillo de oro, glifos y una rendija de luz blanca; delante, las lucecitas de la flota.',f:lejArca},
  anillos:{n:'Los anillos',d:'Arcos de oro gigantescos que cruzan el cielo de lado a lado, con glifos encendidos.',f:lejAnillos}}
});
})();
return CAMPANAS})();
