/* La Sombra del Leviatán: arcos personales de los capitanes (docs/historia.md §6)
   Cada capitán tiene tres capítulos que se desbloquean con su maestría (niveles 1, 3 y 5) y se ven al empezar
   la siguiente partida con él, uno por partida. Con la maestría 5 y los tres capítulos vistos, puede salir en el
   mapa su evento personal: una decisión que se guarda en el legado (LEG.arcos[id].fin) y deja el final abierto
   para enlazarlo con campañas futuras. Los capítulos vistos se pueden repasar en la bitácora. */
const ARCOS={
 varo:{n:'El hombre sin pasado',cap:[
  {nv:1,t:'Un cristal conocido',lin:[{q:'voz',t:'Esa noche, Varo no puede dormir. Saca la Carta del Vacío y la mira a la luz de la consola.'},{q:'cap',t:'Qué raro… Juraría que ya la había tenido en las manos. Antes de Puerto Garfio. Antes de todo.'}]},
  {nv:3,t:'El viejo de la taberna',lin:[{q:'voz',t:'En una taberna del Cinturón, un viejo minero se queda mirando a Varo como si viera un fantasma.'},{q:'voz',t:'«Tú ya pasaste por aquí, hace veinte años. Con un cristal igual a ese. No has envejecido ni un día».'},{q:'cap',t:'Me confunde con otro, abuelo. Yo nunca había estado en Kessa.'}]},
  {nv:5,t:'La marca',lin:[{q:'voz',t:'Entre las marcas grabadas en la carta hay una que Varo conoce demasiado bien: la misma forma que la cicatriz de su mano.'},{q:'cap',t:'No es posible. Esta cicatriz la tengo desde que tengo memoria. …Desde que tengo memoria.'}]}],
  ev:{t:'Una baliza con tu voz',d:'Una baliza antigua emite en bucle. La voz es la tuya, más cansada: «Si oigo esto, es que he vuelto a empezar».',op:[
   {t:'Escuchar el mensaje entero',r:'La grabación se corta entre ruido: «…no la lleves al Arca… no otra vez…». Te llevas la baliza.',ef:P=>dar(P,{artefactos:1})},
   {t:'Borrarlo sin escucharlo',r:'Apagas la baliza. Hay preguntas que es mejor no hacer. La tripulación te mira con respeto.',ef:P=>moral(P,10)}]}},
 nera:{n:'La Viuda Roja',cap:[
  {nv:1,t:'La única superviviente',lin:[{q:'cap',t:'Mi primera nave se llamaba la Viuda Roja. La hundieron en Kessa con toda mi tripulación dentro. Yo salí en una cápsula.'},{q:'cap',t:'Algún día encontraré a quien dio la orden.'}]},
  {nv:3,t:'Bandera falsa',lin:[{q:'voz',t:'Entre la chatarra de un pecio, Nera encuentra una placa del casco de la Viuda Roja.'},{q:'cap',t:'Impactos de cañón de la Armada… pero la pintura de encima es pirata. Nos atacaron con bandera falsa.'}]},
  {nv:5,t:'Un encargo pagado',lin:[{q:'voz',t:'Un viejo artillero de la Hermandad, borracho, lo confiesa por fin: fue un encargo pagado, y pagado muy bien.'},{q:'cap',t:'¿Por quién?'},{q:'voz',t:'«Nadie le vio la cara. Lo llamábamos el Comprador».'}]}],
  ev:{t:'El pecio de la Viuda Roja',d:'Por fin la encuentras: la Viuda Roja flota partida en dos, con el mascarón de proa intacto.',op:[
   {t:'Recuperar el mascarón',r:'Lo cuelgas en el puente. Nera no dice nada en todo el día. (+45 repuestos)',ef:P=>dar(P,{repuestos:45})},
   {t:'Hundirla del todo y pasar página',r:'La Viuda Roja desaparece en el vacío. «Ya no me debéis nada», susurra Nera. La tripulación brinda por los caídos.',ef:P=>moral(P,15)}]}},
 ilse:{n:'La deuda',cap:[
  {nv:1,t:'La factura',lin:[{q:'voz',t:'Llega un mensaje cifrado del Gremio: «Deuda pendiente de Ilse: diez mil créditos. Intereses al día».'},{q:'cap',t:'Diez mil… El mes pasado eran ocho. Esta gente cobra intereses por respirar.'}]},
  {nv:3,t:'Deuda vendida',lin:[{q:'cap',t:'Mi deuda era con Madre Okoro, la vieja reina del contrabando. Ella me enseñó el oficio.'},{q:'cap',t:'Pero Okoro se la vendió a otra. Ahora le debo a la dueña de la Fortuna. Y esa no perdona.'}]},
  {nv:5,t:'La oferta',lin:[{q:'duena',t:'Ilse, cariño. Te perdono la deuda entera… si me traes ese cristal tan bonito que lleva tu capitán.'},{q:'cap',t:'Yo soy la capitana. Y el cristal no está en venta.'},{q:'duena',t:'Todo está en venta. Ya lo verás.'}]}],
  ev:{t:'La cobradora',d:'Una cobradora del Gremio se engancha a tu casco. Trae la cuenta de Ilse, y no viene sola.',op:[
   {t:'Pagar una parte (100 créditos)',si:P=>P.rec.cr>=100,r:'La cobradora apunta el pago. La deuda baja… y vuelve a subir con los intereses. Pero hoy te dejan en paz.',ef:P=>{dar(P,{cr:-100});moral(P,5)}},
   {t:'Huir otra vez',r:'Ilse acelera antes de que acaben de engancharse. La deuda seguirá ahí. Como siempre. (−1 combustible)',ef:P=>dar(P,{combustible:-1})}]}},
 marrow:{n:'Órdenes de arriba',cap:[
  {nv:1,t:'Una voz conocida',lin:[{q:'voz',t:'Por la radio se cuela una transmisión de la Armada. Doc Marrow se queda quieto.'},{q:'cap',t:'Hask. Le saqué dos balas del hombro hace treinta años. Entonces todavía era un buen hombre.'}]},
  {nv:3,t:'La operación',lin:[{q:'cap',t:'Una vez operé a un almirante del alto mando. Le implanté algo que no salía en ningún manual.'},{q:'cap',t:'No era tecnología nuestra. Brillaba igual que tu carta.'}]},
  {nv:5,t:'Un aviso',lin:[{q:'almirante',t:'Sigues vivo, viejo carnicero. Escúchame bien: ellos también lo saben.'},{q:'cap',t:'¿Quiénes son «ellos», Hask?'},{q:'voz',t:'La transmisión se corta. Doc no vuelve a nombrarlo en toda la noche.'}]}],
  ev:{t:'El expediente',d:'Un dron médico de la Armada vaga a la deriva. Guarda los expedientes de todos los cirujanos de la flota, también el de Doc Marrow.',op:[
   {t:'Leer el expediente del alto mando',r:'Casi todo está tachado. Solo se lee una línea: «Implante de origen desconocido. No informar». La Armada no tardará en echarlo de menos.',ef:P=>{dar(P,{artefactos:1});cambiaRep(P,'armada',-10)}},
   {t:'Borrar el expediente de Doc',r:'Doc Marrow deja de existir para la Armada. Por primera vez en años, duerme tranquilo.',ef:P=>moral(P,10)}]}},
 hessel:{n:'Piezas ajenas',cap:[
  {nv:1,t:'Un zumbido',lin:[{q:'voz',t:'Cuando Hessel se acerca a la Carta del Vacío, sus implantes zumban.'},{q:'cap',t:'Ni me mires. A mí tampoco me hace gracia. Estas piezas no las elegí yo.'}]},
  {nv:3,t:'La misma mano',lin:[{q:'cap',t:'Los restos del ojo de Ojo Rojo… Mira las soldaduras. Son las mismas que las mías.'},{q:'cap',t:'Al mismo cirujano. Nos montó al mismo cirujano. Y yo sé quién le pagaba.'}]},
  {nv:5,t:'El propietario',lin:[{q:'comprador',t:'Hessel. Tus piezas son mías. Las pagué yo.'},{q:'comprador',t:'Algún día vendré a recogerlas.'},{q:'cap',t:'Ven cuando quieras. Te las devolveré de una en una.'}]}],
  ev:{t:'La clínica del Cinturón',d:'Un cirujano clandestino dice que puede arrancarle a Hessel el chip de rastreo del Comprador. No promete que salga bien.',op:[
   {t:'Arrancar el chip (−6 vida)',r:'Duele como mil demonios. El chip, todavía caliente, guarda una ruta que no sabes leer.',ef:P=>{P.cap.vida=Math.max(1,P.cap.vida-6);dar(P,{artefactos:1})}},
   {t:'Dejarlo donde está',r:'Hessel se encoge de hombros. «Que mire. Así sabrá dónde encontrarme». Vendes el diagnóstico. (+40 créditos)',ef:P=>dar(P,{cr:40})}]}},
 okoro:{n:'La partida pendiente',cap:[
  {nv:1,t:'Las rutas viejas',lin:[{q:'cap',t:'Estas rutas de contrabando las tracé yo, hijo. Antes de que el Gremio se llenara de contables.'},{q:'cap',t:'Todo el que pasa por aquí me debe algo. Aunque no lo sepa.'}]},
  {nv:3,t:'La aprendiz',lin:[{q:'cap',t:'La dueña de la Fortuna fue mi aprendiz. La mejor que tuve.'},{q:'cap',t:'Le enseñé a hacer trampas. Y luego me las hizo a mí: se quedó con mis rutas y con mi mesa.'}]},
  {nv:5,t:'La invitación',lin:[{q:'duena',t:'Madre. Una partida, tú y yo, como en los viejos tiempos. Tus rutas contra mi casino.'},{q:'cap',t:'Sigues sin saber perder, niña.'},{q:'duena',t:'Y tú sigues sin saber retirarte.'}]}],
  ev:{t:'La partida pendiente',d:'La dueña de la Fortuna te espera en su mesa. Madre Okoro se pone su mejor collar.',op:[
   {t:'Jugar la partida (50 créditos)',si:P=>P.rec.cr>=50,r:'',ef:P=>{dar(P,{cr:-50});if(Math.random()<.5){dar(P,{cr:150});return'Okoro gana la mano con una sonrisa. La dueña no la pierde: sabe que habrá revancha. (+150 créditos)'}return'La dueña gana. Okoro se ríe por primera vez en años. «Por fin aprendiste».'}},
   {t:'Levantarse de la mesa',r:'Okoro tira las cartas boca arriba: tenía la mano ganadora. «Que se quede con la duda». La tripulación la adora.',ef:P=>moral(P,10)}]}},
 zhe:{n:'La voz perdida',cap:[
  {nv:1,t:'Un eco',lin:[{q:'voz',t:'Zhe toca la Carta del Vacío y, por un instante, el cristal suena con una voz de mujer.'},{q:'voz',t:'Zhe escribe en su pizarra: «Es mi voz».'}]},
  {nv:3,t:'El Velo se la quedó',lin:[{q:'voz',t:'Zhe escribe despacio: «Hace años crucé el Velo. Los cristales me preguntaron mi nombre».'},{q:'voz',t:'«Cuando contesté, se quedaron mi voz. Dijeron que la guardarían».'}]},
  {nv:5,t:'Donde está',lin:[{q:'voz',t:'La carta vuelve a sonar con la voz de Zhe, pero ahora dice palabras que Zhe nunca pronunció.'},{q:'voz',t:'Zhe escribe una sola línea y rompe la tiza: «Mi voz está en el corazón del Velo. Y habla sin mí».'}]}],
  ev:{t:'Eco en la niebla',d:'Una esquirla de cristal flota junto al casco y repite una palabra con la voz de Zhe.',op:[
   {t:'Romper el cristal',r:'El eco se apaga. Zhe recoge las esquirlas sin mirar a nadie. (+1 artefacto)',ef:P=>dar(P,{artefactos:1})},
   {t:'Guardarlo',r:'Zhe guarda la esquirla junto al pecho. Esa noche, por primera vez, la tripulación la oye reír.',ef:P=>moral(P,10)}]}},
 vantor:{n:'Las tierras del Barón',cap:[
  {nv:1,t:'Dinero escondido',lin:[{q:'cap',t:'Mi familia tenía tierras, títulos y un planeta entero. Hoy me queda una cuenta escondida y mucha dignidad.'},{q:'cap',t:'Con eso pago vuestros sueldos. No me lo agradezcáis: me lo deberéis.'}]},
  {nv:3,t:'Expropiado por la fe',lin:[{q:'cap',t:'La Orden Peregrina se quedó con mis tierras. Dijeron que bajo ellas dormía un leviatán sagrado.'},{q:'cantor',t:'Y duerme, Barón. Lo que es de los dioses vuelve a los dioses.'}]},
  {nv:5,t:'El quinto canto',lin:[{q:'cantor',t:'La profecía habla de cinco cantos. El último lo entonará la sangre de Vantor.'},{q:'cap',t:'¿Mi sangre? Ni siquiera sé cantar.'},{q:'cantor',t:'Aún no, Barón. Aún no.'}]}],
  ev:{t:'Peregrinación en tus tierras',d:'Los Cantores celebran un rito sobre el viejo planeta de los Vantor. El Barón aprieta los dientes.',op:[
   {t:'Pactar con la Orden',r:'Los Cantores pagan un diezmo por usar las tierras. El Barón cobra, pero no sonríe. (+80 créditos)',ef:P=>dar(P,{cr:80})},
   {t:'Interrumpir el rito',r:'El canto se rompe a medias. Los Cantores te miran como si hubieras cometido un sacrilegio. Quizá lo hayas hecho.',ef:P=>{cambiaRep(P,'mercantes',-5);moral(P,10)}}]}}};

