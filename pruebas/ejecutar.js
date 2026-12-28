/* La Sombra del Leviatán: pruebas automáticas
   Abren el juego en un navegador (Playwright + Chromium), juegan los flujos importantes y fallan si
   algo se atasca, no aparece donde debe o salta un error de JavaScript.
   Uso:  node pruebas/ejecutar.js            todas las pruebas
         node pruebas/ejecutar.js combate    solo las que contienen «combate» en el nombre
         node pruebas/ejecutar.js --parte=1/4   la primera de cuatro partes (para pasarlas a la vez)
   Con --lento se mide además el tiempo de generar los escenarios con la CPU 4 veces más lenta (móvil de gama media). */
const path=require('path');
let chromium,devices;
try{({chromium,devices}=require('playwright'))}catch(e){console.error('Falta Playwright. Instálalo con:  npm install  y  npx playwright install chromium');process.exit(2)}
/* el juego que se abre es el junto (juego/dist): se rehace si han cambiado los archivos sueltos. En GitHub no: allí tiene que venir ya al día */
{const J=require('../herramientas/juntar.js');if(process.env.CI){if(!J.alDia()){console.error('juego/dist no está al día: node herramientas/juntar.js');process.exit(1)}}else J.escribe()}
const URL_JUEGO='file://'+path.resolve(__dirname,'../juego/index.html').replace(/\\/g,'/');
const filtro=process.argv.slice(2).filter(a=>!a.startsWith('--'))[0]||'';
const LENTO=process.argv.includes('--lento');
/* --parte=2/4: solo una de cada cuatro pruebas, para pasarlas a la vez en varias ventanas */
const PARTE=(process.argv.find(x=>x.startsWith('--parte='))||'').slice(8).split('/').map(Number);

/* ---------- utilidades ---------- */
let ULTIMA=null;/* última página abierta: si una prueba falla, se guarda su captura en pruebas/fallos/ */
const esperar=ms=>new Promise(r=>setTimeout(r,ms));
function afirmar(cond,msg){if(!cond)throw new Error(msg)}
/* el juego servido como en la web, para lo que abriendo el archivo suelto no va igual (instalarse, recargar con la partida guardada) */
async function servir(){const fs=require('fs'),RAIZJ=path.join(__dirname,'..','juego'),TIPO={html:'text/html',js:'text/javascript',css:'text/css',png:'image/png',webp:'image/webp',woff2:'font/woff2',mp3:'audio/mpeg',webmanifest:'application/manifest+json'};
 const sv=require('http').createServer((q,r)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f==='/juego/')f='/juego/index.html';const a=path.join(RAIZJ,f.replace(/^\/juego\//,''));fs.readFile(a,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':TIPO[a.split('.').pop()]||'application/octet-stream'});r.end(d)})});await new Promise(k=>sv.listen(0,'127.0.0.1',k));sv.unref();
 return{url:`http://127.0.0.1:${sv.address().port}/juego/`,cierra:()=>sv.close()}}
async function abrir(b,ctxOpc={viewport:{width:1280,height:720}},url=URL_JUEGO){const ctx=await b.newContext(ctxOpc),p=await ctx.newPage(),errores=[];
 p.on('pageerror',e=>errores.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|net::ERR|^Access to font at 'file:/.test(m.text()))errores.push(m.text())});
 /* lo que se carga después de la portada (dist/luego.js) también tiene que estar, al abrir y al recargar */
 for(const k of['goto','reload']){const f=p[k].bind(p);p[k]=async(...a)=>{const r=await f(...a);await p.waitForFunction(()=>window.RESTO_LISTO);return r}}
 /* cada prueba abre un contexto aislado del navegador: el almacenamiento ya empieza vacío */
 await p.goto(url);await p.waitForFunction(()=>typeof irTitulo==='function'&&document.querySelector('[data-a="nueva"]'));await esperar(300);
 /* si el capitán sube de nivel a mitad de un bucle de pasoCombate, el combate se queda en pausa con el menú de mejoras
    y el bucle no avanza (así fallaban a veces las pruebas): se elige la primera mejora con un clic, como haría el jugador */
 /* sin objetivos ni terreno al azar, para que las pruebas de enemigos no dependan de dónde caiga una caja: las pruebas que los miran los piden */
 await p.evaluate(()=>{window.__objetivo='no';window.__sinTerreno=1;window.__sinMira=1;const paso0=pasoCombate;window.pasoCombate=function(dt){if(C&&C.estado==='nivel'){const b=document.querySelector('[data-a="m"]'),pl=C.pl,hp=pl.hp,mx=pl.max;if(b)b.click();
  /* la mejora «Aguante» recalcula la vida máxima: si la prueba la había subido a 9999, se conserva */
  if(mx>=9000){pl.max=mx;pl.hp=hp}}
  /* la ficha de «Nuevo enemigo» pausa el combate a propósito hasta que el jugador pulsa «¡Entendido!»: la prueba la cierra
     como haría él y repite el paso, que se fue en abrir la ficha (si no, una prueba que cuenta con un solo paso lo pierde) */
  let r=paso0(dt);if(typeof FICHA!=='undefined'&&FICHA){FICHA.cerrar();r=paso0(dt)}return r}});
 p.errores=errores;p.cerrar=()=>ctx.close();ULTIMA=p;return p}
/* para las pruebas que recargan y esperan encontrar lo guardado: abriendo el archivo suelto, con el equipo cargado, el navegador a veces recarga sin
   leerlo (5 de cada 100; servido, como lo tienen los jugadores, 0 de 148) */
async function abrirWeb(b){const sv=await servir(),p=await abrir(b,{viewport:{width:1280,height:720},serviceWorkers:'block'},sv.url),cie=p.cerrar;p.cerrar=async()=>{await cie();sv.cierra()};return p}
const sinConsejos=p=>p.evaluate(()=>{OPC.consejos=false;document.querySelectorAll('[data-k="no"]').forEach(e=>e.click())});
async function partida(p,cap='varo',nave='mula'){await p.evaluate(([c,n])=>{OPC.consejos=false;LEG.prologo=1;nuevaPartida(c,n,{});prepararPartida();irMapa()},[cap,nave]);await sinConsejos(p)}
/* gana el combate en curso: acaba con los enemigos y el tiempo de cada oleada hasta que salen los resultados */
async function ganar(p,maxMs=40000){const t0=Date.now();while(Date.now()-t0<maxMs){const est=await p.evaluate(()=>{if(!C)return escena;if(C.estado==='nivel'){const b=document.querySelector('[data-a="m"]');if(b)b.click()}
  for(const e of C.en)e.hp=0;if(C.timer>.2)C.timer=.1;if(C.cuota>0&&C.inter<=0)C.bajasOla=C.cuota;if(C.puerta){C.pl.x=W/2;C.pl.y=34}return'combate'});if(est!=='combate')return est;await sinConsejos(p);await esperar(250)}return'atascado'}
async function combatir(p,expr){await p.evaluate(e=>{cerrarModales();C=null;P.cap.vida=9999;P.nave.casco=9999;combatir(eval(e),()=>{});
  /* la vida en combate se limita al máximo normal: se sube aquí para que nadie muera mientras la prueba espera */
  if(C&&C.pl){C.pl.hp=C.pl.max=9999}
  /* la presentación del jefe se salta: tiene su propia prueba */if(typeof PRES_J!=='undefined'&&PRES_J)PRES_J()},expr);await esperar(400);await sinConsejos(p)}

/* ---------- pruebas ---------- */
const PRUEBAS={
 'arranque: el título carga y muestra el menú':async b=>{const p=await abrir(b);
  for(const a of['nueva','legado','bitacora','ayuda','opc'])afirmar(await p.isVisible(`[data-a="${a}"]`),'no se ve el botón '+a);return p},
 'versión: cada archivo del juego lleva la versión actual y se ve en el título':async b=>{const p=await abrir(b);
  const fs=require('fs'),html=fs.readFileSync(path.resolve(__dirname,'../juego/index.html'),'utf8'),v=await p.evaluate(()=>VERSION);
  /* el código principal lo pide la página según el idioma, con la misma versión que luego.js */const URLS=[...html.matchAll(/(?:src|href)="((?:dist|js|css)\/[^"]+)"|url\((img\/[^)]+)\)/g)].map(m=>m[1]||m[2]).concat(await p.evaluate(()=>CODIGO)),sin=URLS.filter(u=>!u.endsWith('?v='+v));afirmar(URLS.length>=4,'la página no pide los archivos juntos: '+URLS.join(', '));
  afirmar(/^0\.\d+\.\d+$/.test(v),'la versión no es 0.x: '+v);afirmar(!sin.length,'archivos sin ?v='+v+': '+sin.join(', ')+' (usa node herramientas/version.js)');
  afirmar((await p.textContent('#inicio .ini-ver')).includes(v),'el título no muestra la versión');return p},
 'partida nueva: capitán, carguero y mapa':async b=>{const p=await abrir(b);await p.click('[data-a="nueva"]');await p.click('[data-a="sig"]');await p.click('[data-a="nave"][data-v="ballena"]');
  await p.click('[data-a="zarpar"]');await esperar(500);afirmar(await p.evaluate(()=>!!P&&P.nave.id==='ballena'),'no se creó la partida');return p},
 'naves desbloqueables: licencia con renombre y trofeos, rasgos, cazas de su estilo y un duelo con cada una':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{LEG.renombre=0;LEG.trofeos={};selCap='varo';selNave='morsa';irNueva(2)});await esperar(300);
  afirmar(await p.isDisabled('[data-a="zarpar"]'),'se puede zarpar con una nave bloqueada');afirmar(await p.isDisabled('[data-a="comprar"]'),'se puede comprar sin renombre');
  await p.evaluate(()=>{LEG.renombre=60;ganaTrofeos(2);irNueva(2)});await esperar(200);await p.click('[data-a="comprar"]');await esperar(300);await p.click('[data-c="saltar"]');await esperar(300);
  afirmar(await p.evaluate(()=>naveLibre('morsa')&&LEG.renombre===0&&trofeos()===0),'la compra no descuenta renombre y trofeos');
  afirmar(!(await p.isDisabled('[data-a="zarpar"]')),'tras comprarla no se puede zarpar');
  const nuevas=await p.evaluate(()=>SHIPS.filter(s=>s.precio).map(s=>s.id));afirmar(nuevas.length===14,'no hay 14 naves desbloqueables');
  for(const id of nuevas){await partida(p,'varo',id);
   const e=await p.evaluate(()=>{const st=stNave(P),suma=Object.values(st).reduce((a,v)=>a+v,0);return{suma,min:Math.min(...Object.values(st)),max:Math.max(...Object.values(st)),flota:P.flota.length,canon:P.nave.up.canon,vis:!!VIS[P.nave.id]}});
   afirmar(e.suma===13&&e.min>=(id==='arcap'?0:1)&&e.max<=5,id+': los atributos no suman 13 entre 1 y 5 (la nave Arca puede tener el hangar a 0)');afirmar(e.vis,id+': no tiene anclajes de mejoras');
   if(id==='colmena')afirmar(e.flota===3,'la Colmena no empieza con tres cazas');if(id==='almirante')afirmar(e.canon===2,'el Almirante no lleva el láser pesado');
   await combatir(p,"combateDe('pecio',1)");await p.evaluate(()=>{C.pl.hab=0;HABPED=1});await esperar(300);afirmar(await p.evaluate(i=>C&&C.d.id===i,id),id+': el duelo no usa la nave')}
  afirmar(await p.evaluate(()=>{P.nave.id='samaritana';return topeRanura('torretas')===0}),'la Samaritana admite torretas');
  /* cazas con el estilo de la nave: sprites de los nueve estilos y nombres propios */
  afirmar(await p.evaluate(()=>Object.keys(NOM_CAZA).every(e=>Object.keys(FT).every(t=>[1,2,3].every(nv=>spr[spCaza(t,nv,e)]&&spr[spCaza(t,nv,e)][0].width>0)))),'falta el sprite de algún caza por estilo');
  afirmar(await p.evaluate(()=>{P.nave.id='bandera';const a=nomCaza('avispa');P.nave.id='mula';return a==='Navaja'&&nomCaza('avispa')==='Avispa'}),'los nombres de los cazas no cambian con la nave');
  afirmar(await p.evaluate(()=>[13,14,15].every(()=>{P.nave.id='ballena';const a=stNave(P);P.nave.id='cuervo';const c=stNave(P);return Object.values(a).reduce((x,y)=>x+y)===13&&Object.values(c).reduce((x,y)=>x+y)===13})),'Ballena o Cuervo no suman 13');
  await p.evaluate(()=>{C=null});return p},
 'carta del vacío: tras la primera victoria se elige ruta y las dormidas no dejan seguir':async b=>{const p=await abrir(b);
  await p.click('[data-a="nueva"]');await esperar(200);afirmar(!(await p.$('.carta-v')),'la carta aparece sin haber ganado la campaña');
  await partida(p);await p.evaluate(()=>{P.sector=3;irFin(true)});await esperar(600);afirmar(await p.evaluate(()=>cartaAbierta()&&LEG.ganadas.ojorojo===1),'ganar no abre la carta');
  await p.evaluate(()=>irTitulo());await esperar(200);await p.click('[data-a="nueva"]');await esperar(300);
  afirmar(await p.evaluate(()=>document.querySelectorAll('.carta-v .placa').length===7),'la carta no muestra sus siete caras');
  await p.click('[data-a="cara"][data-v="4"]');await esperar(200);afirmar(await p.isDisabled('[data-a="sig"]'),'una ruta dormida deja seguir');
  await p.click('[data-a="cara"][data-v="0"]');await esperar(200);await p.click('[data-a="sig"]');await esperar(200);
  afirmar(await p.$('[data-a="cap"]'),'no se llega a elegir capitán');await p.click('[data-a="volver"]');await esperar(200);
  afirmar(await p.$('.carta-v'),'volver desde el capitán no regresa a la carta');return p},
 'eventos de naves: rebajan la licencia a la mitad y la compra muestra su escena':async b=>{const p=await abrir(b);await partida(p);
  /* evento con pago: la Colmena */
  await p.evaluate(()=>{P.rec.cr=300;const n=P.mapa.nodos[P.nodo];n.ev='nv_colmena';abrirEvento(n)});await esperar(300);await p.click('[data-a="op"][data-v="0"]');await esperar(300);
  afirmar(await p.evaluate(()=>LEG.rebajas.colmena===1&&precioNave(SHIPS.find(s=>s.id==='colmena')).ren===35),'el evento de la Colmena no rebaja su licencia');
  afirmar(await p.evaluate(()=>!eventoNaveOk({nave:'colmena'})),'el evento sigue saliendo con la nave ya rebajada');
  /* evento con combate: la Morsa (solo se rebaja si se gana) */
  await p.evaluate(()=>{cerrarModales();P.cap.vida=9999;const n=P.mapa.nodos[P.nodo];n.ev='nv_morsa';n.hecho=0;abrirEvento(n)});await esperar(300);await p.click('[data-a="op"][data-v="0"]');await esperar(500);await sinConsejos(p);
  afirmar(await p.evaluate(()=>!LEG.rebajas.morsa),'la Morsa se rebaja antes de ganar el combate');afirmar(await ganar(p)==='resultado','el combate del evento no termina');
  await p.click('[data-a="ok"]');await esperar(400);afirmar(await p.evaluate(()=>LEG.rebajas.morsa===1),'ganar el combate del evento no rebaja la Morsa');
  /* compra con la rebaja y escena */
  await p.evaluate(()=>{P=null;LEG.renombre=35;LEG.trofeos={ojorojo:2};selNave='colmena';irNueva(2)});await esperar(300);await p.click('[data-a="comprar"]');await esperar(500);
  afirmar(await p.$('.charla'),'comprar la licencia no muestra la escena de la nave');afirmar(await p.evaluate(()=>naveLibre('colmena')&&LEG.renombre===0),'la compra rebajada no cobra bien');
  await p.click('[data-c="saltar"]');await esperar(300);afirmar(await p.evaluate(()=>!document.querySelector('.charla')&&!!document.querySelector('.np')),'la escena no vuelve al carguero');return p},
 'arcos de capitanes: capítulo al zarpar, evento final y repaso en la bitácora':async b=>{const p=await abrir(b);
  afirmar(await p.evaluate(()=>Object.keys(CAPITANES).every(id=>ARCOS[id]&&ARCOS[id].cap.length===3)),'algún capitán no tiene sus tres capítulos');
  await p.evaluate(()=>{OPC.consejos=false;LEG.prologo=1;LEG.maes={nera:500};selCap='nera';selNave='mula';zarparCon({})});await esperar(600);
  /* Ojo Rojo abre con la película A2 (no con la escena de diálogo antigua): se salta y después sale el capítulo */
  afirmar(await p.$('.saltar-cine'),'al zarpar con Ojo Rojo no sale la película A2');
  for(let i=0;i<8;i++){if(await p.$('.saltar-cine')){await p.click('.saltar-cine');await esperar(400)}else if(await p.$('.charla')){await p.click('.charla [data-c="saltar"]');await esperar(300)}else break}
  afirmar(await p.evaluate(()=>LEG.arcos.nera.vis===1),'al zarpar no se ve el primer capítulo');
  await p.evaluate(()=>{LEG.arcos.nera.vis=3;const n=P.mapa.nodos[P.nodo];n.ev='arco_nera';abrirEvento(n)});await esperar(300);
  afirmar(await p.evaluate(()=>eventoArcoOk({cap:'nera'})),'el evento final no está disponible con maestría 5');
  await p.click('[data-a="op"][data-v="1"]');await esperar(300);afirmar(await p.evaluate(()=>LEG.arcos.nera.fin===2&&!eventoArcoOk({cap:'nera'})),'la decisión del arco no se guarda');
  await p.evaluate(()=>{cerrarModales();P=null;irBitacora('hist')});await esperar(300);await p.click('[data-a="arco"][data-v="nera:2"]');await esperar(400);
  afirmar(await p.$('.charla'),'el repaso del capítulo no se abre');await p.click('.charla [data-c="saltar"]');await esperar(200);return p},
 'guardado: la partida se recupera al recargar':async b=>{const p=await abrirWeb(b);await partida(p);await p.evaluate(()=>{P.rec.cr=777;guardar()});await p.reload();await p.waitForSelector('[data-a="cont"]');
  await p.click('[data-a="cont"]');await esperar(400);afirmar(await p.evaluate(()=>P&&P.rec.cr===777),'no se recuperó la partida');return p},
 'combate de abordaje: se gana y salen los resultados':async b=>{const p=await abrir(b);await partida(p);await p.evaluate(()=>{window.__sinTerreno=0});await combatir(p,"combateDe('mercante',1)");afirmar(await ganar(p)==='resultado','el abordaje no terminó');return p},
 'combate espacial: se gana y la nave gira':async b=>{const p=await abrir(b);await partida(p);await combatir(p,"combateDe('pecio',1)");
  await p.keyboard.down('ArrowRight');await esperar(600);await p.keyboard.up('ArrowRight');afirmar(await p.evaluate(()=>Math.abs(C.pl.ang)<.6),'la nave no gira hacia donde se mueve');
  afirmar(await ganar(p)==='resultado','el combate espacial no terminó');return p},
 'combate en planeta: se gana':async b=>{const p=await abrir(b);await partida(p);await p.evaluate(()=>{window.__sinTerreno=0});await combatir(p,"combateDe('planeta',2)");afirmar(await ganar(p)==='resultado','el combate en planeta no terminó');return p},
 'jefes: los seis terminan al vencer, también con una subida de nivel abierta':async b=>{const p=await abrir(b);await partida(p);
  for(const[t,s]of[['jefe',1],['jefe',2],['jefe',3],['elite',1],['elite',2],['elite',3]]){await combatir(p,`combateDe('${t}',${s})`);await esperar(1500);
   await p.evaluate(()=>{if(C&&C.jefe){C.jefe.hp=0;C.nivPend=1}});await esperar(3500);const est=await ganar(p,20000);afirmar(est==='resultado',`el combate ${t} ${s} se quedó ${est}`)}return p},
 'legado: muerte, pecio del caído, maestría, preparativos y reliquias':async b=>{const p=await abrir(b);await partida(p);
  await p.evaluate(()=>{P.sector=3;P.stats.combates=30;P.rec.cr=300;P.cap.objetos.push('reloj');P.trip.forEach(c=>c.nv=3);irFin(false)});
  const L=await p.evaluate(()=>({caido:!!LEG.caido,maes:LEG.maes.varo,marca:LEG.marcaMax,vet:(LEG.vet||[]).length}));
  afirmar(L.caido&&L.maes>0&&L.marca===1&&L.vet>0,'el legado no se actualizó: '+JSON.stringify(L));
  await p.evaluate(()=>{LEG.renombre=999;LEG.mej.push('astillero','reliquia');LEG.sellos={recluta:3,repuestos:60};guardarLegado();selCap='varo';selNave='mula';irPreparativos()});
  /* cada bloque de la lista de despegue muestra sus opciones a la derecha */
  for(const[sec,a,v]of[['marca','marca','1'],['mod','mod','escudo'],['reliq','rel','0']]){await p.click(`[data-a="sec"][data-v="${sec}"]`);await p.click(`[data-a="${a}"][data-v="${v}"]`)}await p.click('[data-a="zarpar"]');await esperar(600);
  const N=await p.evaluate(()=>({marca:P.marca,escudo:P.nave.up.escudo,caido:!!P.caido&&P.caido.sector===3,sellos:P.trip.some(c=>c.nv===3)&&!Object.keys(LEG.sellos).length}));afirmar(N.marca===1&&N.escudo===1&&N.caido&&N.sellos,'los preparativos no se aplicaron: '+JSON.stringify(N));return p},
 'destinos: cada destino especial abre sus opciones':async b=>{const p=await abrir(b);await partida(p);
  for(const t of['arena','faro','contrab','nebciega','leviatan','tormenta','refugio','negro','astillero']){await p.evaluate(t=>{cerrarModales();irMapa();const n=P.mapa.nodos[3];n.tipo=t;n.hecho=0;P.nodo=3;P.rec.cr=500;llegarNodo([])},t);await esperar(300);
   afirmar(await p.evaluate(()=>document.querySelectorAll('[data-a]').length>2),'el destino '+t+' no muestra nada')}return p},
 'nave: mejoras, salas, plano y cazas por nivel':async b=>{const p=await abrir(b);await partida(p);await p.evaluate(()=>{P.rec.cr=9999;P.rec.repuestos=2999;irNave('salas')});await esperar(300);
  const antes=await p.evaluate(()=>spr.ship[0].toDataURL().length);await p.click('[data-a="selN"][data-v="s:bodega"]');await esperar(200);await p.click('[data-a="sala"][data-v="bodega"]');await esperar(300);
  afirmar(await p.evaluate(()=>spr.ship[0].toDataURL().length)!==antes,'comprar una sala no cambia el dibujo de la nave');
  await p.evaluate(()=>irNave('mej'));await p.click('[data-a="selN"][data-v="r:motor"]');await esperar(200);await p.click('[data-a="ran"][data-v="motor"]');await esperar(300);afirmar(await p.evaluate(()=>P.nave.up.motor===2),'no se compró el motor');
  const falta=await p.evaluate(()=>{const f=[];for(const t of Object.keys(FT))for(const nv of[1,2,3])if(!spr[spCaza(t,nv)])f.push(t+' '+nv);return f});afirmar(!falta.length,'faltan cazas: '+falta.join(', '));return p},
 'ayuda, legado por pestañas y modo de pruebas':async b=>{const p=await abrir(b);await p.click('[data-a="ayuda"]');
  for(const t of['bas','com','nav','cam','leg']){await p.click(`[data-a="ayt"][data-v="${t}"]`);afirmar(await p.isVisible(`.ayp[data-p="${t}"]`),'la ayuda no cambia a '+t)}await p.click('[data-a="ok"]');
  await p.click('[data-a="legado"]');for(const t of['ven','cap','des','taq','hoja']){await p.click(`[data-a="tab"][data-v="${t}"]`);afirmar(await p.isVisible(`[data-a="tab"][data-v="${t}"].on`),'el legado no cambia a '+t)}
  afirmar(!(await p.isVisible('#btnPruebas')),'el modo de pruebas se ve sin pedirlo');
  await p.goto(p.url()+'?pruebas=1');await p.waitForSelector('#btnPruebas');await partida(p);await p.click('#btnPruebas');
  for(const i of[0,3,5])await p.click(`[data-a="pr"][data-v="${i}"]`);await p.click('[data-a="ok"]');
  const r=await p.evaluate(()=>({s:P.sector,cr:P.rec.cr,mot:P.nave.up.motor}));afirmar(r.s===2&&r.cr>=1000&&r.mot===3,'los atajos no funcionan: '+JSON.stringify(r));return p},
 'sonido: tema de cada pantalla, música adaptativa y efectos':async b=>{const p=await abrir(b);await p.click('[data-a="opc"]');await p.click('[data-a="ok"]');await esperar(300);
  const tema=()=>p.evaluate(()=>MUS.id);afirmar(await p.evaluate(()=>!!AC&&!!BUS),'no se crea el audio');afirmar(await tema()==='titulo','en el título no suena su tema: '+await tema());
  await partida(p);await esperar(200);afirmar(await tema()==='mapa1','en el mapa no suena el tema del sector: '+await tema());
  await combatir(p,"combateDe('mercante',1)");await esperar(200);afirmar(await tema()==='combate1','en combate no suena su tema: '+await tema());
  await p.evaluate(()=>{for(const k of Object.keys(SFX)){ult[k]=0;sfx(k)}});await esperar(300);
  await p.evaluate(()=>{C.inter=0;C.pl.hp=C.pl.max*.2});await esperar(200);let m=await p.evaluate(()=>({i:MUS.intObj,pe:MUS.peligro}));afirmar(m.i>=2&&m.pe,'la música no reacciona al combate: '+JSON.stringify(m));
  await combatir(p,"combateDe('jefe',2)");await esperar(600);afirmar(await tema()==='jefe2','con el jefe no suena su tema: '+await tema());
  await p.evaluate(()=>{if(C.jefe)C.jefe.hp=C.jefe.max*.3});await esperar(200);m=await p.evaluate(()=>({i:MUS.intObj,tr:MUS.transObj}));afirmar(m.i===3&&m.tr===1,'la fase final del jefe no cambia la música: '+JSON.stringify(m));
  await combatir(p,"combateDe('jefe',3)");await esperar(300);afirmar(await tema()==='final3','el jefe final no tiene su tema: '+await tema());return p},
 'sonido: nadie pide un efecto que no existe y todos tienen su nivel medido':async b=>{const p=await abrir(b),fs=require('fs'),D=path.resolve(__dirname,'../juego/js'),F=fs.readdirSync(D).filter(f=>f.endsWith('.js'));
  const pedidos={};for(const f of F){const t=fs.readFileSync(D+'/'+f,'utf8');for(const m of t.matchAll(/\bsfx\(\{([^}]*)\}/g))for(const q of m[1].matchAll(/:'(\w+)'/g))pedidos[q[1]]=f;for(const m of t.matchAll(/\bsfx\(([^,)]*)/g)){const a=m[1],q=/\?/.test(a)?[...a.slice(a.indexOf('?')).matchAll(/'(\w+)'/g)].map(x=>x[1]):/^'(\w+)'$/.test(a)?[a.slice(1,-1)]:[];for(const n of q)pedidos[n]=f}
   if(f.startsWith('cine'))for(const m of t.matchAll(/\[[\d.A-Z+]+,'([a-zA-Z]+)'(?:,[\d.]+)?\]/g))if(m[1].length>1)pedidos[m[1]]=f}
  for(const n of['golpe','baja','ruidoTV','no'])delete pedidos[n];
  const r=await p.evaluate(ped=>{const e=[];for(const n in ped)if(!SFX[n])e.push(ped[n]+' pide «'+n+'»');for(const k in SFX){if(!CAT[SFX[k].c])e.push(k+' sin categoría');if(!(NIVEL_EF[k]>0))e.push(k+' sin nivel (node herramientas/sonido/nivelar.js)')}for(const f of'HBMV')for(const q of['golpe','baja'])if(!SFX[q+f])e.push('falta '+q+f);
   for(const k in LUGARES){for(const[n]of LUGARES[k].suc)if(!SUC[n])e.push('el lugar '+k+' pide el suceso «'+n+'»');if(k!=='nada'&&!(NIVEL_AMB[k]>0))e.push('lugar sin nivel: '+k)}for(const l of[...Object.values(LUGAR_ESC),...Object.values(LUGAR_FAC),...Object.keys(SUELO_PASO)])if(!LUGARES[l])e.push('no existe el lugar '+l);for(const s of Object.values(SUELO_PASO))if(!PASO[s])e.push('no hay pasos de '+s);
   for(const k of Object.keys(ESC_ELEGIDO))if(!/\.esp\d/.test(k)&&!LUGAR_ESC[k])e.push('el escenario '+k+' no tiene ambiente propio');return e},pedidos);afirmar(Object.keys(pedidos).length>120,'el buscador de efectos no los encuentra: '+Object.keys(pedidos).length);afirmar(!r.length,r.slice(0,6).join(' | '));return p},
 'sonido: el daño y los avisos no se callan nunca y apartan la música':async b=>{const p=await abrir(b);await p.click('[data-a="opc"]');await p.click('[data-a="ok"]');await partida(p);await combatir(p,"combateDe('mercante',1)");
  const r=await p.evaluate(async()=>{C.estado='pausa';const esp=ms=>new Promise(r=>setTimeout(r,ms)),o={};await esp(400);const relleno=['golpeH','golpeB','golpeM','golpeV','pistola','rifle','escopeta','arco','hacha','enBala','enLaser','enFuego','enAcido','bajaH','bajaB','explosion','moneda','chatarra','tajo','latigo','pulso','mortero'];
   OPC.salida='altavoz';perfilSalida();for(let v=0;v<4;v++)for(const k of relleno){ult[k]=0;sfx(k)}o.lleno=VOCES.length;o.tope=maxVoces();ult.dolor=0;ult.avLaser=0;sfx('dolor');sfx('avLaser');o.hay=['dolor','avLaser'].filter(k=>VOCES.some(q=>q.k===k)).length;o.total=VOCES.length;await esp(70);o.mus=BUS.musD.gain.value;o.acc=BUS.accion.gain.value;o.avi=BUS.avisos.gain.value;for(let v=0;v<3;v++)for(const k of relleno){ult[k]=0;sfx(k)}o.sigue=['dolor','avLaser'].filter(k=>VOCES.some(q=>q.k===k&&q.fin>AC.currentTime)).length;
   await esp(1500);o.vuelve=BUS.musD.gain.value;const n=performance.now();o.raro=typeof SFX.noExiste;OPC.salida='auto';perfilSalida();return o});
  afirmar(r.lleno<=r.tope&&r.total<=r.tope+2,'suenan más voces de la cuenta: '+JSON.stringify(r));afirmar(r.hay===2&&r.sigue===2,'el daño o el aviso se pierden entre el ruido: '+JSON.stringify(r));
  afirmar(r.mus<.6&&r.acc<.7&&r.avi>.99,'la música y la pelea no se apartan: '+JSON.stringify(r));afirmar(r.vuelve>.95,'la música no vuelve a su sitio: '+JSON.stringify(r));return p},
 'sonido: medido, el daño y los avisos quedan por encima de las armas, y todo se oye en un altavoz pequeño':async b=>{const p=await abrir(b);
  const r=await p.evaluate(async()=>{const FR=32000,L=['dolor','dolorNave','avLaser','avCarga','avZona','avInvoca','avMira','pistola','canon','torretaN','enBala','golpeH','golpeM','habLista','inmune','click','moneda','explosion'],st=window.setTimeout;planificar=()=>{};ambPlanificar=()=>{};musicaSegunEscena=()=>{};agacha=()=>{};AC=new OfflineAudioContext(1,FR*L.length*1.1,FR);BUS=null;montarBuses(AC);
   /* antes del compresor, por un altavoz de móvil: nada por debajo de 400 Hz */BUS.comp.disconnect();const h=AC.createBiquadFilter();h.type='highpass';h.frequency.value=400;BUS.comp.connect(h);h.connect(AC.destination);window.setTimeout=()=>0;TAVISO=0;L.forEach((k,i)=>tocaEf(k,null,{},.02+i*1.1));window.setTimeout=st;const d=(await AC.startRendering()).getChannelData(0),o={};
   L.forEach((k,i)=>{let m=0;const W=FR*.05|0;for(let a=(i*1.1*FR)|0;a+W<(i+1)*1.1*FR;a+=W/4|0){let s=0;for(let j=a;j<a+W;j++)s+=d[j]*d[j];m=Math.max(m,s/W)}o[k]=+(10*Math.log10(m+1e-12)).toFixed(1)});return o});
  const arma=Math.max(r.pistola,r.canon,r.torretaN,r.enBala);for(const k of['dolor','dolorNave'])afirmar(r[k]>arma+4,k+' no destaca sobre las armas: '+JSON.stringify(r));for(const k of['avLaser','avCarga','avZona','avInvoca'])afirmar(r[k]>r.enBala+3&&r[k]>arma+1,k+' queda tapado: '+JSON.stringify(r));
  for(const k in r)afirmar(r[k]>-48,k+' no se oye en un móvil: '+JSON.stringify(r));p.nota='daño '+r.dolor+' dB, avisos '+r.avLaser+' a '+r.avZona+', pistola '+r.pistola;return p},
 'sonido: cada peligro avisa con su propia silueta, y los golpes sin daño, la habilidad y el escudo se oyen':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{const L={};sfx=k=>{L[k]=(L[k]||0)+1};OPC.dialogos=false;const o={},va=(k,modo,seg,prep)=>{for(const q in L)delete L[q];C=null;const cfg=combateDe('jefe',1);cfg.jefe=k;cfg.modo=modo;combatir(cfg,()=>{});if(PRES_J)PRES_J();const e=C.jefe;C.pl.hp=C.pl.max=9999;if(prep)prep(e);window.__auto=true;for(let i=0;i<seg*30&&C;i++){C.pl.hp=9999;C.pl.inv=0;e.hp=Math.max(e.hp,e.max*.3);/* al Anciano solo se le oye cantar con la coraza rota */if(e.cris)for(const c of e.cris)c.hp=0;pasoCombate(1/30)}return{...L}};
   /* qué jefe tiene que avisar de qué */
   for(const[k,m,s,q,prep]of[['centinela','B',9,['avLaser','enRayo']],['brasa','A',9,['avCarga','embiste']],['ojo','A',9,['avCarga','onda','avInvoca'],e=>{e.hp=e.max*.45}],['escarcha','C',9,['ondaHielo','avInvoca']],['reina','C',8,['avInvoca']],['acorazado','B',9,['avInvoca']],['ambar','A',12,['avCarga','embiste']],['anciano','B',12,['canto'],e=>{e.hp=e.max*.5}],['haskarm','A',14,['avCarga','escudoEn']],['guardianF','B',16,['avZona']]]){const l=va(k,m,s,prep);for(const x of q)if(!l[x])(o[k]=o[k]||[]).push(x)}
   /* golpes que no hacen nada, escudo y habilidad */
   for(const q in L)delete L[q];C=null;combatir(combateDe('mercante',1),()=>{});C.en=[];C.al=[];const e=spawnEn('pir',C.pl.x+60,C.pl.y);e.entra=0;e.mulDano=0;golpe(e,5);o.inmune=L.inmune===1&&!L.golpeH;e.mulDano=null;golpe(e,1);o.normal=L.golpeH===1;C.en=[];const z=spawnEn('escudero',C.pl.x+60,C.pl.y);z.entra=0;z.vx=-10;z.vy=0;C.bl.push({x:z.x-2,y:z.y,vx:200,vy:0,dmg:2,life:1,perf:1,hit:[],col:'#fff'});for(let i=0;i<3;i++)pasoCombate(1/60);o.bloqueo=!!L.bloqueo;
   C.pl.inv=0;C.pl.hp=50;herirJugador(3,0,0);o.dolor=L.dolor===1;C.t=5;C.pl.hab=.02;avisaEstados();C.pl.hab=-.01;avisaEstados();o.habLista=L.habLista===1;C.pl.hab=3;pedirHabilidad();pasoCombate(1/60);o.habNo=!!L.habNo;
   for(const q in L)delete L[q];C=null;combatir(combateDe('pecio',1),()=>{});C.en=[];C.pl.shield=.9;avisaEstados();C.pl.shield=1;avisaEstados();o.escudoListo=L.escudoListo===1;C.pl.inv=0;herirJugador(3,0,0);o.escudoRoto=L.escudoRoto===1;C.pl.inv=0;herirJugador(3,0,0);o.dolorNave=L.dolorNave===1;return o});
  const mal=Object.entries(r).filter(([k,v])=>v!==true).map(([k,v])=>k+': '+(v?'no suena '+v:'mal'));afirmar(!mal.length,mal.join(' | '));return p},
 'música: combates de 30 a 40 segundos en dos partes, un tema de jefe por campaña, otro para los finales, y el mapa con la orquesta de su campaña':async b=>{const p=await abrir(b);
  const r=await p.evaluate(async()=>{const e=[],firmas=new Set();for(let s=1;s<=16;s++)for(const q of['combate','jefe','final']){const M=temaDe(q+s);if(!M.pieza)e.push(q+s+' no es una pieza');if(M.dur<30||M.dur>40.1)e.push(q+s+' dura '+M.dur.toFixed(1));if(M.partes.length<2)e.push(q+s+' tiene una sola parte');for(const P of M.partes)if(P.p.length!==8||!Object.keys(P.m).length)e.push(q+s+' parte '+P.k+' coja');for(const P of M.partes)for(const st in P.m)if(+st+P.m[st][1]>128)e.push(q+s+' nota fuera de compás');firmas.add(q+JSON.stringify(M.partes.map(x=>x.m))+M.bpm)}
   if(firmas.size!==16+5+5)e.push('temas repetidos: hay '+firmas.size);for(const camp of['ojorojo','leviatan','enjambre','velo','arca']){nuevaPartida('varo','mula',{campana:camp});prepararPartida();const u=numSectores(),J=secDe(u).jefe;if(!JEFES_FINALES.includes(J))e.push(camp+': su último jefe ('+J+') no tiene tema de final');for(let s=1;s<u;s++)if(JEFES_FINALES.includes(secDe(s).jefe))e.push(camp+' s'+s+' usa el tema final antes de tiempo')}
   /* viajar y pelear son la misma pieza: la segunda parte del mapa es el gancho del combate a media velocidad */
   const mapas=new Set();for(let s=1;s<=16;s++){const M=temaDe('mapa'+s),K=temaDe('combate'+s);if(!M.viaje||M.partes.length!==2||M.camp!==K.camp||M.raiz!==K.raiz)e.push('mapa'+s+' no es de su campaña');mapas.add(JSON.stringify(M.partes[0].m));if(!ACORDES_VIAJE[s]||[...ACORDES_VIAJE[s].A,...ACORDES_VIAJE[s].B].length!==16)e.push('mapa'+s+' sin acordes');for(const st in K.partes[0].m){const a=K.partes[0].m[st],q=M.partes[1].m[st*2];if(+st<64&&(!q||q[0]!==a[0]||q[1]!==a[1]*2)){e.push('mapa'+s+' no recuerda a su combate');break}}
    let den=0,tot=0;for(const q of M.partes)for(const st in q.m){const[d,l]=q.m[st];tot+=l;if([0,2,4,6].includes((((d-q.p[st>>4])%7)+7)%7))den+=l}if(den/tot<.8)e.push('mapa'+s+': solo el '+Math.round(den/tot*100)+'% de las notas cae en su acorde')}
   if(mapas.size!==16)e.push('hay mapas con la misma melodía');if(!temaDe('titulo').viaje)e.push('el título no usa la orquesta nueva');
   for(const k in CINE.PELIS)if(k!=='e1'&&!TEMAS_CINE[temaPeli(k)])e.push('la película '+k+' no tiene tema');
   /* se tocan de verdad, a todas las intensidades, sin errores y sin salirse de volumen */
   planificar_=planificar;for(const id of['combate2','jefe5','final9','combate12','final15','cine_b1','titulo','mapa1','mapa5','mapa9','mapa12','mapa15']){AC=new OfflineAudioContext(2,22050*3,22050);BUS=null;MUS.id=null;MUS.canal=null;montarBuses(AC);MUS.err=null;ponMusica(id,true);for(const I of[0,1,2,3]){MUS.intObj=I;if(I===3)MUS.salto=1;for(let i=0;i<64;i++){try{tocar(MUS.tema,MUS.paso,.05+i*.01,MUS.canal)}catch(x){e.push(id+' int '+I+': '+x.message);break}MUS.paso++}}if(MUS.tema.pieza&&!MUS.tema.viaje&&MUS.paso%MUS.tema.L<MUS.tema.clim)e.push(id+' no salta a la parte final al subir la tensión: '+MUS.paso);const d=(await AC.startRendering()).getChannelData(0);let m=0;for(const v of d)m=Math.max(m,Math.abs(v));if(!(m>.02&&m<=1))e.push(id+' suena a '+m.toFixed(3))}return e});
  afirmar(!r.length,r.slice(0,6).join(' | '));return p},
 'películas: cada viñeta de las quince tiene su música, lo que pide existe y suena sin saturar, y al salir vuelve la del juego':async b=>{const p=await abrir(b);await partida(p);const G=require('fs').readdirSync(path.resolve(__dirname,'../juego/audio/cine-sonido')).map(f=>f.slice(0,-4));
  const r=await p.evaluate(async G=>{const e=[],guion=new Map();for(const k in CMC_GUION){const L=CMC_GUION[k],P=typeof L==='function'?L(()=>true):L,n={};for(const[,...V]of P)for(const v of V){const q=/^[A-F]\d /.test(v.p)?v.p:k.slice(0,2)+' '+v.p;n[q]=(n[q]||0)+1;guion.set(q,Math.max(guion.get(q)||0,n[q]))}}
   for(const k of guion.keys())if(!partituraDe({k}))e.push('sin música: '+k);
   for(const k in PARTITURA){if(!guion.has(k))e.push('no hay viñetas de '+k);for(const q of PARTITURA[k]){if(!q.m)e.push(k+': una viñeta no dice qué música lleva');for(const x of[q,...(q.y||[]).map(y=>y[1])]){if(x.m&&!ESCENAS_CINE[x.m])e.push(k+' pide la sección '+x.m);for(const[,n]of x.fx||[])if(n!=='ruidoTV'&&!(/^fx_/.test(n)?G.includes(n):SFX[n]))e.push(k+' pide el efecto '+n)}}}
   /* cada sección se toca entera a todas las intensidades, sin errores ni pasarse de volumen */
   planificar=()=>{};musicaSegunEscena=()=>{};const usadas=new Set(Object.values(PARTITURA).flat().flatMap(q=>[q.m,...(q.y||[]).map(y=>y[1].m)]));
   for(const id in ESCENAS_CINE){const M=ESCENAS_CINE[id];if(!usadas.has(id))e.push(id+' no se usa en ninguna viñeta');if(!(NIVEL_ESC[id]&&NIVEL_ESC[id].length===4&&NIVEL_ESC[id].every(v=>v>0)))e.push(id+' sin nivel medido (node herramientas/sonido/nivelar.js --solo escenas)');if(M.prog&&M.m&&M.prog.length!==M.m.split('|').length)e.push(id+': la melodía y los acordes no duran lo mismo');for(const st in M.melo)if(+st+M.melo[st][1]>M.L)e.push(id+': una nota se sale de la vuelta');
    AC=new OfflineAudioContext(2,22050*3,22050);BUS=null;MUS.id=null;MUS.canal=null;montarBuses(AC);ponMusica(id,true);for(const I of[0,1,2,3]){MUS.intObj=I;for(let i=0;i<MUS.tema.L;i+=1)try{tocar(MUS.tema,i,.05+i*2.6/MUS.tema.L,MUS.canal)}catch(x){e.push(id+' int '+I+': '+x.message);break}}
    const d=(await AC.startRendering()).getChannelData(0);let m=0;for(const v of d)m=Math.max(m,Math.abs(v));if(!(m>.02&&m<=1))e.push(id+' suena a '+m.toFixed(3))}return e},G);afirmar(!r.length,r.slice(0,6).join(' | '));
  /* y leyendo la del prólogo de verdad */
  const q=await abrir(b);await partida(q);await q.evaluate(()=>{window.L=[];window.V=[];const v=sfx;sfx=(k,x,o)=>{L.push(k);v(k,x,o)};UI.innerHTML='';window.FIN=0;cinematicaA1(()=>{window.FIN=1});window.ABRE=MUS.id;const su=CMC.K.suena;CMC.K.suena=v=>{su(v);V.push([v.k+'.'+v.n0,MUS.id,MUS.intObj])}});
  afirmar(await q.evaluate(()=>ABRE)==='cine_hu_puerto','mientras se dibuja la primera página no suena su música: '+await q.evaluate(()=>ABRE));
  await q.waitForFunction(()=>V.length,null,{timeout:30000});await esperar(300);for(let i=0;i<140&&!(await q.evaluate(()=>V.some(v=>v[0]==='A1 P15.0')));i++){await q.keyboard.press('Space');await esperar(170)}
  const m=await q.evaluate(()=>({V:Object.fromEntries(V.map(v=>[v[0],v.slice(1)])),L:[...new Set(L)]})),va=(k,...x)=>afirmar(JSON.stringify((m.V[k]||[]).slice(0,x.length))===JSON.stringify(x),k+' suena a '+JSON.stringify(m.V[k])+' y no a '+JSON.stringify(x));
  va('A1 P01.0','cine_hu_puerto',1);va('A1 P03.0','cine_hu_taberna',1);va('A1 P03.1','cine_hu_taberna',2);va('A1 P06.0','cine_hu_sigilo',2);va('A1 P10.0','cine_hu_carta',2);va('A1 P10.1','cine_hu_alarma',2);va('A1 P13.1','cine_hu_caza',3);va('A1 P15.0','cine_hu_contraluz',3);
  for(const k of['cnCartel','cnBrindis','cnSobresalto','cnAcordeon','cnEstruendo','cnGolpe'])afirmar(m.L.includes(k),'no suena '+k+': '+m.L.join(', '));
  await q.keyboard.press('Escape');await esperar(400);const f=await q.evaluate(()=>({t:temaActual(),n:RELOJ_CINE.length,fin:FIN}));afirmar(f.fin&&!/^cine_/.test(f.t)&&!f.n,'al salir de la película se queda su música: '+JSON.stringify(f));return q},
 'películas: la música no se calla ni un segundo en ninguna, ni por un altavoz pequeño, ni mientras se dibujan las viñetas':async b=>{const MC=require('../herramientas/sonido/musica-cine.js'),R=[];
  await Promise.all([0,1,2].map(async i=>{const p=await abrir(b);await p.evaluate(()=>{audio()});for(let k=i;k<MC.PELIS.length;k+=3)R.push(MC.resume((await p.evaluate(MC.enPagina,[MC.PELIS[k]]))[0]));await p.close()}));
  afirmar(R.length===15,'faltan películas: '+R.length);const mal=R.filter(r=>r.flojos.length||r.media<-34);afirmar(!mal.length,mal.map(r=>r.peli+' (mediana '+r.media+', mínimo '+r.min+'): '+r.flojos.slice(0,3).map(f=>f[3]+' a los '+f[0]+' s').join(', ')).join(' | '));
  /* el navegador ocupado cuatro segundos seguidos, como un móvil dibujando: la música ya está encargada. Y al cambiar la intensidad se rehace sin saltarse nada */
  const p=await abrir(b);await partida(p);const r=await p.evaluate(async()=>{audio();await AC.resume();UI.innerHTML='';cinematicaPeli('e4',()=>{});const o={ade:+(MUS.sig-AC.currentTime).toFixed(1)};const t=performance.now();while(performance.now()-t<4000);o.queda=+(MUS.sig-AC.currentTime).toFixed(1);
   const a=MUS.paso,s=MUS.sig;musicaCine({m:MUS.forzado,n:3});o.mismo=MUS.canal.pulsos.every((q,i,L)=>!i||q.p===L[i-1].p+4);o.sigue=MUS.sig>=s-.2;CMC.fin(true);return o});
  afirmar(r.ade>5.5&&r.queda>1,'con el navegador ocupado la música se corta: '+JSON.stringify(r));afirmar(r.mismo&&r.sigue,'al cambiar de intensidad se salta o repite pulsos: '+JSON.stringify(r));p.nota='el segundo más flojo queda a '+Math.max(...R.map(r=>+(r.media-r.min).toFixed(1)))+' dB de la mediana';return p},
 'sonido de menús y cómic: comprar, vender, reparar, error, pausa, mapa, cartas, página y bocadillo':async b=>{const p=await abrir(b);await partida(p);
  await p.evaluate(()=>{window.L=[];const v=sfx;sfx=(k,x,o)=>{L.push(k);v(k,x,o)};P.rec.cr=900;P.rec.repuestos=9;P.rec.artefactos=1;P.nave.casco=10;const n=P.mapa.nodos.find(n=>n.tipo==='estacion')||P.mapa.nodos[0];irEstacion(n,'sum')});await esperar(250);
  const tras=async(sel,q,msg)=>{await p.evaluate(()=>{L.length=0});await p.locator(sel).first().click({force:true});await esperar(160);const l=await p.evaluate(()=>L);afirmar(l.includes(q),msg+': suena '+l.join(', '))};
  await tras('[data-a="comb"]','compra','comprar combustible');await tras('[data-a="rep"]','repara','reparar el casco');await tras('[data-a="tab"][data-v="ven"]','pestana','cambiar de pestaña');await tras('[data-a="vender"]','vende','vender repuestos');
  await p.evaluate(()=>{P.rec.cr=0;irEstacion(P.mapa.nodos.find(n=>n.tipo==='estacion')||P.mapa.nodos[0],'sum')});await esperar(150);await p.evaluate(()=>{L.length=0});const c=await p.locator('button[data-a="comb"]:disabled').first().boundingBox();afirmar(c,'no hay ningún botón apagado que probar');await p.mouse.click(c.x+c.width/2,c.y+c.height/2);await esperar(80);afirmar(await p.evaluate(()=>L.includes('error')),'no poder pagar no suena a nada');
  await p.evaluate(()=>{L.length=0;irMapa()});afirmar(await p.evaluate(()=>L.includes('mapa')),'abrir el mapa no suena');
  await combatir(p,"combateDe('mercante',1)");await p.evaluate(()=>{L.length=0;pausaCombate()});await esperar(100);await p.click('[data-a="seguir"]');afirmar(await p.evaluate(()=>L.includes('pausaOn')&&L.includes('pausaOff')),'la pausa no suena al entrar o al salir');
  await p.evaluate(()=>{L.length=0;C=null;cerrarModales();mostrarSubida(cartasNivel(),()=>{})});await esperar(700);await p.locator('[data-a="m"]').first().click();const cl=await p.evaluate(()=>L);afirmar(cl.includes('baraja')&&cl.filter(k=>k==='carta').length>=2&&cl.includes('cartaElige'),'las cartas no suenan a cartas: '+cl.join(', '));
  /* el cómic: viñeta, texto y página, con el tema de su película y sin el ambiente del juego debajo */
  await p.evaluate(()=>{L.length=0;P.campana='leviatan';prepararPartida();UI.innerHTML='';escena='mapa';cinematicaPeli('b1',()=>{},{})});await p.waitForFunction(()=>L.includes('vineta'),null,{timeout:20000});for(let i=0;i<40&&!(await p.evaluate(()=>L.includes('pagina')));i++){await p.keyboard.press('Space');await esperar(220)}
  const m=await p.evaluate(()=>({l:[...new Set(L)],t:temaActual(),a:lugarActual()}));afirmar(m.l.includes('pagina')&&(m.l.includes('bocadillo')||m.l.includes('bocadilloGrito')||m.l.includes('cartela')),'el cómic no suena: '+JSON.stringify(m));afirmar(/^cine_lv_/.test(m.t)&&m.a==='nada','la película no lleva su tema o se cuela el ambiente del juego: '+JSON.stringify(m));await p.evaluate(()=>CMC.fin(true));return p},
 'ambiente: cada lugar suena distinto, pasos y motor':async b=>{const p=await abrir(b);await p.click('[data-a="opc"]');await p.click('[data-a="ok"]');await esperar(300);
  const lugar=()=>p.evaluate(()=>AMB.id);afirmar(await lugar()==='vacio','en el título no suena el vacío: '+await lugar());
  await partida(p);await esperar(200);afirmar(await lugar()==='nave1','en el mapa no suena la nave: '+await lugar());
  await combatir(p,"combateDe('mercante',1)");await esperar(200);const a=await lugar();afirmar(a==='mercante','en el abordaje no suena la cubierta: '+a);
  const pasos=await p.evaluate(async()=>{AMB.paso=0;const x0=C.pl.x;for(let i=0;i<6;i++){C.pl.x=x0+i*6;ambienteSegunEscena();await new Promise(r=>setTimeout(r,20))}return AMB.paso>0});afirmar(pasos,'no suenan los pasos al moverse');
  await combatir(p,"combateDe('planeta',2)");await esperar(200);afirmar(['rojo','hielo','selva'].includes(await lugar()),'en el planeta no suena su clima: '+await lugar());
  /* cada escenario de cada campaña suena a lo suyo: ninguno cae en el desierto por defecto */
  const malos=await p.evaluate(()=>{const m=[],v=new Set();for(const camp of['ojorojo','leviatan','enjambre','velo','arca']){nuevaPartida('varo','mula',{campana:camp});prepararPartida();for(let s=1;s<=numSectores();s++){P.sector=s;for(const t of['mercante','base','pecio','planeta','elite','jefe']){const cfg=combateDe(t,s);C={cfg,fondoK:''};C.fondoK=claveEscenario(cfg,null);escena='combate';const l=lugarActual();v.add(l);if(l==='rojo'&&cfg.fondo!=='rojo')m.push(camp+' '+s+' '+t);if(cfg.modo==='B'&&camp!=='ojorojo'&&l!=='espacio-'+camp)m.push(camp+' espacio: '+l)}}}C=null;escena='mapa';return v.size>=18?m:['solo suenan '+v.size+' lugares']});afirmar(!malos.length,'sin ambiente propio: '+malos.join(', '));await partida(p);
  await combatir(p,"combateDe('pecio',1)");await esperar(200);afirmar(await lugar()==='espacio'&&await p.evaluate(()=>!!AMB.motor),'en el espacio no suena el motor');return p},
 'enemigos nuevos: cada uno hace lo suyo sin errores':async b=>{const p=await abrir(b);await partida(p);
  for(const[tipo,s,ks,ms,cond]of[['mercante',2,['franco','granadero'],3000,'__acc>=2'],['patrulla',2,['bombardero','reparador','fragata'],4000,'__acc>=1'],['planeta',2,['escupidor','excavador'],3000,'__acc>=1']]){
   await combatir(p,`combateDe('${tipo}',${s})`);await p.evaluate(ks=>{C.en=[];C.spawn=999;C.timer=999;C.pl.hp=9999;window.__auto=true;window.__acc=0;if(!window.__envuelto){window.__envuelto=1;const l=lanzarArco,d=disparoEn,sp=spawnEn;lanzarArco=(...x)=>{__acc++;return l(...x)};disparoEn=(...x)=>{__acc++;return d(...x)};spawnEn=(...x)=>{if(x[0]==='mina')__acc++;return sp(...x)}}
    ks.forEach((k,i)=>{const e=spawnEn(k,140+i*200,100);e.cd=.2;if(k==='fragata')e.hp=e.max*.4})},ks);
   await esperar(ms);afirmar(await p.evaluate(c=>!!eval(c),cond),`los enemigos nuevos de ${tipo} no actúan`)}
  const enterrado=await p.evaluate(()=>{const e=spawnEn('excavador',100,100);IA_NUEVAS.excavador(e,.016,C.pl,100,0,40);const hp=e.hp;golpe(e,99);return e.bajo&&e.hp===hp});afirmar(enterrado,'el excavador enterrado recibe daño');
  await p.evaluate(()=>{window.__auto=false});return p},
 'cambio de sector, victoria y derrota: las animaciones terminan donde deben':async b=>{const p=await abrir(b);await partida(p);
  await p.evaluate(()=>{OPC.dialogos=false;irSectorSuperado()});await esperar(400);await p.click('[data-a="ok"]');await esperar(300);
  afirmar(await p.evaluate(()=>!!document.querySelector('.cine-trans')&&P.sector===2),'no empieza la transición de sector');
  await p.click('.cine-trans');await esperar(200);await p.click('.cine-trans');await esperar(500);
  afirmar(await p.evaluate(()=>escena==='mapa'&&!document.querySelector('.cine-trans')),'tocando no se salta la transición');
  await p.evaluate(()=>{P.sector=3;cinematicaVictoria(()=>irFin(true))});await esperar(300);await p.click('.cine-trans');await esperar(200);await p.click('.cine-trans');await esperar(600);
  /* antes de la pantalla de victoria sale el cofre de oro: tocar lo abre del todo y se elige un premio */
  afirmar(await p.evaluate(()=>!!document.querySelector('.cofre-capa')),'al ganar no sale el cofre de botín');
  await p.click('.cofre-capa');await p.waitForSelector('.cofre-premio',{timeout:3000});await esperar(700);
  const antes=await p.evaluate(()=>JSON.stringify([LEG.renombre,LEG.sellos,LEG.planos,LEG.cosm,LEG.legend,LEG.pintura,LEG.uniforme]));await p.click('.cofre-premio >> nth=0');await esperar(1400);
  afirmar(await p.evaluate(a=>JSON.stringify([LEG.renombre,LEG.sellos,LEG.planos,LEG.cosm,LEG.legend,LEG.pintura,LEG.uniforme])!==a,antes),'el premio del cofre no se guarda');
  afirmar(await p.evaluate(()=>!!document.querySelector('.victoria')&&!document.querySelector('.cine-trans')),'la victoria no llega a su pantalla');
  /* prólogo: la cinemática sale al empezar la primera partida, sin preguntar, y «Saltar» lleva a jugar la huida, no a la carta */
  await p.evaluate(()=>{cerrarModales();OPC.dialogos=true;LEG.prologo=0;nuevaPartida('varo','mula',{});prepararPartida();empezarPrologo()});await p.waitForSelector('.saltar-cine',{timeout:20000});
  afirmar(await p.evaluate(()=>!!document.querySelector('.cine-trans')&&!!document.querySelector('.saltar-cine')),'no sale la cinemática del prólogo');
  await p.click('.saltar-cine');await esperar(500);afirmar(await p.evaluate(()=>escena==='combate'&&C.cfg.guion==='j1'&&!document.querySelector('.cine-trans')),'«Saltar» no lleva de la cinemática a la huida');await p.evaluate(()=>{C=null;MUS.forzado=null;LEG.prologo=1;irMapa()});
  /* derrota: morir en combate lleva a la cinemática y a la pantalla oscura */
  await p.evaluate(()=>{cerrarModales();OPC.consejos=false;nuevaPartida('varo','mula',{});prepararPartida();combatir(combateDe('mercante',1),()=>{})});await esperar(800);
  await p.evaluate(()=>{C.pl.inv=0;herirJugador(9999,C.pl.x,C.pl.y)});await esperar(5200);
  afirmar(await p.evaluate(()=>!!document.querySelector('.cine-trans')),'al morir no empieza la cinemática de derrota');
  await p.click('.cine-trans');await esperar(200);await p.click('.cine-trans');await esperar(600);
  afirmar(await p.evaluate(()=>!!document.querySelector('.derrota')),'la derrota no llega a su pantalla');return p},
 'contenido nuevo: armas, capitanes con sus habilidades y legendarios':async b=>{const p=await abrir(b);
  /* cada arma nueva hace daño en un combate a pie */
  for(const k of['latigo','dardos','mortero','haz','singu','torreta']){
   await p.evaluate(k=>{cerrarModales();OPC.consejos=false;nuevaPartida('varo','mula',{});P.cap.armas=[{id:k,t:2}];prepararPartida();combatir(combateDe('planeta',1),()=>{});
    window.__d=0;const g0=window.__g0||(window.__g0=golpe);window.golpe=function(e,d,...r){window.__d+=d;return g0(e,d,...r)}},k);
   let d=0;for(let i=0;i<20&&!d;i++){await esperar(500);d=await p.evaluate(()=>window.__d)}await p.evaluate(()=>{if(C)C.fin=()=>{}});afirmar(d>0,`el arma ${k} no hace daño`)}
  /* las dos habilidades de cada capitán nuevo se usan sin errores. Con las fichas de enemigo nuevo ya vistas: si sale una, pausa el
     combate y la habilidad no llega a lanzarse (fallaba una de cada seis veces) */
  await p.evaluate(()=>{LEG.fichas=new Proxy({},{get:()=>1})});
  for(const[c,h]of[['hessel','sobrecarga'],['hessel','metralla'],['okoro','nube'],['okoro','abanico'],['zhe','sombra'],['zhe','danza'],['vantor','torretas'],['vantor','oro']]){
   await p.evaluate(([c,h])=>{cerrarModales();nuevaPartida(c,'mula',{});P.hab=h;prepararPartida();combatir(combateDe('planeta',1),()=>{})},[c,h]);await esperar(2200);
   const ok=await p.evaluate(()=>{C.pl.hab=0;pedirHabilidad();return C.pl.habK});await esperar(1200);afirmar(ok===h,`${c} no usa ${h}`);
   afirmar(await p.evaluate(()=>C&&C.pl.hab>1),`la habilidad ${h} no se lanzó`);await p.evaluate(()=>{if(C)C.fin=()=>{}})}
  afirmar(await p.evaluate(()=>CAPITANES.okoro.bonus.trip===1&&(nuevaPartida('okoro','mula',{}),P.trip.length===3)),'Okoro no zarpa con un tripulante más');
  afirmar(await p.evaluate(()=>(nuevaPartida('vantor','mula',{}),costeSalto(null).sueldos===0)),'Vantor no paga los sueldos');
  /* legendarios: se embarcan en nivel 3 con las dos ramas y no salen en las estaciones */
  const L=await p.evaluate(()=>{LEG.legend=[...LEGENDARIOS];nuevaPartida('varo','mula',{leg:'gorrak'});const g=P.trip.find(c=>c.id==='gorrak');
   return{g:!!g&&g.nv===3&&tieneRama(g,'rompe')&&tieneRama(g,'muro'),hp:g&&tripHpMax(g),rand:[...Array(40)].every(()=>!TRIPS[nuevoTrip({trip:[]}).id].leg)}});
  afirmar(L.g&&L.hp>=18+12+25,'el legendario no embarca bien: '+JSON.stringify(L));afirmar(L.rand,'un legendario sale al azar como tripulante normal');return p},
 'varias campañas: una de prueba de cuatro sectores se juega entera y la de Ojo Rojo no cambia':async b=>{const p=await abrir(b);
  /* campaña de prueba hecha con contenido que ya existe: cuatro sectores, su perseguidor y una escena propia */
  await p.evaluate(()=>{CAMP_DATOS.prueba={n:'Campaña de prueba',escala:[1,1.3,1.6,1.9],esc:'pru_',
   perseguidor:{n:'La flota de prueba',corto:'la flota',de:'de la flota de prueba',barra:'La flota de prueba te persigue',alcanza:'¡La flota de prueba te ha alcanzado!',emboscada:()=>({titulo:'Emboscada de prueba'})},
   sectores:[1,2,0,1].map((k,i)=>({...SECTORES[k],n:'Sector de prueba '+(i+1)}))};ESCENAS.pru_jefe1=[{q:'voz',t:'Jefe de prueba.'}]});
  /* la de siempre: tres sectores y Ojo Rojo detrás */
  await partida(p);let r=await p.evaluate(()=>({c:P.campana,n:numSectores(),barra:document.querySelector('#persec').textContent,j:combateDe('jefe',3).jefe}));
  afirmar(r.c==='ojorojo'&&r.n===3&&r.barra.includes('Ojo Rojo te persigue')&&r.j==='acorazado','la campaña de Ojo Rojo ha cambiado: '+JSON.stringify(r));
  /* la de prueba: cuatro sectores, su perseguidor, su emboscada, sus escenas y su escala */
  await p.evaluate(()=>{nuevaPartida('varo','mula',{campana:'prueba'});prepararPartida();irMapa()});await sinConsejos(p);
  r=await p.evaluate(()=>({c:P.campana,n:numSectores(),txt:document.getElementById('ui').textContent,emb:combateDe('emboscada',2).titulo,j4:combateDe('jefe',4).jefe,esc:escId('jefe1'),sec:secDe(1).n}));
  afirmar(r.c==='prueba'&&r.n===4&&r.txt.includes('Sector 1 de 4')&&r.txt.includes('La flota de prueba te persigue')&&r.emb==='Emboscada de prueba'&&r.j4==='reina'&&r.esc==='pru_jefe1'&&r.sec==='Sector de prueba 1','la campaña de prueba no se lee bien: '+JSON.stringify({...r,txt:r.txt.slice(0,120)}));
  /* se pasa de sector en sector hasta el cuarto, con la carta de navegación de cuatro */
  for(let s=1;s<4;s++){await p.evaluate(()=>{OPC.dialogos=false;irSectorSuperado()});await esperar(400);await p.click('[data-a="ok"]');await esperar(300);
   await p.click('.cine-trans');await esperar(200);await p.click('.cine-trans');await esperar(500);await sinConsejos(p);
   afirmar(await p.evaluate(n=>escena==='mapa'&&P.sector===n&&!document.querySelector('.cine-trans'),s+1),'no se llega al sector '+(s+1))}
  r=await p.evaluate(()=>({ult:ultimoSector(),txt:document.getElementById('ui').textContent}));afirmar(r.ult&&r.txt.includes('Sector 4 de 4'),'el cuarto sector no se muestra bien');
  /* un combate del cuarto sector, con su escala de vida */
  await combatir(p,'combateDe("mercante",4)');afirmar(await p.evaluate(()=>escala().v>=1.9),'el cuarto sector no usa su escala');const est=await ganar(p);afirmar(est==='resultado','el combate del cuarto sector se quedó '+est);
  /* los trofeos van a su campaña y la victoria se apunta a ella */
  r=await p.evaluate(()=>{cerrarModales();C=null;const o=trofeos('ojorojo');ganaTrofeos(3);return{o0:o,o1:trofeos('ojorojo'),pr:trofeos('prueba')}});
  afirmar(r.o0===r.o1&&r.pr===3,'los trofeos no van a su campaña: '+JSON.stringify(r));
  await p.evaluate(()=>irFin(true));await esperar(800);r=await p.evaluate(()=>({g:LEG.ganadas,pr:trofeos('prueba')}));
  afirmar(r.g&&r.g.prueba===1&&r.pr===8,'la victoria no se apunta a su campaña: '+JSON.stringify(r));
  /* el pecio del caído espera en su campaña, y una cara dormida (el Arca) no se puede elegir todavía */
  r=await p.evaluate(()=>{cerrarModales();LEG.caido={sector:2,campana:'prueba',cap:'Varo',cr:10,repuestos:4};nuevaPartida('varo','mula',{});const otra=!P.caido&&!!LEG.caido;
   nuevaPartida('varo','mula',{campana:'prueba'});const suya=!!P.caido&&!LEG.caido;LEG.ganadas={ojorojo:1};selCamp=CAMPANAS.findIndex(c=>c.id==='arca');return{otra,suya,elegida:campanaElegida()}});
  afirmar(r.otra&&r.suya&&r.elegida==='ojorojo','el pecio o la carta no respetan la campaña: '+JSON.stringify(r));return p},
 'ruta del Leviatán: la cara del Eco se elige como ruta principal, la corriente no gasta combustible y el sector 1 se juega entero':async b=>{const p=await abrir(b);
  /* la carta: tras ganar la primera campaña, el Eco se puede elegir y marca la ruta principal en construcción */
  await p.evaluate(()=>{LEG.ganadas={ojorojo:1};LEG.prologo=1;OPC.consejos=false;guardarLegado();irNueva(0)});await esperar(300);
  await p.click('[data-a="cara"][data-v="3"]');await esperar(200);
  afirmar(!(await p.isDisabled('[data-a="sig"]'))&&(await p.textContent('.ficha-ruta')).includes('Ruta principal'),'la cara del Eco no se puede elegir o no dice que es la ruta principal');
  await p.evaluate(()=>{selCap='varo';selNave='mula';zarparCon({})});await esperar(500);await sinConsejos(p);await p.evaluate(()=>{cerrarModales()});
  let r=await p.evaluate(()=>({c:P.campana,n:numSectores(),sec:secDe(1).n,txt:document.getElementById('ui').textContent,corr:P.mapa.enl.filter(l=>l[3]).length}));
  afirmar(r.c==='leviatan'&&r.n===4&&r.sec==='La Corriente de los Ecos'&&r.txt.includes('La capitana Ámbar te persigue')&&r.corr>=5,'la partida del Leviatán no empieza bien: '+JSON.stringify({...r,txt:r.txt.slice(0,90)}));
  /* la corriente: saltar por ella no gasta combustible; por otra ruta, sí */
  r=await p.evaluate(()=>{const ini=P.nodo,l=P.mapa.enl.find(q=>q[0]===ini&&q[3]),o=P.mapa.enl.find(q=>q[0]===ini&&!q[3]&&!q[2]);const c0=P.rec.combustible;saltar(l[1]);const c1=P.rec.combustible;
   let c2=null;if(o){P.nodo=ini;saltar(o[1]);c2=P.rec.combustible}return{gratis:c1===c0,cuesta:o?c2===c1-1:true,coste:costeSalto(l[1]).combustible}});
  afirmar(r.gratis&&r.cuesta,'la corriente no funciona: '+JSON.stringify(r));
  /* los combates del Leviatán llevan balleneros, y cada uno hace lo suyo (se avanza el combate fotograma a fotograma) */
  const paso=(n)=>p.evaluate(n=>{for(let i=0;i<n;i++)pasoCombate(1/60);return true},n);
  r=await p.evaluate(()=>({m:combateDe('mercante',1),e:combateDe('emboscada',1),pe:combateDe('pecio',1)}));
  afirmar(r.m.en.arponero&&r.m.titulo==='Abordaje a la ballenera'&&r.e.en.ballenera&&r.pe.en.ballenera,'los combates no llevan balleneros: '+JSON.stringify(r));
  await combatir(p,'combateDe("mercante",1)');
  r=await p.evaluate(()=>{C.pl.hp=C.pl.max=9999;C.inter=0;C.en=[];C.pl.x=CW/2;C.pl.y=CH/2;
   const a=spawnEn('arponero',CW/2+150,CH/2),d=spawnEn('despiezador',CW/2-60,CH/2),g=spawnEn('gasero',CW/2,CH/2-130);a.cd=0;d.cd=0;g.cd=0;/* que la tripulación no los mate antes de que hagan lo suyo (pasaba una de cada cincuenta veces) */for(const e of[a,d,g])e.hp=e.max=1e6;
   const v={arpon:0,tiron:0,embiste:0,gas:0,lento:0};for(let i=0;i<900;i++){C.timer=99;C.pl.inv=0;C.pl.hp=9999;/* sin los instantes invulnerable de otro golpe, que dejan pasar el arpón */pasoCombate(1/60);if((C.arpones||[]).length)v.arpon=1;if(C.tiron)v.tiron=1;if(d.em===2)v.embiste=1;if((C.gases||[]).length)v.gas=1;if(C.pl.lento>0)v.lento=1;
    if(C.pl.x<60||C.pl.x>CW-60||C.pl.y<60||C.pl.y>CH-60){C.pl.x=CW/2;C.pl.y=CH/2}}return v});
  afirmar(r.arpon&&r.tiron&&r.embiste&&r.gas&&r.lento,'algún ballenero no hace lo suyo: '+JSON.stringify(r));
  await p.evaluate(()=>{cerrarModales();C=null});
  /* la ballenera tira de tu nave en el espacio */
  await combatir(p,'combateDe("pecio",1)');
  r=await p.evaluate(()=>{C.pl.hp=C.pl.max=9999;C.inter=0;C.en=[];const e=spawnEn('ballenera',CW/2,90);e.cd=0;/* aguanta lo que haga falta: ahora tiene menos vida y podía caer antes de disparar */e.hp=e.max=1e5;C.pl.x=CW/2;C.pl.y=CH-120;let t=0,y0=C.pl.y,mov=0;
   for(let i=0;i<700;i++){C.timer=99;pasoCombate(1/60);if(C.tiron){t=1;mov=Math.max(mov,y0-C.pl.y)}}return{t,mov:Math.round(mov)}});
  afirmar(r.t&&r.mov>5,'la ballenera no arrastra la nave: '+JSON.stringify(r));
  await p.evaluate(()=>{cerrarModales();C=null});
  /* el viejo Tobías y la capitana Ámbar: atacan, cambian de fase y terminan al vencer */
  for(const t of['elite','jefe']){await combatir(p,`combateDe('${t}',1)`);await esperar(1500);
   r=await p.evaluate(()=>{const j=C.jefe;if(!j)return{nada:1};C.pl.hp=C.pl.max=9999;const v={k:j.k,arpon:0,estaca:0,embiste:0,fases:new Set()};
    for(let i=0;i<1500;i++){if(i<500)j.hp=Math.max(j.hp,j.max*.7);else if(i<1000)j.hp=Math.max(j.hp,j.max*.25);pasoCombate(1/60);if((C.arpones||[]).length)v.arpon=1;if((C.estacas||[]).length)v.estaca=1;if(j.em===2)v.embiste=1;if(j.fase)v.fases.add(j.fase);if(i===500)j.hp=j.max*.5;if(i===1000)j.hp=j.max*.2;
     if(C.pl.x<60||C.pl.x>CW-60||C.pl.y<60||C.pl.y>CH-60){C.pl.x=CW/2;C.pl.y=CH/2+60}}v.fases=[...v.fases];return v});
   afirmar(!r.nada,'no aparece el jefe del combate '+t);
   afirmar(t==='elite'?r.k==='tobias'&&r.arpon&&r.estaca:r.k==='ambar'&&r.embiste&&r.arpon&&r.fases.length===3,'el jefe no hace lo suyo: '+JSON.stringify(r));
   await p.evaluate(()=>{if(C&&C.jefe)C.jefe.hp=0});await esperar(3500);const est=await ganar(p,20000);afirmar(est==='resultado',`el combate ${t} se quedó ${est}`);await p.evaluate(()=>{cerrarModales();C=null})}
  /* los eventos propios salen en su campaña y los de Ojo Rojo no */
  r=await p.evaluate(()=>{const ok=EVENTOS.filter(e=>(!e.camp||e.camp===P.campana));return{lev:ok.some(e=>e.id==='lev_cria'),ojo:ok.some(e=>e.id==='abordado'||e.id==='emisarios')}});
  afirmar(r.lev&&!r.ojo,'los eventos no respetan la campaña: '+JSON.stringify(r));
  /* los avisos gritados: salen al engancharte un arpón y se apuntan en el legado */
  afirmar(await p.evaluate(()=>!!(LEG.gritos&&LEG.gritos.arpon)),'el arpón no avisa gritando');
  afirmar(await p.evaluate(()=>['lev_inicio','lev_lug1','lev_jefe1','lev_vence1'].every(k=>ESCENAS[k]&&ESCENAS[k].length)),'faltan escenas del Leviatán');return p},
 'ruta del Leviatán: sectores 2 y 3 con Cantores, manada, fauna y sus jefes':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'leviatan'});prepararPartida();irMapa()});await sinConsejos(p);
  /* del sector 1 al 2: escena, carta de navegación y su aviso */
  await p.evaluate(()=>irSectorSuperado());await esperar(400);await p.click('[data-a="ok"]');await esperar(300);await p.click('.cine-trans');await esperar(200);await p.click('.cine-trans');await esperar(500);await sinConsejos(p);
  let r=await p.evaluate(()=>({s:P.sector,n:secDe(P.sector).n,templos:P.mapa.nodos.filter(n=>n.tipo==='templo').length,diario:P.diario.join(' ')}));
  afirmar(r.s===2&&r.n==='El Santuario de los Cantores'&&r.templos>=1&&r.diario.includes('templos de los Cantores'),'el sector 2 no empieza bien: '+JSON.stringify({...r,diario:r.diario.slice(0,80)}));
  /* el templo: con poca confianza, un cantor para 2 combates; con mucha, para 4 */
  await p.evaluate(()=>{P.orden=0;const n=P.mapa.nodos.find(q=>q.tipo==='templo');LLEGADAS.templo(n,'')});await esperar(300);
  afirmar(await p.isVisible('[data-a="op"][data-v="2"]'),'el templo no ofrece sus tres ayudas');await p.click('[data-a="op"][data-v="2"]');await esperar(300);
  r=await p.evaluate(()=>{const a=P.cantor;cerrarModales();P.cantor=0;P.orden=70;return{a,nv:nivelOrden()}});afirmar(r.a===2&&r.nv===3,'la ayuda no depende de la confianza: '+JSON.stringify(r));
  /* el cantor lucha a tu lado y cura */
  await p.evaluate(()=>{P.cantor=4});await combatir(p,'combateDe("mercante",2)');
  r=await p.evaluate(()=>{C.inter=0;C.pl.hp=C.pl.max-20;for(let i=0;i<400;i++){C.timer=99;pasoCombate(1/60)}return{k:!!C.cantor,quedan:P.cantor,cura:C.pl.hp>C.pl.max-20-5}});
  afirmar(r.k&&r.quedan===3,'el cantor no se une al combate: '+JSON.stringify(r));await p.evaluate(()=>{cerrarModales();C=null});
  /* lugarteniente y jefe del sector 2: la insignia de Ámbar y el Contramaestre (escudo, ancla y barrido) */
  for(const[t,k]of[['elite','insignia'],['jefe','contramaestre']]){await combatir(p,`combateDe('${t}',2)`);await esperar(1500);
   r=await p.evaluate(()=>{const j=C.jefe;if(!j)return{nada:1};C.pl.hp=C.pl.max=9999;const v={k:j.k,arpon:0,barre:0,grito:0};
    for(let i=0;i<1200;i++){pasoCombate(1/60);if((C.arpones||[]).length)v.arpon=1;if(j.barre>0)v.barre=1;if(C.grito)v.grito=1;if(i===600)j.hp=j.max*.4;
     if(C.pl.x<60||C.pl.x>CW-60||C.pl.y<60||C.pl.y>CH-60){C.pl.x=j.x+(Math.random()-.5)*60;C.pl.y=Math.min(CH-70,j.y+60)}}return v});
   afirmar(!r.nada&&r.k===k&&r.arpon&&(k!=='contramaestre'||(r.barre&&r.grito)),'el jefe del sector 2 no hace lo suyo: '+JSON.stringify(r));
   await p.evaluate(()=>{if(C&&C.jefe)C.jefe.hp=0});await esperar(3500);const est=await ganar(p,20000);afirmar(est==='resultado',`el combate ${k} se quedó ${est}`);await p.evaluate(()=>{cerrarModales();C=null})}
  /* del sector 2 al 3: la manada se mueve a cada salto y nadie se queda sin ruta */
  await p.evaluate(()=>irSectorSuperado());await esperar(400);await p.click('[data-a="ok"]');await esperar(300);await p.click('.cine-trans');await esperar(200);await p.click('.cine-trans');await esperar(500);await sinConsejos(p);
  r=await p.evaluate(()=>{const M=P.mapa,man=M.nodos.filter(n=>n.tipo==='manada'),y0=man.map(n=>n.y);const v=vecinos(P.nodo);saltar(v[0]);
   const movida=man.some((n,i)=>n.y!==y0[i]),huerfanos=M.nodos.filter(n=>n.col>0&&!M.enl.some(([a,b])=>b===n.id)).length;return{s:P.sector,man:man.length,movida,huerfanos}});
  afirmar(r.s===3&&r.man>=1&&r.movida&&!r.huerfanos,'la manada no funciona: '+JSON.stringify(r));
  /* la fauna del leviatán: rémora que se pega, cría que enfada a la manada, pólipo con esporas y bancos de peces */
  r=await p.evaluate(()=>{const c=combateDe('planeta',3);return c.en});afirmar(r.remora&&r.cria&&r.polipo&&r.pez,'los desembarcos de la Migración no llevan fauna: '+JSON.stringify(r));
  await combatir(p,'combateDe("planeta",3)');
  r=await p.evaluate(()=>{C.inter=0;C.en=[];C.pl.hp=C.pl.max=9999;C.pl.x=CW/2;C.pl.y=CH/2;const v={pega:0,suelta:0,banco:0,esporas:0};
   const re=spawnEn('remora',CW/2+6,CH/2);re.cd=0;re.hp=re.max=999;for(let i=0;i<30;i++){C.timer=99;pasoCombate(1/60)}v.pega=!!re.pegada;
   for(let i=0;i<60;i++){C.pl.x+=4*(i%2?1:-1)*(i%20<10?1:1);C.pl.y+=i%2?3:-3;C.timer=99;pasoCombate(1/60)}C.pl.dash={vx:200,vy:0,t:.2,hit:[]};C.timer=99;pasoCombate(1/60);v.suelta=!re.pegada;
   spawnEn('pez',100,100);C.timer=99;pasoCombate(1/60);v.banco=C.en.filter(e=>e.k==='pez').length;
   const po=spawnEn('polipo',CW/2+120,CH/2);po.cd=0;const eb0=C.eb.length;for(let i=0;i<20;i++){C.timer=99;pasoCombate(1/60)}v.esporas=C.eb.length>eb0;
   const a0=P.amenaza,o0=P.orden||0,cr=spawnEn('cria',CW/2-150,CH/2);C.timer=99;pasoCombate(1/60);cr.hp=0;C.timer=99;pasoCombate(1/60);v.manada=P.amenaza>a0&&(P.orden||0)<o0;return v});
  afirmar(r.pega&&r.suelta&&r.banco>=5&&r.esporas&&r.manada,'la fauna no hace lo suyo: '+JSON.stringify(r));await p.evaluate(()=>{cerrarModales();C=null});
  /* lugarteniente y jefa del sector 3: Ámbar otra vez y las Fauces, que abren la boca y entonces reciben más daño */
  for(const[t,k]of[['elite','ambar'],['jefe','fauces']]){await combatir(p,`combateDe('${t}',3)`);await esperar(1500);
   r=await p.evaluate(()=>{const j=C.jefe;if(!j)return{nada:1};C.pl.hp=C.pl.max=9999;const v={k:j.k,abre:0,cierra:0,mul:[]};
    for(let i=0;i<900;i++){pasoCombate(1/60);if(j.abierta)v.abre=1;else if(v.abre)v.cierra=1;if(j.mulDano&&!v.mul.includes(j.mulDano))v.mul.push(j.mulDano);if(C.pl.x<60||C.pl.x>CW-60||C.pl.y<60||C.pl.y>CH-60){C.pl.x=CW/2;C.pl.y=CH-90}}return v});
   afirmar(!r.nada&&r.k===k&&(k!=='fauces'||(r.abre&&r.cierra&&r.mul.length===2)),'el jefe del sector 3 no hace lo suyo: '+JSON.stringify(r));
   await p.evaluate(()=>{if(C&&C.jefe)C.jefe.hp=0});await esperar(3500);const est=await ganar(p,20000);afirmar(est==='resultado',`el combate ${k} se quedó ${est}`);await p.evaluate(()=>{cerrarModales();C=null})}
  /* tras las Fauces se sigue al Cementerio */
  r=await p.evaluate(()=>({ult:ultimoSector(),esc:['lev_vence2','lev_lug2','lev_jefe2','lev_lug3','lev_jefe3','lev_vence3'].every(k=>ESCENAS[k]&&ESCENAS[k].length)}));
  afirmar(!r.ult&&r.esc,'el sector 3 no sigue al Cementerio o faltan escenas: '+JSON.stringify(r));
  await p.evaluate(()=>irSectorSuperado());await esperar(400);await p.click('[data-a="ok"]');await esperar(300);await p.click('.cine-trans');await esperar(200);await p.click('.cine-trans');await esperar(500);
  afirmar(await p.evaluate(()=>P.sector===4&&ultimoSector()&&secDe(4).n==='El Cementerio'),'no se llega al Cementerio');return p},
 'ruta del Leviatán: el Cementerio, Ojo Rojo reconstruido, el Anciano liberado, el fragmento y la Ballena del vacío':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;LEG.fragmentos=[];nuevaPartida('varo','mula',{campana:'leviatan'});prepararPartida();P.sector=4;P.mapa=generarSector(4);P.nodo=P.mapa.inicio;P.mapa.nodos[P.nodo].visto=1;ICONOS_MAPA=null;irMapa()});await sinConsejos(p);
  let r=await p.evaluate(()=>({n:secDe(4).n,barra:document.querySelector('#persec').textContent,restos:P.mapa.nodos.filter(q=>q.tipo==='restos').length,planetas:P.mapa.nodos.filter(q=>q.tipo==='planeta').length,emb:combateDe('emboscada',4).titulo,ult:ultimoSector()}));
  afirmar(r.n==='El Cementerio'&&r.barra.includes('Ojo Rojo y Ámbar te persiguen')&&r.restos>=2&&!r.planetas&&r.emb==='¡Ojo Rojo y Ámbar!'&&r.ult,'el Cementerio no empieza bien: '+JSON.stringify(r));
  /* los restos de leviatán se exploran por dentro: bolsas de gas que se hinchan y revientan */
  await p.evaluate(()=>{const n=P.mapa.nodos.find(q=>q.tipo==='restos');LLEGADAS.restos(n,'')});await esperar(300);afirmar(await p.isVisible('[data-a="op"][data-v="0"]'),'los restos no ofrecen entrar');await p.evaluate(()=>cerrarModales());
  await combatir(p,'combateDe("planeta",4)');
  r=await p.evaluate(()=>{C.inter=0;C.pl.hp=C.pl.max=9999;const v={fondo:C.cfg.fondo,bolsa:0,revienta:0,fauna:Object.keys(C.cfg.en)};for(let i=0;i<900;i++){C.timer=99;pasoCombate(1/60);if((C.bolsas||[]).length)v.bolsa=1;if((C.gases||[]).length)v.revienta=1}return v});
  afirmar(r.fondo==='hueso'&&r.bolsa&&r.revienta&&r.fauna.includes('remora'),'el interior del leviatán no funciona: '+JSON.stringify(r));await p.evaluate(()=>{cerrarModales();C=null});
  /* Ojo Rojo reconstruido: garfio, láser del ojo y embestida */
  await combatir(p,"combateDe('elite',4)");await esperar(1500);
  r=await p.evaluate(()=>{const j=C.jefe;if(!j)return{nada:1};C.pl.hp=C.pl.max=9999;const v={k:j.k,arpon:0,laser:0,embiste:0};
   for(let i=0;i<1500;i++){j.hp=Math.max(j.hp,j.max*.6);pasoCombate(1/60);if((C.arpones||[]).length)v.arpon=1;if(j.las&&j.las.f===2)v.laser=1;if(j.em===2)v.embiste=1;if(C.pl.x<60||C.pl.x>CW-60||C.pl.y<60||C.pl.y>CH-60){C.pl.x=CW/2;C.pl.y=CH/2+60}}return v});
  afirmar(!r.nada&&r.k==='ojorec'&&r.arpon&&r.laser&&r.embiste,'Ojo Rojo reconstruido no hace lo suyo: '+JSON.stringify(r));
  await p.evaluate(()=>{if(C&&C.jefe)C.jefe.hp=0});await esperar(3500);let est=await ganar(p,20000);afirmar(est==='resultado','el combate de Ojo Rojo se quedó '+est);await p.evaluate(()=>{cerrarModales();C=null});
  /* el Anciano: coraza de cristales, canto en ondas, llamada con arpones y se derrumba al quedarle una cuarta parte */
  await combatir(p,"combateDe('jefe',4)");await esperar(1500);
  r=await p.evaluate(()=>{const j=C.jefe;if(!j)return{nada:1};C.pl.hp=C.pl.max=9999;const v={k:j.k,cris:0,coraza:0,ondas:0,arpon:0,fases:[]};const fase=()=>{if(j.fase&&!v.fases.includes(j.fase))v.fases.push(j.fase)};
   /* la IA del jefe no actúa hasta que termina de entrar: se espera a que acabe para no depender de la velocidad del ordenador */
   for(let i=0;i<600&&j.entra;i++)pasoCombate(1/60);
   for(let i=0;i<120;i++){pasoCombate(1/60);fase()}v.cris=(j.cris||[]).length;v.coraza=j.mulDano;for(const c of j.cris)c.hp=0;
   for(let i=0;i<500;i++){j.hp=Math.max(j.hp,j.max*.7);pasoCombate(1/60);fase();if((C.ondas||[]).length)v.ondas=1}
   j.hp=j.max*.5;for(let i=0;i<500;i++){j.hp=Math.max(j.hp,j.max*.4);pasoCombate(1/60);fase();if((C.arpones||[]).length)v.arpon=1}
   j.hp=j.max*.2;pasoCombate(1/60);v.cae=j.hp<=0;return v});
  afirmar(!r.nada&&r.k==='anciano'&&r.cris===5&&r.coraza<.1&&r.ondas&&r.arpon&&r.fases.join()==='1,2,3'&&r.cae,'el Anciano no hace lo suyo: '+JSON.stringify(r));
  await esperar(3500);est=await ganar(p,20000);afirmar(est==='resultado','el combate del Anciano se quedó '+est);await p.evaluate(()=>{cerrarModales();C=null});
  /* vencer al Anciano lleva a su corazón (segundo combate); romper el arpón del Comprador cierra la campaña con el fragmento del Eco */
  await p.evaluate(()=>{const n=P.mapa.nodos[P.mapa.jefe];P.nodo=n.id;tras(n,{})});await esperar(1500);
  r=await p.evaluate(()=>({j:C&&C.cfg.jefe,fondo:C&&C.cfg.fondo}));afirmar(r.j==='arponcomp'&&r.fondo==='hueso','no se entra al corazón del Anciano: '+JSON.stringify(r));
  await p.evaluate(()=>{C.pl.hp=C.pl.max=9999;if(C.jefe)C.jefe.hp=0});await esperar(3500);est=await ganar(p,20000);afirmar(est==='resultado','el combate del corazón se quedó '+est);
  await p.click('[data-a="ok"]');await esperar(1500);
  r=await p.evaluate(()=>({frag:LEG.fragmentos,g:LEG.ganadas,eco:CAMPANAS.find(c=>c.id==='leviatan').obras}));afirmar(r.frag.includes('eco')&&r.g.leviatan===1&&!r.eco,'la campaña no se cierra con el fragmento: '+JSON.stringify(r));
  /* la Ballena del vacío: solo tras ganar la campaña, con 300 de renombre y 15 trofeos del Leviatán; no gasta combustible ni monta blindaje */
  r=await p.evaluate(()=>{cerrarModales();const d=SHIPS.find(s=>s.id==='ballenavacio');LEG.ganadas={ojorojo:1};LEG.renombre=999;LEG.trofeos={leviatan:99,ojorojo:0};const antes=puedeComprarNave(d);
   LEG.ganadas.leviatan=1;const despues=puedeComprarNave(d),ok=comprarNave('ballenavacio');const v={antes,despues,ok,ren:LEG.renombre,tro:LEG.trofeos.leviatan,libre:naveLibre('ballenavacio'),estilo:estiloCaza('ballenavacio')};
   nuevaPartida('varo','ballenavacio',{campana:'leviatan'});prepararPartida();v.coste=costeSalto(vecinos(P.nodo)[0]).combustible;v.blindaje=topeRanura('blindaje');return v});
  afirmar(!r.antes&&r.despues&&r.ok&&r.ren===699&&r.tro===84&&r.libre&&r.estilo==='leviatan'&&r.coste===0&&r.blindaje===0,'la Ballena del vacío no funciona: '+JSON.stringify(r));return p},
 'avisos gritados: los enemigos y peligros de siempre avisan de qué hacer, una vez por combate':async b=>{const p=await abrir(b);await partida(p);
  await combatir(p,'combateDe("mercante",2)');
  const r=await p.evaluate(()=>{LEG.gritos={};C.inter=0;C.en=[];C.pl.hp=C.pl.max=9999;C.pl.x=CW/2;C.pl.y=CH/2;
   spawnEn('escudero',CW/2+60,CH/2);spawnEn('cura',CW/2-60,CH/2);const f=spawnEn('franco',CW/2,CH/2-150);f.st=1;f.tt=2;f.mira=Math.PI/2;const k=spawnEn('kami',CW/2+120,CH/2);k.st=1;k.tt=2;
   C.brecha={L:LOCKS[0],t:2};C.charcos.push({x:100,y:100,r:20,t:3,dmg:1});C.arcos.push({x0:50,y0:50,tx:300,ty:200,t:0,dur:1,tipo:'granada',dmg:1,r:30});
   for(let i=0;i<3;i++){C.timer=99;pasoCombate(1/60)}const vistos=Object.keys(LEG.gritos);
   const antes={...LEG.gritos};for(let i=0;i<30;i++){C.timer=99;pasoCombate(1/60)}const repite=Object.keys(LEG.gritos).some(k=>LEG.gritos[k]!==antes[k]);
   /* la primera vez que se ve algo sale la ficha que pausa el combate (a propósito); las siguientes, el bocadillo */
   return{vistos,repite,bocadillo:!!C.grito&&!!C.grito.quien||Object.keys(LEG.fichas||{}).length>0||(C.fichas||[]).length>0}});
  for(const k of['escudero','cura','franco','kami','brecha','acido','granada'])afirmar(r.vistos.includes(k),'no avisa de: '+k+' ('+r.vistos.join(', ')+')');
  afirmar(!r.repite&&r.bocadillo,'el aviso se repite en el mismo combate o no sale ni la ficha ni el bocadillo: '+JSON.stringify(r));
  await esperar(600);return p},
 'base de campañas: enganches por sector y por campaña':async b=>{const p=await abrir(b);
  /* una campaña de prueba con todos los enganches: se cuentan las llamadas */
  await p.evaluate(()=>{window.CNT={trasSalto:0,actualiza:0,suelo:0,aire:0};
   CAMP_DATOS.prueba={n:'Campaña de prueba',escala:[1],esc:'pru_',perseguidor:CAMP_DATOS.ojorojo.perseguidor,
    actualiza:()=>CNT.actualiza++,dibujaSuelo:()=>CNT.suelo++,dibujaAire:()=>CNT.aire++,
    sectores:[{...SECTORES[0],trasSalto:()=>CNT.trasSalto++,marcaNodo:n=>n.col===2?{gris:true}:null,rutaVisible:l=>!marcasRuta(l).oculta}]}});
  await p.evaluate(()=>{OPC.consejos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'prueba'});prepararPartida();irMapa()});await sinConsejos(p);
  const r=await p.evaluate(()=>{const v=vecinos(P.nodo),d=v[0];P.mapa.enl.find(l=>l[0]===P.nodo&&l[1]===d)[4]={oculta:1};const v2=vecinos(P.nodo);
   saltar(v2[0]);const n2=P.mapa.nodos.find(n=>n.col===2);let marcaGris=false;const g=document.createElement('canvas').getContext('2d');
   const o=ganchoSec('marcaNodo',n2);marcaGris=!!o&&o.gris===true;dibujaMapa(g,0);
   return{trasSalto:CNT.trasSalto,marcaGris,rutaOculta:v2.includes(d),fac:facCombate({interior:'prueba',tipo:'mercante',sector:1}),
    sinErrorEstilo99:(()=>{try{escenaEspacio(99,'pecio',1);escenaPlaneta('nada',0,1);return temaDe('mapa99').raiz===temaDe('mapa1').raiz}catch(e){return e.message}})()}});
  await combatir(p,"combateDe('pecio',1)");await esperar(600);Object.assign(r,await p.evaluate(()=>({...CNT,trasSalto:CNT.trasSalto})));
  afirmar(r.trasSalto===1,'trasSalto no se llama al saltar');
  afirmar(r.actualiza>0&&r.suelo>0&&r.aire>0,'los enganches de combate no se llaman');
  afirmar(r.marcaGris===true,'marcaNodo no llega al mapa');
  afirmar(r.rutaOculta===false,'una ruta oculta se puede usar');
  afirmar(r.fac==='prueba','cfg.interior no cambia el interior');
  afirmar(r.sinErrorEstilo99===true,'un estilo de espacio sin definir rompe: '+r.sinErrorEstilo99);
  await p.evaluate(()=>{C=null});return p},
 'campaña del Enjambre: la cara del Zumbido se elige y la marea infesta y se limpia':async b=>{const p=await abrirWeb(b);
  await p.evaluate(()=>{LEG.ganadas={ojorojo:1};LEG.prologo=1;OPC.consejos=false;OPC.dialogos=false;guardarLegado();irNueva(0)});await esperar(300);
  await p.click('[data-a="cara"][data-v="1"]');await esperar(200);const cara=!(await p.isDisabled('[data-a="sig"]'));
  await p.evaluate(()=>{selCap='varo';selNave='mula';zarparCon({})});await esperar(500);await sinConsejos(p);await p.evaluate(()=>cerrarModales());
  let r=await p.evaluate(()=>({cara:0,camp:P.campana,barra:document.getElementById('ui').textContent}));r.cara=cara;
  /* con la marea al 60 %, un salto infesta destinos por delante, nunca el jefe, el inicio ni una estación */
  Object.assign(r,await p.evaluate(()=>{const M=P.mapa;P.amenaza=60;P.mapa.nodos.forEach(n=>{if(n.tipo==='evento')n.tipo='mercante'});saltar(vecinos(P.nodo)[0]);P.pendiente=null;
   const inf=M.nodos.filter(n=>n.infestado),camino=()=>{const vis=new Set([P.nodo]),q=[P.nodo];while(q.length){const a=q.shift();if(a===M.jefe)return true;for(const b of vecinos(a))if(!vis.has(b)){vis.add(b);q.push(b)}}return false};
   return{infestados:inf.length,jefeInf:!!M.nodos[M.jefe].infestado,inicioInf:!!M.nodos[M.inicio].infestado,estacionInf:inf.some(n=>n.tipo==='estacion'),caminoAlJefe:camino(),amenaza0:P.amenaza}}));
  /* ganar en un destino infestado lo limpia y baja la marea */
  const id=await p.evaluate(()=>{/* si la marea solo ha infestado colonias, se infesta a mano otro destino */
   const M=P.mapa,n=M.nodos.find(n=>n.infestado&&n.tipo!=='colonia')||Object.assign(M.nodos.find(n=>INFESTABLES.includes(n.tipo)&&n.tipo!=='colonia'&&!n.hecho&&n.id!==M.jefe&&n.id!==M.inicio),{infestado:1});P.nodo=n.id;P.cap.vida=9999;P.nave.casco=9999;llegarNodo([]);return n.id});await esperar(300);
  const tit=await p.textContent('.modal h3');await p.click('[data-a="ir"]');await esperar(500);await sinConsejos(p);
  const nido=await p.evaluate(()=>C&&C.cfg.nido===1&&C.cfg.mas>1);afirmar(await ganar(p)==='resultado','el combate infestado no termina');
  await p.click('[data-a="ok"]');await esperar(400);
  Object.assign(r,await p.evaluate(i=>{const n=P.mapa.nodos[i];return{limpioTrasGanar:!n.infestado&&n.limpio===1,mareaBaja:P.amenaza<60}},id));r.tit=tit;r.nido=nido;
  afirmar(r.cara&&r.camp==='enjambre','la cara del Zumbido no lleva al Enjambre: '+JSON.stringify(r).slice(0,200));
  afirmar(r.barra.includes('La marea crece'),'la barra no habla de la marea');
  afirmar(r.infestados>=2,'con la marea al 60 % no hay destinos infestados');
  afirmar(!r.jefeInf&&!r.inicioInf&&!r.estacionInf,'se ha infestado el jefe, el inicio o una estación');
  afirmar(r.caminoAlJefe,'la marea ha dejado el mapa sin camino al jefe');
  afirmar(r.nido&&r.tit.includes('infestado'),'el combate en un destino infestado no lleva nido ni más enemigos');
  afirmar(r.limpioTrasGanar&&r.mareaBaja,'ganar en un destino infestado no lo limpia ni baja la marea');
  const antes=await p.evaluate(()=>{guardar();return P.mapa.nodos.filter(n=>n.infestado).length});await p.reload();await p.waitForSelector('[data-a="cont"]');await p.click('[data-a="cont"]');await esperar(400);
  r.trasRecargar=await p.evaluate(()=>P.mapa.nodos.filter(n=>n.infestado).length);
  afirmar(r.trasRecargar===antes&&antes>0,'los destinos infestados no sobreviven a recargar');return p},
 'campaña del Enjambre: colonias que se defienden, se pierden y se entregan':async b=>{const p=await abrirWeb(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'enjambre'});prepararPartida();irMapa()});await sinConsejos(p);
  let r=await p.evaluate(()=>{const L=P.mapa.nodos.filter(n=>n.tipo==='colonia');return{colonias:L.length,columnasDistintas:new Set(L.map(n=>n.col)).size===L.length,antes:colonos(),m0:P.amenaza}});
  /* defender una colonia: combate con la lanzadera y su cuenta atrás */
  const id=await p.evaluate(()=>{const n=P.mapa.nodos.find(n=>n.tipo==='colonia');P.amenaza=50;P.nodo=n.id;P.cap.vida=9999;llegarNodo([]);return n.id});await esperar(300);
  await p.click('[data-a="op"][data-v="0"]');await esperar(600);await sinConsejos(p);
  const lanz=await p.evaluate(()=>C&&C.cfg.lanzadera===45&&C.cfg.fondo==='colonia'&&C.timer>30);afirmar(lanz,'la defensa no tiene lanzadera con cuenta atrás');
  afirmar(await ganar(p)==='resultado','la defensa de la colonia no termina');await p.click('[data-a="ok"]');await esperar(400);
  Object.assign(r,await p.evaluate(()=>({trasDefender:colonos(),mareaBaja:P.amenaza<50})));await p.evaluate(()=>cerrarModales());
  /* dejar atrás otra colonia: se convierte en nido y la marea sube */
  Object.assign(r,await p.evaluate(()=>{const n=P.mapa.nodos.find(q=>q.tipo==='colonia'&&!q.hecho);if(!n)return{dejadaEsNido:false};const m=P.amenaza,dest=P.mapa.nodos.find(q=>q.col===n.col+1);
   P.nodo=P.mapa.nodos.find(q=>q.col===n.col&&q.id!==n.id)?.id??P.nodo;P.mapa.enl.push([P.nodo,dest.id]);const mm=P.amenaza;saltar(dest.id);P.pendiente=null;
   return{dejadaEsNido:n.tipo==='nido',mareaSube:P.amenaza>=mm+8}}));
  /* la cuarentena: entregar a los colonos los pierde y da calma */
  await p.evaluate(()=>{const n=P.mapa.nodos[P.nodo];n.ev='enj_cuarentena';n.hecho=0;abrirEvento(n)});await esperar(300);await p.click('[data-a="op"][data-v="0"]');await esperar(300);
  Object.assign(r,await p.evaluate(()=>({trasEntregar:colonos(),calma:P.calma})));
  /* los colonos se guardan con la partida */
  await p.evaluate(v=>{cerrarModales();P.colonos=v;guardar()},r.trasDefender);await p.reload();await p.waitForSelector('[data-a="cont"]');await p.click('[data-a="cont"]');await esperar(400);
  r.trasRecargar=await p.evaluate(()=>colonos());
  afirmar(r.colonias>=2&&r.columnasDistintas,'las colonias no están en columnas distintas: '+JSON.stringify(r));
  afirmar(r.trasDefender>r.antes&&r.mareaBaja,'defender la colonia no suma colonos ni baja la marea: '+JSON.stringify(r));
  afirmar(r.dejadaEsNido&&r.mareaSube,'una colonia dejada atrás no se convierte en nido: '+JSON.stringify(r));
  afirmar(r.trasEntregar===0&&r.calma===3,'entregar los colonos no los pierde o no da calma: '+JSON.stringify(r));
  afirmar(r.trasRecargar===r.trasDefender,'los colonos no sobreviven a recargar');return p},
 'campaña del Enjambre: cada enemigo (tierra y espacio) hace lo suyo':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'enjambre'});prepararPartida();irMapa()});await sinConsejos(p);
  let r=await p.evaluate(()=>({m:combateDe('mercante',1).en,pl:combateDe('planeta',1).en}));
  afirmar(r.m.colono&&r.m.zangano&&r.pl.ariete&&r.pl.portaesporas,'los combates del Enjambre no llevan sus enemigos: '+JSON.stringify(r));
  await combatir(p,'combateDe("planeta",1)');
  r=await p.evaluate(()=>{const v={gritos:[]};const g0=grito;grito=(k,t)=>{if(!v.gritos.includes(k))v.gritos.push(k);return g0(k,t)};
   const reset=()=>{C.en=[];C.eb=[];C.redes=[];C.hilos=[];C.spawn=999;C.timer=99;C.inter=0;C.pl.hp=C.pl.max=9999;C.pl.x=CW/2;C.pl.y=CH/2;C.pl.inv=0};
   const paso=(n,f)=>{for(let i=0;i<n;i++){C.timer=99;C.spawn=999;pasoCombate(1/60);if(f)f()}};
   /* zángano: cae en picado */
   reset();const z=spawnEn('zangano',CW/2+100,CH/2-60);z.cd=0;z.hp=z.max=999;paso(240,()=>{if(z.st===2)v.picado=true});
   /* ariete: de frente no le entra nada; panza arriba, sí */
   reset();const a=spawnEn('ariete',CW/2+120,CH/2);a.cd=99;a.hp=a.max=999;paso(2);a.dir=Math.PI;const h0=a.hp;C.bl.push({x:a.x-30,y:a.y,vx:400,vy:0,col:'#fff',life:1,dmg:5,perf:1,hit:[]});paso(10);v.arieteFrente=h0-a.hp;
   a.vuelto=1;const h1=a.hp;C.bl.push({x:a.x-30,y:a.y,vx:400,vy:0,col:'#fff',life:1,dmg:5,perf:1,hit:[]});paso(10);v.arieteVuelto=h1-a.hp;
   a.vuelto=0;a.cd=0;a.hp=a.max=999;C.pl.x=a.x-100;C.pl.y=a.y;paso(120,()=>{if(a.em===2)v.carga=1});
   /* portaesporas: siembra un brote, que se abre en tres larvas */
   reset();const pe=spawnEn('portaesporas',CW/2+140,CH/2);pe.cd=0;pe.hp=pe.max=999;paso(5);const br=C.en.find(e=>e.k==='brote');v.brote=!!br;if(br){br.t=5.99;pe.hp=0;const n0=C.en.filter(e=>e.k==='larva').length;paso(3);v.broteLarvas=C.en.filter(e=>e.k==='larva').length-n0}
   /* colono: al caer suelta dos larvas */
   reset();const co=spawnEn('colono',CW/2+60,CH/2);C.pl.x=CW/2-80;paso(2);const sp0=spawnEn;let nl=0;spawnEn=(k,...x)=>{if(k==='larva')nl++;return sp0(k,...x)};co.hp=0;paso(2);spawnEn=sp0;v.colonoLarvas=nl;
   /* tejedora: la red frena y no deja embestir */
   reset();const te=spawnEn('tejedora',CW/2+150,CH/2);te.cd=0;te.hp=te.max=999;paso(70);v.red=(C.redes||[]).length;C.redes=[{x:C.pl.x,y:C.pl.y,r:30,t:5}];paso(2);v.redFrena=C.pl.red===1&&C.pl.lento>0;
   C.pl.hab=0;C.pl.habK='embestida';HABPED=1;paso(3);v.embisteEnRed=!!C.pl.dash;
   /* nido: genera y para al romperse */
   reset();const ni=spawnEn('nido',CW/2,100);ni.hp=ni.max=999;paso(60*6);v.nidoGenera=(ni.genera||0)>=1;ni.hp=0;paso(2);const n1=C.en.length;paso(60*5);v.nidoParaAlRomper=!C.en.includes(ni)&&C.en.filter(e=>e.k==='bug'||e.k==='larva').length<=n1+0;
   reset();grito=g0;return v});
  afirmar(r.picado,'el zángano no cae en picado');
  afirmar(r.arieteFrente===0&&r.arieteVuelto>0&&r.carga,'el caparazón del ariete no para de frente o no queda vulnerable: '+JSON.stringify(r));
  afirmar(r.brote&&r.broteLarvas===3,'el brote no se abre en larvas: '+JSON.stringify(r));
  afirmar(r.colonoLarvas===2,'el colono no suelta larvas');
  afirmar(r.red>0&&r.redFrena&&!r.embisteEnRed,'la red no frena o deja embestir: '+JSON.stringify(r));
  afirmar(r.nidoGenera&&r.nidoParaAlRomper,'el nido no genera o sigue al romperse: '+JSON.stringify(r));
  afirmar(['zangano','ariete','brote','colono','red','nido'].every(k=>r.gritos.includes(k)),'falta algún aviso gritado: '+r.gritos.join(','));
  await p.evaluate(()=>{C=null});
  /* en el espacio: bandada de langostas, saco que revienta en una nube que frena y colmena flotante que suelta langostas */
  await combatir(p,'combateDe("pecio",2)');
  r=await p.evaluate(()=>{const v={};const reset=()=>{C.en=[];C.eb=[];C.nubesE=[];C.spawn=999;C.timer=99;C.inter=0;C.pl.hp=C.pl.max=9999;C.pl.x=CW/2;C.pl.y=CH/2;C.pl.inv=0};const paso=n=>{for(let i=0;i<n;i++){C.timer=99;C.spawn=999;pasoCombate(1/60)}};
   reset();spawnEn('langosta',100,60);paso(2);v.bandada=C.en.filter(e=>e.k==='langosta').length;
   reset();const s=spawnEn('sacoesp',C.pl.x+40,C.pl.y);s.hp=s.max=999;paso(90);v.nube=(C.nubesE||[]).length>0;paso(1);v.frena=C.pl.lento>0;
   reset();const c=spawnEn('colmenaflot',CW/2,90);c.hp=c.max=9999;paso(60*2);v.sueltaLangostas=(c.genera||0)>=1;return v});
  afirmar(r.bandada===4&&r.nube&&r.frena&&r.sueltaLangostas,'los enemigos del espacio no hacen lo suyo: '+JSON.stringify(r));
  await p.evaluate(()=>{C=null});return p},
 'campaña del Enjambre: el sector 1 se juega entero':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'enjambre'});prepararPartida();irMapa()});await sinConsejos(p);
  const paso=n=>p.evaluate(n=>{for(let i=0;i<n;i++){if(C&&C.estado==='jugando'){C.timer=99;pasoCombate(1/60)}}return true},n);
  let r=await p.evaluate(()=>({pastor:combateDe('elite',1).jefe,hiladora:combateDe('jefe',1).jefe,escenas:['enj_inicio','enj_lug1','enj_jefe1','enj_final'].map(k=>!!(ESCENAS[k]&&ESCENAS[k].length))}));
  /* el Pastor: su rebaño lo protege */
  await combatir(p,'combateDe("elite",1)');await paso(260);
  Object.assign(r,await p.evaluate(()=>{const e=C.jefe;return{rebano:e&&e.reb&&e.reb.length>0,protegido:e&&e.mulDano<1}}));
  afirmar(await ganar(p)==='resultado','el combate del Pastor no termina');await p.evaluate(()=>{cerrarModales();C=null});
  /* la Reina Hiladora pasa por sus tres fases */
  await combatir(p,'combateDe("jefe",1)');await paso(260);
  r.fasesHiladora=await p.evaluate(()=>{const e=C.jefe;e.entra=0;for(const k of[1,.6,.3]){e.hp=e.max*k;for(let i=0;i<40;i++){C.timer=99;C.pl.hp=C.pl.max=9999;pasoCombate(1/60)}}return(e.fases||[])});
  r.tela=await p.evaluate(()=>!!C.tela||C.en.some(e=>e.hilo));
  const est=await ganar(p);await p.evaluate(()=>{cerrarModales();C=null});
  /* las armas de la colmena: la larva muerde y el aguijón salta a otro */
  await p.evaluate(()=>{P.cap.armas=[{id:'lanzalarvas',t:1},{id:'aguijon',t:1}]});await combatir(p,'combateDe("planeta",1)');
  Object.assign(r,await p.evaluate(()=>{C.en=[];C.spawn=999;C.pl.x=CW/2;C.pl.y=CH/2;for(let i=0;i<4;i++){const e=spawnEn('colono',CW/2+40+i*10,CH/2+(i%2)*14);e.hp=e.max=500;e.sp=0}
   for(let i=0;i<360;i++){C.timer=99;C.spawn=999;pasoCombate(1/60)}return{larvaMuerde:(C.mordiscos||0)>0,aguijonSalta:(C.saltoAgui||0)>0}}));await p.evaluate(()=>{C=null});
  /* salen en las tiendas de la campaña, y no en las de Ojo Rojo */
  Object.assign(r,await p.evaluate(()=>{const n={id:999};const s=stockEstacion(n);const en=s.some(it=>it.k==='arma'&&(ARMAS[it.id].et||[]).includes('colmena'));P.campana='ojorojo';const fuera=armasLibres().includes('lanzalarvas');P.campana='enjambre';return{armasEnTienda:en&&!fuera}}));
  afirmar(r.pastor==='pastor'&&r.hiladora==='hiladora','el lugarteniente o la jefa no son los suyos: '+JSON.stringify(r));
  afirmar(r.rebano&&r.protegido,'el rebaño del Pastor no lo protege');
  afirmar(r.fasesHiladora.join()==='1,2,3','la Reina Hiladora no pasa por sus tres fases: '+r.fasesHiladora.join());
  afirmar(r.larvaMuerde&&r.aguijonSalta,'las armas nuevas no hacen lo suyo: '+JSON.stringify(r));
  afirmar(r.armasEnTienda,'las armas del Enjambre no salen en la campaña (o salen fuera de ella)');
  afirmar(r.escenas.every(Boolean),'faltan escenas del sector 1');
  afirmar(est==='resultado','el sector 1 no termina');return p},
 'campaña del Enjambre: oscuridad en las galerías y rutas ocultas':async b=>{const p=await abrirWeb(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'enjambre'});prepararPartida();P.sector=2;P.mapa=generarSector(2);P.nodo=P.mapa.inicio;ICONOS_MAPA=null;irMapa()});await sinConsejos(p);
  let r=await p.evaluate(()=>{const M=P.mapa,ocultas=M.enl.filter(l=>l[4]&&l[4].oculta),lejos=ocultas.filter(l=>l[0]!==P.nodo&&l[1]!==P.nodo&&!rutaOk(l));
   const camino=()=>{const vis=new Set([M.inicio]),q=[M.inicio];while(q.length){const a=q.shift();if(a===M.jefe)return true;for(const l of M.enl)if(l[0]===a&&(!l[4]||!l[4].oculta)&&!vis.has(l[1])){vis.add(l[1]);q.push(l[1])}}return false};
   const l=ocultas.find(q=>q[0]!==M.inicio)||ocultas[0];P.nodo=l[0];M.ult=l[0];const vistaAlLado=vecinos(P.nodo).includes(l[1]);P.pendiente=null;saltar(l[1]);P.pendiente=null;
   dibujaMapa(document.createElement('canvas').getContext('2d'),0);return{ocultasAntes:lejos.length,vistaAlLado,caminoAlJefe:camino(),vistas:M.enl.filter(q=>q[4]&&q[4].vista).length}});
  /* a oscuras: el centro se ve, las esquinas no, y los ojos de los bichos brillan */
  await combatir(p,'combateDe("planeta",2)');
  Object.assign(r,await p.evaluate(()=>{C.en=[];C.spawn=999;C.pl.x=CW/2;C.pl.y=CH/2;C.al.forEach(a=>{a.x=CW/2;a.y=CH/2+20});const e=spawnEn('bug',90,90);e.sp=0;e.cd=99;C.t=2;e.wob=1.5-C.t*2%3;
   const[c,x]=cv2(W,H);dibujaCombate(x);const px=(X,Y)=>Array.from(c.getContext('2d').getImageData(Math.round(X*R),Math.round(Y*R),1,1).data);
   const luz=v=>v[0]+v[1]+v[2],cen=px(CW/2+40,CH/2),esq=px(CW-30,CH-30),ojo=px(e.x-2.2,e.y-5.4);
   return{oscuro:oscuroEnj(),centroClaro:luz(cen)>90,esquinaOscura:luz(esq)<40,ojosVisibles:ojo[0]>180&&ojo[1]>160&&ojo[2]<140,hudVisible:!!document.getElementById('hbot')&&!!document.getElementById('hbot').offsetParent,cen,esq,ojo}}));
  await p.evaluate(()=>{C=null;cerrarModales();guardar()});await p.reload();await p.waitForSelector('[data-a="cont"]');await p.click('[data-a="cont"]');await esperar(400);
  r.trasRecargar=await p.evaluate(()=>P.mapa.enl.filter(q=>q[4]&&q[4].vista).length);
  afirmar(r.oscuro&&r.centroClaro&&r.esquinaOscura,'la oscuridad no deja solo un círculo de luz: '+JSON.stringify(r));
  afirmar(r.hudVisible,'la oscuridad tapa el HUD');
  afirmar(r.ojosVisibles,'los ojos de los enemigos no se ven en la oscuridad: '+JSON.stringify(r.ojo));
  afirmar(r.ocultasAntes>0&&r.vistaAlLado,'las rutas ocultas no se ocultan o no aparecen al lado: '+JSON.stringify(r));
  afirmar(r.caminoAlJefe,'las rutas ocultas dejan el jefe sin camino');
  afirmar(r.vistas>0&&r.trasRecargar===r.vistas,'las rutas descubiertas se pierden al recargar: '+JSON.stringify(r));return p},
 'campaña del Enjambre: las Galerías se juegan enteras':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'enjambre'});prepararPartida();P.sector=2;P.mapa=generarSector(2);P.nodo=P.mapa.inicio;ICONOS_MAPA=null;irMapa()});await sinConsejos(p);
  const paso=n=>p.evaluate(n=>{for(let i=0;i<n;i++){if(C&&C.estado==='jugando'){C.timer=99;pasoCombate(1/60)}}return true},n);
  let r=await p.evaluate(()=>({zum:combateDe('elite',2).jefe,gus:combateDe('jefe',2).jefe,esc:['enj_lug2','enj_jefe2','enj_vence2'].every(k=>ESCENAS[k]&&ESCENAS[k].length)}));
  /* la Zumbadora se ve a oscuras: sus alas brillan */
  await combatir(p,'combateDe("elite",2)');await paso(260);
  r.zumbadoraVisible=await p.evaluate(()=>{const e=C.jefe;C.pl.x=CW/2;C.pl.y=CH-60;e.x=CW/2;e.y=80;const[c,x]=cv2(W,H);dibujaCombate(x);
   let max=0;for(let dx=-24;dx<=24;dx+=3)for(let dy=-20;dy<=20;dy+=3){const v=c.getContext('2d').getImageData(Math.round((e.x+dx)*R),Math.round((e.y+dy)*R),1,1).data;max=Math.max(max,v[0]+v[1]+v[2])}return oscuroEnj()&&max>150});
  afirmar(await ganar(p)==='resultado','el combate de la Zumbadora no termina');await p.evaluate(()=>{cerrarModales();C=null});
  /* el Gusano avisa antes de salir y pasa por sus tres fases */
  await combatir(p,'combateDe("jefe",2)');await paso(200);
  Object.assign(r,await p.evaluate(()=>{const e=C.jefe;C.pl.hp=C.pl.max=9999;let avisaAntes=true,vistoAviso=false;
   for(const k of[1,.6,.3]){e.hp=e.max*k;for(let i=0;i<60*5;i++){C.timer=99;const st=e.st;pasoCombate(1/60);if(e.st===1)vistoAviso=true;if(st!==2&&e.st===2&&!vistoAviso)avisaAntes=false;if(e.st===2)vistoAviso=false}}
   return{gusanoAvisaAntes:avisaAntes&&(e.salidas||0)>0&&(e.avisos||0)>=(e.salidas||0),fasesGusano:e.fases||[]}}));
  const est=await ganar(p);await p.evaluate(()=>{cerrarModales();C=null});
  /* la sinergia Colmena: con dos armas el veneno dura el doble; con tres, los envenenados sueltan una larva aliada */
  await p.evaluate(()=>{P.cap.armas=[{id:'lanzalarvas',t:1},{id:'aguijon',t:1}];P.cap.st&&0});await combatir(p,'combateDe("planeta",2)');
  r.co2Dobla=await p.evaluate(()=>{C.en=[];const e=spawnEn('colono',CW-40,40);envenenar(e,1);return S('co2')&&e.venT===6});await p.evaluate(()=>{C=null});
  await p.evaluate(()=>{P.cap.armas=[{id:'lanzalarvas',t:1},{id:'aguijon',t:1},{id:'morteroesp',t:1}];P.nave.salas.armeria=Math.max(2,P.nave.salas.armeria)});await combatir(p,'combateDe("planeta",2)');
  r.co3Larva=await p.evaluate(()=>{C.en=[];C.spawn=999;const e=spawnEn('colono',CW-40,40);envenenar(e,1);const n0=(C.larvasAl||[]).length;e.hp=0;C.timer=99;pasoCombate(1/60);return S('co3')&&(C.larvasAl||[]).length>n0});
  await p.evaluate(()=>{C=null});
  afirmar(r.zum==='zumbadora'&&r.gus==='gusano'&&r.esc,'el sector 2 no tiene su lugarteniente, su jefe o sus escenas: '+JSON.stringify(r));
  afirmar(r.zumbadoraVisible&&r.gusanoAvisaAntes,'a oscuras no se ve a la Zumbadora o el Gusano no avisa: '+JSON.stringify(r));
  afirmar(r.fasesGusano.join()==='1,2,3','el Gusano no pasa por sus fases: '+r.fasesGusano.join());
  afirmar(r.co2Dobla&&r.co3Larva,'la sinergia Colmena no hace lo suyo: '+JSON.stringify(r));
  afirmar(est==='resultado','el sector 2 no termina');return p},
 'campaña del Enjambre: el latido abre y cierra rutas':async b=>{const p=await abrirWeb(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'enjambre'});prepararPartida();P.sector=3;P.mapa=generarSector(3);P.nodo=P.mapa.inicio;ICONOS_MAPA=null;irMapa()});await sinConsejos(p);
  const r=await p.evaluate(()=>{const M=P.mapa,cerradas=()=>M.enl.filter(l=>l[4]&&l[4].cerrada),v={siempreHaySalida:true,caminoAlJefe:true};
   const salta=()=>{const vs=vecinos(P.nodo);if(!vs.length){v.siempreHaySalida=false;return}saltar(vs.sort(()=>Math.random()-.5)[0]);P.pendiente=null;if(P.nodo!==M.jefe){if(!vecinos(P.nodo).length)v.siempreHaySalida=false;if(!llegaAlJefe(M,P.nodo))v.caminoAlJefe=false}};
   for(let i=0;i<3;i++)salta();const pri=cerradas();v.cerradasTras3=pri.length;for(let i=0;i<3&&P.nodo!==M.jefe;i++)salta();
   /* si el camino llegó al jefe antes del segundo latido, se fuerza */
   if(M.latidos<2)latido(M);
   v.reabiertas=pri.length>0&&pri.some(l=>!l[4].cerrada);v.latidos=M.latidos;dibujaMapa(document.createElement('canvas').getContext('2d'),0);
   /* ningún destino alcanzable se queda sin salida tras el latido (40 mapas) */
   v.atascos=0;for(let k=0;k<40;k++){P.mapa=generarSector(3);P.nodo=P.mapa.inicio;latido(P.mapa);const vis=new Set([P.nodo]),q=[P.nodo];while(q.length){const n=q.shift();if(n===P.mapa.jefe)continue;const vs=vecinos(n);if(!vs.length){v.atascos++;break}for(const w of vs)if(!vis.has(w)){vis.add(w);q.push(w)}}}
   /* el latido en un mapa nuevo, con el jugador al principio: se guarda con la partida */
   P.mapa=generarSector(3);P.nodo=P.mapa.inicio;latido(P.mapa);v.antes=P.mapa.enl.filter(l=>l[4]&&l[4].cerrada).length;guardar();return v});
  await p.reload();await p.waitForSelector('[data-a="cont"]');await p.click('[data-a="cont"]');await esperar(400);
  r.trasRecargar=await p.evaluate(()=>P.mapa.enl.filter(l=>l[4]&&l[4].cerrada).length);
  afirmar(r.cerradasTras3>=2,'el latido no cierra rutas: '+JSON.stringify(r));
  afirmar(r.reabiertas,'el latido no vuelve a abrir las cerradas: '+JSON.stringify(r));
  afirmar(r.siempreHaySalida&&r.caminoAlJefe,'el latido deja al jugador encerrado: '+JSON.stringify(r));
  afirmar(r.atascos===0,'el latido deja destinos sin salida: '+JSON.stringify(r));
  afirmar(r.antes>=2&&r.trasRecargar===r.antes,'el latido se pierde al recargar: '+JSON.stringify(r));return p},
 'campaña del Enjambre: la incineradora quema y pide ayuda':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'enjambre'});prepararPartida();P.sector=3;P.mapa=generarSector(3);P.nodo=P.mapa.inicio;irMapa()});await sinConsejos(p);
  await combatir(p,'combateDe("elite",3)');
  const r=await p.evaluate(()=>{for(let i=0;i<240;i++){C.timer=99;pasoCombate(1/60)}const e=C.jefe,v={k:e&&e.k,armada:esArmada(C.cfg)};C.pl.hp=C.pl.max=9999;e.hp=e.max*.9;
   for(let i=0;i<60*5;i++){C.timer=99;e.hp=Math.max(e.hp,e.max*.6);pasoCombate(1/60)}v.llamas=(C.llamas||[]).length;
   C.llamas=[{vert:false,pos:C.pl.y,ancho:34,t:5,arm:0,tk:0,dmg:5}];C.pl.inv=0;const h0=C.pl.hp;for(let i=0;i<40;i++){C.pl.inv=0;C.timer=99;pasoCombate(1/60)}v.danaEnLlamas=C.pl.hp<h0;
   e.hp=e.max*.4;const n0=C.en.filter(o=>o.k==='caza'||o.k==='caza2').length;for(let i=0;i<60;i++){C.timer=99;e.hp=Math.max(e.hp,e.max*.3);pasoCombate(1/60)}v.patrullaHerida=(e.patrulla||0)>0;return v});
  afirmar(r.k==='incineradora'&&r.armada,'el lugarteniente del sector 3 no es la incineradora de la Armada: '+JSON.stringify(r));
  afirmar(r.llamas>0&&r.danaEnLlamas,'la incineradora no deja franjas de fuego que dañen: '+JSON.stringify(r));
  afirmar(r.patrullaHerida,'la incineradora herida no llama a una patrulla');
  afirmar(await p.evaluate(()=>!!(ESCENAS.enj_lug3&&RETR.comandante)),'falta la escena o el retrato de la comandante');
  afirmar(await ganar(p)==='resultado','el combate de la incineradora no termina');return p},
 'campaña del Enjambre: la Colmena Madre, el final, el fragmento y la Semilla':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;LEG.fragmentos=[];nuevaPartida('varo','mula',{campana:'enjambre'});prepararPartida();P.sector=3;P.mapa=generarSector(3);P.nodo=P.mapa.inicio;P.colonos=12;irMapa()});await sinConsejos(p);
  /* fuera: sus nidos la protegen; rotos, recibe daño; al quedarle una cuarta parte se abre */
  await combatir(p,"combateDe('jefe',3)");
  let r=await p.evaluate(()=>{const j=C.jefe;C.pl.hp=C.pl.max=9999;for(let i=0;i<600&&j.entra;i++)pasoCombate(1/60);for(let i=0;i<20;i++){C.timer=99;pasoCombate(1/60)}
   const v={k:j.k};let h=j.hp;golpe(j,100);v.sinNidosNoDana=j.hp===h&&(j.nidos||[]).length===5;for(const n of j.nidos)n.hp=0;for(let i=0;i<5;i++){C.timer=99;pasoCombate(1/60)}h=j.hp;golpe(j,100);v.conNidosRotosDana=j.hp<h;
   j.hp=j.max*.5;for(let i=0;i<60*5;i++){C.timer=99;j.hp=Math.max(j.hp,j.max*.4);pasoCombate(1/60);if(C.empujes&&C.empujes.length)v.empuje=1}v.fases=(j.fases||[]).join();j.hp=j.max*.2;pasoCombate(1/60);v.cae=j.hp<=0;return v});
  await esperar(3500);let est=await ganar(p,20000);afirmar(est==='resultado','el combate de la Colmena Madre se quedó '+est);await p.evaluate(()=>{cerrarModales();C=null});
  /* dentro: el corazón solo se puede herir cuando late */
  await p.evaluate(()=>{const n=P.mapa.nodos[P.mapa.jefe];P.nodo=n.id;tras(n,{})});await esperar(1500);
  Object.assign(r,await p.evaluate(()=>{const j=C.jefe,v={j2:C.cfg.jefe,fondo:C.cfg.fondo};C.pl.hp=C.pl.max=9999;for(let i=0;i<600&&j.entra;i++)pasoCombate(1/60);
   j.lat=3;pasoCombate(1/60);let h=j.hp;golpe(j,50);const quieto=j.hp===h;j.lat=.8;pasoCombate(1/60);h=j.hp;golpe(j,50);v.nucleoSoloAlLatir=quieto&&j.hp<h;j.hp=0;return v}));
  await esperar(3500);est=await ganar(p,20000);afirmar(est==='resultado','el combate del corazón se quedó '+est);await p.click('[data-a="ok"]');await esperar(1500);
  Object.assign(r,await p.evaluate(()=>{const v={fragmentos:LEG.fragmentos,ganada:LEG.ganadas&&LEG.ganadas.enjambre,trofeos:trofeos('enjambre')};
   LEG.fragmentos=['eco'];const con=ESCENAS.enj_final.some(l=>l.t.includes('Eco'));LEG.fragmentos=['zumbido'];v.lineaEco=con&&!ESCENAS.enj_final.some(l=>l.t.includes('Eco'));
   /* la Semilla: solo tras ganar la campaña, con trofeos del Enjambre; se cura 2 al saltar */
   cerrarModales();const d=SHIPS.find(s=>s.id==='semilla');LEG.ganadas={ojorojo:1};LEG.renombre=999;LEG.trofeos={enjambre:99};v.semillaBloqueada=!puedeComprarNave(d);
   LEG.ganadas.enjambre=1;v.semillaTrasGanar=puedeComprarNave(d)&&comprarNave('semilla')&&naveLibre('semilla');
   nuevaPartida('varo','semilla',{campana:'enjambre'});prepararPartida();P.trip=[];P.nave.casco=cascoMax(P)-10;const c0=P.nave.casco;saltar(vecinos(P.nodo)[0]);P.pendiente=null;v.semillaCura=P.nave.casco-c0;v.estilo=estiloCaza('semilla');return v}));
  afirmar(r.k==='colmenamadre'&&r.sinNidosNoDana&&r.conNidosRotosDana,'la Colmena Madre recibe daño sin romper sus nidos: '+JSON.stringify(r));
  afirmar(r.fases==='1,2,3'&&r.empuje&&r.cae,'la Colmena Madre no pasa por sus fases o no se abre: '+JSON.stringify(r));
  afirmar(r.j2==='corazoncolmena'&&r.fondo==='colmena','no se entra al corazón de la colmena: '+JSON.stringify(r));
  afirmar(r.nucleoSoloAlLatir,'el núcleo se puede herir sin latir');
  afirmar(r.fragmentos.includes('zumbido')&&r.ganada===1&&r.trofeos>=6,'no se gana el fragmento del Zumbido (o los trofeos por colonos): '+JSON.stringify(r));
  afirmar(r.lineaEco,'el final no cambia al llevar el fragmento del Eco');
  afirmar(r.semillaBloqueada&&r.semillaTrasGanar&&r.estilo==='enjambre','la Semilla no respeta su requisito: '+JSON.stringify(r));
  afirmar(r.semillaCura===2,'la Semilla no se regenera al saltar: '+JSON.stringify(r));return p},
 'campaña del Velo: la cara del Reflejo, la niebla y el saqueo':async b=>{const p=await abrirWeb(b);
  await p.evaluate(()=>{LEG.ganadas={ojorojo:1};LEG.prologo=1;OPC.consejos=false;OPC.dialogos=false;guardarLegado();irNueva(0)});await esperar(300);
  await p.click('[data-a="cara"][data-v="2"]');await esperar(200);const cara=!(await p.isDisabled('[data-a="sig"]'));
  await p.evaluate(()=>{selCap='varo';selNave='mula';zarparCon({})});await esperar(500);await sinConsejos(p);await p.evaluate(()=>cerrarModales());
  const r=await p.evaluate(()=>{const M=P.mapa,v={camp:P.campana,barra:document.getElementById('ui').textContent};
   const lejos=M.nodos.find(n=>n.col===4&&n.tipo!=='jefe'),vec=M.nodos[vecinos(P.nodo)[0]];v.lejanoOculto=!!(ganchoSec('marcaNodo',lejos)||{}).oculto;v.vecinoVisible=!(ganchoSec('marcaNodo',vec)||{}).oculto;
   v.pruebas=M.nodos.filter(n=>n.tipo==='prueba').length;
   /* con la persecución alta, la expedición saquea la sala de prueba más cercana por delante */
   P.amenaza=60;saltar(vecinos(P.nodo)[0]);P.pendiente=null;const sq=M.nodos.find(n=>n.saqueada);v.saqueadaCon60=!!sq&&!!(ganchoSec('marcaNodo',sq)||{}).gris;v.idSaq=sq&&sq.id;return v});
  /* al llegar a la saqueada no hay prueba */
  await p.evaluate(i=>{P.nodo=i;llegarNodo([])},r.idSaq);await esperar(300);r.saqueadaSinPrueba=(await p.textContent('.modal h3')).includes('saqueada');
  await p.evaluate(()=>{cerrarModales();guardar()});const antes=await p.evaluate(()=>({s:P.mapa.nodos.filter(n=>n.saqueada).length,o:P.mapa.nodos.filter(n=>(ganchoSec('marcaNodo',n)||{}).oculto).length}));
  await p.reload();await p.waitForSelector('[data-a="cont"]');await p.click('[data-a="cont"]');await esperar(400);
  const tras=await p.evaluate(()=>({s:P.mapa.nodos.filter(n=>n.saqueada).length,o:P.mapa.nodos.filter(n=>(ganchoSec('marcaNodo',n)||{}).oculto).length}));r.trasRecargar=antes.s===tras.s&&antes.o===tras.o&&antes.s>0;
  afirmar(cara&&r.camp==='velo'&&r.barra.includes('Venn'),'la cara del Reflejo no lleva al Velo: '+JSON.stringify({...r,barra:''}));
  afirmar(r.lejanoOculto&&r.vecinoVisible,'la niebla no oculta el tipo de los destinos lejanos');
  afirmar(r.pruebas>=3,'no hay salas de prueba en el mapa');
  afirmar(r.saqueadaCon60,'la expedición no saquea salas con la persecución alta');
  afirmar(r.saqueadaSinPrueba,'una sala saqueada sigue teniendo prueba');
  afirmar(r.trasRecargar,'la niebla o el saqueo se pierden al recargar');return p},
 'campaña del Velo: las pruebas de destreza':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'velo'});prepararPartida();irMapa()});await sinConsejos(p);
  const prueba=async(regla,f)=>{await combatir(p,`cfgDestreza('${regla}',1)`);const v=await p.evaluate(f);await esperar(1600);const est=await p.evaluate(()=>{const e=escena;cerrarModales();C=null;return e});return{...v,est,res:await p.evaluate(()=>P.ultimaPrueba)}};
  const paso=`const paso=n=>{for(let i=0;i<n;i++){if(!C||C.estado!=='jugando')break;C.pl.hp=C.pl.max=9999;pasoCombate(1/60)}};`;
  /* sin disparar: disparar falla; sobrevivir los 30 s supera */
  const a=await prueba('sinDisparar',new Function(paso+"paso(5);const sinArmas=!C.bl.length&&!C.al.length;C.bl.push({x:C.pl.x,y:C.pl.y,vx:100,vy:0,col:'#fff',life:1,dmg:1,perf:1,hit:[]});paso(2);return{sinArmas}"));
  const b2=await prueba('sinDisparar',new Function(paso+"paso(5);C.timer=.05;paso(5);return{}"));
  /* los espejos: girados como toca, el rayo da en el objetivo */
  const c=await prueba('espejos',new Function(paso+"paso(3);const antes=!!C.espj.acierto;C.espj.esp[0].o='\\\\';C.espj.esp[1].o='/';C.espj.esp.forEach(m=>m.cd=99);paso(3);return{antes}"));
  /* el orden: el bueno supera; uno equivocado los cura a todos */
  const d=await prueba('orden',new Function(paso+"paso(3);for(const i of C.ord.orden){const e=C.en.find(q=>q.k==='cristalOrden'&&q.idx===i);e.hp=0;paso(2)}return{}"));
  const e=await prueba('orden',new Function(paso+"paso(3);const malo=C.ord.orden[3],e=C.en.find(q=>q.k==='cristalOrden'&&q.idx===malo);e.hp=0;paso(3);const n=C.en.filter(q=>q.k==='cristalOrden'&&q.hp>0).length;return{curan:n===4&&C.ord.sig===0}"));
  afirmar(a.sinArmas&&a.res==='fallo','disparar en «sin disparar» no falla la prueba: '+JSON.stringify(a));
  afirmar(b2.res==='ok','sobrevivir 30 s sin disparar no supera la prueba: '+JSON.stringify(b2));
  afirmar(!c.antes&&c.res==='ok','los espejos no superan la prueba al alinearlos: '+JSON.stringify(c));
  afirmar(d.res==='ok','el orden correcto no supera la prueba');
  afirmar(e.curan,'romper un cristal fuera de orden no los cura a todos: '+JSON.stringify(e));return p},
 'campaña del Velo: memoria, verdad y resonancia':async b=>{const p=await abrirWeb(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'velo'});prepararPartida();irMapa()});await sinConsejos(p);
  /* memoria: repetir la secuencia supera; equivocarse falla */
  const mem=async(bien)=>{await p.evaluate(()=>{window.MR=null;pruebaMemoria(4,ok=>{window.MR=ok;cerrarModales()})});await esperar(3300);
   const seq=await p.evaluate(()=>MEM_ACTUAL.seq);for(let i=0;i<seq.length;i++){const v=bien||i<2?seq[i]:(seq[i]+1)%5;/* al fallar, el panel se cierra a los 0,3 s: no se espera a un botón que ya no está */if(!(await p.$(`[data-a="mem"][data-v="${v}"]`)))break;await p.click(`[data-a="mem"][data-v="${v}"]`,{timeout:1500}).catch(()=>{});await esperar(120)}await esperar(500);return p.evaluate(()=>window.MR)};
  const r={memoriaBien:await mem(true),memoriaMal:await mem(false)};
  /* verdad: hay preguntas aunque no haya legado; la verdad sube la resonancia, la mentira la baja y trae ecos */
  Object.assign(r,await p.evaluate(()=>({preguntasNuevo:preguntasVerdad()})));
  const verdad=async(decir)=>{await p.evaluate(()=>{cerrarModales();C=null;const n=P.mapa.nodos.find(q=>q.tipo==='prueba');n.hecho=0;n.prueba='verdad';P.nodo=n.id;P.resonancia=40;llegarNodo([])});await esperar(300);
   /* la mentira se inventa al azar: se busca la verdad (fija) y se pulsa ese botón o el otro */
   const t=await p.evaluate(()=>{const n=P.mapa.nodos[P.nodo],Q=preguntasVerdad().find(q=>q.q===n.pregunta);return Q?'«'+Q.verdad+'»':null});
   const bs=await p.$$('[data-a="op"]');for(const x of bs)if((await x.textContent()).includes(t)===(decir==='verdad')){await x.click();break}await esperar(600);return p.evaluate(()=>({res:P.resonancia,ecos:!!C}))};
  const v1=await verdad('verdad'),v2=await verdad('mentira');r.verdadSube=v1.res>40&&!v1.ecos;r.mentiraBaja=v2.res<40;r.mentiraEcos=v2.ecos;
  /* las rutas de cristal dependen de la resonancia */
  Object.assign(r,await p.evaluate(()=>{cerrarModales();C=null;const l=P.mapa.enl.find(q=>q[4]&&q[4].cristal);P.nodo=l[0];P.resonancia=60;const con=vecinos(P.nodo).includes(l[1]);P.resonancia=20;const sin=vecinos(P.nodo).includes(l[1]);
   P.resonancia=77;guardar();return{rutasCristalCon60:con,rutasCristalCon20:sin,resonancia:77}}));
  await p.reload();await p.waitForSelector('[data-a="cont"]');await p.click('[data-a="cont"]');await esperar(400);r.resonanciaTrasRecargar=await p.evaluate(()=>P.resonancia);
  /* en el móvil, los botones de la prueba de memoria se alcanzan y se pueden pulsar */
  const m=await abrir(b,devices['iPhone SE landscape']);await m.evaluate(()=>{OPC.consejos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'velo'});prepararPartida();irMapa();cerrarModales();pruebaMemoria(6,()=>{})});await esperar(400);
  r.botonesMemoriaEnMovil=await m.evaluate(()=>{const J=document.getElementById('juego').getBoundingClientRect();return[...document.querySelectorAll('[data-a="mem"]')].every(e=>{const q=e.getBoundingClientRect();return q.left>=J.left-1&&q.right<=J.right+1&&q.top>=J.top-1&&q.bottom<=J.bottom+1&&Math.min(q.width,q.height)>=30})});
  await m.cerrar();ULTIMA=p;
  afirmar(r.memoriaBien&&!r.memoriaMal,'la prueba de memoria no distingue la secuencia: '+JSON.stringify(r));
  afirmar(r.preguntasNuevo.length>=3,'un jugador sin legado se queda sin preguntas de verdad');
  afirmar(r.verdadSube&&r.mentiraBaja&&r.mentiraEcos,'la verdad y la mentira no cuentan como deben: '+JSON.stringify({v1,v2}));
  afirmar(r.rutasCristalCon60&&!r.rutasCristalCon20,'las rutas de cristal no dependen de la resonancia');
  afirmar(r.resonanciaTrasRecargar===r.resonancia,'la resonancia se pierde al recargar');
  afirmar(r.botonesMemoriaEnMovil,'los botones de la prueba de memoria no se alcanzan en el móvil');return p},
 'campaña del Velo: cada enemigo hace lo suyo':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'velo'});prepararPartida();irMapa()});await sinConsejos(p);
  let r=await p.evaluate(()=>({m:combateDe('mercante',1),pl:combateDe('planeta',1).en}));
  afirmar(r.m.en.crio&&r.m.interior==='laboratorio'&&r.pl.astilla&&r.pl.prismatico,'los combates del Velo no llevan sus enemigos: '+JSON.stringify(r));
  await combatir(p,'combateDe("planeta",1)');
  r=await p.evaluate(()=>{const v={gritos:[]};const g0=grito;grito=(k,t)=>{if(!v.gritos.includes(k))v.gritos.push(k);return g0(k,t)};
   const reset=()=>{C.en=[];C.eb=[];C.bl=[];C.spawn=999;C.timer=99;C.inter=0;C.pl.hp=C.pl.max=9999;C.pl.x=CW/2;C.pl.y=CH/2;C.pl.inv=0;C.tractor=null};
   const paso=(n,f)=>{for(let i=0;i<n;i++){C.timer=99;C.spawn=999;C.pl.hp=9999;pasoCombate(1/60);if(f)f()}};
   const sp0=spawnEn;let cuenta={};spawnEn=(k,...x)=>{cuenta[k]=(cuenta[k]||0)+1;return sp0(k,...x)};
   /* astilla: se parte en tres */
   reset();const a=spawnEn('astilla',CW/2+80,CH/2);cuenta={};a.hp=0;paso(2);v.astillaTres=cuenta.astilla===3;
   /* prismático: devuelve las balas de frente */
   reset();const pr=spawnEn('prismatico',CW/2+100,CH/2);pr.hp=pr.max=999;pr.sp=0;paso(2);C.reflejadas=0;C.bl.push({x:pr.x-30,y:pr.y,vx:400,vy:0,col:'#fff',life:1,dmg:5,perf:1,hit:[]});paso(10);v.prismaDevuelve=C.reflejadas>0;
   /* lente: apunta y dispara su rayo */
   reset();const l=spawnEn('lente',CW/2+150,CH/2);l.hp=l.max=999;l.cd=0;paso(120,()=>{if(l.st===1)v.lenteApunta=1;if(l.rayo>0)v.lenteRayo=1});
   /* cascarón: cerrado no recibe daño, abierto sí */
   reset();const c=spawnEn('cascaron',CW/2+120,CH/2);c.hp=c.max=999;c.ciclo=0;paso(1);let h=c.hp;golpe(c,10);v.cerradoNoDana=c.hp===h;c.ciclo=3.5;paso(1);h=c.hp;golpe(c,10);v.abiertoDana=c.hp<h;
   /* fantasma: invisible de lejos, visible de cerca */
   reset();const f=spawnEn('fantasma',CW-40,40);f.hp=f.max=999;f.sp=0;paso(2);v.fantasmaInvisible=f.sk==='vacio';f.x=C.pl.x+40;f.y=C.pl.y;paso(2);v.fantasmaCerca=f.sk!=='vacio';
   /* criogénico: su bala frena */
   reset();const k=spawnEn('crio',CW/2+150,CH/2);k.hp=k.max=999;k.cd=0;paso(150,()=>{if(C.pl.lento>0)v.crioFrena=1});
   /* científico: se lleva el botín y huye por el borde */
   reset();C.dr=[{x:CW/2+120,y:CH/2+60,tipo:'cr',v:5}];const ci=spawnEn('cientifico',CW/2+160,CH/2+60);ci.hp=ci.max=999;C.huidos=0;paso(60*12);v.cientificoHuye=(C.huidos||0)>0&&!C.dr.some(d=>d.v===5);
   spawnEn=sp0;grito=g0;return v});
  await p.evaluate(()=>{C=null});
  /* en el espacio: la espina se divide; la corbeta atrapa con su rayo tractor */
  await combatir(p,'combateDe("pecio",1)');
  Object.assign(r,await p.evaluate(()=>{const v={},g0=grito,gr=[];grito=(k,t)=>{gr.push(k);return g0(k,t)};const reset=()=>{C.en=[];C.eb=[];C.spawn=999;C.timer=99;C.pl.hp=C.pl.max=9999;C.pl.x=CW/2;C.pl.y=CH/2;C.tractor=null};
   const paso=(n,f)=>{for(let i=0;i<n;i++){C.timer=99;C.spawn=999;C.pl.hp=9999;pasoCombate(1/60);if(f)f()}};
   /* se cuentan los trozos que salen, no los que quedan: un caza puede cargarse uno en el mismo instante */
   reset();const sp0=spawnEn;let tr=0;spawnEn('espina',C.pl.x+80,C.pl.y);spawnEn=(k,...x)=>{if(k==='espina')tr++;return sp0(k,...x)};paso(3);spawnEn=sp0;v.espinaSeDivide=tr===3;
   reset();const c=spawnEn('corbeta',C.pl.x+220,C.pl.y-80);c.hp=c.max=9999;c.tr=0;paso(60,()=>{if(C.tractor)v.corbetaAtrapa=1});grito=g0;v.gritosEsp=gr;return v}));
  r.gritos=[...new Set([...r.gritos,...r.gritosEsp])];
  for(const k of['astillaTres','prismaDevuelve','lenteApunta','lenteRayo','cerradoNoDana','abiertoDana','fantasmaInvisible','fantasmaCerca','crioFrena','cientificoHuye','espinaSeDivide','corbetaAtrapa'])afirmar(r[k],'un enemigo del Velo no hace lo suyo ('+k+'): '+JSON.stringify(r));
  afirmar(['astilla','prismatico','lente','cascaron','fantasma','crio','cientifico','espina','corbeta'].every(k=>r.gritos.includes(k)),'falta algún aviso gritado: '+r.gritos.join(','));
  await p.evaluate(()=>{C=null});return p},
 'campaña del Velo: el sector 1 se juega entero':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;LEG.fragmentos=['eco'];nuevaPartida('varo','mula',{campana:'velo'});prepararPartida();irMapa()});await sinConsejos(p);
  const paso=n=>p.evaluate(n=>{for(let i=0;i<n;i++){if(C&&C.estado==='jugando'){C.timer=99;C.pl.hp=9999;pasoCombate(1/60)}}return true},n);
  let r=await p.evaluate(()=>({lug:combateDe('elite',1).jefe,jefe:combateDe('jefe',1).jefe,escenas:['vel_inicio','vel_lug1','vel_jefe1','vel_vence1','vel_final'].every(k=>ESCENAS[k]&&ESCENAS[k].length),
   lineaFragmento:ESCENAS.vel_inicio.some(l=>l.t.includes('Eco'))}));
  /* la corbeta de Venn tira de la nave */
  await combatir(p,'combateDe("elite",1)');await paso(280);
  r.corbetaTira=await p.evaluate(()=>{const e=C.jefe;e.tr=0;C.tractor=null;let t=0;for(let i=0;i<90;i++){C.timer=99;C.pl.hp=9999;pasoCombate(1/60);if(C.tractor)t=1}return t&&!!C.atrapado});
  afirmar(await ganar(p)==='resultado','el combate de la corbeta no termina');await p.evaluate(()=>{cerrarModales();C=null});
  /* el Faro: su haz daña dentro y no fuera; solo recibe daño con el haz de espaldas */
  await combatir(p,'combateDe("jefe",1)');await paso(280);
  Object.assign(r,await p.evaluate(()=>{const e=C.jefe,p=C.pl,v={};C.en=C.en.filter(o=>o===e);C.spawn=999;e.gu=99;
   const coloca=a=>{e.haz=a;p.x=e.x+Math.cos(e.haz)*120;p.y=e.y+Math.sin(e.haz)*120;p.inv=0};
   coloca(Math.PI/2);e.tk=0;let h=p.hp=p.max=500;C.timer=99;pasoCombate(1/60);v.danaDentro=p.hp<h&&e.dentro;
   e.haz=Math.PI/2;p.x=e.x-200;p.y=e.y+40;p.inv=0;h=p.hp=p.max=500;e.tk=0;C.timer=99;pasoCombate(1/60);v.noDanaFuera=!e.dentro;
   coloca(Math.PI/2);C.timer=99;pasoCombate(1/60);h=e.hp;golpe(e,50);v.noHeridoDeFrente=e.hp===h;
   e.haz=-Math.PI/2;p.x=e.x;p.y=e.y+120;C.timer=99;pasoCombate(1/60);h=e.hp;golpe(e,50);v.heridoDeEspaldas=e.hp<h;return v}));
  await p.evaluate(()=>{C.pl.hp=C.pl.max=9999;C.jefe.hp=0});await esperar(3500);const est=await ganar(p,20000);
  afirmar(r.lug==='corbetavenn'&&r.jefe==='faro'&&r.escenas,'el sector 1 del Velo no tiene su lugarteniente, su jefe o sus escenas: '+JSON.stringify(r));
  afirmar(r.lineaFragmento,'los cristales no comentan los fragmentos que llevas');
  afirmar(r.corbetaTira,'la corbeta no tira de la nave');
  afirmar(r.danaDentro&&r.noDanaFuera,'el haz del Faro no daña dentro o daña fuera: '+JSON.stringify(r));
  afirmar(r.noHeridoDeFrente&&r.heridoDeEspaldas,'el Faro recibe daño con el haz de frente: '+JSON.stringify(r));
  afirmar(est==='resultado','el sector 1 del Velo no termina');return p},
 'campaña del Velo: las Salas de Cristal se juegan enteras':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'velo'});prepararPartida();P.sector=2;P.mapa=generarSector(2);P.nodo=P.mapa.inicio;irMapa()});await sinConsejos(p);
  const paso=n=>p.evaluate(n=>{for(let i=0;i<n;i++){if(C&&C.estado==='jugando'){C.timer=99;C.pl.hp=9999;pasoCombate(1/60)}}return true},n);
  let r=await p.evaluate(()=>({lug:combateDe('elite',2).jefe,jefe:combateDe('jefe',2).jefe,pruebas:P.mapa.nodos.filter(n=>n.tipo==='prueba').length,esc:['vel_lug2','vel_jefe2','vel_vence2'].every(k=>ESCENAS[k])}));
  /* el eco repite el camino del capitán con retraso */
  await combatir(p,'combateDe("planeta",2)');
  r.ecoRepite=await p.evaluate(()=>{C.en=[];C.spawn=999;const e=spawnEn('eco',100,100);e.hp=e.max=999;for(let i=0;i<150;i++){C.pl.x=200+i;C.pl.y=150;C.timer=99;C.pl.hp=9999;pasoCombate(1/60)}const q=rastroEn(C.t-1.2);return e.sk&&e.sk.startsWith('eco_')&&Math.abs(e.x-e.ox-q.x)<2&&e.x<C.pl.x-40});
  await p.evaluate(()=>{C=null});
  /* el Espejo usa el arma del capitán y se divide a media vida */
  await combatir(p,'combateDe("elite",2)');await paso(280);
  r.espejo=await p.evaluate(()=>{const e=C.jefe;for(let i=0;i<120;i++){C.timer=99;C.pl.hp=9999;pasoCombate(1/60)}const usa=e.arma===P.cap.armas[0].id&&(e.dispara||0)>0&&e.sk===spEspejo(P.cap.id);e.hp=e.max*.4;e.em=0;for(let i=0;i<30&&!C.en.some(o=>o.falso);i++){C.timer=99;C.pl.hp=9999;pasoCombate(1/60)}
   const f=C.en.find(o=>o.k==='espejo'&&o.falso);const h=f&&f.hp;if(f)golpe(f,50);return{usa,divide:!!f,falsoNoDana:!!f&&f.hp===h}});
  await p.evaluate(()=>{C.pl.hp=C.pl.max=9999;C.jefe.hp=0});await esperar(3500);afirmar(await ganar(p,20000)==='resultado','el combate del Espejo no termina');await p.evaluate(()=>{cerrarModales();C=null});
  /* el Coro: fuera de orden se cura; en orden se resquebraja */
  await combatir(p,'combateDe("jefe",2)');await paso(280);
  Object.assign(r,await p.evaluate(()=>{const J=C.jefe;C.pl.hp=C.pl.max=9999;for(let i=0;i<5;i++){C.timer=99;pasoCombate(1/60)}const v={};
   const can=i=>C.en.find(c=>c.k==='cantor'&&c.idx===i&&c.hp>0);const malo=J.seq[1];can(malo).hp=0;C.timer=99;pasoCombate(1/60);v.coroCura=C.en.filter(c=>c.k==='cantor'&&c.hp>0).length===3&&J.sig===0&&(J.mal||0)>0;
   const h=J.hp;for(const i of[...J.seq]){can(i).hp=0;C.timer=99;pasoCombate(1/60)}v.coroEnOrden=J.hp<h;return v}));
  await p.evaluate(()=>{C.pl.hp=C.pl.max=9999;C.jefe.hp=0});await esperar(3500);const est=await ganar(p,20000);await p.evaluate(()=>{cerrarModales();C=null});
  /* las armas de cristal y su sinergia */
  await p.evaluate(()=>{P.nave.salas.armeria=Math.max(2,P.nave.salas.armeria);P.cap.armas=[{id:'lanzaprisma',t:1},{id:'lanzaesq',t:1},{id:'espejorb',t:1}]});await combatir(p,'combateDe("planeta",2)');
  Object.assign(r,await p.evaluate(()=>{C.en=[];C.spawn=999;C.pl.x=CW/2;C.pl.y=CH/2;for(let i=0;i<4;i++){const e=spawnEn('cascaron',CW/2+60+i*20,CH/2+(i%2)*20);e.hp=e.max=2000;e.sp=0;e.ciclo=3.2}
   for(let i=0;i<240;i++){C.timer=99;C.pl.hp=9999;for(const e of C.en)if(e.k==='cascaron')e.ciclo=3.2;pasoCombate(1/60);if(i%20===0)C.eb.push({x:C.pl.x+34,y:C.pl.y-4,vx:-10,vy:0,dmg:2,col:'#f00',life:2})}
   C.bl.push({x:8,y:100,vx:-300,vy:0,col:'#fff',life:1,dmg:1,perf:1,hit:[],cristal:1});C.timer=99;pasoCombate(1/60);
   return{prisma:(C.prismaSplit||0)>0,esquirlas:(C.esqBoom||0)>0,espejoOrb:(C.espejoRefl||0)>0,cr2:S('cr2')&&(C.rebotes||0)>0,cr3:S('cr3')&&(C.congelados||0)>0}}));
  await p.evaluate(()=>{C=null});
  afirmar(r.lug==='espejo'&&r.jefe==='coro'&&r.esc&&r.pruebas>=4,'el sector 2 del Velo no tiene lo suyo: '+JSON.stringify(r));
  afirmar(r.ecoRepite,'el eco no repite tu camino');
  afirmar(r.espejo.usa&&r.espejo.divide&&r.espejo.falsoNoDana,'el Espejo no usa tu arma o no se divide: '+JSON.stringify(r.espejo));
  afirmar(r.coroCura&&r.coroEnOrden,'el Coro no se cura fuera de orden o no cae en orden: '+JSON.stringify(r));
  afirmar(r.prisma&&r.esquirlas&&r.espejoOrb,'las armas de cristal no hacen lo suyo: '+JSON.stringify(r));
  afirmar(r.cr2&&r.cr3,'la sinergia Cristal no hace lo suyo: '+JSON.stringify(r));
  afirmar(est==='resultado','el sector 2 del Velo no termina');return p},
 'campaña del Velo: el Archivo, sus memorias y Venn en armadura':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'velo'});prepararPartida();P.sector=3;P.mapa=generarSector(3);P.nodo=P.mapa.inicio;irMapa()});await sinConsejos(p);
  const paso=n=>p.evaluate(n=>{for(let i=0;i<n;i++){if(C&&C.estado==='jugando'){C.timer=99;C.pl.hp=9999;pasoCombate(1/60)}}return true},n);
  let r=await p.evaluate(()=>({memorias:P.mapa.nodos.filter(n=>n.tipo==='memoria').length,lug:combateDe('elite',3).jefe,
   /* ninguna memoria nombra a los precursores, dice de qué huyeron ni qué hay tras el Arca */
   prohibidas:[...MEMORIAS.flatMap(m=>[m.d('varo'),m.d('nera'),m.fin]),...Object.keys(ESCENAS).filter(k=>k.startsWith('vel_')).flatMap(k=>ESCENAS[k].map(l=>l.t))].filter(t=>/huyeron|huían|huyendo de|se llamaban|su nombre era|al otro lado del Arca|tras el Arca hay|detrás del Arca/i.test(t))}));
  /* una memoria: Varo se ve a sí mismo; mirar sube la resonancia */
  await p.evaluate(()=>{const n=P.mapa.nodos.find(q=>q.tipo==='memoria');n.mem=0;P.nodo=n.id;P.resonancia=30;llegarNodo([])});await esperar(300);
  r.varoSeVe=(await p.textContent('.modal')).includes('tu cara');await p.click('[data-a="op"][data-v="0"]');await esperar(300);r.memoriaSube=await p.evaluate(()=>P.resonancia>30);
  await p.evaluate(()=>cerrarModales());
  /* Venn en armadura: devuelve las balas de frente y, al caer, huye */
  await combatir(p,'combateDe("elite",3)');await paso(280);
  Object.assign(r,await p.evaluate(()=>{const e=C.jefe,v={};C.en=C.en.filter(o=>o===e);C.spawn=999;e.em=0;e.carga=99;C.pl.x=e.x-100;C.pl.y=e.y;C.timer=99;pasoCombate(1/60);C.reflejadas=0;
   C.bl.push({x:e.x-30,y:e.y,vx:400,vy:0,col:'#fff',life:1,dmg:5,perf:1,hit:[]});for(let i=0;i<8;i++){C.timer=99;C.pl.hp=9999;pasoCombate(1/60)}v.vennDevuelve=C.reflejadas>0;return v}));
  await p.evaluate(()=>{C.pl.hp=C.pl.max=9999;C.jefe.hp=0});await esperar(3500);const est=await ganar(p,20000);
  Object.assign(r,await p.evaluate(()=>({vennHuye:!!(P.flags&&P.flags.vennHuye),noMuerto:!(bit().en||{}).vennarmadura})));
  afirmar(r.memorias>=3,'el Archivo no tiene sus tres memorias');
  afirmar(!r.prohibidas.length,'una memoria o escena dice lo que no se puede decir: '+r.prohibidas.join(' | '));
  afirmar(r.varoSeVe&&r.memoriaSube,'la memoria no muestra a Varo o no sube la resonancia: '+JSON.stringify(r));
  afirmar(r.lug==='vennarmadura'&&r.vennDevuelve,'Venn en armadura no devuelve las balas de frente: '+JSON.stringify(r));
  afirmar(est==='resultado'&&r.vennHuye&&r.noMuerto,'Venn no huye al caer (o queda como muerto): '+JSON.stringify(r));return p},
 'campaña del Velo: el Archivero, los dos finales, el fragmento y la Prisma':async b=>{const p=await abrir(b);
  const empieza=cap=>p.evaluate(c=>{cerrarModales();C=null;OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida(c,'mula',{campana:'velo'});prepararPartida();P.sector=3;P.mapa=generarSector(3);P.nodo=P.mapa.jefe;P.cap.vida=9999;irMapa()},cap);
  await empieza('varo');await sinConsejos(p);
  /* con resonancia 70 el Archivero examina; con 40, combate */
  await p.evaluate(()=>{P.resonancia=70;P.flags['vis_vel_jefe3']=1;llegarNodo([])});await esperar(300);const r={con70EsPrueba:(await p.textContent('.modal h3')).includes('examen')};
  await p.evaluate(()=>{cerrarModales();P.resonancia=40;llegarNodo([])});await esperar(300);r.con40EsCombate=!!(await p.$('[data-a="ir"]'));
  /* fallar el examen lleva a un combate corto (solo el núcleo) y al final frío */
  await p.evaluate(()=>{cerrarModales();P.resonancia=70;examenFinal(P.mapa.nodos[P.mapa.jefe])});await esperar(800);await sinConsejos(p);
  await p.evaluate(()=>{C.pl.hp=C.pl.max=9999;cierraPrueba(false)});await esperar(1800);await p.click('[data-a="ok"]');await esperar(800);await sinConsejos(p);
  r.fallarLlevaACombateCorto=await p.evaluate(()=>{if(!C)return false;for(let i=0;i<400&&C.jefe&&C.jefe.entra;i++)pasoCombate(1/60);C.timer=99;pasoCombate(1/60);return!!C.cfg.corto&&C.jefe&&C.jefe.k==='archivero'&&C.jefe.hp<=C.jefe.max*.34});
  await p.evaluate(()=>{C.pl.hp=C.pl.max=9999;C.jefe.hp=0});await esperar(3500);await ganar(p,20000);await p.click('[data-a="ok"]');await esperar(1500);
  r.finalTrasFallar=await p.evaluate(()=>(LEG.finales||{}).velo);
  /* los dos finales revelan qué es la carta; Zhe solo recupera la voz en el cálido */
  Object.assign(r,await p.evaluate(()=>{const v={};P=P||{};nuevaPartida('zhe','mula',{campana:'velo'});P.finalVelo='calido';const cal=ESCENAS.vel_final;P.finalVelo='frio';const fri=ESCENAS.vel_final;
   v.ambosRevelanLlave=[cal,fri].every(L=>L.some(l=>l.t.includes('llave del Arca')));LEG.arcos=LEG.arcos||{};delete(LEG.arcos.zhe||{}).voz;
   P.finalVelo='frio';CAMP_DATOS.velo.alGanar();const sinVoz=!estadoArco('zhe').voz;P.finalVelo='calido';CAMP_DATOS.velo.alGanar();v.zheVozSoloEnCalido=sinVoz&&estadoArco('zhe').voz===1&&cal.some(l=>l.t.includes('Es mi voz'));return v}));
  /* el final cálido: destreza, memoria de seis caras y verdad superadas */
  await empieza('varo');await p.evaluate(()=>{LEG.finales={};LEG.fragmentos=[];P.resonancia=80;examenFinal(P.mapa.nodos[P.mapa.jefe])});await esperar(800);await sinConsejos(p);
  await p.evaluate(()=>{C.pl.hp=C.pl.max=9999;cierraPrueba(true)});await esperar(1800);await p.click('[data-a="ok"]');await esperar(4800);
  const seq=await p.evaluate(()=>MEM_ACTUAL.seq);for(const v of seq){/* al fallar, el panel se cierra a los 0,3 s: no se espera a un botón que ya no está */if(!(await p.$(`[data-a="mem"][data-v="${v}"]`)))break;await p.click(`[data-a="mem"][data-v="${v}"]`,{timeout:1500}).catch(()=>{});await esperar(120)}await esperar(700);
  const k=await p.evaluate(()=>MEM_VERDAD.orden.indexOf(0));await p.click(`[data-a="op"][data-v="${k}"]`);await esperar(1500);
  Object.assign(r,await p.evaluate(()=>({finalGuardado:(LEG.finales||{}).velo,fragmentos:LEG.fragmentos||[],trofeos:trofeos('velo')})));
  /* la Prisma: solo tras ganar la campaña; su escudo devuelve las balas */
  Object.assign(r,await p.evaluate(()=>{cerrarModales();C=null;const d=SHIPS.find(s=>s.id==='prisma');LEG.ganadas={ojorojo:1};LEG.renombre=999;LEG.trofeos={velo:99};const bloq=!puedeComprarNave(d);
   LEG.ganadas.velo=1;const tras=puedeComprarNave(d)&&comprarNave('prisma')&&naveLibre('prisma');nuevaPartida('varo','prisma',{campana:'velo'});prepararPartida();return{prismaBloqueada:bloq,prismaTrasGanar:tras,blindaje:topeRanura('blindaje')}}));
  await combatir(p,'combateDe("pecio",1)');
  r.prismaDevuelve=await p.evaluate(()=>{C.en=[];C.spawn=999;const e=spawnEn('caza',C.pl.x+100,C.pl.y);e.hp=e.max=999;C.pl.shield=1;C.pl.inv=0;herirJugador(5,C.pl.x,C.pl.y);return(C.prismaDevuelve||0)>0});
  await p.evaluate(()=>{C=null});
  afirmar(r.con70EsPrueba&&r.con40EsCombate,'el Archivero no depende de la resonancia: '+JSON.stringify(r));
  afirmar(r.fallarLlevaACombateCorto&&r.finalTrasFallar==='frio','fallar la prueba final no lleva al combate corto y al final frío: '+JSON.stringify(r));
  afirmar(r.ambosRevelanLlave,'algún final no revela qué es la carta');
  afirmar(r.zheVozSoloEnCalido,'Zhe recupera la voz fuera del final cálido');
  afirmar(r.finalGuardado==='calido','el final no se guarda en el legado: '+JSON.stringify(r));
  afirmar(r.fragmentos.includes('reflejo')&&r.trofeos>=7,'no se gana el fragmento del Reflejo (o el trofeo del final cálido): '+JSON.stringify(r));
  afirmar(r.prismaBloqueada&&r.prismaTrasGanar&&r.prismaDevuelve&&r.blindaje===0,'la Prisma no respeta su requisito o su rasgo: '+JSON.stringify(r));return p},
 'campaña del Arca: la cara dorada, la llave, las puertas y los controles':async b=>{const p=await abrirWeb(b);
  /* con dos fragmentos la cara dorada sigue sellada; con los tres, se enciende y lleva al Arca */
  await p.evaluate(()=>{LEG.ganadas={ojorojo:1};LEG.fragmentos=['eco','zumbido'];LEG.prologo=1;OPC.consejos=false;OPC.dialogos=false;guardarLegado();irNueva(0)});await esperar(300);
  await p.click('[data-a="cara"][data-v="4"]');await esperar(200);const selladaCon2=await p.isDisabled('[data-a="sig"]');
  await p.evaluate(()=>{LEG.fragmentos=['eco','zumbido','reflejo'];guardarLegado();irNueva(0)});await esperar(300);
  await p.click('[data-a="cara"][data-v="4"]');await esperar(200);const abiertaCon3=!(await p.isDisabled('[data-a="sig"]'));
  await p.evaluate(()=>{selCap='varo';selNave='mula';zarparCon({})});await esperar(500);await sinConsejos(p);await p.evaluate(()=>cerrarModales());
  const r=await p.evaluate(()=>{const M=P.mapa,v={camp:P.campana,barra:document.getElementById('ui').textContent.includes('Hask'),llave:llave()};
   const pu=M.enl.filter(l=>l[4]&&l[4].puerta);v.puertas=pu.length;
   /* una puerta nunca es la única salida de un destino, y cerrada no se puede usar */
   v.nuncaUnica=pu.every(l=>M.enl.some(q=>q[0]===l[0]&&q!==l&&!(q[4]&&q[4].puerta)));
   v.cerradaNoSeUsa=pu.every(l=>!M.enl.filter(q=>q[0]===l[0]&&rutaOk(q)).includes(l));
   v.controles=M.nodos.filter(n=>n.tipo==='control').length;
   /* abrir una puerta gasta una carga y deja pasar; detrás hay premio */
   const l=pu[0];P.nodo=l[0];P.llave=1;const cr0=P.rec.cr,ar0=P.rec.artefactos;clickPuerta(M.nodos[l[1]]);document.querySelector('[data-a="op"][data-v="0"]').click();
   v.abiertaUsa=vecinos(l[0]).includes(l[1])&&P.llave===0&&mapaSel===l[1];
   const msgs=[];premioPuerta(msgs,M.nodos[l[1]]);v.premio=P.rec.cr>cr0&&P.rec.artefactos>ar0&&msgs.length===1;
   /* sin cargas, el botón de abrir no se puede pulsar */
   const l2=pu[1];if(l2){P.nodo=l2[0];clickPuerta(M.nodos[l2[1]]);v.sinCargaBloqueado=document.querySelector('[data-a="op"][data-v="0"]').disabled;cerrarModales()}else v.sinCargaBloqueado=true;
   /* el lugarteniente da una carga; nunca más de tres */
   P.llave=2;CAMP_DATOS.arca.sectores[0].trasGanar({tipo:'elite'},{});v.cargaLug=P.llave===3;CAMP_DATOS.arca.sectores[0].trasGanar({tipo:'elite'},{});v.tope=P.llave===3;
   return v});
  /* el control: abrir paso con la llave gasta una carga y baja la persecución */
  await p.evaluate(()=>{const n=P.mapa.nodos.find(n=>n.tipo==='control');P.nodo=n.id;P.llave=1;P.amenaza=30;llegarNodo([])});await esperar(300);
  r.controlOps=await p.$$eval('.modal [data-a="op"]',bs=>bs.length);await p.click('.modal [data-a="op"][data-v="2"]');await esperar(200);
  Object.assign(r,await p.evaluate(()=>({controlLlave:P.llave===0&&P.amenaza<30})));
  await p.evaluate(()=>{cerrarModales();guardar()});const antes=await p.evaluate(()=>JSON.stringify(P.mapa.enl.filter(l=>l[4]&&l[4].puerta).map(l=>[l[0],l[1],l[4]])));
  await p.reload();await p.waitForSelector('[data-a="cont"]');await p.click('[data-a="cont"]');await esperar(400);
  r.trasRecargar=antes===await p.evaluate(()=>JSON.stringify(P.mapa.enl.filter(l=>l[4]&&l[4].puerta).map(l=>[l[0],l[1],l[4]])));
  afirmar(selladaCon2&&abiertaCon3,'la cara dorada no pide los tres fragmentos: '+JSON.stringify({selladaCon2,abiertaCon3}));
  afirmar(r.camp==='arca'&&r.barra&&r.llave===1,'la cara dorada no lleva al Arca con la Armada de Hask y una carga: '+JSON.stringify(r));
  afirmar(r.puertas>=1&&r.nuncaUnica&&r.cerradaNoSeUsa,'las puertas precursoras están mal puestas: '+JSON.stringify(r));
  afirmar(r.abiertaUsa&&r.premio&&r.sinCargaBloqueado,'abrir una puerta no funciona como debe: '+JSON.stringify(r));
  afirmar(r.cargaLug&&r.tope,'las cargas de la llave no suben con el lugarteniente o pasan de tres: '+JSON.stringify(r));
  afirmar(r.controles>=2&&r.controlOps===3&&r.controlLlave,'los controles de la Armada no funcionan: '+JSON.stringify(r));
  afirmar(r.trasRecargar,'las puertas se pierden al recargar');return p},
 'campaña del Arca: el pulso de la llave':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'arca'});prepararPartida();irMapa()});await sinConsejos(p);
  await combatir(p,'combateDe("planeta",1)');
  const r=await p.evaluate(()=>{const v={boton:!!document.getElementById('hpul')};C.en=[];C.spawn=999;const pl=C.pl;
   const paso=n=>{for(let i=0;i<n;i++){C.timer=99;C.spawn=999;pl.hp=9999;pasoCombate(1/60)}};
   /* el daño carga la barra */
   const a=spawnEn('vigia',pl.x+60,pl.y);a.hp=a.max=999;golpe(a,80);v.cargaMitad=C.pulso.c>.4&&C.pulso.c<.6;golpe(a,200);v.llena=C.pulso.c>=1;
   /* el pulso: aturde a los cercanos (más a los bichos), frena a todos y devuelve balas */
   const cerca=spawnEn('garra',pl.x+40,pl.y),bicho=spawnEn('bug',pl.x-40,pl.y),lejos=spawnEn('vigia',pl.x+500>CW?20:pl.x+500,pl.y);for(const e of[cerca,bicho,lejos])e.hp=e.max=999;
   lanzarPulso();v.aturde=cerca.aturdido===2.5&&bicho.aturdido===5&&!(lejos.aturdido>0);v.frena=lejos.frenado>0;v.vacia=C.pulso.c===0;
   paso(20);v.aturdidoQuieto=cerca.aturdido>0&&cerca.vx===0&&cerca.vy===0;
   const d0=C.devueltas||0;C.eb.push({x:pl.x+20,y:pl.y,vx:-60,vy:0,dmg:4,col:'#f00',life:2});paso(2);v.devuelve=(C.devueltas||0)>d0;
   /* sin la barra llena no hay pulso */
   const p0=C.pulsosLlave;lanzarPulso();v.sinCargaNada=C.pulsosLlave===p0;return v});
  /* la tecla Q también lo lanza */
  await p.evaluate(()=>{C.pulso.c=1});await p.keyboard.press('q');r.tecla=await p.evaluate(()=>C.pulsosLlave===2);
  /* fuera del Arca no hay pulso ni botón */
  await p.evaluate(()=>{cerrarModales();C=null;nuevaPartida('varo','mula',{campana:'velo'});prepararPartida();irMapa()});await combatir(p,'combateDe("planeta",1)');
  r.fueraNoHay=await p.evaluate(()=>!document.getElementById('hpul')&&!hayPulso());
  afirmar(r.boton&&r.cargaMitad&&r.llena,'la barra del pulso no se carga con el daño: '+JSON.stringify(r));
  afirmar(r.aturde&&r.frena&&r.vacia&&r.aturdidoQuieto,'el pulso no aturde o no frena como debe: '+JSON.stringify(r));
  afirmar(r.devuelve,'el escudo del Reflejo no devuelve las balas');
  afirmar(r.sinCargaNada&&r.tecla,'el pulso se lanza sin carga o la tecla Q no funciona: '+JSON.stringify(r));
  afirmar(r.fueraNoHay,'el pulso aparece fuera del Arca');return p},
 'campaña del Arca: cada enemigo hace lo suyo':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'arca'});prepararPartida();irMapa()});await sinConsejos(p);
  let r=await p.evaluate(()=>({pl:combateDe('planeta',1).en,pe:combateDe('pecio',1).en,emb:CAMP_DATOS.arca.perseguidor.emboscada().en}));
  afirmar(r.pl.vigia&&r.pl.garra&&r.pl.selloP&&r.pe.orbe&&r.pe.heraldom&&r.emb.fragluz,'los combates del Arca no llevan sus enemigos: '+JSON.stringify(r));
  await combatir(p,'combateDe("planeta",1)');
  r=await p.evaluate(()=>{const v={gritos:[]};const g0=grito;grito=(k,t)=>{if(!v.gritos.includes(k))v.gritos.push(k);return g0(k,t)};
   const reset=()=>{C.en=[];C.eb=[];C.bl=[];C.ondasK=[];C.agarre=null;C.lanzado=null;C.spawn=999;C.timer=99;C.inter=0;C.pl.hp=C.pl.max=9999;C.pl.x=CW/2;C.pl.y=CH/2;C.pl.inv=0};
   const paso=(n,f)=>{for(let i=0;i<n;i++){C.timer=99;C.spawn=999;C.pl.hp=9999;pasoCombate(1/60);if(f)f()}};
   /* vigía: apunta y después dispara una ráfaga */
   reset();const vg=spawnEn('vigia',CW/2+150,CH/2);vg.hp=vg.max=999;vg.cd=0;paso(5);v.vigiaApunta=vg.st===1;return new Promise(ok=>{paso(70);setTimeout(()=>{v.vigiaDispara=C.eb.length>=2;
   /* garra: agarra y lanza */
   reset();const ga=spawnEn('garra',CW/2+10,CH/2);ga.hp=ga.max=999;ga.cd=0;let aga=0,lanz=0;/* los golpes del capitán la empujan y detienen un instante la acción: se la devuelve a su sitio y se le da tiempo de sobra */paso(200,()=>{if(C.agarre)aga=1;else if(!aga){ga.x=C.pl.x+10;ga.y=C.pl.y;ga.cd=0}if(C.lanzado)lanz=1});v.garraAgarra=!!aga;v.garraLanza=lanz;
   /* sello: protege a los cercanos (un cuarto del daño) y deja de hacerlo al romperse */
   reset();const se=spawnEn('selloP',CW/2+100,CH/2),pr=spawnEn('granaderoP',CW/2+140,CH/2);pr.hp=pr.max=999;paso(2);v.selloProtege=pr.mulDano===.25;se.hp=0;paso(2);v.selloRoto=pr.mulDano===undefined;
   /* granadero y orbe: ondas de anillos */
   reset();const gr=spawnEn('granaderoP',CW/2+120,CH/2);gr.hp=gr.max=999;gr.cd=0;paso(3);v.granaderoOnda=(C.ondasK||[]).length>0;
   reset();const ob=spawnEn('orbe',CW/2+60,CH/2);ob.hp=ob.max=999;ob.on=0;paso(3);v.orbeOnda=(C.ondasK||[]).length>0;
   v.gritos=v.gritos.sort();ok(v)},400)})});
  /* en el espacio: el dron dispara y la fragata carga su rayo */
  await combatir(p,'combateDe("pecio",1)');
  Object.assign(r,await p.evaluate(()=>{const v={};C.en=[];C.eb=[];C.spawn=999;const pl=C.pl;pl.hp=pl.max=9999;
   const paso=n=>{for(let i=0;i<n;i++){C.timer=99;C.spawn=999;pasoCombate(1/60)}};
   const h=spawnEn('heraldom',pl.x+150,pl.y-80);h.hp=h.max=999;h.cd=0;paso(3);v.heraldoDispara=C.eb.length>0;
   C.en=[];C.eb=[];const f=spawnEn('fragluz',pl.x,60);f.hp=f.max=999;f.lzF={t:0,f:0};pl.x=f.x;pl.y=f.y+160;let h0=pl.hp=pl.max=500;pl.inv=0;
   for(let i=0;i<120;i++){C.timer=99;C.spawn=999;pl.x=f.x;pl.y=f.y+160;pl.inv=0;pasoCombate(1/60)}v.fragataRayo=pl.hp<h0;return v}));
  afirmar(r.vigiaApunta&&r.vigiaDispara,'el vigía no apunta o no dispara: '+JSON.stringify(r));
  afirmar(r.garraAgarra&&r.garraLanza,'la garra no agarra o no lanza: '+JSON.stringify(r));
  afirmar(r.selloProtege&&r.selloRoto,'el sello no protege (o no deja de proteger al romperse): '+JSON.stringify(r));
  afirmar(r.granaderoOnda&&r.orbeOnda,'el granadero o el orbe no sueltan ondas: '+JSON.stringify(r));
  afirmar(r.heraldoDispara&&r.fragataRayo,'el dron o la fragata de luz no atacan: '+JSON.stringify(r));
  afirmar(['vigia','garra','sello','granaderoP','orbe'].every(k=>r.gritos.includes(k)),'faltan avisos gritados: '+JSON.stringify(r.gritos));return p},
 'campaña del Arca: el sector 1 se juega entero':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;LEG.fragmentos=['eco','zumbido','reflejo'];LEG.colonosMax=12;LEG.entregados=0;nuevaPartida('varo','mula',{campana:'arca'});prepararPartida();irMapa()});await sinConsejos(p);
  const paso=n=>p.evaluate(n=>{for(let i=0;i<n;i++){if(C&&C.estado==='jugando'){C.timer=99;C.pl.hp=9999;pasoCombate(1/60)}}return true},n);
  let r=await p.evaluate(()=>{const v={lug:combateDe('elite',1).jefe,jefe:combateDe('jefe',1).jefe,escenas:['arc_inicio','arc_lug1','arc_jefe1','arc_vence1','arc_final'].every(k=>ESCENAS[k]&&ESCENAS[k].length),
   lineaColonos:ESCENAS.arc_inicio.some(l=>l.t.includes('colonos'))};
   /* la dificultad del Arca no suma el 15 % por fragmento */
   C={cfg:{sector:1},ola:1};v.escala=+(escala().v/ajusteCamp()/vidaDeMas()).toFixed(6);C=null;v.esperada=CAMP_DATOS.arca.escala[0]*marcaVida();
   /* los colonos que salvaste te esperan en la Antesala */
   const msgs=[],c0=P.rec.combustible;colonosArca(msgs);v.colonos=msgs.length===1&&P.rec.combustible>c0;colonosArca(msgs);v.colonosUnaVez=msgs.length===1;return v});
  /* el Heraldo: inmune mientras queden portales; expuesto al romperlos */
  await combatir(p,'combateDe("elite",1)');await paso(30);
  Object.assign(r,await p.evaluate(()=>{const e=C.jefe,v={};e.entra=0;for(let i=0;i<2;i++){C.timer=99;C.pl.hp=9999;pasoCombate(1/60)}v.portales=e.portales.length===3;const h=e.hp;golpe(e,50);v.inmune=e.hp===h;
   e.portales.forEach(o=>o.hp=0);for(let i=0;i<3;i++){C.timer=99;C.pl.hp=9999;pasoCombate(1/60)}v.expuesto=e.expuesto>0&&e.veces===1;const h2=e.hp;golpe(e,50);v.herible=e.hp<h2;
   e.expuesto=.01;for(let i=0;i<3;i++){C.timer=99;C.pl.hp=9999;pasoCombate(1/60)}v.vuelvenPortales=e.portales.filter(o=>o.hp>0).length>=2;return v}));
  afirmar(await ganar(p)==='resultado','el combate del Heraldo no termina');await p.evaluate(()=>{cerrarModales();C=null});
  /* la nave insignia: herida, el escudo precursor solo se rompe por detrás */
  await combatir(p,'combateDe("jefe",1)');await paso(30);
  Object.assign(r,await p.evaluate(()=>{const e=C.jefe,pl=C.pl,v={};e.entra=0;C.en=C.en.filter(o=>o===e);C.spawn=999;e.ca=99;e.hp=e.max*.4;C.timer=99;pasoCombate(1/60);
   pl.x=e.x;pl.y=e.y+140;C.timer=99;pasoCombate(1/60);v.escudo=!!e.escudo;let h=e.hp;golpe(e,40);v.deFrenteNo=e.hp===h;
   pl.x=e.x;pl.y=e.y-80;C.timer=99;pasoCombate(1/60);h=e.hp;golpe(e,40);v.porDetrasSi=e.hp<h;return v}));
  afirmar(await ganar(p)==='resultado','el combate de la nave insignia no termina');
  afirmar(r.lug==='heraldo'&&r.jefe==='insigniaH'&&r.escenas&&r.lineaColonos,'faltan el Heraldo, la nave de Hask o las escenas: '+JSON.stringify(r));
  afirmar(Math.abs(r.escala-r.esperada)<1e-9,'el Arca suma el 15 % por fragmento: '+JSON.stringify(r));
  afirmar(r.colonos&&r.colonosUnaVez,'los colonos salvados no ayudan en la Antesala (o lo hacen dos veces): '+JSON.stringify(r));
  afirmar(r.portales&&r.inmune&&r.expuesto&&r.herible&&r.vuelvenPortales,'el Heraldo no depende de sus portales: '+JSON.stringify(r));
  afirmar(r.escudo&&r.deFrenteNo&&r.porDetrasSi,'el escudo de la nave insignia no se rompe solo por detrás: '+JSON.stringify(r));return p},
 'campaña del Arca: los Anillos giran y los Cantores ayudan':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'arca'});prepararPartida();P.sector=2;P.mapa=generarSector(2);P.nodo=P.mapa.inicio;ICONOS_MAPA=null;irMapa()});await sinConsejos(p);
  const r=await p.evaluate(()=>{const M=P.mapa,v={persigue:pers().corto,puertas:M.enl.filter(l=>l[4]&&l[4].puerta).length,atascos:0,gira:0,cambian:0,limpias:true};
   /* 20 mapas: el primer salto marca rutas que brillan; el segundo las gira a otro destino de la misma columna */
   for(let k=0;k<20;k++){P.mapa=generarSector(2);P.nodo=P.mapa.inicio;const N=P.mapa,m=[];giroAnillos(m);const marcadas=N.enl.filter(l=>l[4]&&l[4].gira).map(l=>[l,l[1],N.nodos[l[1]].col]);v.gira+=marcadas.length;
    giroAnillos(m);for(const[l,d,c]of marcadas){if(l[1]!==d&&N.nodos[l[1]].col===c)v.cambian++;if(l[4].gira)v.limpias=false}
    /* nadie se queda sin salida ni sin camino al jefe */
    const vis=new Set([P.nodo]),q=[P.nodo];let llega=false;while(q.length){const n=q.shift();if(n===N.jefe){llega=true;continue}const vs=vecinos(n);if(!vs.length){v.atascos++;break}for(const w of vs)if(!vis.has(w)){vis.add(w);q.push(w)}}if(!llega)v.atascos++}
   /* los Cantores ayudan una vez si fuiste su aliado en el Leviatán */
   P.mapa=M;P.nodo=M.inicio;LEG.ordenMax=50;P.nave.casco=10;let m=[];cantoresArca(m);v.cantores=m.length===1&&P.nave.casco>10;m=[];cantoresArca(m);v.unaVez=m.length===0;
   P.cantArca=0;LEG.ordenMax=-20;P.nave.casco=10;m=[];cantoresArca(m);v.sinAlianza=m.length===0&&P.nave.casco===10;
   v.escenas=['arc_lug2','arc_jefe2','arc_vence2','arc_final'].every(k=>ESCENAS[k]&&ESCENAS[k].length);v.lug=combateDe('elite',2).jefe;v.jefe=combateDe('jefe',2).jefe;return v});
  afirmar(r.persigue==='Ojo Rojo'&&r.puertas>=1,'el sector 2 no tiene a Ojo Rojo de perseguidor o no tiene puertas: '+JSON.stringify(r));
  afirmar(r.gira>=20&&r.cambian===r.gira&&r.limpias,'los anillos no giran como deben: '+JSON.stringify(r));
  afirmar(r.atascos===0,'el giro deja destinos sin salida: '+JSON.stringify(r));
  afirmar(r.cantores&&r.unaVez&&r.sinAlianza,'los Cantores no ayudan como deben: '+JSON.stringify(r));
  afirmar(r.escenas&&r.lug==='ojorec2'&&r.jefe==='cazadorJ','faltan escenas, Ojo Rojo o el Cazador: '+JSON.stringify(r));return p},
 'campaña del Arca: Ojo Rojo, el Cazador y las armas precursoras':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'arca'});prepararPartida();P.sector=2;P.mapa=generarSector(2);P.nodo=P.mapa.inicio;
   P.cap.armas=[{id:'lanzaluz',t:1},{id:'anilloglif',t:1},{id:'cetro',t:1}];irMapa()});await sinConsejos(p);
  await combatir(p,'combateDe("planeta",2)');
  let r=await p.evaluate(()=>{const v={};const pl=C.pl;const reset=()=>{C.en=[];C.eb=[];C.bl=[];C.redesK=[];C.rastrosK=[];C.redT=0;C.spawn=999;C.timer=99;C.inter=0;pl.hp=pl.max=9999;pl.x=CW/2;pl.y=CH/2;pl.inv=0};
   const paso=n=>{for(let i=0;i<n;i++){C.timer=99;C.spawn=999;pl.hp=9999;pasoCombate(1/60)}};
   const arma=id=>{pl.armas=[{a:{id,t:1},cd:0}]};
   v.sinergias=['pr2','pr3'].every(id=>SINERGIAS.some(q=>q.id===id&&q.et==='precursor'))&&C.sin.some(q=>q.id==='pr2');
   /* el cazador lanza la red; si te da, te frena */
   reset();const cz=spawnEn('cazadorC',CW/2+150,CH/2);cz.hp=cz.max=999;cz.cd=0;paso(2);v.redLanzada=(C.redesK||[]).length>0;
   C.redesK=[{x:pl.x,y:pl.y,vx:0,vy:0,t:1,r:9}];pl.inv=0;paso(2);v.red=C.redT>0&&pl.red===1;
   /* la lanza de luz atraviesa a los que están en línea */
   reset();arma('lanzaluz');for(let i=0;i<3;i++){const e=spawnEn('vigia',pl.x+60+i*40,pl.y-4);e.hp=e.max=999;e.sp=0}C.atravesados=0;paso(90);v.atraviesa=C.atravesados>=2;
   /* el anillo de glifos golpea y el cetro se traga las balas */
   reset();arma('anilloglif');const a=spawnEn('vigia',pl.x+30,pl.y-4);a.hp=a.max=999;a.sp=0;C.golpesG=0;paso(120);v.anillo=C.golpesG>0;
   reset();arma('cetro');const b=spawnEn('vigia',pl.x+120,pl.y);b.hp=b.max=999;b.sp=0;C.tragadas=0;paso(2);const q=(C.portalesC||[])[0];if(q){C.eb.push({x:q.x+10,y:q.y,vx:-30,vy:0,dmg:3,col:'#f00',life:2});paso(2)}v.cetro=!!q&&C.tragadas>0;
   /* sinergias: el pulso se carga más rápido y dura el doble */
   C.sin=[{id:'pr2'},{id:'pr3'}];C.pulso={c:0};const s=spawnEn('vigia',pl.x+300,pl.y);s.hp=s.max=999;golpe(s,80);v.cargaRapida=C.pulso.c>.7;C.pulso.c=1;lanzarPulso();v.dobleReflejo=C.reflejo===6;return v});
  /* Ojo Rojo deja rastros que queman */
  await p.evaluate(()=>{cerrarModales();C=null});await combatir(p,'combateDe("elite",2)');
  Object.assign(r,await p.evaluate(()=>{const e=C.jefe,pl=C.pl,v={};e.entra=0;C.en=C.en.filter(o=>o===e);C.spawn=999;e.hp=e.max=9999;
   for(let i=0;i<60;i++){C.timer=99;pl.hp=9999;pasoCombate(1/60)}v.rastros=(C.rastrosK||[]).length>0;const rr=C.rastrosK[0];C.qRastro=0;pl.x=rr.x;pl.y=rr.y;pl.inv=0;C.quemado=0;
   e.las={t:99,f:0};e.carga=99;e.cd=99;e.ra=99;C.tiron=null;pl.x=CW/2;pl.y=CH/2;const r2={x:pl.x,y:pl.y,t:3};C.rastrosK.push(r2);for(let i=0;i<5;i++){e.x=pl.x+200;e.y=pl.y;pl.x=r2.x;pl.y=r2.y;pl.inv=0;C.timer=99;pasoCombate(1/60)}v.quema=C.quemado>0;return v}));
  /* el Cazador: invisible, marca y cae en picado */
  await p.evaluate(()=>{cerrarModales();C=null});await combatir(p,'combateDe("jefe",2)');
  Object.assign(r,await p.evaluate(()=>{const e=C.jefe,pl=C.pl,v={};e.entra=0;C.en=C.en.filter(o=>o===e);C.spawn=999;e.na=99;
   const paso=n=>{for(let i=0;i<n;i++){C.timer=99;pl.hp=pl.max=9999;pasoCombate(1/60)}};paso(2);
   e.st='vis';e.tt=0;paso(2);v.oculto=e.st==='oculto'&&e.alfa<.2;let h=e.hp;golpe(e,50);v.ocultoInmune=e.hp===h;
   e.tt=0;paso(2);v.marca=e.st==='marca'&&Math.hypot(e.mx-pl.x,e.my-pl.y)<5;e.tt=0;paso(2);v.picado=e.st==='picado';
   let h0=pl.hp=pl.max=500;pl.inv=0;for(let i=0;i<40;i++){C.timer=99;pl.x=e.mx;pl.y=e.my;pasoCombate(1/60)}v.picadoDana=pl.hp<h0&&e.picados===1;
   e.hp=e.max*.4;paso(2);v.habla=!!e.habla;return v}));
  afirmar(r.sinergias,'las tres armas precursoras no activan sus sinergias: '+JSON.stringify(r));
  afirmar(r.redLanzada&&r.red,'la red del cazador no frena: '+JSON.stringify(r));
  afirmar(r.atraviesa&&r.anillo&&r.cetro,'las armas precursoras no hacen lo suyo: '+JSON.stringify(r));
  afirmar(r.cargaRapida&&r.dobleReflejo,'las sinergias precursoras no cambian el pulso: '+JSON.stringify(r));
  afirmar(r.rastros&&r.quema,'los rastros de Ojo Rojo no queman: '+JSON.stringify(r));
  afirmar(r.oculto&&r.ocultoInmune&&r.marca&&r.picado&&r.picadoDana&&r.habla,'el Cazador del Comprador no hace lo suyo: '+JSON.stringify(r));return p},
 'campaña del Arca: el Corazón, sus tres cerraduras y todos a la vez':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;LEG.finales={};nuevaPartida('varo','mula',{campana:'arca'});prepararPartida();P.sector=3;P.mapa=generarSector(3);P.nodo=P.mapa.inicio;ICONOS_MAPA=null;irMapa()});await sinConsejos(p);
  let r=await p.evaluate(()=>{const v={persigue:pers().corto,mapas:0,columnas:0,saltaCerr:0,elite:0,atascos:0,cerradoAntes:0,abiertoDespues:0,puertas:0};
   for(let k=0;k<30;k++){const M=generarSector(3);P.mapa=M;P.nodo=M.inicio;P.cerr={};v.mapas++;
    /* las tres columnas: todos sus destinos son la cerradura de un mismo fragmento, cada columna uno distinto */
    const fr=M.cerrCols.map(c=>{const L=M.nodos.filter(n=>n.col===c);return L.every(n=>n.tipo===L[0].tipo&&FRAG_CERR[n.tipo])?FRAG_CERR[L[0].tipo]:null});if(fr.every(Boolean)&&new Set(fr).size===3)v.columnas++;
    /* ninguna ruta se salta una columna de cerraduras */
    if(M.enl.some(l=>M.nodos[l[1]].col-M.nodos[l[0]].col>1&&M.cerrCols.some(c=>c>M.nodos[l[0]].col&&c<M.nodos[l[1]].col)))v.saltaCerr++;
    if(M.nodos.filter(n=>n.tipo==='elite').length===1&&M.nodos.find(n=>n.tipo==='elite').col===6)v.elite++;
    v.puertas+=M.enl.filter(l=>l[4]&&l[4].puerta).length?1:0;
    /* la ruta al jefe sale cerrada; con las tres abiertas, se abre */
    const pen=M.nodos.filter(n=>n.col===6);if(pen.every(n=>!vecinos(n.id).includes(M.jefe)))v.cerradoAntes++;P.cerr={zumbido:1,reflejo:1,eco:1};if(pen.every(n=>vecinos(n.id).includes(M.jefe)))v.abiertoDespues++;
    /* con las cerraduras abiertas, nadie se queda sin salida */
    const vis=new Set([M.inicio]),q=[M.inicio];let llega=false;while(q.length){const n=q.shift();if(n===M.jefe){llega=true;continue}const vs=vecinos(n);if(!vs.length){v.atascos++;break}for(const w of vs)if(!vis.has(w)){vis.add(w);q.push(w)}}if(!llega)v.atascos++}
   /* los combates de las cerraduras: cada uno con el eco de su campaña */
   const z=cfgCerr('zumbido'),e=cfgCerr('eco'),rf=cfgCerr('reflejo');v.cfg={z:z.modo==='C'&&z.fondo==='corazon'&&!!z.en.bug,e:e.modo==='B'&&!!e.en.pez,r:!!rf.regla&&!!REGLAS[rf.regla]};
   LEG.finales={velo:'calido'};const rm=cfgCerr('reflejo');v.medio=!rm.regla&&rm.oleadas===1;LEG.finales={};
   /* todos a la vez: dos facciones por emboscada y la persecución sube más deprisa */
   const em=combateDe('emboscada',3);v.dosFac=Object.keys(FAC_EN).filter(f=>Object.keys(FAC_EN[f]).some(k=>em.en[k])).length===2;
   P.amenaza=0;const ms=[];secDe(3).trasSalto(ms,P.mapa.nodos[P.mapa.inicio]);v.amenazaExtra=P.amenaza>0;
   v.escala=CAMP_DATOS.arca.escala[2];return v});
  afirmar(r.persigue==='Todos','en el Corazón no persiguen todos a la vez: '+JSON.stringify(r));
  afirmar(r.columnas===r.mapas&&r.saltaCerr===0,'las columnas de cerraduras están mal o un atajo se las salta: '+JSON.stringify(r));
  afirmar(r.elite===r.mapas,'Hask no espera en la penúltima columna: '+JSON.stringify(r));
  afirmar(r.cerradoAntes===r.mapas&&r.abiertoDespues===r.mapas&&r.atascos===0,'la ruta al jefe no se abre con las tres cerraduras (o hay atascos): '+JSON.stringify(r));
  afirmar(r.puertas>=r.mapas*.8,'casi no hay puertas precursoras en el Corazón: '+JSON.stringify(r));
  afirmar(r.cfg.z&&r.cfg.e&&r.cfg.r&&r.medio,'los combates de las cerraduras no son los suyos: '+JSON.stringify(r));
  afirmar(r.dosFac&&r.amenazaExtra,'las emboscadas no mezclan dos facciones o la persecución no sube más: '+JSON.stringify(r));
  /* abrir una cerradura desde la carta: combate, gema encendida y una carga de la llave */
  await p.evaluate(()=>{const M=generarSector(3);P.mapa=M;P.cerr={};P.llave=1;P.cap.vida=9999;const n=M.nodos.find(q=>q.tipo==='cerrZ');P.nodo=n.id;P.pendiente={nodo:n.id};ICONOS_MAPA=null;irMapa();llegarNodo([])});await esperar(300);
  await p.click('[data-a="op"][data-v="0"]');await esperar(500);await sinConsejos(p);
  afirmar(await ganar(p)==='resultado','el combate de la cerradura del Zumbido no termina');
  await p.evaluate(()=>{const b=document.querySelector('[data-a="seguir"],[data-a="ok"],[data-a="cont"]');if(b)b.click()});await esperar(400);
  const ab=await p.evaluate(()=>({z:!!(P.cerr&&P.cerr.zumbido),llave:P.llave}));
  afirmar(ab.z&&ab.llave===2,'al ganar, la cerradura no se abre o no da una carga: '+JSON.stringify(ab));
  /* el Eco canta: ondas que empujan */
  await p.evaluate(()=>{cerrarModales();C=null});await combatir(p,'cfgCerr("eco")');
  const eco=await p.evaluate(()=>{for(let i=0;i<200;i++){C.timer=99;C.pl.hp=9999;pasoCombate(1/60)}return(C.ondasK||[]).length>0});afirmar(eco,'la cerradura del Eco no canta');
  /* dos facciones que se pelean: no te hacen caso hasta que te acercas */
  await p.evaluate(()=>{cerrarModales();C=null});await combatir(p,"combateDe('emboscada',3,{en:{caza:1},rina:['armada','comprador']})");
  const ri=await p.evaluate(()=>{const pl=C.pl;C.spawn=999;pl.x=CW/2;pl.y=CH-30;const h=pl.hp=pl.max=9999;for(let i=0;i<120;i++){C.timer=99;pl.x=CW/2;pl.y=CH-30;pasoCombate(1/60)}
   const v={fac:C.rinaN===6,golpes:(C.rinaGolpes||0)>0,riñen:C.rina>0};const e=C.en.find(q=>q.fac&&q.hp>0);pl.x=e.x;pl.y=e.y+40;C.timer=99;pasoCombate(1/60);v.acaba=!(C.rina>0);return v});
  afirmar(ri.fac&&ri.golpes&&ri.riñen&&ri.acaba,'las facciones no se pelean entre ellas como deben: '+JSON.stringify(ri));return p},
 'campaña del Arca: Hask con armadura y el Guardián en dos combates':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'arca'});prepararPartida();P.sector=3;P.mapa=generarSector(3);P.nodo=P.mapa.inicio;ICONOS_MAPA=null;irMapa()});await sinConsejos(p);
  let r=await p.evaluate(()=>({lug:combateDe('elite',3).jefe,jefe:combateDe('jefe',3).jefe,jefe2:combateDe('jefe2',3).jefe,icono:!!iconosMapa().jefe,
   escenas:['arc_lug3','arc_jefe3','arc_jefe3b','arc_final'].every(k=>ESCENAS[k]&&ESCENAS[k].length),sprites:['haskarm','guardianF','guardianP','copiaG'].every(k=>spr[k]&&spr[k][0].width>0)}));
  /* Hask: el escudo absorbe y devuelve el daño en una onda; carga en línea; llama a sus soldados */
  await combatir(p,'combateDe("elite",3)');
  Object.assign(r,await p.evaluate(()=>{const e=C.jefe,pl=C.pl,v={};e.entra=0;C.en=C.en.filter(o=>o===e);C.spawn=999;e.hp=e.max=9999;
   const paso=n=>{for(let i=0;i<n;i++){C.timer=99;C.spawn=999;pl.hp=pl.max=9999;pasoCombate(1/60)}};pl.x=e.x+150;pl.y=e.y;
   e.ec=0;e.cc=99;e.or=99;paso(2);v.escudo=e.esc>0;const h=e.hp;golpe(e,80);v.absorbe=e.hp===h&&e.acum>=80;
   C.ondasK=[];e.esc=.01;paso(2);v.devuelve=(C.ondasK||[]).length>0&&C.devHask===1;
   e.ec=99;e.cc=0;e.carga=null;paso(2);v.avisaCarga=!!e.carga&&e.carga.f===0;paso(60);v.carga=(C.cargasHask||0)>=1;
   e.or=0;e.cc=99;e.carga=null;paso(2);v.ordenes=C.ordenesHask===1&&C.en.filter(o=>o!==e).length>=2;return v}));
  afirmar(await ganar(p)==='resultado','el combate de Hask no termina');await p.evaluate(()=>{cerrarModales();C=null});
  /* el Guardián, fuera: los anillos golpean salvo en el hueco; su pulso frena y roba carga */
  await combatir(p,'combateDe("jefe",3)');
  Object.assign(r,await p.evaluate(()=>{const e=C.jefe,pl=C.pl,v={};e.entra=0;C.en=C.en.filter(o=>o===e);C.spawn=999;e.hp=e.max=9999;e.ba=99;e.pu=99;e.cd=99;e.hm=99;
   const paso=n=>{for(let i=0;i<n;i++){C.timer=99;C.spawn=999;pl.hp=pl.max=9999;e.cd=99;pasoCombate(1/60)}};paso(2);
   const prueba=(enHueco)=>{C.barridos=[];C.barridoGolpes=0;const a=Math.PI/2;pl.x=e.x+Math.cos(a)*150;pl.y=e.y+Math.sin(a)*150;pl.inv=0;pl.dash=null;
    C.barridos.push({x:e.x,y:e.y,r:140,v:80,huecos:[enHueco?a:a+Math.PI],gira:0,ancho:.9,dmg:5,hit:0});for(let i=0;i<20;i++){C.timer=99;pl.hp=pl.max=9999;pl.x=e.x;pl.y=C.barridos.length?C.barridos[0].y+150:pl.y;pl.inv=0;pasoCombate(1/60)}return C.barridoGolpes||0};
   v.fuera=prueba(false)===1;v.hueco=prueba(true)===0;
   C.barridos=[];C.pulso={c:1};pl.lento=0;pl.inv=0;pl.dash=null;e.pu=0;const lejos=n=>{for(let i=0;i<n;i++){C.timer=99;C.spawn=999;pl.hp=pl.max=9999;e.cd=99;pl.x=e.x;pl.y=e.y+200;pl.inv=0;pasoCombate(1/60)}};lejos(2);v.avisa=e.cargaP>0;lejos(160);v.frena=(C.frenadoG||0)>=1&&C.pulso.c<.9&&pl.lento>0;
   e.ba=0;paso(2);v.lanza=(C.barridos||[]).length>0;return v}));
  afirmar(await ganar(p)==='resultado','el combate del Guardián, fuera, no termina');
  /* el Guardián, ante la puerta: casi inmune; el pulso le abre la máscara; fases con su eco */
  await p.evaluate(()=>{cerrarModales();C=null});await combatir(p,'combateDe("jefe2",3)');
  Object.assign(r,await p.evaluate(()=>{const e=C.jefe,pl=C.pl,v={};e.entra=0;C.en=C.en.filter(o=>o===e);C.spawn=999;
   const paso=n=>{for(let i=0;i<n;i++){C.timer=99;C.spawn=999;pl.hp=pl.max=9999;pasoCombate(1/60)}};paso(2);
   v.fase0=e.frag==='zumbido';let h=e.hp;golpe(e,100);v.casiInmune=h-e.hp>0&&h-e.hp<=25;
   C.pulso={c:0};paso(120);v.cargaSola=C.pulso.c>0;
   C.pulso={c:1};lanzarPulso();paso(2);v.abre=e.abierto>0;h=e.hp;golpe(e,100);v.abierta=h-e.hp>=150;
   v.bichos=C.en.some(o=>o.k==='bug'||o.k==='zangano');
   e.hp=e.max*.5;e.abierto=0;C.en=C.en.filter(o=>o===e);paso(80);v.fase1=e.frag==='reflejo'&&C.en.some(o=>o.k==='copiaG');
   e.hp=e.max*.2;C.ondasK=[];paso(200);v.fase2=e.frag==='eco'&&(C.ondasK||[]).length>0;v.fases=(e.fases||[]).join('');return v}));
  afirmar(await ganar(p)==='resultado','el combate del Guardián ante la puerta no termina');
  afirmar(r.lug==='haskarm'&&r.jefe==='guardianF'&&r.jefe2==='guardianP'&&r.icono&&r.escenas&&r.sprites,'faltan Hask, el Guardián, sus dibujos o sus escenas: '+JSON.stringify(r));
  afirmar(r.escudo&&r.absorbe&&r.devuelve,'el escudo de Hask no absorbe y devuelve el daño: '+JSON.stringify(r));
  afirmar(r.avisaCarga&&r.carga&&r.ordenes,'Hask no carga o no llama a sus soldados: '+JSON.stringify(r));
  afirmar(r.fuera&&r.hueco&&r.lanza,'los anillos del Guardián no golpean fuera del hueco (o golpean en él): '+JSON.stringify(r));
  afirmar(r.avisa&&r.frena,'el pulso del Guardián no avisa, no frena o no roba carga: '+JSON.stringify(r));
  afirmar(r.fase0&&r.casiInmune&&r.cargaSola&&r.abre&&r.abierta&&r.bichos,'el Guardián ante la puerta no depende del pulso: '+JSON.stringify(r));
  afirmar(r.fase1&&r.fase2&&r.fases==='012','las tres fases del Guardián no hacen lo suyo: '+JSON.stringify(r));return p},
 'campaña del Arca: el final ante la puerta (cruzar o sellar) y los epílogos':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;LEG.finales={velo:'frio'};nuevaPartida('varo','mula',{campana:'arca'});prepararPartida();P.sector=3;P.mapa=generarSector(3);P.nodo=P.mapa.inicio;ICONOS_MAPA=null;irMapa()});await sinConsejos(p);
  /* las escenas: Varo y la puerta, el Archivero con el Velo frío, los 17 epílogos y Zhe sin voz en la pizarra */
  const r=await p.evaluate(()=>{const v={};const lin=()=>ESCENAS.arc_final.map(l=>l.t).join(' ');v.varo=/Otra vez/.test(lin());v.archivero=ESCENAS.arc_final.some(l=>l.q==='archivero');
   const caps=['varo','nera','ilse','marrow','hessel','okoro','zhe','vantor'],txt=new Set();LEG.arcos={};
   for(const c of caps)for(const f of[1,2]){LEG.arcos[c]={vis:3,fin:f};txt.add(epilogoArca(c)[1])}LEG.arcos={};for(const c of caps)txt.add(epilogoArca(c)[1]);v.textos=txt.size;/* el genérico respeta a cada quien: «El capitán» o «La capitana» */v.trato=caps.every(c=>epilogoArca(c)[1].startsWith(CAPITANES[c].fem?'La capitana':'El capitán'));
   LEG.arcos={zhe:{vis:3,fin:1}};v.pizarra=epilogoArca('zhe')[0]==='voz'&&/pizarra/.test(epilogoArca('zhe')[1]);LEG.arcos.zhe.voz=1;v.habla=epilogoArca('zhe')[0]==='cap';
   P.finalArca='cruzar';const ec=ESCENAS.arc_epilogo;P.finalArca='sellar';const es=ESCENAS.arc_epilogo;v.comprador=[ec,es].every(L=>L.some(l=>l.q==='comprador'))&&ec.at(-2).t===es.at(-2).t;v.distintos=ec[0].t!==es[0].t;
   delete P.finalArca;LEG.arcos={};return v});
  afirmar(r.varo&&r.archivero,'la puerta no reconoce a Varo o el Archivero no habla con el Velo frío: '+JSON.stringify(r));
  afirmar(r.textos===18&&r.trato&&r.pizarra&&r.habla,'faltan epílogos o Zhe no escribe/habla según su voz: '+JSON.stringify(r));
  afirmar(r.comprador&&r.distintos,'la última frase del Comprador no está en los dos finales: '+JSON.stringify(r));
  /* el final de verdad: tras el Guardián ante la puerta, la decisión, la animación y la victoria */
  for(const[k,fin]of[[1,'sellar'],[0,'cruzar']]){
   await p.evaluate(()=>{cerrarModales();if(escena!=='mapa'){nuevaPartida('varo','mula',{campana:'arca'});prepararPartida();P.sector=3;P.mapa=generarSector(3);P.nodo=P.mapa.inicio;irMapa()}
    P.rivalesArca=['insigniaH'];tras({tipo:'elite',id:-1},{victoria:true,cfg:{jefe:'haskarm'}});tras({tipo:'elite',id:-2},{victoria:true,huida:true});cerrarModales();window.TRO0=trofeos('arca');const n=P.mapa.nodos[P.mapa.jefe];n.jefe2=1;tras(n,{})});await esperar(300);
   afirmar(await p.evaluate(()=>!!document.querySelector('[data-a="op"][data-v="1"]')&&/La puerta está abierta/.test(UI.textContent)),'no sale la decisión ante la puerta ('+fin+')');
   await p.click(`[data-a="op"][data-v="${k}"]`);await esperar(400);afirmar(await p.evaluate(()=>!!document.querySelector('.cine-trans')),'no sale la animación de la puerta ('+fin+')');
   await p.click('.cine-trans');await esperar(1200);
   const v=await p.evaluate(()=>({fin:LEG.finales.arca,ganada:!!LEG.ganadas.arca,cine:!!document.querySelector('.cine-trans'),titulo:campActual().fin.t,rivales:(P.rivalesArca||[]).join(),tro:trofeos('arca')-TRO0}));
   afirmar(v.fin===fin&&v.ganada&&!v.cine,'el final no se guarda o la animación no se quita ('+fin+'): '+JSON.stringify(v));
   afirmar(v.titulo===(fin==='cruzar'?'Cruzas la puerta':'La puerta, sellada'),'la pantalla de victoria no dice el final elegido: '+JSON.stringify(v));
   afirmar(v.rivales==='insigniaH,haskarm'&&v.tro===7,'los trofeos del Arca no cuentan los rivales vencidos (5 + 2): '+JSON.stringify(v));
   await p.evaluate(()=>irTitulo());await esperar(200);
   afirmar(await p.evaluate(f=>{const d=document.querySelector('.carta-dorada');return!!d&&d.textContent.includes(f==='cruzar'?'cruzaste':'sellaste')},fin),'no sale la carta dorada en el título ('+fin+')');
   await p.evaluate(()=>irTitulo());await esperar(300);await p.evaluate(()=>{LEG.prologo=1;nuevaPartida('varo','mula',{campana:'arca'});prepararPartida();P.sector=3;P.mapa=generarSector(3);P.nodo=P.mapa.inicio;irMapa()});await sinConsejos(p)}
  /* la nave Arca: solo tras ganar el Arca; sin hangar y con el pulso débil en otra campaña */
  const n=await p.evaluate(()=>{cerrarModales();C=null;const d=SHIPS.find(s=>s.id==='arcap'),v={};LEG.renombre=999;LEG.trofeos={arca:99};LEG.ganadas={ojorojo:1};v.bloq=!puedeComprarNave(d);
   LEG.ganadas.arca=1;v.compra=puedeComprarNave(d)&&comprarNave('arcap')&&naveLibre('arcap');v.dibujo=raster(75,113,SCN(d.P(),ESC_NAVE)).width>0;
   nuevaPartida('varo','arcap',{campana:'velo'});prepararPartida();v.hangar=capHangar(P)===0&&!P.flota.length;v.pulso=hayPulso()&&pulsoDebil();return v});
  await combatir(p,'combateDe("pecio",1)');
  Object.assign(n,await p.evaluate(()=>{C.en=[];C.spawn=999;const e=spawnEn('caza',C.pl.x+100,C.pl.y);e.hp=e.max=999;golpe(e,80);const v={carga:Math.abs(pulso().c-.25)<.01,cazas:!(C.ft||[]).length,boton:!!document.getElementById('hpul')};
   pulso().c=1;lanzarPulso();v.corto=Math.abs(C.reflejo-1.5)<.01;v.aviso=!!(C.gritosVistos&&C.gritosVistos.pulsoArcap);C=null;return v}));
  afirmar(n.bloq&&n.compra&&n.dibujo,'la nave Arca no se compra solo tras ganar el Arca (o no se dibuja): '+JSON.stringify(n));
  afirmar(n.hangar&&n.cazas,'la nave Arca lleva cazas: '+JSON.stringify(n));
  afirmar(n.pulso&&n.boton&&n.carga&&n.corto&&n.aviso,'el pulso débil de la nave Arca no funciona: '+JSON.stringify(n));
  return p},
 'escenarios: todos se generan (y tiempo con CPU lenta)':async b=>{const p=await abrir(b);if(LENTO){const s=await p.context().newCDPSession(p);await s.send('Emulation.setCPUThrottlingRate',{rate:4})}
  const t=await p.evaluate(lim=>{const ks=[];for(const f of['mercante','mercante_f','pirata','pirata_j','propia'])for(const s of['','bodega','maquinas','puente','hangar','pasillo'])ks.push(`esc|${f}|${s}|0`);
   for(const s of[1,2,3,4,5,6])for(const e of['pecio','emboscada','armada','jefe'])ks.push(`esp|${s}|${e}|1`);for(const pl of['rojo','hielo','selva'])for(const j of[0,1])ks.push(`pla|${pl}|${j}|2`);
   /* escenarios del Enjambre */ks.push('pla|colonia|0|2','pla|colonia|1|2','esc|colonial||0','esc|colonial|bodega|0','esp|8|pecio|1');ks.push('pla|galeria|0|2','pla|galeria|1|2','esp|9|pecio|1');ks.push('pla|colmena|0|2','pla|colmena|1|2','esp|10|pecio|1');
   /* escenarios del Velo */ks.push('pla|niebla|0|2','pla|niebla|1|2','esc|laboratorio||0','esc|laboratorio|puente|0','esp|11|pecio|1');ks.push('pla|cristal|0|2','pla|cristal|1|2','esp|12|pecio|1');ks.push('pla|archivo|0|2','pla|archivo|1|2','esp|13|pecio|1');
   /* escenarios del Arca */ks.push('pla|antesala|0|2','pla|antesala|1|2','esp|14|pecio|1','pla|anillos|0|2','pla|anillos|1|2','esp|15|pecio|1','pla|corazon|0|2','pla|corazon|1|2','esp|16|pecio|1');
   /* los escenarios nuevos de cada campaña (js/escenarios-campanas.js) */for(const id in ESC_ELEGIDO)ks.push('nue|'+id+'|0|1');
   /* si uno pasa del límite se repite: así no cuenta el tirón de otra prueba que corre a la vez */let max=0,maxK='';for(const k of ks){let d=1e9;for(let n=0;n<4&&d>lim;n++){const t0=performance.now();construirEscenario(k);d=Math.min(d,performance.now()-t0)}if(d>max){max=d;maxK=k}}return{n:ks.length,max:Math.round(max),maxK}},LENTO?2400:700);
  p.nota=`${t.n} escenarios; el más lento ${t.maxK}: ${t.max} ms${LENTO?' (CPU ×4 más lenta)':''}`;afirmar(t.max<(LENTO?2500:800),'un escenario tarda demasiado: '+p.nota);return p},
 'campaña del Enjambre: el nido reventado suelta a veces un arma «Colmena»':async b=>{const p=await abrir(b);
  const r=await p.evaluate(()=>{nuevaPartida(Object.keys(CAPITANES)[0],'mula',{campana:'enjambre'});const rnd=Math.random,col=k=>(ARMAS[k].et||[]).includes('colmena'),n=()=>({infestado:1});
   const colm=()=>P.cap.armas.filter(a=>col(a.id));
   Math.random=()=>.5;limpiaInfestado(n());const sin=colm().length;
   Math.random=()=>0;limpiaInfestado(n());const una=colm().length;
   /* sin hueco: solo sube de nivel la que ya tienes; con todas al máximo, nada */
   while(P.cap.armas.length<capArmas(P))P.cap.armas.push({id:'pistola',t:1});const t0=colm()[0].t;limpiaInfestado(n());const sube=colm()[0].t===t0+1&&colm().length===1;
   colm()[0].t=3;limpiaInfestado(n());const nada=colm().length===1&&colm()[0].t===3;Math.random=rnd;return{sin,una,sube,nada}});
  afirmar(r.sin===0&&r.una===1,'el nido no suelta bien el arma: '+JSON.stringify(r));afirmar(r.sube&&r.nada,'sin hueco no se fusiona bien: '+JSON.stringify(r));return p},
 'vida de los enemigos: un 10 % más para todos, un 5 % en los jefes de las otras campañas, y el tutorial igual':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{const o={},vida=(camp,cfg,k)=>{cerrarModales();C=null;nuevaPartida('varo','mula',{dif:'capitan',campana:camp});prepararPartida();P.fragIni=0;C={cfg:{sector:1,modo:'A',en:{},...cfg},ola:1,en:[]};const e=spawnEn(k,100,100),v=e.max/ENEM[k].vida/campActual().escala[0]/ajusteCamp();C=null;return+v.toFixed(3)};
   o.brasa=vida('ojorojo',{jefe:'brasa'},'brasa');o.ojo=vida('ojorojo',{jefe:'ojo'},'ojo');o.pirata=vida('ojorojo',{},'pir');o.tutorial=vida('ojorojo',{guion:'j1'},'pir');for(const c of['leviatan','enjambre','velo','arca']){o[c]=vida(c,{},'pir');o[c+'Jefe']=vida(c,{jefe:secDe(1).jefe},secDe(1).jefe)}return o});
  for(const[k,v]of Object.entries(r)){const q=k==='tutorial'?1:/Jefe$/.test(k)?1.05:1.1;afirmar(Math.abs(v-q)<.002,k+' lleva ×'+v+' de vida y no ×'+q+': '+JSON.stringify(r))}return p},
 'bitácora: todos los enemigos del juego salen, agrupados por campaña':async b=>{const p=await abrir(b);
  const r=await p.evaluate(()=>{const piezas=['mina','cristal','nidosup','cristalOrden','cantor','portalK','brote'],g=GRUPOS_EN.flatMap(x=>x[2]);
   return{sin:Object.keys(ENEM).filter(k=>!piezas.includes(k)&&!ENEM[k].deObj/* lo que se destruye en un objetivo */&&!ENOM[k]),fuera:Object.keys(ENOM).filter(k=>!g.includes(k)),rep:g.filter((k,i)=>g.indexOf(k)!==i)}});
  afirmar(!r.sin.length,'enemigos sin ficha en la bitácora: '+r.sin.join(', '));afirmar(!r.fuera.length&&!r.rep.length,'grupos de la bitácora mal hechos: '+[...r.fuera,...r.rep].join(', '));
  await p.evaluate(()=>irBitacora('en'));await esperar(200);afirmar((await p.$$('.grupo-en')).length===5,'no salen los grupos de enemigos');return p},
 'cinemáticas: cada campaña abre y cierra con su película, y no quedan las viñetas antiguas':async b=>{const p=await abrir(b);
  const r=await p.evaluate(()=>{const esperadas={ojorojo:['a2','a3'],leviatan:['b1','b2'],enjambre:['c1','c2'],velo:['d1',null],arca:['e1','e2']},mal=[];
   for(const[id,[ini,fin]]of Object.entries(esperadas)){const c=CAMP_DATOS[id];if(!c){mal.push(id+': no existe');continue}
    if(c.cineInicio!==ini||!CINE.PELIS[ini])mal.push(id+': apertura '+c.cineInicio);if(fin&&(c.cineFinal!==fin||!CINE.PELIS[fin]))mal.push(id+': final '+c.cineFinal)}
   /* el Velo elige su final (D2 o D3) según cómo se venció al Archivero */
   if(!['d2','d3'].includes(CAMP_DATOS.velo.cineFinal))mal.push('velo: final '+CAMP_DATOS.velo.cineFinal);
   for(const k of['a1','a2a','a2b','f4','e3','e4','e5'])if(k!=='a1'&&!CINE.PELIS[k])mal.push('falta la película '+k);
   if(typeof vineta!=='undefined')mal.push('las viñetas antiguas siguen cargadas');
   if(Object.values(ESCENAS).flat().some(l=>l.v))mal.push('alguna escena pide una viñeta antigua');return mal});
  afirmar(!r.length,'cinemáticas mal enganchadas: '+r.join('; '));
  /* en una partida que no es la primera, Ojo Rojo abre con A2 y no con la escena de diálogo */
  await p.evaluate(()=>{OPC.consejos=false;LEG.prologo=1;selCap='varo';selNave='mula';selCamp=0;zarparCon({})});await esperar(500);
  afirmar(await p.evaluate(()=>!!document.querySelector('.cine-trans')&&!document.querySelector('.charla')),'Ojo Rojo no abre con la película A2');return p},
 'todas las pantallas caben: móvil pequeño, tableta, ordenador y texto grande':async b=>{const{revisa,leve}=require('./pantallas.js'),mal=[],L=['se','tab','pc','pcG'];
  const R=await Promise.all(L.map(t=>revisa(b,URL_JUEGO,t)));R.forEach((r,i)=>{for(const k in r)for(const f of r[k])if(!leve(f,k))mal.push(L[i]+' '+k+': '+f.join(' '))});
  afirmar(!mal.length,mal.length+' fallos: '+mal.slice(0,6).join(' | '));
  /* en vertical: el teléfono pide girarlo sin salida; la tableta deja seguir */
  for(const[w,h,sale]of[[390,844,0],[810,1080,1]]){const m=await abrir(b,{viewport:{width:w,height:h},hasTouch:true,isMobile:true}),v=()=>m.evaluate(()=>[document.getElementById('girar').classList.contains('on'),!!document.querySelector('#girar .sec').offsetParent]);let e=await v();afirmar(e[0]&&e[1]===!!sale,w+' px en vertical: aviso '+e);if(sale){await m.click('#girar .sec');e=await v();afirmar(!e[0],'el aviso de girar no se quita')}else{await m.setViewportSize({width:h,height:w});await esperar(150);e=await v();afirmar(!e[0],'el aviso de girar sigue en horizontal')}await m.cerrar()}
  /* móvil alargado: en un combate a pie, la habilidad queda abajo */
  const p=await abrir(b,{viewport:{width:844,height:390},hasTouch:true,isMobile:true});await partida(p);await combatir(p,"combateDe('planeta',1)");const y=await p.evaluate(()=>{const r=document.querySelector('.bn-hab').getBoundingClientRect();return r.top/innerHeight});afirmar(y>.5,'el botón de la habilidad está arriba: '+y.toFixed(2));return p},
 'móvil: en horizontal se llega a todos los botones':async b=>{let p;for(const d of['iPhone SE landscape','iPhone 12 landscape','Pixel 5 landscape']){p=await abrir(b,devices[d]);
  const pantallas=[['capitanes',()=>irNueva(1)],['cargueros',()=>{selCap='varo';irNueva(2)}],['mapa',()=>{OPC.consejos=false;LEG.prologo=1;nuevaPartida('varo','mula',{});prepararPartida();irMapa()}],['tienda',()=>irEstacion(P.mapa.nodos[P.nodo],'mer')],
   ['nave',()=>irNave('mej')],['salas',()=>irNave('salas')],['legado',()=>irLegado()],['bitácora',()=>irBitacora('armas')],['ayuda',()=>irAyuda(irTitulo)]];
  for(const[n,f]of pantallas){await p.evaluate(f);await esperar(250);await sinConsejos(p);
   const fuera=await p.evaluate(()=>{const J=document.getElementById('juego').getBoundingClientRect(),m=[];for(const e of document.querySelectorAll('[data-a]')){if(!e.offsetParent)continue;const r=e.getBoundingClientRect();if(r.bottom<=J.bottom+1&&r.top>=J.top-1&&r.right<=J.right+1)continue;
    let q=e.parentElement,ok=false;while(q&&q.id!=='juego'){const s=getComputedStyle(q);if(/(auto|scroll)/.test(s.overflowY)&&q.scrollHeight>q.clientHeight){ok=true;break}q=q.parentElement}if(!ok)m.push(e.dataset.a)}return m});
   afirmar(!fuera.length,`${d}, ${n}: botones fuera de la pantalla: ${fuera.join(', ')}`);
   /* en el móvil cada botón debe poder pulsarse con el dedo (al menos 30 px) */
   const peq=await p.evaluate(()=>[...document.querySelectorAll('#ui button,#ui [data-a]')].filter(e=>e.offsetParent&&getComputedStyle(e).visibility!=='hidden').map(e=>[e.dataset.a||'botón',e.getBoundingClientRect()]).filter(([,r])=>r.width&&Math.min(r.width,r.height)<30).map(([a,r])=>a+' '+Math.round(r.width)+'x'+Math.round(r.height)));
   afirmar(!peq.length,`${d}, ${n}: botones demasiado pequeños para el dedo: ${peq.join(', ')}`)}
  /* la guía se cierra al cambiar de pantalla y vuelve a salir más tarde */
  const cons=await p.evaluate(()=>{OPC.consejos=true;LEG.consejos=[];irMapa();consejos('mapa');const antes=GUIA.activa==='mapa';irNave('mej');return antes&&!GUIA.activa&&!CONSJ&&!LEG.consejos.includes('mapa')});
  afirmar(cons,d+': la guía se queda al cambiar de pantalla');if(p.errores.length)break;await p.cerrar()}return p},

 /* ---------- prólogo jugable (js/prologo-j.js) ---------- */
 'fondos de jefe, botín y contador: cada jefe del espacio tiene el suyo y nada tapa a quien está debajo':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{const e=[];const espacio=Object.keys(ENEM).filter(k=>ENEM[k].jefe&&ENEM[k].nave&&!['acorazado','centinela','insigniaH'].includes(k));
   for(const k of espacio)if(!FONDO_JEFE[k])e.push('sin fondo: '+k);
   for(const k in FONDO_JEFE){const c=escenaEspacio(7,'jefe-'+k,1);if(!c||!c.width)e.push('no pinta: '+k)}
   P.campana='leviatan';for(const j of['ambar','tobias'])for(let i=0;i<8;i++)if(escNuevo({modo:'A',jefe:j,sector:1})[1]!==1)e.push(j+' puede salir fuera de su ballenera');P.campana=CAMPANA;
   const f=Object.keys(BOTIN_ARTE).map(k=>JSON.stringify(BOTIN_ARTE[k][2](0)));if(new Set(f).size!==5)e.push('hay botines con la misma forma');
   for(const k in ARMAS)if(ARMAS[k].col.toLowerCase()===ROJO_BALA)e.push(k+' dispara del color de las balas enemigas');return e});afirmar(!r.length,r.join(' | '));
  await combatir(p,"combateDe('pecio',1)");
  const t=await p.evaluate(()=>{C.en=[];C.al=[];C.pl.x=CW/2;C.pl.y=40;hudCombate(false);const a=document.getElementById('hcen').classList.contains('tapa');C.pl.y=CH-60;C.pl.x=60;hudCombate(false);return[a,document.getElementById('hcen').classList.contains('tapa')]});
  afirmar(t[0]===true&&t[1]===false,'el contador no se aparta de quien está debajo');
  const y=await p.evaluate(()=>{banner('PRUEBA');hudCombate(false);const q=document.getElementById('hban').getBoundingClientRect(),u=document.getElementById('ui').getBoundingClientRect();return(q.bottom-u.top)/u.height});afirmar(y<.25,'los avisos vuelven a tapar el centro: '+y);
  await p.evaluate(()=>{C=null;irOpciones(irTitulo)});await p.evaluate(()=>{const v=document.getElementById('volz');v.value=0;v.dispatchEvent(new Event('input'))});afirmar(await p.evaluate(()=>volVoz()===0&&OPC.sonido>0),'las voces no tienen su propio volumen');return p},
 'jefes: cada uno entra con su presentación a página completa, se puede acortar y el combate sigue':async b=>{const p=await abrir(b);await partida(p);
  const abre=()=>p.evaluate(()=>{cerrarModales();C=null;OPC.dialogos=true;LEG.fichas=new Proxy({},{get:()=>1});P.sector=1;P.cap.vida=9999;combatir(combateDe('jefe',1),()=>{});return[C.estado,!!document.querySelector('.pres-jefe')]});
  let r=await abre();afirmar(r[0]==='presenta'&&r[1],'el jefe entra sin presentación: '+r);
  const t0=await p.evaluate(()=>C.t);await esperar(500);afirmar(await p.evaluate(t=>C.t===t,t0),'el combate corre durante la presentación');
  await p.waitForFunction(()=>C&&C.estado!=='presenta'&&!document.querySelector('.pres-jefe'),null,{timeout:12000}).catch(()=>{throw new Error('la presentación no termina sola')});
  /* se acorta con la barra espaciadora y sin gastar la habilidad */
  await abre();await esperar(450);await p.keyboard.press(' ');await p.waitForFunction(()=>!document.querySelector('.pres-jefe'),null,{timeout:6000}).catch(()=>{throw new Error('la presentación no se puede acortar')});
  afirmar(await p.evaluate(()=>['jugando','aviso','nivel'].includes(C.estado)&&!HABPED),'al acortarla no sigue el combate o se dispara la habilidad');
  /* sin escenas de historia no hay presentación */
  const sin=await p.evaluate(()=>{C=null;OPC.dialogos=false;combatir(combateDe('jefe',1),()=>{});const e=C.estado;OPC.dialogos=true;return e});afirmar(sin!=='presenta','con las escenas quitadas sale la presentación');
  /* todos los jefes y lugartenientes tienen dibujo para la suya */
  const mal=await p.evaluate(()=>Object.keys(ENEM).filter(k=>ENEM[k].jefe&&!granT(k,330,300)));afirmar(!mal.length,'jefes sin dibujo a página completa: '+mal.join(', '));return p},
 'dibujo: ningún combate de ninguna campaña da errores al pintarse':async b=>{const p=await abrir(b);
  const mal=await p.evaluate(()=>{const E={};OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;LEG.fichas=new Proxy({},{get:()=>1});window.__auto=true;
   for(const c of['ojorojo','leviatan','enjambre','velo','arca']){nuevaPartida('varo','mula',{campana:c});prepararPartida();
    for(const s of[1,2,3])for(const t of['planeta','mercante','pecio','elite','jefe']){P.sector=s;P.cap.vida=99;P.nave.casco=99;C=null;combatir({...combateDe(t,s),cuota:99},()=>{});
     for(let i=0;i<220&&C&&C.pl;i++){C.nivPend=0;C.topeXp=1;if(C.estado!=='fin')C.estado='jugando';C.pl.hp=C.pl.max;try{pasoCombate(1/20);if(C&&i%3===0)dibujaCombate(G)}catch(e){const k=c+' '+t+' '+s+': '+e.message;E[k]=(E[k]||0)+1;G.setTransform(R,0,0,R,0,0)}}}}
   C=null;return Object.keys(E)});
  afirmar(!mal.length,mal.length+' combates con errores: '+mal.slice(0,4).join(' | '));return p},
 'cinemáticas en viñetas: las páginas pasan, se vuelve atrás, se saltan, no pierden ninguna frase y los textos no se amontonan':async b=>{const p=await abrir(b);await partida(p);
  const abre=k=>p.evaluate(k=>{window.CMC=null;window.__fin=0;cinematicaA1(()=>{window.__fin++},{peli:k})},k);
  await abre('a2');await p.waitForFunction(()=>window.CMC&&CMC.PG.length&&CMC.PG[0].every(v=>v.lista),null,{timeout:30000});
  const n=await p.evaluate(()=>CMC.PG.length);afirmar(n>=2,'la película no tiene páginas: '+n);
  /* con la barra espaciadora se llega a la segunda página; con la flecha izquierda se vuelve */
  for(let i=0;i<30&&await p.evaluate(()=>CMC.pag<1);i++){await p.keyboard.press(' ');await esperar(350)}afirmar(await p.evaluate(()=>CMC.pag===1),'no se pasa de página');
  await p.waitForFunction(()=>CMC.PG[1].every(v=>v.lista),null,{timeout:30000});await esperar(300);await p.keyboard.press('ArrowLeft');await esperar(300);afirmar(await p.evaluate(()=>CMC.pag===0),'no se vuelve a la página anterior');
  await p.click('.saltar-cine');await esperar(500);afirmar(await p.evaluate(()=>__fin===1&&!document.querySelector('.cmc')),'la película no se cierra al saltarla');
  /* todas las películas, con sus variantes: ninguna frase se pierde, dos textos como mucho en cada viñeta y páginas que se leen de una mirada */
  const VAR=[['a1','ojorojo','nera',{}],['a2','ojorojo','varo',{}],['a2a','ojorojo','varo',{}],['a2b','ojorojo','varo',{}],['a3','ojorojo','nera',{}],['b1','leviatan','okoro',{}],['b2','leviatan','nera',{}],['c1','enjambre','nera',{}],['c2','enjambre','nera',{eco:true,colonos:30}],['c2','enjambre','varo',{colonos:0}],['d1','velo','nera',{}],['d1','velo','zhe',{eco:true,zumbido:true}],['d2','velo','varo',{vis:3}],['d2','velo','zhe',{vis:3}],['d2','velo','ilse',{}],['d3','velo','nera',{}],['e1','arca','nera',{}],['e1','arca','marrow',{salvados:true,velo:'calido',entregados:true}],['e2','arca','varo',{velo:'frio'}],['e2','arca','zhe',{voz:true}],['e3','arca','nera',{}],['e3','arca','ilse',{fin:1}],['e4','arca','okoro',{fin:2}],['e4','arca','zhe',{fin:1}],['e5','arca','vantor',{fin:1}],['f4','velo','nera',{camp:'velo'}]];
  const mira=async(q,VV)=>{/* solo se miran los textos: sin pintar las viñetas va mucho más rápido */await q.evaluate(()=>{cmcVineta=async(K,v)=>{const[a,b,c,d]=cmcCaja(v.pol);v.caja=[a,b,c,d];v.E=cmcEncuadre(K.FW,K.FH,c,d,v.A);v.son=[];v.ton=[];v.lista=1};const st=document.createElement('style');st.textContent='.cmc *{animation:none!important}';document.head.append(st)});
   const mal=[];for(const v of VV)mal.push(...await q.evaluate(async([k,camp,cap,o])=>{const m=[],di=t=>m.push(k+' ('+cap+'): '+t);nuevaPartida(cap,'mula',{campana:camp});prepararPartida();k==='a1'?cinematicaA1(()=>{},o):cinematicaPeli(k,()=>{},o);const en=CMC.PG.flat().flatMap(v=>v.V.map(l=>l.x));
     for(const p of CMC.K.LISTA)p.voces.forEach(v=>{if(v[3]&&v[3].sub===0)return;for(const f of cmcFrases(CMC.K.textoDe(v[0])||''))if(f&&!en.some(x=>x.includes(f))&&!/^(En la pantalla, una silueta|El comunicador se apaga)/.test(f))di('se pierde «'+f.slice(0,40)+'»')});
     for(let i=0;i<CMC.PG.length;i++){const pg=CMC.PG[i],pal=pg.flatMap(v=>v.V).reduce((a,l)=>a+l.x.split(/\s+/).length,0);if(pal>60)di('la página '+(i+1)+' tiene '+pal+' palabras');if(pg.length>6)di('la página '+(i+1)+' tiene '+pg.length+' viñetas');if(pg.some(v=>v.V.length>2))di('más de dos textos en una viñeta de la página '+(i+1));
      await CMC.pon(i);const kz=640/JUEGO.clientWidth,J=JUEGO.getBoundingClientRect(),C=CMC.puestos.map(q=>{const r=q.d.getBoundingClientRect();return[(r.left-J.left)*kz,(r.top-J.top)*kz,(r.right-J.left)*kz,(r.bottom-J.top)*kz]});
      C.forEach((a,x)=>{const P=CMC.puestos[x].v.pol,n=(CMC.puestos[x].x||'').slice(0,24);if(a[0]<Math.min(P[0],P[6])-2||a[2]>Math.max(P[2],P[4])+2||a[1]<Math.min(P[1],P[3])-2||a[3]>Math.max(P[5],P[7])+2)di('se sale «'+n+'»');C.slice(x+1).forEach(b=>{const w=Math.min(a[2],b[2])-Math.max(a[0],b[0]),h=Math.min(a[3],b[3])-Math.max(a[1],b[1]);if(w>3&&h>3)di('se pisa «'+n+'»')})})}
     CMC.fin(true);return m},v));return mal};
  await p.evaluate(()=>{LEG.fragmentos=['zumbido','reflejo','eco']});const mv=await abrir(b,{viewport:{width:667,height:375},hasTouch:true,isMobile:true});await mv.evaluate(()=>{LEG.fragmentos=['zumbido','reflejo','eco'];OPC.consejos=false;OPC.grande=true;aplicaOpc()});
  const[m1,m2]=await Promise.all([mira(p,VAR),mira(mv,VAR)]),mal=[...m1,...m2.map(x=>'móvil con texto grande, '+x),...mv.errores];await mv.cerrar();ULTIMA=p;afirmar(!mal.length,mal.length+': '+mal.slice(0,6).join(' | '));return p},
 'cambio de pantalla: el barrido de tinta no deja la pantalla tapada y se apaga con «Menos destellos»':async b=>{const p=await abrir(b);await partida(p);await esperar(900);
  const tapa=()=>p.evaluate(()=>{const q=document.getElementById('barrido');return q?getComputedStyle(q).visibility:'no'});
  await p.evaluate(()=>irTitulo());await esperar(80);afirmar(await p.$('#barrido'),'no hay barrido entre pantallas');await esperar(1200);afirmar(await tapa()==='hidden','el barrido se queda puesto');
  await p.evaluate(()=>{OPC.calma=true;aplicaOpc();irMapa()});await esperar(120);afirmar(await p.evaluate(()=>getComputedStyle(document.getElementById('barrido')).display==='none'),'con «Menos destellos» sigue saliendo el barrido');
  await p.evaluate(()=>{OPC.calma=false;aplicaOpc()});return p},
 'cartas: la mano de tres, la otra mano, las ramas y las evoluciones':async b=>{const p=await abrir(b);await partida(p);
  await p.evaluate(()=>{P.nave.salas.armeria=3;P.cap.armas=[{id:'sable',t:3,r:'molinete'},{id:'escopeta',t:2}];P.cap.objetos=['colmillo'];combatir(combateDe('mercante',1),()=>{});C.pl.hp=C.pl.max=9999;/* en el mismo paso, para que el bucle del juego no abra otra subida */C.nivPend=1;abrirSubidaNivel()});await esperar(300);afirmar(await p.evaluate(()=>document.querySelectorAll('.carta-niv').length===3&&!!document.querySelector('.r-leg')),'no salen tres cartas con la evolución asegurada');
  await p.click('[data-a="otra"]');await esperar(200);afirmar(await p.evaluate(()=>document.querySelector('[data-a="otra"]').disabled&&document.querySelectorAll('.carta-niv').length===3),'la otra mano no se gasta');
  await p.click('.r-leg');await esperar(200);afirmar(await p.evaluate(()=>P.cap.armas[0].ev===1&&C.estado==='jugando'&&nomArma(P.cap.armas[0])==='Sable sangriento'),'la evolución no se aplica');
  /* un arma que llega a rango III pide su rama al momento */
  await p.evaluate(()=>{window._m0=Math.random;C.estado='nivel';const c=mazoCartas().find(q=>q.c.id==='arma_escopeta').c;const a=aplicarCarta(c);elegirRama(a,()=>{C.estado='jugando'})});await esperar(200);afirmar(await p.evaluate(()=>document.querySelectorAll('.carta-niv').length===2),'no se ofrecen dos ramas');
  await p.click('.carta-niv');await esperar(150);afirmar(await p.evaluate(()=>P.cap.armas[1].t===3&&!!P.cap.armas[1].r&&!armaSinRama()),'la rama no se guarda');
  /* todas las ramas, evoluciones y mejoras de habilidad: hacen daño (o su efecto) y no dan errores */
  const r=await p.evaluate(()=>{const e=[];LEG.fichas=new Proxy({},{get:()=>1});
   const pelea=(a,seg)=>{C=null;P.cap.armas=[a];P.trip=[];P.cap.objetos=[];iniciarCombate({...combateDe('planeta',1),cuota:99,geiser:0,sinTerreno:1},()=>{});C.pl.hp=C.pl.max=9999;C.pl.armas[0].cd=0;for(let i=0;i<7;i++){const di=i?34+i*7:10,q=spawnEn('bruto',CW/2+Math.cos(i*.9)*di,CH/2+20+Math.sin(i*.9)*di);q.hp=q.max=1e7;q.sp=0;q.dano=0}let d=0;const g0=golpe;window.golpe=function(x,v,...q){d+=Math.min(v,Math.max(0,x.hp));return g0(x,v,...q)};for(let i=0;i<seg*30;i++){C.timer=20;C.spawn=9;C.pl.hp=9999;pasoCombate(1/30)}window.golpe=g0;return d};
   for(const id in RAMAS_ARMA){const base=pelea({id,t:3},10);for(const q of RAMAS_ARMA[id]){const d=pelea({id,t:3,r:q.id},10);if(!(d>base*.45))e.push(id+'/'+q.id+' hace muy poco daño: '+d.toFixed(0)+' frente a '+base.toFixed(0))}
    const d=pelea({id,t:3,r:RAMAS_ARMA[id][0].id,ev:1},10);if(!(d>base*.7))e.push(id+' evolucionada hace menos daño: '+d.toFixed(0)+' frente a '+base.toFixed(0))}
   for(const k in HAB){if(k==='andanada')continue;for(const m of mejorasHab(k)){P.hab=k;P.cap.hm=[m.id];C=null;P.cap.armas=[{id:'pistola',t:1}];iniciarCombate({...combateDe('planeta',1),cuota:99,sinTerreno:1},()=>{});C.pl.hp=C.pl.max=9999;for(let i=0;i<60;i++)pasoCombate(1/30);C.pl.hab=0;usarHab(1,0);for(let i=0;i<90;i++)pasoCombate(1/30);if(!C||C.estado==='fin')e.push(k+'/'+m.id+' rompe el combate')}}
   P.hab=null;P.cap.hm=['emb_doble'];C=null;iniciarCombate({...combateDe('planeta',1),sinTerreno:1},()=>{});C.pl.hab=0;usarHab(1,0);if(!(C.pl.hab<.5))e.push('doble carga: no deja repetir');usarHab(1,0);if(!(C.pl.hab>2))e.push('doble carga: no se gasta');C=null;return e});
  afirmar(!r.length,r.join(' | '));return p},
 'avisos al jugador: la tecla de verdad, la maestría ganada, la cuota en los duelos y las evoluciones':async b=>{const p=await abrir(b);await partida(p);
  /* la tecla: de serie, cambiada y con mando */
  const r=await p.evaluate(()=>{const e=[],t=()=>GUIA.guion('combate').find(q=>q.d==='#hhab').s(),dice=(x,...L)=>{const v=t();for(const q of L)if(!v.includes(q))e.push(x+': «'+v+'»')};
   dice('de serie','Pulsa Espacio');OPC.teclas={hab:'f',pulso:'g'};dice('cambiada','Pulsa la F');if(!dichoPulso().startsWith('la G'))e.push('pulso: '+dichoPulso());PAD.on=1;dice('mando','el botón A');if(dichoPulso()!=='el botón X')e.push('pulso con mando: '+dichoPulso());PAD.on=0;delete OPC.teclas;
   /* maestría: del nivel 1 al 2 enseña la habilidad alternativa; sin subir, nada */
   for(const c in CAPITANES){P.cap.id=c;LEG.maes[c]=60;legadoFin(false,40);const h=htmlMaesNueva(c,P.maesNueva);if(!h.includes(HAB[habAlt(c)].n)||!h.includes('maestría 2'))e.push('maestría de '+c+': '+h)}legadoFin(false,5);if(P.maesNueva||htmlMaesNueva('varo',P.maesNueva))e.push('avisa sin haber subido');LEG.maes.varo=85;P.cap.id='varo';legadoFin(false,80);if(!P.maesNueva||htmlMaesNueva('varo',P.maesNueva).includes('hab-nueva'))e.push('el nivel 3 vuelve a enseñar la habilidad');
   /* la cuota: solo en quien no ha visto el consejo de los combates a pie */
   LEG.fichas=new Proxy({},{get:()=>1});for(const[cons,n]of[[[],1],[['combate'],0]]){LEG.consejos=cons;LEG.gritos={};C=null;iniciarCombate({...combateDe('pecio',1),mision:null},()=>{});C.pl.hp=C.pl.max=9999;for(let i=0;i<150;i++){C.estado='jugando';pasoCombate(1/30)}if((LEG.gritos.cuota||0)!==n)e.push('cuota: '+LEG.gritos.cuota+' avisos en vez de '+n)}C=null;return e});
  afirmar(!r.length,r.join(' | '));
  /* al elegir rama sale el consejo de la evolución, con su objeto, y una sola vez */
  await p.evaluate(()=>{OPC.consejos=true;LEG.consejos=['combate','mapa','recursos','botonNave'];P.cap.objetos=[];P.cap.armas=[{id:'sable',t:3},{id:'escopeta',t:2}];irMapa();elegirRama(P.cap.armas[0],()=>{})});await esperar(200);await p.click('.carta-niv');await p.waitForSelector('#consejo',{timeout:4000});
  const t=await p.evaluate(()=>document.querySelector('#consejo p').textContent);afirmar(t.includes('Sable')&&t.includes('Colmillo'),'el consejo no nombra el arma y su objeto: '+t);await p.click('#consejo [data-k=ok]');
  await p.evaluate(()=>{P.cap.armas[1].t=3;elegirRama(P.cap.armas[1],()=>{})});await esperar(200);await p.click('.carta-niv');await esperar(1200);afirmar(await p.evaluate(()=>!document.querySelector('#consejo')),'el consejo de la evolución sale dos veces');return p},
 'habilidades alternativas: dos mejoras propias cada una, y lo que hace cada una':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{const e=[];LEG.fichas=new Proxy({},{get:()=>1});LEG.gritos=new Proxy({},{get:()=>9});
   for(const k in HAB){if(HAB[k].nave||!(HAB[k].cap||Object.values(CAPITANES).some(c=>c.hab===k)))continue;const M=mejorasHab(k);if(M.length!==2||M[0].id===M[1].id)e.push(k+' no tiene dos mejoras propias');if(!ICON[icoHab(k)])e.push(k+' no tiene icono')}
   const ids=Object.values(MEJ_HAB).flat().map(q=>q.id);if(new Set(ids).size!==ids.length)e.push('identificadores repetidos');
   /* montaje: el capitán en el centro sin armas, enemigos quietos donde se diga, se usa la habilidad y pasan tantos segundos */
   const F=1e6,anda=s=>{for(let i=0;i<Math.round(s*60);i++){C.estado='jugando';C.nivPend=0;pasoCombate(1/60)}return C};
   const monta=(k,hms,en,seg,antes)=>{C=null;P.trip=[];P.cap.objetos=[];P.cap.armas=[{id:'pistola',t:1}];P.hab=k;P.cap.hm=hms;iniciarCombate({...combateDe('planeta',1),cuota:999,geiser:0,sinTerreno:1,dur:999},()=>{});C.en=[];C.sol=[];C.memb=[];C.spawn=1e9;C.pl.x=CW/2;C.pl.y=CH/2;C.pl.hp=C.pl.max=9999;C.pl.armas=[];
    for(const[dx,dy,hp]of en){const q=spawnEn('bruto',CW/2+dx,CH/2+dy);q.hp=q.max=hp;q.sp=0;q.dano=0;q.cd=1e9}C.pl.inv=0;antes&&antes();C.pl.hab=0;usarHab(1,0);return anda(seg)};
   let c;const herido=i=>c.en[i]&&c.en[i].hp<c.en[i].max;
   c=monta('descarga',[],[],.6);const b0=c.bl.length;c=monta('descarga',['des_oleada'],[],.6);if(b0!==12||c.bl.length!==24)e.push('segunda oleada: '+b0+' y '+c.bl.length+' disparos');
   const bala=()=>{C.eb=[{x:C.pl.x+42,y:C.pl.y+6,vx:0,vy:0,dmg:1,col:'#ff4d6d',life:9}]};c=monta('descarga',[],[],.3,bala);const q0=c.eb.length;c=monta('descarga',['des_pantalla'],[],.3,bala);if(q0!==1||c.eb.length)e.push('pantalla de plasma: '+q0+' y '+c.eb.length+' balas');
   c=monta('abordaje',[],[[110,0,F],[110,50,F]],.6);const a0=c.en.some(q=>q.aturdido>0);c=monta('abordaje',['abo_onda'],[[110,0,F],[110,50,F]],.6);if(a0||!c.en.every(q=>q.aturdido>0&&q.hp<F))e.push('aterrizaje: la onda no daña o no aturde');
   for(const[hms,n]of[[[],1],[['abo_asalto'],4]]){c=monta('abordaje',hms,[[40,0,1],[-60,30,1],[60,-40,1],[-50,-50,1],[30,60,1],[80,20,1],[-90,0,1]],.35);let u=1;for(let i=0;i<8&&C.pl.hab<=.2;i++){anda(.2);usarHab(1,0);u++;anda(.35)}if(u!==n)e.push('al asalto: '+u+' saltos en vez de '+n)}
   c=monta('trampa',['tra_campo'],[],.1);if(c.minas.length!==5)e.push('campo minado: '+c.minas.length+' minas');c=monta('trampa',[],[],.1);if(c.minas.length!==3)e.push('trampa: '+c.minas.length+' minas');
   const lejos=()=>Math.abs(C.en[0].x-CW/2);c=monta('trampa',[],[[95,0,F]],.6);const l0=lejos();c=monta('trampa',['tra_senuelo'],[[95,0,F]],.6);if(!(lejos()<l0-15))e.push('señuelo: no atrae');
   c=monta('sedante',[],[[30,0,F]],1.3);const s0=c.dormidos;c=monta('sedante',['sed_sueno'],[[30,0,F],[200,0,F]],1.3);if(s0||c.dormidos!==1||!(c.en[0].aturdido>0))e.push('sueño profundo: '+c.dormidos+' dormidos');anda(2.6);if(c.dormidos!==1)e.push('sueño profundo: duerme sin parar');
   c=monta('sedante',['sed_anestesia'],[[200,0,F]],2.2,()=>{C.pl.hp=50});if(!(c.pl.hp>=54&&c.pl.hp<=56))e.push('anestesia: vida '+c.pl.hp);
   c=monta('metralla',['met_fuego'],[],.8);if((c.brasas||[]).length!==6)e.push('tierra quemada: '+(c.brasas||[]).length+' fuegos');
   c=monta('metralla',[],[[150,0,F]],.9);const m0=herido(0);c=monta('metralla',['met_punteria'],[[150,0,F],[-140,40,F]],.9);if(m0||!herido(0)||!herido(1))e.push('buena puntería: no cae sobre los enemigos');
   c=monta('abanico',['aba_vuelta'],[],.1);if(c.bl.length!==22)e.push('vuelta completa: '+c.bl.length+' dardos');
   c=monta('abanico',[],[[50,0,8],[60,34,F]],2.5);const k0=c.contagios;c=monta('abanico',['aba_contagio'],[[50,0,8],[60,34,F]],2.5);if(k0||!(c.contagios>0))e.push('contagio: no pasa el veneno');
   const corro=hp=>Array.from({length:12},(_,i)=>[Math.cos(i*.52)*70,Math.sin(i*.52)*60,hp]);
   c=monta('danza',[],corro(1),1.6);const d0=c.latigazos;c=monta('danza',['dan_descanso'],corro(1),1.6);if(d0!==5||c.latigazos!==10)e.push('sin descanso: '+d0+' y '+c.latigazos+' latigazos');
   c=monta('danza',[],[[80,0,F],[170,0,F]],1);const p0=c.pl.x,h0=herido(1);c=monta('danza',['dan_paso'],[[80,0,F],[170,0,F]],1);if(p0!==CW/2||h0||!(c.pl.x>CW/2+40)||!herido(1))e.push('paso de baile: no salta al siguiente');
   c=monta('oro',['oro_fondo'],[[100,0,F]],.65);if(c.a2.mor.length!==10)e.push('bolsa sin fondo: '+c.a2.mor.length+' bombas');
   c=monta('oro',['oro_cebo'],[[100,0,F],[60,70,F]],1.4);if(!c.a2.mor.some(m=>m.cebo)||!(c.en[1].aturdido>0)||!(Math.hypot(c.en[1].x-c.en[0].x,c.en[1].y-c.en[0].y)<45))e.push('cebo: no atrae');anda(1);if(!herido(0)||!herido(1))e.push('cebo: no estalla');
   /* una partida guardada con las dos mejoras genéricas de antes */
   C=null;P.hab='danza';P.cap.hm=['hab_rapida','hab_fuerte'];cambiaHabGen();if([...P.cap.hm].sort().join()!=='dan_descanso,dan_paso')e.push('partida antigua: '+P.cap.hm);P.hab=null;P.cap.hm=[];return e});
  afirmar(!r.length,r.join(' | '));return p},
 'armas de campaña, de la tienda y de la reserva: ramas, evoluciones y lo que hace cada una':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{const e=[];LEG.fichas=new Proxy({},{get:()=>1});LEG.gritos=new Proxy({},{get:()=>9});
   for(const k in ARMAS){const R=RAMAS_ARMA[k],E=EVOS[k];if(!R||R.length!==2||R[0].id===R[1].id)e.push(k+' no tiene dos ramas');if(!E||!OBJETOS[E.obj])e.push(k+' no evoluciona')}
   /* montaje: el arma sola, enemigos quietos donde se diga y tantos segundos */
   const monta=(id,rama,ev,en,seg,antes)=>{C=null;P.trip=[];P.cap.objetos=[];P.cap.armas=[{id,t:3,r:rama,ev}];iniciarCombate({...combateDe('planeta',1),cuota:999,geiser:0,sinTerreno:1,dur:999},()=>{});C.en=[];C.sol=[];C.memb=[];C.spawn=1e9;C.pl.x=CW/2;C.pl.y=CH/2;C.pl.hp=C.pl.max=9999;C.pl.armas[0].cd=0;
    for(const[dx,dy,hp]of en){const q=spawnEn('bruto',CW/2+dx,CH/2+dy);q.hp=q.max=hp;q.dano=0}antes&&antes();for(let i=0;i<seg*30;i++){C.pl.x=CW/2;C.pl.y=CH/2;C.estado='jugando';C.nivPend=0;for(const q of C.en)q.aturdido=1;pasoCombate(1/30)}return C};
   const F=1e6,grupo=[[46,0,F],[60,30,F],[60,-30,F],[-60,20,F],[-60,-24,F],[10,56,F],[-10,-58,F]],bala=(dx,dy)=>C.eb.push({x:C.pl.x+dx,y:C.pl.y+dy,vx:0,vy:0,dmg:3,col:'#ff4d6d',life:9});
   let c;
   /* Enjambre */
   c=monta('lanzalarvas','camada',0,[[90,0,F],[90,60,F]],.1);if((c.larvasAl||[]).length!==2)e.push('camada: no suelta dos larvas');
   c=monta('lanzalarvas','voraz',0,[[40,0,F]],3.2);const mv=c.mordiscos;c=monta('lanzalarvas',null,0,[[40,0,F]],3.2);if(!(mv>c.mordiscos))e.push('voraz: no muerden más');
   c=monta('lanzalarvas','voraz',1,[[40,0,5],[70,20,F],[-60,0,F]],4);const cj=Math.max(...c.larvasAl.map(l=>l.i||0));if(!(cj>0))e.push('la jauría no cría');for(let i=0;i<60;i++)larvaAliada(0,0,1);if(c.larvasAl.length>LARVAS_MAX)e.push('larvas sin tope');
   c=monta('aguijon','picaduras',0,grupo,.1);if(c.saltoAgui!==4)e.push('picaduras: salta '+c.saltoAgui+' veces');
   c=monta('aguijon','reina',0,[[50,0,F]],6);const vr=c.en[0].venS;c=monta('aguijon',null,0,[[50,0,F]],6);if(!(vr>c.en[0].venS*2))e.push('veneno de reina: no se acumula más ('+vr+' y '+c.en[0].venS+')');
   c=monta('aguijon','reina',1,[[40,0,3],[70,0,F],[60,40,F]],1);if(!(c.contagios>0))e.push('el aguijón maldito no contagia');
   c=monta('morteroesp','gemelas',0,grupo,1.1);if((c.nubesAl||[]).length<2)e.push('esporas gemelas: una sola nube');
   c=monta('morteroesp','densa',0,grupo,1);const rd=c.nubesAl[0].r;c=monta('morteroesp',null,0,grupo,1);if(!(rd>c.nubesAl[0].r*1.3))e.push('la nube densa no es mayor');
   c=monta('morteroesp','densa',1,[[60,0,30],[70,10,30],[56,-8,30],[84,0,F]],7);if(!(c.brotes>0))e.push('la floración no brota');if(c.nubesAl.length>14)e.push('nubes sin tope');
   /* Velo */
   c=monta('lanzaprisma','espectro',0,grupo,.1);if(c.prismaSplit!==6)e.push('espectro: se divide en '+c.prismaSplit);c=monta('lanzaprisma','foco',0,grupo,.1);if(c.prismaSplit)e.push('foco: se divide');
   c=monta('lanzaprisma','foco',1,grupo,.1);if(!c.dobleRayo)e.push('arcoíris: no hay segundo rayo');
   c=monta('lanzaesq','honda',0,[[60,0,F]],.8);if((c.esqs||[]).length<3)e.push('honda: no se clavan tres');c=monta('lanzaesq','lluvia',1,[[60,0,F]],1.35);if(!c.esqBoom||!c.bl.some(q=>q.col==='#e8fbff'))e.push('vidriera: no lanza trozos');
   c=monta('espejorb','corro',1,[],.1);if(c.espejosOrb.length!==5)e.push('sala de espejos: hay '+c.espejosOrb.length);const[ex,ey]=c.espejosOrb[0];c.bl=[];c.eb=[{x:ex,y:ey,vx:-20,vy:0,dmg:3,col:'#f00',life:3}];pasoCombate(1/60);if(c.bl.length!==3)e.push('sala de espejos: devuelve '+c.bl.length+' balas');
   c=monta('espejorb','lente',0,[[100,0,F]],3);if(!(c.lentes>1)||!(c.en[0].hp<F))e.push('la lente no quema');
   /* Arca */
   c=monta('lanzaluz','abanico',1,[[60,0,F]],.05);if(c.rayosLuz.length!==6)e.push('mediodía en abanico: '+c.rayosLuz.length+' rayos');
   c=monta('lanzaluz','fija',0,[[60,0,F]],.7);const df=F-c.en[0].hp;c=monta('lanzaluz',null,0,[[60,0,F]],.7);if(!(df>(F-c.en[0].hp)*1.5))e.push('la lanza sostenida no sigue quemando');
   c=monta('anilloglif','constelacion',1,[],.1);if(c.anillosG.length!==4)e.push('constelación: hay '+c.anillosG.length+' anillos');c.eb=[];bala(c.anillosG[0][0]-c.pl.x,c.anillosG[0][1]-c.pl.y);pasoCombate(1/60);if(!c.glifBalas)e.push('la corona no borra balas');
   c=monta('anilloglif','mayor',0,[],.1);if(!(Math.max(...c.anillosG.map(q=>Math.abs(q[0]-c.pl.x)))>=0&&armaStat(c.pl.armas[0].a).alc>45))e.push('anillo mayor: no gira más lejos');
   c=monta('cetro','dos',0,[[90,0,F]],.1);if(c.portalesC.length!==2)e.push('dos puertas: '+c.portalesC.length);
   c=monta('cetro','voraz',1,[[80,0,F]],1);const q=c.en[0].x-c.pl.x;if(!(q<76))e.push('la puerta hambrienta no arrastra');for(let i=0;i<60;i++){c.pl.x=CW/2;c.pl.y=CH/2;pasoCombate(1/30)}if(!c.cierres)e.push('la puerta hambrienta no estalla al cerrarse');
   /* tienda y reserva del mercado */
   c=monta('latigo','doble',0,[[60,0,F],[-60,0,F]],.1);if(!(c.en[0].hp<F&&c.en[1].hp<F))e.push('doble latigazo: no golpea la espalda');
   c=monta('latigo','presa',1,[[80,0,F],[-50,30,F]],.1);if(!(c.en[0].x-c.pl.x<72))e.push('látigo de presa: no atrae');if(!c.danzas||!(c.en[1].hp<F))e.push('danza del látigo: no da la vuelta');
   c=monta('dardos','rafaga',0,[[150,0,F]],.05);if(c.bl.filter(b=>b.dardo).length!==3)e.push('ráfaga: no salen tres dardos');
   c=monta('dardos','neuro',0,[[60,0,F]],7);const vn=c.en[0].venS;c=monta('dardos',null,0,[[60,0,F]],7);if(!(vn>c.en[0].venS*1.6))e.push('neurotoxina: no se acumula más');
   c=monta('dardos','rafaga',1,[[60,0,F],[80,20,F]],6,()=>{C.pl.hp=50});if(!(c.reventones>0)||!(c.pl.hp>50))e.push('sangre negra: no revienta o no cura');
   c=monta('mortero','incendio',0,[[70,0,F]],1.5);if(!(c.brasas||[]).length)e.push('racimo incendiario: no deja fuego');
   c=monta('mortero','saturacion',0,[[70,0,F]],.55);const ms=c.a2.mor.length;c=monta('mortero',null,0,[[70,0,F]],.55);if(!(ms>=c.a2.mor.length+4))e.push('fuego de saturación: '+ms+' bombas frente a '+c.a2.mor.length);
   c=monta('mortero','incendio',1,grupo,.03);if(c.a2.mor.filter(m=>m.grande).length!==3)e.push('artillería pesada: no hay salva de tres');
   c=monta('haz','partido',0,[[80,0,F],[0,80,F]],.6);if(!(c.en[0].hp<F&&c.en[1].hp<F))e.push('haz partido: no alcanza a dos');
   c=monta('haz','fusion',0,[[80,0,F]],3);if(!(c.pl.armas[0].rampa>3.9))e.push('haz de fusión: carga '+c.pl.armas[0].rampa);
   c=monta('haz','fusion',1,[[60,0,60],[84,8,F]],4);if(!c.hazBoom)e.push('rayo perpetuo: no estalla al matar');if(!Number.isFinite(c.en[c.en.length-1].hp))e.push('el haz da un daño que no es un número');
   c=monta('singu','gemela',0,[[100,0,F],[-100,0,F]],.05);if(c.a2.sin.length!==2)e.push('estrella doble: '+c.a2.sin.length);
   c=monta('singu','horizonte',1,[[60,0,1000]],1.1,()=>{C.en[0].hp=150});const tr0=c.engullidos||0;const sg=c.a2.sin[0];if(sg){bala(sg.x-c.pl.x,sg.y-c.pl.y);pasoCombate(1/60)}if(!tr0||!c.tragaN)e.push('agujero negro: engullidos '+tr0+', balas '+(c.tragaN||0));
   c=monta('torreta','bateria',0,[[120,0,F]],12);if(c.a2.tor.length<3)e.push('batería: solo '+c.a2.tor.length+' torretas');
   c=monta('torreta','pesada',1,[[120,0,F]],2);if(!c.a2.tor.length||!c.a2.tor.every(q=>q.vuela&&q.pesada&&Math.hypot(q.x-c.pl.x,q.y-c.pl.y)<50))e.push('escolta mecánica: no te sigue');
   c=monta('arpon','triple',0,[[150,0,F]],.05);if(c.bl.filter(b=>b.tira).length!==3)e.push('tres arpones: no salen tres');
   c=monta('arpon','ancla',0,[[60,0,F],[64,32,F]],.4);if(!c.anclas||!(c.en[1].hp<F)||!(c.en[0].x-c.pl.x<45))e.push('arpón de ancla: no golpea al llegar');
   c=monta('arpon','ancla',1,[[90,0,F],[112,3,F],[134,-2,F]],.6);if(!c.en.every((q,i)=>q.hp<F&&q.x-c.pl.x<[90,112,134][i]-20))e.push('arpón de leviatanes: no trae a los tres');
   c=monta('vapor','caldera',1,[[60,0,F]],.1);if(!(c.brasas||[]).some(b=>b.vapor))e.push('caldera: no deja vapor');const lb=c.bl.find(b=>b.limpia);if(!lb||!c.bl.some(b=>b.limpia&&b.vx*lb.vx+b.vy*lb.vy<0))e.push('válvula: no sale hacia atrás');else{c.eb=[{x:lb.x,y:lb.y,vx:0,vy:0,dmg:3,col:'#f00',life:3}];pasoCombate(1/60);if(!c.vapBalas)e.push('válvula: no borra balas')}
   /* los dos que no ganaban daño al subir de rango */
   for(const id of['espejorb','anilloglif']){const dd=t=>{C=null;P.cap.armas=[{id,t}];iniciarCombate({...combateDe('planeta',1),cuota:999,geiser:0,sinTerreno:1,dur:999},()=>{});C.en=[];C.spawn=1e9;const m=spawnEn('nodriza',CW/2+30,CH/2);m.hp=m.max=F;m.sp=0;m.dano=0;let mx=0;for(let i=0;i<90;i++){C.pl.x=CW/2;C.pl.y=CH/2;C.pl.hp=C.pl.max=9999;m.x=CW/2+30;m.y=CH/2;m.aturdido=1;const h=m.hp;C.cs.crit=0;pasoCombate(1/30);mx=Math.max(mx,h-m.hp)}return mx};if(!(dd(3)>dd(1)*1.8))e.push(id+' no gana daño con el rango')}
   /* la tienda nombra todas las armas que evolucionan con un objeto, y si llevas una, solo esa */
   C=null;P.campana='velo';P.cap.armas=[{id:'sable',t:1}];const n1=evoNota('polvora');if(!/Escopeta de clavos y Lanzaesquirlas/.test(n1))e.push('la tienda no nombra las dos armas: '+n1);P.cap.armas=[{id:'lanzaesq',t:1}];const n2=evoNota('polvora');if(!/Tu arma/.test(n2)||/Escopeta/.test(n2))e.push('la tienda no nombra la tuya: '+n2);
   P.campana='ojorojo';P.cap.armas=[{id:'sable',t:1}];if(!campanaGanada('velo')&&/Lanzaesquirlas/.test(evoNota('polvora')))e.push('nombra un arma que no puede salir');return e});
  afirmar(!r.length,r.join(' | '));return p},
 'terreno: los sólidos cierran el paso y paran las balas, los bidones revientan, los cristales devuelven y los jefes rompen':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{window.__sinTerreno=0;const e=[];LEG.fichas=new Proxy({},{get:()=>1});LEG.gritos=new Proxy({},{get:()=>9});
   /* montaje: en todos los escenarios a pie hay sólidos, ninguno tapa el centro ni las puertas */
   let total=0;for(const[t,s]of[['mercante',1],['base',2],['planeta',1],['planeta',3]])for(let i=0;i<6;i++){C=null;iniciarCombate(combateDe(t,s),()=>{});total+=C.sol.length;if(C.sol.length<2)e.push(t+': casi sin terreno ('+C.sol.length+')');for(const q of C.sol){if(q.tipo!=='mudo'&&Math.abs(q.x-CW/2)<q.w/2+20&&Math.abs(q.y-CH/2)<q.h/2+20)e.push('tapa el centro');if(C.cfg.modo==='A')for(const[a,c]of LOCKS)if(Math.abs(q.x-a)<q.w/2+20&&Math.abs(q.y-c)<q.h/2+20)e.push('tapa una puerta')}}
   C=null;iniciarCombate(combateDe('pecio',1),()=>{});if(C.sol.length)e.push('hay terreno en el espacio');
   const monta=()=>{C=null;P.trip=[];iniciarCombate({...combateDe('planeta',1),cuota:99,geiser:0},()=>{});C.en=[];C.spawn=1e9;C.memb=[];C.pl.hp=C.pl.max=9999;C.pl.armas=[];const s={tipo:'solido',forma:'roca',x:300,y:150,w:54,h:30,z:10,hp:1};C.sol=[s];return s};
   /* nadie que camine se queda dentro y los enemigos lo rodean */
   let s=monta();C.pl.x=300;C.pl.y=230;const en=spawnEn('bug',300,90);let dentro=0;for(let i=0;i<240;i++){C.pl.x=300;C.pl.y=230;pasoCombate(1/30);if(Math.abs(en.x-s.x)<s.w/2-2&&Math.abs(en.y+PIE-s.y)<s.h/2-2)dentro++}if(dentro>2)e.push('un enemigo atraviesa el sólido');if(Math.hypot(en.x-300,en.y-230)>70)e.push('el enemigo no lo rodea');
   s=monta();C.pl.x=300;C.pl.y=150;pasoCombate(1/30);if(Math.abs(C.pl.x-s.x)<s.w/2&&Math.abs(C.pl.y+PIE-s.y)<s.h/2)e.push('el capitán se queda dentro');
   /* balas de los dos bandos */
   s=monta();C.pl.x=300;C.pl.y=260;C.eb.push({x:300,y:60,vx:0,vy:150,dmg:5,col:'#ff4d6d',life:4});C.bl.push({x:300,y:230,vx:0,vy:-300,dmg:5,col:'#5cd4f0',life:2,perf:1,hit:[]});for(let i=0;i<30;i++)pasoCombate(1/30);if(C.eb.length||C.bl.length)e.push('las balas atraviesan el sólido');if(veo(300,60,300,260))e.push('ve a través del sólido');
   /* bidones en cadena */
   s=monta();C.sol=[{tipo:'bidon',x:200,y:150,w:13,h:12,z:8},{tipo:'bidon',x:240,y:150,w:13,h:12,z:8}];C.pl.x=500;C.pl.y=300;const v=spawnEn('nodriza',220,150);v.sp=0;const hp0=v.hp;C.bl.push({x:200,y:200,vx:0,vy:-300,dmg:1,col:'#fff',life:2,perf:1,hit:[]});for(let i=0;i<40;i++)pasoCombate(1/30);if(C.sol.length)e.push('los bidones no revientan en cadena');if(!(v.hp<hp0-10))e.push('los bidones no hacen daño');
   /* cristal: la bala enemiga vuelve como tuya */
   s=monta();s.tipo='cristal';C.pl.x=300;C.pl.y=300;C.eb.push({x:300,y:60,vx:0,vy:150,dmg:5,col:'#ff4d6d',life:4});let dev=0;for(let i=0;i<30;i++){pasoCombate(1/30);if(C.bl.some(q=>q.vy<0))dev=1}if(!dev)e.push('el cristal no devuelve la bala');
   /* un jefe lo rompe, y quien vuela pasa por encima */
   s=monta();const j=spawnEn('brasa',300,140);for(let i=0;i<5;i++)pasoCombate(1/30);if(C.sol.length)e.push('el jefe no rompe el sólido');
   s=monta();const d=spawnEn('dron',300,140);if(ENEM.dron.vuela){chocaEnemigo(d,C.pl,.03);if(d.y!==140)e.push('el que vuela choca')}
   /* membrana */
   s=monta();C.sol=[];C.memb=[{x:300,y:170,rx:50,ry:30,s:0}];C.pl.x=300;C.pl.y=160;if(!enMembrana(C.pl))e.push('no detecta la membrana');C=null;return e});
  afirmar(!r.length,[...new Set(r)].join(' | '));return p},
 'cuotas: la oleada se gana por bajas, los vivos pasan a la siguiente y la última no se gana esperando':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{const e=[];LEG.fichas=new Proxy({},{get:()=>1});LEG.gritos=new Proxy({},{get:()=>9});const paso=n=>{for(let i=0;i<n;i++)pasoCombate(1/30)};
   const empieza=t=>{C=null;P.trip=[];iniciarCombate(combateDe(t,1),()=>{});C.pl.hp=C.pl.max=9999;C.pl.armas=[];C.sol=[]};
   empieza('planeta');if(!(C.cuota>4))e.push('no hay cuota');paso(60);C.bajasOla=C.cuota;const b0=C.dr.length;paso(1);if(!(C.inter>0))e.push('la cuota no acaba la oleada');if(C.en.length)e.push('al cumplirla siguen los enemigos');if(!(C.dr.length>b0)||C.cuotas!==1)e.push('no hay premio');
   paso(90);if(C.ola!==2)e.push('no empieza la segunda oleada');paso(90);const vivos=C.en.length;C.timer=.01;paso(1);if(!vivos||C.en.length<vivos)e.push('sin tiempo, los vivos no pasan a la siguiente');if(C.cuotas!==1)e.push('premia sin cumplir la cuota');
   paso(60);if(C.ola!==3)e.push('no llega a la tercera');C.timer=.01;paso(30);if(C.estado!=='jugando')e.push('la última oleada se gana esperando');C.bajasOla=C.cuota;paso(1);if(C.estado!=='saliendo')e.push('la última no acaba al cumplir la cuota');
   /* salas: los vivos entran detrás de ti */
   empieza('mercante');paso(120);const n=C.en.length;C.timer=.01;paso(1);if(!C.puerta)e.push('no se abre la puerta');C.pl.x=CW/2;C.pl.y=34;paso(20);if(n&&!C.arrastre)e.push('los vivos no te siguen a la sala siguiente');paso(130);if(n&&C.arrastre)e.push('los que siguen no llegan a entrar');
   /* jefes y prólogo, sin cuota */
   C=null;iniciarCombate(combateDe('jefe',1),()=>{});if(C.cuota)e.push('los jefes tienen cuota');
   /* un jefe castiga a quien no se mueve */
   window.__sinMira=0;C.pl.hp=C.pl.max=1000;C.pl.armas=[];C.al=[];C.jefe.entra=0;C.jefe.x=80;C.jefe.y=80;let hubo=0;for(let i=0;i<200;i++){C.jefe.hp=C.jefe.max;pasoCombate(1/30);if(C.miras.length)hubo=1}if(!hubo)e.push('el jefe no castiga a quien se queda quieto');C=null;return e});
  afirmar(!r.length,r.join(' | '));return p},
 'objetivos: los cinco se montan, se cumplen y se cobran':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{window.__sinTerreno=0;const e=[];LEG.fichas=new Proxy({},{get:()=>1});LEG.gritos=new Proxy({},{get:()=>9});
   for(const k in OBJETIVOS)for(const m of OBJETIVOS[k].modos){window.__objetivo=k;C=null;const cfg=combateDe({A:'base',B:'pecio',C:'planeta'}[m],1);iniciarCombate(cfg,()=>{});if(!C.mis||C.mis.k!==k){e.push(k+'/'+m+': no se elige');continue}
    C.pl.hp=C.pl.max=99999;C.mis.sala=0;C.mis.ola=1;if(k==='bodega'){C.ola=cfg.oleadas;C.cuota=1;C.bajasOla=1}else C.cuota=9999;let vio=0;
    for(let i=0;i<30*80&&C.mis.est!=='hecha';i++){if(k!=='bodega')C.timer=20;C.pl.hp=99999;const M=C.mis;if(M.est==='activa'){if(!vio&&k!=='bodega'){vio=1;if(!textoMision())e.push(k+': no se lee en el contador')}
      if(k==='sabotear')C.en.filter(q=>q.E.deObj).slice(0,1).forEach(q=>q.hp=0);if(k==='cazar'&&M.e)M.e.hp=0;if(k==='rescatar'){C.pl.x=M.x;C.pl.y=M.y+12}if(C.prot)C.prot.hp=C.prot.max;if(C.extra){C.pl.x=C.extra.x;C.pl.y=C.extra.y}}
     if(C.estado!=='jugando'&&C.estado!=='saliendo'){C.estado='jugando'}pasoCombate(1/30)}
    if(C.mis.est!=='hecha')e.push(k+'/'+m+': no se cumple ('+C.mis.est+')');else if(!C.mis.premio)e.push(k+'/'+m+': no da premio')}
   /* en cuatro de cada diez combates o más no hay objetivo, y en los de jefe nunca */
   window.__objetivo=undefined;let n=0;for(let i=0;i<60;i++){C=null;iniciarCombate(combateDe('planeta',1),()=>{});if(C.mis)n++}if(n<15||n>45)e.push('no sale en la mitad de los combates: '+n+'/60');C=null;iniciarCombate(combateDe('jefe',1),()=>{});if(C.mis)e.push('un jefe trae objetivo');C=null;window.__objetivo='no';return e});
  afirmar(!r.length,r.join(' | '));return p},
 'nave en combate: posturas, una habilidad por estilo, experiencia y cartas de nave':async b=>{const p=await abrir(b);await partida(p);await combatir(p,"combateDe('pecio',1)");
  afirmar(await p.evaluate(()=>document.querySelectorAll('#hpos button').length===3),'no salen las tres posturas');await p.keyboard.press('e');await esperar(500);afirmar(await p.evaluate(()=>posturaK()==='defensa'),'la E no cambia de postura');await p.click('#hpos [data-v="huida"]');await esperar(200);afirmar(await p.evaluate(()=>posturaK()==='huida'&&document.querySelector('#hpos .on').dataset.v==='huida'),'no se cambia tocando');
  const r=await p.evaluate(()=>{const e=[];LEG.fichas=new Proxy({},{get:()=>1});LEG.gritos=new Proxy({},{get:()=>9});window.__auto=0;
   const monta=(id,post)=>{C=null;nuevaPartida('varo',id,{});prepararPartida();P.nave.up.escudo=2;P.nave.postura=post||'fuego';iniciarCombate({...combateDe('pecio',1),rocas:0},()=>{});C.en=[];C.spawn=1e9;C.ft=[];C.pl.max=C.pl.hp=1000;return C.pl};
   /* cada postura cambia lo suyo */
   const mide=k=>{const q=monta('mula',k);const en=spawnEn('fragata',CW/2,CH/2-120);en.hp=en.max=1e9;en.sp=0;en.cd=1e9;q.x=CW/2;q.y=CH/2+20;let n=0;const d0=disparo;window.disparo=function(...a){n++;return d0(...a)};for(let i=0;i<150;i++){C.spawn=9;C.timer=9;pasoCombate(1/30)}window.disparo=d0;const esc=q.shield;q.shield=0;q.inv=0;q.hp=1000;herirJugador(100,q.x,q.y);const dan=1000-q.hp;TECLAS.d=1;const x0=q.x;for(let i=0;i<20;i++)pasoCombate(1/30);TECLAS.d=0;return{n,esc,dan,vel:q.x-x0}};
   const F=mide('fuego'),D=mide('defensa'),H=mide('huida');if(!(F.n>D.n&&D.n>H.n))e.push('la cadencia no cambia: '+[F.n,D.n,H.n]);if(!(D.esc>H.esc&&H.esc>F.esc))e.push('el escudo no cambia: '+[F.esc,D.esc,H.esc].map(v=>v.toFixed(2)));if(!(D.dan<F.dan))e.push('Defensa no protege');if(!(H.vel>F.vel&&F.vel>D.vel))e.push('la velocidad no cambia: '+[F.vel,D.vel,H.vel].map(v=>v|0));
   /* habilidad de cada estilo: distinta y con efecto */
   const vistas=new Set();for(const id of['mula','ballena','cuervo','garza','samaritana','semilla','prisma','ballenavacio','arcap']){for(const mej of[0,1]){const q=monta(id);vistas.add(q.habK);if(mej)P.nave.chm=[MEJ_NAVE[q.habK].id];q.x=CW/2;q.y=CH/2;q.ang=0;q.hp=500;const L=[];for(let i=0;i<8;i++){const v=spawnEn('fragata',q.x+Math.cos(i*.785)*92,q.y+Math.sin(i*.785)*92);v.hp=v.max=1e6;v.sp=0;v.cd=1e9;v.dano=0;L.push(v)}C.cfg.sinDisparar=1;for(let i=0;i<10;i++)C.eb.push({x:q.x+90,y:q.y+(i-5)*6,vx:-120,vy:0,dmg:3,col:'#ff4d6d',life:4});C.pl.inv=9;usarHab(1,0);for(let i=0;i<120;i++){C.spawn=9;C.timer=9;pasoCombate(1/30)}
     const dano=L.reduce((a,v)=>a+v.max-v.hp,0);if(!(dano>8))e.push(id+' · '+q.habK+(mej?' mejorada':'')+': sin efecto')}}
   if(vistas.size!==9)e.push('hay estilos con la misma habilidad: '+[...vistas]);
   /* experiencia y cartas */
   monta('mula');const n0=P.nave.nivel||1;for(let i=0;i<xpNaveCap(1);i++)recoger({tipo:'repuestos',v:1,x:0,y:0});if(P.nave.nivel!==n0+1||C.nivPend!==1)e.push('el botín no sube de nivel la nave');C.nivPend=0;
   for(const c of[...CARTAS_NAVE,...NAVE_HAB_GEN.map(q=>({...q,una:1})),{...MEJ_NAVE.andanada,una:1}])aplicarCartaNave(c);if(cascoMax(P)!==40+45+12)e.push('los mamparos no suman casco: '+cascoMax(P));for(let i=0;i<40;i++)if(cartasNave().some(c=>c.una))e.push('repite una carta única');
   for(let i=0;i<200;i++){if(i%40===0)spawnEn('caza',CW/2+60,CH/2);C.timer=9;pasoCombate(1/30)}const m=resumenCartasNave();if(!m.includes('Cañón calibrado'))e.push('la nave no enseña sus cartas');
   C=null;return e});afirmar(!r.length,[...new Set(r)].join(' | '));return p},
 'carta: dos rutas, pistas, condiciones de combate y moral':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{const e=[];LEG.fichas=new Proxy({},{get:()=>1});LEG.gritos=new Proxy({},{get:()=>9});let una=0,con=0,com=0,n=0;
   for(const c of Object.keys(CAMP_DATOS)){if(!CAMPANAS.some(q=>q.id===c))continue;nuevaPartida('varo','mula',{campana:c});for(let s=1;s<=numSectores();s++)for(let k=0;k<12;k++){P.sector=s;const M=generarSector(s);for(const q of M.nodos){if(COND_TIPOS[q.tipo]){com++;if(q.cond){con++;if(!CONDICIONES[q.cond].modos.includes(COND_TIPOS[q.tipo]))e.push(q.cond+' no vale en '+q.tipo)}}else if(q.cond)e.push(q.tipo+' trae condición');if(q.col<6){n++;if(new Set(M.enl.filter(l=>l[0]===q.id).map(l=>l[1])).size<2)una++}}}}
   if(una)e.push(una+' de '+n+' destinos con una sola salida');if(con/com<.2||con/com>.45)e.push('condiciones fuera de lo previsto: '+(con/com).toFixed(2));
   nuevaPartida('varo','mula',{});prepararPartida();irMapa();const L=pistasMapa();if(!L.length||L.some(q=>q.col>2||conocido(q)))e.push('las pistas no son las dos columnas siguientes');for(const t in TIPOS)if(!GLIFO[catNodo(t)]&&t!=='jefe')e.push('sin pista: '+t);
   /* cada condición se nota en su combate y se cobra */
   const rec=()=>JSON.stringify(P.rec);for(const k in CONDICIONES){const Q=CONDICIONES[k],t={A:'mercante',B:'pecio'}[Q.modos[0]];C=null;window.__sinTerreno=0;const cfg=aplicaCondicion(combateDe(t,2),k);if(cfg.cond!==k){e.push(k+': no se aplica');continue}iniciarCombate(cfg,()=>{});
    if(k==='oscuras'&&!oscuroEnj())e.push('no está a oscuras');if(k==='minado'&&C.en.filter(q=>q.k==='mina').length<5)e.push('no hay minas');if(k==='polvorin'&&C.sol.filter(q=>q.tipo==='bidon').length<4)e.push('no hay bidones: '+C.sol.filter(q=>q.tipo==='bidon').length);
    if(k==='iones'){P.nave.up.escudo=3;C.pl.shield=0;for(let i=0;i<200;i++){C.pl.hp=9e3;pasoCombate(1/30)}if(C.pl.shield>0)e.push('el escudo carga en la tormenta')}
    if(k==='alerta'){const a=spawnEn('pir',50,50).sp;C.cfg.prisa=0;const z=spawnEn('pir',50,50).sp;if(!(a>z*1.1))e.push('en alerta no corren más')}
    if(k==='guardia'&&!(cfg.elites>.1))e.push('sin guardia de élite');if(['oscuras','llena','iones','polvorin'].includes(k)?!(cfg.mult>1.2):!cfg.premio)e.push(k+' no paga más');
    if(cfg.premio){const q=Object.keys(cfg.premio)[0],a=P.rec[q];C.estado='jugando';C.dr=[];C.botin={cr:0,repuestos:0,artefactos:0};C.fin=()=>{};terminar(true);if(!(P.rec[q]>=a+cfg.premio[q]*.8))e.push(k+': no se cobra el premio')}}
   /* moral */
   if(moralDano({moral:80})!==1.1||moralDano({moral:50})!==1||moralDano({moral:20})!==.9)e.push('la moral no mueve el daño');C=null;return e});
  afirmar(!r.length,[...new Set(r)].join(' | '));await p.evaluate(()=>{window.__sinTerreno=1;C=null;cerrarModales();irMapa();const w=P.mapa.nodos[vecinos(P.nodo)[0]];w.tipo='mercante';w.cond='llena';mapaSel=w.id;pintarMapa()});await esperar(200);
  afirmar(await p.evaluate(()=>document.querySelector('.lado-mapa .cond').textContent.includes('Bodega llena')),'la condición no se ve en la carta');return p},
 'prólogo J1: la huida a pie avanza paso a paso, espera al jugador y no deja morir':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;LEG.prologo=1;nuevaPartida('varo','mula',{});prepararPartida();cerrarModales();window.__r=null;window.__pasos=[];
   window.sim=(cond,s)=>{let n=0;while(C&&!cond()&&n++<s*30){pasoCombate(1/30);const q=C&&C.pj&&C.pj.paso;if(q!=null&&__pasos[__pasos.length-1]!==q)__pasos.push(q)}return!!(C&&cond())};
   PROLOGO_J.jugar(PROLOGO_J.J1,r=>{window.__r=r})});
  afirmar(await p.evaluate(()=>C&&C.pj&&C.pj.tramo==='j1'&&C.al.length===2&&C.al.every(a=>a.guion)&&C.fondoK.startsWith('pj|bodegaG')),'J1 no empieza en la bodega con los dos tripulantes');
  /* paso 1: si el jugador no se mueve, nada avanza y no entra nadie */
  afirmar(await p.evaluate(()=>{sim(()=>C.pj.paso>=1,4);sim(()=>false,6);return C.pj.paso===1&&!C.en.length&&C.pj.boc&&C.pj.boc.k==='mueve'}),'el paso de moverse avanza solo, o no sale su aviso');
  /* con el piloto automático: disparar, botín y subida de nivel justo al final del paso 4 */
  afirmar(await p.evaluate(()=>{window.__auto=true;return sim(()=>C.pj.paso>=4,60)}),'no se llega al paso de subir de nivel');
  afirmar(await p.evaluate(()=>P.cap.nivel===1),'el capitán sube de nivel antes de tiempo');
  afirmar(await p.evaluate(()=>sim(()=>C.pj.paso>=5,90)&&P.cap.nivel===2),'el nivel no sube al recoger el botín del paso 4');
  afirmar(await p.evaluate(()=>sim(()=>C.pj.paso>=6&&C.trans<=0,40)&&C.fondoK.startsWith('pj|muelle')&&!!C.limite),'no se cruza la compuerta hasta el muelle');
  /* paso 7: el bruto espera a la habilidad; sin usarla, el contador no baja de 6 */
  /* (todo en la misma llamada: entre dos llamadas el juego sigue corriendo y el piloto automático usaría la habilidad) */
  afirmar(await p.evaluate(()=>{if(!sim(()=>C.pj.paso===7&&C.pj.avB,60))return false;window.__auto=false;C.pl.hp=C.pl.max;sim(()=>false,22);if(!(C.pj.paso===7&&C.pj.cuenta>=6&&C.pj.bruto&&C.pj.bruto.hp>0&&C.pl.hp>=1))return'sin';
   const b=C.pj.bruto;C.pl.hab=0;pedirHabilidad();sim(()=>C.pj.paso>=8,3);return C.pj.paso>=8&&b.hp<=b.max*.5+.01?true:'hab'})===true,'el paso del bruto se supera sin usar la habilidad, o la habilidad no lo deja a media vida');
  /* no se puede morir: con la vida en 1, un tripulante te levanta */
  afirmar(await p.evaluate(()=>{C.pl.inv=0;C.pj.resc=0;herirJugador(9999,C.pl.x,C.pl.y);const v=C.pl.hp;sim(()=>C.pl.hp>1,1);return v===1&&C.pl.hp>1&&C.pj.boc&&C.pj.boc.k==='tengo'&&!C.muerte}),'la vida baja de 1 o nadie te levanta');
  await p.evaluate(()=>{window.__auto=true;sim(()=>C.estado==='fin',90)});await esperar(700);
  const r=await p.evaluate(()=>({r:__r&&{v:__r.victoria,cr:__r.botin.cr},pasos:__pasos.join(','),niv:P.cap.nivel,C:!!C}));
  afirmar(r.r&&r.r.v&&!r.C,'J1 no termina al cruzar la escotilla: '+JSON.stringify(r));afirmar(r.pasos==='0,1,2,3,4,5,6,6.5,7,8,9','los pasos de J1 no salen en orden: '+r.pasos);
  afirmar(r.niv===2&&r.r.cr>0,'J1 debe acabar en nivel 2 y con botín: '+JSON.stringify(r));
  await p.evaluate(()=>{window.__auto=false});return p},

 'prólogo J2: la huida con la nave enseña a pilotar, el escudo y la chatarra, y acaba en el salto':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=false;LEG.prologo=1;nuevaPartida('varo','mula',{});prepararPartida();cerrarModales();window.__r=null;window.__pasos=[];
   window.sim=(cond,s)=>{let n=0;while(C&&!cond()&&n++<s*30){pasoCombate(1/30);const q=C&&C.pj&&C.pj.paso;if(q!=null&&__pasos[__pasos.length-1]!==q)__pasos.push(q)}return!!(C&&cond())};
   PROLOGO_J.jugar(PROLOGO_J.J2,r=>{window.__r=r})});
  afirmar(await p.evaluate(()=>C&&C.ship&&C.pj&&C.pj.tramo==='j2'&&!C.ft.length&&C.fondoK.startsWith('pj|espacio')),'J2 no empieza en el espacio');
  /* paso 1: quieto no se esquiva nada; el perseguidor queda fuera del alcance de los cañones */
  afirmar(await p.evaluate(()=>{sim(()=>C.pj.paso>=1,4);sim(()=>false,9);return C.pj.paso===1&&C.pj.S&&C.pj.S.hp===C.pj.S.max&&C.pl.hp<C.pl.max}),'el paso de pilotar avanza sin esquivar la ráfaga');
  afirmar(await p.evaluate(()=>{let ok=0;for(let k=0;k<12&&!ok;k++){TECLAS.d=k%2?0:1;TECLAS.a=k%2?1:0;ok=sim(()=>C.pj.paso>=2,2.5)}TECLAS.d=TECLAS.a=0;return ok}),'esquivar la ráfaga moviéndose no supera el paso');
  afirmar(await p.evaluate(()=>{window.__auto=true;return sim(()=>C.pj.paso>=3,40)}),'no cae el primer caza');
  /* paso 3: el escudo se enciende, un disparo lo apaga y vuelve a cargarse */
  afirmar(await p.evaluate(()=>sim(()=>C.pj.escF===2,6)&&C.pl.shield>=1),'el escudo no se enciende');
  afirmar(await p.evaluate(()=>{const hp=C.pl.hp;return sim(()=>C.pj.escF===3,30)&&C.pl.shield<1&&C.pl.hp>=hp-.01}),'ningún disparo apaga el escudo, o el escudo no para el golpe');
  afirmar(await p.evaluate(()=>sim(()=>C.pj.paso>=4,20)&&C.pl.shield>=1),'el escudo no vuelve a cargarse');
  afirmar(await p.evaluate(()=>C.dr.some(d=>d.tipo==='repuestos')&&sim(()=>C.pj.paso>=5,40)&&C.botin.repuestos>0),'no se recoge la chatarra');
  /* no se puede perder */
  afirmar(await p.evaluate(()=>{C.pl.inv=0;C.pl.shield=0;C.pj.resc=0;herirJugador(9999,C.pl.x,C.pl.y);const v=C.pl.hp;sim(()=>C.pl.hp>1,1);return v===1&&C.pl.hp>1&&!C.muerte}),'el casco baja de 1 o nadie lo repara');
  await p.evaluate(()=>sim(()=>C.estado==='fin',40));await esperar(700);
  const r=await p.evaluate(()=>({r:__r&&{v:__r.victoria,ch:__r.botin.repuestos},pasos:__pasos.join(','),C:!!C}));
  afirmar(r.r&&r.r.v&&!r.C&&r.r.ch>0,'J2 no termina con el salto: '+JSON.stringify(r));afirmar(r.pasos==='0,1,2,3,4,5,6','los pasos de J2 no salen en orden: '+r.pasos);
  await p.evaluate(()=>{window.__auto=false});return p},

 'láminas: cada estación tiene su tendero, cada evento su escena, y todo cabe en ordenador y en móvil':async b=>{const fs=require('fs');let p;
  for(const disp of[null,devices['iPhone SE landscape']]){p=await abrir(b,disp||undefined);
   const r=await p.evaluate(async()=>{const mal=[],imgs=new Set(),fuera=(q,donde)=>{const J=document.getElementById('juego').getBoundingClientRect();for(const e of document.querySelectorAll(q)){const c=e.getBoundingClientRect(),d=e.closest('.cuerpo'),rueda=d&&d.scrollHeight>d.clientHeight+2/* lo que sigue más abajo en una lista que se desplaza no está fuera */;if(c.width&&(c.right>J.right+2||c.left<J.left-2||c.bottom>J.bottom+2&&!rueda))mal.push(donde+': se sale '+(e.className||e.tagName))}};
    for(const camp of Object.keys(ESTACIONES)){cerrarModales();OPC.consejos=false;LEG.prologo=1;nuevaPartida('varo','mula',{campana:camp});prepararPartida();P.rec.cr=9999;const n=P.mapa.nodos[0],dichos=new Set();n.tipo='estacion';
     for(const t of['mer','sum','con','ctr','ven']){irEstacion(n,t);const q=document.querySelector('.est-dice p');dichos.add(q&&q.textContent);fuera('.est-lam,.est-dice,.vista.est .tabs button,.vista.est .fila button',camp+' '+t);const c=document.querySelector('.vista.est .cuerpo');if(c.scrollWidth>c.clientWidth+2)mal.push(camp+' '+t+': el género se sale a lo ancho')}
     if(dichos.size<5||dichos.has('undefined')||dichos.has(null))mal.push(camp+': el tendero repite frase o no habla');imgs.add(ESTACIONES[camp].img);
     irEstacion(n,'mer');const b0=document.querySelector('[data-a="comprar"]:not([disabled])');b0.click();const alCom=document.querySelector('.est-dice p');if(alCom&&!ESTACIONES[camp].compra.includes(alCom.textContent)&&!document.querySelector('.modal'))mal.push(camp+': al comprar no dice nada')}
    cerrarModales();irNegro({id:3,tipo:'negro'});imgs.add('est_negro');if(!document.querySelector('.est-dice'))mal.push('el mercado negro no tiene tendero');
    for(const e of EVENTOS){cerrarModales();P.campana=e.camp||'ojorojo';P.trip=Object.keys(ROLES).map((r,i)=>({...nuevoTrip(P,Object.keys(TRIPS).find(k=>TRIPS[k].rol===r),60)}));irMapa();
     if(!ESCENA_EV[e.id]){mal.push(e.id+': sin escena');continue}imgs.add('ev_'+ESCENA_EV[e.id]);if(CARA_EV[e.id]&&!(caraEv(e.id)||[])[1])mal.push(e.id+': el retrato no sale');
     abrirEvento({ev:e.id});const m=document.querySelector('.modal.evento');if(!m){mal.push(e.id+': no sale la maqueta de evento');continue}fuera('.modal.evento,.modal.evento button',e.id);const T=m.querySelector('.ev-txt');if(T.scrollWidth>T.clientWidth+2)mal.push(e.id+': el texto se sale')}
    cerrarModales();for(const k of['leviatan','enjambre','velo','arca'])for(const q of['caza_','caza2_'])if(!spr[q+k])mal.push('falta el caza '+q+k);
    irNueva(1);if(!document.querySelector('.cap-equipo .hab b')||document.querySelectorAll('.cap-barra').length!==2)mal.push('la ficha del capitán no enseña su habilidad o sus atributos');
    for(const c of Object.keys(CAPITANES)){selCap=c;irNueva(1);const E=document.querySelector('.expediente .crt');if(E.scrollHeight>E.clientHeight+2)mal.push(c+': su ficha no cabe ('+E.scrollHeight+' de '+E.clientHeight+')')}selCap='varo';
    return{mal,imgs:[...imgs]}});
   afirmar(!r.mal.length,(disp?'móvil: ':'')+r.mal.slice(0,4).join(' | '));const faltan=r.imgs.filter(k=>!fs.existsSync(path.join(__dirname,'..','juego','img',k+'.webp')));afirmar(!faltan.length,'faltan láminas: '+faltan.join(', '));
   if(!disp)await p.cerrar()}
  return p},

 'controles: teclas que se cambian, mando en menús, carta y combate, y foco con las flechas':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{cerrarModales();OPC.consejos=false;LEG.prologo=1;irOpciones(irTitulo)});await p.click('[data-a="ctl"]');
  /* cambiar la habilidad a la F; la E, que era de la postura, pasa a la derecha y se intercambian */
  await p.click('[data-a="cambia"][data-v="hab"]');await p.keyboard.press('f');await p.click('[data-a="cambia"][data-v="der"]');await p.keyboard.press('e');
  afirmar(await p.evaluate(()=>teclaDe('hab')==='f'&&teclaDe('der')==='e'&&teclaDe('post')==='d'&&JSON.parse(localStorage.getItem('cv_opciones_v1')).teclas.hab==='f'),'las teclas no se cambian, no se intercambian o no se guardan');
  await p.click('[data-a="cambia"][data-v="pulso"]');await p.keyboard.press('Escape');afirmar(await p.evaluate(()=>!ESPERA_T&&!!document.querySelector('.controles')),'Esc no cancela la espera de una tecla');
  const luchar=()=>p.evaluate(()=>{cerrarModales();C=null;nuevaPartida('varo','mula',{});prepararPartida();LEG.fichas=new Proxy({},{get:()=>1});combatir({modo:'A',sector:1,dur:999,oleadas:1,titulo:'P'},()=>{});C.en=[];C.sol=[];C.spawn=9999;C.rocks=[]});
  await luchar();await p.evaluate(()=>{HABPED=0;window.__x=C.pl.x});/* con la tecla apretada hasta que se mueva: con el ordenador cargado, en un rato fijo puede no dar tiempo a dibujar ni tres cuadros */await p.keyboard.down('e');const mov=await p.waitForFunction(()=>C.pl.x>window.__x+8,null,{timeout:4000}).catch(()=>0);await p.keyboard.up('e');
  afirmar(mov,'la tecla nueva de la derecha no mueve');await p.keyboard.down('ArrowLeft');const izq=await p.waitForFunction(()=>C.pl.x<window.__x+4,null,{timeout:4000}).catch(()=>0);await p.keyboard.up('ArrowLeft');afirmar(izq,'las flechas dejan de mover');
  afirmar(await p.evaluate(()=>/F/.test(document.querySelector('#hhab b').textContent)),'el botón de la habilidad no enseña su tecla nueva');
  await p.evaluate(()=>{HABPED=0;C.pl.hab=0;window.__h=0;const o=pedirHabilidad;pedirHabilidad=()=>{window.__h++;o()}});await p.keyboard.press('f');await p.keyboard.press(' ');
  afirmar(await p.evaluate(()=>window.__h===1),'la F no usa la habilidad (o el espacio la sigue usando): '+await p.evaluate(()=>window.__h));
  /* el mando, simulado: 17 botones y 4 ejes, como el estándar */
  await p.evaluate(()=>{delete OPC.teclas;guardarOpc();window.__g={id:'prueba',connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};navigator.getGamepads=()=>[window.__g];
   /* pulsa y suelta contando también cuadros: con la máquina cargada, uno puede durar más que la pulsación y el juego no la vería */
   const pasa=async ms=>{await new Promise(r=>setTimeout(r,ms));for(let k=0;k<2;k++)await new Promise(r=>requestAnimationFrame(r))};window.pulsa=async(i,ms=90)=>{__g.buttons[i].pressed=true;await pasa(ms);__g.buttons[i].pressed=false;await pasa(70)}});
  await esperar(700);/* que acabe la embestida */await p.evaluate(()=>{window.__x=C.pl.x;__g.axes[0]=1});await esperar(400);await p.evaluate(()=>{__g.axes[0]=0});
  afirmar(await p.evaluate(()=>C.pl.x>window.__x+8&&PAD.on),'la palanca no mueve al capitán');const h0=await p.evaluate(()=>window.__h);await p.evaluate(()=>pulsa(0));afirmar(await p.evaluate(()=>window.__h)===h0+1,'la A no usa la habilidad');
  afirmar(await p.evaluate(()=>document.querySelector('#hhab b').textContent==='A'),'con el mando, el botón no dice A');
  await p.evaluate(()=>pulsa(9));afirmar(await p.evaluate(()=>C.estado==='pausa'),'Start no pausa');await p.evaluate(()=>pulsa(1));afirmar(await p.evaluate(()=>C.estado==='jugando'),'B no cierra la pausa');
  /* postura con RB en un combate de naves */
  await p.evaluate(()=>{C=null;combatir({modo:'B',sector:1,dur:999,oleadas:1,titulo:'P'},()=>{});C.en=[];C.spawn=9999});await p.evaluate(()=>pulsa(5));afirmar(await p.evaluate(()=>posturaK()==='defensa'),'RB no cambia de postura');
  /* menús: del título a la carta solo con la cruceta, y elegir destino */
  await p.evaluate(()=>{C=null;borrarPartida();irTitulo()});await esperar(120);await p.evaluate(()=>pulsa(0));await esperar(120);
  afirmar(await p.evaluate(()=>!!document.querySelector('.expediente')),'con la A no se empieza una partida nueva');
  const f0=await p.evaluate(()=>document.activeElement.dataset.v||document.activeElement.dataset.a);await p.evaluate(()=>pulsa(12));const f1=await p.evaluate(()=>document.activeElement.dataset.v||document.activeElement.dataset.a);afirmar(f0!==f1&&f1,'la cruceta no mueve el foco: '+f0+' → '+f1);
  await p.evaluate(()=>{nuevaPartida('varo','mula',{});prepararPartida();irMapa()});await esperar(100);await p.evaluate(()=>pulsa(13));afirmar(await p.evaluate(()=>mapaSel!=null&&vecinos(P.nodo).includes(mapaSel)),'la cruceta no elige destino en la carta');
  const s0=await p.evaluate(()=>mapaSel);await p.evaluate(()=>pulsa(13));if(await p.evaluate(()=>vecinos(P.nodo).length>1))afirmar(await p.evaluate(()=>mapaSel)!==s0,'la cruceta no pasa al destino siguiente');
  await p.evaluate(()=>{const n=P.mapa.nodos[0];n.tipo='estacion';irEstacion(n,'mer')});await p.evaluate(()=>pulsa(5));afirmar(await p.evaluate(()=>tabEst==='sum'),'RB no cambia de pestaña');
  /* las flechas del teclado mueven el foco igual */
  await p.evaluate(()=>{window.__g.connected=false;navigator.getGamepads=()=>[];irTitulo()});await esperar(80);await p.keyboard.press('ArrowDown');const a=await p.evaluate(()=>document.activeElement.dataset.a);await p.keyboard.press('ArrowDown');const c=await p.evaluate(()=>document.activeElement.dataset.a);afirmar(a&&c&&a!==c,'las flechas no mueven el foco: '+a+' → '+c);
  return p},

 'móvil alargado: los controles van en las bandas, y al revés para zurdos':async b=>{let p=await abrir(b,{...devices['Pixel 7 landscape'],viewport:{width:915,height:412}});
  await p.evaluate(()=>{OPC.consejos=false;LEG.prologo=1;LEG.fichas=new Proxy({},{get:()=>1});nuevaPartida('varo','mula',{});prepararPartida();combatir({modo:'B',sector:1,dur:999,oleadas:1,titulo:'P'},()=>{});C.en=[];C.spawn=9999});await esperar(400);
  const m=await p.evaluate(()=>{const J=JUEGO.getBoundingClientRect(),r=q=>{const c=document.querySelector(q).getBoundingClientRect();return[c.left,c.top,c.right,c.bottom,c.width,c.height]};return{J:[J.left,J.right],hab:r('.bn-hab'),pausa:r('.bn-pausa'),post:[...document.querySelectorAll('.bn-p')].map(e=>{const c=e.getBoundingClientRect();return[c.left,c.height]}),dentro:getComputedStyle(document.querySelector('#hhab')).display,W:innerWidth,H:innerHeight}});
  afirmar(m.hab[0]>=m.J[1]-1&&m.hab[2]<=m.W&&m.hab[4]>=52&&m.pausa[2]<=m.J[0]+1&&m.post.length===3&&m.post.every(q=>q[0]>=m.J[1]-1&&q[1]>=40)&&m.dentro==='none','los controles no están en las bandas o son pequeños: '+JSON.stringify(m));
  await p.evaluate(()=>{window.__h=0;pedirHabilidad=()=>{window.__h++}});await p.touchscreen.tap((m.hab[0]+m.hab[2])/2,(m.hab[1]+m.hab[3])/2);afirmar(await p.evaluate(()=>window.__h===1),'el botón de la banda no usa la habilidad');
  /* la palanca: se apoya el dedo en la banda izquierda y se arrastra */
  const mv=await p.evaluate(async()=>{const B=document.getElementById('banda-i'),x0=C.pl.x;B.setPointerCapture=()=>{};const ev=(t,x,y)=>B.dispatchEvent(new PointerEvent(t,{pointerId:7,pointerType:'touch',clientX:x,clientY:y,bubbles:true}));ev('pointerdown',40,300);ev('pointermove',90,300);await new Promise(r=>setTimeout(r,450));const x1=C.pl.x;ev('pointerup',90,300);return[x0,x1,!!JOY]});
  afirmar(mv[1]>mv[0]+8&&!mv[2],'la palanca de la banda no mueve la nave: '+mv);
  await p.touchscreen.tap(m.pausa[0]+m.pausa[4]/2,m.pausa[1]+m.pausa[5]/2);afirmar(await p.evaluate(()=>C.estado==='pausa'),'la pausa de la banda no pausa');
  await p.evaluate(()=>{OPC.zurdo=true;aplicaOpc()});afirmar(await p.evaluate(()=>document.querySelector('.bn-hab').getBoundingClientRect().right<=JUEGO.getBoundingClientRect().left+1),'la opción para zurdos no cambia los lados');
  await p.evaluate(()=>{OPC.zurdo=false;OPC.bandas=false;aplicaOpc()});afirmar(await p.evaluate(()=>getComputedStyle(document.getElementById('banda-d')).display==='none'&&getComputedStyle(document.querySelector('#hhab')).display!=='none'),'al quitar las bandas no vuelven los controles a la imagen');
  await p.evaluate(()=>{cerrarModales();C=null;irTitulo()});await p.cerrar();
  p=await abrir(b,devices['iPhone SE landscape']);afirmar(await p.evaluate(()=>{mideBandas();return!document.body.classList.contains('bandas')}),'en una pantalla sin franjas salen las bandas');return p},

 'dificultad: tres niveles, mismos trofeos, y las marcas solo en Capitán':async b=>{const p=await abrir(b);
  const r=await p.evaluate(()=>{const mal=[],mide=d=>{cerrarModales();C=null;nuevaPartida('varo','mula',{dif:d,marca:2});prepararPartida();LEG.fichas=new Proxy({},{get:()=>1});P.sector=1;combatir({modo:'A',sector:1,dur:60,oleadas:2,titulo:'P'},()=>{});C.en=[];C.spawn=9999;const e=escala(),c=C.cuota,m=P.marca;P.marca=0;const a=(()=>{const k=Math.random;Math.random=()=>.5;const v=avancePersecucion();Math.random=k;return v})();P.marca=m;return{v:e.v,d:e.d,c,m,a}};
   OPC.consejos=false;LEG.prologo=1;LEG.marcaMax=3;const g=mide('grumete'),m=mide('marinero'),c=mide('capitan');
   if(!(g.v<m.v&&m.v<c.v&&g.d<m.d&&m.d<c.d&&g.c<m.c&&m.c<c.c&&g.a<=m.a&&m.a<=c.a&&g.a<c.a))mal.push('los niveles no van de menos a más: '+JSON.stringify([g,m,c]));if(g.m||m.m||c.m!==2)mal.push('las marcas no son solo de Capitán: '+[g.m,m.m,c.m]);
   /* en Grumete te levantas una vez por sector, y a la siguiente caes */
   mide('grumete');C.pl.inv=0;herirJugador(9999,C.pl.x,C.pl.y);if(C.muerte||C.pl.hp<=1)mal.push('en Grumete no te levantas');C.pl.inv=0;herirJugador(9999,C.pl.x,C.pl.y);if(!C.muerte)mal.push('en Grumete te levantas siempre');
   mide('marinero');C.pl.inv=0;herirJugador(9999,C.pl.x,C.pl.y);if(!C.muerte)mal.push('en Marinero te levantas');
   /* la marca nueva solo se gana en Capitán */
   LEG.marcaMax=0;mide('grumete');P.sector=3;legadoFin(true,10);if(LEG.marcaMax)mal.push('Grumete desbloquea marcas');mide('capitan');P.sector=3;legadoFin(true,10);if(LEG.marcaMax!==1)mal.push('Capitán no desbloquea la marca');
   const t0=trofeos();ganaTrofeos(3);if(trofeos()!==t0+3)mal.push('trofeos');
   C=null;LEG.dif=null;LEG.rec.partidas=0;if(difElegida()!=='marinero')mal.push('quien empieza no empieza en Marinero');LEG.rec.partidas=4;if(difElegida()!=='capitan')mal.push('quien ya jugaba no sigue en Capitán');
   irNueva(1);const bt=[...document.querySelectorAll('.btn-dif')];if(bt.length!==3)mal.push('no se elige la dificultad');else{bt[0].click();if(LEG.dif!=='grumete'||!document.querySelector('.btn-dif.on[data-v=grumete]'))mal.push('elegir Grumete no hace nada')}
   nuevaPartida('varo','mula',{dif:'marinero'});prepararPartida();irMapa();menuPausa();const q=document.querySelector('[data-a=difi]');if(!q)mal.push('el menú no deja bajar la dificultad');else{q.click();if(!document.querySelector('.btn-dif[data-v=capitan]').disabled)mal.push('deja subir la dificultad');document.querySelector('.btn-dif[data-v=grumete]').click();if(P.dif!=='grumete')mal.push('no baja la dificultad')}
   return mal});afirmar(!r.length,r.join(' | '));return p},

 'aplicación: se instala y arranca sin conexión':async b=>{const fs=require('fs'),RAIZJ=path.join(__dirname,'..','juego'),sv=await servir();
  const ctx=await b.newContext({viewport:{width:1280,height:720}}),p=await ctx.newPage(),errores=[];p.on('pageerror',e=>errores.push(e.message));p.errores=errores;p.cerrar=async()=>{await ctx.close();sv.cierra()};ULTIMA=p;const url=sv.url;
  await p.goto(url);await p.waitForFunction(()=>typeof escena!=='undefined'&&!!document.querySelector('[data-a="nueva"]'),null,{timeout:30000});
  await p.evaluate(()=>navigator.serviceWorker.ready);const g=await p.evaluate(async()=>{const k=(await caches.keys()).find(q=>q==='leviatan-'+VERSION+'-es'),c=k&&await caches.open(k),u=c?(await c.keys()).map(q=>q.url):[];const m=await(await fetch('manifest.webmanifest')).json(),ic=await Promise.all(m.icons.map(i=>fetch(i.src).then(r=>r.ok)));return{k,n:u.length,js:document.querySelectorAll('script[src]').length,fu:u.filter(q=>/woff2/.test(q)).length,ic:ic.every(Boolean),ori:m.orientation}});
  afirmar(g.k&&g.n>g.js&&g.fu>=3&&g.ic&&g.ori==='landscape','lo guardado no está completo: '+JSON.stringify(g));
  await ctx.setOffline(true);await p.reload();await p.waitForFunction(()=>typeof escena!=='undefined'&&!!document.querySelector('[data-a="nueva"]'),null,{timeout:30000});
  await p.evaluate(()=>{OPC.consejos=false;LEG.prologo=1;nuevaPartida('varo','mula',{});prepararPartida();irMapa()});afirmar(await p.evaluate(()=>escena==='mapa'),'sin conexión no se llega a la carta');
  /* sin conexión no se cambia de idioma: el otro no está guardado y el juego no volvería a abrirse */
  await p.evaluate(()=>ponIdioma('en'));await esperar(400);afirmar(await p.evaluate(()=>IDIOMA==='es'&&localStorage.getItem('cv_idioma')!=='en'&&/idioma/.test(document.body.textContent)),'sin conexión se cambia de idioma');await ctx.setOffline(false);
  /* el texto grande que se publica es el que sale de los estilos de ahora */
  afirmar(fs.readFileSync(path.join(RAIZJ,'css','texto-grande.css'),'utf8')===require('../herramientas/texto-grande.js')(),'css/texto-grande.css no está al día: node herramientas/texto-grande.js');return p},

 'prólogo: la primera partida entra directa, y el botón de saltar sale ya jugando':async b=>{const p=await abrirWeb(b);
  /* el reto del día, cerrado hasta pasar por aquí: no lleva a la tabla, dice por qué y ofrece empezar */
  const cerr=()=>p.evaluate(()=>{const q=document.querySelector('#inicio [data-a="reto"]');return q.classList.contains('cerr')+' '+q.textContent});afirmar(await cerr()==='true Reto del díaAntes, el tutorial','a quien no ha jugado se le ofrece el reto: '+await cerr());
  await p.click('[data-a="reto"]');afirmar(await p.isVisible('.capa [data-a="tuto"]')&&!await p.$('.reto'),'el reto cerrado no explica por qué');await p.click('[data-a="luego"]');afirmar(!await p.$('.capa'),'«Ahora no» no cierra el aviso');
  await p.evaluate(()=>{OPC.dialogos=false;OPC.consejos=false;guardarOpc();LEG.prologo=0});await p.click('[data-a="reto"]');await p.click('[data-a="tuto"]');await p.click('[data-a="sig"]');await p.click('.pie [data-a="sig"],.pie [data-a="zarpar"]');await p.waitForFunction(()=>C&&C.pj);
  afirmar(await p.evaluate(()=>C.cfg.guion==='j1'&&!UI.querySelector('.capa')&&hayPartida()),'la primera partida no empieza en la huida, o pregunta antes');
  const ve=()=>p.evaluate(()=>{hudCombate(false);const q=document.getElementById('hsalta');return q&&q.getClientRects().length?q.textContent:''}),salta=()=>p.click('#hsalta');
  await p.evaluate(()=>{window.__paso=pasoCombate;pasoCombate=()=>{}});afirmar(await ve()==='','el botón de saltar sale antes de saber andar');
  await p.evaluate(()=>{C.pj.paso=2});afirmar(await ve()==='Saltar tutorial','al saber andar no sale el botón de saltar');
  /* un roce no lo salta: hay que pedirlo dos veces, y la barra espaciadora no cuenta */
  await salta();afirmar(/Seguro/.test(await ve()),'no pide confirmación');await p.keyboard.press(' ');await esperar(150);afirmar(await p.evaluate(()=>!!C&&!C.cfg.saltado),'con la barra espaciadora se salta');await esperar(3600);afirmar(await ve()==='Saltar tutorial','la confirmación no caduca');
  /* quien cierra el juego a medias lo encuentra otra vez al volver, no en la carta */
  await p.reload();await p.waitForSelector('[data-a="cont"]');await p.click('[data-a="cont"]');await p.waitForFunction(()=>C&&C.pj&&C.cfg.guion==='j1',null,{timeout:5000});
  await p.evaluate(()=>{C.pj.paso=2;hudCombate(false)});await salta();await salta();await p.waitForFunction(()=>escena==='mapa'&&!C,null,{timeout:8000});
  afirmar(await p.evaluate(()=>LEG.prologo===1&&!LEG.huida),'al saltarlo, la guía cree que ya se sabe jugar');
  await p.evaluate(()=>irTitulo());afirmar(/^false /.test(await cerr()),'tras saltar el tutorial, el reto sigue cerrado');
  /* quien repite el tutorial desde Opciones, o ya había jugado, no se queda sin él */
  afirmar((await p.evaluate(()=>{const v=[];LEG.prologo=0;v.push(retoCerrado());LEG.repite=1;v.push(retoCerrado());LEG.repite=0;LEG.rec.partidas=3;v.push(retoCerrado());LEG.rec.partidas=0;LEG.prologo=1;return v})).join()==='true,false,false','el reto se cierra a quien no debe');
  /* quien juega la parte a pie y se salta la nave ya sabe moverse: la guía no se lo repite */
  await p.evaluate(()=>{LEG.prologo=0;nuevaPartida('varo','mula',{});prepararPartida();empezarPrologo()});await p.waitForFunction(()=>C&&C.pj);await p.evaluate(()=>terminar(true));await p.waitForFunction(()=>C&&C.pj&&C.cfg.guion==='j2',null,{timeout:8000});
  afirmar(await ve()==='Saltar tutorial','en la parte de la nave no se puede saltar');await salta();await salta();await p.waitForFunction(()=>escena==='mapa'&&!C,null,{timeout:8000});afirmar(await p.evaluate(()=>LEG.huida===1&&LEG.prologo===1),'a quien jugó la parte a pie se le vuelve a explicar');
  /* en otra campaña, detrás del prólogo va su propia cinemática */
  const o=await p.evaluate(()=>{const L=[];LEG.prologo=0;nuevaPartida('varo','mula',{campana:'leviatan'});prepararPartida();empezarPrologo(()=>L.push('la suya'));return new Promise(k=>{const t=setInterval(()=>{if(C&&C.pj&&!C.cfg.saltado&&C.estado==='jugando'){C.cfg.saltado=1;terminar(true)}if(LEG.prologo){clearInterval(t);k(L.join())}},60)})});afirmar(o==='la suya','en otra campaña se pierde su cinemática de apertura');return p},

 'prólogo: la huida entera encadena cinemáticas y tramos, y se puede saltar desde la pausa':async b=>{const p=await abrir(b);
  const sim=`window.sim=(cond,s)=>{let n=0;while(C&&!cond()&&n++<s*30)pasoCombate(1/30);return!!(C&&cond())}`;
  /* con diálogos: A1 → J1 → (Saltar tutorial, en la pausa) → A2 entera → mapa */
  await p.evaluate(()=>{cerrarModales();OPC.consejos=false;OPC.dialogos=true;LEG.prologo=0;LEG.consejos=[];nuevaPartida('varo','mula',{});prepararPartida();empezarPrologo()});await p.waitForSelector('.saltar-cine',{timeout:20000/* con la máquina cargada, preparar la película pasa de los 5 s */});await p.click('.saltar-cine');await esperar(500);
  afirmar(await p.evaluate(()=>escena==='combate'&&C&&C.cfg.guion==='j1'&&!document.querySelector('.cine-trans')),'tras la cinemática A1 no empieza J1');
  afirmar(await p.evaluate(()=>!document.getElementById('consejo')&&!GUIA.activa&&!C.guia),'en el prólogo salen pantallas de instrucciones');
  await p.evaluate(()=>pausaCombate());await esperar(200);
  afirmar(await p.evaluate(()=>{const b=document.querySelector('[data-a="rendir"]');return b&&/Saltar tutorial/.test(b.textContent)}),'la pausa del prólogo no ofrece saltarlo');
  await p.click('[data-a="rendir"]');await p.waitForSelector('.saltar-cine',{timeout:20000});
  afirmar(await p.evaluate(()=>!document.querySelector('.resultados')&&!!document.querySelector('.cine-trans')),'al saltar el prólogo no sale la cinemática A2');
  await p.click('.saltar-cine');await esperar(600);
  afirmar(await p.evaluate(()=>escena==='mapa'&&!C&&LEG.prologo===1&&P.cap.vida===statsCap(P).vidaMax&&P.nave.casco===cascoMax(P)&&!MUS.forzado),'saltar el prólogo no lleva al mapa con la nave entera');
  afirmar(await p.evaluate(()=>!(LEG.consejos||[]).includes('combate')),'quien salta el prólogo se queda sin los consejos de combate');
  /* sin diálogos: no hay cinemáticas y los dos tramos van seguidos, sin pantalla de resultados */
  await p.evaluate(s=>{eval(s);cerrarModales();OPC.dialogos=false;LEG.prologo=0;LEG.consejos=[];nuevaPartida('nera','mula',{});prepararPartida();empezarPrologo()},sim);await esperar(700);
  afirmar(await p.evaluate(()=>C&&C.cfg.guion==='j1'),'sin diálogos, el prólogo no empieza por J1');
  await p.evaluate(()=>{window.__auto=true;sim(()=>C.estado==='fin',260)});await esperar(900);
  afirmar(await p.evaluate(()=>escena==='combate'&&C&&C.cfg.guion==='j2'&&!document.querySelector('.resultados')),'al acabar J1 no empieza J2 (o sale la pantalla de resultados)');
  const cr=await p.evaluate(()=>P.rec.cr);
  await p.evaluate(()=>sim(()=>C.estado==='fin',200));await esperar(900);
  afirmar(await p.evaluate(()=>escena==='mapa'&&!C&&LEG.prologo===1&&!document.querySelector('.resultados')),'al acabar J2 no se llega al mapa');
  afirmar(await p.evaluate(c=>P.rec.cr>=c&&c>150&&P.rec.repuestos>85&&P.cap.nivel===2&&P.cap.vida===statsCap(P).vidaMax&&P.nave.casco===cascoMax(P),cr),'el botín y el nivel del prólogo no se conservan');
  /* quien ha jugado la huida ya sabe moverse y usar la habilidad: solo se le cuenta lo que allí no sale */
  const h=await p.evaluate(()=>{LEG.consejos=[];OPC.consejos=true;C=null;const L={};for(const[id,t]of[['combate','mercante'],['duelo','pecio']]){escena='combate';iniciarCombate({...combateDe(t,1),mision:null},()=>{});GUIA.empieza(id);L[id]=GUIA.pasos.join();GUIA.acaba()}C=null;escena='mapa';OPC.consejos=false;return[LEG.huida,L.combate,L.duelo].join(' · ')});
  afirmar(h==='1 · Gana la oleada · Cambia de postura,Usa la habilidad,Tus cazas','tras el prólogo entero no se explica lo que no enseña, o se repite lo que sí: '+h);
  await p.evaluate(()=>{window.__auto=false;OPC.dialogos=true});return p},

 'tutorial en el móvil: dice cómo se juega con el dedo, y la ayuda se va al arrastrar':async b=>{let p;
  for(const[nom,d,ban]of[['alargado',{...devices['iPhone 14 landscape']},1],['sin franjas',{...devices['iPhone SE landscape']},0],['tableta',{...devices['iPad (gen 7) landscape']},0]]){if(p)await p.cerrar();p=await abrir(b,d);
   const r=await p.evaluate(()=>{const mal=[],J=JUEGO.getBoundingClientRect(),dichos={};OPC.consejos=false;LEG.prologo=1;LEG.consejos=[];LEG.huida=0;LEG.dedo=0;nuevaPartida('varo','mula',{});prepararPartida();
     const cruza=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
     for(const[id,t]of[['combate','mercante'],['duelo','pecio']]){LEG.consejos=[];C=null;escena='combate';iniciarCombate({...combateDe(t,1),mision:null},()=>{});document.body.dataset.esc='combate';mideBandas();hudCombate(true);
      /* la ayuda de abajo: entera, dentro y sin pisar ningún botón */
      const ay=document.querySelector('.hud .br .solo-tactil'),q=ay&&ay.getBoundingClientRect();if(!q||!q.width)mal.push(id+': falta la ayuda de moverse');else{if(q.left<J.left||q.right>J.right||q.bottom>J.bottom+1)mal.push(id+': la ayuda se sale');for(const s of['#hhab','#hpos'])for(const e of document.querySelectorAll(s))if(e.getClientRects().length&&cruza(q,e.getBoundingClientRect()))mal.push(id+': la ayuda pisa '+s)}
      LEG.consejos=[];GUIA.empieza(id);dichos[id]=GUIA.pasos.map((_,i)=>{const q=GUIA.guion(id)[i];return[q.t,q.s].map(v=>typeof v==='function'?v():v).join(' ')});GUIA.acaba();
      if(document.querySelector('.senalado')||document.body.classList.contains('senala'))mal.push(id+': el control se queda marcado')}
     if(!/arrástralo|Arrastra/.test(dichos.combate[0]))mal.push('no dice cómo moverse: '+dichos.combate[0]);if(dichos.combate.length!==5||dichos.duelo.length!==6)mal.push('faltan pasos: '+dichos.combate.length+' y '+dichos.duelo.length);if(/ratón|flechas|Espacio/.test(JSON.stringify(dichos)))mal.push('habla del teclado');return{mal,bandas:document.body.classList.contains('bandas')}});
   afirmar(!r.mal.length&&r.bandas===!!ban,nom+': '+JSON.stringify(r));
   /* al arrastrar el dedo por primera vez, la ayuda desaparece y no vuelve */
   const f=await p.evaluate(()=>{const ev=(t,x,y)=>LZ.dispatchEvent(new PointerEvent(t,{pointerId:5,pointerType:'touch',clientX:x,clientY:y,bubbles:true}));LZ.setPointerCapture=()=>{};C.estado='jugando';const antes=!!document.querySelector('.hud .br .solo-tactil');ev('pointerdown',200,200);ev('pointermove',290,200);ev('pointerup',290,200);const luego=!!document.querySelector('.hud .br .solo-tactil');hudCombate(true);return antes&&!luego&&!document.querySelector('.hud .br .solo-tactil')&&LEG.dedo===1});afirmar(f,nom+': la ayuda no se va al arrastrar');
   /* la pantalla de controles empieza por el dedo */
   const c=await p.evaluate(()=>{C=null;irTitulo();irControles();const mira=()=>[...document.querySelectorAll('.ctl-cuerpo>.chapa .lbl')].map(e=>e.textContent).join(', '),a=mira();document.querySelector('[data-a="teclas"]').click();const b=mira();cerrarModales();return[a,b]});afirmar(/^Con el dedo, Mando/.test(c[0])&&/^Teclado/.test(c[1]),nom+': la pantalla de controles no enseña los del dedo: '+c.join(' | '))}
  return p},

 'el guante enseña el gesto con el dedo: sobre el control, sin tapar nada, y se va cuando lo hace el jugador':async b=>{
  const una=async(nom,d,zurdo,ultima)=>{const p=await abrir(b,d),que=v=>p.waitForFunction(v=>GESTO.activo===v,v,{timeout:15000}).catch(()=>{throw new Error(nom+': el guante no llega a '+v)});
   /* dónde está la yema del dedo, si la mano se ve y si la cinta cabe y no pisa el marcador */
   const mira=(sel,punto)=>p.evaluate(([sel,punto])=>{const J=JUEGO.getBoundingClientRect(),e=sel?document.querySelector(sel).getBoundingClientRect():null,c=e?[e.left+e.width/2,e.top+e.height/2]:[J.left+J.width*punto[0],J.top+J.height*punto[1]],m=new DOMMatrix(GESTO.mano.style.transform),g=parseFloat(GESTO.mano.style.width),y=m.transformPoint(new DOMPoint(.348*g,.106*g)),t=GESTO.el.querySelector('.ge-cinta'),q=t.getClientRects().length?t.getBoundingClientRect():null,v=document.querySelector('.hud .tl').getBoundingClientRect();
     return{ve:getComputedStyle(GESTO.el).display!=='none'&&g>25,d:Math.hypot(y.x-c[0],y.y-c[1])/J.width,cinta:!q||(q.left>=J.left-1&&q.right<=J.right+1&&q.top>=J.top&&!(q.left<v.right&&q.top<v.bottom))}},[sel,punto]);
   await p.evaluate(z=>{OPC.consejos=true;OPC.dialogos=false;OPC.zurdo=z;LEG.prologo=1;LEG.dedo=0;LEG.toque=0;LEG.huida=0;LEG.consejos=[];LEG.fichas=new Proxy({},{get:()=>1});nuevaPartida('varo','mula',{});prepararPartida();cerrarModales();PROLOGO_J.jugar(PROLOGO_J.J1,()=>{})},!!zurdo);
   await que('mov');await esperar(300);const ban=await p.evaluate(()=>document.body.classList.contains('bandas'));let r=await mira(ban?'.bn-palanca':null,[zurdo?.8:.2,.5]);afirmar(r.ve&&r.d<.1&&r.cinta,nom+': el guante no está en la palanca, o su cinta estorba: '+JSON.stringify(r));
   /* al apoyar el dedo se quita; al arrastrar, se aprende */
   await p.evaluate(()=>{const T=document.body.classList.contains('bandas')?document.getElementById('banda-i'):LZ;T.setPointerCapture=()=>{};window.ev=(t,x,y)=>T.dispatchEvent(new PointerEvent(t,{pointerId:5,pointerType:'touch',clientX:x,clientY:y,bubbles:true}));ev('pointerdown',300,200);ev('pointermove',390,200)});await p.waitForFunction(()=>GESTO.activo===null&&LEG.dedo===1,null,{timeout:4000});await p.evaluate(()=>ev('pointerup',390,200));
   await p.evaluate(()=>{window.__auto=true;let n=0;while(!(C.pj.paso===7&&C.pj.avB)&&n++<9000){if(C.estado==='nivel'){const q=document.querySelector('.carta-niv');if(q)q.click();C.estado='jugando';cerrarModales()}if(C.pj.paso===7)window.__auto=false;pasoCombate(1/30)}window.__auto=false;cerrarModales();hudCombate(true)});
   await que('hab');await esperar(500);r=await mira(ban?'.bn-hab .rel':'#hhab .rel');afirmar(r.ve&&r.d<.08&&r.cinta,nom+': el guante no está en la habilidad: '+JSON.stringify(r));
   await p.evaluate(()=>pausaCombate());await p.waitForFunction(()=>GESTO.activo===null,null,{timeout:4000});await p.evaluate(()=>{cerrarModales();C.estado='jugando';C.pl.hab=0;pedirHabilidad()});await p.waitForFunction(()=>LEG.toque===1&&GESTO.activo===null,null,{timeout:4000});
   /* en la guía hace el gesto de cada paso y no tapa la cinta */
   await p.evaluate(()=>{C=null;LEG.consejos=[];combatir({...combateDe('pecio',1),mision:null},()=>{});C.pl.hp=C.pl.max=9999});await p.waitForFunction(()=>GUIA.activa==='duelo',null,{timeout:9000});
   for(const g of['mov','','pos','hab','','']){if(g){await que(g);await esperar(450);const m=await p.evaluate(()=>{const m=GESTO.mano.firstChild.getBoundingClientRect(),b=GUIA.cinta.getBoundingClientRect();return m.left<b.right&&m.right>b.left&&m.top<b.bottom&&m.bottom>b.top});afirmar(!m,nom+': el guante tapa la cinta en «'+g+'»')}await p.evaluate(()=>GUIA.avanza());await esperar(120)}
   afirmar(await p.evaluate(()=>!GUIA.activa&&!CONSJ&&!C.guia),nom+': la guía no acaba');
   /* ya aprendido, no vuelve; con los consejos apagados o con el mando, tampoco sale */
   const no=await p.evaluate(()=>{const v=[];C.t=9;C.pl.hab=0;const prueba=()=>{for(let i=0;i<40;i++)GESTO.paso(1/30);return GESTO.activo};if(prueba())v.push('aprendido');LEG.dedo=0;OPC.consejos=false;if(prueba())v.push('sin consejos');OPC.consejos=true;PAD.on=1;if(prueba())v.push('con mando');PAD.on=0;C.estado='jugando';JOY=null;if(prueba()!=='mov')v.push('no sale cuando sí toca');return v});afirmar(!no.length,nom+': el guante falla: '+no.join(', '));
   afirmar(!p.errores.length,nom+': '+p.errores.slice(0,2).join(' | '));if(!ultima)await p.cerrar();return p};
  const[p]=await Promise.all([una('alargado',devices['iPhone 14 landscape'],0,1),una('zurdo',devices['iPhone 14 landscape'],1),una('sin franjas',devices['iPhone SE landscape'],0),una('tableta',devices['iPad (gen 7) landscape'],0)]);
  /* en el ordenador, nunca */
  const o=await abrir(b);await partida(o);const q=await o.evaluate(()=>{OPC.consejos=true;LEG.dedo=0;LEG.consejos=['combate','duelo'];combatir({...combateDe('mercante',1),mision:null},()=>{});C.t=9;for(let i=0;i<60;i++)GESTO.paso(1/30);return GESTO.activo});await o.cerrar();afirmar(q===null,'el guante sale en el ordenador');return p},

 'arranque ligero: cada dibujo se pinta la primera vez que hace falta, no al abrir el juego':async b=>{const p=await abrir(b);
  const r=await p.evaluate(()=>{const K=Object.keys(REG_ARTE),hecho=(o,k)=>'value'in Object.getOwnPropertyDescriptor(o[k],0),n=K.filter(k=>hecho(spr,k)).length,m=Object.keys(spr).filter(k=>hecho(flash,k)).length,mal=[];
   for(const k of Object.keys(spr)){const a=spr[k][0],c=flash[k][1];if(!(a&&a.width>0&&c&&c.width===a.width))mal.push(k);if(spr[k][0]!==a)mal.push(k+' se repinta')}return{total:K.length,n,m,mal}});
  afirmar(r.total>60&&r.n<r.total*.25&&r.m<r.total*.25,'al arrancar se pintan demasiados: '+JSON.stringify(r));afirmar(!r.mal.length,'dibujos que no salen: '+r.mal.join(', '));p.nota=r.n+' de '+r.total+' al arrancar';return p},

 'versión de CrazyGames: cabe en lo que piden, no llama a nadie de fuera y de un toque se está jugando':async b=>{const fs=require('fs'),os=require('os'),CG=require('../herramientas/crazygames/montar.js'),dir=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'cg-')),'crazygames');CG.monta(dir);
  try{/* el zip se abre y lleva lo mismo que la carpeta */const L=CG.lista(),z=CG.zip(L);let n=0,o=z.readUInt32LE(z.length-6);for(let i=z.readUInt16LE(z.length-12);i>0;i--){const m=z.readUInt16LE(o+10),t=z.readUInt32LE(o+20),ln=z.readUInt16LE(o+28),k=z.toString('utf8',o+46,o+46+ln),h=z.readUInt32LE(o+42),d=z.subarray(h+30+ln,h+30+ln+t),q=m?require('zlib').inflateRawSync(d):d;afirmar(q.equals(L[k]),'en el zip, '+k+' no sale igual');n++;o+=46+ln}afirmar(n===Object.keys(L).length,'al zip le faltan archivos');
   afirmar(!Object.keys(L).some(k=>/voces|\.webmanifest|^sw\.js/.test(k)),'lleva voces o piezas de aplicación');
   /* dentro del marco de otra página, como en el portal, y como si no fuera una prueba automática */
   const sirve=(g)=>new Promise(k=>{const s=require('http').createServer(g);s.listen(0,'127.0.0.1',()=>k(s))}),T={html:'text/html',js:'text/javascript',css:'text/css',png:'image/png',webp:'image/webp',woff2:'font/woff2',mp3:'audio/mpeg'},s1=await sirve((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),a=path.join(dir,u==='/'?'index.html':u);fs.readFile(a,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[a.split('.').pop()]||'application/octet-stream'});r.end(d)})}),u=`http://127.0.0.1:${s1.address().port}/`,s2=await sirve((q,r)=>{r.setHeader('content-type','text/html');r.end(`<body style="margin:0"><iframe src="${u}" style="width:907px;height:510px;border:0" allow="autoplay"></iframe>`)});
   const ctx=await b.newContext({viewport:{width:907,height:510},locale:'fr-FR'}),p=await ctx.newPage(),fuera=[],mal=[];p.errores=mal;p.cerrar=async()=>{await ctx.close();s1.close();s2.close()};ULTIMA=p;await ctx.addInitScript(()=>Object.defineProperty(navigator,'webdriver',{get:()=>false}));p.on('pageerror',e=>mal.push(e.message));p.on('request',r=>{if(!/^(http:\/\/(127\.0\.0\.1|localhost)|data:|blob:)/.test(r.url()))fuera.push(r.url())});p.on('response',r=>{if(r.status()>=400&&!/favicon/.test(r.url()))mal.push(r.status()+' '+r.url())});
   await p.goto(`http://localhost:${s2.address().port}/`);let f;for(let i=0;i<200&&!f;i++){f=p.frames().find(q=>q.url().startsWith(u));await esperar(25)}await f.waitForSelector('#puerta,.intro-juego');await esperar(500);await p.mouse.click(450,250);
   await f.waitForFunction(()=>typeof C!=='undefined'&&C&&C.cfg&&C.cfg.guion==='j1',null,{timeout:20000});await f.waitForFunction(()=>C.pj.paso>=1);const x=await f.evaluate(()=>C.pl.x);await p.keyboard.down('ArrowRight');await esperar(500);await p.keyboard.up('ArrowRight');
   const r=await f.evaluate(x=>({mueve:C.pl.x-x,idioma:IDIOMA,cap:P.cap.id,nave:P.nave.id}),x);afirmar(r.mueve>15,'dentro del marco, el teclado no mueve al capitán ('+Math.round(r.mueve)+' px)');afirmar(r.idioma==='en','a quien no habla español le sale en '+r.idioma);
   /* la primera parte, luego lo que pasó antes, y se sigue */
   const orden=await f.evaluate(async()=>{const o=[];let v=null;window.__auto=true;for(let i=0;i<260&&!LEG.prologo;i++){if(C&&C.cfg.guion&&o[o.length-1]!==C.cfg.guion)o.push(C.cfg.guion);for(let k=0;k<400&&C&&C.estado==='jugando';k++)pasoCombate(1/30);const n=UI.querySelector('.carta-niv');if(n)n.click();
    if(window.CMC&&window.CMC!==v&&CMC.PG){v=window.CMC;o.push(CMC.PG[0][0].k.split(' ')[0]+(CMC.PG.length>2?'':' corta'));document.querySelector('.saltar-cine').click()}await new Promise(k=>setTimeout(k,50))}window.__auto=false;return[...o,LEG.prologo?'mapa':'no acaba']});
   afirmar(orden.join()==='j1,A1,A2 corta,j2,A2 corta,mapa','la huida no va en su orden: '+orden.join());
   /* la portada: ni cuentas ni pantalla completa ni instalar */
   const t=await f.evaluate(async()=>{cerrarModales();irTitulo();const a=UI.textContent;irOpciones(irTitulo);const b=UI.textContent;return a+b});afirmar(!/Sign in|register|Full screen|Install|Pantalla completa|Entrar o/i.test(t),'quedan botones que no pueden estar');
   /* letra: con el juego a 800 × 450, nada por debajo de 11 px */
   await p.setViewportSize({width:800,height:450});await f.evaluate(()=>frameElement&&0).catch(()=>{});await p.evaluate(()=>{const i=document.querySelector('iframe');i.style.width='800px';i.style.height='450px'});await esperar(200);
   const l=await f.evaluate(()=>{const mal=[];const mira=q=>{const w=document.createTreeWalker(document.getElementById('juego'),4);let n;while(n=w.nextNode()){const e=n.parentElement;if(!n.textContent.trim()||!e.getClientRects().length)continue;const z=parseFloat(getComputedStyle(e).fontSize);if(z<10.95)mal.push(q+' '+z.toFixed(1)+' «'+n.textContent.trim().slice(0,20)+'»')}};for(const[q,g]of[['portada',irTitulo],['opciones',()=>irOpciones(irTitulo)],['legado',()=>irLegado('hoja')],['bitácora',()=>irBitacora('armas')],['capitán',()=>irNueva(1)],['nave',()=>{irMapa();irNave('mej')}],['mapa',irMapa]]){cerrarModales();g();mira(q)}return mal});afirmar(!l.length,'letra pequeña: '+l.slice(0,5).join(' · '));
   /* sin apuestas, y el reto del día sin tabla: se juega y se guarda la marca propia */
   const s=await f.evaluate(()=>{const m=[],T=JSON.stringify(EVENTOS.map(e=>[e.t,typeof e.d==='string'?e.d:'',e.op.map(o=>[o.t,String(o.ef)])]))+JSON.stringify(TIPOS)+JSON.stringify(SHIPS.map(q=>[q.cls,q.d,q.rasgo]));for(const q of['gambl','roulette','casino','Bet ','a bet','Double or nothing'])if(T.includes(q))m.push('queda «'+q+'»');cerrarModales();irReto();const a=UI.querySelector('[data-a="practicar"]');if(!a)m.push('el reto no se puede jugar');if(UI.querySelector('[data-a="dia"]'))m.push('sale la tabla común');a&&a.click();if(!P||!P.dia||P.dia.puntua)m.push('el reto no empieza');RETO.sale();return m});afirmar(!s.length,s.join(' · '));
   afirmar(!fuera.length,'llama a '+fuera.slice(0,3).join(', '));p.nota=Object.keys(L).length+' archivos, '+(Object.values(L).reduce((a,q)=>a+q.length,0)/1048576).toFixed(1)+' MB';return p}
  finally{fs.rmSync(path.dirname(dir),{recursive:true,force:true})}},

 'andar: igual hacia los cuatro lados, los pies no patinan, corre quien va deprisa y disparar a la espalda no lo marea':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{const mal=[];window.__sinTerreno=1;window.__objetivo='no';
   /* el pie que pisa va hacia atrás y pegado al suelo; el que vuela, hacia delante */
   for(const[n,S]of[['andar',ANDA],['correr',CORRE]]){for(let t=0;t<1;t+=.02){const[x,y]=pieT(S,t),[x2]=pieT(S,t+.01);if(t+.01<S.apoyo?x2>=x||y:t>S.apoyo&&x2<=x)mal.push(n+': pie al revés en '+t.toFixed(2))}}
   const tecla=(x,y)=>{const m={ArrowRight:x>0,ArrowLeft:x<0,ArrowDown:y>0,ArrowUp:y<0};for(const k in m)window.dispatchEvent(new KeyboardEvent(m[k]?'keydown':'keyup',{key:k,code:k}))};
   const anda=(mx,my,detras)=>{cerrarModales();C=null;const cfg=combateDe('planeta',1);cfg.en={pir:1};combatir(cfg,()=>{});C.guia=0;C.sol=[];C.al=[];C.en=[];const pl=C.pl;let e=null,f=0,ant=null,vueltas=0,mira=null,corre=0;
    for(let k=0;k<100;k++){if(k===10&&detras){e=spawnEn('pir',pl.x-mx*60,pl.y);e.entra=0}C.en=e?[e]:[];if(e){e.x=pl.x-mx*60;e.y=pl.y;e.hp=e.max=9999}C.eb=[];C.dr=[];C.timer=99;pl.hp=pl.max;if(k<10){pl.x=320-mx*100;pl.y=180-my*50}tecla(k<10?0:mx,k<10?0:my);pasoCombate(1/60);dibujaCombate(G);
     if(k>25){let d=pl._fa-ant;d-=Math.round(d);f+=d;if(pl._fc)corre++;const q=miraT(pl);if(mira!==null&&q!==mira&&k>50)vueltas++;mira=q}ant=pl._fa}
    tecla(0,0);for(let k=0;k<20;k++){C.en=[];C.eb=[];C.timer=99;pasoCombate(1/60);dibujaCombate(G)}const q=pl._fa;for(let k=0;k<10;k++){C.en=[];C.eb=[];C.timer=99;pasoCombate(1/60);dibujaCombate(G)}if(pl._fa!==q)mal.push('parado, sigue marcando el paso');return{f,vueltas,corre}};
   const D=anda(1,0),I=anda(-1,0),A=anda(0,1),B=anda(0,-1),T1=anda(1,0,1),T2=anda(-1,0,1),v=[D,I,A,B].map(q=>q.f);
   if(Math.min(...v)<1||Math.max(...v)-Math.min(...v)>.15)mal.push('no va igual a todos lados: '+v.map(q=>q.toFixed(2)));if([D,I,A,B].some(q=>q.corre<60))mal.push('el capitán no corre');
   if(T1.vueltas||T2.vueltas)mal.push('se marea al disparar a la espalda: '+T1.vueltas+' y '+T2.vueltas);if(T1.f>-1||T2.f>-1)mal.push('de espaldas, los pies no van al revés: '+T1.f.toFixed(2)+' y '+T2.f.toFixed(2));
   /* un pirata, que va despacio, anda; y los dos tienen sus ocho dibujos de cada manera */
   const o={x:100,y:100,face:1};let t0=C.t;for(let k=0;k<30;k++){C.t+=1/30;o.x+=40/30;pasoDe(o,1,1)}if(o._fc||o._fv<20)mal.push('el pirata no anda: '+o._fv);C.t=t0;const F=figuraT('cap');for(let i=0;i<16;i++)if(!F.paso(i)._m)mal.push('falta el dibujo '+i);return mal});
  afirmar(!r.length,r.slice(0,6).join(' · '));return p},

 'pasar de largo se paga: 15 % de persecución, y el lugarteniente más':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{const mal=[];OPC.dialogos=false;const prueba=(tipo,gana,moral)=>{cerrarModales();P.amenaza=10;P.trip.forEach(t=>t.moral=60);const n=P.mapa.nodos.find(q=>q.id===P.nodo),v={...n};n.tipo=tipo;n.hecho=0;delete n.cond;llegarNodo([]);const b=UI.querySelector('[data-a="pasar"]');if(!b){mal.push(tipo+': sin botón');return}if(!b.textContent.includes('+'+gana+'%'))mal.push(tipo+': el botón no dice lo que cuesta: '+b.textContent);b.click();if(P.amenaza!==10+gana)mal.push(tipo+': la persecución sube '+(P.amenaza-10));if(moral&&P.trip.some(t=>t.moral!==60-moral))mal.push(tipo+': la moral no baja');Object.assign(n,v)};
   prueba('abordaje' in TIPOS?'abordaje':Object.keys(TIPOS).find(t=>combateDe(t,1).modo==='A'),15);prueba('elite',20,10);return mal});
  afirmar(!r.length,r.join(' · '));return p},

 'marcador: los aliados van arriba, debajo del capitán, lejos del dedo que mueve':async b=>{let p;for(const d of['iPhone SE landscape','Pixel 7 landscape',null]){if(p)await p.cerrar();p=await abrir(b,d?devices[d]:undefined);await partida(p);
   const r=await p.evaluate(()=>{P.trip=[];for(let i=0;i<4;i++)nuevoTrip(P);cerrarModales();C=null;combatir(combateDe('planeta',1),()=>{});C.guia=0;while(C.al.length<4)C.al.push({...C.al[0],c:{...C.al[0].c,n:'Marlowe '+C.al.length}});C.combos.push({n:'Carnicero y cirujana'});C.banTxt='CONSOLA HACKEADA: +24 REPUESTOS';C.ban=9;hudCombate(1);hudCombate();
    const J=JUEGO.getBoundingClientRect(),q=s=>document.querySelector(s).getBoundingClientRect(),g=q('#hgrupo'),y=q('.hud .yo'),pisa=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1,mal=[];
    if(document.querySelectorAll('#hgrupo .mio').length!==4)mal.push('no salen los cuatro');if(g.bottom>J.top+J.height*.45)mal.push('bajan hasta el '+Math.round((g.bottom-J.top)/J.height*100)+' %');if(g.top<y.bottom-1)mal.push('pisan al capitán');for(const s of['#hban','#hcen'])if(pisa(g,q(s)))mal.push('pisan '+s);return mal});
   afirmar(!r.length,(d||'ordenador')+': '+r.join(' · '))}return p},

 'poses: todo el que va a pie ataca, encaja y muere con su cuerpo':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{const mal=[],tinta=c=>{const r=c._r||1,d=c.getContext('2d').getImageData(0,0,c.width*r,c.height*r).data;let n=0;for(let i=3;i<d.length;i+=16)n+=d[i]>40;return n};let hum=0,bichos=0;
   for(const k of Object.keys(REG_ARTE)){if(/^(ship|ala|caza)/.test(k))continue;const F=figuraT(k);if(!F.hum){bichos++;if(manerasT(F)[0]!=='mordisco')mal.push(k+': un bicho con manera de humano');continue}hum++;const M=manerasT(F);if(!M.every(a=>POSES_DE[a]&&ATAQUES[a]))mal.push(k+': no sabe atacar ('+M+')');
    const B=huesosT(F.fn(0));if(!B||!B.cadera||!B.cuello){mal.push(k+': sin esqueleto');continue}const n0=tinta(dibujaPoseT(F.w,F.h,F.fn(0),{}));
    for(const n of['tajo1','golpe','muere0','muere2',...POSES_DE[M[0]].slice(0,1),...POSES_DE[M[1]].slice(-1)]){const n1=tinta(dibujaPoseT(F.w,F.h,F.fn(0),POSES[n]));if(n1<n0*(POSES[n].sinArma?.45:.72)||n1>n0*1.6)mal.push(k+' '+n+': '+n1+' de '+n0)}
    const w=armaT(F)();if(!w.nada&&!(w.width>2&&tinta(w)>0))mal.push(k+': el arma suelta sale vacía')}
   return{hum,bichos,mal}});
  afirmar(r.hum>=30&&!r.mal.length,'poses que fallan ('+r.hum+' personajes): '+r.mal.slice(0,8).join(' · '));
  /* en un combate: el enemigo levanta el arma antes de tocar, el capitán acusa el golpe y el caído suelta el arma */
  await combatir(p,"({modo:'A',sector:1,dur:999,oleadas:1,en:{pir:1},titulo:'P',botin:'cr'})");
  const q=await p.evaluate(()=>{const v={};C.en=[];C.spawn=9999;C.pl.armas=[];C.al=[];const e=spawnEn('pir',C.pl.x+90,C.pl.y);e.hp=e.max=50;C.en.includes(e)||C.en.push(e);
   for(let i=0;i<400&&C.pl._gp==null;i++){C.spawn=9999;pasoCombate(1/60);if(v.amago==null&&e._at!=null)v.amago=C.t}v.golpe=C.pl._gp;v.manera=e._ak;while(COLA_T.length)COLA_T.shift()();const it={pl:1};v.pose=!!gestoDeT(figuraT('cap'),C.pl,it,false,0);dibujaCombate(G);
   golpe(e,99);for(let i=0;i<8;i++){pasoCombate(1/60);dibujaCombate(G)}v.caidos=C.caidos.length;v.arma=!!figuraT('pir').M.arma;return v});
  afirmar(q.amago!=null&&q.golpe!=null&&q.amago<q.golpe&&q.golpe-q.amago<.6&&q.manera==='tajo','el pirata no levanta el arma antes de dar: '+JSON.stringify(q));afirmar(q.pose&&q.caidos===1&&q.arma,'el golpe o la caída no salen: '+JSON.stringify(q));return p},

 'los golpes pesan: la parada solo salta en lo importante, y la parada y la vibración se pueden quitar':async b=>{const p=await abrir(b,devices['Pixel 7 landscape']);
  await p.evaluate(()=>{window.VIB=[];Object.defineProperty(navigator,'vibrate',{configurable:true,value:m=>{VIB.push(m);return true}})});await partida(p);await combatir(p,"({modo:'A',sector:1,dur:999,oleadas:1,en:{pir:4,bruto:1},titulo:'P',botin:'cr'})");
  const r=await p.evaluate(()=>{const v={};C.estado='pausa';IMPACTO.limpia();VIB.length=0;OPC.sacudida=true;OPC.vibra=true;IMPACTO.da('herido',0);v.para=IMPACTO.para;v.x=IMPACTO.x;v.vib=VIB.length;let n=0;while(IMPACTO.parado(1/60)&&n<60)n++;v.dura=n/60;for(let i=0;i<60;i++)IMPACTO.parado(1/60);v.vuelve=IMPACTO.x===0&&IMPACTO.y===0;
   OPC.sacudida=false;OPC.vibra=false;VIB.length=0;IMPACTO.da('caido',0);v.sin=[IMPACTO.para,IMPACTO.x,VIB.length];OPC.sacudida=OPC.vibra=true;IMPACTO.limpia();
   /* medio minuto de pelea con las armas disparando solas: casi todo el tiempo, la acción corre */
   C.estado='jugando';let par=0,tot=0;for(let i=0;i<1800&&C;i++){tot++;if(IMPACTO.parado(1/60)){par++;continue}C.pl.hp=C.pl.max=9999;pasoCombate(1/60)}v.parte=par/tot;return v});
  afirmar(r.para>.05&&r.x>0&&r.vib===1&&r.dura<.12&&r.vuelve,'el golpe al jugador no para, no empuja o no vibra: '+JSON.stringify(r));afirmar(r.sin.every(x=>x===0),'con las opciones quitadas sigue: '+r.sin);afirmar(r.parte<.12,'la acción se para demasiado: '+(r.parte*100).toFixed(1)+' %');p.nota='parada el '+(r.parte*100).toFixed(1)+' % de una pelea';
  /* en Opciones, el interruptor sale donde se puede vibrar y cambia a la primera */
  const o=await p.evaluate(()=>{C=null;cerrarModales();delete OPC.vibra;irTitulo();document.querySelector('[data-a="opc"]').click();const B=()=>[...document.querySelectorAll('[role=switch],[aria-checked]')].find(e=>/vibra/i.test((e.closest('.op-fila,.fila,label,div')||e).textContent+' '+JSON.stringify(e.dataset)));const e=B();if(!e)return'no sale';const a=e.getAttribute('aria-checked');e.click();const d=B();return[a,OPC.vibra,d&&d.getAttribute('aria-checked')].join()});
  afirmar(o==='true,false,false','el interruptor de la vibración: '+o);return p},

 'reto del día: la misma partida para todos, con cualquier legado y en cualquier navegador, y sin tocar lo tuyo':async b=>{
  /* el segundo «navegador» ordena las listas de otra manera (como Safari frente a Chrome), tiene otro legado y ha gastado azar antes */
  const una=async raro=>{const p=await abrir(b);if(raro)await p.evaluate(()=>{const s0=Array.prototype.sort;Array.prototype.sort=function(f){if(!f)return s0.call(this);for(let i=1;i<this.length;i++){const v=this[i];let j=i-1;while(j>=0&&f(this[j],v)>0){this[j+1]=this[j];j--}this[j+1]=v}return this};
    LEG.mej=['veterano','contactos','despensa'];LEG.maes={varo:500,nera:500,marrow:500,ilse:500};LEG.renombre=77;for(let i=0;i<37;i++)Math.random();nuevaPartida('varo','mula',{});P.rec.cr=333;guardar()});
   const r=await p.evaluate(()=>{OPC.consejos=false;window.__objetivo=undefined;window.__sinTerreno=undefined;const a0=JSON.stringify([LEG.renombre,LEG.mej,LEG.maes]),v=[],lim=o=>JSON.stringify(o,(k,x)=>['uid','diario','totalIni','ac'].includes(k)?undefined:x);
    for(const d of['2026-12-26','2026-12-27','2026-12-28','2026-12-29']){RETO.zarpa(d,1);cerrarModales();const w={ini:lim(P)};w.tienda=lim(stockEstacion(P.mapa.nodos.find(n=>n.tipo==='estacion'&&!n.hecho)));const ev=P.mapa.nodos.find(n=>n.tipo==='evento');if(ev){abrirEvento(ev);w.suceso=ev.ev;cerrarModales()}
     w.cartas=cartasNivel().map(c=>c.id||c.n).join();P.nodo=P.mapa.enl[0][1];const cfg=combateDe('mercante',1);combatir(cfg,()=>{});w.combate=[C.mis&&C.mis.k,C.sol.map(s=>[s.tipo,s.x|0,s.y|0]).join('/')].join();w.salen=Array.from({length:8},()=>tocaEnemigo(cfg.en)).join();w.azar=Math.random.toString().includes('native');C=null;w.armas=armasLibres().length;v.push(w);irTitulo()}
    return{v,igual:JSON.stringify([LEG.renombre,LEG.mej,LEG.maes])===a0,mia:leer('cv_partida_v1',null),neutro:LEG_REAL===null}});return{p,r}};
  const[A,B]=await Promise.all([una(0),una(1)]);for(let i=0;i<4;i++)for(const k in A.r.v[i])afirmar(A.r.v[i][k]===B.r.v[i][k],'el reto '+(i+1)+' no es igual para todos: '+k+' '+String(A.r.v[i][k]).slice(0,120)+' / '+String(B.r.v[i][k]).slice(0,120));
  afirmar(new Set(A.r.v.map(w=>w.ini)).size===4&&A.r.v.every(w=>w.azar),'los días se repiten o el azar se queda con semilla');afirmar(B.r.igual&&B.r.neutro&&B.r.mia&&B.r.mia.rec.cr===333&&!A.r.mia,'el reto toca el legado o la partida normal: '+JSON.stringify([B.r.igual,B.r.neutro,!!B.r.mia,!!A.r.mia]));
  const c=await A.p.evaluate(()=>{const L=Array.from({length:120},(_,i)=>RETO.retoDe(new Date(Date.parse(RETO.DIA1)+i*864e5).toISOString().slice(0,10)));return{cap:new Set(L.slice(0,8).map(q=>q.cap)).size,ruta:new Set(L.slice(0,4).map(q=>q.campana)).size,mal:L.filter(q=>!CAPITANES[q.cap]||!SHIPS.some(s=>s.id===q.nave)||!CAMP_DATOS[q.campana]).length,cond:L.filter(q=>q.cond).length}});
  afirmar(c.cap===8&&c.ruta===4&&!c.mal&&c.cond>25&&c.cond<75,'el turno de capitanes y rutas: '+JSON.stringify(c));await B.p.cerrar();return A.p},

 'reto del día: los puntos se cuentan igual en el juego y en el servidor':async b=>{const p=await abrir(b);const sql=require('fs').readFileSync(path.resolve(__dirname,'../supabase/reto.sql'),'utf8'),m=sql.match(/function cv\.puntos_reto\(([^)]*)\)[\s\S]*?select ([\s\S]*?)\n\$\$/);afirmar(m,'no encuentro cv.puntos_reto en reto.sql');
  const r=await p.evaluate(([args,cuenta])=>{const f=new Function('greatest',...args.split(',').map(a=>a.trim().split(' ')[0]),'return '+cuenta),mal=[];for(let i=0;i<400;i++){const n=x=>Math.random()*(x+1)|0,q={c:n(18),k:n(900),o:n(6),l:n(1),j:n(1),casco:n(100),vida:n(100),s:n(1500),r:n(i%5?2:9)},a=RETO.puntosReto(q),b=f(Math.max,q.c,q.k,q.o,q.l,q.j,q.casco,q.vida,q.s,q.r);if(a!==b)mal.push([a,b,JSON.stringify(q)])}return mal},[m[1],m[2]]);
  afirmar(!r.length,'no coinciden: '+(r[0]||'').toString());return p},

 'reto del día: un intento a la tabla, práctica después, sin cuenta, sin conexión y con el combate a medias':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{window.SRV={red:1,yo:null,hechas:[]};window.rpc=async(f,a)=>{if(!SRV.red)throw new Error('red');SRV.hechas.push([f,a]);if(f==='cv_reto_tabla')return{dia:a.p_dia,hoy:RETO.hoy(),queda:9999,total:SRV.yo?2:1,tabla:[{n:1,u:'otra_persona',p:3999,s:300,j:true},...(SRV.yo?[{n:2,u:'tuerto',p:SRV.yo,s:400,j:true}]:[])],yo:null};if(f==='cv_reto_empezar')return{nuevo:true};if(f==='cv_reto_acabar'){SRV.yo=RETO.puntosReto(a.p_datos);return{puntos:SRV.yo,puesto:2,total:2}}};OPC.consejos=false;LEG.renombre=5;irTitulo()});
  /* sin cuenta: avisa antes de gastar nada */await p.evaluate(()=>{LEG.prologo=1});
  await p.click('[data-a="reto"]');await p.waitForSelector('.rt-lista');await p.click('[data-a="jugar"]');await esperar(200);afirmar(await p.isVisible('[data-a="cta"]')&&await p.isVisible('[data-a="solo"]')&&await p.evaluate(()=>!P),'sin cuenta no avisa');await p.click('.capa [data-a="no"]');
  /* con cuenta: gasta el intento y zarpa con el capitán del día */
  await p.evaluate(()=>{SES={usuario:'tuerto',token:'abc'};irReto()});await p.click('[data-a="jugar"]');await p.waitForFunction(()=>P&&P.dia&&P.dia.puntua===1);
  let r=await p.evaluate(()=>{const Q=RETO.retoDe(RETO.hoy());return{ok:P.cap.id===Q.cap&&P.nave.id===Q.nave&&P.campana===Q.campana,emp:SRV.hechas.filter(h=>h[0]==='cv_reto_empezar').length,neutro:LEG.renombre===0}});afirmar(r.ok&&r.emp===1&&r.neutro,'la partida no es la del día: '+JSON.stringify(r));
  /* cerrar la página en mitad de un combate: al volver, se repite y resta */
  await p.evaluate(()=>{cerrarModales();P.subidaIni=0;guardar();combatir(combateDe('mercante',1),()=>{});C=null;P=null;irTitulo();irReto()});afirmar((await p.textContent('.rd-pie .tecla.on')).includes('Seguir'),'no deja seguir la partida a medias');await p.click('[data-a="seguir"]');await esperar(200);afirmar(await p.evaluate(()=>P.dia.r===1&&P.dia.en===0),'dejar un combate a medias no cuenta');
  /* quien cae y cierra la página, ha caído */
  r=await p.evaluate(()=>{cerrarModales();const antes=JSON.stringify(P);combatir(combateDe('mercante',1),()=>{});C.pl.hp=1;C.pl.inv=0;herirJugador(99,0,0);for(let i=0;i<30&&!P.dia.caido;i++)pasoCombate(1/30);const q=leer('cv_reto_partida_v1',null);C=null;P=JSON.parse(antes);guardar();return!!q.dia.caido});afirmar(r,'la muerte no queda apuntada');
  /* gana al jefe sin conexión: queda pendiente, y se envía al volver */
  r=await p.evaluate(()=>{cerrarModales();SRV.red=0;Object.assign(P.stats,{combates:5,kills:200});Object.assign(P.dia,{s:400,k:200,l:1,j:1});tras(P.mapa.nodos[P.mapa.jefe],{victoria:true});return{p:RETO.jugado(RETO.hoy()).p,q:RETO.jugado(RETO.hoy()).q,t:document.querySelector('.reto-fin h1').textContent,ren:LEG.renombre,partida:leer('cv_partida_v1',null)}});await esperar(300);
  afirmar(/superado/.test(r.t)&&r.p===await p.evaluate(q=>RETO.puntosReto(q),r.q)&&r.q.r===1&&r.ren===5+5*2+30&&!r.partida,'el final del reto no cuadra: '+JSON.stringify(r));afirmar(await p.evaluate(()=>RETO.jugado(RETO.hoy()).env===0),'sin conexión, el intento no queda pendiente');
  await p.evaluate(()=>{SRV.red=1;const t=Date.now;Date.now=()=>t()+60000;RETO.olvida();irReto()});await p.waitForFunction(()=>RETO.jugado(RETO.hoy()).env===1);await p.waitForSelector('.rt-lista .yo');const h=await p.evaluate(()=>({n:SRV.hechas.filter(h=>h[0]==='cv_reto_acabar').length,nota:document.querySelector('.rd-nota').textContent}));afirmar(h.n===1&&/2\.º de 2/.test(h.nota),'no se envió una sola vez: '+JSON.stringify(h));
  /* después, solo práctica: no manda nada ni da más renombre */
  await p.click('[data-a="practicar"]');await p.waitForFunction(()=>P&&P.dia&&P.dia.puntua===0);await p.evaluate(()=>{cerrarModales();irFin(false)});await esperar(200);r=await p.evaluate(()=>({n:SRV.hechas.filter(h=>/empezar|acabar/.test(h[0])).length,ren:LEG.renombre,t:document.querySelector('#rfp').textContent}));afirmar(r.n===2&&r.ren===45&&/Práctica/.test(r.t),'la práctica no es una práctica: '+JSON.stringify(r));
  /* el servidor rechaza la sesión caducada sin gastar nada, y el título ofrece el reto */
  await p.click('[data-a="tit"]');await esperar(200);afirmar(/puntos/.test(await p.textContent('[data-a="reto"]')),'el título no enseña tu marca');return p},

 'quien se salta el prólogo ve la guía de la carta nada más llegar, aunque haya una cinemática por medio':async b=>{const p=await abrir(b);await p.click('[data-a="nueva"]');await p.click('[data-a="sig"]');await p.click('[data-a="zarpar"]');await esperar(900);
  /* salta todo lo que salga: la película del prólogo, la huida (en cuanto deja: tras andar un poco), la segunda película y el capítulo del capitán */
  const t0=Date.now();let v='';while(Date.now()-t0<30000&&!v){v=await p.evaluate(()=>{if(C&&C.pj)C.pj.dist=99;if(GUIA.activa==='mapa'&&GUIA.el.style.display!=='none')return GUIA.cinta.textContent;const s=document.querySelector('.saltar-cine')||[...document.querySelectorAll('.charla [data-c=saltar],button')].find(b=>/^(Saltar|¿Seguro)/.test(b.textContent.trim())&&b.getClientRects().length);if(s)s.click();return''});await esperar(250)}
  afirmar(/jefe del sector/.test(v),'en la carta no se explica nada');return p},

 /* ---------- los cuatro recursos ---------- */
 'recursos: una partida y un legado de cuando había siete se convierten sin perder nada, y se avisa':async b=>{const p=await abrirWeb(b);await partida(p);
  await p.evaluate(()=>{guardar();const q=JSON.parse(localStorage.cv_partida_v1);q.rec={cr:100,chatarra:40,piezas:10,mineral:20,combustible:5,raciones:7,artefactos:2};q.contratos=[{tipo:'escolta',n:'Escolta',cr:105,piezas:5,fac:'mercantes',uid:1},{tipo:'entrega',n:'Entrega de mineral',d:'Trae mineral',cant:12,cr:70,piezas:4,fac:'mercantes',uid:2}];localStorage.cv_partida_v1=JSON.stringify(q);
   const l=JSON.parse(localStorage.cv_legado_v1);l.caido={sector:2,cap:'Varo',cr:50,chatarra:10,piezas:4};l.sellos={piezas:20,cr:80};l.consejos=['mapa','estacion'];l.fichas={};localStorage.cv_legado_v1=JSON.stringify(l);const o=JSON.parse(localStorage.cv_opciones_v1||'{}');o.consejos=true;o.dialogos=false;localStorage.cv_opciones_v1=JSON.stringify(o)});
  await p.reload();await p.waitForFunction(()=>typeof irTitulo==='function'&&document.querySelector('[data-a="cont"]'));
  const r=await p.evaluate(()=>{const l=[LEG.caido.repuestos,LEG.caido.cr,'piezas'in LEG.caido,LEG.sellos.repuestos,LEG.sellos.piezas,LEG.sellos.cr];cargar();const a=JSON.stringify(P.rec);guardar();cargar();return{l:l.join(),rec:P.rec,igual:JSON.stringify(P.rec)===a,con:P.contratos.map(c=>[c.repuestos,c.cant||0,c.cr].join()).join(' '),dia:P.diario[0]}});
  afirmar(JSON.stringify(r.rec)==='{"repuestos":70,"cr":181,"combustible":5,"artefactos":2}'&&r.igual,'la partida no se convierte bien: '+JSON.stringify(r.rec));afirmar(r.l==='22,50,false,60,,80','el legado no se convierte bien: '+r.l);afirmar(r.con==='15,0,105 0,30,95'&&/cuatro recursos/.test(r.dia),'contratos o diario: '+r.con+' · '+r.dia);
  await p.click('[data-a="cont"]');await p.waitForFunction(()=>GUIA.activa==='recursos',null,{timeout:9000}).catch(async()=>{throw new Error('a quien ya jugaba no se le explica el cambio: '+await p.evaluate(()=>[escena,GUIA.activa,LEG.consejos].join()))});
  afirmar(await p.evaluate(()=>/cuatro recursos/.test(GUIA.cinta.textContent)&&/repuestos/.test(GUIA.cinta.textContent)&&GUIA.pasos.length===2),'la guía de recursos no cuenta el cambio');for(let i=0;i<2;i++){await esperar(350);await p.click('#guia [data-g=ok]')}
  afirmar(await p.evaluate(()=>!GUIA.activa&&LEG.consejos.includes('recursos')),'la guía de recursos no acaba');return p},

 'recursos: cada combate da lo suyo, los artefactos suben de rango el arma que elijas y la barra lo explica':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{const e=[],gana=(t,o={})=>{C=null;const a={...P.rec};combatir({...combateDe(t,1),mision:null,...o},()=>{});if(PRES_J)PRES_J();const k=C.cfg.botin;C.dr=[];for(let i=0;i<10;i++)C.dr.push({x:0,y:0,tipo:k,v:1});C.fin=()=>{};terminar(true);return Object.keys(P.rec).filter(q=>P.rec[q]>a[q]).join()+' '+(P.rec.artefactos-a.artefactos)};
   const q=[gana('mercante'),gana('pecio'),gana('planeta')].join(' | ');if(q!=='cr 0 | repuestos 0 | cr,artefactos 1')e.push('lo que da cada combate: '+q);C=null;
   /* de rango: uno para el II, dos para el III y, al llegar, la rama */
   P.rec.artefactos=2;P.cap.armas=[{id:'sable',t:1},{id:'pistola',t:1}];const n=P.mapa.nodos[0];irEstacion(n,'ven');const bt=i=>document.querySelectorAll('[data-a="rango"]')[i];if(bt(0).disabled||!/\(!\)/.test(document.querySelector('[data-v="ven"]').textContent))e.push('no se ofrece subir de rango');bt(1).click();
   if(P.cap.armas[1].t!==2||P.rec.artefactos!==1||P.cap.armas[0].t!==1)e.push('no sube el arma elegida: '+JSON.stringify([P.cap.armas,P.rec.artefactos]));if(!bt(1).disabled)e.push('a rango III con un solo artefacto');P.rec.artefactos=2;irNegro({id:3,tipo:'negro'});bt(1).click();return e});
  afirmar(!r.length,r.join(' | '));await p.waitForSelector('.carta-niv');await esperar(300);await p.click('.carta-niv');await esperar(400);afirmar(await p.evaluate(()=>P.cap.armas[1].t===3&&!!P.cap.armas[1].r&&P.rec.artefactos===0),'al llegar a rango III no se elige rama');
  /* la barra: rayas y saltos, y el panel desde cualquier pantalla */
  for(const f of['irMapa()',"irEstacion(P.mapa.nodos[0],'mer')","irNave('nave')"]){await p.evaluate(f=>{cerrarModales();P.rec.combustible=5;eval(f)},f);await esperar(200);const t=await p.evaluate(()=>[document.querySelectorAll('.rayas .on').length,document.querySelector('.rec-lista .lbl').textContent].join());afirmar(t==='5,5 saltos',f+': el depósito dice '+t);await p.click('.rec-lista');const m=await p.evaluate(()=>document.querySelectorAll('.lleva-l .item').length);afirmar(m===4,f+': la barra no explica los recursos');await p.click('[data-a="cierraLleva"]');afirmar(await p.evaluate(()=>!document.querySelector('.lleva')),f+': el panel no se cierra')}
  afirmar(await p.evaluate(()=>{P.nave.id='almirante';P.rec.combustible=3;irMapa();return document.querySelector('.rec-lista .lbl').textContent==='1 salto'&&document.querySelector('.dep').classList.contains('poco')}),'con el Almirante no cuenta el doble de gasto');return p},

 'recursos: ningún suceso, contrato ni destino usa los que ya no existen':async b=>{const p=await abrir(b);await partida(p);
  const r=await p.evaluate(()=>{let hechos=0;const e=[],viejo=/\braciones|\bmineral\b|\d+ piezas|\d+ (de )?chatarra/i,K='artefactos,combustible,cr,repuestos',mira=q=>{const k=Object.keys(P.rec).sort().join();if(k!==K||Object.values(P.rec).some(v=>!(v>=0)))e.push(q+': '+JSON.stringify(P.rec));P.rec={cr:500,repuestos:500,combustible:20,artefactos:9}},txt=(q,t)=>{if(viejo.test(t))e.push(q+' dice «'+t+'»')};mira('al empezar');
   nuevoTrip(P,'ondo');nuevoTrip(P,'brask');for(const E of EVENTOS){try{txt(E.id,typeof E.d==='function'?E.d(P):E.d)}catch(x){}for(const o of E.op){txt(E.id,o.t);for(let i=0;i<4;i++){try{const t=o.ef(P);if(typeof t==='string')txt(E.id,t);if(t&&t.gana)txt(E.id,String(t.gana(P)))}catch(x){if(!/null|undefined/.test(x.message))e.push(E.id+' '+x.message)}mira(E.id)}}}
   for(const c of Object.keys(CAMP_DATOS)){P.campana=c;for(let s=1;s<=numSectores();s++){P.sector=s;P.mapa=generarSector(s);P.nodo=P.mapa.inicio;for(const t in LLEGADAS){if(['estacion','jefe','elite'].includes(t))continue;for(let i=0;i<9;i++){const n={...P.mapa.nodos[1],tipo:t};try{cerrarModales();LLEGADAS[t](n,'');const L=[...document.querySelectorAll('.capa button:not([disabled])')];txt(c+'/'+t,(UI.querySelector('.capa')||UI).textContent);const q=L[i];if(!q)break;q.click();hechos++;txt(c+'/'+t,(UI.querySelector('.capa')||UI).textContent)}catch(x){}C=null;escena='mapa';mira(c+'/'+t)}}
     P.mapa=generarSector(s);P.nodo=P.mapa.inicio;delete P.mapa.nodos[P.nodo].ofertas;for(const o of ofertasContrato(P.mapa.nodos[P.nodo]))txt('contrato',o.n+' '+o.d)}}
   for(const k in TIPOS)txt(k,TIPOS[k].d);for(const s of Object.values(AYUDA))for(const[a,t]of s[2])txt('ayuda '+a,t);for(const m of LEGADO_MEJ)txt(m.id,m.d);for(const d of SHIPS)if(d.rasgo)txt(d.id,d.rasgo.v+' '+d.rasgo.c);if(hechos<150)e.push('solo se han probado '+hechos+' decisiones');return[...new Set(e)].slice(0,12)});
  afirmar(!r.length,r.join(' | '));return p},

 /* ---------- la guía paso a paso (js/guia.js) ---------- */
 'guía de la carta: se avanza haciéndolo, lo demás no responde, se puede saltar y sale una sola vez':async b=>{const p=await abrir(b);
  await p.evaluate(()=>{OPC.consejos=true;OPC.dialogos=false;LEG.prologo=1;LEG.consejos=[];LEG.fichas=new Proxy({},{get:()=>1});nuevaPartida('varo','mula',{});prepararPartida();irMapa()});
  const va=()=>p.evaluate(()=>[GUIA.activa,GUIA.paso_,mapaSel,escena].join()),espera=v=>p.waitForFunction(v=>GUIA.activa+GUIA.paso_===v,v,{timeout:6000}).catch(async()=>{throw new Error('no llega a '+v+': '+await va())});
  const nodo=q=>p.evaluate(q=>{const J=JUEGO.getBoundingClientRect(),[x,y]=mapaPos(P.mapa.nodos[q==='jefe'?P.mapa.jefe:vecinos(P.nodo)[0]]);return[J.left+x*J.width/W,J.top+y*J.height/H]},q),centro=s=>p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},s);
  await espera('mapa0');await p.mouse.click(...await nodo());await p.mouse.click(...await centro('#btn-nave'));await esperar(150);afirmar(await va()==='mapa,0,,mapa','mientras se explica la meta se puede tocar lo demás: '+await va());
  await p.click('#guia [data-g=ok]');await espera('mapa1');await p.click('.rec-lista',{force:true}).catch(()=>{});afirmar(await p.evaluate(()=>/repuestos/.test(GUIA.cinta.textContent)&&!UI.querySelector('.lleva')),'no se explica lo que llevas');await esperar(300);await p.click('#guia [data-g=ok]');await espera('mapa2');await p.mouse.click(...await nodo('jefe'));await p.mouse.click(...await centro('#btn-nave'));await esperar(150);afirmar(await va()==='mapa,2,,mapa','se puede tocar algo que no es un destino: '+await va());
  await p.mouse.click(...await nodo());await espera('mapa3');await esperar(300);await p.click('#guia [data-g=ok]');await espera('mapa4');await esperar(300);/* con el teclado también */await p.keyboard.press('Enter');await espera('mapa5');
  await p.mouse.click(...await centro('[data-a=desel]'));await esperar(150);afirmar(/^mapa,5,\d+,mapa$/.test(await va()),'se puede cancelar el destino en el último paso: '+await va());
  await p.click('[data-a=saltar]');await p.waitForFunction(()=>!GUIA.activa&&P.stats.saltos===1,null,{timeout:5000});
  await p.evaluate(()=>{C=null;P.pendiente=null;P.rec.cr=P.rec.repuestos=0;cerrarModales();irMapa()});await esperar(700);afirmar(await p.evaluate(()=>GUIA.activa!=='mapa'&&LEG.consejos.includes('mapa')),'la guía de la carta sale dos veces');
  /* después del primer salto, si hay algo que mejorar, el botón de la nave; y al entrar, la nave */
  await p.evaluate(()=>{GUIA.activa&&GUIA.acaba();LEG.consejos=['mapa','recursos'];P.rec.cr=P.rec.repuestos=999;irMapa()});await espera('botonNave0');await p.click('#btn-nave');await espera('nave20');
  /* saltarla: se cierra y no vuelve */
  await p.click('#guia [data-g=no]');afirmar(await p.evaluate(()=>!GUIA.activa&&!CONSJ&&LEG.consejos.includes('nave2')&&LEG.consejos.includes('botonNave')),'saltar la explicación no la cierra del todo');
  /* con los consejos apagados no sale; «Repetir el tutorial» la trae de vuelta */
  await p.evaluate(()=>{OPC.consejos=false;LEG.consejos=[];irMapa()});await esperar(700);afirmar(await p.evaluate(()=>!GUIA.activa),'sale con los consejos apagados');
  await p.evaluate(()=>irOpciones(irTitulo));await p.click('[data-a=rep]');afirmar(await p.evaluate(()=>LEG.repite===1&&!LEG.consejos.length),'«Repetir el tutorial» no trae la guía de vuelta');return p},

 'guía de los combates: la oleada espera, cada paso se da al hacerlo y luego se pelea de verdad':async b=>{const p=await abrir(b);
  const monta=(t,o={})=>p.evaluate(([t,o])=>{cerrarModales();if(GUIA.activa)GUIA.acaba();C=null;OPC.consejos=true;OPC.dialogos=false;LEG.prologo=1;LEG.huida=o.huida||0;LEG.rec={...LEG.rec,combates:o.n||0};LEG.repite=0;LEG.consejos=o.vistos||[];LEG.fichas=new Proxy({},{get:()=>1});nuevaPartida('varo','mula',{});prepararPartida();combatir({...combateDe(t,1),mision:null,...o.cfg},()=>{})},[t,o]);
  const espera=v=>p.waitForFunction(v=>GUIA.activa+GUIA.paso_===v,v,{timeout:9000}).catch(async()=>{throw new Error('no llega a '+v+': '+await p.evaluate(()=>[GUIA.activa,GUIA.paso_,C&&C.estado].join()))});
  await monta('mercante');await espera('combate0');
  let r=await p.evaluate(()=>{const t=C.timer;C.pl.hp=1;for(let i=0;i<240;i++)pasoCombate(1/30);return{t:Math.abs(C.timer-t)<.1,en:C.en.length,vida:C.pl.hp>=C.pl.max*.6,obj:!C.obj,paso:GUIA.paso_,pasos:GUIA.pasos.length}});
  afirmar(r.t&&!r.en&&r.vida&&r.obj&&r.paso===0&&r.pasos===5,'la oleada no espera: '+JSON.stringify(r));
  await p.keyboard.down('d');await p.waitForFunction(()=>GUIA.paso_>0,null,{timeout:6000});await p.keyboard.up('d');r=await p.evaluate(()=>C.en.length);afirmar(r===2,'para atacar salen '+r+' enemigos, no 2');
  await p.evaluate(()=>golpe(C.en[0],9999,'#fff'));await espera('combate2');await esperar(250);await p.evaluate(()=>{const d=C.dr[C.dr.length-1];C.pl.x=d.x;C.pl.y=d.y});await espera('combate3');
  await p.waitForFunction(()=>C.pl.hab<=0&&C.en.length>=3,null,{timeout:4000}).catch(()=>{throw new Error('la habilidad no está lista o no hay contra quién usarla')});await p.keyboard.press('Space');await espera('combate4');await esperar(400);
  r=await p.evaluate(()=>{const n=C.t;pasoCombate(1/30);return{est:C.estado,quieto:C.t===n}});afirmar(r.est==='tutorial'&&r.quieto,'el combate no se para mientras se lee: '+JSON.stringify(r));
  await p.click('#guia [data-g=ok]');r=await p.evaluate(()=>{const t=C.timer;C.pl.hp=C.pl.max=9999;for(let i=0;i<120;i++){if(C.estado==='nivel'){cerrarModales();C.estado='jugando'}pasoCombate(1/30)}return{est:C.estado,g:C.guia,act:GUIA.activa,baja:C.timer<t-2,en:C.en.length}});
  afirmar(!r.g&&!r.act&&r.baja&&r.en>0,'al acabar la guía no empieza la oleada: '+JSON.stringify(r));
  /* la segunda vez, nada */
  await monta('mercante',{vistos:['combate']});await esperar(900);afirmar(await p.evaluate(()=>!GUIA.activa&&!C.guia&&!C.guiaId),'la guía del combate sale dos veces');
  /* duelo de naves: la postura hay que cambiarla */
  await monta('pecio',{vistos:['combate']});await espera('duelo0');afirmar(await p.evaluate(()=>GUIA.pasos.join())==='Ataca,Cambia de postura,Usa la habilidad,Tus cazas','duelo: '+await p.evaluate(()=>GUIA.pasos.join()));
  await p.evaluate(()=>golpe(C.en[0],9999,'#fff'));await espera('duelo1');await esperar(500);afirmar(await p.evaluate(()=>GUIA.paso_)===1,'la postura se da por hecha sola');await p.keyboard.press('e');await espera('duelo2');
  /* planeta: quien ya sabe pelear a pie solo ve las grietas */
  await monta('planeta',{vistos:['combate'],cfg:{geiser:1}});await espera('planeta0');afirmar(await p.evaluate(()=>GUIA.pasos.join())==='Las grietas','planeta: '+await p.evaluate(()=>GUIA.pasos.join()));
  /* jefe: solo a quien empieza; ni al que jugó el prólogo ni al que ya lleva combates */
  const jefe=q=>p.evaluate(q=>{LEG.huida=q.h;LEG.rec.combates=q.n;LEG.consejos=[];C=null;iniciarCombate({...SECTORES[0].elite(),sector:1},()=>{});return C.guiaId||''},q);
  r=[await jefe({h:0,n:2}),await jefe({h:1,n:2}),await jefe({h:0,n:9})].join('|');afirmar(r==='jefe||','la guía del jefe sale a quien no debe: '+r);return p},

 'la guía en cada pantalla: la cinta cabe, no tapa lo que señala y la tira de pasos se ve entera':async b=>{
  const una=async(nom,d,zurdo,ultima)=>{const p=await abrir(b,d);const r=await p.evaluate(async z=>{const mal=[];OPC.consejos=false;OPC.dialogos=false;OPC.zurdo=z;LEG.prologo=1;LEG.huida=0;LEG.rec={...LEG.rec,combates:0};LEG.fichas=new Proxy({},{get:()=>1});
    nuevaPartida('varo','mula',{});prepararPartida();P.rec.cr=P.rec.repuestos=999;P.stats.saltos=1;const cruza=(a,b,m=1)=>a.left<b.right-m&&a.right>b.left+m&&a.top<b.bottom-m&&a.bottom>b.top+m,pelea=t=>()=>{C=null;OPC.consejos=true;combatir({...combateDe(t,1),mision:null,...(t==='planeta'?{geiser:1}:{})},()=>{});OPC.consejos=false};
    const M={mapa:irMapa,recursos:irMapa,botonNave:irMapa,nave2:()=>irNave('mej'),estacion:()=>irEstacion(P.mapa.nodos.find(n=>n.tipo==='estacion')||P.mapa.nodos[0],'mer'),combate:pelea('mercante'),planeta:pelea('planeta'),duelo:pelea('pecio'),
     jefe:()=>{C=null;combatir({...SECTORES[0].elite(),sector:1},()=>{});if(PRES_J)PRES_J();C.jefe.y=60;C.jefe.entra=0;hudCombate(true)}};
    for(const id in M){LEG.consejos=[];mapaSel=null;M[id]();mideBandas();if(C)C.guiaId=null;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));GUIA.empieza(id);let n=0;
     while(GUIA.activa===id&&n++<9){const i=GUIA.paso_,q=id+' «'+GUIA.pasos[i]+'»';if(id==='mapa'&&i===2){mapaSel=null}for(let k=0;k<3;k++){GUIA.paso(.01);await new Promise(r=>requestAnimationFrame(r))}
      if(GUIA.activa!==id||GUIA.paso_!==i)continue;const J=JUEGO.getBoundingClientRect(),c=GUIA.cinta.getBoundingClientRect(),t=document.querySelector('.gu-pasos').getBoundingClientRect(),dentro=(a,m=1)=>a.left>=J.left-m&&a.right<=J.right+m&&a.top>=J.top-m&&a.bottom<=J.bottom+m;
      if(!c.width||!dentro(c))mal.push(q+': la cinta se sale');if(cruza(c,t))mal.push(q+': la cinta pisa la tira de pasos');if(!dentro(t))mal.push(q+': la tira se sale');
      for(const e of document.querySelectorAll('.gu-pasos li,.gu-pasos button')){const r=e.getBoundingClientRect();if(r.width&&(r.left<t.left-1||r.right>t.right+1))mal.push(q+': la tira corta «'+e.textContent+'»')}
      const L=[...document.querySelectorAll('.gu-aros .a1')].map(e=>e.getBoundingClientRect()),s=document.querySelector('.senalado');if(s)L.push(s.getBoundingClientRect());
      if(!L.length&&!/Muévete|Ataca/.test(GUIA.pasos[i]))mal.push(q+': no señala nada');for(const a of L){if(cruza(a,c,2))mal.push(q+': la cinta tapa lo que señala');if(a.width<14||a.height<14)mal.push(q+': el aro no se ve')}
      if(C&&!s)for(const x of['#hhab','#hpos','#hgrupo','#hjefe']){const e=document.querySelector(x);if(e&&e.getClientRects().length&&cruza(t,e.getBoundingClientRect(),2)&&e.textContent.trim())mal.push(q+': la tira pisa '+x)}
      for(const e of document.querySelectorAll('#guia button'))if(e.getClientRects().length){const r=e.getBoundingClientRect();if(TACTIL&&r.height<30)mal.push(q+': botón bajo ('+Math.round(r.height)+')');}
      /* las teclas de moverse, a la vista: en la imagen y sin nada encima */
      if(!TACTIL&&C&&GUIA.pasos[i]==='Muévete')for(const e of document.querySelectorAll('.gu-teclas i')){const r=e.getBoundingClientRect();if(!dentro(r)||cruza(r,t)||cruza(r,c))mal.push(q+': la tecla '+e.textContent+' no se ve entera')}
      /* hacerlo, o pasar */if(id==='mapa'&&i===2){mapaSel=vecinos(P.nodo)[0];pintarMapa()}else if(id==='mapa'&&i===5)GUIA.acaba();else GUIA.avanza()}
     if(!n)mal.push(id+': no sale');GUIA.acaba()}return mal},!!zurdo);
   afirmar(!r.length,nom+': '+r.join(' | '));afirmar(!p.errores.length,nom+': '+p.errores.slice(0,2).join(' | '));if(!ultima)await p.cerrar();return p};
  const D=[['ordenador',{},0,1],['alargado',devices['iPhone 14 landscape']],['zurdo',devices['iPhone 14 landscape'],1],['sin franjas',devices['iPhone SE landscape']],['tableta',devices['iPad (gen 7) landscape']],['ancho',{viewport:{width:1920,height:800}}]];
  const R=[];for(let i=0;i<D.length;i+=3)R.push(...await Promise.all(D.slice(i,i+3).map(q=>una(...q))));return R[0]},

 'inglés: cada texto tiene su traducción, y ninguna sobra':async b=>{const J=require('../herramientas/juntar.js'),{revisa}=require('../herramientas/idiomas/revisa.js');
  for(const l of J.IDIOMAS){const r=revisa(l);afirmar(!r.falta.length,'sin traducir ('+l+'): '+r.falta.slice(0,8).join(' | '));afirmar(!r.sobra.length,'traducciones de textos que ya no existen ('+l+'): '+r.sobra.slice(0,8).join(' | '))}
  /* el cómic reparte las frases entre las viñetas por su número: en los dos idiomas tiene que haber las mismas */
  const parte=t=>t.split(/(?<=[.!?…»”])\s+(?=[A-ZÁÉÍÓÚÑ¿¡«“])/).length,mal=[];
  for(const f of J.ORDEN){const D=J.dicDe(f,'en');if(!D)continue;for(const[k,v]of Object.entries(D.textos||{})){if(/[¿¡«»]/.test(v))mal.push(f+': signos españoles en «'+v+'»');if(/^cine-/.test(f)&&k[0]!=='/'&&parte(k)!==parte(v))mal.push(f+': '+parte(k)+' frases y '+parte(v)+' en «'+v+'»')}}
  afirmar(!mal.length,mal.slice(0,6).join(' | '));return abrir(b)},

 'inglés: las pantallas caben y no queda nada en español':async b=>{const{revisa,leve}=require('./pantallas.js'),mal=[],L=['se','pc'];
  const R=await Promise.all(L.map(t=>revisa(b,URL_JUEGO+'?idioma=en',t)));R.forEach((r,i)=>{for(const k in r)for(const f of r[k])if(!leve(f,k))mal.push(L[i]+' '+k+': '+f.join(' '))});
  afirmar(!mal.length,mal.length+' fallos: '+mal.slice(0,8).join(' | '));return abrir(b)},

 'idioma: el del navegador la primera vez, se cambia en Opciones y la partida sigue donde estaba':async b=>{
  const primera=async(locale,url='')=>{const c=await b.newContext({viewport:{width:900,height:560},locale}),p=await c.newPage();await p.addInitScript(()=>Object.defineProperty(navigator,'webdriver',{get:()=>false}));await p.goto(URL_JUEGO+'?sinIntro'+url);await p.waitForFunction(()=>window.RESTO_LISTO);const r=await p.evaluate(()=>IDIOMA+document.documentElement.lang+/idioma=/.test(location.href));await c.close();return r};
  const L=await Promise.all([primera('es-MX'),primera('ca-ES'),primera('en-GB'),primera('de-DE'),primera('es-ES','&idioma=en')]);afirmar(L.join()==='esesfalse,esesfalse,enenfalse,enenfalse,enenfalse','idioma de entrada: '+L);
  const p=await abrirWeb(b);await p.evaluate(()=>{OPC.consejos=false;LEG.prologo=1;LEG.consejos=['mapa','recursos'];nuevaPartida('nera','ballena',{});prepararPartida();P.rec.cr=777;guardar();irMapa();irTitulo();irOpciones(irTitulo)});
  const foto=()=>p.evaluate(()=>{const q=leer(K_PARTIDA,null);return JSON.stringify([q.cap.id,q.rec,q.nodo,q.trip.map(t=>t.id),q.mapa.nodos.map(n=>n.tipo)])}),antes=await foto();
  await Promise.all([p.waitForNavigation(),p.click('.idi [data-v="en"]')]);await p.waitForFunction(()=>window.RESTO_LISTO&&document.querySelector('[data-a="cont"]'));
  afirmar(await p.evaluate(()=>IDIOMA==='en'&&/Continue/.test(document.querySelector('[data-a="cont"]').textContent)&&/Leviathan/.test(document.title)),'no se pasa al inglés');afirmar(await foto()===antes,'la partida cambia al cambiar de idioma');
  await p.click('[data-a="cont"]');await p.waitForFunction(()=>escena==='mapa');afirmar(await p.evaluate(()=>/Kessa Belt/.test(document.body.textContent)&&P.rec.cr===777),'la partida no sigue en inglés');
  /* y de vuelta, desde la portada */
  await p.evaluate(()=>irTitulo());await Promise.all([p.waitForNavigation(),p.click('.ini-idi')]);await p.waitForFunction(()=>window.RESTO_LISTO&&document.querySelector('[data-a="cont"]'));afirmar(await p.evaluate(()=>IDIOMA==='es'&&/Continuar/.test(document.querySelector('[data-a="cont"]').textContent))&&await foto()===antes,'no se vuelve al español');return p},

 'código junto: cargado en dos archivos queda el mismo juego que con todos seguidos':async b=>{const J=require('../herramientas/juntar.js'),fs=require('fs');
  /* los nombres que declara cada archivo al principio de línea, y una huella de lo que vale cada uno al terminar de cargar */
  const N=new Set();for(const f of J.ORDEN)for(const m of fs.readFileSync(path.resolve(__dirname,'../juego/js/'+f+'.js'),'utf8').matchAll(/^(?:const|let|var|(?:async )?function\*?|class) ?([\w$]+)/gm))N.add(m[1]);
  const huella=N=>{const O={};for(const n of N){let v;try{v=(0,eval)(n)}catch(e){O[n]='!'+e.name;continue}const vis=new Set(),h=(v,d)=>{if(v===null||v===undefined)return String(v);const t=typeof v;if(t==='function')return'F'+v+Object.keys(v).map(q=>q+':'+h(v[q],d-1)).join();if(t!=='object')return t[0]+v;if(v instanceof Node||v===window)return'<dom>';if(vis.has(v)||d<0)return'#';vis.add(v);if(v instanceof Map||v instanceof Set)return'<'+v.size+'>';return'{'+Object.keys(v).map(k=>{const o=Object.getOwnPropertyDescriptor(v,k);return k+':'+(o.get?'get':h(o.value,d-1))}).join()+'}'};
    const s=h(v,6);let a=5381;for(let i=0;i<s.length;i++)a=(a*33^s.charCodeAt(i))>>>0;O[n]=a+':'+s.length}return O};
  const una=async seguido=>{const p=await b.newPage();await p.addInitScript(()=>{Math.random=()=>.42;performance.now=()=>1234.5;Date.now=()=>1.7e12});
   if(seguido)await p.route('**/dist/*.js*',r=>r.fulfill({contentType:'text/javascript',body:/juego\.js/.test(r.request().url())?J.junta(J.ORDEN):''}));
   await p.goto(URL_JUEGO+'?sinIntro');await p.waitForFunction(()=>window.RESTO_LISTO&&document.querySelector('[data-a="nueva"]'),null,{polling:100});await esperar(300);const H=await p.evaluate(huella,[...N]);await p.close();return H};
  const[A,A2,B]=await Promise.all([una(true),una(true),una(false)]),dif=Object.keys(A).filter(k=>A[k]===A2[k]&&A[k]!==B[k]);
  afirmar(Object.keys(A).length>900,'solo se comparan '+Object.keys(A).length+' nombres');afirmar(!dif.length,'al partir el código cambian: '+dif.slice(0,12).join(', ')+' (¿algo de LUEGO, en herramientas/juntar.js, se usa antes?)');return abrir(b)},

 'arranque: la puerta sale sin esperar al juego y un toque temprano no se pierde':async b=>{const ctx=await b.newContext({viewport:{width:1280,height:720},locale:'es-ES'}),p=await ctx.newPage(),errores=[];p.on('pageerror',e=>errores.push(e.message));p.errores=errores;p.cerrar=()=>ctx.close();ULTIMA=p;
  await p.addInitScript(()=>{window.CON_PUERTA=1;Object.defineProperty(navigator,'webdriver',{get:()=>false})});
  /* el código tarda: la puerta ya está, y se toca */
  let suelta;const espera=new Promise(k=>suelta=k);await p.route('**/dist/juego.js*',async r=>{await espera;r.continue()});
  p.goto(URL_JUEGO).catch(()=>{});await p.waitForSelector('#puerta',{timeout:5000});afirmar(await p.evaluate(()=>typeof irTitulo==='undefined'&&/Pulsa para empezar/.test(document.getElementById('puerta').textContent)),'la puerta espera al código');
  await p.mouse.click(640,400);afirmar(await p.evaluate(()=>PUERTA0.pide&&!!PUERTA0.ac&&document.getElementById('puerta').classList.contains('pide')),'el toque temprano no se apunta');suelta();
  /* la intro empieza sola, con el sonido permitido, y al tocar se llega a la portada con todo cargado */
  await p.waitForFunction(()=>typeof AC!=='undefined'&&AC&&AC===PUERTA0.ac&&!document.getElementById('puerta')&&performance.getEntriesByName('intro lista').length,null,{timeout:20000});await esperar(1200);afirmar(await p.evaluate(()=>!!document.querySelector('.intro-juego')&&escena==='intro'),'la intro no empieza sola');
  await p.mouse.click(640,400);await p.waitForSelector('[data-a="nueva"]',{timeout:5000});await p.waitForFunction(()=>window.RESTO_LISTO&&!document.querySelector('.intro-juego'),null,{timeout:8000});return p},

 'voces del prólogo: están todas las que se piden y no sobra ninguna':async b=>{const p=await abrir(b);const fs=require('fs'),D=path.resolve(__dirname,'../juego/audio/voces/prologo'),hay=fs.readdirSync(D).map(f=>f.replace(/\.mp3$/,''));
  const pide=await p.evaluate(()=>{const o=cargarVoz,L=new Set();cargarVoz=n=>{L.add(n);return Promise.resolve(null)};OPC.sonido=.5;OPC.voz=1;try{for(const c of Object.keys(CAPITANES))for(const a of['rook','ondo','ixa','brask'])for(const d of['rook','ondo','ixa','brask'])if(a!==d){nuevaPartida(c,'mula',{});P.trip=[];nuevoTrip(P,a);nuevoTrip(P,d);prepararPartida();PROLOGO_J.cargaVocesJ()}}finally{cargarVoz=o}return[...L]});
  const faltan=pide.filter(n=>!hay.includes(n)),/* jaleo: el fondo de la primera viñeta */sobran=hay.filter(n=>!pide.includes(n)&&n!=='jaleo');afirmar(pide.length>60&&!faltan.length&&!sobran.length,'piden '+pide.length+' · faltan: '+faltan.join(', ')+' · sobran: '+sobran.join(', '));return p},

 'sombreros: tres para todos y uno a medida de cada capitán, se compran, se ponen y se quitan':async b=>{const p=await abrirWeb(b);
  const r=await p.evaluate(()=>{const e=[],M=Object.entries(SOMBREROS).filter(([,o])=>o.cap),G=Object.entries(SOMBREROS).filter(([k,o])=>!o.cap&&k!=='base'),huella=(id,s)=>JSON.stringify(capArte2(id,0,'base',s));
   if(G.length<3||new Set(M.map(([,o])=>o.cap)).size!==Object.keys(CAPITANES).length)e.push('faltan sombreros: '+G.length+' y '+M.length);
   for(const[k,o]of Object.entries(SOMBREROS)){if(k!=='base'&&!(o.coste>0&&o.n&&o.d))e.push(k+' sin precio o sin texto');if(!o.P)continue;
    /* cabe en el lienzo del capitán (el dibujo se baja 2 puntos) y no tapa los ojos */
    for(const f of[0,1]){const[x0,y0,x1]=cajaPiezas(o.P(f));if(y0<-2||x0<.5||x1>CW2-.5)e.push(k+' se sale: '+[x0,y0,x1]);if(o.P(f).some(q=>q[0]==='p'&&pip(18,7.2,q[1])))e.push(k+' tapa los ojos')}}
   /* cada uno solo en quien le toca */
   for(const id in CAPITANES){for(const[k]of G)if((huella(id,k)!==huella(id,'base'))!==puedeSombrero(id))e.push(k+' en '+id);for(const[k,o]of M)if((huella(id,k)!==huella(id,'base'))!==(o.cap===id))e.push(k+' en '+id)}
   LEG.renombre=500;LEG.caps=['varo','okoro'];LEG.cosm=[];LEG.sombrero='base';LEG.sombreros={};irLegado('taq');return e});afirmar(!r.length,r.join(' · '));
  const pulsa=(a,k)=>p.click(`[data-a="${a}"][data-v="s:${k}"]`),lleva=()=>p.evaluate(()=>['varo','nera','okoro'].map(sombreroDe).join());
  await pulsa('cosm','tricornio');afirmar(await lleva()==='tricornio,tricornio,base','el tricornio no se lo ponen todos: '+await lleva());
  await pulsa('cosm','gele');await pulsa('cosm','bicornio');afirmar(await lleva()==='bicornio,tricornio,gele','los de medida no mandan: '+await lleva());
  afirmar(await p.evaluate(()=>LEG.renombre===500-SOMBREROS.tricornio.coste-SOMBREROS.gele.coste-SOMBREROS.bicornio.coste&&!UI.querySelector('[data-a="cosm"][data-v="s:chambergo"]')&&UI.querySelector('.leg .cuerpo').scrollTop>0),'el precio, el capitán que falta o el sitio de la lista');
  await p.reload();await p.waitForSelector('[data-a="nueva"]');afirmar(await lleva()==='bicornio,tricornio,gele','al recargar se pierden: '+await lleva());
  await p.evaluate(()=>irLegado('taq'));await pulsa('quitar','bicornio');afirmar(await lleva()==='tricornio,tricornio,gele','no se quita: '+await lleva());return p},

 'películas del Arca: el Guardián cabe en su lienzo en cada pose, Hask es de luz y al capitán se le ve cerrar la puerta':async b=>{const p=await abrir(b);
  const r=await p.evaluate(async()=>{const e=[],E=CINE.E;for(let q=0;q<5;q++){const[x0,y0,x1,y1]=cajaPiezas(E.GUARD(q));if(x0<0||y0<0||x1>E.GUARD_W||y1>E.GUARD_H)e.push('la pose '+q+' se sale: '+[x0,y0,x1,y1].map(v=>v.toFixed(1)))}
   /* de rodillas: la cabeza baja respecto a estar de pie */const alto=q=>Math.min(...E.GUARD(q).filter(p=>(p[p.length-1]||{}).k==='cabeza').map(p=>cajaPiezas([p])[1]));if(!(alto(1)>alto(0)+6))e.push('de rodillas no baja la cabeza');
   /* empujando: las manos son lo que más se adelanta, y llegan a donde se dice */const mano=Math.max(...E.GUARD(4).filter(p=>/^mano/.test((p[p.length-1]||{}).g||'')).map(p=>cajaPiezas([p])[2])),todo=cajaPiezas(E.GUARD(4))[2];if(Math.abs(mano-todo)>.6||Math.abs((mano-16-32)*3-E.GUARD_MANO)>3)e.push('las manos no llegan a la hoja: '+[mano,todo]);
   /* Hask: ni una línea negra, y se ve a través */const H=E.haskLuz(3),L=H.w*R,D=H.im.getContext('2d').getImageData(0,0,L,H.h*R).data;let negro=0,claro=0,n=0;for(let i=0;i<D.length;i+=4)if(D[i+3]>20){n++;if(D[i]<60)negro++;if(D[i+3]<120)claro++}if(!n||negro>n*.01||claro<n*.15)e.push('Hask no es un holograma: '+[n,negro,claro]);
   /* las viñetas del portazo: se compara la zona del capitán con la pared de al lado */
   CALLADO_CMC=1;OPC.dialogos=true;LEG.prologo=1;nuevaPartida('varo','mula',{campana:'arca'});prepararPartida();cerrarModales();UI.innerHTML='';cinematicaPeli('e4',()=>{},{});for(let i=0;i<400&&!window.CMC;i++)await new Promise(k=>setTimeout(k,50));
   const v=CMC.PG[0].find(q=>q.k==='E4 P02'&&q.t>8);for(let i=0;i<400&&!v.lista;i++)await new Promise(k=>setTimeout(k,50));const W2=v.im.width,A2=v.im.height,x=v.im.getContext('2d'),en=(a,b)=>[(a-v.E.x)/v.E.vw,(b-v.E.y)/v.E.vh],[ax,ay]=en(414,208),[bx,by]=en(442,264);if(ax<0||bx>1||ay<0||by>1)e.push('el capitán se sale de la viñeta');
   const rojos=(u,z,w,h)=>{const d=x.getImageData(u*W2|0,z*A2|0,Math.max(1,w*W2|0),Math.max(1,h*A2|0)).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]>150)n++;return n/(d.length/4)};const c=rojos(ax,ay,bx-ax,by-ay);if(c<.3)e.push('al capitán no se le ve: '+c.toFixed(2));return e});
  afirmar(!r.length,r.join(' · '));return p},

 'sin escenas de historia se llega igual al jefe':async b=>{const p=await abrir(b);const r=await p.evaluate(()=>{OPC.dialogos=false;OPC.consejos=false;LEG.prologo=1;const mal=[];for(const c of Object.keys(CAMP_DATOS)){nuevaPartida('varo','mula',{campana:c});prepararPartida();P.nodo=P.mapa.jefe;P.pendiente={nodo:P.nodo};try{llegarNodo();if(!UI.querySelector('.capa button'))mal.push(c+': no sale nada')}catch(e){mal.push(c+': '+e.message)}cerrarModales()}return mal});afirmar(!r.length,r.join(' · '));return p},

 'prólogo: se juega con cualquier capitán y carguero, y en el móvil':async b=>{let p=await abrir(b);
  /* cada capitán tiene su habilidad: el paso del bruto se supera use la que use */
  for(const[cap,nave]of[['marrow','ballena'],['ilse','sombra'],['okoro','arcap'],['zhe','colmena']]){
   const r=await p.evaluate(([c,n])=>{try{cerrarModales();C=null;OPC.consejos=false;LEG.prologo=1;if(!SHIPS.some(s=>s.id===n))n='mula';nuevaPartida(c,n,{});prepararPartida();
     const sim=(cond,s)=>{let k=0;while(C&&!cond()&&k++<s*30)pasoCombate(1/30);return!!(C&&cond())};window.__auto=true;PROLOGO_J.jugar(PROLOGO_J.J1,()=>{});
     if(!sim(()=>C.pj.paso>=6.5,260))return'no llega al muelle (paso '+C.pj.paso+')';dibujaCombate(G);const e=PROLOGO_J.PJG.esc;if(!(e[0]>470&&e[0]<W-20))return'la escotilla queda fuera del muelle: '+e[0];
     if(!sim(()=>C.pj.paso>=8,90))return'el bruto no se supera con la habilidad '+C.pl.habK;
     C=null;PROLOGO_J.jugar(PROLOGO_J.J2,()=>{});if(!sim(()=>C.pj.paso>=2,60))return'J2: no se esquiva la ráfaga';dibujaCombate(G);C=null;return''}catch(x){return String(x)}},[cap,nave]);
   afirmar(!r,cap+' con '+nave+': '+r)}
  await p.evaluate(()=>{window.__auto=false});afirmar(!p.errores.length,'errores con otros capitanes: '+p.errores.slice(0,2).join(' | '));await p.cerrar();
  /* en el móvil: el botón de la habilidad se ve y se puede pulsar, y los avisos van más grandes */
  p=await abrir(b,devices['iPhone SE landscape']);
  await p.evaluate(()=>{OPC.consejos=false;LEG.prologo=1;nuevaPartida('varo','mula',{});prepararPartida();cerrarModales();PROLOGO_J.jugar(PROLOGO_J.J1,()=>{});for(let i=0;i<80;i++)pasoCombate(1/30);dibujaCombate(G)});
  const m=await p.evaluate(()=>{const b=document.getElementById('hhab').getBoundingClientRect(),J=document.getElementById('juego').getBoundingClientRect();return{tactil:TACTIL,w:Math.min(b.width,b.height),dentro:b.right<=J.right+1&&b.bottom<=J.bottom+1,boc:C.pj.boc&&C.pj.boc.k}});
  afirmar(m.tactil&&m.w>=30&&m.dentro&&m.boc==='mueve','en el móvil no se ve bien el prólogo: '+JSON.stringify(m));return p}
};

/* ---------- ejecución ---------- */
(async()=>{const b=await chromium.launch();let ok=0,mal=0;const t0=Date.now();
 for(const[k,[nombre,f]]of Object.entries(PRUEBAS).entries()){if(filtro&&!nombre.includes(filtro))continue;if(PARTE[1]&&k%PARTE[1]!==PARTE[0]-1)continue;let p;
  try{p=await f(b);afirmar(!p.errores.length,'errores de JavaScript: '+p.errores.slice(0,3).join(' | '));console.log('  OK     '+nombre+(p.nota?'  — '+p.nota:''));ok++}
  catch(e){console.log('  FALLO  '+nombre+'\n      '+e.message.split('\n').slice(0,process.env.DETALLE?6:1).join('\n      '));mal++;
   if(ULTIMA){try{const fs=require('fs'),dir=path.join(__dirname,'fallos');fs.mkdirSync(dir,{recursive:true});const arch=path.join(dir,nombre.split(':')[0].replace(/[^a-záéíóúñ0-9]+/gi,'-')+'.png');
    await ULTIMA.screenshot({path:arch});console.log('      captura: '+path.relative(process.cwd(),arch)+(ULTIMA.errores.length?'\n      errores de la página: '+ULTIMA.errores.slice(0,3).join(' | '):''))}catch(x){}}
   p=p||ULTIMA}
  finally{ULTIMA=null;if(p&&p.cerrar)await p.cerrar().catch(()=>{})}}
 console.log(`\n${ok} correctas, ${mal} fallidas (${((Date.now()-t0)/1000).toFixed(1)} s)`);await b.close();process.exit(mal?1:0)})();
