/* La Sombra del Leviatán: el canto del Enjambre (docs/campana-enjambre.md)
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
function limpiaInfestado(n){if(!n.infestado)return;n.infestado=0;n.limpio=1;P.amenaza=Math.max(0,P.amenaza-12);toast('Destino limpio: la marea retrocede.');armaDelNido()}
/* el nido reventado suelta a veces un arma «Colmena» (30 %), como los cristales del Velo: si ya la tienes, se fusiona y sube de nivel;
   sin hueco para otra arma, solo puede salir una que ya tengas */
function armaDelNido(){if(Math.random()>=.3)return;const lleno=P.cap.armas.length>=capArmas(P);
 const ks=Object.keys(ARMAS).filter(k=>(ARMAS[k].et||[]).includes('colmena')).filter(k=>{const ya=P.cap.armas.find(a=>a.id===k);return ya?ya.t<3:!lleno});if(!ks.length)return;
 const id=pick(ks),ya=P.cap.armas.find(a=>a.id===id);if(ya)ya.t++;else P.cap.armas.push({id,t:1});
 const txt='Entre los restos del nido encuentras un arma: '+ARMAS[id].n+(ya?'. Se fusiona con la tuya (nivel '+ya.t+').':'.');toast(txt);nota(txt)}
const marcaEnj=n=>n.infestado&&!n.hecho?{icono:'infestado'}:null;
/* en el mapa: anillo morado que respira y patas de bicho asomando */
MARCAS_MAPA.infestado=(g,x,y,r,t)=>{g.save();const k=.5+.5*Math.sin(t*3+x);g.globalAlpha=.35+.3*k;g.strokeStyle='#b07bff';g.lineWidth=1.2;g.setLineDash([2,2]);g.beginPath();g.arc(x,y,r+2+k,0,6.283);g.stroke();g.setLineDash([]);
 g.globalAlpha=.9;for(let i=0;i<5;i++){const a=i*1.26+t*.4;g.fillStyle=i%2?'#7dff9a':'#8e5be0';g.fillRect(x+Math.cos(a)*(r+2)-1,y+Math.sin(a)*(r+2)-1,2,2)}
 g.fillStyle='#2a1650';g.fillRect(x+r-6,y-r-2,9,7);g.fillStyle='#8e5be0';g.fillRect(x+r-5,y-r-1,7,5);g.fillStyle='#ffe94a';g.fillRect(x+r-4,y-r,1.5,1.5);g.fillRect(x+r-1,y-r,1.5,1.5);g.restore()};

CAMP_DATOS.enjambre={n:'El canto del Enjambre',escala:[1.1],escEsp:[.87,1.3,2.1],escPie:[.85,1,1.2],esc:'enj_',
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
 if(s===1){const k=2+(Math.random()<.5?1:0),cols=[...[2,3,4,5].sort(()=>Math.random()-.5),1,6];let n=0;
  /* mejor sobre un destino de combate; si la columna no tiene, sobre cualquiera que no sea estación ni lugarteniente */
  for(const c of cols){if(n>=k)break;const de=q=>q.col===c&&q.tipo!=='estacion'&&q.tipo!=='elite',L=nodos.filter(q=>de(q)&&['mercante','pecio','planeta','evento','tormenta','base'].includes(q.tipo)),L2=nodos.filter(de);
   const q=L.length?pick(L):L2.length?pick(L2):null;if(q){q.tipo='colonia';n++}}}}
/* las colonias que se quedan atrás sin entrar caen */
function coloniasAtras(msgs){const col=P.mapa.nodos[P.nodo].col;
 for(const n of P.mapa.nodos)if(n.tipo==='colonia'&&!n.hecho&&n.col<col){coloniaPerdida(n);msgs.push('La colonia que dejaste atrás ha caído: ahora es un nido. La marea sube.')}}
/* la defensa: aguantar en tierra hasta que despegue la lanzadera de los colonos */
const enTierraEnj=s=>({zangano:1.4,ariete:1,portaesporas:.9,colono:1.2,tejedora:.8,bug:.6,larva:.4});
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
 {t:'Entregar a los colonos',ef:P=>{const k=colonos();P.colonos=0;P.calma=3;moral(P,-8);LEG.entregados=(LEG.entregados||0)+k;guardarLegado();return'Los soldados se llevan a '+k+' colonos a la nave de cuarentena. Nadie de la tripulación te mira. La Armada te dejará en paz un tiempo.'}},
 {t:'Negarse',ef:()=>({combate:'patrulla',txt:'¡La Armada abre fuego!',gana:P=>(moral(P,6),'La patrulla se retira. Los colonos te dan las gracias en voz baja.')})},
 {t:'Sobornar al oficial (60 CR)',si:P=>P.rec.cr>=60,ef:P=>(dar(P,{cr:-60}),P.calma=2,txt)}];
EVENTOS.push(
 {id:'enj_cuarentena',camp:'enjambre',u:1,si:cuarentenaOk,t:'Control de cuarentena',d:'Una corbeta de la Armada te corta el paso: «Por orden del Almirantazgo, todo civil salido de una colonia infestada queda bajo custodia. Entréguelos».',op:opsCuarentena('El oficial cuenta los créditos y mira hacia otro lado. «Yo no he visto a nadie».')},
 {id:'enj_registro',camp:'enjambre',u:1,si:cuarentenaOk,t:'Registro de bodega',d:'Una lanzadera de la Armada se acopla sin pedir permiso. Buscan colonos «contaminados» para la incineradora.',op:opsCuarentena('El sargento se guarda el sobre. «Bodega vacía. Siguiente».')},
 {id:'enj_lista',camp:'enjambre',u:1,si:cuarentenaOk,t:'La lista de la cuarentena',d:'Por la radio, la Armada lee una lista de colonias «para limpieza». La tuya, la de los colonos que llevas, está en ella.',op:opsCuarentena('Un técnico de comunicaciones borra tu nave del registro. Por un precio.')});

/* =====================================================================================
   Enemigos de tierra (arte elegido en la fase 0, herramientas/enjambre/disenos.js)
   ===================================================================================== */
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
/* zangano A (26×22) */
const ZANGANO=f=>[
  ...alas(12,8,10,7,f),['e',13,6,3,3,Q4],['e',13,11.5,3.2,3.6,Q3],['p',[10,14,16,14,14,20,13,21.5,12,20],Q1],['p',[12.2,20,13,23,13.8,20],QVE],
  ...ojosQ([[11.6,5.4],[14.4,5.4]],.9),...DT([['l',11,15.6,15,15.6,.5,Q5,.1],['l',11.4,17.6,14.6,17.6,.5,Q5,.1],['l',4,6,11,8,.4,QB,.9],['l',22,6,15,8,.4,QB,.6],['e',13,22,.5,.5,QVE,1]])];
/* ariete A (40×26) */
const ARIETE=f=>[
  ...patasP([10,16,22],19,f),['e',19,15,13,7,Q3],['p',[8,12,22,6,31,9,30,19,10,20],Q1,{g:'c'}],['p',[12,9,22,6,31,9,22,11],Q2,{g:'c'}],
  ['p',[29,6,38,3,39,8,35,18,30,19],Q4],['p',[33,4,40,0,38,6],QL],['e',33,15,1.2,1,QOJ,{glow:1}],...luzV(18,14,1),
  ...DT([['l',12,10,28,7.4,.5,QB,.9],['l',20,7,21,19,.5,Q5,.1],['l',30,7,36,4,.5,QB,.8],['l',31,10,37,8,.4,Q5,.15]])];
/* portaesporas A (36×28) */
const PORTAESPORAS=f=>[
  ...patasQ([[11,16,-9,-5],[10,19,-10,1],[11,22,-9,5],[25,16,9,-5],[26,19,10,1],[25,22,9,5]],f),['e',18,21,9,5.4,Q1],['p',[9,14,27,14,28.5,18,24.5,21.5,11.5,21.5,7.5,18],Q2],
  ...[[12,10],[18,8],[24,10]].flatMap(([x,y])=>[['e',x,y,4,4.4,QVE2],['e',x,y-.6,2.4,2.6,'#5ac87a'],['e',x-.8,y-1.6,.8,.8,'#e8ffd0',{glow:1}]]),
  ...ojosQ([[14,22],[22,22]]),...DT([['l',10,15,26,15,.5,QB,.7],['l',18,4,18,12,.4,QVE2,.3]])];
/* brote A (16×18) */
const BROTE=f=>[
  ['e',8,14,7,3,QMEM2],['e',8,10,5.6+f*.4,6.4+f*.4,'#3a7a4a'],['e',7,8.6,3.4,3.6,'#5ac87a'],['l',8,4,8,16,.8,'#1a3a24'],['e',8,10,1+f*.4,3,QVE,{glow:1}],
  ...DT([['l',4,8,6,14,.5,'#8ae8a0',.9],['l',12,7,11,13,.5,'#1a3a24',.2]])];
/* colono A (30×35) */
const COLONO=f=>[
  ...colonoBase(f),['p',[7,13,12,9,18,10,19,18,15,23,8,22],Q3],['p',[8,13,12,10,16,11,16,17,12,20,9,19],Q1],['p',[9,2.6,17,1.6,19,6,16,8.4,10,8],Q4],
  ...ojosQ([[13.6,6.6],[16,6.4]],.8),...luzV(12,15,.8),...DT([['l',8,14,15,11,.5,QL,.9],['l',10,3,17,2.4,.5,QL,.8],['l',9,17,15,15,.5,Q5,.15]])];
/* tejedora A (38×28) */
const TEJEDORA=f=>[
  ...patasQ([[13,12,-10,-7],[12,15,-11,-2],[12,18,-11,3],[13,20,-9,7],[25,12,10,-7],[26,15,11,-2],[26,18,11,3],[25,20,9,7]],f),
  ['e',19,9,8,6.6,Q1],['e',19,8,5.6,4.2,Q2],['e',19,3.6,1.4,1.4,QVE,{glow:1}],['e',19,18,5,4.4,Q3],['p',[17,21,18,25,19,22,20,25,21,21],QL],
  ...ojosQ([[16.6,17],[21.4,17],[18,15.6],[20,15.6]],.7),...DT([['l',13,7,25,7,.5,QB,.7],...[0,1,2].map(i=>['l',15+i*4,10,17+i*4,13,.5,Q5,.15])])];
/* nido B (38×36) */
const NIDO=f=>[
  ['e',19,33,17,3,QMEM2],['p',[6,32,4,14,12,4,26,4,34,14,32,32],QAMB2],
  ...[[12,10],[19,8],[26,10],[9,17],[16,15],[23,15],[30,17],[12,24],[19,22],[26,24]].flatMap(([x,y],i)=>[['e',x,y,3.2,3,QAMB],['e',x,y,1.6,1.4,i%3===f?QVE:'#5a3a1a',i%3===f?{glow:1}:{}]]),
  ['p',[18,32,19,36,20,32],QAMB],...DT([['l',8,30,6,15,.5,'#f0c070',.9],['l',13,5,25,5,.5,'#f0c070',.8]])];
/* el ariete vuelto panza arriba tras la carga (el dibujo, del revés) */
const volteaY=(P,h)=>P.map(p=>{const q=[...p];if(q[0]==='p')q[1]=q[1].map((v,i)=>i%2?h-v:v);else if(q[0]==='r')q[2]=h-q[2]-q[4];else{q[2]=h-q[2];if(q[0]==='l')q[4]=h-q[4]}return q});
function registrarEnj(){regN('zangano');regN('ariete');regN('arieteV');regN('portaesporas');
 regN('brote');regN('colono');regN('tejedora');regN('nido');
 for(const f of REG_ENJ)f()}
/* cada parte de la campaña añade aquí lo que registra (se llama desde registrarBase, con el resto de sprites) */
const REG_ENJ=[];

Object.assign(ENEM,{
 zangano:{k:'zangano',vida:6,vel:70,dano:3,xp:1,ia:'zangano',r:9,vuela:1,d:'Vuelan en grupo. Cuando marcan el suelo, caen en picado: apártate del círculo.'},
 ariete:{k:'ariete',vida:26,vel:34,dano:6,xp:2,ia:'ariete',r:14,frente:1,d:'De frente, su coraza para las balas. Esquiva la carga y dispárale cuando quede panza arriba.'},
 portaesporas:{k:'portaesporas',vida:14,vel:28,dano:2,xp:2,ia:'portaesporas',r:13,cd:4,dist:150,d:'Deja brotes en el suelo. Rómpelos antes de que se abran en larvas.'},
 brote:{k:'brote',vida:8,vel:0,dano:0,xp:1,ia:'brote',r:8,fija:1,d:'A los seis segundos se abre en tres larvas.'},
 colono:{k:'colono',vida:18,vel:20,dano:4,xp:2,ia:'melee',r:11,crias:2,d:'Un colono infestado: lento, pero al caer suelta dos larvas.'},
 tejedora:{k:'tejedora',vida:14,vel:32,dano:2,xp:2,ia:'tejedora',r:13,cd:3.6,dist:150,d:'Lanza redes que frenan y no dejan embestir. Sal de la red.'},
 nido:{k:'nido',vida:60,vel:0,dano:0,xp:4,ia:'nido',r:18,fija:1,d:'Genera bichos sin parar hasta que lo rompes.'}});

