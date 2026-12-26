/* La Sombra del Leviatán: campaña (historia con diálogos, contratos, nodos especiales y eventos encadenados) */

/* ---------- retratos de diálogo: bustos dibujados a mano (32x30) ---------- */
/* o: piel, pelo, barba, fem, ropa, ropa2, cuello, som ('tricornio'|'bandana'|'capucha'|'gorra'), somC, somC2, parche, gafas, ciber, cresta, mascara, alien, galones */
function BUSTO(o){const S=o.piel,H=o.pelo||'#3a2418',P=[];
 if(o.som==='capucha')P.push(['e',16,12,8.8,9.6,o.somC],['p',[6,30,7.4,16,24.6,16,26,30],o.somC]);
 if(o.fem)P.push(['e',16,11,7.4,7.8,H],['p',[8.8,12,12,12,12,24,8,23],H],['p',[20,12,23.2,12,24,23,20,24],H]);
 P.push(['p',[2,30,5,22.5,11.5,20,20.5,20,27,22.5,30,30],o.ropa,{g:'r'}]);
 if(o.ropa2)P.push(['p',[12,20,20,20,18.6,30,13.4,30],o.ropa2,{g:'r2'}]);
 if(o.cuello)P.push(['p',[13,19.6,19,19.6,17.4,25,14.6,25],o.cuello]);
 if(o.galones)P.push(['e',6.4,22.6,3.6,1.6,AU],['e',25.6,22.6,3.6,1.6,AU]);
 P.push(['r',13.2,16,5.6,5,S],['e',16,11.6,o.alien?6.6:6,o.alien?8:7,S],['e',10,12.6,1,1.7,S]);
 if(o.alien)P.push(['e',13.2,11.2,1.8,2.6,'#2a1040',{t:0}],['e',18.8,11.2,1.8,2.6,'#2a1040',{t:0}],['r',10.6,15,1.4,.7,'#5ce1ff',{glow:1}],['r',20,15,1.4,.7,'#5ce1ff',{glow:1}],['e',16,6,1,1,'#ff7ab6',{glow:1}]);
 else P.push(['e',21,13.4,1.6,3.4,S,{t:.3}],['r',11.6,10.5,3,1.4,'#e8e0d8',{t:.75}],['r',17.4,10.5,3,1.4,'#e8e0d8',{t:.75}],['r',12.8,10.5,1.5,1.4,'#1a1020',{t:0}],['r',18.4,10.5,1.5,1.4,'#1a1020',{t:0}],['p',[16,11.2,16.9,14,15.3,14],S,{t:.4}],['r',15.2,14,1.8,.6,S,{t:.15}],['r',14.4,16.4,3.2,.6,'#8a4a3a',{t:.25}],['r',14.8,17,2.4,.5,S,{t:.7}]);
 if(o.barba)P.push(['p',[10.2,13.6,21.8,13.6,21.2,18,16,20.6,10.8,18],H],['p',[12.6,15,16,14,19.4,15,19,16.2,16,15.4,13,16.2],H,{t:.15}]);
 if(o.parche)P.push(['p',[11.2,9.4,15.2,9.4,15,12.6,11.4,12.6],'#1a1020',{t:0}],['l',9.6,8.6,22.4,10.2,.7,'#1a1020',{t:0}]);
 if(o.gafas)P.push(['r',9.6,9.4,12.8,2.8,'#454f78'],['e',13.2,10.8,2,1.6,o.gafas,{glow:1}],['e',18.8,10.8,2,1.6,o.gafas,{glow:1}]);
 if(o.ciber)P.push(['r',17,8.4,5.4,4.8,STEEL],['e',19.6,10.9,1.5,1.5,'#ff4d6d',{glow:1}]);
 if(o.mascara)P.push(['p',[10.4,14,21.6,14,21,18.6,16,20,11,18.6],STEEL],['r',11.6,15.4,8.8,1,'#ff4d6d',{glow:1}]);
 if(o.cresta)P.push(['r',14.6,0,2.8,6.4,o.cresta]);
 if(o.som==='tricornio')P.push(['p',[7.4,6.6,24.6,6.6,23.2,2.4,16,0,8.8,2.4],o.somC],['p',[5.4,6.2,26.6,6.2,25.6,8.2,6.4,8.2],o.somC2],['e',16,3.6,1.6,1.3,AU]);
 if(o.som==='bandana')P.push(['p',[9.6,7.6,22.4,7.6,22,4,16,2,10,4],o.somC],['p',[21.6,4.6,27,3,26.4,9,22,7.4],o.somC2]);
 if(o.som==='gorra')P.push(['p',[8.6,6.8,23.4,6.8,23,2.8,16,1.2,9,2.8],o.somC],['r',7.6,6.4,16.8,1.8,o.somC2],['e',16,4.2,1.6,1.3,AU]);
 if(o.som==='capucha')P.push(['p',[9,6,16,2.6,23,6,23.4,9,8.6,9],o.somC]);
 P.push(...DT([
  ...(o.alien?[['r',13.8,10.2,.7,.7,'#c8f0ff',1],['r',19.4,10.2,.7,.7,'#c8f0ff',1]]:[['r',11.4,9.1,3.2,.8,H,.12],['r',17.2,9.1,3.2,.8,H,.12],['r',13.2,10.6,.5,.5,'#ffffff',1],['r',18.8,10.6,.5,.5,'#ffffff',1]]),
  ['l',21.4,8,21.8,14,.5,S,.25],['l',10.4,9,10.6,13,.5,S,.65],['r',13.2,20.6,5.6,.5,S,.2],
  ['l',5,23,3,30,.5,o.ropa,.85],['l',27,23,29,30,.5,o.ropa,.2],['l',11.5,20,9,30,.5,o.ropa,.15],['l',20.5,20,23,30,.5,o.ropa,.15],
  ...(o.barba?[['l',12.6,17,13.2,19,.5,H,.05],['l',16,18,16,20.2,.5,H,.05],['l',19.4,17,18.8,19,.5,H,.05]]:[]),
  ...(o.galones?[...[0,1,2,3].flatMap(k=>[['r',3.8+k*1.4,23.8,.4,1.4,AU,.45],['r',23.4+k*1.4,23.8,.4,1.4,AU,.45]]),...[0,1].map(k=>['r',14.6+k*2.2,22+k*0,.8,.8,AU,1]),['r',14.7,25,.8,.8,AU,1],['r',16.9,25,.8,.8,AU,1]]:[]),
  ...(o.som==='tricornio'?[['r',5.4,6.2,21.2,.6,AU,.8],['e',16,3.6,1.1,.9,'#f0f0f0',.95],['l',10,2.4,15,.4,.5,o.somC,1]]:[]),
  ...(o.som==='bandana'?[['r',12,4.6,.6,.6,'#ffffff',1],['r',17.6,3.6,.6,.6,'#ffffff',1],['r',19.4,5.4,.6,.6,'#ffffff',1]]:[]),
  ...(o.som==='gorra'?[['r',7.6,6.4,16.8,.6,AU,.8],['l',9.6,3,15,1.4,.5,o.somC,1]]:[]),
  ...(o.ciber?[['e',19.6,10.9,.5,.5,'#ffffff',1],['l',17,9.2,22.4,9.2,.5,'#c8d0f0',1]]:[]),
  ...(o.mascara?[['r',10.6,14.2,10.6,.5,'#dfe4f3',1]]:[])]));
 return P}
const BCAP={piel:SK,pelo:'#6b3d2a',barba:1,ropa:'#a8323e',ropa2:'#8f2a36',cuello:'#e6e9f5',som:'tricornio',somC:'#2b3a7a',somC2:'#1a2350',galones:1};
const BTRIP=[{piel:SK,pelo:'#8a2a3a',ropa:'#7a4a2a',ropa2:'#3a3a4a',som:'capucha',somC:'#8a2a3a',gafas:'#ffb04a'},
 {piel:'#c98e6e',pelo:'#a8a8b4',barba:1,ropa:'#6a7088',ropa2:'#8a5a34',ciber:1},
 {piel:'#8fd4b4',ropa:'#4a3488',ropa2:'#2e5a5a',som:'capucha',somC:'#6a4aae',alien:1},
 {piel:'#c98e5e',ropa:'#2a2a34',cuello:'#c98e5e',cresta:'#ff4d6d',mascara:1},
 {piel:'#d49a6a',pelo:'#3a2418',barba:1,ropa:'#7a5034',cuello:'#e6e0d0',som:'bandana',somC:'#2a6a9a',somC2:'#1a4a7a',parche:1}];
