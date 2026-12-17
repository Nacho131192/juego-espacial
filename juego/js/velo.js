/* Capitán del vacío: el corazón del Velo (docs/campana-velo.md)
   Tres sectores: los Bancos de niebla, las Salas de Cristal y el Archivo. Los cristales del Velo examinan a quien
   lleva la carta: salas de prueba (destreza, memoria y verdad) y la resonancia, que abre rutas y cambia el final.
   El perseguidor es la expedición de la Armada del capitán Venn, que saquea las salas. Los dibujos salen del
   catálogo de la fase 0 (herramientas/velo/), con la paleta azul y violeta. */

/* ---------- colores (los del catálogo) ---------- */
const V1='#4a98c0',V2='#6a5ad0',V3='#a8e0f4',V4='#3a7aa8',V5='#6ad0f0',V6='#9a6ae8',VB='#e8fbff',VN='#7ddcf7',VV='#c79bff',VO='#2a3a58';
const VAR1='#5a6470',VAR2='#3e4650',VAR3='#2a3038',VARO='#c9a227',VFR='#9fd8ff';
/* cada parte de la campaña añade aquí lo que registra (registrarVel se llama desde registrarBase) */
const REG_VEL=[];
function registrarVel(){for(const f of REG_VEL)f()}

/* =====================================================================================
   La campaña, la niebla del mapa y la expedición
   ===================================================================================== */
Object.assign(TIPOS,{prueba:{n:'Sala de prueba',t:'PRUEBA',col:'#7ddcf7',d:'Los cristales ponen a prueba a quien lleva la carta: destreza, memoria o verdad. Superarla sube la resonancia.'}});
ICONOS_EXTRA.push(()=>({
 prueba:raster(30,30,[['e',15,26,12,3,VO],['p',[15,2,24,14,15,26,6,14],V1,{g:'c'}],['p',[15,2,15,26,6,14],V2,{g:'c'}],['p',[15,2,20,12,15,16,10,12],V3,{g:'c'}],['e',15,14,2,2,VN,{glow:1}],
  ['p',[5,20,8,12,10,20],V5],['p',[20,20,22,12,25,20],V4],...DT([['l',15,2,6,14,.5,VB,1]])]),
 saqueada:raster(30,30,[['e',15,26,12,3,'#2a2a30'],['p',[8,26,12,12,15,18,18,10,22,26],'#4a5058'],['p',[10,24,12,16,14,22],'#6a7078'],['r',18,20,6,4,VAR2],['r',19,21,4,1,VARO]])}));
/* la niebla (sector 1): se ve que hay un destino, pero no qué es, hasta que estás al lado o ya lo has visitado */
const nieblaOculta=n=>n.id!==P.mapa.jefe&&!n.visto&&n.id!==P.nodo&&!vecinos(P.nodo).includes(n.id);
/* el saqueo: con la persecución alta, la expedición llega antes a la sala de prueba más cercana por delante */
function saqueo(msgs){if(P.amenaza<50)return;const col=P.mapa.nodos[P.nodo].col;
 const L=P.mapa.nodos.filter(n=>n.tipo==='prueba'&&!n.hecho&&!n.saqueada&&n.col>col).sort((a,b)=>a.col-b.col);
 if(L.length){L[0].saqueada=1;msgs.push('La expedición de Venn ha llegado antes a una sala de prueba: la han saqueado.')}}
const marcaVel=n=>n.saqueada&&!n.hecho?{gris:true}:null;
/* salas de prueba por sector: 3 o 4 en el 1 y en el 3; 4 o 5 en el 2 */
function destinosVel(s,nodos){const k=s===2?4+(Math.random()<.5?1:0):3+(Math.random()<.5?1:0),cols=[1,2,3,4,5,6].sort(()=>Math.random()-.5);let n=0;
 for(const c of[...cols,...cols]){if(n>=k)break;const L=nodos.filter(q=>q.col===c&&['mercante','pecio','planeta','evento','tormenta','base'].includes(q.tipo));if(L.length){pick(L).tipo='prueba';n++}}}
/* enganches comunes de los sectores del Velo */
function enganchesVel(sec,i){Object.assign(sec,{destinos:n=>destinosVel(i+1,n),
 trasSalto:(msgs,n)=>{saqueo(msgs);if(sec.trasSalto2)sec.trasSalto2(msgs,n)},
 marcaNodo:n=>{const m=marcaVel(n);if(m)return m;if(sec.niebla&&nieblaOculta(n))return{oculto:true};return sec.marca2?sec.marca2(n):null}})}