Object.assign(IA_NUEVAS,{
 /* zángano: revolotea alrededor y, de vez en cuando, marca el suelo y cae en picado */
 zangano(e,dt,tg,dT,ang,vel){const p=C.pl;
  if(!e.grupo){e.grupo=1;if(!e.hijo)for(let i=0;i<2;i++){const o=spawnEn('zangano',e.x+(i?18:-18),e.y-10);o.grupo=1;o.hijo=1}}
  if(e.st===1){e.tt-=dt;if(e.tt<=0){e.st=2;e.tt=.5;e.da=Math.atan2(e.ty-e.y,e.tx-e.x);sfx('carga',e.x)}return[ang,0]}
  if(e.st===2){e.tt-=dt;if(!e.golpe&&Math.hypot(p.x-e.x,p.y-e.y)<16){e.golpe=1;herirJugador(e.dano*1.5,e.x,e.y)}if(e.tt<=0||Math.hypot(e.tx-e.x,e.ty-e.y)<6){e.st=3;e.tt=.8}return[e.da,330]}
  if(e.st===3){e.tt-=dt;if(e.tt<=0){e.st=0;e.cd=2.5+Math.random()*2}return[ang+Math.PI,vel*.8]}
  if(e.cd<=0&&dT<170){e.st=1;e.tt=.65;e.golpe=0;e.tx=p.x;e.ty=p.y;grito('zangano','¡Zánganos en picado! ¡Apártate cuando bajen!');return[ang,0]}
  const a=Math.atan2(e.y-p.y,e.x-p.x)+.9;return[Math.atan2(p.y+Math.sin(a)*90-e.y,p.x+Math.cos(a)*90-e.x),vel*.8]},
 /* ariete: se encara, avisa y carga; tras la carga queda panza arriba (daño doble) */
 ariete(e,dt,tg,dT,ang,vel){e.dir=e.vuelto>0?e.dir:Math.atan2(C.pl.y-e.y,C.pl.x-e.x);
  if(e.vuelto>0){e.vuelto-=dt;e.mulDano=2;e.sk='arieteV';if(e.vuelto<=0){e.sk=null;e.mulDano=1}return[ang,0]}
  const r=embestida(e,dt,ang,vel,{dur:.55,vel:260,r:22,k:1.3,rec:.05});if(r){if(e.em===3){e.em=0;e.vuelto=1.5}return r}
  if(dT<170&&e.cd<=0){empiezaEmbestida(e,ang,.6);e.cd=2.6;grito('ariete','¡Un ariete! De frente no le entra nada: ¡esquiva la carga y dale cuando quede panza arriba!');return[ang,0]}
  return[ang,vel*.7]},
 /* portaesporas: guarda la distancia y deja brotes */
 portaesporas(e,dt,tg,dT,ang,vel){const E=e.E;if(dT<E.dist-30)ang+=Math.PI;else if(dT<E.dist+30)vel*=.25;
  if(e.cd<=0&&C.en.filter(o=>o.k==='brote').length<6){e.cd=E.cd*(.8+Math.random()*.4);spawnEn('brote',e.x+(Math.random()-.5)*20,e.y+10);sfx('minaPon',e.x);grito('brote','¡Está sembrando brotes! ¡Rómpelos antes de que se abran!')}return[ang,vel]},
 /* brote: a los seis segundos se abre en tres larvas */
 brote(e,dt){if(e.t>=6&&e.hp>0){e.hp=0;e.sucked=1;boom(e.x,e.y,10);sfx('enAcido',e.x);for(let i=0;i<3;i++)spawnEn('larva',e.x+(i-1)*12,e.y+(i%2)*6)}return[0,0]},
 /* tejedora: a distancia, lanza bolas de seda que se abren en redes en el suelo */
 tejedora(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;if(dT<E.dist-30)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
  if(e.cd<=0&&dT<E.dist+120){e.cd=E.cd*(.85+Math.random()*.3);(C.hilos||(C.hilos=[])).push({x0:e.x,y0:e.y-6,tx:p.x+(Math.random()-.5)*16,ty:p.y+(Math.random()-.5)*10,t:0,dur:.7});sfx('lanzar',e.x)}return[ang,vel]},
 /* nido: genera bichos o larvas cada cuatro segundos mientras viva */
 nido(e,dt){e.gen=(e.gen??1.5)-dt;if(e.gen<=0&&C.inter<=0){e.gen=4;if(C.en.length<30){const k=Math.random()<.5?'bug':'larva';spawnEn(k,e.x+(Math.random()-.5)*30,e.y+20);e.genera=(e.genera||0)+1}}
  if(Math.hypot(C.pl.x-e.x,C.pl.y-e.y)<260)grito('nido','¡Un nido! ¡No para de soltar bichos: rómpelo!');return[0,0]}});
/* el colono avisa al acercarse */
const AVISOS_ENJ={colono:['colono',220,'¡Colonos infestados! Al caer sueltan larvas: ¡no te quedes encima!']};

/* cada fotograma: bolas de seda en vuelo, redes en el suelo y avisos */
GANCHOS.push({
 actualiza(dt){const p=C.pl;if(!p)return;
  if(C.hilos){for(const h of C.hilos){h.t+=dt;if(h.t>=h.dur){h.fin=1;(C.redes||(C.redes=[])).push({x:h.tx,y:h.ty,r:30,t:5})}}C.hilos=C.hilos.filter(h=>!h.fin)}
  p.red=0;if(C.redes){for(const r of C.redes){r.t-=dt;if(Math.hypot((p.x-r.x)/r.r,(p.y-r.y)/(r.r*.7))<1){p.red=1;p.lento=Math.max(p.lento,.15);if(p.dash&&!p.dash.libre){p.dash=null}grito('red','¡Una red! ¡Nos frena y no se puede embestir! ¡Sal de ella!')}}C.redes=C.redes.filter(r=>r.t>0)}
  for(const e of C.en){const A=AVISOS_ENJ[e.k];if(A&&e.hp>0&&Math.hypot(e.x-p.x,e.y-p.y)<A[1])grito(A[0],A[2])}},
 dibujaSuelo(g){const T=C.t;
  for(const r of C.redes||[]){const a=Math.min(1,r.t/.6);g.save();g.globalAlpha=.55*a;g.strokeStyle='#e8e0f0';g.lineWidth=.6;
   for(let i=0;i<8;i++){const an=i*Math.PI/4;g.beginPath();g.moveTo(r.x,r.y);g.lineTo(r.x+Math.cos(an)*r.r,r.y+Math.sin(an)*r.r*.7);g.stroke()}
   for(const k of[.35,.7,1]){g.beginPath();for(let i=0;i<=8;i++){const an=i*Math.PI/4;g[i?'lineTo':'moveTo'](r.x+Math.cos(an)*r.r*k,r.y+Math.sin(an)*r.r*.7*k)}g.stroke()}g.restore()}
  for(const e of C.en)if(e.k==='zangano'&&e.st===1){g.strokeStyle=(T*10|0)%2?'#ff4d6d':'#ffcf5a';g.lineWidth=1;g.beginPath();g.ellipse(e.tx,e.ty,16,11,0,0,6.283);g.stroke()}
  for(const e of C.en)if(e.k==='brote'&&e.hp>0){const k=Math.min(1,e.t/6);if(k>.6){g.globalAlpha=.3+.4*((T*(4+k*8)|0)%2);g.strokeStyle='#7dff9a';g.beginPath();g.ellipse(e.x,e.y+4,12,7,0,0,6.283);g.stroke();g.globalAlpha=1}}},
 dibujaAire(g){for(const h of C.hilos||[]){const k=h.t/h.dur,x=h.x0+(h.tx-h.x0)*k,y=h.y0+(h.ty-h.y0)*k-Math.sin(Math.PI*k)*30;g.fillStyle=OUT;g.fillRect(x-3,y-3,6,6);g.fillStyle='#e8e0f0';g.fillRect(x-2.5,y-2.5,5,5)}
  for(const e of C.en)if(e.k==='ariete'&&e.em===1){g.globalAlpha=.3+.3*((C.t*10|0)%2);g.strokeStyle='#ff4d6d';g.lineWidth=2;g.beginPath();g.moveTo(e.x,e.y);g.lineTo(e.x+Math.cos(e.da)*140,e.y+Math.sin(e.da)*140);g.stroke();g.globalAlpha=1}}});

/* los combates de siempre, con el Enjambre en lugar de piratas y bichos de siempre */
Object.assign(CAMP_DATOS.enjambre.combates,{
 mercante:()=>({en:{colono:2.4,zangano:1.6,ariete:.8,tejedora:.8,bug:.4},titulo:'Abordaje a la nave colonial'}),
 base:()=>({en:{colono:2,ariete:1.2,portaesporas:1,tejedora:1,zangano:1.2,bug:.4},titulo:'Asalto a la colonia tomada',prisioneros:0}),
 planeta:()=>({en:enTierraEnj(1),titulo:'Desembarco en la colonia'}),
 defensa:()=>({en:{zangano:2,colono:1.5},titulo:'El Enjambre te aborda'})});

/* =====================================================================================
   Escenarios: la colonia (tierra), la nave colonial infestada (abordajes), el espacio y la música
   ===================================================================================== */
/* membrana del Enjambre en el suelo: manchas moradas con venas */
function membranaE(x,X,Y,r,rnd){x.fillStyle='#2a1830';x.beginPath();x.ellipse(X,Y,r,r*.6,rnd()*3,0,6.283);x.fill();x.fillStyle='#3e2448';x.beginPath();x.ellipse(X-r*.15,Y-r*.1,r*.7,r*.4,0,0,6.283);x.fill();
 x.strokeStyle='#6a3a6a';x.lineWidth=.6;for(let k=0;k<5;k++){x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+(rnd()-.5)*r,Y+(rnd()-.5)*r*.5,X+Math.cos(k*1.3)*r*1.1,Y+Math.sin(k*1.3)*r*.66);x.stroke()}}
function capulloE(x,X,Y,rnd,pools){x.fillStyle='#07080a';x.beginPath();x.ellipse(X,Y,6.6,9.6,0,0,6.283);x.fill();x.fillStyle='#d8cce0';x.beginPath();x.ellipse(X,Y,6,9,0,0,6.283);x.fill();
 x.strokeStyle='#9a8aa8';x.lineWidth=.6;for(let k=-6;k<=6;k+=3){x.beginPath();x.moveTo(X-6,Y+k);x.quadraticCurveTo(X,Y+k+2,X+6,Y+k-1);x.stroke()}x.fillStyle='#7dff9a';x.fillRect(X-.6,Y-2,1.2,3);pools.push([X,Y,14,'#7dff9a',.25])}
/* la colonia: surcos de cultivo bajo la membrana, cúpulas rotas, un tractor volcado y luz ámbar enferma */
PLA_EXTRA.colonia={rp:['#3a2c1a','#44341e','#4e3c22','#584428','#624c2e'],dib(x,rnd,pools,jefe){
 for(let k=0;k<9;k++){const Y=30+k*36+rnd()*8;x.strokeStyle='#2e2214';x.lineWidth=2;x.beginPath();x.moveTo(20,Y);for(let X=20;X<=W-20;X+=20)x.lineTo(X,Y+Math.sin(X*.03+k)*3);x.stroke();
  x.strokeStyle='#6a5430';x.lineWidth=.6;x.beginPath();x.moveTo(20,Y-1.6);for(let X=20;X<=W-20;X+=20)x.lineTo(X,Y-1.6+Math.sin(X*.03+k)*3);x.stroke();
  for(let X=30+rnd()*20;X<W-30;X+=18+rnd()*14){x.fillStyle=rnd()<.5?'#4a5a2a':'#3a3a22';x.fillRect(X,Y-4,1.4,4);x.fillRect(X-2,Y-3,4,1)}}
 for(const[X,Y]of sitiosE(rnd,5))membranaE(x,X,Y,14+rnd()*20,rnd);
 for(const[X,Y]of sitiosE(rnd,2)){const R=26+rnd()*10;x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,R+1,Math.PI,0);x.fill();x.fillStyle='#4a5a64';x.beginPath();x.arc(X,Y,R,Math.PI,0);x.fill();
  x.fillStyle='#6a8a98';x.beginPath();x.arc(X,Y,R-4,Math.PI,0);x.fill();x.fillStyle='#1a1418';x.beginPath();x.moveTo(X-R*.2,Y-R+2);x.lineTo(X+R*.3,Y-R*.4);x.lineTo(X-R*.05,Y-R*.3);x.lineTo(X+R*.15,Y);x.lineTo(X-R*.4,Y);x.fill();
  x.strokeStyle='#a8c8d4';x.lineWidth=.6;x.beginPath();x.arc(X,Y,R-6,Math.PI*1.1,Math.PI*1.4);x.stroke();x.fillStyle='#3a2a1a';x.fillRect(X-R,Y,R*2,4);pools.push([X,Y-6,40,'#ffb35a',.35])}
 {const[X,Y]=sitiosE(rnd,1)[0]||[120,120];x.fillStyle='#07080a';x.fillRect(X-1,Y-1,30,16);x.fillStyle='#8a6a2a';x.fillRect(X,Y,28,14);x.fillStyle='#6a4a1a';x.fillRect(X,Y+9,28,5);
  for(const k of[4,22]){x.fillStyle='#07080a';x.beginPath();x.arc(X+k,Y-1,5,0,6.283);x.fill();x.fillStyle='#2a2420';x.beginPath();x.arc(X+k,Y-1,4.2,0,6.283);x.fill()}x.fillStyle='#9ab4c0';x.fillRect(X+4,Y+3,8,4)}
 for(let i=0;i<4;i++)pools.push([40+rnd()*(W-80),40+rnd()*(H-80),70,'#d8a040',.22])}};
/* la nave colonial infestada: gris de colonos, capullos junto a las paredes, membrana en las puertas y luces de emergencia */
PAL.colonial={s:['#34383a','#303436','#2c3032'],junta:'#1a1c1e',brillo:'#4a5052',rem:'#5a6062',pared:'#202426',pared2:'#2a2e30',tubo:'#44504a',luz:'#ff6a4a',alerta:'#c9a227',acento:'#7dff9a',caja:['#5a6450','#6b5e4b','#4e5a52'],mancha:'#1a1418'};
CUB_EXTRA.colonial=(x,p,rnd,sala,pools)=>{for(const[X,Y]of sitiosE(rnd,4))membranaE(x,X,Y,12+rnd()*16,rnd);
 for(let i=0;i<7;i++){const lado=i%4,X=lado===0?30+rnd()*(W-60):lado===1?30+rnd()*(W-60):lado===2?30:W-30,Y=lado===0?32:lado===1?H-34:40+rnd()*(H-80);capulloE(x,X,Y,rnd,pools)}
 for(const[X,Y]of[[60,60],[W-60,60],[60,H-60],[W-60,H-60]])pools.push([X,Y,60,'#ff4a3a',.3])};
/* membrana pegada a los marcos de las puertas: deja ver el hueco por donde entran */
CUB_EXTRA['colonial+']=(x)=>{for(const[X,Y]of LOCKS){const hz=X===W/2,w=hz?58:22,h=hz?22:58;x.save();x.globalAlpha=.8;x.fillStyle='#4a2a52';
 for(const s of[-1,1]){x.beginPath();hz?x.ellipse(X+s*(w/2),Y,9,h/2+4,0,0,6.283):x.ellipse(X,Y+s*(h/2),w/2+4,9,0,0,6.283);x.fill()}
 x.strokeStyle='#8a5a8a';x.lineWidth=.6;for(let k=0;k<4;k++){x.beginPath();hz?(x.moveTo(X-w/2,Y-h/2+k*6),x.lineTo(X-w/2+8,Y-h/2+k*6+3)):(x.moveTo(X-w/2+k*6,Y-h/2),x.lineTo(X-w/2+k*6+3,Y-h/2+8));x.stroke()}x.restore()}};
CAMP_DATOS.enjambre.combates.mercante=()=>({en:{colono:2.4,zangano:1.6,ariete:.8,tejedora:.8,bug:.4},titulo:'Abordaje a la nave colonial',interior:'colonial'});
/* espacio del sector 1: colonias en órbita con humo y balizas rojas de la cuarentena */
ESP_EXTRA[8]={neb:[['#1c1610','#261e14','#30261a','#3a2e20'],['#141418','#1c1c22','#24242c','#2c2c36']],pc:['#5a4228','#6a4e30','#7a5a38'],dib(x,rnd,pools){
 for(let i=0;i<3;i++){const X=60+rnd()*(W-120),Y=50+rnd()*(H-100),R=14+rnd()*10;x.strokeStyle='#2a2a30';x.lineWidth=3;x.beginPath();x.ellipse(X,Y,R,R*.35,0,0,6.283);x.stroke();
  x.strokeStyle='#4a4a54';x.lineWidth=.8;x.stroke();x.fillStyle='#1e1e24';x.fillRect(X-3,Y-R*.6,6,R*1.2);for(const s of[-1,1]){x.fillStyle='#ff3a2a';x.fillRect(X+s*R-1,Y-1,2,2);pools.push([X+s*R,Y,14,'#ff3a2a',.45])}
  for(let k=0;k<6;k++){x.fillStyle='#2a2622';x.globalAlpha=.5;x.beginPath();x.ellipse(X+k*6+rnd()*4,Y-6-k*5,4+k,3+k*.6,0,0,6.283);x.fill();x.globalAlpha=1}
  for(let k=0;k<4;k++){x.fillStyle=rnd()<.5?'#ffcf5a':'#ff9a3c';x.fillRect(X-R*.6+rnd()*R*1.2,Y-1+rnd()*2,.8,.8)}}}};