const RETR={
 cap:()=>{const id=P?P.cap.id:CHARLA_CAP,c=CAPITANES[id];return raster(32,30,SOB(RE(BUSTO({...BCAP,barba:!c.fem,fem:c.fem}),mapaCap(id))))},
 ojo:()=>raster(32,30,SOB([...BUSTO({piel:'#d49a6a',pelo:'#3a2418',barba:1,ropa:'#8a2030',ropa2:'#2a1a20',cuello:'#e6e0d0',som:'tricornio',somC:'#1a1020',somC2:'#120a16',parche:1,galones:1}),['e',13.2,11,1.3,1,'#ff4d6d',{glow:1}]])),
 brasa:()=>raster(32,30,SOB(BUSTO({piel:'#c88a5a',pelo:'#e8702a',fem:1,ropa:'#5a4a40',ropa2:'#3a2a20',som:'bandana',somC:'#e86a2a',somC2:'#b04a1a',gafas:'#ffd34d'}))),
 reina:()=>raster(64,44,T(REINA2(0),-8,0)),
 escarcha:()=>raster(66,46,T(ESCARCHA2(0),0,6)),
 almirante:()=>raster(32,30,SOB(BUSTO({piel:SK,pelo:'#e6e0d0',barba:1,ropa:'#e6e8f0',ropa2:'#a8b0cc',cuello:'#1a2a5a',som:'gorra',somC:'#1a2a5a',somC2:'#0e1a3a',galones:1}))),
 trip:id=>{const T2=TRIPS[id];return raster(32,30,SOB(RE(BUSTO(BTRIP[T2.arte==='tir'?4:T2.arte]),T2.map)))},
 voz:()=>rICN(ICN.evento),
 /* personajes de las escenas de las naves */
 duena:()=>raster(32,30,SOB(BUSTO({piel:'#e0b090',pelo:'#1a1018',fem:1,ropa:'#8a1a2a',ropa2:'#5a0e1a',cuello:'#e0b84a',galones:1}))),
 capitana:()=>raster(32,30,SOB(BUSTO({piel:'#a8704a',pelo:'#d8d4cc',fem:1,ropa:'#e8ecef',ropa2:'#b8c0c8',cuello:'#3fbf8a',som:'capucha',somC:'#e8ecef',somC2:'#c9d1d7'}))),
 cantor:()=>raster(32,30,SOB(BUSTO({piel:'#c8946a',pelo:'#2a2030',barba:1,ropa:'#4a3a5a',ropa2:'#32283e',cuello:'#c79bff',som:'capucha',somC:'#5a4a6a',somC2:'#3e304e'})))};
const NOMBRE={ojo:'Ojo Rojo',brasa:'Madre Brasa',reina:'La Reina del Enjambre',escarcha:'Escarcha',almirante:'Almirante Hask',voz:'Diario de a bordo',duena:'La dueña de la Fortuna',capitana:'Capitana de la Samaritana',cantor:'Cantor de la Orden'};

/* ---------- escenas de historia ---------- */
/* q: quién habla (cap, trip = primer tripulante, o una clave de RETR); r: solo si hay alguien con ese rol */
const ESCENAS={
 inicio:[{q:'voz',t:'Eras el contramaestre de Ojo Rojo. Ahora eres capitán: te has llevado uno de sus cargueros y la Carta del Vacío, un cristal que marca la ruta al tesoro del Leviatán.'},
  {q:'ojo',t:'¿Me oyes, contramaestre? Me has robado una nave y mi carta. Te voy a colgar del mástil por las dos cosas.'},
  {q:'cap',t:'Ven a buscarla, Ojo Rojo. El vacío es muy grande.'},
  {q:'trip',t:'Capitán, la carta marca tres sectores. Si la banda nos alcanza, nos emboscará. No perdamos el tiempo.'}],
 lug1:[{q:'brasa',t:'¿El traidor que le robó la carta a Ojo Rojo? Mi lanzallamas lleva días sin cenar.'},{q:'cap',t:'Pues que se ponga a dieta.'}],
 jefe1:[{q:'ojo',t:'Por fin. Mi carta, mi nave y tu cabeza. Por ese orden.'},{q:'cap',t:'La carta ya no es tuya. Y dentro de un rato, el Cinturón tampoco.'}],
 vence1:[{q:'voz',t:'Ojo Rojo cae entre chispas. En su camarote encuentras un diario: iba a vender la carta a alguien a quien solo llama «el Comprador». La última entrada dice: «Paga demasiado. Algo no cuadra».'},
  {q:'voz',t:'La carta sigue hacia la Nebulosa del Velo, donde anida algo muy antiguo.'},
  {q:'trip',r:'artillera',t:'Sin jefe, su banda se desbandará. ¡Una ronda por el capitán!'},{q:'trip',r:'medica',t:'Nadie del Velo vuelve igual. Llevaré vendas de sobra.'},
  {q:'trip',t:'El Cinturón es nuestro, capitán. Rumbo al Velo.'}],
 lug2:[{q:'voz',t:'El hielo cruje bajo tus botas. Una cría de la Reina, enorme y helada, te cierra el paso.'},{q:'escarcha',t:'Zzzk… calor… comida…'}],
 jefe2:[{q:'reina',t:'Zzz… pequeños cálidos… La luz que lleváis nos pertenece. Si caigo, mis hermanas cantarán más alto.'},{q:'cap',t:'Pues que cante en otro sitio.'}],
 vence2:[{q:'voz',t:'El nido se apaga, pero muy lejos algo responde: un zumbido que llega de más allá del Velo. La carta brilla más que nunca y ahora marca la Frontera de la Armada.'},
  {q:'almirante',t:'Aquí el Almirante Hask. Sé lo que llevas, pirata. Entrégame la Carta del Vacío y te concederé una celda cómoda.'},
  {q:'cap',t:'Muy amable, Almirante. Prefiero el vacío.'},{q:'almirante',t:'Tengo órdenes de arriba, pirata. Y créeme: a ellos no querrás conocerlos.'},{q:'trip',r:'piloto',t:'La Frontera está llena de minas. Déjame los mandos y pasaremos.'}],
 lug3:[{q:'almirante',t:'Corbeta Centinela: detened a ese carguero. Lo quiero entero; a la tripulación, no tanto.'}],
 jefe3:[{q:'almirante',t:'Tres sectores de saqueo terminan aquí. Mi Acorazado no se ha rendido jamás.'},{q:'cap',t:'Nadie te ha pedido que te rindas.'}],
 /* escenas al comprar la licencia de una nave (sin partida en marcha: solo voz y personajes, nunca cap ni trip) */
 nave_morsa:[{q:'voz',t:'Los planos del rompehielos llegan con una nota del capataz de la mina: «Si la sacáis, no volváis al hielo».'},{q:'voz',t:'Nadie sabe qué rascaba las paredes. La Morsa, desde luego, no lo cuenta.'}],
 nave_bandera:[{q:'ojo',t:'¿La insignia de la Hermandad, en manos del traidor? Ni siquiera yo me atreví a tocarla.'},{q:'voz',t:'La Bandera Negra es tuya. La Hermandad tardará mucho en perdonarlo.'}],
 nave_samaritana:[{q:'capitana',t:'Cuídala. Ha curado a más gente que toda la Orden junta.'},{q:'voz',t:'La capitana se queda en tierra: dice que ya ha huido bastante.'}],
 nave_sombra:[{q:'almirante',t:'Ese prototipo costó más que tu vida entera, pirata. Lo quiero de vuelta.'},{q:'voz',t:'La Sombra apaga sus luces y desaparece del radar de la Armada. A ratos, también del tuyo.'}],
 nave_colmena:[{q:'voz',t:'La Armada vendió el portacazas por piezas. Tú lo has vuelto a montar: dos cascos y una cubierta de vuelo.'},{q:'voz',t:'Los tubos de lanzamiento todavía huelen a combustible militar.'}],
 nave_remiendo:[{q:'voz',t:'Tres naves que nadie recuerda, soldadas en una. Arranca a la tercera.'},{q:'voz',t:'En una de sus placas hay una marca que la Carta del Vacío reconoce. Mejor no pensar en ello.'}],
 nave_almirante:[{q:'almirante',t:'¿Mi crucero, en tus manos? …Al menos alguien lo hará volar otra vez.'},{q:'voz',t:'El puente aún conserva el sillón de Hask. Nadie de la tripulación se atreve a sentarse.'}],
 nave_golondrina:[{q:'voz',t:'La Golondrina entrega lo que nadie más se atreve a llevar.'},{q:'voz',t:'En la guantera queda una carta sellada. Su destinatario murió hace años.'}],
 nave_peregrina:[{q:'cantor',t:'La carta canta, capitán. Y la Peregrina sabe escuchar.'},{q:'voz',t:'Sus vidrieras muestran un leviatán que nadie ha visto nunca.'}],
 nave_fortuna:[{q:'duena',t:'Te la llevas, sí. Pero la casa siempre gana, cariño. Siempre.'},{q:'voz',t:'La ruleta del casco sigue girando. Nadie sabe quién la mueve.'}],
 final:[{q:'voz',t:'El Acorazado se parte en dos. Al cruzar la Frontera, la Carta del Vacío cruje y su luz se divide en tres: un zumbido, un reflejo y un eco frío.'},
  {q:'voz',t:'En el cristal se encienden caras que nunca habías visto. Y bajo la luz aparecen marcas grabadas: la carta ya tuvo otros dueños.'},
  {q:'trip',t:'¿Tres rutas, capitán?'},{q:'cap',t:'Tres rutas. Y un tesoro al final de todas.'}]};

