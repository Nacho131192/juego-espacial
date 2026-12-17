/* Capitán del vacío: el canto del Enjambre (docs/campana-enjambre.md)
   Tres sectores: las Colonias Caídas, las Galerías y la Colmena Madre. El perseguidor es la marea del Enjambre:
   no te persigue, crece, y va infestando los destinos del mapa. Los dibujos salen del catálogo de la fase 0
   (herramientas/enjambre/), con la paleta de quitina morada. */

/* ---------- colores (los del catálogo) ---------- */
const Q1='#6a40b0',Q2='#8e5be0',Q3='#4a2a80',Q4='#3a2470',Q5='#2a1650',QL='#c0a0ff',QB='#f0d8ff';
const QOJ='#ffe94a',QVE='#7dff9a',QVE2='#2a5a3a',QMEM='#9a6a8a',QMEM2='#6a4a6a',QAMB='#d8a040',QAMB2='#a87428';
const QAR1='#5a6470',QAR2='#3e4650',QAR3='#2a3038',QARO='#c9a227';

/* =====================================================================================
   La campaña y la marea
   ===================================================================================== */
/* la marea infesta destinos con combate que aún no has visitado; nunca el inicio, el jefe ni las estaciones */
const INFESTABLES=['mercante','pecio','planeta','colonia','base'];
function infestar(nodos,cuantos){const M=P.mapa,col=M.nodos[P.nodo].col;
 const L=nodos.filter(n=>INFESTABLES.includes(n.tipo)&&!n.hecho&&!n.infestado&&!n.limpio&&n.id!==M.inicio&&n.id!==M.jefe&&n.col>col);
 for(let i=0;i<cuantos&&L.length;i++){const n=L.splice(Math.random()*L.length|0,1)[0];n.infestado=1}}
/* tras cada salto: cuanto más alta la marea, más destinos infestados por delante (de 25 en 25) */
function mareaTrasSalto(msgs){const M=P.mapa,col=M.nodos[P.nodo].col,ya=M.nodos.filter(n=>n.infestado&&!n.hecho&&n.col>col).length,obj=Math.floor(P.amenaza/25);
 if(obj>ya){infestar(M.nodos,obj-ya);msgs.push('La marea crece: '+(obj-ya===1?'un destino más se infesta':(obj-ya)+' destinos más se infestan')+'.')}
 if(P.calma>0)P.calma--}
/* un combate en un destino infestado: más enemigos, un nido que rompe y menos botín */
function combateInfestado(cfg,n){if(!n.infestado||n.hecho)return;cfg.nido=1;cfg.mas=1.4;cfg.mult=(cfg.mult||1)*.6;cfg.titulo+=' · infestado'}
function limpiaInfestado(n){if(!n.infestado)return;n.infestado=0;n.limpio=1;P.amenaza=Math.max(0,P.amenaza-12);toast('Destino limpio: la marea retrocede.')}
const marcaEnj=n=>n.infestado&&!n.hecho?{icono:'infestado'}:null;
/* en el mapa: anillo morado que respira y patas de bicho asomando */
MARCAS_MAPA.infestado=(g,x,y,r,t)=>{g.save();const k=.5+.5*Math.sin(t*3+x);g.globalAlpha=.35+.3*k;g.strokeStyle='#b07bff';g.lineWidth=1.2;g.setLineDash([2,2]);g.beginPath();g.arc(x,y,r+2+k,0,6.283);g.stroke();g.setLineDash([]);
 g.globalAlpha=.9;for(let i=0;i<5;i++){const a=i*1.26+t*.4;g.fillStyle=i%2?'#7dff9a':'#8e5be0';g.fillRect(x+Math.cos(a)*(r+2)-1,y+Math.sin(a)*(r+2)-1,2,2)}
 g.fillStyle='#2a1650';g.fillRect(x+r-6,y-r-2,9,7);g.fillStyle='#8e5be0';g.fillRect(x+r-5,y-r-1,7,5);g.fillStyle='#ffe94a';g.fillRect(x+r-4,y-r,1.5,1.5);g.fillRect(x+r-1,y-r,1.5,1.5);g.restore()};