/* música del sector 1: fa# frigio, lenta y enferma */
SECT_MUS[7]={raiz:42,modo:'frigio',prog:[0,1,4,0],bpm:74,bpmC:114};
Object.assign(MELOS,{mapa8:'0:8 1:4 0:4|3:8 1:8|0:4 1:4 3:4 4:4|1:12 .:4|0:8 4:8|5:4 4:4 3:4 1:4|0:8 1:4 0:4|0:12 .:4',
 combate8:'0:2 0:2 1:4 0:2 3:2 4:4|1:2 1:2 3:4 4:2 5:2 4:4|0:2 1:2 3:2 4:2 5:4 4:4|3:4 1:4 0:8'});

/* =====================================================================================
   Sector 1: el Pastor (lugarteniente), la Reina Hiladora (jefa) y dos armas de la colmena
   ===================================================================================== */
/* pastor A (50×60) */
const PASTOR=f=>T(SC([
  ...colonoBase(f),['p',[5,11,12,6,19,7,21,19,16,26,6,24],Q3],['p',[6,12,12,8,17,9,18,18,14,23,8,22],Q1],['p',[8,1,16,-1,21,4,18,8,10,8],Q4],['p',[12,0,14,-4,16,0],QL],
  ...ojosQ([[14,5.6],[16.4,5.4],[15.4,3.6]],.7),['l',23,30,25,0,1.4,Q3],['p',[22,0,25,-3,28,1,25,3],Q1],['e',25,-.4,1,1,QVE,{glow:1}],
  ['l',6,22,0,30+f,.8,QMEM],['l',18,22,24,31-f,.8,QMEM],...DT([['l',7,13,15,9,.5,QL,.9],['l',24,5,24.6,28,.5,QL,.8]])],1.7),4,8);
/* hiladora A (76×58) */
const HILADORA=f=>[
  ...patasQ([[30,24,-24,-16],[28,30,-26,-4],[28,36,-26,8],[30,42,-22,16],[46,24,24,-16],[48,30,26,-4],[48,36,26,8],[46,42,22,16]],f,Q3,Q5).map(p=>p[0]==='l'?[...p.slice(0,5),p[5]*1.7,p[6]]:p),
  ['e',38,18,15,12,Q1],['e',38,16,10,7.6,Q2],['e',38,9,2.6,2.6,QVE,{glow:1}],['e',38,20,4,3,QVE2],['e',38,20,2,1.6,QVE,{glow:1}],
  ['e',38,38,11,10,Q3],['p',[30,44,34,54,37,46,39,46,42,54,46,44],QL],...ojosQ([[33,37],[43,37],[35.4,34],[40.6,34],[38,40]],1.1),
  ...[0,1,2,3,4].map(i=>['p',[29+i*4.4,30,30.6+i*4.4,24-(i%2)*3,32.4+i*4.4,30],AU]),
  ...DT([['l',26,14,50,14,.6,QB,.8],...[0,1,2].map(i=>['l',31+i*7,20,33+i*7,26,.6,Q5,.15]),['l',30,44,46,44,.5,QB,.6]])];
Object.assign(ICON,{
 larv:[28,20,[['p',[6,11,11,11,10,19,5,19],'#3e2c22'],['e',13,8,10,4.6,'#4a2a80'],['e',13,7,8,3,Q1],
  ...[8,13,18].map(x=>['e',x,8,1.4,1.4,QVE,{glow:1}]),['e',23,8,2,2,QVE2],...DT([['l',5,6,20,5,.5,QL,.9]])]],
 agui:[28,28,[['l',5,24,9,20,2.4,'#3e2c22'],['e',9,19,2,2,'#8c6c44'],['p',[9,19,14,8,22,3,26,3,18,10,12,21],Q3],['p',[22,3,26,3,24,6],QVE],
  ...[[16,12],[19,9]].map(([x,y])=>['e',x,y,.8,1,QVE,{glow:1}]),...DT([['l',12,17,20,5,.5,QL,.9]])]],
 mesp:[28,22,[['p',[4,14,9,14,8,21,3,21],'#3e2c22'],['e',13,11,9,7,Q3],['e',12,9,6,4,Q1],['e',22,11,4,5,Q5],['e',22,11,2.4,3,QVE,{glow:1}],...DT([['l',6,7,14,5,.5,QL,.9]])]]});
REG_ENJ.push(()=>{regN('pastor');regN('hiladora')});
Object.assign(JEFE_ICONO,{hiladora:()=>raster(48,38,SC(HILADORA2(0),.62)),pastor:()=>iconoN('pastor',30,40)});
Object.assign(RETR,{
 pastor:()=>raster(32,30,SOB(T(SC(PER_PASTOR(0),1.2),-17.5,-4))),
 hiladora:()=>raster(32,30,T(SC(HILADORA2(0),.62),-8,-3)),
 colona:()=>raster(32,30,SOB(BUSTO({piel:'#c8906a',pelo:'#5a3a24',fem:1,ropa:'#8a8a78',ropa2:'#5a5a4a',cuello:'#e8b860'})))});
Object.assign(NOMBRE,{pastor:'El Pastor',hiladora:'La Reina Hiladora',colona:'Ione, alcaldesa de la colonia'});

Object.assign(ENEM,{
 pastor:{k:'pastor',vida:420,vel:18,dano:6,xp:20,ia:'jefe_pastor',r:22,jefe:1,lug:1,n:'EL PASTOR'},
 hiladora:{k:'hiladora',vida:720,vel:30,dano:7,xp:30,ia:'jefe_hiladora',r:30,jefe:1,n:'LA REINA HILADORA'}});
Object.assign(IA_NUEVAS,{
 /* el Pastor: lleva a su rebaño de colonos, que lo protegen (mientras vivan, apenas le entra daño); herido, te los lanza */
 jefe_pastor(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;
  if(!e.reb){e.reb=[];for(let i=0;i<3;i++){const c=spawnEn('colono',e.x+Math.cos(i*1.57)*30,e.y+Math.sin(i*1.57)*20);c.reb=e;e.reb.push(c)}grito('pastor','¡El Pastor se esconde tras su rebaño! ¡Quítale los colonos de encima!')}
  e.reb=e.reb.filter(c=>c.hp>0);e.mulDano=e.reb.length?.5:1;
  for(const[i,c]of e.reb.entries())if(!c.lanzado){const a=e.t*.8+i*6.283/Math.max(1,e.reb.length);c.x+=(e.x+Math.cos(a)*34-c.x)*Math.min(1,dt*3);c.y+=(e.y+Math.sin(a)*24-c.y)*Math.min(1,dt*3)}
  if(fu){e.lz=(e.lz??1)-dt;if(e.lz<=0){e.lz=3;const c=e.reb.find(q=>!q.lanzado)||spawnEn('colono',e.x,e.y);c.lanzado=.7;c.la=Math.atan2(p.y-c.y,p.x-c.x);grito('lanzaColonos','¡Te lanza a los colonos! ¡Apártate!')}
   if(e.t%9<dt)for(let i=0;i<2;i++){const c=spawnEn('colono',e.x+(i?40:-40),e.y+10);c.reb=e;e.reb.push(c)}}
  if(e.cd<=0){const a0=Math.atan2(p.y-e.y,p.x-e.x);for(let i=-1;i<=1;i++)disparoEn(e.x+e.face*16,e.y-20,p.x,p.y,e.dano*.6,'#7dff9a',120,i*.25);e.cd=fu?3:3.6}
  return[ang,dT<90?0:vel]},
 /* la Reina Hiladora, en tres fases: redes en abanico; una telaraña que cierra media sala; crías que bajan del techo */
 jefe_hiladora(e,dt,tg,dT,ang,vel){const p=C.pl,fa=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;
  if(fa!==e.fase){if(e.fase)banner(fa===2?'LA HILADORA TEJE MEDIA SALA':'LAS CRÍAS BAJAN DEL TECHO',1.8);e.fase=fa;(e.fases||(e.fases=[])).push(fa);if(fa===2)telarana(p.x<CW/2?-1:1)}
  if(e.cd<=0){const n=fa===1?5:3,a0=Math.atan2(p.y-e.y,p.x-e.x);for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*.32,d=Math.min(220,dT);(C.hilos||(C.hilos=[])).push({x0:e.x,y0:e.y-10,tx:e.x+Math.cos(a)*d,ty:e.y+Math.sin(a)*d,t:0,dur:.8})}
   sfx('lanzar',e.x);grito('redesReina','¡Redes en abanico! ¡Pasa por los huecos!');e.cd=fa===1?3:3.6}
  if(fa>=2){e.tl=(e.tl??8)-dt;if(e.tl<=0){e.tl=9;telarana(C.tela&&C.tela.lado===1?-1:1)}}
  if(fa===3){e.cr=(e.cr??1)-dt;if(e.cr<=0){e.cr=4.5;for(let i=0;i<3;i++){const x=40+Math.random()*(CW-80),c=spawnEn(i?'larva':'tejedora',x,30);c.hilo=1;(C.crias||(C.crias=[])).push({e:c,x,t:1.2})}grito('crias','¡Bajan crías del techo! ¡Que no te rodeen!')}}
  if(dT<80)ang+=Math.PI;return[ang+Math.sin(e.t)*.5,vel*(fa===3?1.2:.8)]}});
/* la telaraña: cubre media sala durante unos segundos; dentro, todo frena y no se puede embestir */
function telarana(lado){C.tela={lado,t:6};sfx('lanzar');grito('telarana','¡Ha tejido media sala! ¡Quédate en la otra mitad!')}
GANCHOS.push({
 actualiza(dt){const p=C.pl;if(!p)return;
  if(C.tela){C.tela.t-=dt;if((C.tela.lado<0?p.x<CW/2:p.x>CW/2)){p.red=1;p.lento=Math.max(p.lento,.15);if(p.dash)p.dash=null}if(C.tela.t<=0)C.tela=null}
  for(const c of C.crias||[])c.t-=dt;if(C.crias)C.crias=C.crias.filter(c=>c.t>0&&c.e.hp>0);
  /* colonos lanzados por el Pastor */
  for(const c of C.en)if(c.lanzado>0){c.lanzado-=dt;c.x+=Math.cos(c.la)*260*dt;c.y+=Math.sin(c.la)*260*dt;if(Math.hypot(p.x-c.x,p.y-c.y)<16&&!c.golpeLz){c.golpeLz=1;herirJugador(c.dano*1.5,c.x,c.y)}}},
 dibujaSuelo(g){const T2=C.tela;if(T2){const x0=T2.lado<0?0:CW/2,a=Math.min(1,T2.t/.6);g.save();g.globalAlpha=.22*a;g.fillStyle='#e8e0f0';g.fillRect(x0,0,CW/2,CH);g.globalAlpha=.5*a;g.strokeStyle='#e8e0f0';g.lineWidth=.6;
  const cx=T2.lado<0?CW/4:CW*.75;for(let i=0;i<12;i++){const an=i*Math.PI/6;g.beginPath();g.moveTo(cx,CH/2);g.lineTo(cx+Math.cos(an)*CW,CH/2+Math.sin(an)*CW);g.stroke()}
  for(let r=30;r<CW/2;r+=34){g.beginPath();for(let i=0;i<=12;i++){const an=i*Math.PI/6;g[i?'lineTo':'moveTo'](cx+Math.cos(an)*r,CH/2+Math.sin(an)*r*.8)}g.stroke()}g.restore()}},
 dibujaAire(g){for(const c of C.crias||[]){g.strokeStyle='#e8e0f0';g.globalAlpha=.6;g.lineWidth=.6;g.beginPath();g.moveTo(c.e.x,0);g.lineTo(c.e.x,c.e.y-8);g.stroke();g.globalAlpha=1}}});

/* ---------- armas de la colmena ---------- */
ETIQ.colmena={n:'Colmena',col:'#7dff9a'};
Object.assign(ARMAS,{
 lanzalarvas:{n:'Lanzalarvas',d:'Dispara larvas domesticadas que persiguen al enemigo más cercano y lo muerden unos segundos.',dano:2.4,cd:1.1,alc:210,col:'#7dff9a',tipo:'larva',precio:75,icono:'larv',et:['colmena'],camp:'enjambre'},
 aguijon:{n:'Aguijón de reina',d:'Una estocada larga que envenena y salta a un segundo enemigo cercano.',dano:7,cd:.7,alc:74,col:'#c0a0ff',tipo:'estoque',ven:1.6,precio:80,icono:'agui',et:['colmena','filo'],camp:'enjambre'}});
/* ramas y evoluciones (js/cartas.js): cada una deja una marca en el arma (A) y el arma la lee al disparar */
Object.assign(RAMAS_ARMA,{
 lanzalarvas:[{id:'camada',n:'Camada',d:'Suelta dos larvas a la vez, un 10% más flojas.',mod:A=>{A.larvas=2;A.dano*=.9}},
  {id:'voraz',n:'Larvas voraces',d:'Muerden un 50% más rápido y se agarran un segundo más.',mod:A=>{A.voraz=1}}],
 aguijon:[{id:'picaduras',n:'Racha de picaduras',d:'La estocada salta a cuatro enemigos en vez de a uno.',mod:A=>{A.saltos=4}},
  {id:'reina',n:'Veneno de reina',d:'Un 25% más de daño, y su veneno se acumula hasta el triple.',mod:A=>{A.dano*=1.25;A.ven*=1.8;A.topeVen=21}}],
 morteroesp:[{id:'densa',n:'Nube densa',d:'La nube es un 40% más grande, dura dos segundos más y envenena el doble.',mod:A=>{A.nube=1.4;A.nubeT=2;A.densa=2}},
  {id:'gemelas',n:'Esporas gemelas',d:'Lanza dos bolas, cada una a un enemigo distinto.',mod:A=>{A.bolas=2}}]});
Object.assign(EVOS,{
 lanzalarvas:{obj:'loro',n:'La jauría',d:'Cuando una larva mata a su presa, cría otra y las dos saltan al siguiente.',mod:A=>{A.dano*=1.3;A.jauria=1}},
 aguijon:{obj:'brujula',n:'Aguijón maldito',d:'Quien muere envenenado por él contagia su veneno a los de alrededor.',mod:A=>{A.dano*=1.3;A.ven*=1.2;A.maldito=1}},
 morteroesp:{obj:'estim',n:'Floración',d:'Quien muere dentro de la nube estalla y hace brotar otra.',mod:A=>{A.dano*=2.2;A.flor=1}}});