let CHARLA=null;
function charla(id,cb=()=>{}){const lin=(ESCENAS[id]||[]).filter(l=>{if(l.q!=='trip')return true;const c=l.r?P.trip.find(x=>x.rol===l.r&&!x.ko):P.trip[0];return !!c});
 /* se da por vista aunque no se enseñe: llegarNodo() no deja pasar al jefe hasta que su escena consta como vista */
 if(P){P.flags=P.flags||{};P.flags['vis_'+id]=1}
 if(!lin.length||OPC.dialogos===false){cb();return}
 let i=0,tim=null,parar=()=>{};const d=document.createElement('div');d.className='capa charla';UI.appendChild(d);const esc0=alEsc;
 const fin=()=>{clearInterval(tim);parar();d.remove();CHARLA=null;alEsc=esc0;cb()};
 const pinta=()=>{const l=lin[i];let ret,nom;parar();
  if(l.q==='cap'){ret=RETR.cap();nom=CAPITANES[P?P.cap.id:CHARLA_CAP].n}
  else if(l.q==='trip'){const c=l.r?P.trip.find(x=>x.rol===l.r):P.trip[0];ret=RETR.trip(c.id);nom=c.n+' · '+ROLES[c.rol].n}
  else{ret=RETR[l.q]();nom=NOMBRE[l.q]}
  /* quien habla, recortado a lo grande sobre su losa: los tuyos a la izquierda y los demás a la derecha; lo que dice, en un bocadillo */
  const mio=l.q==='cap'||l.q==='trip',narra=l.q==='voz';
  d.innerHTML=`<div class="dialogo${mio?' mio':''}${narra?' narra':''}"><div class="quien">${im(copiaT(filoT(big(ret,160),'#ffffff',5)))}</div><div class="globo"><span class="nom">${nom}</span><p class="txt"></p></div>
   <div class="fila"><span class="nota">${i+1}/${lin.length}</span><button class="sec" data-c="saltar">Saltar escena</button><button data-c="seguir">${i<lin.length-1?'Seguir':'Cerrar'}</button></div></div>`;
  ponerImgs(d);IMGS=[];const p=d.querySelector('.txt');let k=0;clearInterval(tim);tim=setInterval(()=>{k+=2;p.textContent=l.t.slice(0,k);if(k>=l.t.length)clearInterval(tim)},18);
  d.querySelector('[data-c=seguir]').focus()};
 const avanza=()=>{const p=d.querySelector('.txt');if(p&&p.textContent.length<lin[i].t.length){clearInterval(tim);p.textContent=lin[i].t;return}if(++i>=lin.length)fin();else{sfx('pagina');pinta()}};
 d.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-c]');if(b&&b.dataset.c==='saltar'){fin();return}avanza()});
 CHARLA={avanza,fin};alEsc=fin;pinta()}
/* la escena solo se ve una vez por partida */
const charlaUna=(id,cb)=>{if(P.flags&&P.flags['vis_'+id]){cb();return}charla(id,cb)};

/* ---------- contratos de las estaciones ---------- */
const FACN={mercantes:'Gremio de mercantes',armada:'Armada',piratas:'Hermandad pirata'};
const PIRNOM=['Garra Negra','el Tuerto Vell','Sal Mortimer','la Viuda Zinc','Ronco Pask','Dientes de Lata'];
function ofertasContrato(n){if(n.ofertas)return n.ofertas;const s=P.sector,o=[];
 const destinos=P.mapa.nodos.filter(m=>!m.hecho&&m.col>P.mapa.nodos[P.nodo].col);
 const est=destinos.filter(m=>m.tipo==='estacion'),comb=destinos.filter(m=>['mercante','base','pecio','planeta'].includes(m.tipo)&&!m.objetivo),ref=destinos.find(m=>m.tipo==='refugio');
 if(est.length)o.push({tipo:'escolta',fac:'mercantes',n:'Escolta',d:'Acompaña a un carguero del gremio hasta otra estación de este sector. Puede atraer emboscadas.',nodo:pick(est).id,cr:70+35*s,piezas:5});
 if(comb.length){const m=pick(comb),q=pick(PIRNOM);o.push({tipo:'caza',fac:'armada',n:'Recompensa: '+q,d:`${q} se esconde en un nodo marcado del mapa. Gana ese combate.`,nodo:m.id,cr:90+40*s,piezas:8,blanco:q})}
 o.push({tipo:'entrega',fac:'mercantes',n:'Entrega de mineral',d:'Trae mineral a cualquier estación de este sector.',cant:8+4*s,cr:40+30*s,piezas:4});
 if(ref)o.push({tipo:'contrabando',fac:'piratas',n:'Carga sin preguntas',d:'Lleva un paquete sellado al refugio pirata del sector. A la Armada no le gustará.',nodo:ref.id,cr:80+40*s,piezas:6});
 n.ofertas=barajar(o).slice(0,3);
 /* la Golondrina, nave correo, siempre tiene una entrega en el tablón */
 if(naveEs('golondrina')&&!n.ofertas.some(c=>c.tipo==='entrega'))n.ofertas[n.ofertas.length-1]=o.find(c=>c.tipo==='entrega');guardar();return n.ofertas}
function aceptarContrato(c){P.contratos=P.contratos||[];c.acept=1;P.contratos.push({...c,uid:Date.now()%1e7});if(c.nodo!=null)P.mapa.nodos[c.nodo].objetivo=1;nota('Contrato aceptado: '+c.n+'.')}
function cumplirContrato(c){P.contratos=P.contratos.filter(x=>x!==c);dar(P,{cr:c.cr,piezas:c.piezas});cambiaRep(P,c.fac,12);if(c.fac==='piratas')cambiaRep(P,'armada',-6);if(c.tipo==='caza')cambiaRep(P,'piratas',-6);
 if(c.nodo!=null&&!P.contratos.some(x=>x.nodo===c.nodo))delete P.mapa.nodos[c.nodo].objetivo;sfx('contrato');setTimeout(()=>sfx('logro'),260);const t=`Contrato cumplido: ${c.n}. +${c.cr} CR, +${c.piezas} piezas, +12 reputación con ${FACN[c.fac].toLowerCase()}.`;nota(t);return t}
