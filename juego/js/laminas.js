/* La Sombra del Leviatán: láminas. El interior de las estaciones, con su tendero, y las escenas de los eventos.
   Las imágenes están en img/ y las genera herramientas/laminas/genera.js con los decorados de las películas; aquí solo
   se dice cuál va en cada sitio, quién habla y qué dice. Si una imagen no llega a cargar, la pantalla funciona igual. */
const LAMINA=k=>`<img src="img/${k}.webp?v=${VERSION}" alt="" draggable="false" onerror="this.remove()">`;

/* ================= ESTACIONES =================
   n: cómo se llama el sitio; quien: el tendero; que: su oficio.
   Frases por pestaña (mer, sum, con, ctr, ven) y al comprar; caro y barato: según la reputación con los mercantes. */
const ESTACIONES={
 ojorojo:{img:'est_ojorojo',n:'Taller de Marga',quien:'Marga Tuercas',que:'mecánica del Cinturón',
  mer:['Todo funciona. Casi todo, casi siempre.','No preguntes de dónde lo saqué y yo no pregunto por tu nave.','Lo que brilla es nuevo. Lo que pita, también.'],
  sum:['¿Ese casco es tuyo o lo has encontrado así?','Combustible limpio. Bueno, colado.'],con:['Buscan nave. No todos por buenos motivos.','Este come mucho, pero dispara bien.'],
  ctr:['Trabajo honrado. O parecido.','Tú lo haces, yo cobro mi parte y todos contentos.'],ven:['Enséñame qué llevas en la bodega.','Te lo compro. Regatear es gratis; ganar, no.'],
  compra:['Trato hecho. Sin devoluciones.','Buen ojo. El mío es de cristal, pero lo he visto.'],caro:'A los que asaltan mercantes les cobro el disgusto.',barato:'A ti te hago precio: los mercantes hablan bien de ti.'},
 leviatan:{img:'est_leviatan',n:'Puesto de los Cantores',quien:'Hermana Salma',que:'guarda de las ofrendas',
  mer:['Son ofrendas. Las cambio por otras ofrendas, de las que cuentan.','Nada de esto se arrancó. Todo se encontró.','Escoge despacio. Él también iba despacio.'],
  sum:['Come y descansa. La mandíbula no se cierra desde hace mil años.','Tu casco suena hueco. Déjame escucharlo.'],con:['Han oído el canto y quieren acercarse. Llévalos.','Vienen a rezar o a luchar. Los dos sirven.'],
  ctr:['Los fieles necesitan manos.','Un encargo es una promesa. Aquí se cumplen.'],ven:['El mineral que suelta un leviatán no pesa igual. Lo notarás.','Si es hueso de ballenero, no lo quiero.'],
  compra:['Que te acompañe el canto.','Úsalo contra los arpones, no contra ellos.'],caro:'Dicen que hundes a quien te da de comer. Eso se paga.',barato:'Has sido bueno con los que comercian. Se nota en el precio.'},
 enjambre:{img:'est_enjambre',n:'Refugio de la cuarentena',quien:'Sargento Dovo',que:'desertor de la Armada',
  mer:['Material de la Armada. Oficialmente, incinerado.','Las manos donde las vea. Si zumban, disparo.','Lo del tarro no se vende. Todavía.'],
  sum:['Raciones selladas. Si la lata está hinchada, no la abras.','El médico pregunta por las picaduras. No le mientas.'],con:['Están limpios. Los he mirado yo.','Perdieron la colonia. No tienen otro sitio.'],
  ctr:['Alguien tiene que sacar a esa gente de ahí.','La Armada no va a ir. Por eso te lo digo a ti.'],ven:['Todo pasa por el lavado antes de entrar.','¿Seguro que en esa caja no se mueve nada?'],
  compra:['Bien. Ahora, fuera de la lona.','Firma aquí. No, con guantes.'],caro:'Aquí se sabe quién roba suministros. Tarifa completa.',barato:'Trajiste comida cuando nadie venía. Llévatelo por menos.'},
 velo:{img:'est_velo',n:'Taller de los Talladores',quien:'Ilo el Tallador',que:'medio hombre, medio cristal',
  mer:['Cada pieza recuerda a quien la talló. A veces habla.','Mírala a contraluz. Si te devuelve la mirada, no la compres.','Yo también empecé siendo cliente.'],
  sum:['El Velo se come los cascos despacio. Déjame pulirlo.','Bebe. Aquí la sed llega antes que el frío.'],con:['Se quedaron mirando su reflejo demasiado tiempo. Sácalos de aquí.','Te conocen. O conocen a uno como tú.'],
  ctr:['Me piden cosas al otro lado de la niebla. Yo ya no cruzo.','Ese encargo ya lo aceptaste una vez, ¿verdad?'],ven:['Lo roto vale más que lo entero. Por los bordes.','Déjalo ahí. La luz dirá lo que vale.'],
  compra:['Ahora se acordará de ti.','Cuidado con el filo. Y con el reflejo.'],caro:'Tu reflejo roba mercantes. Alguien tiene que pagarlo.',barato:'Tu reflejo es buena persona. Te hago precio.'},
 arca:{img:'est_arca',n:'Depósito precursor',quien:'El Custodio',que:'autómata de intendencia',
  mer:['INVENTARIO: INTACTO. CLIENTES EN LOS ÚLTIMOS NUEVE MIL AÑOS: UNO.','TOME LO QUE NECESITE. DEJE LO QUE VALGA.','ADVERTENCIA: ESTE OBJETO PREFIERE A SU DUEÑO ANTERIOR.'],
  sum:['SUMINISTROS COMPATIBLES CON SU ESPECIE: ALGUNOS.','CASCO DEFICIENTE. ¿ES INTENCIONADO?'],con:['TRES SERES VIVOS SOLICITAN MARCHARSE. CONCEDIDO.','NO ADMITIMOS DEVOLUCIÓN DE TRIPULANTES.'],
  ctr:['TAREAS PENDIENTES DESDE EL SELLADO. SE AGRADECE LA AYUDA.','CUMPLA. EL ARCA TOMA NOTA.'],ven:['VALORANDO… VALORANDO… HEMOS SIDO GENEROSOS.','MATERIAL PRIMITIVO. ACEPTADO POR CURIOSIDAD.'],
  compra:['TRANSACCIÓN REGISTRADA PARA SIEMPRE.','EXCELENTE ELECCIÓN. ERA LA ÚNICA.'],caro:'HISTORIAL DE SAQUEO DETECTADO. SE APLICA RECARGO.',barato:'HISTORIAL DE COMERCIO JUSTO. SE APLICA DESCUENTO.'}};
