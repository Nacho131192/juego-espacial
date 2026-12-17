/* Campaña del Enjambre · fase 0: bocetos de enemigos, jefes e iconos para elegir antes de implementar.
   Mismas primitivas que el juego (gfx.js): ['r',x,y,w,h,col] ['p',[x,y,...],col] ['e',cx,cy,rx,ry,col] ['l',x1,y1,x2,y2,grosor,col]
   {g:'x'} junta piezas sin contorno, {glow:1} es una luz, {t:0..1} tono fijo; DT([...]) es el detalle fino.
   Personas mirando a la derecha; bichos vistos desde arriba y de lado; naves y criaturas grandes con el morro hacia abajo.
   Lenguaje del Enjambre (el de la Semilla y sus cazas): quitina morada, ojos amarillos y luces verdes. Membrana rosada y ámbar enfermo
   en lo que el Enjambre ha cubierto (colonias y colonos). Sin sangre: los colonos infestados son siluetas con caparazón. */

/* ---------- colores ---------- */
const Q1='#6a40b0',Q2='#8e5be0',Q3='#4a2a80',Q4='#3a2470',Q5='#2a1650',QL='#c0a0ff',QB='#f0d8ff';
const QOJ='#ffe94a',QVE='#7dff9a',QVE2='#2a5a3a',QMEM='#9a6a8a',QMEM2='#6a4a6a',QAMB='#d8a040',QAMB2='#a87428';
const QAR1='#5a6470',QAR2='#3e4650',QAR3='#2a3038',QARO='#c9a227';/* la Armada de la cuarentena: gris y oro, franjas amarillas */
const ENJ_PALETAS={
 morada:{n:'Quitina morada',d:'La de la Semilla y los cazas del Enjambre: morado, ojos amarillos y luces verdes.',m:{}},
 ambar:{n:'Ámbar enfermo',d:'Quitina pardo-ámbar: más orgánica y sucia, se separa del morado de la Reina de Ojo Rojo.',m:{[Q1]:'#7a5a30',[Q2]:'#9a7840',[Q3]:'#5a4020',[Q4]:'#46321a',[Q5]:'#2e2010',[QL]:'#e0c080'}},
 noche:{n:'Negro aceitoso',d:'Quitina casi negra con reflejos violeta: lo que sale de las Galerías.',m:{[Q1]:'#3a3046',[Q2]:'#54466a',[Q3]:'#2a2236',[Q4]:'#221c2c',[Q5]:'#16121e',[QL]:'#9a88c0'}}};

/* ---------- piezas comunes ---------- */
const ondaQ=(x,y,len,amp,n,gr,col)=>{const L=[];let px=x,py=y;for(let i=1;i<=n;i++){const ny=y+len*i/n,nx=x+Math.sin(i*1.3)*amp;L.push(['l',px,py,nx,ny,gr,col]);px=nx;py=ny}return L};
/* patas de bicho a un lado y otro (vista desde arriba): pares [x,y,dx,dy] */
const patasQ=(pares,f,col=Q3,pie=Q5)=>pares.flatMap(([x,y,dx,dy],i)=>{const w=(i%2?1:-1)*(f?1.2:-1.2),kx=x+dx*.5,ky=y+dy*.5-2;return[['l',x,y,kx,ky,1.6,col],['l',kx,ky,x+dx,y+dy+w,1,col],['r',x+dx-.5,y+dy+w-.5,1,1.1,pie]]});
/* patas de perfil (mirando a la derecha) */
const patasP=(xs,y,f,col=Q3)=>xs.flatMap((x,i)=>{const a=(i+f)%2?1.6:-1.6;return[['l',x,y,x+a,y+5,1.6,col],['l',x+a,y+5,x+a*1.6,y+9,1.1,col]]});
const ojosQ=(pts,r=1)=>pts.map(([x,y])=>['e',x,y,r,r*.8,QOJ,{glow:1}]);
const luzV=(x,y,r=1.4)=>[['e',x,y,r+.8,r+1,QVE2],['e',x,y,r*.6,r*.8,QVE,{glow:1}]];
const alas=(x,y,lx,ly,f,col='#b8a0e8')=>[['p',[x,y,x-lx,y-ly+(f?2:-1),x-lx*.8,y+2],col,{t:.85}],['p',[x+2,y,x+2+lx,y-ly+(f?2:-1),x+2+lx*.8,y+2],col,{t:.85}]];
/* el colono humano de siempre (pirata sin pañuelo ni espada) */
const colonoBase=f=>RE(sinEspada(PIR(f)),{'#c8324e':'#4a4a52','#a8283e':'#3a3a42','#e6e0d0':'#8a8a78','#7a5034':'#5a5a4a','#3a2c44':'#3a3a40'});

/* =====================================================================================
   ENEMIGOS DE TIERRA
   ===================================================================================== */