function revisaContratos(n,cuando){const hechos=[];for(const c of[...(P.contratos||[])]){
 if(cuando==='llegar'&&(c.tipo==='escolta'||c.tipo==='contrabando')&&c.nodo===n.id)hechos.push(cumplirContrato(c));
 if(cuando==='ganar'&&c.tipo==='caza'&&c.nodo===n.id)hechos.push(cumplirContrato(c))}return hechos}
function fallanContratos(){for(const c of P.contratos||[]){cambiaRep(P,c.fac,-5);nota('Contrato incumplido: '+c.n+'.')}P.contratos=[]}
function htmlContratos(n){const of=ofertasContrato(n),act=P.contratos||[];
 return`<h3>Contratos activos (${act.length}/3)</h3>${act.map(c=>`<div class="item"><span class="tag" style="color:${FC[c.fac]}">${FACN[c.fac].toUpperCase()}</span><div class="col"><b>${c.n}</b><span class="nota">${c.d}${c.tipo==='entrega'?` Llevas ${P.rec.mineral}/${c.cant} mineral.`:''}</span></div>${c.tipo==='entrega'?`<button data-a="entregar" data-v="${c.uid}" ${P.rec.mineral<c.cant?'disabled':''}>Entregar</button>`:'<span class="tag">EN CURSO</span>'}</div>`).join('')||'<span class="nota">Ninguno.</span>'}
 <h3 style="margin-top:.6cqw">Tablón de la estación</h3><div class="grid g3">${of.map((c,i)=>`<div class="carta${c.acept?' bloq':''}"><span class="tag" style="color:${FC[c.fac]}">${FACN[c.fac].toUpperCase()}</span><b class="au">${c.n}</b><span class="nota">${c.d}</span><span class="nota vd">+${c.cr} CR · +${c.piezas} piezas · +reputación</span>
  <button data-a="aceptar" data-v="${i}" ${c.acept||act.length>=3?'disabled':''}>${c.acept?'Aceptado':'Aceptar'}</button></div>`).join('')}</div><span class="nota">Los contratos caducan al dejar el sector. Si no los cumples, pierdes reputación.</span>`}
const FC={mercantes:'#ffd34d',armada:'#5ce1ff',piratas:'#ff4d6d'};

/* ---------- nodos especiales del mapa ---------- */
function cerrarNodo(n,txt,tit){n.hecho=1;P.pendiente=null;if(txt)nota((tit?tit+': ':'')+txt);guardar();cerrarModales();pintarMapa();
 if(txt)modal(`<h3>${tit||'Hecho'}</h3><p>${txt}</p><button data-a="ok">Continuar</button>`,{ok:()=>{cerrarModales();irMapa()}});else irMapa()}
const opciones=ops=>`<div class="col">${ops.map((o,i)=>`<button class="${i?'sec':''}" data-a="op" data-v="${i}" ${o.ok===false?'disabled':''}>${o.t}</button>`).join('')}</div>`;
function nodoOpciones(n,avisos,tag,col,tit,desc,ops,img){
 modal(`${avisos}<div class="fila" style="align-items:flex-start">${img?im(big(img,60),7):''}<div class="col" style="flex:1"><span class="tag" style="color:${col}">${tag}</span><h3>${tit}</h3><p class="dim">${desc}</p></div></div>${opciones(ops)}`,
  {op:v=>{const r=ops[+v].ef();if(r&&r.combate){cerrarModales();toast(r.txt);combatir(r.combate,res=>{if(r.trasGanar)r.trasGanar(res);cerrarNodo(n,r.txtFin,tit)});return}if(r!==undefined)cerrarNodo(n,r,tit)}})}
let DESCUENTO=1;
const LLEGADAS={
 caido:(n,av)=>llegadaCaido(n,av),
 tormenta:(n,av)=>nodoOpciones(n,av,'PELIGRO','#ffd34d','Tormenta iónica','Rayos violetas recorren una nube de polvo cargado. Dentro brillan restos de naves antiguas.',[
  {t:'Atravesar el ojo de la tormenta',ef:()=>{if(Math.random()<.55){dar(P,{artefactos:1,mineral:6+rnd(8)});return'Sales chamuscado pero con un artefacto antiguo y mineral.'}const d=Math.round(cascoMax(P)*.15*danoTormenta());P.nave.casco=Math.max(1,P.nave.casco-d);return'Un rayo atraviesa el casco: −'+d+' casco.'}},
  {t:'Cargar el escudo con la tormenta (+2 combustible)',ok:P.nave.up.escudo>0,ef:()=>{dar(P,{combustible:2});return'El escudo absorbe la energía y la conviertes en combustible.'}},
  {t:'Esperar a que amaine (−2 raciones)',ef:()=>{dar(P,{raciones:-2});P.amenaza+=8;return'Esperas a cubierto. '+pers().n+' gana terreno.'}}],rICN(ICN.tormenta)),
 refugio:(n,av)=>{if(P.rep.piratas<-25){nodoOpciones(n,av,'HOSTIL','#ff4d6d','Refugio pirata','Los vigías te reconocen: has hundido demasiados barcos de la Hermandad. Las torretas te apuntan.',[
   {t:'Asaltar el refugio',ef:()=>({combate:combateDe('base',P.sector,{titulo:'Asalto al refugio'}),txt:'¡Al asalto!',txtFin:'El refugio queda en tus manos.'})},
   {t:'Retirarse (−1 combustible)',ok:P.rec.combustible>=1,ef:()=>{dar(P,{combustible:-1});return'Te retiras antes de que abran fuego.'}}],rICN(ICN.refugio));return}
  const usado=n.usado=n.usado||[];const done=revisaContratos(n,'llegar');
  const ops=[{t:'Descansar en la taberna (30 CR): curas al capitán, las heridas y +moral',ok:P.rec.cr>=30&&!usado.includes(0),ef:()=>{usado.push(0);dar(P,{cr:-30});P.cap.vida=statsCap(P).vidaMax;P.trip.forEach(c=>c.herida=0);moral(P,15);guardar();LLEGADAS.refugio(n,'');}},
   {t:'Sobornar a los vigías '+pers().de+' (40 CR): −30% persecución',ok:P.rec.cr>=40&&!usado.includes(1),ef:()=>{usado.push(1);dar(P,{cr:-40});P.amenaza=Math.max(0,P.amenaza-30);guardar();LLEGADAS.refugio(n,'')}},
   {t:'Reclutar a un bucanero (50 CR)',ok:P.rec.cr>=50&&P.trip.length<capTrip(P)&&!usado.includes(2),ef:()=>{usado.push(2);dar(P,{cr:-50});const c=nuevoTrip(P,null,55);toast(c.n+' se une a ti.');guardar();LLEGADAS.refugio(n,'')}},
   {t:'Zarpar',ef:()=>{cambiaRep(P,'piratas',2);return'La Hermandad te despide con un brindis.'}}];
  cerrarModales();nodoOpciones(n,av+(done.length?`<div class="panel" style="padding:.6cqw">${done.map(t=>`<span class="nota vd">${t}</span>`).join('<br>')}</div>`:''),'REFUGIO','#ff9a3c','Refugio pirata','Un asteroide hueco lleno de tabernas, apuestas y gente que no hace preguntas. Aquí la reputación pirata vale más que el dinero.',ops,rICN(ICN.refugio))},
 negro:(n,av)=>{n.hecho=1;P.pendiente=null;guardar();irNegro(n)},
 astillero:(n,av)=>{n.hecho=1;P.pendiente=null;guardar();irAstillero(n)},
 patrulla:(n,av)=>{const s=P.sector,img=raster(36,34,CAZA_A());
  if(P.rep.armada>=25){nodoOpciones(n,av,'AMISTOSA','#5ce1ff','Patrulla de la Armada','El oficial de guardia te reconoce: has hecho buenos servicios a la Armada.',[{t:'Aceptar suministros',ef:()=>{dar(P,{combustible:2,raciones:4});P.nave.casco=Math.min(cascoMax(P),P.nave.casco+Math.round(cascoMax(P)*.2));return'+2 combustible, +4 raciones y reparan el 20% del casco.'}}],img);return}
  const peaje=30*s;nodoOpciones(n,av,'CONTROL','#5ce1ff','Patrulla de la Armada','Dos cazas y una corbeta bloquean la ruta. «Carguero, prepárese para la inspección».',[
   {t:`Pagar el peaje (${peaje} CR)`,ok:P.rec.cr>=peaje,ef:()=>{dar(P,{cr:-peaje});cambiaRep(P,'armada',3);return'Pagas y te dejan pasar.'}},
   {t:'Enseñar papeles falsos',ok:P.rep.armada>=-10,ef:()=>{if(Math.random()<.6){cambiaRep(P,'armada',2);return'El oficial bosteza y te deja pasar.'}cambiaRep(P,'armada',-8);return{combate:combateDe('patrulla',s),txt:'¡Los papeles no cuelan!',txtFin:'La patrulla se retira con daños.'}}},
   {t:'Abrir fuego',ef:()=>{cambiaRep(P,'armada',-10);return{combate:combateDe('patrulla',s),txt:'¡Fuego a discreción!',txtFin:'La patrulla huye.'}}}],img)},
 elite:(n,av)=>charlaUna(escId('lug'+P.sector),()=>{const cfg=combateDe('elite',P.sector),J=ENEM[cfg.jefe];
  modal(`${av}<div class="fila" style="align-items:flex-start">${im(big(spr[cfg.jefe][0],100,90),11)}<div class="col" style="flex:1"><span class="tag rd">LUGARTENIENTE</span><h3>${J.n.split(',')[0]}</h3><span class="nota">Un jefe intermedio. Más duro que un combate normal.</span><span class="nota vd">Recompensa: un artefacto y eliges un objeto gratis.</span></div></div>
   <div class="fila"><button data-a="ir">Luchar</button><button class="sec" data-a="pasar">Pasar de largo</button></div>`,
   {ir:()=>combatir(cfg,r=>{elegirPremio(()=>{n.hecho=1;P.pendiente=null;guardar();irMapa()})}),pasar:()=>{cerrarNodo(n,'Evitas al lugarteniente.','Pasas de largo')}})})};