const NEGRO={img:'est_negro',quien:'El Mudo',que:'no se llama así',d:['Aquí no has estado. Yo tampoco.','Sin recibo, sin nombre y sin preguntas.','Si alguien pregunta, eran naranjas.'],compra:['…','Un placer no haberte visto.']};
const estacionDe=()=>ESTACIONES[(P&&P.campana)||CAMPANA]||ESTACIONES.ojorojo;
/* la frase no cambia al repintar la misma pestaña: sale del número de la estación. dicho: lo que toca decir una vez (al comprar) */
let dichoEst=0;const cuentaDicho=()=>{dichoEst=1};
function fraseEst(E,lista,n){const L=dichoEst&&E.compra?E.compra:lista;dichoEst=0;return L[(((n&&n.id)||0)+(P?P.sector:0))%L.length]}
/* la columna de la izquierda: el sitio, su nombre y lo que dice el tendero */
const htmlEst=(E,o)=>`<div class="est-lam">${im(copiaT(tenderoT(E.img.slice(4),campTinta())))}<div class="est-cab"><span class="tag">${o.tag}</span><h2>${o.n||E.n}</h2></div>
 <div class="est-dice globo"><p>${o.frase}</p><span class="lbl">${E.quien}, ${E.que}</span></div></div>`;
