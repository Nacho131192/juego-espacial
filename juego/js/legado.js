/* La Sombra del Leviatán: mecánicas de legado entre partidas
   - Marcas de Ojo Rojo: dificultad voluntaria que multiplica el renombre
   - Pecio del caído: tu nave hundida queda en el mapa de la partida siguiente
   - Reliquias: empiezas con un arma u objeto que tuviste en otra partida
   - Astillero de legado: eliges un módulo de inicio para el carguero
   - Maestría: cada capitán gana niveles con el renombre que consigue
   - Bitácora: registro de enemigos, armas y objetos descubiertos */

/* ---------- marcas de Ojo Rojo ---------- */
const MARCAS=[
 {n:'Sin marca',d:'La travesía de siempre.'},
 {n:'Marca I',d:'Los enemigos tienen un 20% más de vida.'},
 {n:'Marca II',d:'La banda de Ojo Rojo te persigue un 25% más rápido.'},
 {n:'Marca III',d:'Los enemigos hacen un 20% más de daño.'},
 {n:'Marca IV',d:'Los precios suben un 20% y zarpas con 3 de combustible menos.'},
 {n:'Marca V',d:'Los jefes y lugartenientes tienen un 40% más de vida.'}];
const marca=()=>(P&&P.marca)||0;
/* ---------- dificultad ----------
   Capitán es el juego tal como está medido; las otras dos quitan vida y daño a los enemigos, bajan las cuotas y frenan la persecución.
   Dan el mismo renombre y los mismos trofeos: solo las marcas piden jugar en Capitán. levanta: una vez por sector, no caes. */
const DIFICULTADES={
 grumete:{n:'Grumete',d:'Enemigos flojos. Si caes, te levantas una vez por sector.',vida:.7,dano:.5,cuota:.7,pers:.65,levanta:1},
 marinero:{n:'Marinero',d:'Un respiro: pegan menos y aguantan menos.',vida:.85,dano:.75,cuota:.85,pers:.85},
 capitan:{n:'Capitán',d:'El juego como está pensado. Aquí se ganan las marcas.',vida:1,dano:1,cuota:1,pers:1}};
const DIF_K=Object.keys(DIFICULTADES),dif=()=>DIFICULTADES[P&&P.dif]||DIFICULTADES.capitan;
/* la última que se usó; quien no ha jugado nunca empieza en Marinero */
const difElegida=()=>DIFICULTADES[LEG.dif]?LEG.dif:LEG.rec&&LEG.rec.partidas>0?'capitan':'marinero';
/* «en el Cinturón…», «en la Nebulosa…» */
const enSector=(s,camp)=>{const n=campDe(camp).sectores[s-1].n;return(/^[^ ]*a$/i.test(n.split(' ')[0])?'en la ':'en el ')+n}
const multMarca=m=>1+.25*m;
/* modificadores que leen el combate, el mapa y las tiendas */
const marcaVida=()=>(marca()>=1?1.2:1)*dif().vida;
const marcaDano=()=>(marca()>=3?1.2:1)*dif().dano;
const marcaJefe=()=>marca()>=5?1.4:1;
const marcaPersecucion=()=>(marca()>=2?1.25:1)*dif().pers;
const marcaPrecio=()=>marca()>=4?1.2:1;

/* bajar la dificultad con la partida empezada (nunca subirla: las marcas se quedarían sin sentido) */
function irDificultad(){const act=DIF_K.indexOf(P.dif||'capitan');modal(`<h3>Dificultad</h3><p class="dim">Se puede bajar en cualquier momento, pero no volver a subirla en esta partida. El renombre y los trofeos no cambian.</p><div class="dif-tres">${DIF_K.map((k,i)=>`<button class="btn-dif${i===act?' on':''}" data-a="dif" data-v="${k}" ${i>act?'disabled':''}><b>${DIFICULTADES[k].n}</b><span>${DIFICULTADES[k].d}</span></button>`).join('')}</div><button class="sec" data-a="difno">Dejarla como está</button>`,
 {dif:v=>{if(DIF_K.indexOf(v)<act){P.dif=v;P.marca=0;guardar();toast('Dificultad: '+DIFICULTADES[v].n+'.')}cerrarModales();irMapa()},difno:()=>{cerrarModales();irMapa()}})}

/* ---------- maestría por capitán ---------- */
const MAES_UMBRAL=[30,80,150,250,300];
const MAES_BONUS=['+3 vida máxima','+40 créditos al zarpar y habilidad alternativa','+5% daño','+5% crítico','+8% velocidad'];
const nivelMaes=id=>{const xp=(LEG.maes||{})[id]||0;return MAES_UMBRAL.filter(u=>xp>=u).length};
function textoMaes(id){const n=nivelMaes(id),xp=(LEG.maes||{})[id]||0,sig=MAES_UMBRAL[n];
 return`MAESTRÍA ${n}/5${sig?` · ${xp}/${sig}`:''}`}

/* pantalla de fin de partida: los premios de los niveles de maestría recién ganados. La habilidad alternativa va aparte, con su icono */
function htmlMaesNueva(id,m){if(!m)return'';const[a,b]=m,k=a<2&&b>=2?habAlt(id):null,L=MAES_BONUS.slice(a,b).map((t,i)=>a+i===1&&k?'+40 créditos al zarpar':t);
 return`<span class="nota au">${CAPITANES[id].fem?'Tu capitana':'Tu capitán'} sube a maestría ${b}: ${L.join(' · ')}.</span>${k?`<div class="hab-nueva"><span class="hn-ico">${im(big(icono(icoHab(k)),30),3.4)}</span><div class="col"><span class="tag cy">HABILIDAD NUEVA</span><b>${HAB[k].n}</b><span class="nota">${HAB[k].d} Elígela en los preparativos, antes de zarpar.</span></div></div>`:''}`}