const ENJ_ENEMIGOS={
zangano:{n:'Zángano',grupo:'Tierra · sector 1',rol:'Vuela en grupo, avisa y cae en picado.',tipo:'bicho',alts:[
 {id:'A',t:'Avispón de aguijón largo',d:'Cuerpo de avispa morado, alas claras y un aguijón verde que brilla al bajar.',w:26,h:22,P:f=>[
  ...alas(12,8,10,7,f),['e',13,6,3,3,Q4],['e',13,11.5,3.2,3.6,Q3],['p',[10,14,16,14,14,20,13,21.5,12,20],Q1],['p',[12.2,20,13,23,13.8,20],QVE],
  ...ojosQ([[11.6,5.4],[14.4,5.4]],.9),...DT([['l',11,15.6,15,15.6,.5,Q5,.1],['l',11.4,17.6,14.6,17.6,.5,Q5,.1],['l',4,6,11,8,.4,QB,.9],['l',22,6,15,8,.4,QB,.6],['e',13,22,.5,.5,QVE,1]])]},
 {id:'B',t:'Mosca de cuatro alas',d:'Cabeza grande de ojos compuestos amarillos, cuatro alas en cruz y patas colgando.',w:26,h:22,P:f=>[
  ...alas(12,9,10,8,f),...alas(12,12,9,-3,1-f,'#a890d8'),...[[10,14,8,19],[16,14,18,19],[12,15,11,20],[14,15,15,20]].map(([a,b,c,d])=>['l',a,b,c,d,.9,Q5]),
  ['e',13,12,4.4,4,Q3],['e',13,7,4.6,3.6,Q4],['e',11,6.6,1.8,1.6,QOJ,{glow:1}],['e',15,6.6,1.8,1.6,QOJ,{glow:1}],['e',13,13,1.2,1.2,QVE,{glow:1}],
  ...DT([['l',9,11,17,11,.5,Q5,.1],['l',10,5.6,12,5.6,.4,'#fff8c0',1],['l',14,5.6,16,5.6,.4,'#fff8c0',1]])]}]},
ariete:{n:'Ariete',grupo:'Tierra · sector 1',rol:'Carga de frente; su caparazón para el daño frontal. Tras la carga queda vuelto panza arriba.',tipo:'bicho',alts:[
 {id:'A',t:'Escarabajo rinoceronte',d:'Coraza baja y ancha con un cuerno-escudo delante; seis patas cortas.',w:40,h:26,P:f=>[
  ...patasP([10,16,22],19,f),['e',19,15,13,7,Q3],['p',[8,12,22,6,31,9,30,19,10,20],Q1,{g:'c'}],['p',[12,9,22,6,31,9,22,11],Q2,{g:'c'}],
  ['p',[29,6,38,3,39,8,35,18,30,19],Q4],['p',[33,4,40,0,38,6],QL],['e',33,15,1.2,1,QOJ,{glow:1}],...luzV(18,14,1),
  ...DT([['l',12,10,28,7.4,.5,QB,.9],['l',20,7,21,19,.5,Q5,.1],['l',30,7,36,4,.5,QB,.8],['l',31,10,37,8,.4,Q5,.15]])]},
 {id:'B',t:'Cochinilla acorazada',d:'Placas en anillo como una cochinilla gigante y una cabeza-escudo plana.',w:40,h:26,P:f=>[
  ...patasP([9,14,19,24],20,f),...[0,1,2,3,4].map(i=>['e',10+i*4.6,14,4.4,7-Math.abs(i-2)*.6,i%2?Q1:Q3]),
  ['p',[30,6,38,8,39,14,37,20,30,21],Q4],['p',[32,8,37,9.5,37.5,14,32,14],Q2],['e',35,17,1.2,1,QOJ,{glow:1}],
  ...DT([...[0,1,2,3,4].map(i=>['l',8+i*4.6,8,8+i*4.6,20,.5,QB,.6]),['l',31,7,38,9,.5,QB,.9]])]}]},
portaesporas:{n:'Portaesporas',grupo:'Tierra · sector 1',rol:'Suelta brotes: estructuras que se abren en larvas si no se rompen a tiempo.',tipo:'bicho',alts:[
 {id:'A',t:'Bicho con sacos',d:'Un bicho del Enjambre que carga tres sacos verdes en el lomo.',w:36,h:28,P:f=>[
  ...patasQ([[11,16,-9,-5],[10,19,-10,1],[11,22,-9,5],[25,16,9,-5],[26,19,10,1],[25,22,9,5]],f),['e',18,21,9,5.4,Q1],['p',[9,14,27,14,28.5,18,24.5,21.5,11.5,21.5,7.5,18],Q2],
  ...[[12,10],[18,8],[24,10]].flatMap(([x,y])=>[['e',x,y,4,4.4,QVE2],['e',x,y-.6,2.4,2.6,'#5ac87a'],['e',x-.8,y-1.6,.8,.8,'#e8ffd0',{glow:1}]]),
  ...ojosQ([[14,22],[22,22]]),...DT([['l',10,15,26,15,.5,QB,.7],['l',18,4,18,12,.4,QVE2,.3]])]},
 {id:'B',t:'Zancudo de bulbos',d:'Patas largas de zancudo y un racimo de bulbos colgando bajo el cuerpo.',w:36,h:30,P:f=>[
  ...[[12,12,3,28],[24,12,33,28],[14,13,8,29],[22,13,28,29]].map(([a,b,c,d],i)=>['l',a,b,c+(i%2?f:-f),d,1.2,Q3]),['e',18,11,8,4.4,Q1],['e',18,9.6,6,2.6,Q2],
  ...[[14,17],[18,19],[22,17]].flatMap(([x,y])=>[['l',x,13,x,y-3,.8,Q4],['e',x,y,3,3.4,QVE2],['e',x,y,1.6,1.8,QVE,{glow:1}]]),...ojosQ([[24,10],[25.6,11.4]],.8),
  ...DT([['l',12,9,24,8.6,.5,QB,.8]])]}]},
brote:{n:'Brote',grupo:'Tierra · sector 1',rol:'Lo suelta el portaesporas: a los seis segundos se abre en tres larvas si no se rompe.',tipo:'bicho',alts:[
 {id:'A',t:'Bulbo que late',d:'Un bulbo verde con venas y una grieta que brilla más cuanto más cerca está de abrirse.',w:16,h:18,P:f=>[
  ['e',8,14,7,3,QMEM2],['e',8,10,5.6+f*.4,6.4+f*.4,'#3a7a4a'],['e',7,8.6,3.4,3.6,'#5ac87a'],['l',8,4,8,16,.8,'#1a3a24'],['e',8,10,1+f*.4,3,QVE,{glow:1}],
  ...DT([['l',4,8,6,14,.5,'#8ae8a0',.9],['l',12,7,11,13,.5,'#1a3a24',.2]])]},
 {id:'B',t:'Capullo de púas',d:'Capullo morado cerrado con púas; por las juntas se ven las larvas que se mueven.',w:16,h:18,P:f=>[
  ['e',8,15,6.4,2.4,QMEM2],...[0,1,2,3,4].map(i=>{const a=-2.6+i*.55;return['p',[8+Math.cos(a)*4,10+Math.sin(a)*5,8+Math.cos(a)*8,10+Math.sin(a)*8,8+Math.cos(a+.3)*4,10+Math.sin(a+.3)*5],Q4]}),
  ['e',8,10,5,6,Q1],['e',8,10,3.6,4.6,Q3],['l',8,5,8,15,.6,QVE],['e',8,10-f,1,1,QVE,{glow:1}],...DT([['l',5,7,5.6,13,.5,QL,.9]])]}]},
colono:{n:'Colono infestado',grupo:'Tierra · sector 1',rol:'Lento; al caer suelta dos larvas. Silueta con caparazón, sin sangre.',tipo:'persona',alts:[
 {id:'A',t:'Caparazón a la espalda',d:'El mono de trabajo gris de los colonos, con placas de quitina sobre la espalda y la cabeza, y ojos amarillos.',w:30,h:35,P:f=>[
  ...colonoBase(f),['p',[7,13,12,9,18,10,19,18,15,23,8,22],Q3],['p',[8,13,12,10,16,11,16,17,12,20,9,19],Q1],['p',[9,2.6,17,1.6,19,6,16,8.4,10,8],Q4],
  ...ojosQ([[13.6,6.6],[16,6.4]],.8),...luzV(12,15,.8),...DT([['l',8,14,15,11,.5,QL,.9],['l',10,3,17,2.4,.5,QL,.8],['l',9,17,15,15,.5,Q5,.15]])]},
 {id:'B',t:'Capucha de membrana',d:'Encorvado y con una membrana rosada que le tapa la cabeza como una capucha; brazos con garras de quitina.',w:30,h:35,P:f=>[
  ...T(colonoBase(f),0,1.4),['p',[8,4,14,0,20,3,21,10,18,14,10,13],QMEM],['p',[9,5,14,1.6,19,4,19,9,16,12,11,11],'#b8889a'],['e',16,8,2.6,2,'#3a1a2a'],
  ...ojosQ([[15,7.6],[17.4,7.8]],.7),['p',[20,20,25,18,24,22],Q4],['p',[21,21,26,23,22,24],Q3],
  ...DT([['l',10,6,18,3,.5,'#e0b8c8',.9],['l',12,12,17,12.6,.5,'#5a3a4a',.2],['l',9,10,9,13,.5,'#5a3a4a',.2]])]}]},
tejedora:{n:'Tejedora',grupo:'Tierra · sector 1',rol:'Lanza redes que frenan e impiden embestir.',tipo:'bicho',alts:[
 {id:'A',t:'Araña de abdomen hinchado',d:'Ocho patas, abdomen redondo con un huso que brilla y dos colmillos.',w:38,h:28,P:f=>[
  ...patasQ([[13,12,-10,-7],[12,15,-11,-2],[12,18,-11,3],[13,20,-9,7],[25,12,10,-7],[26,15,11,-2],[26,18,11,3],[25,20,9,7]],f),
  ['e',19,9,8,6.6,Q1],['e',19,8,5.6,4.2,Q2],['e',19,3.6,1.4,1.4,QVE,{glow:1}],['e',19,18,5,4.4,Q3],['p',[17,21,18,25,19,22,20,25,21,21],QL],
  ...ojosQ([[16.6,17],[21.4,17],[18,15.6],[20,15.6]],.7),...DT([['l',13,7,25,7,.5,QB,.7],...[0,1,2].map(i=>['l',15+i*4,10,17+i*4,13,.5,Q5,.15])])]},
 {id:'B',t:'Mántide tejedora',d:'Mántide erguida con brazos que hilan y una bolsa de seda en el vientre.',w:34,h:34,P:f=>[
  ['l',14,26,9,34,1.2,Q3],['l',18,26,22,34,1.2,Q3],['e',16,24,5,6,Q3],['e',16,24,3,4,'#e8e0f0'],['l',16,10,16,20,3,Q1],
  ['e',17,8,4.4,3.6,Q2],...ojosQ([[19,7.4],[15.6,7]],.9),['l',17,13,25,10+f,1.4,Q1],['l',25,10+f,29,16,1,Q1],['l',16,14,23,17,1.4,Q1],['l',23,17,27,22,1,Q1],
  ['l',29,16,33,18,.5,'#e8e0f0'],['l',27,22,33,20,.5,'#e8e0f0'],...alas(16,16,6,-2,f,'#a890d8'),
  ...DT([['l',15,11,15,19,.5,QB,.8],['l',14,22,18,26,.5,'#ffffff',.9]])]}]},
nido:{n:'Nido',grupo:'Tierra y destinos infestados',rol:'Fijo: genera bichos o larvas hasta que se rompe. Sale en los destinos infestados.',tipo:'bicho',alts:[
 {id:'A',t:'Montículo de bocas',d:'Un túmulo de quitina y membrana con tres bocas que respiran luz verde.',w:42,h:34,P:f=>[
  ['e',21,30,20,4,QMEM2],['p',[3,30,8,14,16,6,26,6,34,14,39,30],Q3,{g:'n'}],['p',[8,30,12,16,20,9,26,10,31,16,34,30],Q1,{g:'n'}],
  ...[[14,22,4],[26,18,3.4],[21,12,2.8]].flatMap(([x,y,r])=>[['e',x,y,r+.8,r,Q5],['e',x,y+.4,r*.6,r*.5+f*.3,QVE,{glow:1}]]),
  ...[[6,28],[35,27],[30,29]].map(([x,y])=>['e',x,y,2.4,2,QMEM]),
  ...DT([['l',10,26,14,14,.5,QL,.8],['l',18,8,24,8,.5,QL,.9],['l',30,15,33,26,.5,Q5,.2]])]},
 {id:'B',t:'Colmena de cera',d:'Panal vertical de celdas hexagonales con larvas que brillan; goteo de ámbar.',w:38,h:36,P:f=>[
  ['e',19,33,17,3,QMEM2],['p',[6,32,4,14,12,4,26,4,34,14,32,32],QAMB2],
  ...[[12,10],[19,8],[26,10],[9,17],[16,15],[23,15],[30,17],[12,24],[19,22],[26,24]].flatMap(([x,y],i)=>[['e',x,y,3.2,3,QAMB],['e',x,y,1.6,1.4,i%3===f?QVE:'#5a3a1a',i%3===f?{glow:1}:{}]]),
  ['p',[18,32,19,36,20,32],QAMB],...DT([['l',8,30,6,15,.5,'#f0c070',.9],['l',13,5,25,5,.5,'#f0c070',.8]])]}]}};