function elegirPremio(cb){const op=barajar(Object.keys(OBJETOS)).slice(0,3);escena='resultado';
 render(`<div class="capa"><div class="modal panel"><span class="tag au">BOTÍN DEL LUGARTENIENTE</span><h3>Elige un objeto</h3><div class="grid g3">${op.map(o=>`<button class="mej" data-a="o" data-v="${o}">${im(big(icono(OBJETOS[o].icono),48),4.8)}<b>${OBJETOS[o].n}</b><span>${OBJETOS[o].d}</span></button>`).join('')}</div></div></div>`,
  {o:v=>{P.cap.objetos.push(v);sfx('mejora');toast(OBJETOS[v].n+' equipado');cb()}})}
function irNegro(n){escena='estacion';const s=P.sector,r=P.rec;
 if(!n.stock){const esp=barajar(Object.keys(OBJETOS).filter(k=>OBJETOS[k].esp||k==='brujula')).slice(0,2),ar=barajar(armasLibres()).slice(0,2);
  n.stock=[...esp.map(id=>({k:'obj',id})),...ar.map(id=>({k:'arma',id,t:s>=3?3:2}))];guardar()}
 const pr=it=>Math.round((it.k==='arma'?ARMAS[it.id].precio*(it.t===3?4:2.2):OBJETOS[it.id].precio)*1.3*(1+.15*(s-1)));
 render(`${barraSup()}<div class="vista est">${htmlEst(NEGRO,{cl:'vi',tag:'SIN PREGUNTAS',n:'Mercado negro',frase:fraseEst(NEGRO,NEGRO.d,n)})}<div class="est-lado"><div class="est-fila"><span class="lbl">Todo a precio de contrabando</span><button data-a="zarpar">Zarpar</button></div><div class="cuerpo">
  <span class="nota">Mercancía rara a precio de contrabando. Aquí pagan bien los artefactos.</span><div class="grid g2">${n.stock.map((it,i)=>{const A=it.k==='arma'?ARMAS[it.id]:OBJETOS[it.id],p=pr(it);if(it.vendido)return'<div class="carta bloq"><span class="nota">Vendido</span></div>';
   return`<div class="item">${im(big(icono(A.icono),44),4.4)}<div class="col" style="gap:.1cqw"><b>${A.n}${it.k==='arma'?' '+TIER[it.t]+' '+etiq(it.id):''}</b><span class="nota">${A.d}</span></div><button data-a="comprar" data-v="${i}" ${r.cr<p||(it.k==='arma'&&!puedeArma(it.id,it.t))?'disabled':''}>${p} CR</button></div>`}).join('')}</div>
  <h3>Servicios</h3><div class="grid g2"><div class="item"><div class="col"><b>Vender artefactos</b><span class="nota">Tienes ${r.artefactos}. Pagan 90 CR cada uno.</span></div><button data-a="art" ${r.artefactos<1?'disabled':''}>Vender todos</button></div>
  <div class="item"><div class="col"><b>Borrar tu rastro</b><span class="nota">Un falsificador cambia tu firma de motor: −35% persecución.</span></div><button data-a="rastro" ${r.cr<60||n.rastro?'disabled':''}>${n.rastro?'Hecho':'60 CR'}</button></div></div></div></div></div>`,
  {zarpar:irMapa,comprar:v=>{const it=n.stock[+v],p=pr(it);if(r.cr<p)return;r.cr-=p;it.vendido=1;cuentaDicho();sfx('compra');if(it.k==='arma')toast(anadirArma(it.id,it.t));else{P.cap.objetos.push(it.id);toast(OBJETOS[it.id].n+' equipado')}guardar();irNegro(n)},
   art:()=>{r.cr+=r.artefactos*90;r.artefactos=0;sfx('vende');guardar();irNegro(n)},rastro:()=>{r.cr-=60;n.rastro=1;P.amenaza=Math.max(0,P.amenaza-35);sfx('compra');guardar();irNegro(n)}},irMapa)}
function irAstillero(n){escena='estacion';const r=P.rec,m=cascoMax(P),falta=m-P.nave.casco,cch=Math.ceil(falta/2),rotos=P.flota.filter(f=>f.hp<fmax(f)).length;DESCUENTO=1;
 render(`${barraSup()}<div class="vista"><div class="cab"><div><span class="tag cy">ASTILLERO ORBITAL</span><h2>Astillero</h2></div><button data-a="zarpar">Zarpar</button></div><div class="cuerpo">
  <div class="fila" style="align-items:flex-start;flex-wrap:nowrap">${im(imgNave(P.nave.id,P.nave.up,96,144,P.nave.salas),18)}<div class="col" style="flex:1">
  <span class="nota">Grúas, soldadores y piezas de segunda mano. Aquí las mejoras salen un 30% más baratas.</span>
  <div class="item"><div class="col"><b>Reparación completa del casco</b><span class="nota">${P.nave.casco}/${m}. Cuesta la mitad de chatarra que a bordo.</span></div><button data-a="rep" ${!falta||r.chatarra<cch?'disabled':''}>${falta?cch+' chatarra':'Completo'}</button></div>
  <div class="item"><div class="col"><b>Revisión del hangar</b><span class="nota">Reparan todos tus cazas (también los destruidos).</span></div><button data-a="cazas" ${!rotos||n.cazas||r.cr<40?'disabled':''}>${n.cazas?'Hecho':rotos?'40 CR':'Todo bien'}</button></div>
  <div class="item"><div class="col"><b>Mejoras de la nave con descuento</b><span class="nota">Ranuras y salas a un 70% del precio mientras estés en el astillero.</span></div><button data-a="mej">Abrir el taller</button></div></div></div></div></div>`,
  {zarpar:irMapa,rep:()=>{r.chatarra-=cch;P.nave.casco=m;sfx('repara');guardar();irAstillero(n)},cazas:()=>{r.cr-=40;n.cazas=1;P.flota.forEach(f=>f.hp=fmax(f));sfx('repara');guardar();irAstillero(n)},
   mej:()=>{DESCUENTO=.7;irNave('mej',()=>irAstillero(n))}},irMapa)}