function htmlTendero(n,tab,pm){const E=estacionDe(),r=P.rep?P.rep.mercantes:0,especial=!dichoEst&&tab==='mer'&&pm!==1?(pm<1?E.barato:E.caro):'';
 return htmlEst(E,{tag:'ESTACIÓN LIBRE',frase:especial||fraseEst(E,E[tab]||E.mer,n)})}

/* ================= EVENTOS =================
   ESCENA_EV: qué lámina lleva cada evento. CARA_EV: quién habla: [nombre, busto], una clave de RETR o el rol de un tripulante. */
const ESCENA_EV={socorro:'capsula',mercader:'carguero',patrulla:'armada',capsula:'capsula',tormenta:'niebla',cofre:'pecio',taberna:'cantina',motin:'bodega',contrab:'carguero',anomalia:'niebla',taller:'maquinas',abordado:'abordaje',
 nv_morsa:'asteroides',nv_bandera:'cantina',nv_samaritana:'clinica',nv_sombra:'niebla',nv_colmena:'armada',nv_remiendo:'pecio',nv_almirante:'armada',nv_golondrina:'camarote',nv_peregrina:'capilla',nv_fortuna:'casino',
 cartografo:'capsula',fragmento:'cristal',camara:'pecio',fiebre:'clinica',motor:'maquinas',artilleros:'asteroides',rival:'cantina',pelea:'bodega',carrera:'asteroides',naufragos:'pecio',leviatan:'manada',desertor:'bodega',bruja:'bruja',emisarios:'ojorojo',huevos:'huevos',
 lev_cria:'cria',lev_eco:'ojo',lev_despiece:'balleneros',lev_coro:'capilla',lev_peregrino:'capilla',lev_cria_perdida:'cria',lev_canto_manada:'manada',lev_osario:'osario',lev_silencio:'osario',
 enj_cuarentena:'bloqueo',enj_registro:'bodega',enj_lista:'radio',
 arco_varo:'radio',arco_nera:'pecio',arco_ilse:'abordaje',arco_marrow:'capsula',arco_hessel:'clinica',arco_okoro:'casino',arco_zhe:'niebla',arco_vantor:'capilla'};