/* las larvas aliadas: persiguen al más cercano, se le pegan y muerden durante tres segundos */
const LARVAS_MAX=18;
function larvaAliada(x,y,dmg,o={}){const L=C.larvasAl||(C.larvasAl=[]);if(L.length<LARVAS_MAX)L.push({x,y,dmg,t:4,pegada:null,mt:0,mord:0,...o})}
ARMA_TIPOS.larva=(A,w,p,cs,cad,dmg,alc)=>{const tg=near(p.x,p.y,C.en,alc+10);if(!tg||w.cd>0)return;w.cd=A.cd/cad;p.face=tg.x>p.x?1:-1;const n=A.larvas||1;for(let i=0;i<n;i++)larvaAliada(p.x+p.face*8,p.y-2+(i-(n-1)/2)*12,dmg,{voraz:A.voraz,jauria:A.jauria,i});sfx('lanzar',p.x)};
/* el estoque: golpea en línea y salta a un segundo enemigo a menos de 60 */
ARMA_TIPOS.estoque=(A,w,p,cs,cad,dmg,alc)=>{const tg=near(p.x,p.y,C.en,alc+10);if(!tg||w.cd>0)return;w.cd=A.cd/cad;p.face=tg.x>p.x?1:-1;
 let d=dmg,cr=Math.random()<cs.crit;if(cr)d*=2;const v=A.ven*cs.dano*(1+.4*((w.a.t||1)-1)),pica=(e,q,u)=>{/* se marca antes del golpe: si muere de la estocada, también contagia */if(A.maldito)e.maldito=1;envenenar(e,u,A.topeVen);golpe(e,q,A.col,e===tg&&cr)},pts=[[p.x+p.face*6,p.y-4],[tg.x,tg.y]],hit=[tg];pica(tg,d,v);
 for(let i=0,de=tg;i<(A.saltos||1);i++){const o=near(de.x,de.y,C.en,A.saltos?84:60,q=>!hit.includes(q)&&q.hp>0);if(!o)break;hit.push(o);pica(o,d*.7,v*.7);pts.push([o.x,o.y]);C.saltoAgui=(C.saltoAgui||0)+1;de=o}
 (C.estocadas||(C.estocadas=[])).push({pts,t:.16,col:A.maldito?'#b8ff5a':A.col});sfx('filo',p.x)};
GANCHOS.push({
 actualiza(dt){for(const l of C.larvasAl||[]){l.t-=dt;
   if(l.pegada){const e=l.pegada;if(e.hp<=0){l.pegada=null;/* La jauría: la presa cae, la larva se repone y cría otra */if(l.jauria){l.t=4;larvaAliada(e.x+6,e.y-4,l.dmg,{voraz:l.voraz,jauria:1,i:(l.i||0)+1});C.fx.push({x:e.x,y:e.y,vx:0,vy:0,life:.14,col:'#7dff9a',ring:1})}continue}
    l.x=e.x+l.ox;l.y=e.y+l.oy;l.mt-=dt;if(l.mt<=0){l.mt=l.voraz?.333:.5;golpe(e,l.dmg,l.voraz?'#ffcf5a':'#7dff9a');l.mord++;C.mordiscos=(C.mordiscos||0)+1}continue}
   /* las de una misma camada se reparten: la segunda va a por el segundo más cercano */
   let o=near(l.x,l.y,C.en,400);if(o&&l.i%2){const q=near(l.x,l.y,C.en,170,e=>e!==o&&e.hp>0);if(q)o=q}if(!o){l.y-=10*dt;continue}const d=Math.hypot(o.x-l.x,o.y-l.y)||1;l.x+=(o.x-l.x)/d*170*dt;l.y+=(o.y-l.y)/d*170*dt;
   if(d<o.E.r){l.pegada=o;l.ox=l.x-o.x;l.oy=l.y-o.y;l.t=Math.min(l.t,l.voraz?4:3)}}
  if(C.larvasAl)C.larvasAl=C.larvasAl.filter(l=>l.t>0);
  for(const s of C.estocadas||[])s.t-=dt;if(C.estocadas)C.estocadas=C.estocadas.filter(s=>s.t>0)},
 dibujaAire(g){g.save();g.globalCompositeOperation='source-over';/* lo sólido, sin la capa de luz, que lo dejaba blanco */for(const l of C.larvasAl||[]){const X=l.x|0,Y=l.y|0,b=(C.t*10|0)%2,v=l.voraz;g.fillStyle=OUT;g.fillRect(X-3-(v?1:0),Y-2-(v?1:0),7+(v?2:0),5+(v?1:0));g.fillStyle=l.jauria?'#8a3a5a':v?'#8a7a2a':'#3a8a5a';g.fillRect(X-2-(v?1:0),Y-1-(v?1:0),5+(v?2:0),3+(v?1:0));g.fillStyle=l.jauria?'#ff9ac0':v?'#ffcf5a':'#7dff9a';g.fillRect(X+(b?1:0),Y-1,2,2);if(v){g.fillStyle='#fff6d0';g.fillRect(X+(b?3:2),Y+1,1,1);g.fillRect(X+(b?-1:-2),Y+1,1,1)}}g.restore();
  for(const s of C.estocadas||[]){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=s.t/.16;for(const[w,c]of[[3,s.col],[1,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();s.pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}g.restore()}}});
/* en la campaña, las tiendas ofrecen siempre un arma de la colmena */
CAMP_DATOS.enjambre.stock=s=>{const ks=Object.keys(ARMAS).filter(k=>(ARMAS[k].et||[]).includes('colmena')&&!s.some(it=>it.id===k));if(ks.length)s.push({k:'arma',id:pick(ks),t:1})};

/* ---------- el sector 1, con su lugarteniente y su jefa ---------- */
Object.assign(CAMP_DATOS.enjambre.sectores[0],{jefe:'hiladora',
 elite:()=>({modo:'C',fondo:'colonia',oleadas:1,dur:999,en:{zangano:1,larva:1},jefe:'pastor',botin:'cr',titulo:'El Pastor',geiser:0}),
 combJefe:()=>({modo:'C',fondo:'colonia',oleadas:1,dur:999,en:{zangano:1,tejedora:.6},jefe:'hiladora',botin:'mineral',titulo:'La Reina Hiladora',geiser:0})});
Object.assign(ESCENAS,{
 enj_lug1:[{q:'colona',t:'¡Capitán! El Pastor viene hacia la cúpula. Era nuestro guarda… ahora lleva a los demás como a un rebaño.'},
  {q:'pastor',t:'Todos… al redil. La madre canta. Todos… a casa.'},{q:'cap',t:'Esta gente no va a ninguna parte contigo.'}],
 enj_jefe1:[{q:'voz',t:'En el centro de la colonia, una telaraña cubre la torre de comunicaciones. Algo enorme se mueve dentro.'},
  {q:'hiladora',t:'Zzz… la luz de la carta. Nuestra hermana murió por ella. Nosotras cantaremos más alto.'},{q:'cap',t:'Pues que sea vuestra última canción.'}],
 enj_vence1:[{q:'voz',t:'La Reina Hiladora cae sobre su propia telaraña. Las colonias respiran, por ahora.'},
  {q:'colona',t:'Gracias, capitán. Los que quedamos no lo olvidaremos. Pero el zumbido no ha parado: viene del cinturón.'},
  {q:'voz',t:'La carta zumba hacia el cinturón de asteroides huecos: las Galerías. Allí no llega la luz.'}],
 enj_final:[{q:'voz',t:'Fin provisional: el canto del Enjambre sigue en el sector 3, que todavía está en construcción.'}]});

/* =====================================================================================
   Sector 2: las Galerías. Oscuridad en los combates de tierra y rutas ocultas en el mapa
   ===================================================================================== */
/* ¿este combate es a oscuras? En tierra, en un sector con oscuridad (o si el combate lo pide) */
const oscuroEnj=()=>!!C&&!C.ship&&!!(C.cfg.oscuridad||(P&&P.campana==='enjambre'&&secDe(C.cfg.sector)&&secDe(C.cfg.sector).oscuridad));
const RADIO_LUZ=90;
/* la oscuridad tapa todo salvo un círculo de luz alrededor del capitán; los ojos de los bichos, lo que brilla de los jefes
   y los avisos de peligro se dibujan encima. El HUD va aparte (HTML) y no se tapa. */
function dibujaOscuridad(g){if(!oscuroEnj())return;const p=C.pl;if(!p)return;const R2=RADIO_LUZ+Math.sin(C.t*3)*2;
 const modo=g.globalCompositeOperation;g.globalCompositeOperation='source-over';
 g.save();g.fillStyle='rgba(4,3,10,.95)';g.beginPath();g.rect(-20,-20,CW+40,CH+40);g.moveTo(p.x+R2,p.y-6);g.arc(p.x,p.y-6,R2,0,Math.PI*2,true);g.closePath();g.fill('evenodd');
 const gr=g.createRadialGradient(p.x,p.y-6,R2*.55,p.x,p.y-6,R2);gr.addColorStop(0,'rgba(4,3,10,0)');gr.addColorStop(1,'rgba(4,3,10,.95)');g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y-6,R2+.5,0,6.283);g.fill();g.restore();
 if(!C.avOsc&&C.t>.8){C.avOsc=1;grito('oscuridad','¡Está todo a oscuras! ¡Fíjate en los ojos que brillan!')}
 /* lo que se ve en la oscuridad */
 for(const e of C.en){if(e.hp<=0||e.bajo)continue;const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<R2-6)continue;
  if(e.E.jefe){const s=spr[e.sk||e.k];if(s){g.save();g.globalAlpha=.5;const f=s[0];if(e.face<0&&!e.E.nave){g.translate(e.x,0);g.scale(-1,1);g.translate(-e.x,0)}g.drawImage(f,e.x-f.width/2|0,e.y-f.height/2|0);g.restore()}continue}
  const y=e.y-(e.E.vuela?8:6),b=(C.t*2+e.wob)%3<.12;if(b)continue;g.fillStyle='#ffe94a';g.fillRect(e.x-3,y,1.6,1.2);g.fillRect(e.x+1.4,y,1.6,1.2);g.globalAlpha=.25;g.fillRect(e.x-5,y-2,10,5);g.globalAlpha=1}
 for(const G of GANCHOS)if(G.dibujaLuz)G.dibujaLuz(g);g.globalCompositeOperation=modo}
CAMP_DATOS.enjambre.dibujaAire=dibujaOscuridad;
/* lo que hace daño se ve aunque esté a oscuras: redes, picados, brotes a punto de abrirse */
GANCHOS.push({dibujaLuz(g){const T=C.t;
 for(const r of C.redes||[]){g.globalAlpha=.4;g.strokeStyle='#e8e0f0';g.lineWidth=.6;g.beginPath();g.ellipse(r.x,r.y,r.r,r.r*.7,0,0,6.283);g.stroke();g.globalAlpha=1}
 for(const e of C.en)if(e.k==='zangano'&&e.st===1){g.strokeStyle=(T*10|0)%2?'#ff4d6d':'#ffcf5a';g.lineWidth=1;g.beginPath();g.ellipse(e.tx,e.ty,16,11,0,0,6.283);g.stroke()}
 for(const e of C.en)if(e.k==='brote'&&e.hp>0){g.fillStyle='#7dff9a';g.globalAlpha=.4+.4*Math.sin(T*6);g.fillRect(e.x-1,e.y-2,2,3);g.globalAlpha=1}
 for(const e of C.en)if(e.em===1){g.globalAlpha=.3+.3*((T*10|0)%2);g.strokeStyle='#ff4d6d';g.lineWidth=2;g.beginPath();g.moveTo(e.x,e.y);g.lineTo(e.x+Math.cos(e.da)*140,e.y+Math.sin(e.da)*140);g.stroke();g.globalAlpha=1}}});

/* rutas ocultas (túneles): una de cada tres rutas fuera del camino seguro al jefe no se ve hasta que estás en uno de sus extremos */
function ocultaRutas(M){const seguro=new Set();let cur=M.nodos[M.inicio];
 while(cur&&cur.id!==M.jefe){const sal=M.enl.filter(l=>l[0]===cur.id&&!l[2]);if(!sal.length)break;const l=pick(sal);seguro.add(l);cur=M.nodos[l[1]]}
 for(const l of M.enl)if(!seguro.has(l)&&Math.random()<.3)marcasRuta(l).oculta=1;M.ult=M.inicio}
const rutaVisibleEnj=l=>{const m=l[4];return!m||!m.oculta||!!m.vista||l[0]===P.nodo||l[1]===P.nodo};
/* al recorrer una ruta oculta, queda descubierta */
function descubreRuta(){const M=P.mapa,a=M.ult??M.inicio,l=M.enl.find(q=>q[0]===a&&q[1]===P.nodo);if(l&&l[4]&&l[4].oculta)l[4].vista=1;M.ult=P.nodo}
CAMP_DATOS.enjambre.escala=[1.1,1.5];
CAMP_DATOS.enjambre.sectores.push({n:'Las Galerías',d:'Asteroides huecos convertidos en nidos: túneles, raíces de colmena y ojos que brillan en la oscuridad.',planeta:'galeria',pc:['#5a4a6a','#3a2e4a','#7a6a8a'],jefe:'reina',esp:9,mus:9,oscuridad:1,
 aviso:'En las Galerías, los combates en tierra son a oscuras. Y hay túneles que no se ven en el mapa hasta que estás a su lado.',
 mapaListo:ocultaRutas,rutaVisible:rutaVisibleEnj,trasSalto2:()=>descubreRuta(),
 elite:()=>({modo:'C',fondo:'galeria',oleadas:1,dur:999,en:{zangano:1,larva:1},jefe:'escarcha',botin:'mineral',titulo:'Algo vuela en la oscuridad',geiser:0}),
 combJefe:()=>({modo:'C',fondo:'galeria',oleadas:1,dur:999,en:{bug:1},jefe:'reina',botin:'mineral',titulo:'El fondo de las Galerías',geiser:0})});
enganchesEnj(CAMP_DATOS.enjambre.sectores[1]);

/* =====================================================================================
   Sector 2: enemigos del espacio, la galería y el fondo de las Galerías
   ===================================================================================== */
/* langosta A (26×30) */
const LANGOSTA=f=>[
  ['p',[11,10,0,16,2,22,11,17],'#a890d8',{t:.85}],['p',[15,10,26,16,24,22,15,17],'#a890d8',{t:.85}],['l',10,20,4,28,1.4,Q3],['l',16,20,22,28,1.4,Q3],
  ['e',13,15,4,10,Q3],['p',[9,8,17,8,16,22,13,27,10,22],Q1],['e',13,24,3,3.4,Q4],...ojosQ([[11.4,25],[14.6,25]],.9),...luzV(13,12,1),
  ...DT([['l',10,10,10,20,.5,QB,.9],['l',1,17,11,12,.4,QB,.9],['l',25,17,15,12,.4,QB,.5]])];