CAMP_DATOS.velo={n:'El corazón del Velo',escala:[1.1],esc:'vel_',
 fin:{t:'El Faro se apaga',d:'Los Bancos de niebla quedan atrás. Los cristales te dejan pasar a las Salas de Cristal.'},
 perseguidor:{n:'La expedición de Venn',corto:'Venn',de:'de la expedición',barra:'La expedición de Venn te sigue',alcanza:'¡La expedición de Venn te ha alcanzado!',
  emboscada:()=>({en:{caza:1.6,caza2:1,kami:.4},titulo:'¡La expedición de Venn!',armada:1})},
 combates:{},
 sectores:[
  {n:'Los Bancos de niebla',d:'Las afueras del Velo: niebla iónica, hielo y luces que se mueven dentro de la bruma.',planeta:'niebla',pc:['#8ab4c8','#6a94a8','#b8d4e0'],jefe:'escarcha',esp:11,mus:11,niebla:1,
   aviso:'La niebla no deja ver qué hay en cada destino hasta que estás al lado. Las salas de prueba suben la resonancia con los cristales; si la expedición llega antes, las saquea.',
   elite:()=>({modo:'C',fondo:'niebla',oleadas:1,dur:999,en:{tir:1,pir:1},jefe:'brasa',botin:'cr',titulo:'La expedición en la niebla',geiser:0}),
   combJefe:()=>({modo:'C',fondo:'niebla',oleadas:1,dur:999,en:{larva:1},jefe:'escarcha',botin:'mineral',titulo:'El fondo de la niebla',geiser:0})}]};
CAMP_DATOS.velo.sectores.forEach(enganchesVel);

/* ---------- la sala de prueba ---------- */
/* el tipo de prueba se decide al llegar y se guarda en el destino; cada tipo lo resuelve su parte (pruebas de destreza, memoria y verdad) */
const PRUEBAS_VEL={};
function tipoPrueba(n){if(!n.prueba){const t=Object.keys(PRUEBAS_VEL);n.prueba=t.length?t[(n.id*7+P.sector*3+(P.stats.saltos||0))%t.length]:'destreza'}return n.prueba}
Object.assign(LLEGADAS,{
 prueba:(n,av)=>{
  if(n.saqueada){const img=ICONOS_MAPA&&ICONOS_MAPA.saqueada;
   nodoOpciones(n,av,'SAQUEADA','#8a96a6','Sala saqueada','La expedición de Venn ha llegado antes. Los cristales están arrancados y quedan cajas de muestras y algún soldado de guardia. Aquí ya no hay prueba.',[
    {t:'Echar a los soldados y quedarse con las muestras',ef:()=>({combate:combateDe('planeta',P.sector,{titulo:'La sala saqueada',fondo:P.sector===1?'niebla':P.sector===2?'cristal':'archivo',en:soldadosExp(P.sector),botin:'cr',oleadas:2,geiser:0}),txt:'¡Fuera de aquí!',txtFin:'Recuperas parte de lo que la expedición había arrancado.',trasGanar:()=>dar(P,{artefactos:1})})},
    {t:'Seguir el viaje',ef:()=>'No hay nada que hacer aquí. La expedición va por delante.'}],img);return}
  const t=tipoPrueba(n);if(PRUEBAS_VEL[t])PRUEBAS_VEL[t](n,av);else cerrarNodo(n,'Los cristales guardan silencio.','Sala de prueba')}});
/* soldados de la expedición (los suyos los añade la parte de enemigos) */
let soldadosExp=s=>({tir:1.4,pir:1,escudero:.4});

/* ---------- escenas ---------- */
Object.assign(ESCENAS,{
 vel_inicio:[{q:'voz',t:'Al cruzar la Frontera, una de las luces de la carta se volvió reflejo. Apunta al corazón del Velo, donde los cristales hablan.'},
  {q:'voz',t:'Dicen que los cristales guardan la memoria de algo muy antiguo. Y que no dejan pasar a cualquiera.'},
  {q:'cap',t:'Entonces que nos examinen. Y rápido: la Armada también ha visto la luz.'}]});
