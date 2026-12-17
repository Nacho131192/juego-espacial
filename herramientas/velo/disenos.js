/* Campaña del Velo · fase 0: bocetos de enemigos, jefes e iconos para elegir antes de implementar.
   Mismas primitivas que el juego (gfx.js). Personas mirando a la derecha; naves y criaturas grandes con el morro hacia abajo.
   Lenguaje del Velo (el de la Prisma y sus cazas): cristal vivo tallado, azul y violeta, núcleos que brillan y aristas blancas.
   La expedición de la Armada: gris y oro con el azul frío de sus aparatos. Los enemigos que el plan llamaba Esquirla y Geoda
   se llaman Astilla y Cascarón, porque Esquirla y Geoda son cazas del Velo. */

/* ---------- colores ---------- */
const V1='#4a98c0',V2='#6a5ad0',V3='#a8e0f4',V4='#3a7aa8',V5='#6ad0f0',V6='#9a6ae8',VB='#e8fbff',VN='#7ddcf7',VV='#c79bff',VO='#2a3a58';
const VAR1='#5a6470',VAR2='#3e4650',VAR3='#2a3038',VARO='#c9a227',VFR='#9fd8ff';
const VEL_PALETAS={
 azul:{n:'Azul y violeta',d:'La de la Prisma y los cazas del Velo: cristal azul, caras violetas y núcleos celestes.',m:{}},
 hielo:{n:'Hielo blanco',d:'Más pálido y frío: cristal casi blanco con reflejos azules.',m:{[V1]:'#8ab8d0',[V2]:'#9aa8d8',[V4]:'#6a98b8',[V6]:'#b8a8e8'}},
 amatista:{n:'Amatista',d:'Violeta dominante: se separa del azul del hielo de siempre.',m:{[V1]:'#7a5ac0',[V4]:'#5a3a98',[V5]:'#a88ae8',[V3]:'#d8c8f4'}}};

/* ---------- piezas comunes ---------- */
/* un cristal tallado: rombo con una cara clara, una oscura y una arista blanca */
const cristalV=(cx,cy,w,h,c1=V1,c2=V2)=>[['p',[cx,cy-h,cx+w,cy,cx,cy+h,cx-w,cy],c1,{g:'c'+cx}],['p',[cx,cy-h,cx,cy+h,cx-w,cy],c2,{g:'c'+cx}],...DT([['l',cx,cy-h,cx-w,cy,.5,VB,1]])];
const nucleoV=(x,y,r=1.4,col=VN)=>[['e',x,y,r,r,col,{glow:1}],['e',x,y,r*.45,r*.45,'#ffffff',{glow:1}]];
/* el capitán de una partida en cristal: su dibujo recoloreado (sirve para los ecos y el Espejo) */
const aCristal=(P,claro=V3,medio=V1,osc=V4)=>P.map(p=>{if(p.some(v=>v&&typeof v==='object'&&!Array.isArray(v)&&v.glow))return p;return p.map(v=>{if(typeof v!=='string'||v[0]!=='#')return v;const[r,g,b]=hex(v),l=(r*.3+g*.59+b*.11)/255;return l>.62?claro:l>.32?medio:osc})});
const aSombra=P=>P.map(p=>p.map(v=>typeof v==='string'&&v[0]==='#'?(p.some(o=>o&&o.glow)?VV:'#2a2a48'):v));
const soldadoV=f=>RE(sinEspada(PIR(f)),{'#c8324e':VAR1,'#a8283e':VAR2,'#e6e0d0':'#8a929e','#7a5034':VAR2,'#3a2c44':VAR3});

/* =====================================================================================
   GUARDIANES, ECOS Y FAUNA (tierra)
   ===================================================================================== */