/* ---------- bitácora ---------- */
const ENOM={pir:['Bucanero','Pirata de cubierta. Ataca cuerpo a cuerpo.'],franco:['Francotirador','Apunta un segundo con un láser: sal de la línea antes de que dispare.'],granadero:['Granadero','Lanza granadas en arco. Sal del círculo antes de que caigan.'],
 bombardero:['Bombardero','Nave blindada que deja filas de minas a su paso.'],reparador:['Dron reparador','No ataca: repara a las naves cercanas. Derríbalo primero.'],
 escupidor:['Escupidor','Escupe ácido en arco y deja charcos que queman.'],excavador:['Excavador','Bajo tierra es invulnerable. Cuando el suelo tiembla, apártate.'],tir:['Tirador pirata','Dispara desde lejos. Acércate o cúbrete.'],
 bruto:['Bruto','Lento y muy resistente. Golpea fuerte.'],dron:['Dron de asalto','Rápido y frágil. Vuela sobre los obstáculos.'],
 escudero:['Escudero','Su escudo frena las balas de frente. Rodéalo o usa explosivos.'],kami:['Dron suicida','Parpadea y se lanza contra ti.'],
 cura:['Matasanos','Cura a los enemigos cercanos. Mátalo primero.'],torreta:['Torreta','Fija en el suelo. Dispara ráfagas.'],
 bug:['Bicho del enjambre','Criatura del planeta. Ataca en grupo.'],nodriza:['Nodriza','Al morir suelta larvas.'],larva:['Larva','Pequeña y muy rápida.'],
 caza:['Caza pirata','Nave ligera que embiste.'],caza2:['Caza artillero','Nave ligera que dispara a distancia.'],
 minador:['Minador','Siembra minas a su paso.'],fragata:['Fragata','Nave pesada. Dispara ráfagas.'],
 brasa:['Madre Brasa','Lugarteniente del planeta rojo.'],escarcha:['Escarcha, la Madre del Velo','Lugarteniente del planeta helado.'],
 centinela:['Corbeta Centinela','Lugarteniente de la Armada.'],ojo:['Ojo Rojo, rey pirata','Jefe del Cinturón de Kessa.'],
 reina:['La Reina del Enjambre','Jefa del segundo sector.'],acorazado:['Acorazado del Almirante','Jefe de la Frontera.']};