/* sacoesp A (22×24) */
const SACOESP=f=>[
  ...[6,11,16].flatMap((x,i)=>ondaQ(x,15,8,1+f*.6,3,.7,i===1?Q3:Q4)),['e',11,10,8,8,'#4a7a5a',{t:.85}],['e',11,10,6,6,'#3a6a4a'],
  ...[[8,8],[13,7],[10,12],[14,11]].map(([x,y])=>['e',x,y,1.2,1.2,QVE,{glow:1}]),...DT([['l',6,6,9,3.6,.5,'#c8ffd8',.95]])];
/* colmenaflot A (44×40) */
const COLMENAFLOT=f=>[
  ['p',[4,20,10,6,24,2,38,8,42,22,34,36,18,38,6,32],'#3a3430'],['p',[8,20,12,8,24,5,36,10,38,22,24,24],'#4a423a'],
  ...[[14,14,4],[28,12,3.4],[30,26,4.4],[16,28,3]].flatMap(([x,y,r])=>[['e',x,y,r+1.4,r+1,Q3],['e',x,y,r,r*.8,Q5],['e',x,y,r*.5,r*.4+f*.3,QVE,{glow:1}]]),
  ...DT([['l',10,10,22,4,.5,'#6a6058',.95],['l',36,30,40,22,.5,'#2a2420',.2]])];
REG_ENJ.push(()=>{regN('langosta');regN('sacoesp');
 regN('colmenaflot')});
Object.assign(ENEM,{
 langosta:{k:'langosta',vida:10,vel:92,dano:3,xp:1,ia:'langosta',r:15,nave:1,cd:1.8,d:'Cazas del Enjambre: llegan en bandadas de cuatro y giran alrededor de tu nave.'},
 sacoesp:{k:'sacoesp',vida:12,vel:26,dano:6,xp:1,ia:'sacoesp',r:14,vuela:1,d:'Una mina viva: deriva hacia tu nave y revienta en una nube que frena. Revientalo de lejos.'},
 colmenaflot:{k:'colmenaflot',vida:90,vel:0,dano:0,xp:4,ia:'colmenaflot',r:26,fija:1,vuela:1,d:'El nido del espacio: suelta langostas hasta que lo rompes.'}});
Object.assign(IA_NUEVAS,{
 /* langosta: llega en bandada de cuatro, gira alrededor de tu nave y dispara aguijones verdes */
 langosta(e,dt,tg,dT,ang,vel){const p=C.pl;if(!e.band){e.band=1;e.giro=Math.random()<.5?1:-1;if(!e.hijo)for(let i=0;i<3;i++){const o=spawnEn('langosta',e.x+(i-1)*22,e.y-16);o.band=1;o.hijo=1;o.giro=e.giro}
   grito('langostas','¡Una bandada de langostas! ¡Que no te rodeen!')}
  const a=Math.atan2(e.y-p.y,e.x-p.x)+e.giro*.6,r=120+Math.sin(e.t+e.wob)*20,tx=p.x+Math.cos(a)*r,ty=p.y+Math.sin(a)*r;
  e.mira=Math.atan2(p.y-e.y,p.x-e.x);if(e.cd<=0&&dT<260){e.cd=e.E.cd*(.7+Math.random()*.6);disparoEn(e.x,e.y,p.x,p.y,e.dano,'#7dff9a',170)}
  return[Math.atan2(ty-e.y,tx-e.x),vel]},
 /* saco de esporas: deriva hacia la nave y revienta al tocarla en una nube que frena */
 sacoesp(e,dt,tg,dT,ang,vel){const p=C.pl;if(dT<260)grito('saco','¡Sacos de esporas! ¡Revienta los de lejos: su nube nos frena!');
  if(dT<radioJugador()+10&&!e.reventado){e.reventado=1;e.hp=0;e.sucked=1;herirJugador(e.dano,e.x,e.y);nubeEsporas(e.x,e.y)}return[ang+Math.sin(e.t*2+e.wob)*.4,vel]},
 /* colmena flotante: suelta langostas cada pocos segundos */
 colmenaflot(e,dt){e.gen=(e.gen??1)-dt;if(e.gen<=0&&C.inter<=0){e.gen=5;if(C.en.filter(o=>o.k==='langosta').length<10){const o=spawnEn('langosta',e.x,e.y+20);o.band=1;o.hijo=1;o.giro=Math.random()<.5?1:-1;e.genera=(e.genera||0)+1}}
  if(Math.hypot(C.pl.x-e.x,C.pl.y-e.y)<380)grito('colmenaFlot','¡Una colmena flotante! ¡Suelta langostas: rómpela!');return[0,0]}});
/* el saco también suelta su nube si lo revientas a tiros */
ENEM.sacoesp.alMorir=e=>{if(!e.reventado)nubeEsporas(e.x,e.y,.7)};
function nubeEsporas(x,y,k=1){(C.nubesE||(C.nubesE=[])).push({x,y,r:46*k,t:4});boom(x,y,10);sfx('enAcido',x)}
GANCHOS.push({
 actualiza(dt){const p=C.pl;if(!p||!C.nubesE)return;for(const n of C.nubesE){n.t-=dt;if(Math.hypot(p.x-n.x,p.y-n.y)<n.r){p.lento=Math.max(p.lento,.3);C.enNube=1;grito('nubeEsp','¡La nube de esporas nos frena! ¡Sal de ahí!')}}C.nubesE=C.nubesE.filter(n=>n.t>0)},
 dibujaSuelo(g){for(const n of C.nubesE||[]){const a=Math.min(1,n.t/.8);g.globalAlpha=.3*a;g.fillStyle='#5a7a3a';g.beginPath();g.arc(n.x,n.y,n.r,0,6.283);g.fill();
  g.globalAlpha=.5*a;g.fillStyle='#b8e080';for(let i=0;i<8;i++){const k=i*.8+C.t*.6;g.beginPath();g.arc(n.x+Math.cos(k)*n.r*.55,n.y+Math.sin(k*1.3)*n.r*.45,4,0,6.283);g.fill()}g.globalAlpha=1}}});
/* combates de naves del Enjambre */
Object.assign(CAMP_DATOS.enjambre.combates,{pecio:()=>({en:{langosta:1.4,sacoesp:.8,caza:1,minador:.3},titulo:'Restos entre el Enjambre'})});
CAMP_DATOS.enjambre.perseguidor.emboscada=()=>({en:{langosta:1.6,sacoesp:.8,caza:.6},titulo:'¡La marea del Enjambre!'});

/* la galería: roca de asteroide hueco, raíces de colmena, huevos pegados a las paredes y setas que brillan */
PLA_EXTRA.galeria={rp:['#1c1822','#221e2a','#282432','#2e2a3a','#363044'],dib(x,rnd,pools,jefe){
 for(let i=0;i<14;i++){const lado=i%2,X=lado?W-20-rnd()*60:20+rnd()*60,Y=rnd()*H,R=20+rnd()*34;x.fillStyle='#120e18';x.beginPath();x.ellipse(X,Y,R,R*.8,rnd()*3,0,6.283);x.fill();x.strokeStyle='#3a3448';x.lineWidth=.8;x.beginPath();x.ellipse(X,Y,R,R*.8,0,3.6,5.8);x.stroke()}
 for(let i=0;i<10;i++){let X=rnd()*W,Y=rnd()<.5?0:H;x.strokeStyle='#3a2448';x.lineWidth=2.4;x.beginPath();x.moveTo(X,Y);for(let k=0;k<6;k++){X+=(rnd()-.5)*50;Y+=(Y<H/2?1:-1)*(12+rnd()*16);x.lineTo(X,Y)}x.stroke();x.strokeStyle='#5a3a6a';x.lineWidth=.6;x.stroke()}
 for(const[X,Y]of sitiosE(rnd,6))for(let k=0;k<4;k++){const ex=X+(k%2)*9,ey=Y+((k/2)|0)*10;x.fillStyle='#07080a';x.beginPath();x.ellipse(ex,ey,4.6,6,0,0,6.283);x.fill();x.fillStyle='#6a5a7a';x.beginPath();x.ellipse(ex,ey,4,5.4,0,0,6.283);x.fill();x.fillStyle='#8a7aa0';x.beginPath();x.ellipse(ex-1,ey-1.6,1.4,2,0,0,6.283);x.fill()}
 for(const[X,Y]of sitiosE(rnd,7)){for(let k=0;k<3;k++){const a=X+k*5-5,h=4+rnd()*5;x.fillStyle='#2a3a2a';x.fillRect(a-.5,Y-h,1,h);x.fillStyle='#7dff9a';x.beginPath();x.ellipse(a,Y-h,2.4,1.4,0,0,6.283);x.fill()}pools.push([X,Y,26,'#7dff9a',.4])}}};
/* espacio del sector 2: el cinturón de asteroides huecos, con luz verde por las bocas */
ESP_EXTRA[9]={neb:[['#120e18','#18121e','#1e1626','#241a2e'],['#0e1210','#121814','#161e18','#1a241c']],pc:['#3a3044','#463a52','#524462'],dib(x,rnd,pools){
 for(let i=0;i<9;i++){const X=rnd()*W,Y=rnd()*H,R=8+rnd()*26;x.fillStyle='#16121a';x.beginPath();x.ellipse(X,Y,R,R*.8,rnd()*3,0,6.283);x.fill();x.fillStyle='#221c28';x.beginPath();x.ellipse(X-R*.2,Y-R*.2,R*.6,R*.45,0,0,6.283);x.fill();
  if(R>16){const h=2+(rnd()*3|0);for(let k=0;k<h;k++){const hx=X+(rnd()-.5)*R,hy=Y+(rnd()-.5)*R*.6;x.fillStyle='#07060a';x.beginPath();x.ellipse(hx,hy,R*.14,R*.1,0,0,6.283);x.fill();x.fillStyle='#7dff9a';x.fillRect(hx-.4,hy-.3,.8,.6);pools.push([hx,hy,10,'#7dff9a',.35])}}}}};
SECT_MUS[8]={raiz:38,modo:'eolico',prog:[0,6,5,6],bpm:68,bpmC:110};
Object.assign(MELOS,{mapa9:'0:12 .:4|2:8 0:8|3:12 .:4|2:4 0:4 6:8|0:12 .:4|5:8 3:8|2:12 .:4|0:16',
 combate9:'0:2 .:2 0:2 2:2 3:4 2:4|0:2 .:2 0:2 6:2 5:8|3:2 .:2 3:2 5:2 6:4 5:4|3:4 2:4 0:8'});

/* =====================================================================================
   Sector 2: la Reina Zumbadora (lugarteniente), el Gusano (jefe), el mortero de esporas y la sinergia «Colmena»
   ===================================================================================== */
/* zumbadora B (70×50) */
const ZUMBADORA=f=>[
  ['p',[35,18,4,4+f*3,0,24,10,36,33,28],Q3],['p',[35,18,66,4+f*3,70,24,60,36,37,28],Q3],['p',[33,28,14,36,12,48,32,34],Q4],['p',[37,28,56,36,58,48,38,34],Q4],
  ...[[16,18],[54,18]].flatMap(([x,y])=>[['e',x,y,6,5,QAMB2],['e',x,y,3.4,3,QVE,{glow:1}],['e',x,y,1.4,1.4,'#ffffff',{glow:1}]]),
  ['e',35,24,5,12,Q1],['e',35,12,4,3.6,Q2],...ojosQ([[33,12],[37,12]],1),['l',33,9,28,2,.6,QL],['l',37,9,42,2,.6,QL],
  ...DT([['l',8,10,30,20,.6,QL,.7],['l',62,10,40,20,.6,QL,.5]])];
/* gusano A (56×66) */
const GUSANO=f=>[
  ['e',28,60,24,6,'#2a1e18'],...[0,1,2,3,4].map(i=>['e',28,54-i*9,14-i*.8,6,i%2?Q1:Q3]),
  ...[0,1,2,3,4].map(i=>{const a=-Math.PI/2+(i-2)*.62;return['p',[28,14,28+Math.cos(a-.3)*10,14+Math.sin(a-.3)*10,28+Math.cos(a)*(18+f*2),14+Math.sin(a)*(18+f*2),28+Math.cos(a+.3)*10,14+Math.sin(a+.3)*10],i%2?Q2:QMEM]}),
  ['e',28,14,8,5,'#2a0a1a'],...[0,1,2,3,4,5].map(i=>['p',[22+i*2.4,12,23.2+i*2.4,16,24.4+i*2.4,12],QB]),['e',28,15,3,2,QVE,{glow:1}],
  ...DT([...[0,1,2,3,4].map(i=>['l',16+i*.8,54-i*9,40-i*.8,54-i*9,.6,QB,.6])])];
REG_ENJ.push(()=>{regN('zumbadora');regN('gusano')});
Object.assign(JEFE_ICONO,{gusano:()=>raster(36,44,SC(GUSANO2(0),.62)),zumbadora:()=>raster(40,34,SC(ZUMBADORA2(0),.62))});
Object.assign(RETR,{zumbadora:()=>raster(32,30,T(SC(ZUMBADORA2(0),.5),0,-2)),gusano:()=>raster(32,30,T(SC(GUSANO2(0),.55),1,-3))});
Object.assign(NOMBRE,{zumbadora:'La Reina Zumbadora',gusano:'El Gusano de las Galerías'});
Object.assign(ENEM,{
 zumbadora:{k:'zumbadora',vida:560,vel:52,dano:6,xp:20,ia:'jefe_zumbadora',r:26,jefe:1,lug:1,vuela:1,n:'LA REINA ZUMBADORA'},
 gusano:{k:'gusano',vida:900,vel:70,dano:8,xp:30,ia:'jefe_gusano',r:28,jefe:1,n:'EL GUSANO DE LAS GALERÍAS'}});