/* el Comprador habla por comunicador: siempre a contraluz */
RETR.comprador=()=>raster(32,30,SOB([...BUSTO({piel:'#101318',pelo:'#0c0e12',ropa:'#14171c',ropa2:'#0a0c10',cuello:'#1a1d22',som:'capucha',somC:'#121519',somC2:'#08090c'}),['e',12.4,11.2,.7,.45,'#e0b84a',{glow:1}],['e',15.6,11.2,.7,.45,'#e0b84a',{glow:1}]]));
NOMBRE.comprador='El Comprador';
/* cada capítulo es una escena (arco_id_i) */
for(const[id,A]of Object.entries(ARCOS))A.cap.forEach((c,i)=>{ESCENAS[`arco_${id}_${i}`]=c.lin});

const estadoArco=id=>{LEG.arcos=LEG.arcos||{};return LEG.arcos[id]=LEG.arcos[id]||{vis:0}};
/* siguiente capítulo que ya se ha ganado con la maestría y aún no se ha visto */
function capituloPendiente(id){const A=ARCOS[id];if(!A)return null;const e=estadoArco(id),c=A.cap[e.vis];return c&&nivelMaes(id)>=c.nv?e.vis:null}
/* al empezar una partida: muestra el capítulo pendiente del capitán (uno por partida) */
function verCapitulo(cb=()=>{}){const id=P&&P.cap.id,i=capituloPendiente(id);if(i===null){cb();return}
 const c=ARCOS[id].cap[i];estadoArco(id).vis=i+1;guardarLegado();nota(`Historia de ${CAPITANES[id].n}: ${c.t}.`);charla(`arco_${id}_${i}`,cb)}