const VEL_ENEMIGOS={
astilla:{n:'Astilla',grupo:'Guardianes · sector 1',rol:'Pequeña y rápida; al romperse se parte en tres astillas menores.',tipo:'bicho',alts:[
 {id:'A',t:'Punta que corre',d:'Un cristal en forma de punta de flecha con dos patas finas y un núcleo que late.',w:20,h:18,P:f=>[
  ['l',7,12,4+f,17,.8,V4],['l',12,12,15-f,17,.8,V4],...cristalV(10,8,7,7),...nucleoV(10,8,1.2)]},
 {id:'B',t:'Racimo de agujas',d:'Tres agujas de cristal unidas por un núcleo, que gira al correr.',w:20,h:18,P:f=>[
  ...[0,1,2].flatMap(i=>{const a=i*2.09+f*.3,x=10+Math.cos(a)*5,y=9+Math.sin(a)*4;return cristalV(x,y,2.4,5,i%2?V1:V5,V2)}),...nucleoV(10,9,1.6)]}]},
prismatico:{n:'Guardián prismático',grupo:'Guardianes · sector 1',rol:'Su escudo de cristal devuelve las balas que le dan de frente.',tipo:'persona',alts:[
 {id:'A',t:'Caballero de cristal con escudo-prisma',d:'Figura humanoide de cristal facetado con un escudo triangular que refleja.',w:32,h:36,P:f=>[
  ['l',12,26,10+f,34,2,V4],['l',16,26,18-f,34,2,V4],['p',[9,12,19,12,18,27,10,27],V1,{g:'t'}],['p',[14,12,19,12,18,27,14,27],V2,{g:'t'}],
  ...cristalV(14,7,4.6,5.4,V3,V1),...nucleoV(15.6,6.6,1),['p',[20,8,30,16,20,28],V5,{g:'s'}],['p',[20,8,24,16,20,28],V3,{g:'s'}],...nucleoV(23,17,1.4),
  ...DT([['l',20,8,30,16,.5,VB,1],['l',10,13,10,26,.5,VB,.8]])]},
 {id:'B',t:'Tótem de espejos',d:'Columna de cristal con tres espejos que giran a su alrededor.',w:30,h:36,P:f=>[
  ['e',15,33,9,2.6,VO],['p',[11,6,19,6,21,32,9,32],V1,{g:'t'}],['p',[15,6,19,6,21,32,15,32],V4,{g:'t'}],...cristalV(15,5,5,5,V3,V2),
  ...[0,1,2].map(i=>{const a=i*2.09+f*.5,x=15+Math.cos(a)*11,y=18+Math.sin(a)*4;return['r',x-2,y-6,4,12,i?V5:V3]}),...nucleoV(15,18,1.6)]}]},
lente:{n:'Lente',grupo:'Guardianes · sector 1',rol:'Cristal flotante que apunta (se ve la línea) y dispara un rayo concentrado.',tipo:'bicho',alts:[
 {id:'A',t:'Ojo de cristal',d:'Un disco de cristal pulido con un anillo de facetas y una pupila que se enciende.',w:22,h:22,P:f=>[
  ...[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3+f*.2;return['p',[11+Math.cos(a)*7,11+Math.sin(a)*7,11+Math.cos(a+.3)*10,11+Math.sin(a+.3)*10,11+Math.cos(a+.5)*7,11+Math.sin(a+.5)*7],i%2?V1:V2]}),
  ['e',11,11,7,7,V4],['e',11,11,5,5,V3],['e',11,11,2.6,2.6,VO],...nucleoV(11,11,1.4,'#ff7ab6')]},
 {id:'B',t:'Catalejo flotante',d:'Un tubo de cristal con lentes apiladas, que flota y gira hacia ti.',w:22,h:24,P:f=>[
  ['e',11,22,6,1.6,VO],['r',8,4,6,14,V1],['r',11,4,3,14,V4],...[5,9,13].map(y=>['r',7,y,8,1.6,V3]),['e',11,19,4,2,V5],...nucleoV(11,19,1.4,'#ff7ab6')]}]},