/* ---------- eventos nuevos: encadenados entre sectores y según la tripulación ---------- */
/* sec: solo en ese sector · u: solo una vez por partida · d y t pueden ser funciones */
const tripRol=(P,r)=>P.trip.find(c=>c.rol===r&&!c.herida);
const flag=(P,k,v)=>{P.flags=P.flags||{};if(v!==undefined)P.flags[k]=v;return P.flags[k]};
EVENTOS.push(
 {id:'cartografo',sec:1,u:1,t:'El cartógrafo moribundo',d:'Un viejo cartógrafo flota en una cápsula rota. Aprieta un trozo de cristal igual que tu carta.',op:[
  {t:'Llevarlo a bordo y escucharle',ef:P=>(flag(P,'frag1',1),moral(P,5),'Antes de morir te cuenta que la carta está incompleta: en el Velo hay un segundo fragmento. Te da su cristal.')},
  {t:'Quitarle el cristal y seguir',ef:P=>(flag(P,'frag1',1),moral(P,-8),dar(P,{cr:30}),'Te quedas el cristal y sus monedas. La tripulación no dice nada, pero lo ha visto.')}]},
 {id:'fragmento',sec:2,u:1,si:P=>flag(P,'frag1'),t:'El segundo fragmento',d:'El cristal del cartógrafo vibra. Bajo una luna helada late algo con la misma luz.',op:[
  {t:'Bajar a buscarlo',ef:P=>{flag(P,'frag2',1);dar(P,{artefactos:1});return{combate:'planeta',txt:'El fragmento está en un nido. ¡Defiéndete!'}}},
  {t:'Dejarlo para otro día',ef:()=>'El cristal se apaga poco a poco.'}]},
 {id:'camara',sec:3,u:1,si:P=>flag(P,'frag2'),t:'La cámara sellada',d:'Con los dos fragmentos, la carta revela una cámara oculta en un pecio de la primera guerra.',op:[
  {t:'Abrir la cámara',ef:P=>{dar(P,{cr:200,artefactos:2});const o=pick(Object.keys(OBJETOS));P.cap.objetos.push(o);return'Dentro: 200 créditos, 2 artefactos y '+OBJETOS[o].n.toLowerCase()+'.'}}]},
 {id:'fiebre',si:P=>!!tripRol(P,'medica'),t:'Fiebre a bordo',d:P=>`Media tripulación tiene fiebre. ${tripRol(P,'medica').n} dice que puede tratarla, pero necesita mineral para los reactivos.`,op:[
  {t:'Darle 6 de mineral',si:P=>P.rec.mineral>=6,ef:P=>(dar(P,{mineral:-6}),moral(P,12),tripRol(P,'medica').xp+=3,'La fiebre baja en un día. La tripulación confía más en su médica.')},
  {t:'Poner en cuarentena a los enfermos',ef:P=>(moral(P,-10),'Funciona, pero nadie te lo agradece.')}]},
 {id:'motor',si:P=>!!tripRol(P,'mecanico'),t:'El motor tose',d:P=>`${tripRol(P,'mecanico').n} sale de la sala de máquinas cubierto de grasa: «O lo arreglo bien ahora, o nos quedamos tirados después».`,op:[
  {t:'Que lo arregle bien (10 piezas)',si:P=>P.rec.piezas>=10,ef:P=>(dar(P,{piezas:-10,combustible:2}),P.amenaza=Math.max(0,P.amenaza-10),'El motor ronronea: +2 combustible y la persecución retrocede.')},
  {t:'Un apaño rápido',ef:P=>Math.random()<.5?'El apaño aguanta.':(dar(P,{combustible:-1}),'El apaño no aguanta: −1 combustible.')}]},
 {id:'artilleros',si:P=>!!tripRol(P,'artillera'),t:'Desafío de artilleros',d:P=>`Un carguero rival reta a tu artillería a tumbar boyas. ${tripRol(P,'artillera').n} ya está calentando el cañón.`,op:[
  {t:'Apostar 40 créditos',si:P=>P.rec.cr>=40,ef:P=>Math.random()<.65?(dar(P,{cr:60}),moral(P,8),'¡Gana tu artillera! +60 créditos.'):(dar(P,{cr:-40}),'Por un pelo. Pierdes la apuesta.')},
  {t:'No apostar',ef:()=>'Mejor guardar la munición.'}]},
 {id:'rival',si:P=>!!tripRol(P,'tirador'),t:'Cazarrecompensas rival',d:P=>`Un cazarrecompensas reconoce a ${tripRol(P,'tirador').n} y le reta a un duelo a muerte.`,op:[
  {t:'Aceptar el duelo',ef:P=>{const c=tripRol(P,'tirador');if(Math.random()<.5+c.nv*.08){dar(P,{cr:70});c.xp+=4;return c.n+' dispara primero. +70 créditos de la recompensa.'}c.herida=1;return c.n+' cae herido, pero vivo.'}},
  {t:'Pagarle para que se vaya (30 CR)',si:P=>P.rec.cr>=30,ef:P=>(dar(P,{cr:-30}),'Se marcha contando las monedas.')}]},
 {id:'pelea',si:P=>!!tripRol(P,'abordador')&&P.trip.length>=2,t:'Pelea en la bodega',d:P=>`${tripRol(P,'abordador').n} y otro tripulante se pegan por la última ración de carne.`,op:[
  {t:'Racionar para todos (−3 raciones)',si:P=>P.rec.raciones>=3,ef:P=>(dar(P,{raciones:-3}),moral(P,8),'Comida para todos. Fin de la pelea.')},
  {t:'Dejar que se lo resuelvan',ef:P=>(moral(P,-6),tripRol(P,'abordador').xp+=2,'Se resuelven a puñetazos. El ambiente queda tenso.')}]},
 {id:'carrera',si:P=>!!tripRol(P,'piloto'),t:'Carrera por los escombros',d:P=>`${tripRol(P,'piloto').n} quiere apuntarse a una carrera ilegal entre restos de naves. Hay premio.`,op:[
  {t:'¡A correr!',ef:P=>Math.random()<.6?(dar(P,{cr:80,piezas:5}),'Primer puesto: +80 créditos y +5 piezas.'):(P.nave.casco=Math.max(1,P.nave.casco-10),'Te comes un escombro: −10 casco.')},
  {t:'Nada de locuras',ef:()=>'Tu piloto refunfuña.'}]},
 {id:'naufragos',t:'Náufragos',d:'Tres supervivientes de un carguero hundido hacen señas desde un trozo de casco.',op:[
  {t:'Rescatarlos',ef:P=>{if(P.trip.length<capTrip(P)){const c=nuevoTrip(P,null,80);return c.n+' se une agradecido. Los otros bajan en la próxima estación.'}cambiaRep(P,'mercantes',6);return'No te caben, pero los llevas a puerto. Los mercantes lo agradecen.'}},
  {t:'Desguazar su casco',ef:P=>(dar(P,{chatarra:25}),moral(P,-6),'+25 chatarra. Los náufragos te maldicen por la radio.')}]},
 {id:'leviatan',sec:2,u:1,t:'Leviatán del vacío',d:'Una criatura del tamaño de una estación nada entre las estrellas. Deja una estela de mineral brillante.',op:[
  {t:'Seguir su estela',ef:P=>{dar(P,{mineral:12,artefactos:1});if(Math.random()<.35){P.nave.casco=Math.max(1,P.nave.casco-14);return'+12 mineral y un artefacto, pero un coletazo: −14 casco.'}return'+12 mineral y un artefacto.'}},
  {t:'Dejarla pasar',ef:P=>(moral(P,4),'Toda la tripulación se asoma a verla. Nadie olvidará este salto.')}]},
 {id:'desertor',sec:3,t:'Desertor de la Armada',d:'Un teniente joven pide asilo. Dice conocer las rutas de las patrullas.',op:[
  {t:'Esconderlo',ef:P=>(cambiaRep(P,'armada',-10),P.amenaza=Math.max(0,P.amenaza-20),dar(P,{piezas:10}),'Te da rutas seguras y piezas de repuesto. La Armada te busca con más ganas.')},
  {t:'Entregarlo',ef:P=>(cambiaRep(P,'armada',12),dar(P,{cr:60}),moral(P,-8),'+60 créditos de recompensa. La tripulación te mira raro.')}]},
 {id:'bruja',t:'La bruja del asteroide',d:'Una anciana con implantes en los ojos lee el futuro en restos de motor.',op:[
  {t:'Pagarle 35 créditos',si:P=>P.rec.cr>=35,ef:P=>{dar(P,{cr:-35});const m=pick(MEJORAS);for(const k in m.ef){if(k==='vidaMax'){P.cap.vidaMax+=m.ef[k];P.cap.vida+=m.ef[k]}else P.cap.st[k]=(P.cap.st[k]||0)+m.ef[k]}return'«Veo… '+m.n.toLowerCase()+'». Y lo notas: '+m.d}},
  {t:'Reírse y marcharse',ef:()=>'La bruja te sonríe sin dientes.'}]},
 {id:'emisarios',camp:'ojorojo',sec:1,u:1,t:'Emisarios de Ojo Rojo',d:'Una lancha con bandera blanca: Ojo Rojo ofrece una tregua a cambio de 100 créditos.',op:[
  {t:'Pagar la tregua (100 CR)',si:P=>P.rec.cr>=100,ef:P=>(dar(P,{cr:-100}),P.amenaza=Math.max(0,P.amenaza-40),'La persecución afloja… por ahora.')},
  {t:'Enviar la respuesta a cañonazos',ef:P=>(cambiaRep(P,'piratas',-5),{combate:'emboscada',txt:'Los emisarios traían escolta.'})}]},
 {id:'huevos',sec:2,t:'Huevos en la bodega',d:'Algo ha puesto huevos entre las cajas de la bodega. Laten.',op:[
  {t:'Limpiar la bodega a tiros',ef:()=>({combate:'defensa',txt:'¡Eclosionan!'})},
  {t:'Abrir la esclusa y tirarlo todo (−20 chatarra)',ef:P=>(dar(P,{chatarra:-20}),'Adiós huevos. Adiós chatarra.')}]}
);