/* =====================================================================================
   ENEMIGOS DEL ESPACIO (morro abajo, como la fragata)
   ===================================================================================== */
Object.assign(ENJ_ENEMIGOS,{
langosta:{n:'Langosta',grupo:'Espacio · sector 2',rol:'Caza del Enjambre: llega en bandadas de cuatro.',tipo:'nave',alts:[
 {id:'A',t:'Langosta de alas de vela',d:'Cuerpo alargado, dos alas rígidas como velas y patas traseras plegadas.',w:26,h:30,P:f=>[
  ['p',[11,10,0,16,2,22,11,17],'#a890d8',{t:.85}],['p',[15,10,26,16,24,22,15,17],'#a890d8',{t:.85}],['l',10,20,4,28,1.4,Q3],['l',16,20,22,28,1.4,Q3],
  ['e',13,15,4,10,Q3],['p',[9,8,17,8,16,22,13,27,10,22],Q1],['e',13,24,3,3.4,Q4],...ojosQ([[11.4,25],[14.6,25]],.9),...luzV(13,12,1),
  ...DT([['l',10,10,10,20,.5,QB,.9],['l',1,17,11,12,.4,QB,.9],['l',25,17,15,12,.4,QB,.5]])]},
 {id:'B',t:'Langosta acorazada',d:'Más maciza: coraza en placas, dos pinzas delante y alas cortas.',w:28,h:30,P:f=>[
  ['p',[12,8,3,12,4,17,12,14],'#a890d8',{t:.85}],['p',[16,8,25,12,24,17,16,14],'#a890d8',{t:.85}],
  ...[0,1,2,3].map(i=>['e',14,8+i*4.4,5-i*.4,2.6,i%2?Q1:Q3]),['l',11,22,7,28,1.6,Q4],['l',17,22,21,28,1.6,Q4],['p',[5,28,8,25,9,29],QL],['p',[23,28,20,25,19,29],QL],
  ...ojosQ([[12,23],[16,23]],.9),...DT([...[0,1,2,3].map(i=>['l',10,8+i*4.4,18,8+i*4.4,.5,QB,.6])])]}]},
sacoesp:{n:'Saco de esporas',grupo:'Espacio · sector 2',rol:'Mina viva: deriva hacia la nave y revienta en una nube que frena.',tipo:'bicho',alts:[
 {id:'A',t:'Saco con zarcillos',d:'Una vejiga translúcida con esporas dentro y zarcillos que se mueven.',w:22,h:24,P:f=>[
  ...[6,11,16].flatMap((x,i)=>ondaQ(x,15,8,1+f*.6,3,.7,i===1?Q3:Q4)),['e',11,10,8,8,'#4a7a5a',{t:.85}],['e',11,10,6,6,'#3a6a4a'],
  ...[[8,8],[13,7],[10,12],[14,11]].map(([x,y])=>['e',x,y,1.2,1.2,QVE,{glow:1}]),...DT([['l',6,6,9,3.6,.5,'#c8ffd8',.95]])]},
 {id:'B',t:'Bola de púas',d:'Espora gigante y espinosa, de un verde enfermo, que late antes de reventar.',w:22,h:22,P:f=>[
  ...[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return['p',[11+Math.cos(a-.25)*6,11+Math.sin(a-.25)*6,11+Math.cos(a)*(10+f),11+Math.sin(a)*(10+f),11+Math.cos(a+.25)*6,11+Math.sin(a+.25)*6],'#5a7a3a']}),
  ['e',11,11,7,7,'#6a8a4a'],['e',11,11,4.6,4.6,'#8aaa5a'],['e',11,11,2,2,'#e8ffb0',{glow:1}],...DT([['l',7,7,9,5.6,.5,'#e8ffb0',.95]])]}]},
colmenaflot:{n:'Colmena flotante',grupo:'Espacio · destinos infestados',rol:'El nido del espacio: fija, suelta langostas hasta que se rompe.',tipo:'criatura',alts:[
 {id:'A',t:'Asteroide hueco',d:'Una roca agujereada por dentro, con quitina saliendo por las bocas y luz verde.',w:44,h:40,P:f=>[
  ['p',[4,20,10,6,24,2,38,8,42,22,34,36,18,38,6,32],'#3a3430'],['p',[8,20,12,8,24,5,36,10,38,22,24,24],'#4a423a'],
  ...[[14,14,4],[28,12,3.4],[30,26,4.4],[16,28,3]].flatMap(([x,y,r])=>[['e',x,y,r+1.4,r+1,Q3],['e',x,y,r,r*.8,Q5],['e',x,y,r*.5,r*.4+f*.3,QVE,{glow:1}]]),
  ...DT([['l',10,10,22,4,.5,'#6a6058',.95],['l',36,30,40,22,.5,'#2a2420',.2]])]},
 {id:'B',t:'Racimo de vainas',d:'Vainas moradas pegadas entre sí, cada una con un ojo amarillo.',w:42,h:40,P:f=>[
  ...[[12,14,9],[28,12,8],[20,26,10],[32,28,7],[10,30,6]].flatMap(([x,y,r],i)=>[['e',x,y,r,r*.9,i%2?Q1:Q3],['e',x-r*.25,y-r*.3,r*.45,r*.35,Q2],['e',x,y+r*.2,1.4,1.1,QOJ,{glow:1}]]),
  ...DT([['l',8,10,14,7,.5,QB,.9],['l',24,8,30,6,.5,QB,.8]])]}]},
incineradora:{n:'Incineradora de la cuarentena',grupo:'Espacio · sector 3',rol:'Nave de la Armada que quema lo que toca el Enjambre: deja franjas de fuego.',tipo:'nave',alts:[
 {id:'A',t:'Cuña con toberas',d:'Cuña gris de la Armada con franjas de cuarentena y dos toberas de fuego en la proa.',w:56,h:56,P:f=>[
  ...[16,34].flatMap(x=>[['r',x,0,7,6,GM3],['r',x+1,.4,5,2,ENG,{glow:1}]]),['p',[8,8,48,8,52,22,36,46,20,46,4,22],QAR1,{g:'h'}],['p',[28,8,48,8,52,22,36,46,28,46],QAR2,{g:'h'}],
  ...[0,1,2,3].map(i=>['r',10+i*10,24,6,2,i%2?QARO:'#1a1a1a']),['r',21,12,14,7,QAR3],['r',23,14,10,2,GLASS],
  ...[18,38].flatMap(x=>[['r',x-3,44,6,8,QAR3],['e',x,53,2.6,2+f,'#ff9a3c',{glow:1}],['e',x,53,1.2,1,'#fff0a0',{glow:1}]]),
  ...DT([['l',8,8,4,22,.5,'#8a96a6',.95],['l',4,22,20,46,.5,'#8a96a6',.8],['r',26,30,4,4,QARO,1]])]},
 {id:'B',t:'Tanque con lanzallamas',d:'Casco redondo de depósito de combustible y un lanzallamas largo como una lanza.',w:52,h:58,P:f=>[
  ...[14,32].flatMap(x=>[['r',x,0,6,6,GM3],['r',x+1,.4,4,2,ENG,{glow:1}]]),['e',26,24,20,18,QAR1],['e',30,24,16,14,QAR2],['r',8,18,36,4,QARO],
  ['r',23,38,6,14,QAR3],['p',[22,52,26,58,30,52],QAR3],['e',26,55,2.4,2+f,'#ff9a3c',{glow:1}],['r',20,10,12,6,QAR3],['r',22,11.6,8,2,GLASS],
  ...DT([['l',10,14,20,8,.5,'#8a96a6',.95],...[0,1,2,3,4,5].map(i=>['r',10+i*6,18,3,4,'#1a1a1a',.1])])]}]}});