cascaron:{n:'Cascarón',grupo:'Guardianes · sector 2',rol:'Una roca que se cierra (no recibe daño) y se abre para atacar.',tipo:'bicho',alts:[
 {id:'A',t:'Geoda que se abre',d:'Cerrada es una roca gris; abierta enseña un interior de cristales violeta.',w:30,h:24,P:f=>[
  ['e',15,20,13,4,VO],['p',[3,16,6,8,15,4,24,8,27,16,22,21,8,21],'#5a5a66'],['p',[6,15,9,10,15,8,21,10,24,15,15,18],f?'#7a5ac0':'#4a4a56'],
  ...(f?[...[0,1,2,3,4].map(i=>cristalV(9+i*3,13,1.4,3,i%2?VV:V6,V2)).flat(),...nucleoV(15,14,1.6,VV)]:[['l',6,14,24,14,1,'#3a3a46']]),
  ...DT([['l',6,8,15,4,.5,'#8a8a96',.9]])]},
 {id:'B',t:'Concha de cristal',d:'Dos valvas de cristal azul que se abren como una almeja con un núcleo dentro.',w:30,h:24,P:f=>[
  ['e',15,21,12,3,VO],['p',[3,15,15,9-f*4,27,15,15,19],V4],['p',[3,15,15,19,27,15,15,22],V1],...nucleoV(15,15,f?2.4:1,VN),...DT([['l',4,15,14,9-f*4,.5,VB,.9]])]}]},
eco:{n:'Eco',grupo:'Ecos · todos los sectores',rol:'La sombra de un portador anterior: repite tus movimientos con retraso y dispara tu arma. Es el capitán que juegas, recoloreado.',tipo:'persona',alts:[
 {id:'A',t:'Sombra violeta',d:'El dibujo del capitán convertido en sombra azul oscura con ojos violeta.',w:30,h:35,P:f=>aSombra(PIR(f))},
 {id:'B',t:'Reflejo de cristal pálido',d:'El dibujo del capitán en cristal pálido y translúcido.',w:30,h:35,P:f=>aCristal(PIR(f),'#d8e8f4','#8ab8d0','#4a6a88')}]},
fantasma:{n:'Fantasma de niebla',grupo:'Fauna · sector 1',rol:'Invisible dentro de la niebla de la sala; solo se ve de cerca o cuando ataca.',tipo:'bicho',alts:[
 {id:'A',t:'Medusa de niebla',d:'Una campana de bruma con hilos que cuelgan y dos ojos fríos.',w:24,h:26,P:f=>[
  ...[6,10,14,18].flatMap((x,i)=>[['l',x,12,x+(f?1:-1)*(i%2?1:-1),24,.7,'#8a9ab0']]),['e',12,10,10,8,'#a8b8c8',{t:.85}],['e',12,8,7,5,'#d0dce8',{t:.9}],...nucleoV(9,10,1,VN),...nucleoV(15,10,1,VN)]},
 {id:'B',t:'Lobo de bruma',d:'Un cuadrúpedo hecho de jirones de niebla, con la boca brillando.',w:32,h:22,P:f=>[
  ['l',8,14,6+f,21,1.4,'#7a8a9a'],['l',12,14,13-f,21,1.4,'#7a8a9a'],['l',20,14,19+f,21,1.4,'#7a8a9a'],['l',24,14,26-f,21,1.4,'#7a8a9a'],
  ['e',16,12,11,5,'#a8b8c8',{t:.85}],['p',[25,9,31,11,30,14,25,14],'#b8c8d8'],['e',28,10,1,1,VN,{glow:1}],['p',[3,10,0,6,6,9],'#c8d4e0'],...DT([['l',7,9,24,8,.6,'#e0eaf4',.9]])]}]},