CAMP_DATOS.enjambre={n:'El canto del Enjambre',escala:[1.1],esc:'enj_',
 fin:{t:'La Hiladora ha caído',d:'Las Colonias Caídas respiran. Pero la marea no se detiene: el canto sigue hacia las Galerías.'},
 perseguidor:{n:'La marea del Enjambre',corto:'La marea',de:'de la marea',barra:'La marea crece',alcanza:'¡La marea te ha alcanzado!',
  emboscada:()=>({en:{caza:1.5,kami:1,minador:.4},titulo:'¡La marea del Enjambre!'})},
 combates:{},
 sectores:[
  {n:'Las Colonias Caídas',d:'Colonias humanas infestadas: cúpulas rotas, cultivos cubiertos de membrana y una luz ámbar y enferma.',planeta:'colonia',pc:['#c8903a','#a8702a','#e8b860'],jefe:'reina',esp:8,mus:8,
   aviso:'La marea del Enjambre infesta los destinos del mapa. Gana en uno infestado para limpiarlo y hacerla retroceder.',
   elite:()=>({modo:'C',fondo:'colonia',oleadas:1,dur:999,en:{bug:2,larva:1},jefe:'escarcha',botin:'mineral',titulo:'Algo grande entre las cúpulas'}),
   combJefe:()=>({modo:'C',fondo:'colonia',oleadas:1,dur:999,en:{bug:1},jefe:'reina',botin:'mineral',titulo:'El nido de la colonia'})}]};
/* enganches comunes de los sectores del Enjambre: la marea infesta y se limpia en todos */
function enganchesEnj(sec){Object.assign(sec,{trasSalto:(msgs,n)=>{mareaTrasSalto(msgs);if(sec.trasSalto2)sec.trasSalto2(msgs,n)},marcaNodo:n=>(sec.marca2&&sec.marca2(n))||marcaEnj(n),
 ajustaCombate:combateInfestado,trasGanar:n=>limpiaInfestado(n)})}
CAMP_DATOS.enjambre.sectores.forEach(enganchesEnj);

/* en combate: el nido de los destinos infestados (aparece al empezar, en tierra o en el espacio) */
GANCHOS.push({actualiza(){if(C.cfg.nido&&!C.nidoPuesto&&C.t>.3&&!C.cfg.jefe){C.nidoPuesto=1;const k=C.ship?'colmenaflot':'nido';if(ENEM[k]){const e=spawnEn(k,CW/2+(Math.random()-.5)*160,C.ship?110:120);e.fija=1}}}});

/* ---------- escenas ---------- */
Object.assign(ESCENAS,{
 enj_inicio:[{q:'voz',t:'La Reina cayó en las afueras del Velo. Y al morir cantó. Desde entonces, la colmena entera está despierta.'},
  {q:'voz',t:'Las colonias de la Frontera han dejado de contestar. La Armada las ha puesto en cuarentena. Y la Carta del Vacío zumba como un panal.'},
  {q:'cap',t:'La carta los llama, y ellos tienen algo nuestro. Vamos a buscarlo antes de que la marea se lo trague todo.'}]});

/* =====================================================================================
   Sector 1: colonias que se defienden, se pierden o se entregan a la cuarentena
   ===================================================================================== */
Object.assign(TIPOS,{
 colonia:{n:'Colonia asediada',t:'RESCATE',col:'#e8b860',d:'Supervivientes atrincherados. Defiéndelos hasta que despegue su lanzadera. Si la dejas atrás, caerá.'},
 nido:{n:'Colonia perdida',t:'NIDO',col:'#b07bff',d:'Una colonia que nadie defendió. Ahora es un nido del Enjambre.'}});