/* =====================================================================================
   LUGARTENIENTES Y JEFES
   ===================================================================================== */
const ENJ_JEFES={
pastor:{n:'El Pastor',grupo:'Lugarteniente · sector 1',rol:'Un colono infestado enorme que arrastra a otros colonos; herido, te los lanza.',tipo:'persona',alts:[
 {id:'A',t:'Gigante con cayado de quitina',d:'Un colono hinchado de quitina, el doble de grande, con un cayado que es una pata de bicho y cadenas de membrana.',w:50,h:60,P:f=>T(SC([
  ...colonoBase(f),['p',[5,11,12,6,19,7,21,19,16,26,6,24],Q3],['p',[6,12,12,8,17,9,18,18,14,23,8,22],Q1],['p',[8,1,16,-1,21,4,18,8,10,8],Q4],['p',[12,0,14,-4,16,0],QL],
  ...ojosQ([[14,5.6],[16.4,5.4],[15.4,3.6]],.7),['l',23,30,25,0,1.4,Q3],['p',[22,0,25,-3,28,1,25,3],Q1],['e',25,-.4,1,1,QVE,{glow:1}],
  ['l',6,22,0,30+f,.8,QMEM],['l',18,22,24,31-f,.8,QMEM],...DT([['l',7,13,15,9,.5,QL,.9],['l',24,5,24.6,28,.5,QL,.8]])],1.7),4,8)},
 {id:'B',t:'Pastor de la membrana',d:'Alto y delgado, con una capa de membrana que arrastra por el suelo y una campana de colono al cuello.',w:46,h:62,P:f=>T(SC([
  ['p',[4,14,10,10,18,10,22,34,0,34],QMEM2],...colonoBase(f),['p',[8,2,14,-2,20,2,20,9,9,9],QMEM],['e',16,6,2.4,1.8,'#3a1a2a'],...ojosQ([[15.4,5.6],[17.6,5.8]],.6),
  ['e',14,13,2,2.2,QAMB],['e',14,14,1,1,'#5a3a1a'],['l',21,29,23,2,1,QMEM2],['e',23,2,2,2,QVE,{glow:1}],
  ...DT([['l',5,14,2,32,.5,'#c898b0',.9],['l',10,3,18,1,.5,'#e0b8c8',.9]])],1.7),3,8)}]},
hiladora:{n:'La Reina Hiladora',grupo:'Jefa · sector 1',rol:'Primera hermana: redes en abanico, telaraña que cierra media sala y crías que bajan del techo.',tipo:'grande',alts:[
 {id:'A',t:'Araña reina con corona',d:'Una araña reina enorme, abdomen con un huso que brilla, corona de púas doradas y ocho patas largas.',w:76,h:58,P:f=>[
  ...patasQ([[30,24,-24,-16],[28,30,-26,-4],[28,36,-26,8],[30,42,-22,16],[46,24,24,-16],[48,30,26,-4],[48,36,26,8],[46,42,22,16]],f,Q3,Q5).map(p=>p[0]==='l'?[...p.slice(0,5),p[5]*1.7,p[6]]:p),
  ['e',38,18,15,12,Q1],['e',38,16,10,7.6,Q2],['e',38,9,2.6,2.6,QVE,{glow:1}],['e',38,20,4,3,QVE2],['e',38,20,2,1.6,QVE,{glow:1}],
  ['e',38,38,11,10,Q3],['p',[30,44,34,54,37,46,39,46,42,54,46,44],QL],...ojosQ([[33,37],[43,37],[35.4,34],[40.6,34],[38,40]],1.1),
  ...[0,1,2,3,4].map(i=>['p',[29+i*4.4,30,30.6+i*4.4,24-(i%2)*3,32.4+i*4.4,30],AU]),
  ...DT([['l',26,14,50,14,.6,QB,.8],...[0,1,2].map(i=>['l',31+i*7,20,33+i*7,26,.6,Q5,.15]),['l',30,44,46,44,.5,QB,.6]])]},
 {id:'B',t:'Reina capullo',d:'Torso erguido de reina sobre un capullo de seda gigante del que cuelgan hilos; cuatro brazos que hilan.',w:64,h:64,P:f=>[
  ['e',32,46,22,16,'#e8e0f0'],['e',32,46,18,13,'#c8bcd8'],...[0,1,2,3,4,5].map(i=>['l',14+i*7,40,12+i*8,64,.6,'#e8e0f0']),
  ['p',[24,40,26,20,32,14,38,20,40,40],Q1],['e',32,12,7,6,Q2],...ojosQ([[29,11],[35,11],[32,8.4]],1),...[0,1,2].map(i=>['p',[26+i*6,6,28+i*6,-2,30+i*6,6],AU]),
  ...[[24,24,12,16],[40,24,52,16],[24,30,10,34],[40,30,54,34]].map(([a,b,c,d],i)=>['l',a,b,c+(i%2?f:-f),d,1.6,Q3]),
  ...DT([['l',26,22,30,16,.6,QB,.9],['l',16,44,24,36,.6,'#ffffff',.9]])]}]},
zumbadora:{n:'La Reina Zumbadora',grupo:'Lugarteniente · sector 2',rol:'Vuela en la oscuridad de las Galerías y lanza enjambres de zánganos. Sus alas brillan.',tipo:'grande',alts:[
 {id:'A',t:'Avispa reina de alas de luz',d:'Avispa reina enorme con cuatro alas que brillan en verde: se la ve a oscuras.',w:64,h:54,P:f=>[
  ...[[28,22,26,18],[34,22,-26,18]].flatMap(([x,y,lx,ly])=>[['p',[x,y,x-lx,y-ly+(f?4:-2),x-lx*.8,y+4],'#7dff9a',{glow:1}],['p',[x,y+4,x-lx*.9,y+ly*.4+(f?2:-2),x-lx*.4,y+10],'#5ac87a',{glow:1}]]),
  ['e',31,14,7,6,Q4],['e',31,26,8,7,Q3],['p',[24,30,38,30,35,46,31,52,27,46],Q1],['p',[30,50,31,56,32,50],QVE],
  ...[0,1,2].map(i=>['r',25+i*0,34+i*4.4,12-i*2,1.6,'#ffe94a']),...ojosQ([[28,13],[34,13]],1.4),...[0,1,2].map(i=>['p',[26+i*5,8,28+i*5,3,30+i*5,8],AU]),
  ...DT([['l',26,22,36,22,.5,QB,.8]])]},
 {id:'B',t:'Polilla reina',d:'Polilla enorme de alas anchas con ojos pintados que brillan en la oscuridad.',w:70,h:50,P:f=>[
  ['p',[35,18,4,4+f*3,0,24,10,36,33,28],Q3],['p',[35,18,66,4+f*3,70,24,60,36,37,28],Q3],['p',[33,28,14,36,12,48,32,34],Q4],['p',[37,28,56,36,58,48,38,34],Q4],
  ...[[16,18],[54,18]].flatMap(([x,y])=>[['e',x,y,6,5,QAMB2],['e',x,y,3.4,3,QVE,{glow:1}],['e',x,y,1.4,1.4,'#ffffff',{glow:1}]]),
  ['e',35,24,5,12,Q1],['e',35,12,4,3.6,Q2],...ojosQ([[33,12],[37,12]],1),['l',33,9,28,2,.6,QL],['l',37,9,42,2,.6,QL],
  ...DT([['l',8,10,30,20,.6,QL,.7],['l',62,10,40,20,.6,QL,.5]])]}]},
gusano:{n:'El Gusano',grupo:'Jefe · sector 2',rol:'Se hunde y sale del suelo bajo el capitán tras un aviso; cada vez más rápido.',tipo:'grande',alts:[
 {id:'A',t:'Gusano de boca de flor',d:'Asoma del suelo con anillos de quitina y una boca que se abre en cinco pétalos con dientes.',w:56,h:66,P:f=>[
  ['e',28,60,24,6,'#2a1e18'],...[0,1,2,3,4].map(i=>['e',28,54-i*9,14-i*.8,6,i%2?Q1:Q3]),
  ...[0,1,2,3,4].map(i=>{const a=-Math.PI/2+(i-2)*.62;return['p',[28,14,28+Math.cos(a-.3)*10,14+Math.sin(a-.3)*10,28+Math.cos(a)*(18+f*2),14+Math.sin(a)*(18+f*2),28+Math.cos(a+.3)*10,14+Math.sin(a+.3)*10],i%2?Q2:QMEM]}),
  ['e',28,14,8,5,'#2a0a1a'],...[0,1,2,3,4,5].map(i=>['p',[22+i*2.4,12,23.2+i*2.4,16,24.4+i*2.4,12],QB]),['e',28,15,3,2,QVE,{glow:1}],
  ...DT([...[0,1,2,3,4].map(i=>['l',16+i*.8,54-i*9,40-i*.8,54-i*9,.6,QB,.6])])]},
 {id:'B',t:'Gusano de mandíbulas',d:'Cabeza acorazada con dos mandíbulas enormes y una fila de ojos amarillos.',w:56,h:62,P:f=>[
  ['e',28,58,24,5,'#2a1e18'],...[0,1,2,3].map(i=>['e',28,52-i*8,13-i*.4,5.6,i%2?Q1:Q3]),['e',28,20,13,11,Q4],['e',28,17,10,7,Q2],
  ['p',[16,24,8,30,10,36+f*2,20,28],QL],['p',[40,24,48,30,46,36+f*2,36,28],QL],...ojosQ([[20,16],[24,14],[28,13.4],[32,14],[36,16]],1.1),
  ...DT([['l',18,12,38,12,.6,QB,.9],['l',10,32,14,28,.5,'#ffffff',.9]])]}]},
comandante:{n:'La comandante de la cuarentena',grupo:'Lugarteniente · sector 3',rol:'Oficial de la Armada que quema todo lo que toca el Enjambre. Retrato y figura para el icono.',tipo:'persona',alts:[
 {id:'A',t:'Traje sellado y casco',d:'Traje de cuarentena gris con franjas amarillas, casco con visor y lanzallamas.',w:34,h:36,P:f=>[
  ...RE(sinEspada(PIR(f)),{'#c8324e':QAR1,'#a8283e':QAR2,'#e6e0d0':'#8a929e','#7a5034':QAR2,'#3a2c44':QAR3}),['e',13,6.4,5.4,5.2,QAR1],['e',14.8,7,3.2,2.6,'#2a4050'],['e',14.2,6.4,1,.8,'#9fd8ff',{glow:1}],
  ['r',6,16,13,2,QARO],['r',12,20,14,2.4,QAR3],['r',26,20.6,3,1.4,'#ff9a3c',{glow:1}],['r',2,12,4,9,QAR2],
  ...DT([['l',8,3,14,1.4,.5,'#c8d0da',.95],...[0,1,2].map(i=>['r',7+i*4,16,2,2,'#1a1a1a',.1])])]},
 {id:'B',t:'Gorra y gabán',d:'Gorra de oficial, gabán de la Armada y máscara de filtro; lleva el encendedor en la mano.',w:32,h:36,P:f=>[
  ...RE(sinEspada(PIR(f)),{'#c8324e':QAR2,'#a8283e':QAR3,'#e6e0d0':QAR1,'#7a5034':QAR3,'#3a2c44':'#22262c'}),['p',[8,4,18,3,20,6,7,6.4],QAR3],['r',9,1.6,9,3,QAR2],['r',12,2,2,1.4,QARO],
  ['e',15,9.4,2.6,2,'#3a3e46'],['e',17,10,1.2,1.2,'#6a7048'],['r',20,20,5,2,QAR3],['e',25,19.6,1.4,1.8,'#ff9a3c',{glow:1}],
  ...DT([['l',6,22,6,30,.5,QARO,.9],['l',9,4.6,18,4,.5,'#8a96a6',.9]])]}]},
colmenamadre:{n:'La Colmena Madre',grupo:'Jefa final · sector 3',rol:'Un asteroide vivo: nidos en la superficie que hay que reventar, enjambres por las bocas y un latido que empuja.',tipo:'grande',alts:[
 {id:'A',t:'Asteroide vivo con bocas',d:'Roca y quitina fundidas, con bocas que respiran luz y un corazón verde que late por las grietas.',w:110,h:80,P:f=>[
  ['p',[10,40,20,14,44,2,70,4,94,16,104,42,92,66,64,78,36,76,14,62],'#3a3036'],['p',[18,40,26,18,46,8,68,10,88,20,96,42,84,62,60,70,38,68,20,58],Q4,{g:'m'}],
  ['p',[30,30,44,18,64,18,80,28,82,46,66,58,46,58,32,48],Q3,{g:'m'}],
  ...[[26,30],[84,30],[24,54],[86,54],[55,12]].flatMap(([x,y])=>[['e',x,y,6,5,Q5],['e',x,y,3.4,2.6+f*.4,QVE,{glow:1}]]),
  ['e',55,40,10+f,8+f,QVE2],['e',55,40,6+f,5+f,QVE,{glow:1}],['e',55,40,2.6,2.2,'#e8ffd0',{glow:1}],
  ...[0,1,2,3].map(i=>['l',55,40,30+i*16,66+(i%2)*6,1.4,QVE2]),...[0,1,2,3,4].map(i=>['e',36+i*9,64,1.4,1.1,QOJ,{glow:1}]),
  ...DT([['l',22,24,44,6,.6,'#6a5a66',.95],['l',30,28,44,18,.6,QL,.7],['l',92,52,84,64,.6,'#1a1418',.2]])]},
 {id:'B',t:'Flor de quitina',d:'Una colmena abierta como una flor: pétalos acorazados que se abren y un ojo enorme en el centro.',w:104,h:84,P:f=>[
  ...[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return['p',[52+Math.cos(a-.35)*16,42+Math.sin(a-.35)*14,52+Math.cos(a)*(46+f*2),42+Math.sin(a)*(38+f*2),52+Math.cos(a+.35)*16,42+Math.sin(a+.35)*14],i%2?Q1:Q3]}),
  ['e',52,42,22,19,Q4],['e',52,42,14,12,'#f0e0a0'],['e',52,42,8,10,QOJ,{glow:1}],['e',52,42,3,8,'#1a1020'],
  ...[0,2,4,6].map(i=>{const a=i*Math.PI/4;return['e',52+Math.cos(a)*34,42+Math.sin(a)*28,3,3,QVE,{glow:1}]}),
  ...DT([['l',40,34,46,30,.6,'#ffffff',.9]])]}]},