/* enemigos de las campañas de la Carta (la descripción de los normales es la misma que dan sus fichas en combate) */
Object.assign(ENOM,{
 /* la ruta del Leviatán */
 arponero:['Arponero','Su arpón te engancha y te arrastra hacia él. Apártate de la línea; una embestida rompe el cable.'],
 despiezador:['Despiezador','Avisa y embiste con la sierra. Apártate y golpéale mientras se recupera.'],
 gasero:['Gasero','Lanza nubes de gas que te frenan. No te quedes dentro.'],
 ballenera:['Nave ballenera','Sus arpones tiran de tu nave hacia ella.'],
 remora:['Rémora','Se te pega y te chupa la vida. Corre para quitártela de encima.'],
 cria:['Cría de leviatán','No ataca si no la atacas. Si muere, la manada se enfada.'],
 polipo:['Pólipo','Flota y suelta esporas lentas. Esquívalas.'],
 pez:['Pez del vacío','Llegan en bancos: flojos, pero muchos.'],
 tobias:['El viejo Tobías Espina','Arponero mayor de los balleneros. Lugarteniente de la ruta del Leviatán.'],
 insignia:['La insignia de Ámbar','La nave de la capitana Ámbar. Lugarteniente de la ruta del Leviatán.'],
 ojorec:['Ojo Rojo, reconstruido','Vuelve con el cuerpo remendado y ganas de cobrarse la carta. Lugarteniente de la ruta del Leviatán.'],
 ambar:['La capitana Ámbar','Jefa de la Corriente de los Ecos.'],
 contramaestre:['El Contramaestre','Jefe del Santuario de los Cantores.'],
 fauces:['Las Fauces','La factoría ballenera. Jefa de la Migración.'],
 anciano:['El Leviatán Anciano','Jefe del Cementerio. Rompe los cristales de su coraza para poder herirlo.'],
 arponcomp:['El arpón del Comprador','Un arpón de oro clavado en el corazón del Anciano. Rómpelo para liberarlo.'],
 /* el canto del Enjambre */
 zangano:['Zángano','Vuelan en grupo. Cuando marcan el suelo, caen en picado: apártate del círculo.'],
 ariete:['Ariete','De frente, su coraza para las balas. Esquiva la carga y dispárale cuando quede panza arriba.'],
 portaesporas:['Portaesporas','Deja brotes en el suelo. Rómpelos antes de que se abran en larvas.'],
 colono:['Colono infestado','Lento, pero al caer suelta dos larvas.'],
 tejedora:['Tejedora','Lanza redes que frenan y no dejan embestir. Sal de la red.'],
 nido:['Nido','Genera bichos sin parar hasta que lo rompes.'],
 langosta:['Langosta','Cazas del Enjambre: llegan en bandadas de cuatro y giran alrededor de tu nave.'],
 sacoesp:['Saco de esporas','Una mina viva: deriva hacia tu nave y revienta en una nube que frena. Revientalo de lejos.'],
 colmenaflot:['Colmena flotante','El nido del espacio: suelta langostas hasta que lo rompes.'],
 pastor:['El Pastor','Guía a los colonos infestados. Lugarteniente del canto del Enjambre.'],
 zumbadora:['La Reina Zumbadora','Lugarteniente del canto del Enjambre.'],
 incineradora:['La Incineradora','La nave que quema la cuarentena. Lugarteniente del canto del Enjambre.'],
 hiladora:['La Reina Hiladora','Jefa de las Colonias Caídas.'],
 gusano:['El Gusano de las Galerías','Jefe de las Galerías.'],
 colmenamadre:['La Colmena Madre','Jefa del último sector. Rompe los nidos de su superficie para poder herirla.'],
 corazoncolmena:['El corazón de la Colmena','Lo que late dentro de la Colmena Madre. Rómpelo y el Enjambre calla.'],
 /* el corazón del Velo */
 astilla:['Astilla','Rápida; al romperse se parte en tres astillas pequeñas.'],
 prismatico:['Prismático','Sus espejos devuelven las balas que le dan de frente. Rodéalo o usa armas de filo.'],
 lente:['Lente','Apunta (se ve la línea) y dispara un rayo concentrado. Sal de la línea.'],
 cascaron:['Cascarón','Cerrado no recibe daño. Espera a que se abra para atacarlo.'],
 fantasma:['Fantasma de la niebla','Invisible en la niebla: solo se ve de cerca o cuando ataca.'],
 crio:['Soldado del frío','Soldado de la expedición: su fusil de frío te frena.'],
 cientifico:['Científico','No ataca: recoge el botín del suelo y huye. ¡Que no escape!'],
 espina:['Espina de cristal','Mina de cristal: al acercarte se divide en tres.'],
 corbeta:['Corbeta de la expedición','Su rayo tractor frena y arrastra tu nave hacia ella.'],
 lanzaderaCi:['Lanzadera científica','Una lanzadera de la expedición: recoge los restos y huye.'],
 eco:['Eco','La sombra de un portador anterior: repite tus movimientos con retraso y dispara tu arma.'],
 corbetavenn:['La corbeta del capitán Venn','Lugarteniente del corazón del Velo.'],
 espejo:['El Espejo','Lugarteniente del corazón del Velo.'],
 vennarmadura:['Venn, en armadura de cristal','El capitán Venn vuelve con el Velo encima. Lugarteniente del corazón del Velo.'],
 faro:['El Faro','Jefe de los Bancos de niebla.'],
 coro:['El Coro','Jefe de las Salas de Cristal. Rompe sus tres cristales en el orden de su canto.'],
 archivero:['El Archivero','Guardián del Archivo y jefe del último sector. También se le puede ganar con la cabeza.'],
 /* el Arca */
 vigia:['Vigía','Autómata precursor: apunta (se ve la línea) y dispara una ráfaga. Sal de la línea.'],
 garra:['Garra','Te agarra y te lanza lejos. Que no se te acerque.'],
 selloP:['Sello precursor','Fijo: protege con un escudo a los enemigos cercanos. Rómpelo primero.'],
 granaderoP:['Granadero de Hask','Suelta ondas de anillos que empujan.'],
 heraldom:['Dron precursor','Vuela en grupo y dispara de lejos.'],
 orbe:['Orbe','Mina precursora: abre anillos de luz que hay que esquivar.'],
 fragluz:['Fragata de Hask','Carga un rayo largo (se ve la línea). Sal de la línea.'],
 cazadorC:['Cazador de la red dorada','Al servicio del Comprador: lanza una red dorada que te frena. Esquívala.'],
 navecaz:['Nave cazadora','Del Comprador: rápida, ataca en pasadas.'],
 copiaG:['Copia del Guardián','Copia de cristal del Guardián: dispara desde lejos y se rompe con poco.'],
 heraldo:['El Heraldo','Mientras quede un portal abierto, no recibe daño. Lugarteniente del Arca.'],
 ojorec2:['Ojo Rojo, con piezas precursoras','La última vez que se cruza en tu camino. Lugarteniente del Arca.'],
 haskarm:['Hask, con armadura precursora','El Almirante, a pie y blindado. Lugarteniente del Arca.'],
 insigniaH:['La nave insignia de Hask','Jefa de la Antesala.'],
 cazadorJ:['El Cazador del Comprador','Jefe de los Anillos.'],
 guardianF:['El Guardián del Arca','Jefe del Corazón del Arca.'],
 guardianP:['El Guardián, ante la puerta','La última defensa del Arca.']});