const _GUERRA={ropa:'#e6e8f0',ropa2:'#a8b0cc',cuello:'#1a2a5a',som:'gorra',somC:'#1a2a5a',somC2:'#0e1a3a'};
const CARA_EV={
 mercader:['El mercader',{piel:'#c98e6e',pelo:'#d8d4cc',barba:1,ropa:'#6a5a2a',ropa2:'#4a3e1c',cuello:'#e6e0d0',som:'bandana',somC:'#8a6a2a',somC2:'#5a441a'}],
 patrulla:['Teniente de la patrulla',{piel:'#e0b49a',pelo:'#3a2c20',..._GUERRA}],
 capsula:['Un prisionero',{piel:'#a8b4bc',pelo:'#6a6458',barba:1,ropa:'#5a5a50',ropa2:'#3e3e38',cuello:'#8a8a80'}],
 taberna:['La tabernera',{piel:'#b87a56',pelo:'#8a2a1c',fem:1,ropa:'#3a5a4a',ropa2:'#e6e0d0',cuello:'#e6e0d0'}],
 contrab:['El contrabandista',{piel:'#a8704a',pelo:'#1c1814',barba:1,ropa:'#2a2c34',ropa2:'#5a2a34',cuello:'#1a1c22',som:'gorra',somC:'#3a3a30',somC2:'#24241e',gafas:'#ffb648'}],
 nv_bandera:['Emisario de la Hermandad',{piel:'#c98e5e',pelo:'#2a1c14',ropa:'#16161c',ropa2:'#4a1420',cuello:'#e6e0d0',som:'tricornio',somC:'#121218',somC2:'#08080c'}],
 nv_samaritana:'capitana',nv_peregrina:'cantor',nv_fortuna:'duena',arco_okoro:'duena',lev_coro:'cantor',lev_peregrino:'cantor',arco_vantor:'cantor',
 nv_colmena:['Subastador de la Armada',{piel:'#d8a888',pelo:'#8a8a90',gafas:'#7de8ff',..._GUERRA}],
 cartografo:['El cartógrafo',{piel:'#c8a890',pelo:'#e6e2da',barba:1,ropa:'#4a5a6a',ropa2:'#2e3a48',cuello:'#c8b890'}],
 naufragos:['Una superviviente',{piel:'#c98e6e',pelo:'#5a3a24',fem:1,ropa:'#c86a2a',ropa2:'#7a3e1a',cuello:'#e6e0d0'}],
 rival:['El cazarrecompensas',{piel:'#b8805a',pelo:'#2a2420',barba:1,ropa:'#4a3a2a',ropa2:'#2c2218',cuello:'#8a2a2a',som:'tricornio',somC:'#3a2c20',somC2:'#241a12',ciber:1}],
 desertor:['El teniente',{piel:'#e6bfa0',pelo:'#c89a4a',..._GUERRA,som:null}],
 lev_osario:['El capataz',{piel:'#b8805a',pelo:'#6a3a1c',barba:1,ropa:'#7a5030',ropa2:'#4a3020',som:'bandana',somC:'#c8842a',somC2:'#8a5a1c'}],lev_despiece:['El capataz',{piel:'#b8805a',pelo:'#6a3a1c',barba:1,ropa:'#7a5030',ropa2:'#4a3020',som:'bandana',somC:'#c8842a',somC2:'#8a5a1c'}],
 enj_cuarentena:['Oficial de la cuarentena',{piel:'#d8a888',pelo:'#2a2420',ropa:'#76808c',ropa2:'#4a525c',cuello:'#c9a227',som:'gorra',somC:'#3a4048',somC2:'#22262c',mascara:1}],enj_registro:['Oficial de la cuarentena',{piel:'#d8a888',pelo:'#2a2420',ropa:'#76808c',ropa2:'#4a525c',cuello:'#c9a227',som:'gorra',somC:'#3a4048',somC2:'#22262c',mascara:1}],
 arco_ilse:['La cobradora',{piel:'#e0b49a',pelo:'#1a1a22',fem:1,ropa:'#2a2a3a',ropa2:'#e6e0d0',cuello:'#c9a227',gafas:'#ff5a5a'}],
 arco_hessel:['El cirujano',{piel:'#c8a890',pelo:'#8a8a90',ropa:'#3a7a6a',ropa2:'#2a5a4e',cuello:'#e6f0ec',som:'bandana',somC:'#3a7a6a',somC2:'#2a5a4e',ciber:1}],
 arco_varo:'cap',arco_marrow:'cap',arco_nera:'cap',arco_zhe:'cap',
 fiebre:'rol:medica',motor:'rol:mecanico',artilleros:'rol:artillera',pelea:'rol:abordador',carrera:'rol:piloto',motin:'trip'};
/* [retrato, nombre] de quien habla en un evento, o null */
function caraEv(id){const c=CARA_EV[id];if(!c)return null;try{
 if(Array.isArray(c))return[raster(32,30,SOB(BUSTO(c[1]))),c[0]];if(c==='cap')return[RETR.cap(),CAPITANES[P.cap.id].n];
 if(c==='trip'||c.startsWith('rol:')){const t=c==='trip'?P.trip[0]:tripRol(P,c.slice(4));return t?[RETR.trip(t.id),t.n]:null}
 return[RETR[c](),NOMBRE[c]]}catch(e){return null}}
/* la escena con el retrato enmarcado abajo. Sin lámina (un evento nuevo al que no se le ha puesto) no sale la columna */
function htmlEscenaEv(id){const e=ESCENA_EV[id];if(!e)return'';const c=caraEv(id);
 return`<figure class="ev-lam">${LAMINA('ev_'+e)}${c?`<figcaption>${im(copiaT(filoT(big(c[0],70,66),'#ffffff',4)))}<span class="lbl">${c[1]}</span></figcaption>`:''}</figure>`}
/* se piden por adelantado las del destino, para que al abrir la pantalla ya estén */
const _lamPed=new Set();const pideLamina=k=>{if(!k||_lamPed.has(k))return;_lamPed.add(k);const i=new Image();i.src=`img/${k}.webp?v=${VERSION}`};