/* ---------- tutorial: consejos la primera vez que ves cada pantalla ---------- */
/* cada consejo: [destino, texto, si]. El texto puede ser una función, si depende de la partida o de con qué se juega. Destino: selector de la interfaz, función que da {x,y,r} del lienzo
   o un selector, o null (centro). «si»: función; el consejo solo sale si se cumple */
/* quien juega la huida entera ya ha aprendido a moverse, a coger el botín y a usar la habilidad (LEG.huida): solo se le cuenta lo que allí no sale */
const nuevoEn=()=>!LEG.huida;
/* cómo se mueve uno: con el mando, con el dedo (y dónde) o con el teclado */
const enBandas=()=>document.body.classList.contains('bandas');
const comoMover=()=>PAD.on?'Muévete con la palanca.':TACTIL?(enBandas()?`Apoya el pulgar en el círculo de la ${OPC.zurdo?'derecha':'izquierda'} y arrástralo para moverte. También vale en cualquier punto de la imagen.`:'Apoya el dedo en cualquier punto de la imagen y arrástralo: sale una palanca y te mueves hacia donde tires.')
 :`Muévete con ${['arr','izq','aba','der'].map(a=>nomTecla(teclaDe(a))).join(', ')} o con las flechas. También puedes dejar pulsado el ratón hacia donde quieras ir.`;
const dondeMover=()=>TACTIL&&!PAD.on&&enBandas()?'.bn-palanca':{x:C.pl.x*ZM,y:C.pl.y*ZM-(C.ship?0:10),r:C.ship?52:30};
const comoHab=()=>TACTIL?'Toca este botón cuando se ponga amarillo.':'Úsala con '+dichoCtl('hab')+' o tocando este botón cuando se ilumine.';
const CONSEJOS={
 mapa:[[()=>{const v=vecinos(P.nodo).map(i=>P.mapa.nodos[i]);if(!v[0])return null;const[x,y]=mapaPos(v[0]);return{x,y,r:22}},'Este es el mapa del sector. Los destinos con aro blanco están a un salto: tócalos para ver qué hay y cuánto cuesta ir.'],
  ['#persec',()=>pers().n+' te persigue. Cada salto sube esta barra; si llega al 100%, te emboscan.'],
  ['.barra-rec','Tus recursos. Cada salto gasta 1 combustible, raciones según la tripulación y sus sueldos.'],
  ['#btn-nave','Con este botón entras a tu nave: mejoras el exterior y las salas, gestionas el hangar y la tripulación, y ves las armas y sinergias del capitán.'],
  [null,'Más lejos solo se intuye si hay combate, tienda o suceso; con mejor motor ves más. Los pinchos marcan a un lugarteniente y al jefe del sector. Una línea en zigzag es un atajo por la tormenta: te saltas una parada, pero gasta más combustible y puede dañar el casco.']],
 estacion:[['.tabs','La estación libre es tu puerto seguro: compra armas y objetos, repara, contrata tripulación, vende el botín y acepta contratos.'],
  ['.tabs [data-v=ctr]','Los contratos dan créditos, piezas y reputación. El objetivo aparece en el mapa con una bandera.'],
  ['[data-a=zarpar]','Cuando acabes, zarpa para volver al mapa.']],
 /* quien ya vio el consejo antiguo de la carta solo ve el del botón nuevo */
 botonNave:[['#btn-nave','Con este botón entras a tu nave: mejoras el exterior y las salas, gestionas el hangar y la tripulación, y ves las armas y sinergias del capitán.']],
 nave2:[['.tabs','Nave: pulsa una sala del plano o una pieza del exterior para ver qué gana y mejorarla. Hangar: tus cazas. Tripulación: tu gente y quién baja contigo. Capitán: armas, sinergias y habilidad. El número junto a una pestaña avisa de lo que tienes pendiente en ella.'],
  ['.nv-lado','Tu nave de un vistazo: el casco y el botón de reparar con chatarra, los camarotes, quién baja contigo, las plazas del hangar, la armería y tu capitán.']],
 combate:[[dondeMover,()=>comoMover()+' Tus armas disparan solas al enemigo más cercano: tú acércate y esquiva.',nuevoEn],
  ['.hud .tl','Tu vida y tu nivel. El botín da experiencia: al subir de nivel eliges una de tres cartas.',nuevoEn],
  ['#hhab',()=>'Tu habilidad especial. '+comoHab(),nuevoEn],
  ['.hud .tc','La oleada, el tiempo que queda y las bajas que pide. Si llegas a esa cuota, la oleada acaba antes y cobras un premio. La última solo se gana así.']],
 /* en el prólogo no hay cazas ni posturas, y la habilidad de la nave no se enseña: eso sale siempre */
 duelo:[[dondeMover,()=>comoMover()+' Los cañones disparan solos: pon a los enemigos a tiro y esquiva.',()=>nuevoEn()&&!LEG.consejos.includes('combate')],
  ['#hgrupo','En los duelos de naves luchan tus cazas. Si los derriban, repáralos con chatarra en el hangar.',()=>C.ft.length>0],
  ['#hpos',()=>'Las posturas: Fuego dispara más rápido, Defensa carga el escudo y aguanta más, y Huida corre. '+(TACTIL?'Toca una':`Con ${dichoCtl('post')} pasas a la siguiente, o toca una`)+' para cambiar, también en mitad del combate.'],
  ['#hhab',()=>'La habilidad de tu nave; cada estilo de carguero tiene la suya. '+comoHab()]],
 /* la primera vez que un arma llega a rango III (lo llama elegirRama, cartas.js, y deja el arma en CONS_ARMA) */
 evolucion:[[null,()=>{const a=CONS_ARMA,o=EVOS[a.id].obj,n=ARMAS[a.id].n;return P.cap.objetos.includes(o)?`Tu arma «${n}» ya está a rango III y llevas el objeto que la hace evolucionar: ${OBJETOS[o].n}. La carta te saldrá la próxima vez que subas de nivel.`:`Tu arma «${n}» ya está a rango III y todavía puede evolucionar: le falta un objeto, ${OBJETOS[o].n}. Búscalo en las tiendas. Lo tienes apuntado en Tu nave, pestaña Capitán.`}]]};