/* cómo se agrupan en la bitácora: por la campaña donde salen (los de la primera salen en todas) */
const GRUPOS_EN=[['ojorojo','La Carta del Vacío · en todas las rutas',['pir','tir','bruto','dron','escudero','kami','cura','torreta','franco','granadero','escupidor','excavador','bug','nodriza','larva','caza','caza2','fragata','minador','bombardero','reparador','brasa','escarcha','centinela','ojo','reina','acorazado']],
 ['leviatan','La ruta del Leviatán',['arponero','despiezador','gasero','remora','cria','polipo','pez','ballenera','tobias','insignia','ojorec','ambar','contramaestre','fauces','anciano','arponcomp']],
 ['enjambre','El canto del Enjambre',['zangano','ariete','portaesporas','colono','tejedora','nido','langosta','sacoesp','colmenaflot','pastor','zumbadora','incineradora','hiladora','gusano','colmenamadre','corazoncolmena']],
 ['velo','El corazón del Velo',['astilla','prismatico','lente','cascaron','fantasma','crio','cientifico','espina','corbeta','lanzaderaCi','eco','corbetavenn','espejo','vennarmadura','faro','coro','archivero']],
 ['arca','El Arca',['vigia','garra','selloP','granaderoP','heraldom','orbe','fragluz','cazadorC','navecaz','copiaG','heraldo','ojorec2','haskarm','insigniaH','cazadorJ','guardianF','guardianP']]];
function bit(){LEG.bit=LEG.bit||{en:{},armas:[],objetos:[]};return LEG.bit}
/* los que huyen al caer (HUYEN, en transicion.js) no son bajas: se anotan como vencidos */
function anotarBaja(k){if(!ENOM[k])return;const b=bit();if(typeof HUYEN!=='undefined'&&HUYEN.includes(k)){b.venc=b.venc||{};b.venc[k]=(b.venc[k]||0)+1}else b.en[k]=(b.en[k]||0)+1}
/* el equipo que llevas queda registrado: sirve para la bitácora y como reserva de reliquias */
function anotarEquipo(){if(!P)return;const b=bit();
 for(const a of P.cap.armas)if(!b.armas.includes(a.id))b.armas.push(a.id);
 for(const o of P.cap.objetos)if(!b.objetos.includes(o))b.objetos.push(o)}

/* ---------- preparativos antes de zarpar ---------- */
const MODULOS={torreta:{n:'Torreta lateral',d:'Empiezas con una torreta automática.',ap:P=>P.nave.up.torretas=1},
 escudo:{n:'Escudo deflector',d:'Empiezas con el escudo de la nave.',ap:P=>P.nave.up.escudo=1},
 blindaje:{n:'Placas de blindaje',d:'Empiezas con +15 casco.',ap:P=>P.nave.up.blindaje=1},
 motor:{n:'Postquemador',d:'Motor mejorado: más velocidad y la persecución avanza más despacio.',ap:P=>P.nave.up.motor=2}};