Object.assign(IA_NUEVAS,{
 /* la Reina Zumbadora: vuela en círculos alrededor del capitán, lanza enjambres de zánganos y ráfagas de aguijones */
 jefe_zumbadora(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;
  const a=e.t*(fu?.9:.6),tx=p.x+Math.cos(a)*130,ty=p.y-40+Math.sin(a)*70;
  e.enj=(e.enj??2)-dt;if(e.enj<=0){e.enj=fu?4.5:6;if(C.en.filter(o=>o.k==='zangano').length<9){const z=spawnEn('zangano',e.x,e.y+10);z.cd=1}grito('enjambreZ','¡La Zumbadora suelta un enjambre! ¡Atento a los picados!')}
  if(e.cd<=0){const n=fu?7:5;for(let i=0;i<n;i++)disparoEn(e.x,e.y+16,p.x,p.y,e.dano*.5,'#7dff9a',150,(i-(n-1)/2)*.14);e.cd=fu?1.8:2.6}
  return[Math.atan2(ty-e.y,tx-e.x),vel]},
 /* el Gusano: se hunde, te sigue bajo tierra, avisa (el suelo tiembla y brilla) y sale debajo de ti. Cada fase, más rápido */
 jefe_gusano(e,dt,tg,dT,ang,vel){const p=C.pl,fa=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3,K=[0,1,1.45,1.9][fa];
  if(fa!==e.fase){if(e.fase)banner(fa===2?'EL GUSANO SE ENFURECE':'EL GUSANO ATACA SIN PARAR',1.8);e.fase=fa;(e.fases||(e.fases=[])).push(fa)}
  if(!e.gIni){e.gIni=1;e.st=0;e.tt=1.5;e.bajo=1;e.sk='monticulo'}
  if(e.st===0){e.tt-=dt;if(e.tt<=0){e.st=1;e.tt=.95/K;e.x=p.x;e.y=p.y;e.avisos=(e.avisos||0)+1;sfx('excava',e.x);grito('gusano','¡El suelo tiembla! ¡El Gusano va a salir debajo de ti: apártate del brillo!')}return[Math.atan2(p.y-e.y,p.x-e.x),vel*K]}
  if(e.st===1){e.tt-=dt;e.fl=(e.t*16|0)%2?.05:0;if(e.tt<=0){e.st=2;e.tt=3.2/K;e.bajo=0;e.sk=null;e.salidas=(e.salidas||0)+1;boom(e.x,e.y,24);sfx('emerge',e.x);if(OPC.sacudida)C.shake=.3;
    if(Math.hypot(p.x-e.x,p.y-e.y)<36)herirJugador(e.dano*1.6,e.x,e.y);for(const a of C.al)if(!a.ko&&Math.hypot(a.x-e.x,a.y-e.y)<36)herirAliado(a,e.dano)}return[ang,0]}
  e.tt-=dt;if(e.cd<=0){const n=fa===3?10:6;for(let i=0;i<n;i++)disparoEn(e.x,e.y-20,e.x+Math.cos(i/n*6.28),e.y-20+Math.sin(i/n*6.28),e.dano*.5,'#c0a0ff',110);e.cd=1.4/K}
  if(fa===3&&e.t%6<dt)for(let i=0;i<2;i++)spawnEn('larva',e.x+(i?30:-30),e.y+10);
  if(e.tt<=0){e.st=0;e.tt=(fa===1?2.2:1.6)/K;e.bajo=1;e.sk='monticulo';sfx('excava',e.x)}return[ang,0]}});
GANCHOS.push({
 dibujaSuelo(g){for(const e of C.en)if(e.k==='gusano'&&e.st===1){const k=(C.t*12|0)%2;g.strokeStyle=k?'#ff4d6d':'#ffcf5a';g.lineWidth=1.2;g.beginPath();g.ellipse(e.x,e.y,36,26,0,0,6.283);g.stroke();
  g.globalAlpha=.25;g.fillStyle='#ffcf5a';g.beginPath();g.ellipse(e.x,e.y,30,21,0,0,6.283);g.fill();g.globalAlpha=1}},
 /* a oscuras, el aviso del Gusano también se ve */
 dibujaLuz(g){for(const e of C.en)if(e.k==='gusano'&&e.st===1){g.strokeStyle=(C.t*12|0)%2?'#ff4d6d':'#ffcf5a';g.lineWidth=1.4;g.beginPath();g.ellipse(e.x,e.y,36,26,0,0,6.283);g.stroke();
  for(let i=0;i<8;i++){const a=i*.785+C.t*3;g.fillStyle='#ffcf5a';g.fillRect(e.x+Math.cos(a)*30-1,e.y+Math.sin(a)*21-1,2,2)}}}});

/* el mortero de esporas: una bola que revienta en una nube que frena y envenena */
Object.assign(ARMAS,{morteroesp:{n:'Mortero de esporas',d:'Lanza una bola que revienta en una nube: frena y envenena a lo que queda dentro.',dano:3,cd:1.6,alc:220,col:'#b8e080',tipo:'esporas',precio:85,icono:'mesp',et:['colmena','explosivo'],camp:'enjambre'}});
ARMA_TIPOS.esporas=(A,w,p,cs,cad,dmg,alc)=>{const tg=near(p.x,p.y,C.en,alc+10);if(!tg||w.cd>0)return;w.cd=A.cd/cad;p.face=tg.x>p.x?1:-1;
 /* la segunda bola busca otro enemigo; si solo hay uno, cae a su lado */
 const L=[tg];if(A.bolas>1)L.push(near(tg.x,tg.y,C.en,170,q=>q!==tg&&q.hp>0)||{x:tg.x+(Math.random()<.5?-26:26),y:tg.y+10});
 for(const[i,q]of L.entries())(C.bolasEsp||(C.bolasEsp=[])).push({x0:p.x,y0:p.y-6,tx:q.x,ty:q.y,t:-i*.09,dur:.55,dmg,ven:dmg*.5*(1+.4*((w.a.t||1)-1))*(A.densa||1),tope:A.densa?14:7,r:34*(A.nube||1),nt:3.5+(A.nubeT||0),flor:A.flor});sfx('lanzar',p.x)};
/* una nube de esporas aliada. flor: si alguien muere dentro, brota otra (más pequeña y sin pasar de diez) */
function nubeAliada(x,y,o){const L=C.nubesAl||(C.nubesAl=[]);if(L.length>=10&&o.brote)return;L.push({x,y,tk:0,...o});if(L.length>14)L.shift()}
GANCHOS.push({
 actualiza(dt){if(C.bolasEsp){for(const b of C.bolasEsp){b.t+=dt;if(b.t>=b.dur){b.fin=1;explosion(b.tx,b.ty,22*areaMul(),b.dmg);nubeAliada(b.tx,b.ty,{r:b.r*areaMul(),t:b.nt,ven:b.ven,tope:b.tope,flor:b.flor&&b.dmg})}}C.bolasEsp=C.bolasEsp.filter(b=>!b.fin)}
  if(C.nubesAl){for(const n of C.nubesAl){n.t-=dt;n.tk-=dt;const tick=n.tk<=0;if(tick)n.tk=.5;
    for(const e of C.en){if(e.hp<=0||e.bajo||Math.hypot(e.x-n.x,(e.y-n.y)*1.3)>n.r)continue;if(!e.E.jefe&&!e.E.fija){e.x-=e.vx*dt*.5;e.y-=e.vy*dt*.5}if(tick)envenenar(e,n.ven,n.tope)}}C.nubesAl=C.nubesAl.filter(n=>n.t>0)}},
 dibujaSuelo(g){for(const n of C.nubesAl||[]){const a=Math.min(1,n.t/.8);g.globalAlpha=.28*a;g.fillStyle=n.flor?'#8a5a7a':'#6a8a3a';g.beginPath();g.ellipse(n.x,n.y,n.r,n.r*.75,0,0,6.283);g.fill();
  g.globalAlpha=.5*a;g.fillStyle=n.flor?'#ffb0d8':'#c8f090';for(let i=0;i<(n.r>42?10:6);i++){const k=i*1.1+C.t;g.fillRect(n.x+Math.cos(k)*n.r*.6,n.y+Math.sin(k*1.4)*n.r*.4,2,2)}g.globalAlpha=1}},
 dibujaAire(g){g.save();g.globalCompositeOperation='source-over';for(const b of C.bolasEsp||[]){if(b.t<0)continue;const k=b.t/b.dur,x=b.x0+(b.tx-b.x0)*k,y=b.y0+(b.ty-b.y0)*k-Math.sin(Math.PI*k)*40;g.fillStyle=OUT;g.beginPath();g.arc(x,y,3.6,0,6.283);g.fill();g.fillStyle='#8aaa5a';g.beginPath();g.arc(x,y,3,0,6.283);g.fill();g.fillStyle='#e8ffb0';g.fillRect(x-1,y-1.4,1.4,1.4)}g.restore()},
 /* sinergia Colmena 3: los enemigos envenenados sueltan una larva aliada al morir */
 baja(e){if(e.venT>0&&!e.sucked&&C.sin&&C.sin.some(q=>q.id==='co3'))larvaAliada(e.x,e.y,2.4*C.cs.dano);
  /* Aguijón maldito: contagia lo que llevaba encima a quien tenga cerca */
  if(e.maldito&&e.venS>0){let n=0;for(const o of C.en)if(o!==e&&o.hp>0&&!o.bajo&&Math.hypot(o.x-e.x,o.y-e.y)<72){o.maldito=1;envenenar(o,e.venS*.7,14);n++}if(n){C.contagios=(C.contagios||0)+n;C.fx.push({x:e.x,y:e.y,vx:0,vy:0,life:.14,col:'#b8ff5a',ring:1});for(let i=0;i<8;i++){const a=i*.785;C.fx.push({x:e.x,y:e.y,vx:Math.cos(a)*120,vy:Math.sin(a)*90,life:.4,col:i%2?'#b8ff5a':'#7a9a3a'})}}}
  /* Floración */
  const f=(C.nubesAl||[]).find(n=>n.flor&&Math.hypot(e.x-n.x,(e.y-n.y)*1.3)<=n.r);if(f){C.brotes=(C.brotes||0)+1;explosion(e.x,e.y,34*areaMul(),f.flor*.8,e);nubeAliada(e.x,e.y,{r:Math.max(22,f.r*.72),t:2.8,ven:f.ven,tope:f.tope,flor:f.flor,brote:1})}}});
SINERGIAS.push({et:'colmena',n:2,id:'co2',d:'El veneno dura el doble'},{et:'colmena',n:3,id:'co3',d:'Los enemigos envenenados sueltan una larva aliada al morir'});
/* sinergia Colmena 2: el veneno dura el doble */
/* (armas2.js se carga después que este archivo: el envoltorio se pone al registrar los sprites, una sola vez) */
REG_ENJ.push(()=>{if(envenenar.co2)return;const envenenar0=envenenar;envenenar=function(e,v,tope){envenenar0(e,v,tope);if(C&&C.sin&&C.sin.some(q=>q.id==='co2'))e.venT=6};envenenar.co2=1});

/* ---------- el sector 2, con su lugarteniente y su jefe ---------- */
CAMP_DATOS.enjambre.fin={t:'El Gusano ha caído',d:'Las Galerías quedan en silencio. Pero el zumbido de la carta apunta más adentro: a la Colmena Madre.'};
Object.assign(CAMP_DATOS.enjambre.sectores[1],{jefe:'gusano',
 elite:()=>({modo:'C',fondo:'galeria',oleadas:1,dur:999,en:{zangano:1.5,larva:.6},jefe:'zumbadora',botin:'mineral',titulo:'La Reina Zumbadora',geiser:0}),
 combJefe:()=>({modo:'C',fondo:'galeria',oleadas:1,dur:999,en:{larva:1,zangano:.6},jefe:'gusano',botin:'mineral',titulo:'El Gusano de las Galerías',geiser:0})});
Object.assign(ESCENAS,{
 enj_lug2:[{q:'voz',t:'En la oscuridad de la galería se abren dos alas enormes, con ojos pintados que brillan. El zumbido llena el túnel.'},
  {q:'zumbadora',t:'Zzzz… la pequeña luz cálida. Mi hermana tejía. Yo canto. Y todas mis hijas cantan conmigo.'},{q:'cap',t:'Pues vamos a apagar el coro.'}],
 enj_jefe2:[{q:'voz',t:'Al fondo de las Galerías, el suelo respira. Algo enorme se mueve bajo la roca, siguiendo la luz de la carta.'},
  {q:'trip',t:'Capitán… el suelo tiembla. No te quedes quieto.'},{q:'cap',t:'Que salga. Lo estamos esperando.'}],
 enj_vence2:[{q:'voz',t:'El Gusano se hunde por última vez y no vuelve a salir. Las Galerías quedan en silencio.'},
  {q:'voz',t:'Pero la carta no calla. Su zumbido apunta a una luna que late: la Colmena Madre. Y en su órbita brillan las luces de la Armada.'}],
 enj_final:[{q:'voz',t:'El Gusano se hunde por última vez y no vuelve a salir. Las Galerías quedan en silencio.'},
  {q:'voz',t:'Fin provisional: el canto del Enjambre sigue en el sector 3, la Colmena Madre, que todavía está en construcción.'}]});

/* =====================================================================================
   Sector 3: la Colmena Madre. El latido del mapa, el interior de la colmena y su espacio
   ===================================================================================== */
/* el camino seguro al jefe (rutas que el latido nunca cierra), guardado como índices de M.enl */
function caminoSeguro(M){const s=[];let cur=M.nodos[M.inicio];
 while(cur&&cur.id!==M.jefe){const sal=M.enl.map((l,i)=>[l,i]).filter(([l])=>l[0]===cur.id&&!l[2]);if(!sal.length)break;const[l,i]=pick(sal);s.push(i);cur=M.nodos[l[1]]}
 return s}
const abierta=l=>!(l[4]&&l[4].cerrada);
/* ¿se llega al jefe desde aquí por rutas abiertas? */
function llegaAlJefe(M,desde){const vis=new Set([desde]),q=[desde];while(q.length){const a=q.shift();if(a===M.jefe)return true;for(const l of M.enl)if(l[0]===a&&abierta(l)&&!vis.has(l[1])){vis.add(l[1]);q.push(l[1])}}return false}
/* ningún destino al que se pueda llegar desde aquí se queda sin salida ni sin camino al jefe */
function sinAtascos(M){const vis=new Set([P.nodo]),q=[P.nodo];
 while(q.length){const a=q.shift();if(a===M.jefe)continue;if(!llegaAlJefe(M,a))return false;for(const l of M.enl)if(l[0]===a&&abierta(l)&&!vis.has(l[1])){vis.add(l[1]);q.push(l[1])}}
 return true}
/* el latido: cada tres saltos, las membranas que estaban cerradas se abren y se cierran otras dos a cuatro rutas por delante */
function latido(M,msgs){const col=M.nodos[P.nodo].col,seg=new Set(M.seguro||[]);
 for(const l of M.enl)if(l[4]&&l[4].cerrada)l[4].cerrada=0;
 const cand=M.enl.map((l,i)=>[l,i]).filter(([l,i])=>!seg.has(i)&&M.nodos[l[0]].col>=col).sort(()=>Math.random()-.5);let n=0;const obj=2+(Math.random()*3|0);
 for(const[l]of cand){if(n>=obj)break;marcasRuta(l).cerrada=1;
  const salidas=M.enl.filter(q=>q[0]===P.nodo&&abierta(q)).length;if(salidas<1||!sinAtascos(M)){l[4].cerrada=0;continue}n++}
 M.latidos=(M.latidos||0)+1;if(msgs)msgs.push('La colmena late: unas membranas se cierran y otras se abren. Revisa las rutas.');return n}
function latidoTrasSalto(msgs){const M=P.mapa;M.pulso=(M.pulso||0)+1;if(M.pulso%3===0)latido(M,msgs)}
/* en el mapa, la ruta cerrada se ve tapada por una membrana que late */
const dibujaMembrana=(g,l,t)=>{if(!l[4]||!l[4].cerrada)return;const M=P.mapa,[ax,ay]=mapaPos(M.nodos[l[0]]),[bx,by]=mapaPos(M.nodos[l[1]]),k=.5+.5*Math.sin(t*2.4+l[0]);
 g.save();g.globalAlpha=.55;g.strokeStyle='#4a2a52';g.lineWidth=2.4;g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.stroke();
 const mx=(ax+bx)/2,my=(ay+by)/2;g.globalAlpha=.85;g.fillStyle='#6a3a6a';g.beginPath();g.ellipse(mx,my,4+k,6+k,Math.atan2(by-ay,bx-ax),0,6.283);g.fill();g.fillStyle='#b07bff';g.fillRect(mx-.6,my-.6,1.2,1.2);g.restore()};