crio:{n:'Soldado criogénico',grupo:'La expedición · sector 1',rol:'Fusil de frío que frena.',tipo:'persona',alts:[
 {id:'A',t:'Traje térmico y fusil de escarcha',d:'Soldado de la Armada con traje térmico, visor azul y un fusil con depósito de frío.',w:32,h:35,P:f=>[
  ...soldadoV(f),['e',13,6.4,5,5,VAR1],['e',14.8,7,3,2.4,'#2a4050'],['e',14.2,6.6,1,.8,VFR,{glow:1}],['r',12,20,16,2.4,VAR3],['r',14,22,4,4,'#5a7a98'],['r',28,20.6,2,1.4,VFR,{glow:1}],
  ...DT([['l',8,3,14,1.4,.5,'#c8d0da',.95],['r',14.6,22.6,2.6,2.4,VFR,.6]])]},
 {id:'B',t:'Mochila de nitrógeno',d:'Gorra de la Armada, mochila de dos bombonas y una boquilla que suelta vaho.',w:32,h:35,P:f=>[
  ['r',2,12,3,10,'#8ab8d0'],['r',5,12,3,10,'#6a98b8'],...soldadoV(f),['p',[8,4,18,3,20,6,7,6.4],VAR3],['r',9,1.6,9,3,VAR2],['r',12,2,2,1.4,VARO],['l',7,15,20,21,.8,VAR3],['r',20,20,8,2,VAR2],['e',29,21,1.6,1.4,VFR,{glow:1}]]}]},
cientifico:{n:'Científico de la expedición',grupo:'La expedición · sector 1',rol:'No ataca: recoge cristales y artefactos del suelo y huye. Si escapa, pierdes ese botín.',tipo:'persona',alts:[
 {id:'A',t:'Bata y maletín de muestras',d:'Bata blanca sobre el uniforme gris, gafas y un maletín con cristales dentro.',w:30,h:35,P:f=>[
  ...RE(sinEspada(PIR(f)),{'#c8324e':'#5a3a24','#a8283e':'#4a2a18','#e6e0d0':'#e8ecf0','#7a5034':'#c8ccd4','#3a2c44':VAR3}),['r',11,6,8,2,'#2a2c32'],['e',13,7,1.4,1,VFR,{glow:1}],['e',17,7,1.4,1,VFR,{glow:1}],
  ['r',18,22,8,6,'#6a5040'],['r',19,23,6,3,V3],...nucleoV(22,24.4,.8)]},
 {id:'B',t:'Escáner y mochila',d:'Mono de trabajo con una antena y un escáner que apunta a los cristales.',w:30,h:35,P:f=>[
  ['r',2,10,5,12,VAR2],['l',4,10,3,2,.6,VAR1],['e',3,2,1,1,'#ff5a4a',{glow:1}],...RE(sinEspada(PIR(f)),{'#c8324e':VAR1,'#a8283e':VAR2,'#e6e0d0':'#a8b0ba','#7a5034':VAR2,'#3a2c44':VAR3}),
  ['r',20,18,6,5,VAR3],['r',21,19,4,2,VFR,{glow:1}]]}]}};

/* =====================================================================================
   EN EL ESPACIO (morro abajo)
   ===================================================================================== */