const huecosReliquia=()=>(LEG.mej.includes('reliquia')?1:0)+(LEG.mej.includes('reliquia2')?1:0);
const habAlt=id=>Object.keys(HAB).find(k=>HAB[k].cap===id);
const habAltLibre=id=>!!habAlt(id)&&nivelMaes(id)>=2;
const hayPreparativos=()=>(LEG.legend||[]).length>0||habAltLibre(selCap)||retosDisponibles()||((LEG.marcaMax||0)>0&&difElegida()==='capitan')||(huecosReliquia()>0&&(bit().armas.length+bit().objetos.length)>0)||LEG.mej.includes('astillero');
let PREP={marca:0,reliq:[],modulo:null,reto:null,hab:null,leg:null};
/* preparativos: lista de despegue a la izquierda y, a la derecha, las opciones del bloque elegido */
let prepSec=null;
function irPreparativos(){escena='titulo';const mm=difElegida()==='capitan'?LEG.marcaMax||0:0,hr=huecosReliquia(),b=bit(),C2=CAPITANES[selCap];
 PREP.marca=Math.min(PREP.marca,mm);if(!LEG.mej.includes('astillero'))PREP.modulo=null;
 const pool=[...b.armas.filter(id=>ARMAS[id]).map(id=>({k:'arma',id})),...b.objetos.filter(id=>OBJETOS[id]).map(id=>({k:'obj',id}))];
 const sel=x=>PREP.reliq.some(r=>r.k===x.k&&r.id===x.id);
 const legs=(LEG.legend||[]).filter(id=>TRIPS[id]);if(PREP.leg&&!legs.includes(PREP.leg))PREP.leg=null;
 const hechos=LEG.retos||[],alt=habAlt(selCap);if(!habAltLibre(selCap)||(PREP.hab&&PREP.hab!==alt))PREP.hab=null;
 const mult=i=>'×'+multMarca(i).toFixed(2).replace('.',',');
 const opc=(a,v,on,cab,txt,pie='',img='',dis=false)=>`<button class="opcion${on?' on':''}" data-a="${a}" data-v="${v}" ${dis?'disabled':''}>${img}<span class="jt">${cab}</span><span class="txt">${txt}</span>${pie?`<span class="lbl">${pie}</span>`:''}</button>`;
 /* bloques disponibles: [clave, nombre, configurado, valor, explicación, opciones, columnas] */
 const S=[];
 if(habAltLibre(selCap)){const h=PREP.hab||C2.hab;S.push(['hab','Habilidad activa',!!PREP.hab,HAB[h].n,'Tu capitán domina una habilidad alternativa. Elige cuál llevas a esta partida.',
  [C2.hab,alt].map(k=>opc('hab',k,h===k,HAB[k].n,HAB[k].d,'Recarga '+HAB[k].cd+' s',im(big(icono(icoHab(k)),30),4.6))).join(''),2])}
 if(legs.length)S.push(['leg','Legendario a bordo',!!PREP.leg,PREP.leg?TRIPS[PREP.leg].n:'Nadie','Uno por partida. Empieza en nivel 3 con las dos ramas de su rol.',
  legs.map(id=>{const T2=TRIPS[id];return opc('leg',id,PREP.leg===id,T2.n,T2.d,ROLES[T2.rol].n,im(retratoTripId(id,76)))}).join(''),Math.min(3,legs.length)]);
 if(mm)S.push(['marca','Marca de Ojo Rojo',PREP.marca>0,MARCAS[PREP.marca].n+' · renombre '+mult(PREP.marca),'Más peligro, más renombre al final. Cada marca suma su efecto al de las anteriores.',
  MARCAS.slice(0,mm+1).map((m,i)=>opc('marca',i,PREP.marca===i,m.n,i>1?'Lo anterior, y '+m.d.charAt(0).toLowerCase()+m.d.slice(1):m.d,'Renombre '+mult(i))).join(''),Math.min(4,mm+1)]);
 if(LEG.mej.includes('astillero'))S.push(['mod','Astillero de legado',!!PREP.modulo,PREP.modulo?MODULOS[PREP.modulo].n:'Ninguno','Un módulo de serie para el carguero. Púlsalo otra vez para quitarlo.',
  Object.entries(MODULOS).map(([id,m])=>opc('mod',id,PREP.modulo===id,m.n,m.d)).join(''),2]);
 if(hr&&pool.length)S.push(['reliq','Reliquias de familia',PREP.reliq.length>0,PREP.reliq.length+' de '+hr+' elegidas','Armas y objetos que tuviste en otras partidas. Puedes llevar '+(hr>1?hr+' reliquias.':'una reliquia.'),
  pool.map((x,i)=>{const A=x.k==='arma'?ARMAS[x.id]:OBJETOS[x.id],on=sel(x);return opc('rel',i,on,A.n,x.k==='arma'?'Arma':'Objeto','',im(big(icono(A.icono),40)),!on&&PREP.reliq.length>=hr)}).join(''),4]);
 if(retosDisponibles())S.push(['reto','Condiciones',!!PREP.reto,PREP.reto?RETOS[PREP.reto].n:'Ninguna','Opcional. Llega al último sector con una condición para ganar '+PREMIO_RETO+' de renombre la primera vez. Púlsala otra vez para quitarla.',
  Object.entries(RETOS).map(([id,r])=>opc('reto',id,PREP.reto===id,r.n,r.d,hechos.includes(id)?'Superada':'+'+PREMIO_RETO+' renombre')).join(''),2]);
 if(!S.some(x=>x[0]===prepSec))prepSec=S.length?S[0][0]:null;
 const act=S.find(x=>x[0]===prepSec);
 const resumen=[PREP.hab?HAB[PREP.hab].n:'',PREP.leg?TRIPS[PREP.leg].n+' a bordo':'',PREP.marca?MARCAS[PREP.marca].n:'',PREP.modulo?MODULOS[PREP.modulo].n.toLowerCase():'',
  ...PREP.reliq.map(r=>(r.k==='arma'?ARMAS[r.id]:OBJETOS[r.id]).n.toLowerCase()),PREP.reto?RETOS[PREP.reto].n.toLowerCase():''].filter(Boolean);
 render(`<div class="np prep k">${cabNueva(3,C2.n+' · '+SHIPS.find(s=>s.id===selNave).n)}
  <div class="lista chapa rem"><div class="tit"><span class="lbl">Lista de despegue</span><span class="lbl">Todo opcional</span></div>
   ${S.map(([k,n,on,v],i)=>`<button class="tecla${k===prepSec?' on':''}" data-a="sec" data-v="${k}"><span class="led${on?' on':''}"></span><span class="col"><span>${n}</span><span class="lbl val">${v}</span></span><span class="k2">${i+1}</span></button>`).join('')}
   <div class="rejilla" style="margin-top:auto"></div></div>
  <div class="detalle bisel"><div class="crt">${act?`<div class="tit"><span class="lbl fo">${S.indexOf(act)+1} · ${act[1]}</span></div><p>${act[4]}</p>
   <div class="opciones-prep" style="grid-template-columns:repeat(${act[6]},minmax(0,1fr))">${act[5]}</div>`:'<p>Nada que preparar todavía.</p>'}
   <div class="resumen"><span class="lbl">Zarpas con</span><span class="txt">${resumen.length?resumen.join(' · '):'la travesía de siempre'}</span><span class="lbl fo">Renombre ${mult(PREP.marca)}</span></div></div></div>
  <div class="pie chapa rem"><button class="tecla" data-a="atras" style="width:12.5cqw"><span class="led"></span>Atrás<span class="k2">Esc</span></button><div class="rejilla"></div>
   <button class="tecla on" data-a="zarpar" style="width:23.4cqw"><span class="led on"></span>Zarpar con ${C2.n}<span class="k2">Intro</span></button></div></div>`,
  {sec:v=>{prepSec=v;irPreparativos()},marca:v=>{PREP.marca=+v;irPreparativos()},leg:v=>{PREP.leg=PREP.leg===v?null:v;irPreparativos()},reto:v=>{PREP.reto=PREP.reto===v?null:v;irPreparativos()},hab:v=>{PREP.hab=v===C2.hab?null:v;irPreparativos()},mod:v=>{PREP.modulo=PREP.modulo===v?null:v;irPreparativos()},
   rel:v=>{const x=pool[+v];if(sel(x))PREP.reliq=PREP.reliq.filter(r=>!(r.k===x.k&&r.id===x.id));else if(PREP.reliq.length<hr)PREP.reliq.push(x);irPreparativos()},
   atras:()=>irNueva(2),zarpar:()=>zarparCon(PREP)},()=>irNueva(2))}