let CONS_ARMA=null;
let CONSJ=null;
const EN_BANDA={'#hhab':'.bn-hab','#hpos':'.bn-post'};
/* consejos de la carta: el recorrido entero la primera vez; si ya lo viste, solo el del botón «Tu nave» */
/* quien se salta el prólogo llega a la carta con una cinemática encima: se espera a que acabe */
let esperaMapa=0;
function consejosMapa(){clearTimeout(esperaMapa);if(escena==='transicion'){esperaMapa=setTimeout(consejosMapa,400);return}if(escena==='mapa')consejos((LEG.consejos||[]).includes('mapa')?'botonNave':'mapa')}
/* cierra el consejo en pantalla; si se interrumpe (cambio de pantalla o ventana encima), vuelve a salir más adelante */
function cerrarConsejo(){if(!CONSJ)return;const id=CONSJ.id;CONSJ.fin();LEG.consejos=(LEG.consejos||[]).filter(x=>x!==id)}
function consejos(id,intento=0){if(OPC.consejos===false||!P)return;LEG.consejos=LEG.consejos||[];if(LEG.consejos.includes(id)||CONSJ)return;
 if(UI.querySelector('.capa')){if(intento<240){/* dos minutos: puede haber una conversación entera delante */const e0=escena;setTimeout(()=>{if(escena===e0)consejos(id,intento+1)},500)}return}
 LEG.consejos.push(id);if(id==='mapa'&&!LEG.consejos.includes('botonNave'))LEG.consejos.push('botonNave');guardarLegado();const lista=CONSEJOS[id].filter(([d,,si])=>(!si||si())&&(!d||typeof d==='function'||UI.querySelector(d)));if(!lista.length)return;
 const pausado=escena==='combate'&&C&&C.estado==='jugando';if(pausado)C.estado='tutorial';
 const caja=document.createElement('div');caja.id='consejo';caja.className='globo';const res=document.createElement('div');res.id='resalte';JUEGO.append(res,caja);
 let i=0;const esc0=alEsc,banda=el=>{document.querySelectorAll('.senalado').forEach(e=>e.classList.remove('senalado'));document.body.classList.toggle('senala',!!el);if(el)el.classList.add('senalado')};
 const fin=()=>{caja.remove();res.remove();banda(null);CONSJ=null;alEsc=esc0;if(pausado&&C&&C.estado==='tutorial')C.estado='jugando'};
 const pon=()=>{const[d,t]=lista[i],J=JUEGO.getBoundingClientRect(),q=J.width/100;let r=null,eb=null;const o=typeof d==='function'?d():d;
  if(o&&typeof o==='object'){const k=J.width/W;r={l:(o.x-o.r)*k,t:(o.y-o.r)*k,w:o.r*2*k,h:o.r*2*k}}
  else if(o){/* con los controles en los lados, el botón de verdad está en la banda, fuera de la imagen */let el=UI.querySelector(o);if(!el||!el.getClientRects().length)eb=el=document.querySelector(EN_BANDA[o]||o);
   if(el){const b=el.getBoundingClientRect();r={l:b.left-J.left,t:b.top-J.top,w:b.width,h:b.height}}}
  banda(eb);
  /* con el dedo, el guante hace el gesto sobre lo que se señala (gesto.js) */
  CONSJ.gesto=!TACTIL||PAD.on?null:d===dondeMover?(eb?'mov':null):{'#hhab':'hab','#hpos':'pos'}[d]||null;
  caja.innerHTML=`<span class="cj-tit">Consejo${lista.length>1?' '+(i+1)+' de '+lista.length:''}</span><p>${typeof t==='function'?t():t}</p><div class="fila"><button class="sec" data-k="no">No más consejos</button><button data-k="ok">${i<lista.length-1?'Siguiente':'Entendido'}</button></div>`;
  if(eb)/* todo lo de dentro se oscurece y el marco lo lleva la banda */Object.assign(res.style,{display:'block',left:'-40px',top:'-40px',width:0,height:0});
  else if(r){const m=.6*q;Object.assign(res.style,{display:'block',left:r.l-m+'px',top:r.t-m+'px',width:r.w+2*m+'px',height:r.h+2*m+'px'})}else res.style.display='none';
  const cw=caja.offsetWidth,ch=caja.offsetHeight;let x,y;
  if(!r){x=(J.width-cw)/2;y=(J.height-ch)/2}
  else if(eb){/* al lado de la palanca se deja sitio para el guante */const h=(CONSJ.gesto==='mov'?9:1.5)*q;x=r.l<0?h:J.width-cw-h;y=Math.max(4*q,Math.min(J.height-ch-q,r.t+r.h/2-ch/2))}
  else{x=Math.max(q,Math.min(J.width-cw-q,r.l+r.w/2-cw/2));y=r.t+r.h+1.5*q;if(y+ch>J.height-q)y=r.t-ch-1.5*q;if(y<q){y=Math.max(q,Math.min(J.height-ch-q,r.t));x=r.l>J.width/2?r.l-cw-1.5*q:r.l+r.w+1.5*q}}
  caja.style.left=x+'px';caja.style.top=y+'px';caja.querySelector('[data-k=ok]').focus()};
 caja.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;sfx(b.dataset.k==='no'?'cierra':'pagina');if(b.dataset.k==='no'){OPC.consejos=false;guardarOpc();fin();toast('Consejos desactivados. Puedes reactivarlos en Opciones.');return}if(++i>=lista.length)fin();else pon()});
 CONSJ={fin,esc:escena,id};alEsc=fin;pon()}

/* ---------- prólogo: la cinemática A1 y, si se quiere, la huida jugable (js/prologo-j.js) ---------- */
function ofrecerPrologo(seguir){
 modal(`<span class="tag au">PRÓLOGO</span><h3>¿Aprender a jugar?</h3><p class="dim">Un prólogo corto y guiado: escapa de Puerto Garfio, la guarida de Ojo Rojo. Aprendes a luchar a pie y a pilotar tu carguero mientras huyes. Dura unos tres minutos y no puedes morir.</p>
  <div class="fila"><button data-a="pro">Jugar el prólogo</button><button class="sec" data-a="sin">Saltarlo</button></div>`,
  {pro:()=>{cerrarModales();/* las voces de los avisos se van cargando mientras se ve la cinemática */PROLOGO_J.cargaVocesJ();cinematicaPrologo(()=>prologoJugable(()=>{LEG.prologo=1;guardarLegado();guardar();irMapa();toast('Partida guardada automáticamente en cada salto.')}))},
   sin:()=>{LEG.prologo=1;guardarLegado();cerrarModales();cinematicaPrologo(salt=>salt?seguir():cinematica('a2',()=>{irMapa();verCapitulo(()=>toast('Partida guardada automáticamente en cada salto.'))},seguir))}})}
/* consejos al entrar por primera vez en la estación y en la nave */
{const _e=irEstacion,_n=irNave;
 irEstacion=function(...a){_e(...a);setTimeout(()=>escena==='estacion'&&UI.querySelector('[data-v=ctr]')&&consejos('estacion'),350)};
 irNave=function(...a){_n(...a);setTimeout(()=>escena==='nave'&&consejos('nave2'),350)}}