corazoncolmena:{n:'El corazón de la colmena',grupo:'Jefa final · dentro',rol:'Núcleo que solo se puede herir cuando late; crías sin fin y membranas que cierran la sala.',tipo:'criatura',alts:[
 {id:'A',t:'Corazón con el fragmento',d:'Un corazón de membrana con venas verdes y el fragmento de la carta brillando dentro.',w:56,h:52,P:f=>[
  ...[0,1,2,3,4,5].map(i=>{const a=i*1.05+.3;return['l',28+Math.cos(a)*14,26+Math.sin(a)*12,28+Math.cos(a)*27,26+Math.sin(a)*24,1.6,QMEM2]}),
  ['e',28,26,20+f,18+f,'#7a3a5a'],['e',25,23,13,11,'#9a4a6a',{t:.7}],['e',28,26,10,9,QVE2],['p',[28,17,33,26,28,35,23,26],'#ffe08a',{glow:1}],['p',[28,20,31,26,28,32,25,26],'#ffffff',{glow:1}],
  ...DT([['l',14,20,20,12,.6,'#e0a8c8',.9],...[0,1,2].map(i=>['l',18+i*8,38,20+i*8,44,.6,QVE,.6])])]},
 {id:'B',t:'Núcleo acorazado',d:'Un núcleo de quitina cerrado como un puño que se abre al latir y deja ver la luz verde.',w:56,h:52,P:f=>[
  ['e',28,26,22,20,Q4],...[0,1,2,3,4,5].map(i=>{const a=i*1.05;return['p',[28,26,28+Math.cos(a-.4)*22,26+Math.sin(a-.4)*20,28+Math.cos(a+.4)*(22-f*4),26+Math.sin(a+.4)*(20-f*4)],i%2?Q1:Q3]}),
  ['e',28,26,6+f*3,5+f*3,QVE,{glow:1}],['e',28,26,2.4,2,'#ffffff',{glow:1}],...DT([['l',12,18,22,10,.6,QB,.8]])]}]}};