/* la campaña es la cara de la carta elegida al empezar (si está encendida); si no, la de Ojo Rojo */
const campanaElegida=()=>{const c=cartaAbierta()&&CAMPANAS[selCamp];return c&&estadoCara(c).ok&&CAMP_DATOS[c.id]?c.id:CAMPANA};
function zarparCon(prep){if(!naveLibre(selNave))selNave='mula';nuevaPartida(selCap,selNave,{...prep,dif:difElegida(),campana:campanaElegida()});prepararPartida();nota('Zarpas desde la estación libre del '+secDe(1).n+'.');if(secDe(1).aviso)nota(secDe(1).aviso);
 if(P.marca)nota(MARCAS[P.marca].n+' '+pers().de+': la travesía será más dura.');if(P.reto)nota('Condición: '+RETOS[P.reto].n.toLowerCase()+'.');if(P.caido)nota('Corre el rumor de que los restos de tu nave anterior siguen a la deriva '+enSector(P.caido.sector)+'.');
 sfx('salto');/* si la campaña tiene cinemática de apertura (cineInicio), sustituye a su escena de diálogo de inicio */
 const empezar=()=>{irMapa();const sigue=()=>verCapitulo(()=>toast('Partida guardada automáticamente en cada salto.')),ci=campActual().cineInicio,dial=()=>charla(escId('inicio'),sigue);ci?cinematica(ci,sigue,dial):dial()};if(!LEG.prologo){escena='mapa';pintarMapa();ofrecerPrologo(empezar)}else empezar()}

/* se llama al final de nuevaPartida: aplica maestría, marca, módulo, reliquias y pecio pendiente */
function aplicarLegado(P,prep={}){const n=nivelMaes(P.cap.id),st=P.cap.st;
 if(n>=1){P.cap.vidaMax+=3;P.cap.vida=P.cap.vidaMax}if(n>=2)P.rec.cr+=40;if(n>=3)st.dano+=.05;if(n>=4)st.crit+=.05;if(n>=5)st.velP+=.08;
 P.dif=DIFICULTADES[prep.dif]?prep.dif:'capitan';P.marca=P.dif==='capitan'?Math.min(prep.marca||0,LEG.marcaMax||0):0;if(P.marca>=4)P.rec.combustible=Math.max(2,P.rec.combustible-3);
 if(prep.modulo&&MODULOS[prep.modulo]&&LEG.mej.includes('astillero')){MODULOS[prep.modulo].ap(P);P.nave.casco=cascoMax(P)}
 for(const r of(prep.reliq||[]).slice(0,huecosReliquia())){
  if(r.k==='arma'&&ARMAS[r.id]){const ya=P.cap.armas.find(a=>a.id===r.id);if(ya)ya.t=Math.min(3,ya.t+1);else if(P.cap.armas.length<capArmas(P))P.cap.armas.push({id:r.id,t:1})}
  else if(r.k==='obj'&&OBJETOS[r.id]&&!P.cap.objetos.includes(r.id))P.cap.objetos.push(r.id)}
 if(prep.reto&&retosDisponibles())aplicarReto(P,prep.reto);
 if(prep.hab&&HAB[prep.hab]&&HAB[prep.hab].cap===P.cap.id&&habAltLibre(P.cap.id))P.hab=prep.hab;
 /* el pecio del caído espera en la campaña donde cayó */
 if(LEG.caido&&(LEG.caido.campana||CAMPANA)===(P.campana||CAMPANA)){P.caido=LEG.caido;LEG.caido=null}else P.caido=null;guardarLegado()}

/* ---------- pecio del caído ---------- */
/* al generar un sector, si tu nave anterior se hundió en él, sus restos aparecen en mitad del mapa */
function colocarCaido(M,s){if(!P||!P.caido||P.caido.sector!==s)return;
 const cand=M.nodos.filter(q=>q.col>=2&&q.col<=5&&['mercante','pecio','planeta','evento','tormenta'].includes(q.tipo));if(cand.length)pick(cand).tipo='caido'}
function llegadaCaido(n,av){const k=P.caido;
 if(!k){nodoOpciones(n,av,'RESTOS','#9aa6b2','Restos saqueados','Alguien ha llegado antes: solo quedan placas sueltas.',[{t:'Seguir el viaje',ef:()=>'Sigues tu rumbo.'}],ICONOS_MAPA&&ICONOS_MAPA.caido);return}
 const cosa=k.cosa?(k.cosa.k==='arma'?ARMAS[k.cosa.id]:OBJETOS[k.cosa.id]):null;
 nodoOpciones(n,av,'TU NAVE HUNDIDA','#c8a860','Restos de '+k.cap,'Reconoces el casco: es la nave de '+k.cap+', hundida en tu viaje anterior. Las bodegas siguen selladas.'+(cosa?' Dentro se adivina: '+cosa.n.toLowerCase()+'.':''),[
  {t:'Recuperar el botín',ef:()=>{dar(P,{cr:k.cr,chatarra:k.chatarra,piezas:k.piezas});let extra='';
    if(k.cosa&&k.cosa.k==='arma'&&ARMAS[k.cosa.id]){const ya=P.cap.armas.find(a=>a.id===k.cosa.id);if(ya){ya.t=Math.min(3,ya.t+1);extra=' El arma se fusiona con la tuya.'}else if(P.cap.armas.length<capArmas(P)){P.cap.armas.push({id:k.cosa.id,t:k.cosa.t||1});extra=' Recuperas '+ARMAS[k.cosa.id].n.toLowerCase()+'.'}else{const v=Math.round(ARMAS[k.cosa.id].precio/2);dar(P,{cr:v});extra=' No tienes hueco para el arma y la vendes por '+v+' CR.'}}
    else if(k.cosa&&OBJETOS[k.cosa.id]){if(!P.cap.objetos.includes(k.cosa.id)){P.cap.objetos.push(k.cosa.id);extra=' Recuperas '+OBJETOS[k.cosa.id].n.toLowerCase()+'.'}}
    P.caido=null;moral(P,5);return'Rescatas '+k.cr+' CR, '+k.chatarra+' chatarra y '+k.piezas+' piezas.'+extra}},
  {t:'Dejar que descanse (+15 moral)',ef:()=>{P.caido=null;moral(P,15);return'Guardáis un minuto de silencio. La tripulación lo agradece.'}}],ICONOS_MAPA&&ICONOS_MAPA.caido)}

