/* Campaña del Arca · fase 0: bocetos de enemigos, lugartenientes, jefes e iconos para elegir antes de implementar.
   Mismas primitivas que el juego (gfx.js). Personas mirando a la derecha; naves y criaturas grandes con el morro hacia abajo.
   Lenguaje precursor (el de la nave Arca y sus cazas): bronce oscuro casi negro, anillos de oro y luz cian.
   La Armada de Hask: gris y oro con piezas precursoras. Los cazadores del Comprador: negro y oro, con su marca,
   dos puntos de luz dorada. Ver docs/campana-arca.md. */

/* ---------- colores ---------- */
const K1='#2a2418',K2='#211c12',K3='#3a3220',K4='#4a4030',KO='#e0b84a',KO2='#a8842e',KO3='#c9a24a',KL='#7fe3ff',KB='#fff4d0';
const AA1='#5a6470',AA2='#3e4650',AA3='#2a3038',AAO='#c9a227';
const CN1='#18161c',CN2='#24222a',CN3='#34303c',CNO='#e0b84a';
const ARC_PALETAS={
 bronce:{n:'Bronce y cian',d:'La de la nave Arca y los cazas precursores: bronce oscuro, oro y luz cian.',m:{}},
 obsidiana:{n:'Obsidiana y oro',d:'Más negro y más dorado: la luz también es de oro.',m:{[K1]:'#1c1a22',[K2]:'#141218',[K3]:'#2a2630',[K4]:'#3a3442',[KL]:'#ffd86a'}},
 marfil:{n:'Marfil y oro',d:'Piedra clara y oro, como un templo; la luz sigue siendo cian.',m:{[K1]:'#8a7a5a',[K2]:'#6a5c44',[K3]:'#a89870',[K4]:'#c0b08a'}}};

/* ---------- piezas comunes ---------- */
/* arco de anillo (elipse) hecho con trazos; a0..a1 en grados (0 = derecha, 90 = abajo) */
const anilloK=(cx,cy,rx,ry,w,col,a0=0,a1=360)=>{const L=[],n=Math.max(8,Math.round((a1-a0)/15));for(let i=0;i<n;i++){const t0=(a0+(a1-a0)*i/n)*Math.PI/180,t1=(a0+(a1-a0)*(i+1)/n)*Math.PI/180;
 L.push(['l',cx+Math.cos(t0)*rx,cy+Math.sin(t0)*ry,cx+Math.cos(t1)*rx,cy+Math.sin(t1)*ry,w,col])}return L};
/* luz precursora: un punto cian con centro blanco */
const luzK=(x,y,r=1.4,col=KL)=>[['e',x,y,r,r,col,{glow:1}],['e',x,y,r*.45,r*.45,'#ffffff',{glow:1}]];
/* glifo grabado: placa de oro con una marca */
const glifoK=(x,y,w=3,h=4,col=KO)=>[['r',x,y,w,h,col],['r',x+w/2-.4,y+.8,.8,h-1.6,K2]];
/* la marca del Comprador: dos puntos de luz dorada */
const marcaC=(x,y,s=2.4)=>[['e',x-s/2,y,.9,.9,'#ffd86a',{glow:1}],['e',x+s/2,y,.9,.9,'#ffd86a',{glow:1}]];
/* soldado de la Armada (el pirata de referencia sin espada, de gris) */
const sinPanuelo=P=>P.filter(p=>!p.includes('#a8283e')&&!p.includes('#7a1a2a'));
const soldadoA=f=>RE(sinPanuelo(sinEspada(PIR(f))),{'#c8324e':AA1,'#a8283e':AA2,'#e6e0d0':'#8a929e','#7a5034':AA2,'#3a2c44':AA3});
/* gorra de oficial de la Armada (para Hask) */
const gorraA=(x,y)=>[['r',x-4.4,y,8.8,2.2,AA2],['r',x-3.6,y-2.4,7.2,2.6,AA1],['r',x-4.4,y+1.4,8.8,.8,AAO]];
/* Ojo Rojo reconstruido tal como está en el juego (juego/js/leviatan.js) */
const LHIE='#4a4e56',LHIE2='#2a2c32',LACE='#c8ccd4';
const OJOREC=f=>T([
 ...OJO(f),['p',[18.6,10,25,9,25.6,19,20,20.4],'#6a6e76'],['e',23.2,14,2.6,2,'#2a2c32'],['e',23.2,14,1.8,1.4,'#ff4d6d',{glow:1}],['r',22.6,13.5,.8,.5,'#ffffff',{glow:1}],
 ['r',6,26,8,15,LHIE],['r',7,40,6,3,LHIE2],['p',[5,43,8,52,10,45],LACE],['p',[10,43,13,52,15,45],LACE],
 ...DT([['l',19,10.4,24.6,9.4,.5,'#a8aeb8',1],...[[19.6,12],[20,18],[24,18],[24.4,10.6]].map(([x,y])=>['r',x,y,.6,.6,'#c8cfd8',1]),['l',7,27,7,39,.5,'#8a8f98',1],['l',10,28,10,38,.6,LHIE2,.2],['r',6,32,8,.6,'#c8a040',1]])],1,0);

/* =====================================================================================
   ENEMIGOS: defensas precursoras, la Armada de Hask y los cazadores del Comprador
   ===================================================================================== */