ICONOS_EXTRA.push(()=>({
 colonia:raster(34,28,[['e',17,24,16,4,'#3a2a1a'],['r',4,14,26,10,'#5a4a3a'],['e',17,14,11,9,'#6a5a48'],['e',17,14,9,7,'#8ab4c8',{t:.6}],['e',14,11,3,2,'#e8f4fa',{t:.9}],
  ['r',7,17,4,4,'#ffcf5a',{glow:1}],['r',23,17,4,4,'#ffcf5a',{glow:1}],['l',29,6,29,24,1,'#8a8a78'],['r',29,6,4,3,'#c8324e'],['e',5,22,3,2,QMEM],['e',30,23,2.4,1.6,QMEM]]),
 nido:raster(34,28,[['e',17,24,16,4,QMEM2],['p',[3,24,8,12,16,6,24,8,31,24],Q3],['e',17,12,9,7,'#5a4a3a',{t:.5}],...[[11,18],[22,15],[16,10]].flatMap(([x,y])=>[['e',x,y,2.6,2,Q5],['e',x,y,1.4,1,QVE,{glow:1}]])])}));
/* colonos salvados: un total que puede bajar si se entregan a la Armada */
const colonos=()=>(P&&P.colonos)||0;
function sumaColonos(v){P.colonos=Math.max(0,colonos()+v)}
function coloniaPerdida(n){n.tipo='nido';n.perdida=1;P.amenaza+=8}
/* colonias del sector 1: dos o tres, cada una en una columna distinta */
function destinosEnj(s,nodos){
 if(s===1){const cols=[2,3,4,5].sort(()=>Math.random()-.5).slice(0,2+(Math.random()<.5?1:0));
  for(const c of cols){const L=nodos.filter(q=>q.col===c&&['mercante','pecio','planeta','evento','tormenta','base'].includes(q.tipo));if(L.length)pick(L).tipo='colonia'}}}
/* las colonias que se quedan atrás sin entrar caen */
function coloniasAtras(msgs){const col=P.mapa.nodos[P.nodo].col;
 for(const n of P.mapa.nodos)if(n.tipo==='colonia'&&!n.hecho&&n.col<col){coloniaPerdida(n);msgs.push('La colonia que dejaste atrás ha caído: ahora es un nido. La marea sube.')}}
/* la defensa: aguantar en tierra hasta que despegue la lanzadera de los colonos */
const enTierraEnj=s=>({bug:1.4,larva:1,escupidor:.6});
function defensaColonia(n){const s=P.sector,cfg=combateDe('planeta',s,{modo:'C',fondo:'colonia',oleadas:1,dur:45,lanzadera:45,en:enTierraEnj(s),botin:'cr',titulo:'Defensa de la colonia',geiser:0,mult:.8});
 if(n.infestado)combateInfestado(cfg,n);return cfg}
Object.assign(LLEGADAS,{
 colonia:(n,av)=>{const img=ICONOS_MAPA&&ICONOS_MAPA.colonia;
  nodoOpciones(n,av,'RESCATE','#e8b860','Colonia asediada','Una cúpula agrietada con las luces encendidas. Por la radio, una voz cansada: «Tenemos una lanzadera. Si nos cubrís hasta que despegue, nos vamos de aquí».'+(n.infestado?' La marea ya ha llegado: hay un nido entre las casas.':''),[
   {t:'Defender la colonia hasta que despegue la lanzadera (45 s)',ef:()=>({combate:defensaColonia(n),txt:'¡A cubrir la lanzadera!',txtFin:'La lanzadera despega entre vítores. Los colonos se quedan contigo hasta un lugar seguro.',
    trasGanar:()=>{const k=4+rnd(5);sumaColonos(k);dar(P,{cr:30+rnd(25)});P.amenaza=Math.max(0,P.amenaza-10);limpiaInfestado(n);
     let t='Has salvado a '+k+' colonos (llevas '+colonos()+').';if(Math.random()<.3&&P.trip.length<capTrip(P)){const c=nuevoTrip(P,null,70);t+=' '+c.n+' se queda en tu tripulación.'}toast(t)}})},
   {t:'Pasar de largo (la colonia caerá y la marea subirá)',ef:()=>{coloniaPerdida(n);return'Te alejas. Por la radio, la voz deja de hablar. La colonia es ahora un nido.'}}],img)}});