/* evento personal: maestría 5, los tres capítulos vistos y aún sin decidir */
for(const[id,A]of Object.entries(ARCOS))EVENTOS.push({id:'arco_'+id,cap:id,u:1,t:A.ev.t,d:A.ev.d,op:A.ev.op.map((o,k)=>({t:o.t,si:o.si,ef:P=>{const r=o.ef(P);estadoArco(id).fin=k+1;guardarLegado();return typeof r==='string'?r:o.r}}))});
const eventoArcoOk=e=>!!P&&P.cap.id===e.cap&&nivelMaes(e.cap)>=5&&estadoArco(e.cap).vis>=ARCOS[e.cap].cap.length&&!estadoArco(e.cap).fin;

/* pestaña «Historias» de la bitácora: capítulos vistos de cada capitán, para repasarlos */
function htmlHistorias(){const ids=Object.keys(ARCOS).filter(id=>CAPITANES[id]);
 return`<span class="nota">Cada capitán desbloquea su historia con la maestría (niveles 1, 3 y 5). Los capítulos se ven al empezar una partida con él.</span><div class="grid g2">${ids.map(id=>{const A=ARCOS[id],e=estadoArco(id);
  return`<div class="carta"><div class="fila" style="flex-wrap:nowrap;align-items:center">${im(retratoCap(id,48),5)}<div class="col" style="gap:.1cqw"><b>${CAPITANES[id].n}</b><span class="tag">${A.n.toUpperCase()} · ${e.vis} DE ${A.cap.length}${e.fin?' · DECIDIDO':''}</span></div></div>
   ${A.cap.map((c,i)=>i<e.vis?`<button class="sec" data-a="arco" data-v="${id}:${i}">${i+1}. ${c.t}</button>`:`<span class="nota">${i+1}. ??? · maestría ${c.nv}</span>`).join('')}${e.voz&&ESCENAS['arco_'+id+'_'+A.cap.length]?`<button class="sec" data-a="arco" data-v="${id}:${A.cap.length}">Epílogo · La voz recuperada</button>`:''}</div>`}).join('')}</div>`}
/* repaso de un capítulo desde la bitácora (sin partida: el retrato del capitán sale de CHARLA_CAP) */
let CHARLA_CAP=null;
function repasarCapitulo(v){const[id,i]=v.split(':');CHARLA_CAP=id;charla(`arco_${id}_${i}`,()=>{CHARLA_CAP=null})}