const ARC_ENEMIGOS={
vigia:{n:'Vigía',grupo:'Defensas precursoras · tierra',rol:'Autómata con un ojo dorado: apunta (se ve la línea), avisa y dispara una ráfaga.',tipo:'bicho',alts:[
 {id:'A',t:'Autómata de un ojo',d:'Cuerpo de obsidiana estrecho, bandas de oro y un ojo grande en la cabeza. Camina sobre dos patas finas.',w:26,h:34,P:f=>[
  ['l',10,24,8+f,33,1.6,K3],['l',16,24,18-f,33,1.6,K3],['p',[7,12,19,12,18,26,8,26],K1,{g:'c'}],['p',[13,12,19,12,18,26,13,26],K2,{g:'c'}],
  ['r',7,16,12,1.4,KO],['r',8,21,10,1.2,KO2],['e',13,7,6,6,K3],['e',13,7,4,4,K2],...luzK(13,7,2.4),...anilloK(13,7,6.4,6.4,.6,KO,200,340),
  ['p',[19,15,24,17,19,19],K3],...luzK(23.4,17,.8),...DT([['l',7,12,8,26,.5,KO3,.9],['l',9,4,17,4,.5,KB,.8]])]},
 {id:'B',t:'Torre-ojo flotante',d:'Una columna hexagonal que flota sin patas, con un anillo de oro alrededor del ojo y aletas doradas.',w:26,h:34,P:f=>[
  ['e',13,32,7,1.6,'#0a0806'],['p',[9,8,17,8,19,14,17,26,9,26,7,14],K1,{g:'c'}],['p',[13,8,17,8,19,14,17,26,13,26],K2,{g:'c'}],
  ['p',[7,14,2,11-f,4,18],KO2],['p',[19,14,24,11-f,22,18],KO],['p',[10,26,13,30,16,26],K3],...luzK(13,29,.8),
  ...anilloK(13,15,7,2.4,.9,KO2,180,360),['e',13,15,3.4,3.4,K3],...luzK(13,15,2.2),...anilloK(13,15,7,2.4,.9,KO,0,180),
  ...DT([['l',9,8,7,14,.5,KO3,.9],['r',11,10,4,.5,KB,.7]])]}]},
mano:{n:'Mano',grupo:'Defensas precursoras · tierra',rol:'Un brazo que flota: te agarra y te lanza contra las paredes.',tipo:'bicho',alts:[
 {id:'A',t:'Mano de bronce',d:'Una mano abierta de cuatro dedos con un glifo en la palma y luces cian en los nudillos.',w:28,h:26,P:f=>[
  ['e',14,24,8,1.6,'#0a0806'],['p',[8,10,20,10,21,19,7,19],K1,{g:'m'}],['p',[14,10,20,10,21,19,14,19],K2,{g:'m'}],
  ...[0,1,2,3].flatMap(i=>{const x=8.6+i*3.4,y=10-f*.6;return[['r',x,y-6-(i===1||i===2?1.4:0),2.4,6+(i===1||i===2?1.4:0),i%2?K3:K1],['e',x+1.2,y-.6,.7,.7,KL,{glow:1}]]}),
  ['p',[7,15,2,12,3,16,7,19],K3],...glifoK(12,13,4,4.4),['r',9,19,10,3,K3],['r',10,22,8,1.2,KO2],...DT([['l',8,10,7,19,.5,KO3,.9]])]},
 {id:'B',t:'Garra de anillo',d:'Tres garras de bronce dentro de un anillo de oro que gira; en el centro, una luz que tira de ti.',w:28,h:28,P:f=>[
  ['e',14,26,8,1.6,'#0a0806'],...anilloK(14,13,11,11,1.4,KO2,0,360),...anilloK(14,13,11,11,.6,KO,200+f*20,320+f*20),
  ...[0,1,2].map(i=>{const a=i*2.094-1.57+f*.1,x=14+Math.cos(a)*9,y=13+Math.sin(a)*9;return['p',[x,y,14+Math.cos(a+.3)*3,13+Math.sin(a+.3)*3,14+Math.cos(a-.3)*3,13+Math.sin(a-.3)*3],i?K1:K3]}),
  ['e',14,13,3,3,K2],...luzK(14,13,2)]}]},
sello:{n:'Sello',grupo:'Defensas precursoras · tierra',rol:'Fijo: protege con un escudo a los enemigos cercanos hasta que lo rompes.',tipo:'bicho',alts:[
 {id:'A',t:'Pilar de glifos',d:'Un obelisco de obsidiana con glifos de oro; la luz sale de la punta y baja como una cúpula.',w:24,h:40,P:f=>[
  ['e',12,38,10,2.4,'#0a0806'],['r',4,33,16,5,K3],['p',[7,8,17,8,18,34,6,34],K1,{g:'o'}],['p',[12,8,17,8,18,34,12,34],K2,{g:'o'}],['p',[7,8,12,1,17,8],KO,{g:'o'}],
  ...[0,1,2,3].map(i=>glifoK(10,12+i*5.4,4,3.4,i%2?KO2:KO)).flat(),...luzK(12,5,1.6+f*.4),...anilloK(12,5,6+f,2,.5,KL,180,360),
  ...DT([['l',7,8,6,34,.5,KO3,.9],['l',12,1,7,8,.5,KB,.9]])]},
 {id:'B',t:'Disco-sello',d:'Un disco de oro de canto sobre una peana, con un glifo en el centro que gira.',w:26,h:38,P:f=>[
  ['e',13,36,10,2.4,'#0a0806'],['p',[6,30,20,30,22,36,4,36],K3],['r',11,24,4,7,K1],
  ['e',13,14,10,11,KO2],['e',13,14,8,9,K1],['e',13,14,6,7,K2],...[0,1,2,3,4,5].map(i=>{const a=i*1.047+f*.5;return['r',13+Math.cos(a)*7.2-.7,14+Math.sin(a)*8.2-.7,1.4,1.4,KO]}),
  ...glifoK(11,11,4,6,KO),...luzK(13,14,1.2),...DT([['l',4,13,6,6,.5,KB,.7]])]}]},
granadero:{n:'Granadero precursor',grupo:'La Armada de Hask · tierra',rol:'Soldado de Hask con un guante precursor que lanza ondas que empujan.',tipo:'persona',alts:[
 {id:'A',t:'Guante de oro',d:'Uniforme gris de la Armada y un guante enorme de bronce y oro con la palma encendida.',w:32,h:35,P:f=>[
  ...soldadoA(f),['r',10.5,4,5,2.4,AA2],['r',10,5.8,6,.8,AAO],['p',[19,13,26,12,28,20,22,22],K1],['p',[22,13,26,12,28,20,24,21],K3],['e',27,17,2.4,2.4,KO2],...luzK(27.4,17,1.4),
  ...DT([['l',19,13,22,22,.5,KO,.9],['r',20,16,6,.5,KO,.8]])]},
 {id:'B',t:'Mochila de anillos',d:'Gorra de la Armada y un emisor de anillos de oro a la espalda que se enciende al disparar.',w:32,h:35,P:f=>[
  ...anilloK(6,16,4,8,1.2,KO2,90,270),...soldadoA(f),['r',10.5,4,5,2.4,AA2],['r',10,5.8,6,.8,AAO],['r',3,12,5,10,K1],...anilloK(6,16,4,8,1.2,KO,270,450),...luzK(5.5,16,1.2),
  ['r',19,17,8,2.4,AA3],...luzK(27,18.2,1,KL)]}]},
cazador:{n:'Cazador del Comprador',grupo:'Los cazadores del Comprador · tierra',rol:'Mercenario con una red dorada que te inmoviliza un momento.',tipo:'persona',alts:[
 {id:'A',t:'Máscara de dos luces',d:'Gabán negro largo y una máscara lisa de oro con la marca del Comprador: dos puntos de luz.',w:30,h:35,P:f=>[
  ...RE(sinPanuelo(sinEspada(PIR(f))),{'#c8324e':CN1,'#a8283e':CN2,'#e6e0d0':CN3,'#7a5034':CN2,'#3a2c44':CN1,'#3a2418':CN1}),['p',[6,20,20,20,22,30,4,30],CN2,{g:'g'}],['p',[13,20,20,20,22,30,13,30],CN1,{g:'g'}],['r',6,12,14,1.4,KO2],
  ['e',13,7.4,3.8,4,KO2],['e',13.6,7.2,3,3.2,KO],...marcaC(14.2,7,2.6),['r',19,17,9,3,CN3],['e',27.6,18.4,2,2,KO2],['e',27.6,18.4,1,1,'#ffd86a',{glow:1}],
  ...DT([['l',6,20,4,30,.5,KO2,.7],['r',5,26,17,.5,KO,.8]])]},
 {id:'B',t:'Capucha y red',d:'Capucha negra, cara en sombra con los dos puntos de luz, y un fardo de red dorada al hombro.',w:30,h:35,P:f=>[
  ...RE(sinPanuelo(sinEspada(PIR(f))),{'#c8324e':CN1,'#a8283e':CN2,'#e6e0d0':CN3,'#7a5034':CN2,'#3a2c44':CN1,'#3a2418':CN1}),['p',[8,3,18,3,19.4,12,13,13.6,7,12],CN2],['e',13.6,8,3.2,3.4,'#0a080c'],...marcaC(14.4,8,2.4),
  ['e',6,13,4.4,3.6,KO2],...[0,1,2].map(i=>['l',2.4+i*2.4,10.4,3.6+i*2.4,15.8,.4,KO]),['l',2,12,10,12,.4,KO],['l',2,14.2,10,14.2,.4,KO]]}]},
heraldom:{n:'Heraldo menor',grupo:'Defensas precursoras · espacio',rol:'Drones dorados que vuelan en formación de tres.',tipo:'nave',alts:[
 {id:'A',t:'Punta de lanza',d:'Un dron estrecho en punta de lanza, con un ojo cian y dos aletas de oro.',w:18,h:24,P:f=>[
  ['p',[9,23,13,8,9,0,5,8],K1,{g:'c'}],['p',[9,23,9,0,5,8],K2,{g:'c'}],['p',[5,8,0,4,3,12],KO2],['p',[13,8,18,4,15,12],KO],...luzK(9,15,1.6),['r',8,0,2,2,KL,{glow:1}],
  ...DT([['l',9,23,5,8,.5,KO,.9]])]},
 {id:'B',t:'Anillo dron',d:'Un anillo pequeño de oro que gira alrededor de un núcleo de bronce.',w:20,h:20,P:f=>[
  ...anilloK(10,10,9,9,1.6,KO2,0,360),...anilloK(10,10,9,9,.7,KO,f*40,f*40+140),['e',10,10,4.4,4.4,K1],['e',10,10,3,3,K3],...luzK(10,10,1.6)]}]},
orbe:{n:'Orbe',grupo:'Defensas precursoras · espacio',rol:'Mina que abre anillos de luz que se expanden: hay que esquivarlos.',tipo:'nave',alts:[
 {id:'A',t:'Esfera de anillos',d:'Una esfera de bronce con dos anillos de oro cruzados y una luz que late.',w:22,h:22,P:f=>[
  ...anilloK(11,11,10,3.4,1,KO2,180,360),['e',11,11,7,7,K1],['e',10,10,5,5,K3],...luzK(11,11,1.8+f*.5),...anilloK(11,11,10,3.4,1,KO,0,180),...anilloK(11,11,3.4,10,.8,KO3,270,450),
  ...DT([['l',7,7,9,6,.5,KB,.8]])]},
 {id:'B',t:'Ojo cerrado',d:'Una esfera con rendijas que se abren y dejan salir la luz antes del anillo.',w:22,h:22,P:f=>[
  ['e',11,11,9,9,K1],['e',10,10,7,7,K3],...[-4,0,4].map(d=>f?['r',4.6,11+d-.7,12.8,1.4,KL,{glow:1}]:['r',4.6,11+d-.7,12.8,1.4,K2]),['r',3,10.4,16,1.2,KO2],
  ...[0,1,2,3].map(i=>['r',11+Math.cos(i*1.57+.78)*9-.8,11+Math.sin(i*1.57+.78)*9-.8,1.6,1.6,KO]),...DT([['l',5,6,9,3,.5,KB,.8]])]}]},
fragata:{n:'Fragata de luz',grupo:'La Armada de Hask · espacio',rol:'Fragata de la Armada con un cañón precursor que carga un rayo largo.',tipo:'nave',alts:[
 {id:'A',t:'Cañón largo',d:'Cuña gris de la Armada con un cañón de oro por el centro; la boca se enciende al cargar.',w:40,h:48,P:f=>[
  ...[12,24].flatMap(x=>[['r',x,0,5,5,AA3],['r',x+1,.4,3,2,'#9fd8ff',{glow:1}]]),['p',[6,5,34,5,38,20,26,36,14,36,2,20],AA1,{g:'h'}],['p',[20,5,34,5,38,20,26,36,20,36],AA2,{g:'h'}],
  ['r',17,10,6,32,KO2],['r',18,10,4,32,K1],['r',16,40,8,4,KO],...luzK(20,44,f?2.2:1.2),['r',6,18,9,1.4,AAO],['r',25,18,9,1.4,AAO],...DT([['l',6,5,2,20,.5,'#8a96a6',.95],['l',18,12,18,40,.5,KO,.8]])]},
 {id:'B',t:'Horquilla',d:'Dos brazos grises paralelos con la energía cian entre ellos.',w:40,h:48,P:f=>[
  ...[12,24].flatMap(x=>[['r',x,0,5,5,AA3],['r',x+1,.4,3,2,'#9fd8ff',{glow:1}]]),['p',[8,5,32,5,34,18,20,24,6,18],AA1,{g:'h'}],['p',[20,5,32,5,34,18,20,24],AA2,{g:'h'}],
  ['p',[8,18,13,18,14,46,9,42],AA1],['p',[27,18,32,18,31,42,26,46],AA2],['r',9,44,4,2,KO],['r',27,44,4,2,KO],['l',13,38,27,38,f?1.6:.8,KL,{glow:1}],['l',13,32,27,32,.6,KL,{glow:1}],
  ['r',10,12,20,1.4,AAO],...DT([['l',8,5,6,18,.5,'#8a96a6',.95]])]}]},
navecaz:{n:'Nave cazadora',grupo:'Los cazadores del Comprador · espacio',rol:'Rápida y negra; ataca por parejas.',tipo:'nave',alts:[
 {id:'A',t:'Daga negra',d:'Una aguja negra con filo de oro y los dos puntos de luz del Comprador en la proa.',w:20,h:32,P:f=>[
  ['r',8,0,4,3,CN3],['r',8.6,.2,2.8,1.6,'#ffd86a',{glow:1}],['p',[10,31,15,10,10,2,5,10],CN2,{g:'c'}],['p',[10,31,10,2,5,10],CN1,{g:'c'}],['p',[5,10,1,16,5,18],CN3],['p',[15,10,19,16,15,18],CN2],
  ...marcaC(10,22,2.6),...DT([['l',10,31,15,10,.5,KO,1],['l',10,31,5,10,.4,KO2,.8]])]},
 {id:'B',t:'Media luna',d:'Una media luna negra con el borde de oro; las dos luces en las puntas.',w:30,h:22,P:f=>[
  ['r',13,0,4,3,CN3],['r',13.6,.2,2.8,1.6,'#ffd86a',{glow:1}],['p',[1,4,8,10,15,14,22,10,29,4,26,14,15,21,4,14],CN2,{g:'c'}],['p',[15,14,22,10,29,4,26,14,15,21],CN1,{g:'c'}],
  ['e',2.4,6,1,1,'#ffd86a',{glow:1}],['e',27.6,6,1,1,'#ffd86a',{glow:1}],...DT([['l',4,14,15,21,.5,KO,1],['l',15,21,26,14,.5,KO2,.8]])]}]}};