const rutaVisibleColmena=l=>abierta(l);
/* el interior de la colmena: celdas hexagonales, paredes que laten (venas) y luz verde */
PLA_EXTRA.colmena={rp:['#241828','#2c1c30','#342238','#3c2840','#462e4a'],dib(x,rnd,pools,jefe){
 const hex=(X,Y,r,c,b)=>{x.fillStyle=c;x.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;x[i?'lineTo':'moveTo'](X+Math.cos(a)*r,Y+Math.sin(a)*r*.86)}x.closePath();x.fill();if(b){x.strokeStyle=b;x.lineWidth=.6;x.stroke()}};
 for(let j=0;j<10;j++)for(let i=0;i<18;i++){if(rnd()<.55)continue;const X=i*38+(j%2)*19+10,Y=j*36+14;hex(X,Y,15,'#1c1220','#4a3050');if(rnd()<.35){hex(X,Y,9,'#2a3a24');x.fillStyle='#7dff9a';x.fillRect(X-1,Y-1,2,2);pools.push([X,Y,16,'#7dff9a',.3])}}
 for(let i=0;i<12;i++){let X=rnd()*W,Y=rnd()*H;x.strokeStyle='#5a2a4a';x.lineWidth=1.6;x.beginPath();x.moveTo(X,Y);for(let k=0;k<5;k++){X+=(rnd()-.5)*70;Y+=(rnd()-.5)*50;x.lineTo(X,Y)}x.stroke();x.strokeStyle='#9a4a7a';x.lineWidth=.5;x.stroke()}
 for(const[X,Y]of sitiosE(rnd,4))membranaE(x,X,Y,18+rnd()*14,rnd)}};
/* espacio del sector 3: la colmena del tamaño de una luna, con enjambres como humo */
ESP_EXTRA[10]={neb:[['#140c18','#1c1022','#24142c','#2c1836'],['#0c160e','#101e14','#14261a','#183020']],pc:['#3a2440','#4a2e52','#5a3864'],dib(x,rnd,pools,enc){
 if(enc!=='jefe'){const X=W*.72,Y=H*.3,R=70;x.fillStyle='#1a1220';x.beginPath();x.arc(X,Y,R,0,6.283);x.fill();x.fillStyle='#22182a';x.beginPath();x.arc(X-14,Y-14,R*.8,0,6.283);x.fill();
  for(let i=0;i<9;i++){const a=rnd()*6.28,r=rnd()*R*.8,hx=X+Math.cos(a)*r,hy=Y+Math.sin(a)*r;x.fillStyle='#0a060c';x.beginPath();x.ellipse(hx,hy,5,3.4,0,0,6.283);x.fill();x.fillStyle='#7dff9a';x.fillRect(hx-.5,hy-.4,1,.8);pools.push([hx,hy,12,'#7dff9a',.4])}}
 for(let i=0;i<5;i++){const X0=rnd()*W,Y0=rnd()*H;for(let k=0;k<40;k++){x.fillStyle=rnd()<.5?'#3a2a4a':'#2a3a2a';x.fillRect(X0+(rnd()-.5)*60+k,Y0+Math.sin(k*.3)*10+(rnd()-.5)*12,.7,.7)}}}};
SECT_MUS[9]={raiz:36,modo:'frigdom',prog:[0,1,0,6],bpm:62,bpmC:118};
Object.assign(MELOS,{mapa10:'0:4 .:4 0:4 .:4|1:8 0:8|0:4 .:4 0:4 .:4|6:8 5:8|0:4 .:4 0:4 1:4|3:8 1:8|0:4 .:4 0:4 .:4|0:16',
 combate10:'0:2 .:2 0:2 .:2 1:4 0:4|0:2 .:2 0:2 .:2 6:4 5:4|0:2 1:2 3:2 4:2 5:4 4:4|3:4 1:4 0:8'});
CAMP_DATOS.enjambre.escala=[1.1,1.5,1.85];
CAMP_DATOS.enjambre.sectores.push({n:'La Colmena Madre',d:'Una colmena viva del tamaño de una luna: paredes que laten, membranas y luz verde.',planeta:'colmena',pc:['#6a3a6a','#4a2a52','#9a5a8a'],jefe:'reina',esp:10,mus:10,latido:1,
 aviso:'La Colmena Madre late: cada tres saltos, unas membranas cierran rutas y otras se abren. El camino al centro siempre queda.',
 mapaListo:M=>{M.seguro=caminoSeguro(M);M.pulso=0},rutaVisible:rutaVisibleColmena,dibujaRuta:dibujaMembrana,trasSalto2:msgs=>latidoTrasSalto(msgs),
 elite:()=>({modo:'B',fondo:'nebulosa',oleadas:1,dur:999,en:{langosta:1,caza:1},jefe:'centinela',botin:'chatarra',titulo:'La Armada en la órbita',rocas:2}),
 combJefe:()=>({modo:'C',fondo:'colmena',oleadas:1,dur:999,en:{bug:1},jefe:'reina',botin:'mineral',titulo:'El corazón de la colmena',geiser:0})});
enganchesEnj(CAMP_DATOS.enjambre.sectores[2]);
CAMP_DATOS.enjambre.combates.planeta=s=>({en:enTierraEnj(s),titulo:['Desembarco en la colonia','Desembarco en las Galerías','Dentro de la colmena'][s-1]||'Desembarco'});

/* =====================================================================================
   Sector 3: la comandante de la cuarentena y su incineradora (lugarteniente, en el espacio)
   ===================================================================================== */
/* incineradora A (56×56) */
const INCINERADORA=f=>[
  ...[16,34].flatMap(x=>[['r',x,0,7,6,GM3],['r',x+1,.4,5,2,ENG,{glow:1}]]),['p',[8,8,48,8,52,22,36,46,20,46,4,22],QAR1,{g:'h'}],['p',[28,8,48,8,52,22,36,46,28,46],QAR2,{g:'h'}],
  ...[0,1,2,3].map(i=>['r',10+i*10,24,6,2,i%2?QARO:'#1a1a1a']),['r',21,12,14,7,QAR3],['r',23,14,10,2,GLASS],
  ...[18,38].flatMap(x=>[['r',x-3,44,6,8,QAR3],['e',x,53,2.6,2+f,'#ff9a3c',{glow:1}],['e',x,53,1.2,1,'#fff0a0',{glow:1}]]),
  ...DT([['l',8,8,4,22,.5,'#8a96a6',.95],['l',4,22,20,46,.5,'#8a96a6',.8],['r',26,30,4,4,QARO,1]])];
/* comandante A (34×36) */
const COMANDANTE=f=>[
  ...RE(sinEspada(PIR(f)),{'#c8324e':QAR1,'#a8283e':QAR2,'#e6e0d0':'#8a929e','#7a5034':QAR2,'#3a2c44':QAR3}),['e',13,6.4,5.4,5.2,QAR1],['e',14.8,7,3.2,2.6,'#2a4050'],['e',14.2,6.4,1,.8,'#9fd8ff',{glow:1}],
  ['r',6,16,13,2,QARO],['r',12,20,14,2.4,QAR3],['r',26,20.6,3,1.4,'#ff9a3c',{glow:1}],['r',2,12,4,9,QAR2],
  ...DT([['l',8,3,14,1.4,.5,'#c8d0da',.95],...[0,1,2].map(i=>['r',7+i*4,16,2,2,'#1a1a1a',.1])])];
REG_ENJ.push(()=>{reg('incineradora',Math.ceil(56*ESC_NAVE),Math.ceil(56*ESC_NAVE),f=>SCN(INCINERADORA(f),ESC_NAVE));regN('comandante')});
Object.assign(JEFE_ICONO,{incineradora:()=>raster(40,40,SC(INCINERADORA(0),.7))});
Object.assign(RETR,{comandante:()=>raster(32,30,SOB(BUSTO({piel:'#d8a888',pelo:'#2a2420',fem:1,ropa:QAR1,ropa2:QAR2,cuello:QARO,som:'gorra',somC:QAR3,somC2:QARO})))});
Object.assign(NOMBRE,{comandante:'La comandante Vasko, de la cuarentena'});
BOCAS.incineradora=[[-10,34],[10,34]];
Object.assign(ENEM,{incineradora:{k:'incineradora',vida:640,vel:24,dano:6,xp:20,ia:'jefe_incineradora',r:38,jefe:1,lug:1,nave:1,n:'LA INCINERADORA DE LA CUARENTENA'}});
Object.assign(IA_NUEVAS,{
 /* la incineradora: va de lado a lado arriba, deja franjas de fuego en el campo y, herida, llama a una patrulla */
 jefe_incineradora(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;ang=0;vel=0;e.x=CW/2+Math.sin(e.t*.4)*190;e.y=84+Math.sin(e.t*.7)*8;
  e.fr=(e.fr??2)-dt;if(e.fr<=0){e.fr=fu?3.2:4.4;const vert=Math.random()<.4,pos=vert?Math.max(60,Math.min(CW-60,p.x+(Math.random()-.5)*80)):Math.max(150,Math.min(CH-40,p.y+(Math.random()-.5)*60));
   (C.llamas||(C.llamas=[])).push({vert,pos,ancho:34,t:5.5,arm:.9,tk:0,dmg:e.dano*.6});sfx('llamas');grito('llamas','¡Va a quemar una franja! ¡Sal de la línea de fuego!')}
  if(e.cd<=0){for(const s of[-1,1])disparoEn(e.x+s*12,e.y+40,p.x,p.y,e.dano*.5,'#ff9a3c',170,s*.08);e.cd=fu?1.2:1.8}
  if(fu){e.pa=(e.pa??0)-dt;if(e.pa<=0){e.pa=8;for(let i=0;i<2;i++)spawnEn(i?'caza2':'caza',e.x+(i?70:-70),e.y+30);e.patrulla=(e.patrulla||0)+1;grito('patrulla','¡La comandante llama a una patrulla!')}}
  return[ang,vel]}});
/* franjas de fuego: avisan (parpadean) y luego queman a todo lo que esté dentro */
GANCHOS.push({
 actualiza(dt){const p=C.pl;if(!p||!C.llamas)return;for(const f of C.llamas){f.t-=dt;f.arm-=dt;f.tk-=dt;
   const dentro=f.vert?Math.abs(p.x-f.pos)<f.ancho/2:Math.abs(p.y-f.pos)<f.ancho/2;if(f.arm<=0&&dentro&&f.tk<=0){f.tk=.5;herirJugador(f.dmg,p.x,p.y);C.quemado=(C.quemado||0)+1}
   if(f.arm<=0&&Math.random()<.5)C.fx.push({x:f.vert?f.pos+(Math.random()-.5)*f.ancho:Math.random()*CW,y:f.vert?Math.random()*CH:f.pos+(Math.random()-.5)*f.ancho,vx:0,vy:-30,life:.4,ramp:1})}
  C.llamas=C.llamas.filter(f=>f.t>0)},
 dibujaSuelo(g){for(const f of C.llamas||[]){const a=Math.min(1,f.t/.6);g.save();
  if(f.arm>0){g.globalAlpha=.25+.25*((C.t*10|0)%2);g.fillStyle='#ff4d6d'}else{g.globalAlpha=.35*a;g.fillStyle='#ff7a2a'}
  f.vert?g.fillRect(f.pos-f.ancho/2,0,f.ancho,CH):g.fillRect(0,f.pos-f.ancho/2,CW,f.ancho);
  if(f.arm<=0){g.globalAlpha=.5*a;g.fillStyle='#ffd34d';f.vert?g.fillRect(f.pos-f.ancho/6,0,f.ancho/3,CH):g.fillRect(0,f.pos-f.ancho/6,CW,f.ancho/3)}g.restore()}}});
Object.assign(CAMP_DATOS.enjambre.sectores[2],{
 elite:()=>({modo:'B',fondo:'nebulosa',oleadas:1,dur:999,en:{caza:1,caza2:.6},jefe:'incineradora',vidaJefe:1.4,botin:'chatarra',titulo:'La incineradora de la cuarentena',rocas:2,armada:1})});
Object.assign(ESCENAS,{
 enj_lug3:[{q:'comandante',t:'Aquí la comandante Vasko, de la cuarentena. Su nave ha estado en contacto con el Enjambre. Será esterilizada.'},
  {q:'cap',t:'Llevo colonos a bordo. Gente sana.'},{q:'comandante',t:'Las órdenes vienen de arriba, capitán, y no distinguen. Nadie sale de esta órbita. Fuego.'}]});

/* =====================================================================================
   Sector 3: la Colmena Madre (fuera, en el espacio) y su corazón (dentro, en tierra). El final y la Semilla
   ===================================================================================== */
/* colmenamadre B (104×84) */
const COLMENAMADRE=f=>[
  ...[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return['p',[52+Math.cos(a-.35)*16,42+Math.sin(a-.35)*14,52+Math.cos(a)*(46+f*2),42+Math.sin(a)*(38+f*2),52+Math.cos(a+.35)*16,42+Math.sin(a+.35)*14],i%2?Q1:Q3]}),
  ['e',52,42,22,19,Q4],['e',52,42,14,12,'#f0e0a0'],['e',52,42,8,10,QOJ,{glow:1}],['e',52,42,3,8,'#1a1020'],
  ...[0,2,4,6].map(i=>{const a=i*Math.PI/4;return['e',52+Math.cos(a)*34,42+Math.sin(a)*28,3,3,QVE,{glow:1}]}),
  ...DT([['l',40,34,46,30,.6,'#ffffff',.9]])];
/* corazoncolmena A (56×52) */
const CORAZONCOLMENA=f=>[
  ...[0,1,2,3,4,5].map(i=>{const a=i*1.05+.3;return['l',28+Math.cos(a)*14,26+Math.sin(a)*12,28+Math.cos(a)*27,26+Math.sin(a)*24,1.6,QMEM2]}),
  ['e',28,26,20+f,18+f,'#7a3a5a'],['e',25,23,13,11,'#9a4a6a',{t:.7}],['e',28,26,10,9,QVE2],['p',[28,17,33,26,28,35,23,26],'#ffe08a',{glow:1}],['p',[28,20,31,26,28,32,25,26],'#ffffff',{glow:1}],
  ...DT([['l',14,20,20,12,.6,'#e0a8c8',.9],...[0,1,2].map(i=>['l',18+i*8,38,20+i*8,44,.6,QVE,.6])])];