CAMP_DATOS.enjambre.sectores[0].destinos=n=>destinosEnj(1,n);
CAMP_DATOS.enjambre.sectores[0].trasSalto2=msgs=>coloniasAtras(msgs);
/* en el combate de defensa: la lanzadera en el suelo y su cuenta atrás */
GANCHOS.push({
 actualiza(){if(C.cfg.lanzadera&&!C.lanzIni){C.lanzIni=1;banner('DEFIENDE LA COLONIA: LA LANZADERA DESPEGA EN '+C.cfg.lanzadera+' s',2.6);grito('lanzadera','¡Aguanta hasta que despegue la lanzadera! ¡Mira la cuenta atrás!')}},
 dibujaSuelo(g){if(!C.cfg.lanzadera)return;const x=CW/2,y=CH/2-40,t=Math.max(0,Math.ceil(C.timer)),sube=C.estado!=='jugando'?Math.min(60,(C.t-(C.finT||(C.finT=C.t)))*80):0;
  g.fillStyle='#0008';g.beginPath();g.ellipse(x,y+14,22,5,0,0,6.283);g.fill();g.save();g.translate(0,-sube);
  g.fillStyle=OUT;g.fillRect(x-17,y-11,34,24);g.fillStyle='#8a8a78';g.fillRect(x-16,y-10,32,22);g.fillStyle='#5a5a4a';g.fillRect(x-16,y+4,32,8);g.fillStyle='#8ab4c8';g.fillRect(x-10,y-6,20,5);
  g.fillStyle=(C.t*4|0)%2?'#ffcf5a':'#a87428';g.fillRect(x-14,y+8,4,2);g.fillRect(x+10,y+8,4,2);if(sube){g.fillStyle='#ffb35a';g.fillRect(x-8,y+12,16,6+Math.random()*6)}g.restore();
  if(C.estado==='jugando'){g.font='8px Silkscreen';g.textAlign='center';g.fillStyle='#000a';g.fillText(t+' s',x+1,y-15);g.fillStyle='#ffcf5a';g.fillText(t+' s',x,y-16)}}});

/* eventos de la cuarentena: la Armada quiere a tus colonos. Entregarlos los pierde, pero te deja en paz unos saltos */
const cuarentenaOk=P=>!(P.calma>0)&&colonos()>0;
const opsCuarentena=(txt)=>[
 {t:'Entregar a los colonos',ef:P=>{const k=colonos();P.colonos=0;P.calma=3;moral(P,-8);return'Los soldados se llevan a '+k+' colonos a la nave de cuarentena. Nadie de la tripulación te mira. La Armada te dejará en paz un tiempo.'}},
 {t:'Negarse',ef:()=>({combate:'patrulla',txt:'¡La Armada abre fuego!',gana:P=>(moral(P,6),'La patrulla se retira. Los colonos te dan las gracias en voz baja.')})},
 {t:'Sobornar al oficial (60 CR)',si:P=>P.rec.cr>=60,ef:P=>(dar(P,{cr:-60}),P.calma=2,txt)}];
EVENTOS.push(
 {id:'enj_cuarentena',camp:'enjambre',u:1,si:cuarentenaOk,t:'Control de cuarentena',d:'Una corbeta de la Armada te corta el paso: «Por orden del Almirantazgo, todo civil salido de una colonia infestada queda bajo custodia. Entréguelos».',op:opsCuarentena('El oficial cuenta los créditos y mira hacia otro lado. «Yo no he visto a nadie».')},
 {id:'enj_registro',camp:'enjambre',u:1,si:cuarentenaOk,t:'Registro de bodega',d:'Una lanzadera de la Armada se acopla sin pedir permiso. Buscan colonos «contaminados» para la incineradora.',op:opsCuarentena('El sargento se guarda el sobre. «Bodega vacía. Siguiente».')},
 {id:'enj_lista',camp:'enjambre',u:1,si:cuarentenaOk,t:'La lista de la cuarentena',d:'Por la radio, la Armada lee una lista de colonias «para limpieza». La tuya, la de los colonos que llevas, está en ella.',op:opsCuarentena('Un técnico de comunicaciones borra tu nave del registro. Por un precio.')});