/* =====================================================================================
   LUGARTENIENTES Y JEFES
   ===================================================================================== */
const ARC_JEFES={
heraldo:{n:'El Heraldo',grupo:'Lugarteniente · sector 1 (tierra)',rol:'Despierta al oír la llave. Abre portales por los que salen vigías; hay que romperlos para herirlo.',tipo:'persona',alts:[
 {id:'A',t:'Heraldo de trompeta',d:'Figura alta de obsidiana con un manto, un halo de oro detrás de la cabeza y una trompeta larga.',w:44,h:62,P:f=>[
  ...anilloK(20,12,10,10,1.4,KO2,0,360),['e',22,60,14,2.4,'#0a0806'],['p',[12,24,28,24,34,58,6,58],K1,{g:'m'}],['p',[20,24,28,24,34,58,20,58],K2,{g:'m'}],
  ...[0,1,2].map(i=>['r',9+i*.4,32+i*8,22-i*.8,1.4,i%2?KO2:KO]),['p',[15,8,25,8,26,22,20,25,14,22],K3],['p',[16,12,24,12,24,16,16,16],K2],...luzK(18,14,1),...luzK(22,14,1),
  ['p',[26,20,42,14-f,43,20-f,28,24],KO],['p',[40,11-f,44,9-f,44,23-f,40,21-f],KO2],...luzK(42,16-f,1.2),
  ...DT([['l',12,24,6,58,.5,KO3,.9],['l',15,8,25,8,.5,KB,.8],['l',28,22,42,16,.5,KB,.8]])]},
 {id:'B',t:'Heraldo de cuatro brazos',d:'Un autómata de cuatro brazos; cada mano sostiene un anillo-portal de oro.',w:48,h:60,P:f=>[
  ['e',24,58,15,2.4,'#0a0806'],['l',19,44,16+f,57,2.6,K3],['l',29,44,32-f,57,2.6,K3],['p',[16,18,32,18,30,46,18,46],K1,{g:'m'}],['p',[24,18,32,18,30,46,24,46],K2,{g:'m'}],
  ['e',24,10,7,7,K3],...luzK(24,10,2.8),...anilloK(24,10,8,8,.6,KO,200,340),
  ...[[-1,20],[1,20],[-1,32],[1,32]].flatMap(([s,y],i)=>{const x=24+s*10,ex=24+s*19,ey=y-6+(i>1?10:0);return[['l',x,y,ex,ey,2,K3],...anilloK(ex,ey,4.4,4.4,1.2,i%2?KO:KO2,0,360),...luzK(ex,ey,1)]}),
  ['r',17,28,14,1.4,KO],...glifoK(22,34,4,6),...DT([['l',16,18,18,46,.5,KO3,.9]])]}]},
insignia:{n:'La nave insignia de Hask',grupo:'Jefe · sector 1 (espacio)',rol:'Andanadas laterales y cazas. Herida, activa un escudo precursor que solo se rompe por detrás. Hask huye.',tipo:'nave',alts:[
 {id:'A',t:'Acorazado con anillo',d:'El acorazado gris de la Armada con un anillo de oro precursor alrededor del puente.',w:70,h:84,P:f=>[
  ...[16,26,38,48].flatMap(x=>[['r',x,0,6,6,AA3],['r',x+1,.4,4,2.4,'#9fd8ff',{glow:1}]]),['p',[8,6,62,6,68,30,58,64,44,82,26,82,12,64,2,30],AA1,{g:'h'}],['p',[35,6,62,6,68,30,58,64,44,82,35,82],AA2,{g:'h'}],
  ...[0,1,2,3].flatMap(i=>[['r',4,22+i*10,6,4,AA3],['r',60,22+i*10,6,4,AA3]]),['r',26,14,18,24,AA3],['r',28,16,14,3,AAO],
  ...anilloK(35,32,24,8,1.8,KO2,180,360),['e',35,32,8,6,K1],...luzK(35,32,3),...anilloK(35,32,24,8,1.8,KO,0,180),
  ['r',30,72,10,8,AA3],...luzK(35,78,1.6,'#9fd8ff'),['r',12,48,46,1.6,AAO],...DT([['l',8,6,2,30,.6,'#8a96a6',.95],['l',2,30,12,64,.5,'#8a96a6',.7]])]},
 {id:'B',t:'Crucero con lanza',d:'Un crucero largo con una lanza precursora de oro que sobresale por la proa.',w:60,h:90,P:f=>[
  ...[16,26,34,42].map(x=>['r',x,0,5,6,AA3]),['p',[10,6,50,6,56,26,50,60,36,72,24,72,10,60,4,26],AA1,{g:'h'}],['p',[30,6,50,6,56,26,50,60,36,72,30,72],AA2,{g:'h'}],
  ['r',26,40,8,46,KO2],['r',27,40,6,46,K1],['p',[25,86,30,90,35,86],KO],...luzK(30,84,f?2.4:1.4),...[0,1,2].map(i=>['r',24,46+i*12,12,1.4,KO]),
  ['r',22,12,16,20,AA3],['r',24,14,12,3,AAO],...[0,1,2].flatMap(i=>[['r',5,24+i*10,5,4,AA3],['r',50,24+i*10,5,4,AA3]]),...DT([['l',10,6,4,26,.6,'#8a96a6',.95]])]}]},
ojorec2:{n:'Ojo Rojo reconstruido (con piezas precursoras)',grupo:'Lugarteniente · sector 2 (tierra)',rol:'Garfio, láser y embestida de siempre, y un ojo precursor que deja rastros de luz en el suelo. Huye en su cápsula.',tipo:'persona',alts:[
 {id:'A',t:'Ojo precursor',d:'El de siempre, con el ojo mecánico cambiado por una lente cian y una placa de oro en la cara.',w:62,h:72,P:f=>[
  ...OJOREC(f),['p',[19.6,10,26,9,26.6,19,21,20.4],K1],['e',24.2,14,2.8,2.2,KO2],...luzK(24.2,14,1.8),['r',19.6,10,7,.8,KO],...DT([['l',21,20,26.6,19,.5,KO,.9]])]},
 {id:'B',t:'Brazo de glifos',d:'Además del ojo, el brazo del garfio forrado de bronce con glifos de oro que se encienden.',w:62,h:72,P:f=>[
  ...OJOREC(f),['p',[19.6,10,26,9,26.6,19,21,20.4],K1],...luzK(24.2,14,1.6),['r',7,26,8,15,K1],...[0,1,2].map(i=>glifoK(9,28+i*4.4,4,3,i===1?KL:KO)).flat(),['r',8,40,6,3,KO2]]}]},
cazadorjefe:{n:'El Cazador del Comprador',grupo:'Jefe · sector 2 (espacio)',rol:'Se vuelve invisible, marca tu nave y llega en picado. El Comprador habla por el comunicador. Al perder, huye.',tipo:'nave',alts:[
 {id:'A',t:'Nave sombra',d:'Una cuña negra y lisa; los dos puntos de luz del Comprador son sus ojos.',w:56,h:60,P:f=>[
  ...[18,32].flatMap(x=>[['r',x,0,6,5,CN3],['r',x+1,.4,4,2,'#ffd86a',{glow:1}]]),['p',[6,5,50,5,55,24,28,59,1,24],CN2,{g:'c'}],['p',[28,5,50,5,55,24,28,59],CN1,{g:'c'}],
  ['p',[16,22,26,26,24,30,14,28],'#0a080c'],['p',[40,22,30,26,32,30,42,28],'#0a080c'],['e',20,26,1.6,1.6,'#ffd86a',{glow:1}],['e',36,26,1.6,1.6,'#ffd86a',{glow:1}],
  ...DT([['l',1,24,28,59,.6,KO,1],['l',28,59,55,24,.5,KO2,.8],['l',6,5,50,5,.5,KO2,.6]])]},
 {id:'B',t:'Raya negra',d:'Con forma de raya: alas anchas negras con el filo de oro y una cola larga.',w:64,h:58,P:f=>[
  ['r',29,0,6,4,CN3],['r',30,.4,4,2,'#ffd86a',{glow:1}],['p',[32,4,60,22-f,50,30,36,30,32,56,28,30,14,30,4,22-f],CN2,{g:'c'}],['p',[32,4,60,22-f,50,30,36,30,32,56],CN1,{g:'c'}],
  ...marcaC(32,16,4),...DT([['l',4,22,14,30,.5,KO,1],['l',60,22,50,30,.5,KO2,1],['l',32,30,32,56,.4,KO,.8]])]}]},
haskarm:{n:'Hask en armadura precursora',grupo:'Lugarteniente · sector 3 (tierra)',rol:'Escudo que absorbe y luego devuelve el daño, carga y órdenes a sus soldados. Herido, se retira jurando volver.',tipo:'persona',alts:[
 {id:'A',t:'Coraza de oro',d:'Hask con su gorra y su gabán, una coraza precursora de oro y un escudo en anillo en el brazo.',w:46,h:56,P:f=>T(SC([
  ...soldadoA(f),['p',[6,12,20,12,21,30,5,30],AA1,{g:'g'}],['p',[7,12,19,12,19,22,13,24,7,22],KO,{g:'c'}],['p',[13,12,19,12,19,22,13,24],KO2,{g:'c'}],...luzK(13,17,1.2),
  ...gorraA(13,3.4),['r',11.2,7,1,1,'#1a1a22'],['r',14.4,7,1,1,'#1a1a22'],['r',12,10.4,3,.6,'#8a929e'],...anilloK(25,18,3.6,6,1.4,KO,0,360),...luzK(25,18,1)],1.5),1,1)},
 {id:'B',t:'Exoarmadura de bronce',d:'Una armadura de bronce grande; dentro se ve la cara de Hask tras un visor cian y su gorra encima.',w:46,h:56,P:f=>[
  ['e',23,54,14,2.4,'#0a0806'],['r',13,38,7,15-f,K1],['r',26,38,7,15-(1-f),K2],['r',12,50-f,9,4,K3],['r',25,50-(1-f),9,4,K3],
  ['p',[9,16,37,16,35,40,11,40],K1,{g:'m'}],['p',[23,16,37,16,35,40,23,40],K2,{g:'m'}],['r',11,30,24,1.6,KO],
  ['e',6,22,5,6,K3],['e',40,22,5,6,K3],['r',3,26,6,12,K1],['r',37,26,6,12,K2],['e',6,40,3.4,3,KO2],...luzK(40,39,1.6),
  ['r',16,5,14,12,K3],['r',18,8,10,6,'#1a3a48'],['e',23,11.4,3,3.2,'#d49a6a'],['r',21.4,10.4,1,1,'#1a1a22'],['r',24,10.4,1,1,'#1a1a22'],['r',18,8,10,.8,KL,{glow:1}],['r',18,13.4,10,.6,KL,{glow:1}],...gorraA(23,1.6),...luzK(23,24,2.2),...DT([['l',9,16,11,40,.6,KO3,.9]])]}]},
guardianf:{n:'El Guardián del Arca (fuera)',grupo:'Jefe final · sector 3 (espacio)',rol:'Una estructura del tamaño de una luna, con anillos que giran y barren la sala. Usa el pulso de la llave contra ti.',tipo:'grande',alts:[
 {id:'A',t:'Luna de anillos',d:'Una esfera de bronce con tres anillos de oro que giran a distinto ritmo y un ojo cian.',w:70,h:62,P:f=>[
  ...anilloK(35,31,33,9,2,KO2,180,360),...anilloK(35,31,26,22,1.4,KO2,200+f*10,340+f*10),['e',35,31,20,20,K1],['e',33,29,16,16,K3],
  ...[0,1,2,3,4,5,6,7].map(i=>{const a=i*.785;return glifoK(35+Math.cos(a)*15-1,31+Math.sin(a)*15-1.4,2,2.8,KO2)}).flat(),['e',35,31,7,7,K2],...luzK(35,31,4.4),
  ...anilloK(35,31,33,9,2,KO,0,180),...anilloK(35,31,26,22,1.4,KO,20+f*10,160+f*10),...DT([['l',22,18,30,14,.6,KB,.8]])]},
 {id:'B',t:'Corona',d:'Una corona de obsidiana con puntas de oro y un ojo cian en cada punta; en el centro, la luz más grande.',w:70,h:60,P:f=>[
  ['p',[6,36,12,8,22,26,35,2,48,26,58,8,64,36,54,58,16,58],K1,{g:'m'}],['p',[35,2,48,26,58,8,64,36,54,58,35,58],K2,{g:'m'}],
  ...[[12,8],[35,2],[58,8]].flatMap(([x,y])=>[['p',[x-3,y+6,x,y-1,x+3,y+6],KO],...luzK(x,y+5,1.4)]),['r',10,40,50,2,KO],['r',14,50,42,1.4,KO2],
  ['e',35,34,9,9,K3],['e',35,34,6,6,K2],...luzK(35,34,4.4+f*.6),...DT([['l',6,36,12,8,.6,KO3,.9],['l',12,8,22,26,.5,KB,.7]])]}]},
guardianp:{n:'El Guardián del Arca (ante la puerta)',grupo:'Jefe final · sector 3 (tierra)',rol:'Tres fases, una por fragmento: Zumbido (enjambres), Reflejo (copias de cristal) y Eco (ondas). En cada fase solo le hace daño el pulso del fragmento que toca.',tipo:'grande',alts:[
 {id:'A',t:'Coloso de la máscara',d:'Un coloso de obsidiana sentado ante la puerta, con una máscara de oro sin rasgos y tres gemas en el pecho (verde, azul y cian).',w:64,h:62,P:f=>[
  ['e',32,60,26,3,'#0a0806'],['r',14,44,12,15,K3],['r',38,44,12,15,K2],['p',[12,18,52,18,48,46,16,46],K1,{g:'m'}],['p',[32,18,52,18,48,46,32,46],K2,{g:'m'}],
  ['p',[4,20,12,18,14,40,6,44],K3],['p',[60,20,52,18,50,40,58,44],K2],['e',6,46,4,3,KO2],['e',58,46,4,3,KO2],
  ['p',[24,2,40,2,42,12,32,18,22,12],KO],['p',[32,2,40,2,42,12,32,18],KO2],['r',26,8,4,1.4,K2],['r',34,8,4,1.4,K2],
  ...[['#7dff9a',22],['#7ddcf7',32],[KL,42]].flatMap(([c,x])=>[['e',x,30,3.4,3.4,K3],['e',x,30,2.2,2.2,c,{glow:1}]]),['r',16,38,32,1.6,KO],
  ...DT([['l',12,18,16,46,.6,KO3,.9],['l',24,2,22,12,.5,KB,.9]])]},
 {id:'B',t:'Cerradura viva',d:'Un mecanismo flotante de anillos con tres ranuras (verde, azul y cian) que giran; el ojo está en el centro.',w:64,h:62,P:f=>[
  ['e',32,60,22,3,'#0a0806'],...anilloK(32,28,28,26,2.4,KO2,0,360),...anilloK(32,28,20,18,1.6,KO,f*15,f*15+300),
  ...[['#7dff9a',-90],['#7ddcf7',30],[KL,150]].flatMap(([c,a])=>{const t=(a+f*8)*Math.PI/180,x=32+Math.cos(t)*24,y=28+Math.sin(t)*22;return[['r',x-4,y-4,8,8,K1],['r',x-2.6,y-2.6,5.2,5.2,K3],['e',x,y,1.8,1.8,c,{glow:1}]]}),
  ['e',32,28,11,11,K1],['e',31,27,8,8,K3],...luzK(32,28,4),...[0,1,2,3,4,5].map(i=>{const a=i*1.047;return['r',32+Math.cos(a)*14-.8,28+Math.sin(a)*13-.8,1.6,1.6,KO]})]}]}};