/* ---------- al terminar una partida ---------- */
function legadoFin(victoria,ren){
 anotarEquipo();guardarVeteranos();
 LEG.maes=LEG.maes||{};const m0=nivelMaes(P.cap.id);LEG.maes[P.cap.id]=(LEG.maes[P.cap.id]||0)+ren;const m1=nivelMaes(P.cap.id);P.maesNueva=m1>m0?[m0,m1]:null;
 /* llegar al último sector con la marca más alta desbloquea la siguiente */
 let nueva=null;if(P.dif===undefined||P.dif==='capitan')if((victoria||ultimoSector())&&(P.marca||0)>=(LEG.marcaMax||0)&&(LEG.marcaMax||0)<5){LEG.marcaMax=(LEG.marcaMax||0)+1;nueva=MARCAS[LEG.marcaMax].n}
 if(victoria)LEG.caido=null;
 else{const r=P.rec,eq=[...P.cap.armas.map(a=>({k:'arma',id:a.id,t:a.t})),...P.cap.objetos.map(id=>({k:'obj',id}))];
  LEG.caido={sector:P.sector,campana:P.campana||CAMPANA,cap:CAPITANES[P.cap.id].n,cr:Math.round(r.cr*.5),chatarra:Math.round(r.chatarra*.5),piezas:Math.round(r.piezas*.5),cosa:eq.length?pick(eq):null}}
 return nueva}

/* ---------- pantalla de la bitácora ---------- */
function irBitacora(tab='en'){escena='titulo';const b=bit();
 const caja=(c,ok)=>ok?im(big(c,40),4):`<div style="width:4cqw;height:4cqw;display:grid;place-items:center;background:#06080b;border:.15cqw solid #030405" class="dim">?</div>`;
 let body='';
 if(tab==='en'){const ks=Object.keys(ENOM),tipo=k=>ENEM[k]&&ENEM[k].jefe?(ENEM[k].lug?'LUGARTENIENTE':'JEFE'):'';
  const venc=b.venc||{},visto=k=>b.en[k]||venc[k];
  const ficha=k=>{const vb=b.en[k]||0,vv=venc[k]||0,v=vb+vv,s=spr[k]&&spr[k][0],t=tipo(k);
   return`<div class="item${t?' jefe':''}">${caja(s,v&&s)}<div class="col" style="gap:.1cqw"><b>${v?ENOM[k][0]:'???'}</b><span class="nota">${v?ENOM[k][1]:t?'Aún no te has enfrentado a él.':'Aún no te has cruzado con él.'}</span></div><span class="col" style="gap:.1cqw;align-items:flex-end">${t?`<span class="tag" style="color:${t==='JEFE'?'var(--rojo)':'var(--f)'}">${t}</span>`:''}<span class="tag">${vb?vb+(vb===1?' BAJA':' BAJAS'):vv?(vv===1?'VENCIDO':'VENCIDO '+vv+' VECES'):''}</span></span></div>`};
  body=`<span class="nota">${ks.filter(visto).length} de ${ks.length} descubiertos.</span>${GRUPOS_EN.map(([id,n,g])=>`<div class="grupo-en"><span class="tag au">${n.toUpperCase()}</span><span class="tag">${g.filter(visto).length} / ${g.length}</span></div><div class="grid g3">${g.map(ficha).join('')}</div>`).join('')}`}
 else if(tab==='armas'){const ks=Object.keys(ARMAS);body=`<span class="nota">${ks.filter(k=>b.armas.includes(k)).length} de ${ks.length} descubiertas.</span><div class="grid g3">${ks.map(k=>{const A=ARMAS[k],ok=b.armas.includes(k);
   return`<div class="item">${caja(icono(A.icono),ok)}<div class="col" style="gap:.1cqw"><b>${ok?A.n:'???'}</b>${ok?etiq(k)+`<span class="nota">${A.d}</span>`:'<span class="nota">Aún no la has tenido.</span>'}</div><span></span></div>`}).join('')}</div>`}
 else if(tab==='hist')body=htmlHistorias();
 else{const ks=Object.keys(OBJETOS);body=`<span class="nota">${ks.filter(k=>b.objetos.includes(k)).length} de ${ks.length} descubiertos.</span><div class="grid g3">${ks.map(k=>{const O=OBJETOS[k],ok=b.objetos.includes(k);
   return`<div class="item">${caja(icono(O.icono),ok)}<div class="col" style="gap:.1cqw"><b>${ok?O.n:'???'}</b><span class="nota">${ok?O.d:'Aún no lo has tenido.'}</span></div><span></span></div>`}).join('')}</div>`}
 const T={en:'Enemigos',armas:'Armas',obj:'Objetos',hist:'Historias'};
 render(`<div class="vista" style="padding-top:2cqw"><div class="cab"><div><span class="tag">REGISTRO DE TODAS TUS PARTIDAS</span><h2>Bitácora</h2></div><button data-a="volver">Volver</button></div>
  <div class="tabs">${Object.entries(T).map(([k,n])=>`<button data-a="tab" data-v="${k}" class="${tab===k?'on':''}">${n}</button>`).join('')}</div><div class="cuerpo col">${body}</div></div>`,
  {volver:irTitulo,tab:v=>irBitacora(v),arco:repasarCapitulo},irTitulo)}