/* =====================================================================================
   ICONOS DE ARMAS (los de la bitácora y la tienda: 24 a 28 de ancho)
   ===================================================================================== */
const ENJ_ICONOS={
larv:{n:'Lanzalarvas',rol:'Dispara larvas que persiguen al enemigo más cercano y lo muerden.',alts:[
 {id:'A',t:'Tubo de quitina con larva',d:'Un tubo morado con anillos y una larva verde asomando por la boca.',w:28,h:20,P:()=>[['p',[4,10,10,10,9,19,3,19],'#3e2c22'],['r',2,5,18,6,Q3],['r',3,5.6,16,1.6,Q1],...[0,1,2,3].map(i=>['r',5+i*4,5,1.2,6,Q5]),
  ['e',22,8,3.4,3,'#3a8a5a'],['e',23,7.4,1.6,1.4,QVE,{glow:1}],...DT([['l',3,6,19,6,.5,QL,.9]])]},
 {id:'B',t:'Vaina orgánica',d:'Una vaina viva con larvas que brillan dentro, empuñada como una pistola.',w:28,h:20,P:()=>[['p',[6,11,11,11,10,19,5,19],'#3e2c22'],['e',13,8,10,4.6,'#4a2a80'],['e',13,7,8,3,Q1],
  ...[8,13,18].map(x=>['e',x,8,1.4,1.4,QVE,{glow:1}]),['e',23,8,2,2,QVE2],...DT([['l',5,6,20,5,.5,QL,.9]])]}]},
agui:{n:'Aguijón de reina',rol:'Estoque largo que envenena y salta a un segundo enemigo cercano.',alts:[
 {id:'A',t:'Aguijón con empuñadura',d:'Un aguijón de reina convertido en espada: hoja morada y punta verde.',w:28,h:28,P:()=>[['l',5,23,9,19,2.4,'#3e2c22'],['r',7,17,6,2,'#8c6c44',{g:'g'}],['p',[9,19,24,3,26,2,25,5,11,21],Q1],['p',[22,5,26,2,25,6],QVE],...DT([['l',10,19,24,4,.5,QB,.95]])]},
 {id:'B',t:'Aguijón curvo',d:'Un aguijón curvo como una cimitarra, con gotas de veneno en el filo.',w:28,h:28,P:()=>[['l',5,24,9,20,2.4,'#3e2c22'],['e',9,19,2,2,'#8c6c44'],['p',[9,19,14,8,22,3,26,3,18,10,12,21],Q3],['p',[22,3,26,3,24,6],QVE],
  ...[[16,12],[19,9]].map(([x,y])=>['e',x,y,.8,1,QVE,{glow:1}]),...DT([['l',12,17,20,5,.5,QL,.9]])]}]},
mesp:{n:'Mortero de esporas',rol:'Bola que revienta en una nube que frena y envenena.',alts:[
 {id:'A',t:'Mortero de vejiga',d:'Un tubo corto con una vejiga de esporas a la espalda.',w:28,h:22,P:()=>[['r',3,12,14,6,GM2],['r',14,9,10,8,GM3],['e',8,9,6,5,'#5a7a3a'],['e',7,8,3,2.6,'#8aaa5a'],['e',24,13,2,2,QVE,{glow:1}],...DT([['l',4,13,16,13,.5,GM4,.9]])]},
 {id:'B',t:'Bulbo con boca',d:'Un bulbo de quitina con boca ancha que escupe bolas verdes.',w:28,h:22,P:()=>[['p',[4,14,9,14,8,21,3,21],'#3e2c22'],['e',13,11,9,7,Q3],['e',12,9,6,4,Q1],['e',22,11,4,5,Q5],['e',22,11,2.4,3,QVE,{glow:1}],...DT([['l',6,7,14,5,.5,QL,.9]])]}]}};

/* referencias del juego para comparar tamaños */
const ENJ_REFERENCIA=[
 {n:'Pirata',w:29,h:35,tipo:'persona',P:f=>PIR(f)},{n:'Bicho del Enjambre',w:36,h:25,tipo:'bicho',P:f=>BUG(f)},{n:'Larva',w:23,h:16,tipo:'bicho',P:f=>LARVA(f)},
 {n:'La Reina (Ojo Rojo)',w:80,h:56,tipo:'bicho',P:f=>REINA(f)},{n:'Fragata pirata',w:54,h:51,tipo:'nave',P:()=>FRAGATA()},{n:'Acorazado',w:128,h:84,tipo:'nave',esc:'ya',P:()=>ACORAZADO()}];