/* =====================================================================================
   ICONOS DE ARMAS Y DEL MAPA
   ===================================================================================== */
const ARC_ICONOS={
luz:{n:'Lanza de luz',rol:'Un rayo que atraviesa todo lo que hay en línea.',alts:[
 {id:'A',t:'Lanza de bronce',d:'Un asta de bronce con la punta de oro y un rayo cian.',w:30,h:16,P:()=>[['p',[3,9,7,9,8,14,4,14],'#3e2c22'],['r',4,6,16,4,K1],['r',5,6.4,14,1.2,K3],['p',[20,4,29,8,20,12],KO],...luzK(22,8,1.2),['l',8,8,18,8,.5,KL,{glow:1}]]},
 {id:'B',t:'Bastón de anillos',d:'Un bastón con tres anillos de oro en la punta.',w:30,h:18,P:()=>[['p',[3,10,7,10,8,15,4,15],'#3e2c22'],['r',4,7,14,4,K1],...[0,1,2].flatMap(i=>anilloK(20+i*3,9,1.6,4,.8,i%2?KO2:KO)),...luzK(28,9,1.2)]}]},
glif:{n:'Anillo de glifos',rol:'Un anillo gira a tu alrededor y golpea al tocar.',alts:[
 {id:'A',t:'Anillo grabado',d:'Un anillo de oro con glifos alrededor.',w:22,h:22,P:()=>[...anilloK(11,11,8,8,2.4,KO2),...anilloK(11,11,8,8,1,KO),...[0,1,2,3].map(i=>['r',11+Math.cos(i*1.57)*8-1,11+Math.sin(i*1.57)*8-1,2,2,K2]),...luzK(11,11,1.6)]},
 {id:'B',t:'Disco de glifos',d:'Un disco de bronce con una espiral de glifos.',w:22,h:22,P:()=>[['e',11,11,9,9,K1],['e',11,11,7,7,K3],...[0,1,2,3,4,5].map(i=>{const a=i*1.2,r=2+i*.9;return['r',11+Math.cos(a)*r-.8,11+Math.sin(a)*r-.8,1.6,1.6,KO]}),...anilloK(11,11,9,9,.6,KO)]}]},
cetro:{n:'Cetro de la puerta',rol:'Abre un pequeño portal que se traga las balas enemigas un instante.',alts:[
 {id:'A',t:'Cetro con portal',d:'Un cetro corto con un anillo-portal en la punta.',w:28,h:22,P:()=>[['p',[3,13,7,13,8,19,4,19],'#3e2c22'],['r',4,10,12,4,K1],...anilloK(20,11,6,8,1.6,KO),['e',20,11,4,6,'#0a1418'],['e',20,11,2.4,4,KL,{glow:1}]]},
 {id:'B',t:'Llave precursora',d:'Una llave grande de oro con un dentado de glifos.',w:28,h:20,P:()=>[...anilloK(7,10,5,5,1.8,KO),['r',11,9,14,2.4,KO],...[0,1,2].map(i=>['r',17+i*3,11,1.6,3+i%2,KO2]),...luzK(7,10,1.4)]}]},
puerta:{n:'Mapa: puerta precursora',rol:'Ruta cerrada que se abre con una carga de la llave.',alts:[
 {id:'A',t:'Arco con sello',d:'Un arco de obsidiana con un sello de oro en el centro.',w:30,h:30,P:()=>[['e',15,27,12,2.4,'#0a0806'],['p',[4,27,4,10,15,2,26,10,26,27,21,27,21,12,15,8,9,12,9,27],K1],['r',9,12,12,15,K2],['e',15,19,4,4,KO],...luzK(15,19,1.4)]},
 {id:'B',t:'Anillo cerrado',d:'Un anillo de oro con un cerrojo cian.',w:30,h:30,P:()=>[...anilloK(15,15,11,11,2.4,KO2),...anilloK(15,15,11,11,1,KO),['r',12,12,6,7,K1],['r',13.4,9,3.2,4,KO2],...luzK(15,15.4,1.2)]}]},
control:{n:'Mapa: control de la Armada',rol:'Paso bloqueado: pagar, luchar o abrir paso con la llave.',alts:[
 {id:'A',t:'Barrera con banderola',d:'Una barrera gris con el oro de la Armada.',w:30,h:30,P:()=>[['e',15,27,12,2.4,'#0a0806'],['r',4,10,3,17,AA2],['r',23,10,3,17,AA2],['r',4,14,22,4,AA1],['r',4,15.2,22,1.2,AAO],['p',[7,2,15,4,7,7],'#c8324e'],['r',6,2,1.2,10,AA3]]},
 {id:'B',t:'Corbeta de guardia',d:'Una corbeta gris de proa con un foco.',w:30,h:30,P:()=>[['p',[15,28,26,12,24,4,6,4,4,12],AA1],['p',[15,28,24,4,15,4],AA2],['r',8,10,14,1.4,AAO],['e',15,24,2,2,'#9fd8ff',{glow:1}]]}]},
cerradura:{n:'Mapa: cerradura',rol:'Las tres cerraduras del Corazón, una por fragmento.',alts:[
 {id:'A',t:'Ojo de cerradura',d:'Una placa de oro con el ojo de cerradura y la luz del fragmento.',w:30,h:30,P:()=>[['p',[6,4,24,4,26,26,4,26],KO2],['p',[8,6,22,6,24,24,6,24],K1],['e',15,12,3.4,3.4,'#7ddcf7',{glow:1}],['p',[13,14,17,14,18,21,12,21],'#7ddcf7',{glow:1}]]},
 {id:'B',t:'Tres ranuras',d:'Un disco con tres ranuras de color; la del fragmento brilla.',w:30,h:30,P:()=>[['e',15,15,12,12,KO2],['e',15,15,10,10,K1],...[['#7dff9a',-90],['#7ddcf7',30],[KL,150]].map(([c,a])=>['e',15+Math.cos(a*Math.PI/180)*6,15+Math.sin(a*Math.PI/180)*6,2,2,c,{glow:1}]),['e',15,15,2,2,KO]]}]}};

/* referencias del juego para comparar tamaños */
const ARC_REFERENCIA=[
 {n:'Pirata',w:29,h:35,tipo:'persona',P:f=>PIR(f)},{n:'Ojo Rojo reconstruido (como está)',w:62,h:72,tipo:'persona',P:f=>OJOREC(f)},
 {n:'Fragata pirata',w:54,h:51,tipo:'nave',P:()=>FRAGATA()},{n:'Acorazado de la Armada',w:128,h:84,tipo:'nave',esc:'ya',P:()=>ACORAZADO()}];