Object.assign(VEL_ENEMIGOS,{
espina:{n:'Espina de cristal',grupo:'Espacio · sector 1',rol:'Mina de cristal que se divide en varias al acercarte.',tipo:'bicho',alts:[
 {id:'A',t:'Erizo de cristal',d:'Un núcleo rodeado de seis púas de cristal que tiemblan.',w:22,h:22,P:f=>[
  ...[0,1,2,3,4,5].flatMap(i=>{const a=i*Math.PI/3+f*.15;return[['p',[11+Math.cos(a-.3)*4,11+Math.sin(a-.3)*4,11+Math.cos(a)*10,11+Math.sin(a)*10,11+Math.cos(a+.3)*4,11+Math.sin(a+.3)*4],i%2?V1:V5]]}),
  ['e',11,11,4,4,V2],...nucleoV(11,11,1.8,'#ff7ab6')]},
 {id:'B',t:'Estrella de tres puntas',d:'Tres cristales largos unidos por el centro, que giran despacio.',w:24,h:24,P:f=>[
  ...[0,1,2].flatMap(i=>{const a=i*2.09+f*.2,x=12+Math.cos(a)*6,y=12+Math.sin(a)*6;return[['p',[12,12,x+Math.cos(a+1.57)*3,y+Math.sin(a+1.57)*3,12+Math.cos(a)*12,12+Math.sin(a)*12,x-Math.cos(a+1.57)*3,y-Math.sin(a+1.57)*3],i?V1:V5]]}),...nucleoV(12,12,2,'#ff7ab6')]}]},
corbeta:{n:'Corbeta científica',grupo:'Espacio · sector 1',rol:'Nave de la expedición con rayo tractor que frena o arrastra rocas contra ti.',tipo:'nave',alts:[
 {id:'A',t:'Corbeta de antenas',d:'Casco gris de la Armada con un plato tractor bajo la proa y antenas de sensores.',w:50,h:52,P:f=>[
  ...[15,30].flatMap(x=>[['r',x,0,6,6,GM3],['r',x+1,.4,4,2,ENG,{glow:1}]]),['p',[10,6,40,6,44,22,30,42,20,42,6,22],VAR1,{g:'h'}],['p',[25,6,40,6,44,22,30,42,25,42],VAR2,{g:'h'}],
  ['l',8,14,2,4,.8,'#8a96a6'],['l',42,14,48,4,.8,'#8a96a6'],['e',2,4,1,1,'#ff5a4a',{glow:1}],['e',48,4,1,1,'#ff5a4a',{glow:1}],['r',19,12,12,6,VAR3],['r',21,13.6,8,2,GLASS],
  ['e',25,44,7,4,'#2a3a48'],['e',25,44,5,2.6,VFR,{glow:1}],['r',12,24,26,1.6,VARO],...DT([['l',10,6,6,22,.5,'#8a96a6',.95]])]},
 {id:'B',t:'Laboratorio con brazos',d:'Una cápsula ancha con dos brazos de grúa que sostienen cristales en jaulas.',w:56,h:50,P:f=>[
  ...[18,32].flatMap(x=>[['r',x,0,6,6,GM3],['r',x+1,.4,4,2,ENG,{glow:1}]]),['e',28,22,16,16,VAR1],['e',30,22,12,12,VAR2],['r',20,14,16,5,VAR3],['r',22,15.4,12,2,GLASS],
  ['l',14,26,4,40,1.6,VAR1],['l',42,26,52,40,1.6,VAR1],['r',0,40,8,8,VAR3],['r',48,40,8,8,VAR3],...cristalV(4,44,2.4,3.4),...cristalV(52,44,2.4,3.4),['e',28,40,4,2,VFR,{glow:1}]]}]}});

/* =====================================================================================
   LUGARTENIENTES Y JEFES
   ===================================================================================== */
