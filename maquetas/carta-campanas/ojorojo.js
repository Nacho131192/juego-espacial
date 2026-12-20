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