/* ---------- tripulantes veteranos ---------- */
/* quien sobrevive a una travesía larga (sector 2 o más, nivel 2 o más) puede volver a aparecer en las estaciones */
function guardarVeteranos(){if(!(P.sector>=2))return;LEG.vet=LEG.vet||[];
 for(const c of P.trip){if(c.nv<2||!TRIPS[c.id]||esLeg(c))continue;const v={id:c.id,n:c.n,nv:c.nv,rama:c.rama||null,cap:CAPITANES[P.cap.id].n};
  const i=LEG.vet.findIndex(x=>x.id===c.id);if(i>=0){if(LEG.vet[i].nv<=c.nv)LEG.vet[i]=v}else LEG.vet.push(v)}
 LEG.vet.sort((a,b)=>b.nv-a.nv);LEG.vet=LEG.vet.slice(0,6)}
/* una estación de cada dos ofrece a un veterano que no esté ya a bordo */
function vetPara(P){const lib=(LEG.vet||[]).filter(v=>!P.trip.some(c=>c.id===v.id));return lib.length&&Math.random()<.5?pick(lib).id:null}
const precioVet=v=>Math.round(TRIPS[v.id].precio*(1+.4*v.nv)*precioMod(P));
function fichaVet(n,lib){const v=(LEG.vet||[]).find(x=>x.id===n.vet);if(!v||P.trip.some(c=>c.id===v.id))return'';const T2=TRIPS[v.id],R2=ROLES[T2.rol],pr=precioVet(v),rama=v.rama&&R2.ramas.find(x=>x.id===v.rama);
 return`<div class="item" style="box-shadow:inset 0 0 0 .12cqw var(--metal2),inset .25cqw 0 0 var(--ac)">${im(retratoTripId(v.id,64),6)}<div class="col" style="gap:.1cqw"><b style="color:${R2.col}">${T2.n}</b><span class="tag au">VETERANO · NIVEL ${v.nv}${rama?' · '+rama.n.toUpperCase():''}</span><span class="nota">Navegó con ${v.cap}. Vuelve con toda su experiencia.</span></div><button data-a="contratarVet" ${lib<=0||P.rec.cr<pr?'disabled':''}>${pr} CR</button></div>`}
function contratarVet(n){const v=(LEG.vet||[]).find(x=>x.id===n.vet);if(!v||P.trip.length>=capTrip(P))return false;const pr=precioVet(v);if(P.rec.cr<pr)return false;
 P.rec.cr-=pr;const c=nuevoTrip(P,v.id,85);c.nv=v.nv;c.rama=v.rama;registrarTrip(c);n.vet=null;nota(c.n+', veterano de nivel '+c.nv+', vuelve a embarcar.');return true}

/* ---------- partidas con condiciones ---------- */
/* se elige una en los preparativos; llegar al último sector con ella da 80 de renombre la primera vez */
const RETOS={
 acero:{n:'Solo acero',d:'Zarpas con el sable y las tiendas solo venden armas de filo.'},
 sinmercado:{n:'Sin mercado',d:'Las estaciones no venden armas ni objetos: solo tienes lo que saques del botín.'},
 solitario:{n:'Lobo solitario',d:'Zarpas sin tripulación y no puedes contratar a nadie.'},
 sinblanca:{n:'Sin blanca',d:'Zarpas sin créditos, sin chatarra y sin piezas.'}};
const PREMIO_RETO=80;
const reto=()=>(P&&P.reto)||null;
const retosDisponibles=()=>(LEG.rec.partidas||0)>=1;
function aplicarReto(P,id){if(!RETOS[id])return;P.reto=id;
 if(id==='acero')P.cap.armas=[{id:'sable',t:1}];
 if(id==='solitario')P.trip=[];
 if(id==='sinblanca'){P.rec.cr=0;P.rec.chatarra=0;P.rec.piezas=0}}
/* filtra el surtido de una estación según el reto */
function surtidoReto(s){if(reto()==='sinmercado')return[];if(reto()==='acero')s=s.filter(it=>it.k!=='arma'||(ARMAS[it.id].et||[]).includes('filo'));return s.filter((it,i)=>s.findIndex(o=>o.k===it.k&&o.id===it.id)===i)}
function retoFin(victoria){const id=P.reto;if(!id||!(victoria||ultimoSector()))return null;LEG.retos=LEG.retos||[];if(LEG.retos.includes(id))return null;
 LEG.retos.push(id);LEG.renombre+=PREMIO_RETO;LEG.total+=PREMIO_RETO;return RETOS[id].n}