const VEL_JEFES={
venn:{n:'El capitán Daro Venn',grupo:'Lugarteniente · sectores 1 y 3',rol:'Oficial de Hask al mando de la expedición. Figura para el icono y el retrato.',tipo:'persona',alts:[
 {id:'A',t:'Gabán de la Armada y monóculo',d:'Gabán gris largo con charreteras de oro, gorra de oficial y un monóculo de cristal del Velo.',w:32,h:36,P:f=>[
  ['p',[6,20,10,20,9,32,5,32],VAR2],['p',[16,20,20,20,21,32,17,32],VAR2],...RE(sinEspada(PIR(f)),{'#c8324e':VAR1,'#a8283e':VAR2,'#e6e0d0':VAR1,'#7a5034':VAR3,'#3a2c44':'#22262c'}),
  ['p',[8,4,18,3,20,6,7,6.4],VAR3],['r',9,1.6,9,3,VAR2],['r',12,2,2,1.4,VARO],['r',6,12,3,2,VARO],['r',17,12,3,2,VARO],['e',15.4,7,1.4,1.4,V3],['e',15.4,7,.6,.6,VN,{glow:1}],
  ...DT([['l',6,22,6,30,.5,VARO,.9],['l',15.4,8.4,14,13,.4,VARO,1]])]},
 {id:'B',t:'Uniforme de campaña y bastón',d:'Uniforme ajustado, capa corta y un bastón de mando con un cristal en la punta.',w:34,h:36,P:f=>[
  ['p',[5,11,12,10,11,24,4,24],VAR3],...RE(sinEspada(PIR(f)),{'#c8324e':VAR2,'#a8283e':VAR3,'#e6e0d0':'#8a929e','#7a5034':VAR3,'#3a2c44':'#22262c'}),['l',24,32,26,8,1,VAR3],...cristalV(26,6,2,3.4),...nucleoV(26,6,.8)]}]},
corbetavenn:{n:'La corbeta de Venn',grupo:'Lugarteniente · sector 1 (espacio)',rol:'Rayo tractor, rocas contra ti y científicos que recogen restos.',tipo:'nave',alts:[
 {id:'A',t:'Corbeta insignia',d:'La corbeta científica, más grande, con su plato tractor dorado y la bandera de Hask.',w:64,h:60,P:f=>[
  ...[18,40].flatMap(x=>[['r',x,0,7,6,GM3],['r',x+1,.4,5,2,ENG,{glow:1}]]),['p',[10,6,54,6,60,26,42,52,22,52,4,26],VAR1,{g:'h'}],['p',[32,6,54,6,60,26,42,52,32,52],VAR2,{g:'h'}],
  ['r',24,14,16,7,VAR3],['r',26,15.6,12,2,GLASS],['e',32,54,9,5,'#5a4a20'],['e',32,54,6,3,'#ffd34d',{glow:1}],['r',8,30,48,2,VARO],['p',[46,20,52,22,46,24],'#a83a3a'],
  ...cristalV(14,38,2.6,4),...cristalV(50,38,2.6,4),...DT([['l',10,6,4,26,.5,'#8a96a6',.95],['l',4,26,22,52,.5,'#8a96a6',.8]])]}]},
vennarmadura:{n:'Venn en armadura de cristal',grupo:'Lugarteniente · sector 3 (tierra)',rol:'Escudo que refleja de frente, carga y llama a la expedición. Al caer, huye.',tipo:'persona',alts:[
 {id:'A',t:'Coraza de cristal robado',d:'Venn con una coraza hecha de placas de cristal del Velo sobre el uniforme y un escudo-prisma.',w:46,h:52,P:f=>T(SC([
  ...RE(sinEspada(PIR(f)),{'#c8324e':VAR1,'#a8283e':VAR2,'#e6e0d0':V1,'#7a5034':V4,'#3a2c44':'#22262c'}),['p',[7,11,13,9,19,11,19,20,7,20],V1,{g:'k'}],['p',[13,9,19,11,19,20,13,20],V4,{g:'k'}],
  ['p',[8,4,18,3,20,6,7,6.4],VAR3],['r',9,1.6,9,3,VAR2],['r',12,2,2,1.4,VARO],['p',[20,8,29,15,20,27],V5,{g:'s'}],['p',[20,8,23,15,20,27],V3,{g:'s'}],...nucleoV(23,16,1.2),...nucleoV(13,15,1)],1.5),2,4)},
 {id:'B',t:'Exoesqueleto con cristales',d:'Un exoesqueleto de la Armada con cristales incrustados en hombros y puños.',w:46,h:52,P:f=>T(SC([
  ['r',4,12,4,12,VAR3],['r',18,12,4,12,VAR3],...RE(sinEspada(PIR(f)),{'#c8324e':VAR2,'#a8283e':VAR3,'#e6e0d0':VAR1,'#7a5034':VAR3,'#3a2c44':'#22262c'}),...cristalV(6,10,2.4,3.4),...cristalV(20,10,2.4,3.4),
  ['r',20,20,8,4,VAR2],...cristalV(29,22,2,3,V5),...nucleoV(13,15,1)],1.5),2,4)}]},
faro:{n:'El Faro',grupo:'Jefe · sector 1 (tierra)',rol:'Una lente gigante en la niebla: su haz gira; dentro haces daño a nadie y te ven. Se le hiere en la base cuando mira a otro lado.',tipo:'grande',alts:[
 {id:'A',t:'Torre-lente',d:'Una columna de cristal con una lente enorme arriba y la base de raíces de cristal.',w:52,h:70,P:f=>[
  ['e',26,66,22,5,VO],...[0,1,2,3,4].map(i=>['p',[10+i*8,66,13+i*8,52,16+i*8,66],i%2?V1:V4]),['p',[20,62,22,24,30,24,32,62],V1,{g:'t'}],['p',[26,62,26,24,30,24,32,62],V4,{g:'t'}],
  ['e',26,16,16,14,V2],['e',26,16,13,11,V3],['e',26,16,9,8,'#ffffff',{t:.95}],...nucleoV(26,16,4,'#fff0a0'),...DT([['l',14,10,22,4,.6,VB,1],['l',22,26,22,60,.5,VB,.7]])]},
 {id:'B',t:'Ojo en un trípode',d:'Un ojo de cristal sostenido por tres patas largas, como un faro que camina.',w:56,h:66,P:f=>[
  ['e',28,62,22,4,VO],['l',28,26,6,62,2,V4],['l',28,26,50,62,2,V4],['l',28,26,28,62,2,V1],['e',28,20,14,12,V1],['e',28,20,10,9,V3],['e',28,20,5,5,'#fff0a0',{glow:1}],...DT([['l',16,16,24,10,.6,VB,1]])]}]},
espejo:{n:'El Espejo',grupo:'Lugarteniente · sector 2',rol:'Copia a tu capitán: su forma, su arma y su habilidad. A media vida se divide en dos reflejos.',tipo:'persona',alts:[
 {id:'A',t:'Tu capitán en cristal azul',d:'El dibujo del capitán que juegas, en cristal facetado azul y violeta.',w:30,h:35,P:f=>aCristal(PIR(f))},
 {id:'B',t:'Tu capitán en espejo plateado',d:'El dibujo del capitán en plata pulida con reflejos azules.',w:30,h:35,P:f=>aCristal(PIR(f),'#f0f4f8','#a8b4c4','#5a6474')}]},
coro:{n:'El Coro',grupo:'Jefe · sector 2',rol:'Tres cristales que cantan una secuencia de luz y sonido; romperlos fuera de orden los cura.',tipo:'criatura',alts:[
 {id:'A',t:'Cristal cantor',d:'Un cristal alto con una boca de luz en el centro; cada uno de los tres canta en un color.',w:26,h:40,P:f=>[
  ['e',13,38,11,2.6,VO],...cristalV(13,20,9,18,V1,V2),['e',13,20,3+f,5+f*2,VB,{glow:1}],...cristalV(5,32,3,6,V5,V4),...cristalV(21,32,3,6,V5,V4)]},
 {id:'B',t:'Campana de cristal',d:'Una campana de cristal colgando de un arco, con un badajo que brilla.',w:30,h:40,P:f=>[
  ['l',4,40,6,4,1.6,V4],['l',26,40,24,4,1.6,V4],['l',6,4,24,4,1.6,V1],['p',[15,8,24,30,6,30],V1],['p',[15,8,15,30,6,30],V2],['e',15,30,9,2,V3],...nucleoV(15+f,32,2)]}]},
archivero:{n:'El Archivero',grupo:'Jefe final · sector 3',rol:'La inteligencia de cristal que guarda la memoria del Archivo. Prueba o combate según la resonancia.',tipo:'grande',alts:[
 {id:'A',t:'Rostro de cristal y estanterías',d:'Una cara serena de cristal enorme, rodeada de placas que flotan como páginas, con un núcleo-ojo.',w:96,h:80,P:f=>[
  ...[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4+f*.05,x=48+Math.cos(a)*40,y=40+Math.sin(a)*32;return['r',x-4,y-6,8,12,i%2?V1:V4]}),
  ['p',[48,6,70,22,72,48,60,66,48,72,36,66,24,48,26,22],V1,{g:'c'}],['p',[48,6,48,72,36,66,24,48,26,22],V2,{g:'c'}],['p',[48,6,60,22,48,30,36,22],V3,{g:'c'}],
  ['e',40,36,4,2,'#ffffff',{glow:1}],['e',56,36,4,2,'#ffffff',{glow:1}],['r',42,54,12,1.6,V4],...nucleoV(48,46,4),...DT([['l',48,6,26,22,.6,VB,1],['l',26,22,24,48,.6,VB,.8]])]},
 {id:'B',t:'Anillos de glifos',d:'Un núcleo de luz dentro de tres anillos de cristal grabados con glifos que giran.',w:90,h:84,P:f=>[
  ...[34,26,18].flatMap((r,i)=>[...Array(18)].map((_,k)=>{const a=k/18*6.283+f*.1*(i%2?1:-1);return['r',45+Math.cos(a)*r*1.2-1.5,42+Math.sin(a)*r-1.5,3,3,i%2?V1:V5]})),...nucleoV(45,42,8,VN),...nucleoV(45,42,4,'#ffffff')]}]}};