/* la Semilla del Enjambre (herramientas/naves/disenos.js, alternativa B) */
const SEMILLA=()=>[
 ...ondaQ(26,76,16,2.5,4,1.6,'#4a2a80'),...ondaQ(33,80,14,2,4,1.8,'#3a2470'),...ondaQ(40,76,16,2.5,4,1.6,'#4a2a80'),
 ['e',33,46,19,36,'#4a2a80',{g:'v'}],['p',[33,10,52,40,50,64,33,82],'#3e2470',{g:'v'}],
 ...[[22,32],[44,32],[20,48],[46,48],[23,64],[43,64]].flatMap(([x,y])=>[['e',x,y,5,6.5,'#2a5a3a'],['e',x,y,2.4,3.4,'#8ae8a0',{glow:1}]]),
 ['p',[33,4,24,14,33,18],'#8e5be0'],['p',[33,4,42,14,33,18],'#6a40b0'],['p',[22,12,18,22,28,18],'#6a40b0'],['p',[44,12,48,22,38,18],'#5a3a9a'],
 ['e',33,13,3,3,'#ff7ab6',{glow:1}],
 ...DT([...[0,1,2,3,4].map(i=>['l',15+i*.5,26+i*12,33,30+i*12,.6,'#2a1650',.1]),...[0,1,2,3,4].map(i=>['l',33,30+i*12,51-i*.5,26+i*12,.6,'#2a1650',.1]),
  ['l',18,30,16,62,.6,'#8e5be0',.95],['l',33,18,33,82,.5,'#6a40b0',.8],['e',33,28,1,1,'#ff7ab6',1],['e',33,56,1,1,'#ff7ab6',1]])];
const ESC_COLMENA=1.6;
/* nido de la superficie de la Colmena Madre: hay que reventarlos para poder herirla */
const NIDOSUP=f=>SC(COLMENAFLOT(f),.5);
REG_ENJ.push(()=>{regN('colmenamadre');regN('colmenamadreL');
 regN('nidosup');regN('corazoncolmena');regN('corazonL')});
Object.assign(JEFE_ICONO,{colmenamadre:()=>raster(52,38,SC(COLMENAMADRE2(0),.46))});
Object.assign(RETR,{colmenamadre:()=>raster(32,30,T(SC(COLMENAMADRE2(0),.36),-4,-1))});
Object.assign(NOMBRE,{colmenamadre:'La Colmena Madre'});
Object.assign(ENEM,{
 colmenamadre:{k:'colmenamadre',vida:1150,vel:0,dano:8,xp:30,ia:'jefe_colmenamadre',r:72,jefe:1,nave:1,n:'LA COLMENA MADRE'},
 nidosup:{k:'nidosup',vida:28,vel:0,dano:0,xp:2,ia:'nidosup',r:13,fija:1,vuela:1,d:'Los nidos de la superficie de la Colmena Madre: rómpelos para poder herirla.'},
 corazoncolmena:{k:'corazoncolmena',vida:800,vel:0,dano:6,xp:30,ia:'jefe_corazon',r:28,jefe:1,fija:1,mulDano0:0,n:'EL CORAZÓN DE LA COLMENA'}});
const NIDOS_POS=[[-58,-22],[58,-22],[-62,28],[62,28],[0,-50]];
Object.assign(IA_NUEVAS,{
 nidosup(e,dt){if(e.madre&&e.madre.hp>0){e.x=e.madre.x+e.dx;e.y=e.madre.y+e.dy}return[0,0]},
 /* la Colmena Madre. Fase 1: sus nidos la protegen (solo se le hace daño con todos rotos). Fase 2: enjambres por las bocas.
    Fase 3: un latido que empuja tu nave. Al quedarle una cuarta parte, se abre y te traga: el corazón es el segundo combate */
 jefe_colmenamadre(e,dt,tg,dT,ang,vel){const p=C.pl;ang=0;vel=0;e.x=CW/2+Math.sin(e.t*.22)*110;e.y=100+Math.sin(e.t*.5)*8;
  if(!e.nidos){e.nidos=NIDOS_POS.map(([dx,dy])=>{const n=spawnEn('nidosup',e.x+dx,e.y+dy);n.dx=dx;n.dy=dy;n.madre=e;return n})}
  const vivos=e.nidos.filter(n=>n.hp>0).length,fa=vivos?1:e.hp>e.max*.55?2:3;
  if(fa!==e.fase){if(e.fase)banner(fa===2?'LOS NIDOS CAEN: LA COLMENA ABRE SUS BOCAS':'LA COLMENA MADRE LATE',1.8);e.fase=fa;(e.fases||(e.fases=[])).push(fa)}
  e.mulDano=fa===1?0:1;
  if(fa===1){if(e.t>1)grito('nidosSup','¡No le entra nada! ¡Revienta los nidos de su superficie!');if(e.cd<=0){for(let i=-2;i<=2;i++)disparoEn(e.x,e.y+60,p.x,p.y,e.dano*.5,'#7dff9a',120,i*.2);e.cd=3.2}}
  if(fa>=2){e.bo=(e.bo??1)-dt;if(e.bo<=0){e.bo=fa===2?5:6;for(const s of[-1,1]){if(C.en.filter(o=>o.k==='langosta').length<8){const o=spawnEn('langosta',e.x+s*80,e.y+50);o.band=1;o.hijo=1;o.giro=s}}grito('bocas','¡Salen langostas por sus bocas!')}
   if(e.cd<=0){const n=14;for(let i=0;i<n;i++)disparoEn(e.x,e.y+20,e.x+Math.cos(i/n*6.28+e.t),e.y+20+Math.sin(i/n*6.28+e.t),e.dano*.5,'#c0a0ff',100);e.cd=fa===2?2.8:2.2}}
  if(fa===3){e.lt=(e.lt??2)-dt;e.sk=e.lt<.5?'colmenamadreL':'colmenamadre';if(e.lt<=0){e.lt=4;(C.empujes||(C.empujes=[])).push({x:e.x,y:e.y,r:60,dmg:e.dano*.8,hit:0});sfx('escudo');grito('latidoCM','¡La colmena late! ¡La onda empuja: aléjate!')}}
  if(e.hp<=e.max*.25)e.hp=0;
  return[ang,vel]},
 /* el corazón: crías sin fin, membranas que cierran la sala y un núcleo que solo se puede herir cuando late */
 jefe_corazon(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;e.x=CW/2;e.y=CH/2-30;
  e.lat=(e.lat??3.2)-dt;const late=e.lat<1.2;e.mulDano=late?1:0;e.sk=late?'corazonL':null;if(e.lat<=0)e.lat=fu?2.8:3.6;
  if(late&&!e.avisoLat){e.avisoLat=1;sfx('alarma');grito('nucleo','¡El núcleo late! ¡Dispárale ahora, solo se le puede herir así!')}if(!late)e.avisoLat=0;
  e.cr=(e.cr??1.5)-dt;if(e.cr<=0){e.cr=fu?2.2:3;if(C.en.length<14)for(let i=0;i<2;i++){const o=spawnEn(Math.random()<.6?'larva':'zangano',e.x+(i?70:-70),e.y+20);o.hijo=1}}
  if(e.cd<=0){for(let i=0;i<10;i++)disparoEn(e.x,e.y,e.x+Math.cos(i/10*6.28+e.t),e.y+Math.sin(i/10*6.28+e.t),e.dano*.5,'#7dff9a',90);e.cd=fu?2:2.8}
  C.muro=Math.min(fu?130:70,(C.muro||0)+dt*12);if(fu)grito('membranas','¡Las membranas cierran la sala! ¡No te pegues a las paredes!');
  return[0,0]}});
/* el latido de la Colmena Madre empuja la nave; las membranas del corazón estrechan la sala */
GANCHOS.push({
 actualiza(dt){const p=C.pl;if(!p)return;
  if(C.empujes){for(const o of C.empujes){o.r+=120*dt;const d=Math.hypot(p.x-o.x,p.y-o.y)||1;if(Math.abs(d-o.r)<14){p.x+=(p.x-o.x)/d*160*dt;p.y+=(p.y-o.y)/d*160*dt;C.empujado=1;if(!o.hit){o.hit=1;herirJugador(o.dmg,p.x,p.y)}}}C.empujes=C.empujes.filter(o=>o.r<600)}
  if(C.muro>0){const m=C.muro;if(p.x<m+14){p.x=m+14;if(!C.muroT||C.t>C.muroT){C.muroT=C.t+.6;herirJugador(2,p.x,p.y)}}if(p.x>CW-m-14){p.x=CW-m-14;if(!C.muroT||C.t>C.muroT){C.muroT=C.t+.6;herirJugador(2,p.x,p.y)}}}},
 dibujaSuelo(g){if(C.muro>0){const m=C.muro;for(const lado of[0,1]){const x0=lado?CW-m:0;g.fillStyle='#3a1a3a';g.fillRect(x0,0,m,CH);g.fillStyle='#5a2a5a';for(let y=0;y<CH;y+=18){const k=Math.sin(C.t*3+y*.1)*3;g.beginPath();g.ellipse(lado?x0+3:m-3,y+9,6+k,9,0,0,6.283);g.fill()}
   g.strokeStyle='#9a5a9a';g.lineWidth=.6;g.beginPath();g.moveTo(lado?x0:m,0);g.lineTo(lado?x0:m,CH);g.stroke()}}},
 dibujaAire(g){for(const o of C.empujes||[]){g.save();g.globalAlpha=.5;g.strokeStyle='#7dff9a';g.lineWidth=3;g.beginPath();g.arc(o.x,o.y,o.r,0,6.283);g.stroke();g.globalAlpha=.2;g.lineWidth=9;g.stroke();g.restore()}}});

/* ---------- el final de la campaña ---------- */
CAMP_DATOS.enjambre.fin={t:'La Colmena Madre calla',d:'Has arrancado el fragmento del Zumbido del corazón de la colmena. La marea se retira; la carta guarda una luz más.'};
/* al ganar: el fragmento del Zumbido y, según los colonos salvados, trofeos de más */
CAMP_DATOS.enjambre.alGanar=()=>{LEG.fragmentos=LEG.fragmentos||[];if(!LEG.fragmentos.includes('zumbido')){LEG.fragmentos.push('zumbido');P.fragNuevo='zumbido'}
 const extra=Math.min(3,Math.floor(colonos()/10));if(extra)ganaTrofeos(extra,'enjambre');LEG.colonosMax=Math.max(LEG.colonosMax||0,colonos())};
Object.assign(CAMP_DATOS.enjambre.sectores[2],{jefe:'colmenamadre',
 combJefe:()=>({modo:'B',fondo:'nebulosa',oleadas:1,dur:999,en:{langosta:1},jefe:'colmenamadre',botin:'mineral',titulo:'La Colmena Madre',rocas:1}),
 /* al abrirse, la colmena te traga: segundo combate en su corazón */
 jefe2:()=>({modo:'C',fondo:'colmena',oleadas:1,dur:999,en:{larva:1,zangano:.6},jefe:'corazoncolmena',botin:'mineral',titulo:'El corazón de la colmena',geiser:0})});
delete ESCENAS.enj_final;
Object.assign(ESCENAS,{
 enj_vence2:[{q:'voz',t:'El Gusano se hunde por última vez y no vuelve a salir. Las Galerías quedan en silencio.'},
  {q:'voz',t:'Pero la carta no calla. Su zumbido apunta a una luna que late: la Colmena Madre. Y en su órbita brillan las luces de la Armada.'}],
 enj_jefe3:[{q:'voz',t:'La Colmena Madre llena la ventana del puente: una flor de quitina del tamaño de una luna, con pétalos acorazados que se abren y se cierran alrededor de un ojo enorme.'},
  {q:'colmenamadre',t:'ZZZZ… LA LUZ VUELVE A CASA. LA LLAVE VUELVE A LA CERRADURA.'},{q:'cap',t:'La llave es mía. Y vengo a por lo que te tragaste.'}],
 enj_jefe3b:[{q:'voz',t:'La colmena se abre como una flor herida… y te traga. Dentro, todo late.'},
  {q:'voz',t:'En el centro, un corazón de membrana. Y dentro del corazón, brillando, un fragmento de cristal que zumba como tu carta.'}]});
/* el final cambia con lo que llevas: el fragmento del Eco y los colonos salvados */
Object.defineProperty(ESCENAS,'enj_final',{enumerable:true,configurable:true,get:()=>{const k=colonos(),eco=(LEG.fragmentos||[]).includes('eco');return[
 {q:'voz',t:'El corazón se rompe y el fragmento cae en tu mano. Está caliente, y zumba. La Carta del Vacío lo reconoce y se funde con él.'},
 {q:'voz',t:'Y entonces lo entiendes: el Enjambre no quería la luz. Quería la llave. Los que hicieron la carta lo crearon como un arma… y lo encerraron. La carta es parte de la llave de su jaula.'},
 ...(eco?[{q:'voz',t:'El fragmento del Eco, el de los leviatanes, vibra al lado del nuevo. Dos luces de tres. La carta pesa más que nunca.'}]:[]),
 {q:'trip',t:'Capitán… la señal que llamaba a la colmena no venía de la carta. Venía de mucho más lejos.'},
 {q:'voz',t:'Al fondo de la radio, muy débil, algo responde. Otro zumbido. Hay otra que canta.'},
 k>=20?{q:'cap',t:'Están vivos. La Armada quería quemarlos. Que vengan a contarlos.'}:k>0?{q:'cap',t:'Hemos sacado de ahí a los que hemos podido. No son todos. Pero son.'}:{q:'cap',t:'No hemos salvado a nadie. Que esta luz valga lo que ha costado.'}]}});

/* la Semilla del Enjambre: se compra tras ganar la campaña, con trofeos del Enjambre. Su casco vivo se cura al saltar */
SHIPS.push({id:'semilla',n:'Semilla del Enjambre',cls:'Vaina viva',d:'Una vaina del Enjambre que dejó de obedecer a la colmena cuando cayó la Madre. Ahora te sigue a ti.',w:66,h:92,hull:'#4a2a80',
 st:{Casco:4,Bodega:2,Hangar:3,Velocidad:2,Armas:2},eng:[[26,88],[40,88]],tur:[[20,40],[46,40]],nose:[33,4],hook:[33,80],
 rasgo:{v:'Casco vivo: recupera 2 de casco en cada salto.',c:'Su piel no aguanta el retroceso: el cañón no pasa del primer nivel.'},precio:{ren:300,tro:15,camp:'enjambre',req:'enjambre'},P:SEMILLA});
Object.assign(ESTILO_NAVE,{semilla:'enjambre'});
Object.assign(VIS,{semilla:{aux:[[24,80],[42,80]],esc:[[20,24],[46,24],[33,6]],bl:[[16,30,16,60],[50,30,50,60]],pods:[[12,44],[54,44],[13,58],[53,58]],
 win:[[27,24,39,24]],ant:[[33,8]],med:[[28,56]],dock:[[46,44]],arm:[[22,36],[44,36]],franja:[[20,68,46,68]]}});
Object.assign(ESCENAS,{nave_semilla:[{q:'voz',t:'La vaina se abre como un capullo. Dentro, el puente huele a tierra mojada y a algo dulce.'},{q:'trip',t:'Capitán… creo que nos ha elegido ella a nosotros.'}]});
