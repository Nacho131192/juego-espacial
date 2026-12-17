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