/* =====================================================================================
   ICONOS DE ARMAS
   ===================================================================================== */
const VEL_ICONOS={
pris:{n:'Lanza de prisma',rol:'Un rayo que, al tocar al primer enemigo, se divide en tres.',alts:[
 {id:'A',t:'Lanza con prisma en la punta',d:'Un mango de metal y un prisma triangular que brilla.',w:30,h:16,P:()=>[['p',[3,9,7,9,8,14,4,14],'#3e2c22'],['r',4,6,14,4,GM2],['p',[18,4,27,8,18,12],V1],['p',[18,4,22,8,18,12],V3],...nucleoV(21,8,1)]},
 {id:'B',t:'Cetro de cristal',d:'Un cetro con tres puntas de cristal abiertas en abanico.',w:30,h:18,P:()=>[['p',[3,10,7,10,8,15,4,15],'#3e2c22'],['r',4,7,12,4,GM2],...[[-3,V5],[0,V1],[3,V5]].map(([d,c])=>['p',[16,9,28,9+d*1.4,16,11],c]),...nucleoV(17,9,1.2)]}]},
esqu:{n:'Lanzaesquirlas',rol:'Abanico de esquirlas que se clavan y estallan en fragmentos.',alts:[
 {id:'A',t:'Ballesta de cristal',d:'Una ballesta corta cargada con un abanico de esquirlas.',w:28,h:20,P:()=>[['p',[4,12,8,12,9,18,5,18],'#3e2c22'],['r',5,8,14,4,GM2],['l',16,3,16,17,1.2,GM3],...[-2,0,2].map(d=>['p',[18,9+d,26,9+d*1.6,18,10.4+d],V3])]},
 {id:'B',t:'Guante de esquirlas',d:'Un guante con esquirlas clavadas en los nudillos.',w:24,h:22,P:()=>[['p',[4,8,14,6,18,10,16,18,6,18],'#5a4030'],...[0,1,2,3].map(i=>cristalV(7+i*3.4,6,1.4,3.4,i%2?V1:V5)).flat()]}]},
espj:{n:'Espejo orbital',rol:'Un espejo gira a tu alrededor y devuelve las balas enemigas que toca.',alts:[
 {id:'A',t:'Espejo redondo',d:'Un disco pulido con marco de latón y un brillo blanco.',w:22,h:22,P:()=>[['e',11,11,9,9,'#8c6c44'],['e',11,11,7.6,7.6,V3],['e',9,9,3,2,'#ffffff',{t:.95}],...DT([['l',6,14,14,6,.5,'#ffffff',.9]])]},
 {id:'B',t:'Rombo de cristal',d:'Un rombo de cristal con una arista que refleja.',w:22,h:24,P:()=>[...cristalV(11,12,8,10,V3,V1),...nucleoV(11,12,1.4)]}]}};

/* referencias del juego para comparar tamaños */
const VEL_REFERENCIA=[
 {n:'Pirata',w:29,h:35,tipo:'persona',P:f=>PIR(f)},{n:'Bicho del Enjambre',w:36,h:25,tipo:'bicho',P:f=>BUG(f)},
 {n:'Escarcha (Ojo Rojo)',w:66,h:52,tipo:'bicho',P:f=>ESCARCHA(f)},{n:'Fragata pirata',w:54,h:51,tipo:'nave',P:()=>FRAGATA()},{n:'Acorazado',w:128,h:84,tipo:'nave',esc:'ya',P:()=>ACORAZADO()}];
