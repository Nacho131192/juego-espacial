/* La Sombra del Leviatán: pantallas y menús (interfaz en HTML sobre el lienzo) */
const UI=document.getElementById('ui');
let escena='titulo',ACC={},alEsc=null,IMGS=[];
const im=(c,w)=>{if(w)c.style.width=w+'cqw';IMGS.push(c);return`<i data-im="${IMGS.length-1}"></i>`};
const ponerImgs=el=>{el.querySelectorAll('[data-im]').forEach(n=>n.replaceWith(IMGS[+n.dataset.im]));ponerTags(el)};
/* muchos rótulos vienen en mayúsculas de cuando eran luces de consola: se escriben como texto, con los nombres propios en su sitio */
function ponerTags(el){for(const e of el.querySelectorAll('.tag:not(.et):not(.tx)')){e.classList.add('tx');const w=document.createTreeWalker(e,4);let n,pri=1;while(n=w.nextNode())if(n.data.trim()){const t=deCaja(n.data);n.data=pri||!/^[A-ZÁÉÍÓÚÑ]{2}/.test(n.data.trim())?t:t.replace(/^(\s*)(.)/,(q,a,b)=>a+b.toLowerCase());pri=0}}}
/* en un portal, Escape saca de la pantalla completa: la tecla sigue valiendo para volver, pero no se anuncia */
const sinEsc=h=>PORTAL?h.replace(/<span class="k2">Esc<\/span>/g,''):h;
function render(html,acc={},esc=null){/* un consejo del tutorial no sobrevive a un cambio de pantalla */if(typeof CONSJ!=='undefined'&&CONSJ&&CONSJ.esc!==escena)cerrarConsejo();acento();UI.innerHTML=sinEsc(html);ponerImgs(UI);IMGS=[];ACC=acc;alEsc=esc}
function modal(html,acc={},clase='modal panel'){if(typeof CONSJ!=='undefined'&&CONSJ&&!CONSJ.guia/* la guía se esconde mientras y sigue después */)cerrarConsejo();const d=document.createElement('div');d.className='capa';d.innerHTML=`<div class="${clase}">${sinEsc(html)}</div>`;ponerImgs(d);IMGS=[];UI.appendChild(d);if(!/subida|pausa/.test(clase))sfx('abre');Object.assign(ACC,acc);const f=d.querySelector('button:not([disabled])');f&&f.focus();return d}
const cerrarModales=()=>UI.querySelectorAll('.capa').forEach(c=>c.remove());
/* ---------- sonido de los menús (js/efectos.js): cada botón suena a lo que hace ----------
   al pulsar, el papel del botón; lo que consigue (comprar, reparar…) lo pone después su propia acción */
const SON_BOTON={volver:'cierra',atras:'cierra',no:'cierra',no2:'cierra',cerrar:'cierra',salir:'cierra',tab:'pestana',selN:'estante',nave:'estante',cap:'estante',cara:'cartaGira',rel:'estante',poner:'estante',zarpar:'ruta',luchar:'ruta',ir:'ruta',sig:'pagina',pasar:'pagina',m:'cartaElige',seguir:null,otra:null,post:null,saltar:null};
const sonBoton=b=>{const k=SON_BOTON[b.dataset.a];return k===undefined?'click':k||'click'};
/* un botón apagado también contesta: no se puede */
UI.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b&&b.disabled){audio();sfx('error')}},true);
/* pasar el ratón o el foco por encima: un roce, muy bajo */
let focoS=null;for(const ev of['pointerover','focusin'])UI.addEventListener(ev,e=>{if(ev==='pointerover'&&e.pointerType!=='mouse')return;const b=e.target.closest('button');if(!b||b===focoS)return;focoS=b;if(!b.disabled&&AC)sfx(b.classList.contains('carta-niv')?'carta':'foco')});
/* lo que hace un botón. El reto del día lo envuelve para que la suerte de cada decisión sea la misma para todos */
let accionMenu=(f,b)=>f(b.dataset.v,b);
UI.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(b._toque&&performance.now()-b._toque<900)return;audio();/* recién abierto, puede faltar lo que llega después de la portada */if(window.RESTO_LISTO===false){b.classList.add('espera');RESTO.then(()=>{b.classList.remove('espera');if(b.isConnected)b.click()});return}sfx(sonBoton(b));const f=ACC[b.dataset.a]||ACC_FIJA[b.dataset.a];f&&accionMenu(f,b)});
/* botones de combate (habilidad, Pulso): en táctil saltan al apoyar el dedo, para poder usarlos sin soltar el mando
   (el móvil no da «clic» si hay otro dedo en la pantalla); el clic que llega después se ignora */
UI.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;const b=e.target.closest('.hab[data-a]');if(!b||b.disabled)return;e.preventDefault();b._toque=performance.now();audio();sfx('click');const f=ACC[b.dataset.a];f&&f(b.dataset.v,b)});
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;UI.appendChild(d);setTimeout(()=>sfx('cartela'),180);setTimeout(()=>d.remove(),2700)}
const barra=(v,mx,col)=>`<div class="bar"><i style="width:${Math.max(0,Math.min(100,v/mx*100))}%;background:${col}"></i></div>`;
const pips=(l,mx)=>'■'.repeat(l)+'□'.repeat(Math.max(0,mx-l));
const RCOL={cr:'#ffd34d',repuestos:'#8fd0e6',combustible:'#ff9a3c',artefactos:'#5cff9a'};
const RNOM={cr:'CRÉDITOS',repuestos:'REPUESTOS',combustible:'COMBUSTIBLE',artefactos:'ARTEFACTOS'};
/* el nombre en una frase: «1 artefacto», «3 repuestos» */
const nomRec=(k,v)=>{const n=RNOM[k].toLowerCase();return v===1&&n.endsWith('s')?n.slice(0,-1):n};
/* acciones que valen en cualquier pantalla */
const ACC_FIJA={lleva:()=>verRecursos()};
/* barra de recursos de las vistas: la misma de la consola del mapa */
function barraSup(){return barraRec()}

/* ================= TÍTULO ================= */
/* la portada: el ojo del leviatán lo dibuja titulo.js en el lienzo; encima van el rótulo, el menú y una línea con tus cifras */
function irTitulo(){CAMP_FIJA=null;escena='titulo';C=null;const hp=hayPartida(),gp=hp?leer(K_PARTIDA,null):null,sec=gp&&gp.sector&&secDe(gp.sector,gp),G=LEG.ganadas||{};
 const op=(a,t,on,em='',cls='')=>`<button class="ini-op${on?' on':''}${cls?' '+cls:''}" data-a="${a}">${t}${em?`<em>${em}</em>`:''}</button>`,cif=(v,t)=>`<span><b>${v}</b> ${t}</span>`;
 render(`<div id="inicio" class="k"><h1 class="jt"><small>La sombra del</small><b>Leviatán</b></h1>
  <nav class="ini-menu">${hp?op('cont','Continuar',1,sec?`Sector ${ROMANOS[gp.sector]} · ${sec.n}`:''):''}${op('nueva','Nueva partida',!hp)}${typeof irReto==='function'?op('reto','Reto del día',0,retoLema(),retoCerrado()?'cerr':''):''}${op('legado','Legado')}${op('bitacora','Bitácora')}${op('ayuda','Cómo se juega')}${op('opc','Opciones')}</nav>
  <div class="ini-pie"><span class="ini-caras" title="Campañas ganadas">${CAMPS_TINTA.map(c=>`<i${G[c]?` style="background:${ACENTOS[c][0]}"`:''}></i>`).join('')}</span>${G.arca?`<span class="carta-dorada">La llave entera, ${(LEG.finales||{}).arca==='cruzar'?'cruzaste la puerta':'sellaste la puerta'}</span>`:''}${cif(LEG.renombre,'renombre')}${cif(LEG.rec.partidas,LEG.rec.partidas===1?'partida':'partidas')}${cif(LEG.rec.victorias,LEG.rec.victorias===1?'victoria':'victorias')}<span class="ini-rango">${RANGOS[rangoAct()].n}</span>
   ${PORTAL?'':`<span class="ini-nube"><span class="estado-cuenta">${SES?SES.usuario:'Sin sesión'}</span><span class="cuenta-txt" id="nubeEst">${textoNube()}</span></span><button class="ini-cuenta solo-tactil" data-a="full">Pantalla completa</button><button class="ini-cuenta" data-a="cuenta">${SES?'Cuenta':'Entrar o registrarse'}</button>`}</div>
  <span class="ini-ver">Versión ${VERSION}<button class="ini-idi" data-a="idi" data-v="${OTRO_IDIOMA}" lang="${OTRO_IDIOMA}">${IDIOMAS_J[OTRO_IDIOMA]}</button></span></div>`,
 {cont:()=>{cargar();cambiaHabGen();prepararPartida();continuarPartida()},nueva:()=>{if(hayPartida()){modal(`<h3>¿Empezar de cero?</h3><p class="dim">Hay una partida en curso. Si empiezas otra, se pierde.</p><div class="fila"><button class="mal" data-a="si">Sí, empezar otra</button><button class="sec" data-a="no">Cancelar</button></div>`,{si:()=>{borrarPartida();irNueva()},no:cerrarModales})}else irNueva()},
  reto:()=>retoCerrado()?avisaRetoCerrado():irReto(),legado:irLegado,bitacora:()=>irBitacora(),ayuda:irAyuda,opc:()=>irOpciones(irTitulo),full:pantallaCompleta,cuenta:irCuenta,idi:v=>ponIdioma(v)})}

/* ================= NUEVA PARTIDA ================= */
let selCap='varo',selNave='mula';
/* cabecera con los pasos y consola inferior, comunes a capitán y carguero */
/* pasos de «Nueva partida»: la ruta (cara de la carta) solo aparece cuando la carta se ha agrietado */
function cabNueva(paso,dcha){const pr=hayPreparativos(),ru=cartaAbierta()?1:0,ps=[...(ru?['Ruta']:[]),'Capitán','Carguero',...(pr?['Preparativos']:[])],pa=paso+ru;
 return`<div class="cab chapa"><span class="lbl">Nueva partida</span><div class="pasos">${ps.map((n,i)=>`${i?'<i></i>':''}<span class="led ${i+1<pa?'v':i+1===pa?'on':''}"></span><span class="lbl${i+1===pa?' fo':''}">${i+1} · ${n}</span>`).join('')}</div>
  <span class="etq lbl" style="margin-left:auto">${dcha}</span></div>`}
/* colores de las caras de la Carta del Vacío */
const COL_CARA={roja:'#ff5a4a',zumbido:'#b98bff',reflejo:'#7ddcf7',eco:'#9fe8d8',dorada:'#e0b84a'};
let selCamp=0;
/* estado de una cara: disponible, completada, dormida (su campaña aún no existe), sellada o sin luz */
function estadoCara(c){if(!c.id)return{t:'Sin luz',d:'Nadie sabe qué marca esta cara.',ok:0};
 if(c.frag&&!campanaEncendida(c))return{t:`Sellada · ${(LEG.fragmentos||[]).length} de ${c.frag} fragmentos`,d:c.d,ok:0};
 if(!c.lista)return{t:'Dormida',d:c.d+' Esta ruta aún no se puede seguir.',ok:0};
 if(c.obras)return{t:(c.principal?'Ruta principal':'Ruta')+' · en construcción',d:c.d+' '+c.obras,ok:1};
 return{t:campanaGanada(c.id)?'Completada · rejugable':c.principal?'Ruta principal':'Disponible',d:c.d,ok:1}}
function cristalCara(c,on){const col=COL_CARA[c.cara],N='#050409',cara=(p,f,o=1)=>`<polygon points="${p}" fill="${f}" opacity="${o}"/>`,borde=`<polygon points="20,3 36,18 20,49 4,18" fill="none" stroke="${N}" stroke-width="2.6" stroke-linejoin="round"/><path d="M4,18L20,22L36,18M20,3V22V49" fill="none" stroke="${N}" stroke-width="1.3"/>`;
 if(!col||!on)return`<svg viewBox="0 0 40 52">${cara('20,3 36,18 20,49 4,18','#2b2438')}${cara('20,3 36,18 20,22','#4a4260')}${cara('4,18 20,22 20,49','#1b1626')}${borde}${col?'':`<polyline points="14,8 22,20 16,30 24,44" fill="none" stroke="${N}" stroke-width="2.6"/>`}</svg>`;
 return`<svg viewBox="0 0 40 52">${cara('20,3 36,18 20,49 4,18',col)}${cara('20,3 36,18 20,22','#ffffff',.55)}${cara('20,3 20,22 4,18','#ffffff',.22)}${cara('4,18 20,22 20,49','#000000',.38)}${borde}<path d="M24,9L31,16" stroke="#fff" stroke-width="1.6"/></svg>`}
function irNueva(paso=cartaAbierta()?0:1){CAMP_FIJA=null;escena='titulo';
 if(paso===0){const c=CAMPANAS[selCamp]||CAMPANAS[0],e=estadoCara(c),nf=(LEG.fragmentos||[]).length;
  const placa=(q,i)=>{const s=estadoCara(q),on=s.ok;return`<button class="placa${i===selCamp?' on':''}${on?'':' apagada'}" data-a="cara" data-v="${i}"${ACENTOS[q.id]&&on?` style="--p:${ACENTOS[q.id][0]};--p2:${ACENTOS[q.id][1]};--p3:${ACENTOS[q.id][2]}"`:''}><span class="crt">${cristalCara(q,on)}<b>${q.n||'Cara agrietada'}</b><span class="lbl">${s.t}</span></span></button>`};
  render(`<div class="np carta-v k">${cabNueva(0,'Carta del Vacío')}
   <div class="placas">${CAMPANAS.map(placa).join('')}</div>
   <div class="ficha-ruta chapa rem"><div class="txt"><span class="lbl" style="color:${COL_CARA[c.cara]||'#8a93a0'}">${e.t}</span><h2 class="jt">${c.n||'Cara agrietada'}</h2><p>${e.d}</p></div>
    <div class="frag"><div class="rombos"><span class="lbl">Fragmentos</span>${[0,1,2].map(i=>`<i class="${i<nf?'on':''}"></i>`).join('')}</div><span class="tenue">Cada fragmento que llevas hace brillar más la carta: las rutas siguientes serán más duras.</span></div></div>
   <div class="pie chapa rem"><button class="tecla" data-a="volver" style="width:12.5cqw"><span class="led"></span>Volver<span class="k2">Esc</span></button><div class="rejilla"></div>
    <button class="tecla on" data-a="sig" style="width:23.4cqw" ${e.ok?'':'disabled'}><span class="led on"></span>Siguiente: capitán<span class="k2">Intro</span></button></div></div>`,
   {cara:v=>{selCamp=+v;irNueva(0)},volver:irTitulo,sig:()=>{if(estadoCara(CAMPANAS[selCamp]).ok)irNueva(1)}},irTitulo);return}
 if(paso===1){const ids=Object.keys(CAPITANES),c=CAPITANES[selCap],lock=!LEG.caps.includes(selCap),A=ARMAS[c.arma],libres=ids.filter(id=>LEG.caps.includes(id)).length;
  const casilla=id=>{const q=CAPITANES[id],l=!LEG.caps.includes(id);return`<button class="casilla${selCap===id?' on':''}${l?' bloq':''}" data-a="cap" data-v="${id}">${im(retratoCap(id,90))}<span>${q.n}</span>
   <span class="lbl">${selCap===id&&!l?(q.fem?'Elegida':'Elegido'):l?(q.coste?q.coste+' renombre':'Bloqueado'):'Disponible'}</span></button>`};
  /* atributos en barras y la habilidad, que es lo que de verdad distingue a un capitán de otro */
  const hb=HAB[c.hab],alt=Object.values(HAB).find(h=>h.cap===selCap),barra=(n,v,mx)=>`<span class="lbl">${n}</span><div class="cap-barra"><div class="pista"><div class="medidor" style="width:${Math.min(100,v/mx*100)}%"></div></div><span class="jt fo">${v}</span></div>`;
  const accion=lock?(c.coste?`<div class="aviso chapa"><span class="led${LEG.renombre>=c.coste?' on':''}"></span><span>${LEG.renombre>=c.coste?'Tienes renombre suficiente para desbloquearlo.':'Te falta renombre para desbloquearlo.'}</span><button class="btnf${LEG.renombre>=c.coste?' on':''}" data-a="desb" data-v="${selCap}" ${LEG.renombre<c.coste?'disabled':''}>Desbloquear · ${c.coste}</button></div>`
   :`<div class="aviso chapa"><span class="led r"></span><span>${c.de||'Se desbloquea más adelante.'}</span></div>`):'';
  render(`<div class="np k">${cabNueva(1,'Renombre <b class="oro">'+LEG.renombre+'</b>')}
   <div class="expediente cap bisel"><div class="crt">
    <div style="display:flex;flex-direction:column;gap:.94cqw"><div class="retrato esqs"><span class="esq a"></span><span class="esq b"></span><span class="esq c"></span><span class="esq d"></span>${im(copiaT(filoT(retratoCap(selCap,180),'#ffffff',5)))}</div></div>
    <div class="ficha"><span class="lbl fo">${lock?'Expediente sellado':c.fem?'Capitana elegida':'Capitán elegido'}</span><h2 class="jt">${c.n}</h2><p>${c.d}</p>
     <div class="datos">${barra('Vida',c.vida,40)}${barra('Velocidad',c.vel,110)}${lock?'':`<span class="lbl">Maestría</span><span>${textoMaes(selCap).replace(/^MAESTR[IÍ]A\s*/i,'')}</span>`}</div></div>
    <div class="cap-equipo"><div class="arma etq hab"><div class="bisel"><div class="crt">${im(big(icono(icoHab(c.hab)),30),4.4)}</div></div><div class="col"><span class="lbl oro">Habilidad · ${hb.cd} s</span><b>${hb.n}</b><span class="tenue">${hb.d}</span>${alt?`<span class="lbl alt">Con maestría 2: ${alt.n}</span>`:''}</div></div>
     <div class="arma etq"><div class="bisel"><div class="crt">${im(big(icono(A.icono),48),4.4)}</div></div><div class="col"><span class="lbl">Arma inicial</span><b>${A.n}</b><span class="tenue">${A.d||''}</span></div></div></div>
   </div></div>
   <div class="rejilla-caps"><div class="tit"><span class="lbl">Registro de capitanes</span><span class="lbl">${libres} de ${ids.length} disponibles</span></div>
    <div class="caps">${ids.map(casilla).join('')}</div>${accion||`<div class="dificultad"><div class="tit"><span class="lbl">Dificultad</span><span class="lbl">Mismo renombre y trofeos en las tres</span></div><div class="dif-tres">${DIF_K.map(k=>`<button class="btn-dif${k===difElegida()?' on':''}" data-a="dif" data-v="${k}"><b>${DIFICULTADES[k].n}</b><span>${DIFICULTADES[k].d}</span></button>`).join('')}</div></div>`}</div>
   <div class="pie chapa rem"><button class="tecla" data-a="volver" style="width:12.5cqw"><span class="led"></span>Volver<span class="k2">Esc</span></button><div class="rejilla"></div>
    <button class="tecla on" data-a="sig" style="width:21.9cqw" ${lock?'disabled':''}><span class="led on"></span>Siguiente: carguero<span class="k2">Intro</span></button></div></div>`,
   {cap:v=>{selCap=v;irNueva(1)},dif:v=>{LEG.dif=v;guardarLegado();irNueva(1)},desb:v=>{const q=CAPITANES[v];if(q.coste&&LEG.renombre>=q.coste){LEG.renombre-=q.coste;LEG.caps.push(v);guardarLegado();selCap=v;sfx('logro');irNueva(1)}},volver:()=>cartaAbierta()?irNueva(0):irTitulo(),sig:()=>{if(LEG.caps.includes(selCap))irNueva(2)}},()=>cartaAbierta()?irNueva(0):irTitulo());return}
 if(!SHIPS.some(s=>s.id===selNave))selNave='mula';
 const d=SHIPS.find(s=>s.id===selNave),st=Object.entries(d.st),pr=hayPreparativos(),libre=naveLibre(d.id),azar=d.id==='remiendo';
 /* ficha: atributos, rasgo de la nave y, si está bloqueada, su precio */
 const hN=HAB[habNave(d.id)],rasgo=`<div class="rasgo"><span class="lbl oro">Habilidad</span><span>${hN.n}: ${hN.d.charAt(0).toLowerCase()+hN.d.slice(1)}</span></div>`+(d.rasgo?`<div class="rasgo"><span class="lbl ok">Ventaja</span><span>${d.rasgo.v}</span><span class="lbl rojo">Coste</span><span>${d.rasgo.c}</span></div>`:'');
 const pl=d.precio?precioNave(d):null,compra=libre?'':`<div class="compra"><span class="lbl">Precio de la licencia${pl.rebaja?' · <span class="ok">a mitad de precio</span>':''}</span><div class="precio"><span class="jt fo">${pl.ren}</span><span class="lbl">renombre</span><span class="jt" style="color:var(--oro)">${pl.tro}</span><span class="lbl">${pl.tro===1?'trofeo':'trofeos'}</span></div>
   <button class="btnf" data-a="comprar" ${puedeComprarNave(d)?'':'disabled'}>Desbloquear</button><span class="tenue">Tienes ${LEG.renombre} de renombre y ${trofeos(campNave(d))} ${trofeos(campNave(d))===1?'trofeo':'trofeos'}${campNave(d)!==CAMPANA?' de '+campDe(campNave(d)).n:''}. Los trofeos se ganan venciendo lugartenientes (1), jefes (3) y la campaña (5).${d.precio.req?(campanaGanada(d.precio.req)?'':' Solo se puede comprar después de ganar '+campDe(d.precio.req).n+'.'):pl.rebaja?'':' Si te cruzas con su historia en una partida, la licencia costará la mitad.'}</span></div>`;
 const casilla=s=>{const ok=naveLibre(s.id);return`<button class="casilla nav${selNave===s.id?' on':''}${ok?'':' bloq'}" data-a="nave" data-v="${s.id}" title="${s.n} · ${s.cls}">${im(imgNave(s.id,null,48,72))}<span class="col"><b>${s.n}</b><span class="lbl">${ok?(selNave===s.id?'Elegida':'Libre'):'Bloqueada'}</span></span></button>`};
 render(`<div class="np k">${cabNueva(2,CAPITANES[selCap].n)}
  <div class="dique bisel${libre?'':' bloq'}"><div class="crt">${libre?'':'<span class="lbl">Sin licencia</span>'}${im(copiaT(filoT(imgNave(d.id,null,96,144),'#ffffff',4)))}</div></div>
  <div class="tecnica chapa rem"><div class="txt"><span class="lbl fo">${d.cls}</span><h2 class="jt">${d.n}</h2><p>${d.d}</p>${rasgo}</div>
   <div class="der"><div class="barras">${st.map(([k,v])=>`<span class="lbl">${k}</span><div class="pista${azar?' azar':''}"><div class="medidor" style="width:${azar?60:v*20}%"></div></div><span class="jt fo">${azar?'?':v}</span>`).join('')}</div>${compra}</div></div>
  <div class="naves">${SHIPS.map(casilla).join('')}</div>
  <div class="pie chapa rem"><button class="tecla" data-a="atras" style="width:12.5cqw"><span class="led"></span>Atrás<span class="k2">Esc</span></button><div class="rejilla"></div>
   <button class="tecla on" data-a="zarpar" style="width:23.4cqw" ${libre?'':'disabled'}><span class="led on"></span>${pr?'Siguiente: preparativos':'Zarpar con '+CAPITANES[selCap].n}<span class="k2">Intro</span></button></div></div>`,
  {nave:v=>{selNave=v;irNueva(2)},atras:()=>irNueva(1),comprar:()=>{if(comprarNave(d.id)){sfx('logro');charla('nave_'+d.id,()=>{toast(d.n+' desbloqueada.');irNueva(2)})}else irNueva(2)},
   zarpar:()=>{if(!naveLibre(selNave))return;pr?irPreparativos():zarparCon({})}},()=>irNueva(1))}

function prepararPartida(){registrarCap(P.cap.id);registrarNave();P.trip.forEach(registrarTrip);ICONOS_MAPA=null}
/* quien cerró el juego a mitad del prólogo, sin haber dado ni un salto, lo encuentra otra vez donde empieza */
function continuarPartida(){if(!LEG.prologo&&!P.stats.saltos&&!P.pendiente&&!P.dia)empezarPrologo();else if(P.pendiente)llegarNodo();else irMapa()}

/* ================= MAPA ================= */
function irMapa(){if(escena!=='mapa')sfx('mapa');escena='mapa';mapaSel=null;pintarMapa();pideLamina(estacionDe().img);setTimeout(consejosMapa,400);setTimeout(subidaInicial,300);setTimeout(ramasPendientes,900)}
/* Instructor de abordaje: el capitán zarpa en nivel 2 y elige su mejora en cuanto llega al mapa (sin nada más abierto) */
function subidaInicial(){if(!P||!P.subidaIni||escena!=='mapa')return;if(UI.querySelector('.capa')||(typeof CONSJ!=='undefined'&&CONSJ)){setTimeout(subidaInicial,700);return}
 P.subidaIni=0;sfx('nivel');
 mostrarSubida(cartasNivel(),m=>{const a=aplicarCarta(m),fin=()=>{alEsc=menuPausa;guardar();toast('Instructor de abordaje: '+m.n+'.')};if(a)elegirRama(a,fin);else fin()},{otra:cartasNivel})}
/* barra de recursos de la consola (mapa) */
/* lo que llevas (créditos, repuestos, artefactos y combustible) y cómo están la nave y el capitán. El combustible es un depósito: cada
   raya, una unidad, y al lado los saltos que dan. Al tocarla se explica cada recurso */
const icoBarra=k=>{const c=filoT(copiaT(artRec(k)),'#050409',1);c.setAttribute('aria-hidden','true');return c};
function barraRec(){const r=P.rec,cm=cascoMax(P),vm=statsCap(P).vidaMax,g=naveEs('ballenavacio')?0:naveEs('almirante')?2:1,sal=g?Math.floor(r.combustible/g):0,n=Math.max(8,Math.min(12,r.combustible)),t=!g?'sin gasto':sal+(sal===1?' salto':' saltos');
 const e=(k,v,c='')=>`<span class="rcu${c}" title="${nomRec(k,2)}">${im(icoBarra(k))}<b>${v}</b></span>`;
 return`<div class="barra-rec chapa k"><button class="rec-lista" data-a="lleva" aria-label="Lo que llevas: ${r.cr} créditos, ${r.repuestos} repuestos, ${r.artefactos} artefactos y combustible para ${t}. Pulsa para ver para qué sirve cada cosa.">
  ${e('cr',r.cr)}${e('repuestos',r.repuestos)}${e('artefactos',r.artefactos,r.artefactos?'':' cero')}<span class="rcu dep${g&&sal<2?' poco':''}" title="Combustible: ${r.combustible}">${im(icoBarra('combustible'))}<span class="rayas">${Array.from({length:n},(_,i)=>`<i${i<r.combustible?' class="on"':''}></i>`).join('')}</span><span class="lbl">${t}</span></span></button>
  <span class="vitales"><span class="rcu${P.nave.casco<cm*.35?' poco':''}" title="Casco de la nave">${im(icoBarra('casco'))}<b>${P.nave.casco}/${cm}</b></span><span class="rcu${P.cap.vida<vm*.35?' poco':''}" title="Vida del capitán">${im(icoBarra('medico'))}<b>${P.cap.vida}/${vm}</b></span></span></div>`}
/* para qué sirve cada recurso: de dónde sale y en qué se gasta */
const RECURSOS={
 cr:['En los abordajes, los contratos y vendiendo lo que te sobre.','Comprar, contratar, pagar a la tripulación y mejorar la nave.'],
 repuestos:['En los duelos de naves.','Mejorar la nave, arreglar el casco y construir o reparar cazas.'],
 artefactos:['Uno en cada planeta y otro por cada lugarteniente.','Subir de rango el arma que elijas en cualquier estación. O venderlos.'],
 combustible:['Se compra en las estaciones, en Suministros.','Saltar. Sin él, cada salto daña el casco.']};
function verRecursos(){if(UI.querySelector('.modal.lleva'))return;modal(`<span class="lbl">Lo que llevas</span><h3>Tus recursos</h3><div class="lleva-l">${Object.entries(RECURSOS).map(([k,[de,para]])=>`<div class="item">${icoRec(k)}<div class="col"><b>${P.rec[k]} ${nomRec(k,P.rec[k])}</b><span class="nota"><i>De dónde</i>${de}</span><span class="nota"><i>Para qué</i>${para}</span></div></div>`).join('')}</div><div class="fila"><button data-a="cierraLleva">Entendido</button></div>`,{cierraLleva:()=>{const c=UI.querySelector('.modal.lleva');c&&c.closest('.capa').remove()}},'modal panel k lleva')}
function pintarMapa(){const M=P.mapa,cur=M.nodos[P.nodo],vec=vecinos(P.nodo),sel=mapaSel!=null?M.nodos[mapaSel]:null,oculto=!!(sel&&(ganchoSec('marcaNodo',sel)||{}).oculto),c=costeSalto(),S=secDe(P.sector);
 const T2=sel?TIPOS[sel.tipo]:null,ame=P.amenaza;
 let lado;
 if(sel){const cs=costeSalto(sel.id),nom=sel.tipo==='planeta'?({rojo:'Planeta rojo',hielo:'Planeta helado',selva:'Planeta selvático',colonia:'Colonia caída',galeria:'Galería',colmena:'Interior de la colmena',niebla:'Banco de niebla',cristal:'Sala de cristal',archivo:'El Archivo'}[S.planeta]||T2.n):T2.n;
  const ic=filoT(iconosMapa()[oculto?'evento':sel.tipo],'#ffffff',3);
  lado=`<div class="losa"><span class="lbl">${aFrase(T2.t)}</span><h2 class="jt">${nom}</h2><div class="ico">${im(Object.assign(copiaT(ic),{className:'ico-dest'}))}</div></div>
   <div class="col" style="gap:.3cqw"><p>${T2.d}</p>
    ${esAtajo(P.nodo,sel.id)?`<p class="vi">Ruta por la tormenta: te saltas una parada${naveEs('golondrina')?'':', pero gasta más combustible'} y puede dañar el casco${danoTormenta()>1?' (doble daño en tu nave)':''}.</p>`:''}${esCorriente(P.nodo,sel.id)?'<p class="vi">Ruta de la corriente: vas a favor de la migración y el salto no gasta combustible.</p>':''}${sel.objetivo?'<p class="oro">Objetivo de un contrato.</p>':''}${sel.cond&&!oculto?htmlCond(sel.cond):''}</div>
   <div class="costes"><span class="lbl">Combustible</span><span><b>−${cs.combustible}</b> <span class="tenue">· te quedan ${Math.max(0,P.rec.combustible-cs.combustible)}</span></span>
    ${c.sueldos?`<span class="lbl">Sueldos</span><span><b>−${c.sueldos}</b> cr <span class="tenue">· con la comida</span></span>`:''}
    <span class="lbl">Persecución</span><span class="rojo" style="font-weight:600">+${avancePersecucion()}% tras el salto</span></div>
   <div class="acciones"><button class="tecla on" data-a="saltar"><span class="led on"></span>Saltar al destino</button><button class="tecla" data-a="desel">Cancelar</button></div>`}
 else{lado=`<div class="losa"><span class="lbl">Sector ${P.sector} de ${numSectores()}</span><h2 class="jt">${S.n}</h2></div><p>${S.d}</p>
   <p class="tenue">${vec.length?'Elige uno de los destinos marcados en la carta para ver qué hay y cuánto cuesta el salto. De los siguientes solo se intuye si hay combate, tienda o suceso.':''}</p>
   ${(P.contratos||[]).length?`<div class="contratos etq"><span class="lbl oro">Contratos</span>${P.contratos.map(k=>`<span>· ${k.n}${k.tipo==='entrega'?` (${P.rec.repuestos}/${k.cant})`:''}</span>`).join('')}</div>`:''}
   <div class="acciones">${cur.tipo==='estacion'&&(P.nodo!==M.inicio||(P.sector===1&&!P.stats.saltos))?`<button class="tecla on" data-a="est">${P.nodo!==M.inicio?'Volver a la estación':'Visitar la estación'}</button>`:''}</div>`}
 const ult=P.diario[0]||'Sin novedades.';
 render(`<div class="mapa k">${barraRec()}
  <div id="persec" class="persec${ame>70?' alta':''}"><b>${ame}</b><span>${pers().barra}</span><div class="pista"><div class="medidor" style="width:${Math.min(100,ame)}%"></div></div></div>
  <div class="lado-mapa${sel?' con-sel':''}${sel&&sel.cond&&!oculto?' con-cond':''}">${lado}</div>
  <div class="consola-mapa chapa rem">
   ${(()=>{const av=avisosNave(),n=av.nave+av.hang+av.trip+av.cap;return`<button class="tecla btn-nave" data-a="nave" id="btn-nave"><span class="led${P.trip.some(c=>c.herida)?' r':' v'}"></span>Tu nave${n?`<span class="k2 nv-pend">${n}</span>`:''}</button>`})()}
   <button class="diario bisel" data-a="diario" aria-label="Diario de a bordo"><span class="crt"><span class="lbl fo">Diario</span><span class="ult">${ult}</span></span></button>
   <button class="tecla" data-a="menu"><span class="led"></span>Menú<span class="k2">Esc</span></button></div></div>`,
  {saltar:()=>{const msgs=saltar(mapaSel);sfx('salto');msgs.forEach(nota);mapaSel=null;llegarNodo(msgs)},desel:()=>{mapaSel=null;pintarMapa()},est:()=>irEstacion(cur),nave:()=>irNave(),menu:menuPausa,
   diario:()=>modal(`<span class="tag">DIARIO DE A BORDO</span><h3>Últimas entradas</h3><div class="col">${P.diario.slice(0,12).map(t=>`<span class="nota">· ${t}</span>`).join('')||'<span class="nota">Aún no hay nada escrito.</span>'}</div><button data-a="ok">Cerrar</button>`,{ok:cerrarModales})},menuPausa)}
function mapaClick(x,y){const n=nodoEn(x,y);if(n&&vecinos(P.nodo).includes(n.id)){mapaSel=n.id;sfx('mapaNodo');sfx('dibuja');pintarMapa()}else if(n)ganchoSec('clickBloqueado',n)}
function menuPausa(){modal(`<h3>Menú</h3><span class="nota">La partida se guarda sola en cada salto.</span><button data-a="seguir">Seguir jugando</button><button class="sec" data-a="opc">Opciones</button><button class="sec" data-a="ayuda">Cómo se juega</button>${DIF_K.indexOf(P.dif||'capitan')>0?`<button class="sec" data-a="difi">Dificultad: ${dif().n}</button>`:''}<button class="sec" data-a="salir">Guardar y salir al título</button><button class="mal" data-a="rendir">Abandonar la partida</button>`,
 {seguir:cerrarModales,opc:()=>irOpciones(irMapa),ayuda:()=>irAyuda(irMapa),difi:()=>{cerrarModales();irDificultad()},salir:()=>{guardar();irTitulo()},rendir:()=>{cerrarModales();modal(`<h3>¿Abandonar?</h3><p class="dim">${P.dia?'El reto termina aquí, con los puntos que lleves.':'La partida termina y cobras el renombre conseguido hasta ahora.'}</p><div class="fila"><button class="mal" data-a="si">Abandonar</button><button class="sec" data-a="no">No</button></div>`,{si:()=>irFin(false),no:cerrarModales})}},'modal panel menu')}

/* ================= LLEGADA A UN NODO ================= */
function llegarNodo(msgs=[]){escena='mapa';const n=P.mapa.nodos[P.nodo],pend=P.pendiente||{};pintarMapa();
 const avisos=msgs.length?`<div class="panel" style="padding:.6cqw">${msgs.map(m=>`<span class="nota rd">${m}</span>`).join('<br>')}</div>`:'';
 if(pend.emboscada){const prob=Math.min(.85,.3+stNave(P).Velocidad*.1+P.nave.up.motor*.05);
  modal(`${avisos}<span class="tag rd">PERSECUCIÓN</span><h3>¡Emboscada!</h3><p class="dim">Naves enemigas salen de la niebla y te cortan el paso.</p>
   <div class="fila"><button data-a="luchar">Combatir</button><button class="sec" data-a="huir" ${P.rec.combustible<1?'disabled':''}>Intentar huir (−1 combustible, ${Math.round(prob*100)}%)</button></div>`,
   {luchar:()=>combatir(combateDe('emboscada',P.sector),()=>{P.pendiente.emboscada=false;guardar();llegarNodo()}),
    huir:()=>{P.rec.combustible--;if(Math.random()<prob){P.pendiente.emboscada=false;nota('Escapas de la emboscada.');guardar();cerrarModales();llegarNodo()}else{cerrarModales();toast('¡No consigues escapar!');combatir(combateDe('emboscada',P.sector),()=>{P.pendiente.emboscada=false;guardar();llegarNodo()})}}});return}
 if(n.tipo==='estacion'){n.hecho=1;P.pendiente=null;const hech=revisaContratos(n,'llegar');guardar();irEstacion(n);hech.forEach(t=>toast(t));return}
 if(n.tipo==='evento'){abrirEvento(n,avisos);return}
 if(LLEGADAS[n.tipo]){LLEGADAS[n.tipo](n,avisos);return}
 if(n.tipo==='jefe'&&!(P.flags&&P.flags['vis_'+escId('jefe'+P.sector)])){charla(escId('jefe'+P.sector),()=>llegarNodo(msgs));return}
 /* algunos jefes no empiezan con un combate (el Archivero examina si la resonancia es alta) */
 if(n.tipo==='jefe'&&ganchoSec('llegaJefe',n,avisos))return;
 const T2=TIPOS[n.tipo],cfg=combateDe(n.tipo,P.sector);ganchoSec('ajustaCombate',cfg,n);if(n.cond)aplicaCondicion(cfg,n.cond);const ct=(P.contratos||[]).find(k=>k.tipo==='caza'&&k.nodo===n.id);if(ct)cfg.blanco=ct.blanco;
 const img=n.tipo==='jefe'?im(big(spr[secDe(P.sector).jefe][0],120,90),14):im(big(iconosMapa()[n.tipo],60),7);
 modal(`${avisos}<div class="fila" style="align-items:flex-start">${img}<div class="col" style="flex:1"><span class="tag" style="color:${T2.col}">${T2.t}</span><h3>${cfg.titulo}</h3><span class="nota">${n.tipo==='jefe'&&P.dia?'El final del reto. Si ganas, sumas el casco, la vida y la rapidez.':T2.d}</span>
  <span class="nota">${{A:'Combate a pie con tu tripulación.',B:'Duelo de naves: usa tu casco, tus armas de nave y tus cazas.',C:'Combate a pie en la superficie. Cuidado con los géiseres.'}[cfg.modo]} ${cfg.jefe?'':cfg.oleadas+' oleadas.'}</span></div></div>${cfg.cond?htmlCond(cfg.cond):''}
  <div class="fila"><button data-a="ir">${n.tipo==='jefe'?'Enfrentarse al jefe':cfg.modo==='B'?'Entrar en combate':'¡Al abordaje!'}</button>${n.tipo!=='jefe'?`<button class="sec" data-a="pasar">Pasar de largo (${costePasar(n,cfg).txt})</button>`:''}</div>`,
  {ir:()=>combatir(cfg,r=>tras(n,r)),pasar:()=>{const c=costePasar(n,cfg);c.pagar();n.hecho=1;P.pendiente=null;nota('Pasas de largo: '+T2.n.toLowerCase()+' ('+c.txt+').');guardar();cerrarModales();irMapa()}})}
/* pasar de largo cuesta algo, según lo que evitas: un lugarteniente te deja en evidencia (persecución y moral);
   un duelo de naves se esquiva bajo fuego (casco); un abordaje, dando un rodeo que deja acercarse al perseguidor */
function costePasar(n,cfg){const cas=Math.max(1,Math.round(cascoMax(P)*.1));
 if(n.tipo==='elite')return{txt:'+20% persecución, −10 moral',pagar:()=>{P.amenaza+=20;moral(P,-10)}};
 if(cfg.modo==='B')return{txt:'−'+cas+' casco',pagar:()=>{P.nave.casco=Math.max(1,P.nave.casco-cas)}};
 return{txt:'+15% persecución',pagar:()=>{P.amenaza+=15}}}

function tras(n,r){n.hecho=1;P.pendiente=null;ganchoSec('trasGanar',n,r);
 /* algunos jefes tienen un segundo combate (el Anciano te traga y hay que liberar su corazón) */
 if(n.tipo==='jefe'&&secDe(P.sector).jefe2&&!n.jefe2){n.jefe2=1;guardar();charla(escId('jefe'+P.sector+'b'),()=>combatir(combateDe('jefe2',P.sector),r2=>tras(n,r2)));return}
 /* la Ballena del vacío se cura y saca repuestos en los pecios */
 if(n.tipo==='pecio'&&naveEs('ballenavacio')){P.nave.casco=Math.min(cascoMax(P),P.nave.casco+Math.round(cascoMax(P)*.15));dar(P,{repuestos:15});toast('La Ballena del vacío se alimenta del pecio: +15% casco y +15 repuestos.')}
 /* antesFin(cb): la campaña puede meter algo entre la escena final y la pantalla de victoria (la puerta del Arca) */
 if(n.tipo==='jefe'){guardar();if(ultimoSector()){const cg=campActual(),ok=()=>irFin(true),antes=()=>charla(escId('final'),()=>{cg.victoria==='acorazado'?cinematicaVictoria(ok):cg.antesFin?cg.antesFin(ok):ok()});/* la cinemática final de la campaña (cineFinal; en Ojo Rojo, A3) sustituye al diálogo final y, en Ojo Rojo, a la animación de victoria */const cf=cg.cineFinal||(cg.victoria==='acorazado'?'a3':null);cf?cinematica(cf,salt=>{const sig=()=>{cg.antesFin&&cg.victoria!=='acorazado'?cg.antesFin(ok):ok()};/* F4, «una luz más», cierra las campañas del medio (si no se saltó la anterior) */cg.cineLuz&&salt!==true?cinematica(cg.cineLuz,sig):sig()},antes):antes()}else charla(escId('vence'+P.sector),irSectorSuperado);return}
 const hech=revisaContratos(n,'ganar');guardar();irMapa();hech.forEach(t=>toast(t))}

/* ================= COMBATE ================= */
function combatir(cfg,despues){cerrarModales();escena='combate';iniciarCombate(cfg,r=>{if(!r.victoria){cinematicaDerrota(()=>irFin(false,r));return}resultados(r,despues)})}
let hudT=0;
/* el marcador del combate: sin cajas, números grandes con tinta. Cada dato tiene su sitio fijo:
   arriba a la izquierda tú y debajo los tuyos (abajo los taparía el dedo que mueve), en el centro la oleada, a la derecha el botín y abajo a la derecha la habilidad.
   Se monta una vez (init) y después solo cambian los números y los anchos */
const enNum=(id,cl,n)=>`<div class="hb ${cl}" role="img" aria-label="${n}"><i id="${id}"></i></div>`;
function hudCombate(init){if(!C)return;const p=C.pl,nave=C.ship;
 if(init){const guia=!nave&&(LEG.rec.combates||0)<4||nave&&(LEG.rec.combates||0)<6;
  render(`<div class="hud${conPosturas()?' con-post':''}${nave?' en-nave':''}">
  <div class="izq"><div class="tl"><div class="yo">${nave?im(big(spr.ship[0],64,96),0):im(RETR.cap())}</div><div class="cifras"><div class="vida" id="hvl"><b></b><span></span></div>${enNum('hhp','v',nave?'Casco':'Vida')}
   ${nave?enNum('hsh','e','Escudo'):''}${nave&&C.cfg.guion?'':`<div class="nivel">${enNum('hxp','x','Experiencia')}<span id="hniv"></span></div>`}</div></div>
   <div class="bl" id="hgrupo"></div>${C.sin.length?`<div class="sin">${C.sin.map(q=>`<span style="--ce:${ETIQ[q.et].col}"><b>${ETIQ[q.et].n} ${q.n}</b> ${q.d}</span>`).join('')}</div>`:''}</div>
  <div class="tc" id="hcen"><div id="htim"></div><div id="hola"></div><div id="hcuo" class="cuota" style="display:none"><i></i><span></span></div><div id="hobj"></div></div>
  <div class="tr" id="hbot"></div><div class="jefe" id="hjefe" style="display:none"><span id="hjn"></span>${enNum('hjb','j','Vida del jefe')}</div>
  <button class="hab" data-a="hab" id="hhab"><span class="rel">${im(icono(icoHab(C.pl.habK)))}</span><b>${etiquetaCtl('hab')}</b><span>${HAB[C.pl.habK].n}</span></button>${typeof hayPulso==='function'&&hayPulso()?'<button class="hab pulso" data-a="pulso" id="hpul"><span class="rel"></span><b>'+etiquetaCtl('pulso')+'</b><span>Pulso</span></button>':''}${conPosturas()?htmlPosturas():''}
  <div class="br">${guia?`<span class="solo-pc">${PAD.on?'Palanca: mover':(['arr','izq','aba','der'].map(a=>nomTecla(teclaDe(a))).join('').toUpperCase().slice(0,12)+' o flechas: mover')}${conPosturas()?' · '+etiquetaCtl('post')+': postura':''} · ${PAD.on?'Start':PORTAL?nomTecla(teclaDe('pausa')):'Esc'}: pausa</span>`:''}${/* hasta que el jugador arrastra el dedo por primera vez (LEG.dedo) y solo con los consejos apagados: si no, lo enseña el guante (gesto.js) */LEG.dedo||C.cfg.guion||OPC.consejos!==false?'':`<span class="solo-tactil">${enBandas()?`Arrastra el círculo de la ${OPC.zurdo?'derecha':'izquierda'} para moverte`:'Arrastra el dedo por la pantalla para moverte'}</span>`}</div><div class="banner" id="hban" style="display:none"></div>
  <div class="ayuda fosforo" id="hayu" style="display:none"></div><button class="pausa sec" data-a="pausa">Pausa</button>${C.cfg.guion?'<button class="salta-pj" id="hsalta" data-a="saltapj" style="display:none">Saltar tutorial</button>':''}</div>`,{saltapj:saltaPrologo,pausa:pausaCombate,hab:pedirHabilidad,post:v=>ponPostura(v),pulso:()=>typeof lanzarPulso==='function'&&lanzarPulso()},pausaCombate);setTimeout(()=>typeof GUIA!=='undefined'&&GUIA.enCombate(),450)}
 if(!document.getElementById('hbot'))return;
 const el=id=>document.getElementById(id),pon=(e,v)=>{if(e&&e.textContent!==v)e.textContent=v},set=(id,v)=>pon(el(id),v),w=(id,v)=>{const e=el(id);if(e)e.style.width=Math.max(0,Math.min(100,v*100))+'%'};
 const hb=el('hhab');if(hb){const c=Math.max(0,Math.min(1,1-p.hab/p.habMax));hb.style.setProperty('--c',c);hb.classList.toggle('lista',c>=1)}pintaBandas();
 const ay=C.cfg.guion?'':C.puerta?(TACTIL?'Camina hasta la puerta de arriba':'Cruza la puerta de arriba para seguir'):'',he=el('hayu');if(he){he.style.display=ay?'block':'none';pon(he,ay)}
 const vl=el('hvl');pon(vl.firstChild,String(Math.max(0,Math.ceil(p.hp))));pon(vl.lastChild,'/ '+Math.round(p.max));w('hhp',p.hp/p.max);vl.parentElement.parentElement.classList.toggle('peligro',p.hp/p.max<.34);
 if(nave){w('hsh',p.shield||0);const nn=P.nave.nivel||1;w('hxp',(P.nave.xp||0)/xpNaveCap(nn));set('hniv','Nivel '+nn);pintaPosturas()}else{w('hxp',P.cap.xp/xpCap(P.cap.nivel));set('hniv','Nivel '+P.cap.nivel)}
 set('hola',C.cfg.guion?deCaja(C.rotulo||''):C.cfg.jefe?'':C.extra?'Bodega':'Oleada '+C.ola+' de '+C.cfg.oleadas);set('htim',C.cfg.guion?(C.cuenta||''):C.cfg.jefe||C.cfg.dur>=999?'':C.inter>0||C.extra?'':String(Math.max(0,Math.ceil(C.timer))));el('htim').classList.toggle('fin',C.timer<6);
 const cu=el('hcuo'),hc=C.cuota>0&&C.inter<=0&&!C.puerta;cu.style.display=hc?'':'none';if(hc){cu.firstChild.style.width=Math.min(100,C.bajasOla/C.cuota*100)+'%';pon(cu.lastChild,'Bajas '+Math.min(C.cuota,C.bajasOla)+' de '+C.cuota)}
 const sp=el('hsalta');if(sp)sp.style.display=C.pj&&!C.pj.fin&&(C.cfg.guion!=='j1'||C.pj.paso>=2||C.pj.T>12)?'':'none';
 set('hobj',C.obj?(C.obj.done?'Consola hackeada':'Opcional: hackea la consola, '+Math.round(C.obj.p*100)+' %'):textoMision());
 /* botín: el mismo dibujo que se recoge del suelo */
 const b=C.botin,kb=el('hbot'),K=Object.keys(b).filter(k=>b[k]);if(kb.dataset.k!==K.join()){kb.dataset.k=K.join();kb.innerHTML=K.map(k=>`<div title="${RNOM[k]}" style="--k:${RCOL[k]}"><b></b></div>`).join('');K.forEach((k,i)=>kb.children[i].append(copiaT(artRec(k))))}K.forEach((k,i)=>pon(kb.children[i].firstChild,String(b[k])));
 const hj=el('hjefe');hj.parentElement.classList.toggle('con-jefe',!!C.jefe);if(C.jefe){hj.style.display='block';set('hjn',C.jefe.E.n);w('hjb',C.jefe.hp/C.jefe.max)}else hj.style.display='none';
 /* los tuyos: su cara y su barra; en el espacio, los cazas */
 const g2=el('hgrupo'),gente=nave?C.ft.map(a=>({c:spr[a.k][0],n:nomCaza(a.f.t),v:a.f.hp/fmax(a.f),col:FT[a.f.t].col})):C.al.map(a=>({c:RETR.trip&&TRIPS[a.c.id]?a.c.id:null,s:spr[a.k][0],n:a.c.n.split(' ')[0],v:a.hp/a.max,ko:a.ko,col:ROLES[a.rol]?ROLES[a.rol].col:'#fff',g:a.guion}));
 const firma=gente.map(a=>a.n+(a.ko?'x':'')).join()+C.combos.map(k=>k.n).join();if(g2.dataset.h!==firma){g2.dataset.h=firma;g2.innerHTML=gente.map(a=>`<div class="mio${a.ko?' ko':''}" style="--k:${a.col}" title="${a.n}"><span${!a.ko&&a.n.length>7?' class="lg"':''}>${a.ko?'K. O.':a.n}</span><u><i></i></u></div>`).join('')+(C.combos.length?'<span class="corte"></span>':'')+C.combos.map(k=>`<span class="combo">${k.n}</span>`).join('');gente.forEach((a,i)=>g2.children[i].prepend(copiaT(nave?a.c:a.c?caraTrip(a.c):a.s)))}
 gente.forEach((a,i)=>{const e=g2.children[i].querySelector('i');if(e)e.style.width=Math.max(0,Math.min(1,a.v))*100+'%'});
 const bn=el('hban');if(C.ban>0){bn.style.display='block';set('hban',C.banTxt);/* debajo del contador, mida lo que mida */const hc2=el('hcen'),y=hc2.offsetTop+hc2.offsetHeight+JUEGO.clientWidth*.005;bn.style.top=Math.max(y,JUEGO.clientWidth*.062)+'px'}else bn.style.display='none';
 /* lo que haya debajo del contador, del aviso o de la barra del jefe se tiene que ver: se vuelven casi transparentes */
 const tapa=(id,x0,y0,x1,y1)=>{const e=el(id);if(e)e.classList.toggle('tapa',hayDebajo(x0,y0,x1,y1))},wb=C.ban>0?Math.min(230,30+C.banTxt.length*5.6):0;
 tapa('hcen',W/2-50,0,W/2+50,46);if(wb)tapa('hban',W/2-wb,46,W/2+wb,72);tapa('hjefe',W*.25,H-34,W*.75,H);{/* los tuyos: donde estén, que depende de la letra y de lo que lleven encima */const k=W/JUEGO.clientWidth,iz=g2.parentElement,y=(iz.offsetTop+g2.offsetTop)*k;tapa('hgrupo',0,y,(iz.offsetLeft+g2.offsetWidth)*k,y+g2.offsetHeight*k)}}
/* copia de un dibujo del juego para ponerla en la página (con sus píxeles reales) */
function copiaT(c){const r=c._r||1,w=Math.ceil(c.width*r),h=Math.ceil(c.height*r),n=document.createElement('canvas');n.width=w;n.height=h;_di.call(n.getContext('2d'),c,0,0);return n}
const CARAS_T={};const caraTrip=id=>CARAS_T[id]||(CARAS_T[id]=RETR.trip(id));
/* ¿hay alguien del combate en este rectángulo de la pantalla? (coordenadas de 640 × 360) */
function hayDebajo(x0,y0,x1,y1){const hay=(o,r)=>{const x=o.x*ZM,y=o.y*ZM;r*=ZM;return x+r>x0&&x-r<x1&&y+r>y0&&y-r<y1};
 return hay(C.pl,C.ship?26:16)||C.al.some(a=>hay(a,14))||C.en.some(e=>e.hp>0&&!e.bajo&&hay(e,e.E.r))}
/* saltar el prólogo desde dentro: el botón sale cuando ya se sabe andar (o a los 12 segundos). Se pide dos veces: en el móvil está donde se arrastra el dedo */
function saltaPrologo(v,b){if(!C||!C.cfg.guion||C.estado!=='jugando')return;b.blur();if(b.classList.contains('on')){sfx('compra');C.cfg.saltado=1;terminar(true);return}
 b.classList.add('on');b.textContent=TACTIL?'¿Seguro? Toca otra vez':'¿Seguro? Pulsa otra vez';setTimeout(()=>{b.classList.remove('on');b.textContent='Saltar tutorial'},3500)}
function pausaCombate(){if(!C||C.estado!=='jugando')return;C.estado='pausa';sfx('pausaOn');
 const p=C.pl,b=C.botin,bot=Object.keys(b).filter(k=>b[k]).map(k=>`<span class="lbl">${nomRec(k,b[k])} <b style="color:${RCOL[k]}">+${b[k]}</b></span>`).join('')||'<span class="lbl">Botín · nada aún</span>';
 const grupo=C.ship?C.ft.map(a=>`<span class="miembro">${im(big(spr[spCaza(a.f.t,a.f.nv)][0],32),2.2)}${nomCaza(a.f.t)} <span class="tenue">${Math.ceil(a.f.hp)}/${fmax(a.f)}</span></span>`).join('')||'<span class="tenue">Sin cazas</span>'
  :C.al.map(a=>`<span class="miembro">${a.c.n.split(' ')[0]} <span class="${a.ko?'rojo':'tenue'}">${a.ko?'K.O.':Math.ceil(a.hp)+'/'+a.max}</span></span>`).join('')||'<span class="tenue">Vas solo</span>';
 modal(`<div class="pausa-izq"><span class="lbl">Combate detenido · ${C.cfg.titulo}</span><h2 class="jt">Pausa</h2>
   <button class="tecla on" data-a="seguir"><span class="led on"></span>Seguir<span class="k2">Esc</span></button>
   <button class="tecla" data-a="opc2"><span class="led${OPC.sonido?' on':''}"></span>Sonido: ${OPC.sonido?'sí':'no'}</button>
   ${C.ship&&!C.cfg.jefe?`<button class="tecla huir" data-a="huir" ${P.rec.combustible<1?'disabled':''}><span class="led r"></span>Huir · −1 combustible, sin botín</button>`:''}
   <button class="tecla rendir" data-a="rendir"><span class="led"></span>${C.cfg.guion?'Saltar tutorial':'Rendirse · fin de la partida'}</button></div>
  <div class="bisel"><div class="crt"><span class="lbl">Estado</span>
   <div class="dato"><span class="lbl">${C.cfg.jefe||C.cfg.guion?'Combate':'Oleada'}</span><span class="jt fo">${C.cfg.guion?'Prólogo':C.cfg.jefe?'Jefe':C.ola+' / '+C.cfg.oleadas}</span></div>
   ${C.cfg.jefe||C.cfg.guion?'':`<div class="dato"><span class="lbl">Tiempo restante</span><span class="jt fo">${Math.max(0,Math.ceil(C.timer))}</span></div>`}
   <div class="dato"><span class="lbl">${C.ship?'Casco':'Vida'} ${Math.ceil(p.hp)}/${Math.round(p.max)}</span><div class="pista"><div class="medidor" style="width:${Math.max(0,Math.min(100,p.hp/p.max*100))}%"></div></div></div>
   <div class="dato"><span class="lbl">${C.ship?'Escuadrilla':'Grupo'}</span>${grupo}</div>
   <div class="dato bot">${bot}</div></div></div>`,
{seguir:()=>{cerrarModales();sfx('pausaOff');C.estado='jugando';alEsc=pausaCombate},opc2:(v,b)=>{OPC.sonido=OPC.sonido?0:.6;guardarOpc();b.innerHTML=`<span class="led${OPC.sonido?' on':''}"></span>Sonido: ${OPC.sonido?'sí':'no'}`},
   huir:()=>{P.rec.combustible--;P.nave.casco=Math.round(C.pl.hp);const f=C.fin;C=null;cerrarModales();nota('Huyes del combate.');f({victoria:true,huida:true,botin:{},heridos:[],subidas:[]})},
   rendir:()=>{cerrarModales();C.estado='jugando';if(C.cfg.guion){C.cfg.saltado=1;terminar(true)}else terminar(false)}},'modal panel k pausa-c');alEsc=ACC.seguir}
/* mano de cartas (subidas de nivel, ramas de arma…). o.otra: función que da otra mano (una sola vez) · o.tit, o.tag: rótulos */
function cartaHtml(m,i){const R=RAREZA[m.rar||'comun'];return`<button class="mej carta-niv r-${m.rar||'comun'}" data-a="m" data-v="${i}" style="--rc:${R.col};--i:${i}"><span class="cn-ico"><span class="cn-tipo"><span>${m.tipo||'Atributo'}</span><span class="cn-rar">${m.rar==='leg'?'Única':R.n}</span></span>${im(copiaT(filoT(big(icono(m.ico||'c_golpe'),60),'#ffffff',3)))}</span><b>${m.n}</b><span class="cn-txt">${m.d}</span></button>`}
function mostrarSubida(op,cb,o={}){const mano=()=>`<div class="mano-cartas n${op.length}">${op.map(cartaHtml).join('')}</div>`;
 sfx('baraja');op.forEach((_,i)=>setTimeout(()=>sfx('carta'),170+i*90));const d=modal(`<div class="niv-cab"><span class="lbl">${o.tag?aFrase(o.tag):'¡Subes a nivel '+P.cap.nivel+'!'}</span><h3>${o.tit||'Elige una carta'}</h3></div><div id="mano">${mano()}</div>${o.otra?'<div class="niv-pie"><button class="sec" data-a="otra">Otra mano · 1 gratis</button><span class="nota">Las cartas duran toda la partida.</span></div>':''}`,
  {m:v=>{const c=op[+v];if(!c)return;cerrarModales();alEsc=C&&escena==='combate'?pausaCombate:null;cb(c)},
   otra:(v,b)=>{op=o.otra();sfx('baraja');op.forEach((_,i)=>setTimeout(()=>sfx('carta'),170+i*90));d.querySelector('#mano').innerHTML=mano();ponerImgs(d);IMGS=[];b.disabled=true;b.textContent='Otra mano · gastada'}},'modal panel k subida');alEsc=null}
function resultados(r,despues){escena='resultado';const b=r.botin||{},lst=Object.keys(b).filter(k=>b[k]);
 let pris='';if(r.cfg&&r.cfg.prisioneros&&!r.huida)pris=P.trip.length<capTrip(P)?'<button class="sec" data-a="pris">Reclutar a un prisionero</button>':'<span class="nota">Hay prisioneros, pero no te quedan camarotes libres.</span>';
 const ship=r.cfg&&r.cfg.modo==='B',caz=ship?P.flota.slice(0,capHangar(P)):[];
 const filas=[...caz.map(f=>`<span class="miembro">${im(big(spr[spCaza(f.t,f.nv)][0],32),2.6)}${nomCaza(f.t)}<span class="lbl ${f.hp<=0?'rojo':f.hp<fmax(f)?'oro':'ok'}">${f.hp<=0?'Fuera de combate':f.hp<fmax(f)?f.hp+' / '+fmax(f):'Ileso'}</span></span>`),
  ...r.subidas.map(t=>`<span class="miembro"><span class="led on"></span><span class="fo">${t}</span></span>`),
  ...r.heridos.map(t=>`<span class="miembro"><span class="led r"></span><span>${t} queda herido (−25% daño hasta que lo curen).</span></span>`)];
 render(`<div class="capa resultados k${r.huida?' huida':''}"><div class="res-cab"><span class="lbl">${r.cfg&&r.cfg.titulo?r.cfg.titulo:'Informe de combate'}</span><h1 class="jt">${r.huida?'Huida':'¡Victoria!'}</h1><div class="res-fig${ship?' nave':''}">${im(copiaT(filoT(ship?imgNave(P.nave.id,P.nave.up,96,144,P.nave.salas):big(RETR.cap(),200),'#ffffff',5)))}</div></div>
  <div class="res-cuerpo">
   <div class="bisel"><div class="crt"><span class="lbl">Cifras</span>
    <div class="cifra"><span class="lbl">Bajas</span><span class="jt fo">${r.kills||0}</span></div>
    ${r.cfg&&!r.cfg.jefe&&r.cfg.oleadas?`<div class="cifra"><span class="lbl">Oleadas</span><span class="jt fo">${r.huida?'—':r.cfg.oleadas+' / '+r.cfg.oleadas}</span></div>`:''}
    ${r.cuotas?`<div class="cifra"><span class="lbl">Cuotas cumplidas</span><span class="jt fo">${r.cuotas} / ${r.cfg.oleadas}</span></div>`:''}
    <div class="cifra"><span class="lbl">${ship?'Casco':'Vida'}</span><span class="jt fo">${ship?P.nave.casco+' / '+cascoMax(P):P.cap.vida+' / '+statsCap(P).vidaMax}</span></div></div></div>
   <div class="botin chapa rem"><span class="lbl">${lst.length?'Botín cargado en bodega':'Sin botín'}</span>
    <div class="botin-rej">${lst.map(k=>`<div class="etq"><i style="background:${RCOL[k]}"></i><span class="jt" style="color:${RCOL[k]}">+${b[k]}</span><span class="lbl">${nomRec(k,b[k])}</span></div>`).join('')}</div>
    ${r.trofeos?`<div class="etq"><i style="background:var(--oro)"></i><span class="jt" style="color:var(--oro)">+${r.trofeos}</span><span class="lbl">${r.trofeos===1?'trofeo':'trofeos'} · ${trofeos()} en total</span></div>`:''}
    ${naveEs('fortuna')&&!PORTAL&&!r.huida&&b.cr>0?`<div class="pris"><button class="sec" data-a="apuesta">Doble o nada: apostar los ${b.cr} CR del botín</button></div>`:''}
    ${r.mision?`<div class="etq"><i style="background:#6ce39a"></i><span class="lbl" style="color:#5cff9a">Objetivo cumplido · ${r.mision.n}</span></div>`:''}
    ${pris?`<div class="pris">${pris}</div>`:''}</div>
   <div class="bisel"><div class="crt"><span class="lbl">${ship?'Escuadrilla y tripulación':'Tripulación'}</span>${filas.join('')||'<span class="tenue">Sin novedades.</span>'}</div></div>
  </div>
  <button class="tecla on continuar" data-a="ok"><span class="led on"></span>Continuar<span class="k2">Intro</span></button></div>`,
{ok:()=>{despues(r)},apuesta:(v,bt)=>{const c=b.cr,gana=Math.random()<.5;if(gana)P.rec.cr+=c;else P.rec.cr=Math.max(0,P.rec.cr-c);sfx(gana?'vende':'error');guardar();
  bt.replaceWith(Object.assign(document.createElement('span'),{className:'nota '+(gana?'vd':'rd'),textContent:gana?'¡La ruleta sonríe! +'+c+' CR.':'La casa gana: pierdes los '+c+' CR del botín.'}))},pris:(v,bt)=>{const c=nuevoTrip(P,null,35);bt.replaceWith(Object.assign(document.createElement('span'),{className:'nota vd',textContent:c.n+' se une a ti ('+ROLES[c.rol].n.toLowerCase()+').'}))}},()=>despues(r))}

/* ================= EVENTOS ================= */
function abrirEvento(n,avisos=''){if(!n.ev){P.flags=P.flags||{};const ok=EVENTOS.filter(e=>(!e.camp||e.camp===(P.campana||CAMPANA))&&(!e.si||e.si(P))&&(!e.sec||e.sec===P.sector)&&!(e.u&&P.flags['ev_'+e.id])&&(!e.nave||eventoNaveOk(e))&&(!e.cap||eventoArcoOk(e)));
  /* los eventos de naves bloqueadas salen aparte, una de cada cinco veces como mucho */
  /* el evento personal del capitán (final de su arco) sale la mitad de las veces mientras esté disponible */
  const per=ok.filter(e=>e.cap),nav=ok.filter(e=>e.nave),resto=ok.filter(e=>!e.nave&&!e.cap),enc=resto.filter(e=>e.u&&e.sec);
  n.ev=(per.length&&Math.random()<.5?pick(per):nav.length&&Math.random()<.2?pick(nav):enc.length&&Math.random()<.5?pick(enc):pick(resto)).id;P.flags['ev_'+n.ev]=1;guardar()}
 const E=EVENTOS.find(e=>e.id===n.ev),ops=E.op.map((o,i)=>({o,i,ok:!o.si||o.si(P)})),dE=typeof E.d==='function'?E.d(P):E.d;
 /* la escena a la izquierda y el texto a la derecha; el resultado sale en la misma maqueta */
 const esc=htmlEscenaEv(E.id),marco=h=>esc?`${htmlEscenaEv(E.id)}<div class="ev-txt">${h}</div>`:h,cls=esc?'modal panel evento':'modal panel';
 modal(marco(`${avisos}<span class="tag vi">EVENTO</span><h3>${E.t}</h3><p class="dim">${dE}</p><div class="col">${ops.map(x=>`<button class="${x.i?'sec':''}" data-a="op" data-v="${x.i}" ${x.ok?'':'disabled'}>${x.o.t}</button>`).join('')}</div>`),
  {op:v=>{const r=E.op[+v].ef(P);cerrarModales();
   if(r&&r.combate){nota(E.t+': '+r.txt);toast(r.txt);combatir(combateDe(r.combate,P.sector),res=>{n.hecho=1;P.pendiente=null;
    const t=r.gana&&!(res&&res.huida)?r.gana(P):null;guardar();irMapa();if(t){nota(E.t+': '+t);toast(t)}});return}
   nota(E.t+': '+r);n.hecho=1;P.pendiente=null;guardar();pintarMapa();modal(marco(`<span class="tag vi">EVENTO</span><h3>${E.t}</h3><p>${r}</p><button data-a="ok">Continuar</button>`),{ok:()=>{cerrarModales();irMapa()}},cls)}},cls)}

/* ================= ESTACIÓN ================= */
function stockEstacion(n){if(n.stock)return n.stock;const s=[];const armas=armasLibres(),objs=Object.keys(OBJETOS);
 const mez=a=>barajar([...a]);mez(armas).slice(0,3).forEach(id=>s.push({k:'arma',id,t:P.sector>1&&Math.random()<.3?2:1}));mez(objs).slice(0,3).forEach(id=>s.push({k:'obj',id}));
 if(reto()==='acero')mez(armas.filter(id=>(ARMAS[id].et||[]).includes('filo'))).slice(0,2).forEach(id=>s.push({k:'arma',id,t:1}));
 ganchoCamp('stock',s);const fin=surtidoReto(s);n.stock=fin;n.recl=barajar(Object.keys(TRIPS).filter(k=>!TRIPS[k].leg&&!P.trip.some(c=>c.id===k))).slice(0,2);n.vet=vetPara(P);guardar();return fin}
const precioItem=it=>Math.round((it.k==='arma'?ARMAS[it.id].precio*(it.t===2?2.2:1):OBJETOS[it.id].precio)*(1+.15*(P.sector-1))*precioMod(P));
function puedeArma(id,t){const a=P.cap.armas;if(a.length<capArmas(P))return true;return a.some(x=>x.id===id&&x.t===t&&t<3)}
const etiq=id=>(ARMAS[id].et||[]).map(t=>`<span class="tag et"><i style="background:${ETIQ[t].col};color:${ETIQ[t].col}"></i>${ETIQ[t].n.toUpperCase()}</span>`).join(' ');
function anadirArma(id,t){const a=P.cap.armas,m=a.find(x=>x.id===id&&x.t===t&&t<3);if(a.length>=capArmas(P)&&m){m.t++;return ARMAS[id].n+' sube a '+TIER[m.t]}a.push({id,t});return ARMAS[id].n+' '+TIER[t]+' equipada'}
let tabEst='mer';
/* lo que pagan las estaciones por cada recurso */
const VENTA_REC={repuestos:1,artefactos:60};
/* tus armas, con lo que cuesta subirlas de rango: tantos artefactos como el rango que tienen (uno para el II, dos para el III).
   vende: la acción de venderlas, si allí se venden */
function htmlArmasRango(vende){const r=P.rec;return P.cap.armas.map((a,i)=>{const mx=a.t>=3,d=t=>armaStat({...a,t}).dano;return`<div class="item dos arma-r">${im(big(icono(ARMAS[a.id].icono),44),4.4)}<div class="col"><b>${nomArma(a)}</b><span class="nota">${mx?'Ya está al máximo.':`A rango ${TIER[a.t+1]}: daño ${d(a.t).toFixed(0)} → <b>${d(a.t+1).toFixed(0)}</b>${a.t===2?' y una rama':''}`}</span></div><div class="fila">${mx&&vende?'':`<button data-a="rango" data-v="${i}" aria-label="${mx?'Rango máximo':`Subir ${nomArma(a)} a rango ${TIER[a.t+1]} por ${a.t} ${nomRec('artefactos',a.t)}`}" ${mx||r.artefactos<a.t?'disabled':''}>${mx?'Al máximo':`Subir<i> ·</i> ${a.t} ${im(copiaT(artRec('artefactos')))}`}</button>`}${vende?`<button class="sec" data-a="${vende}" data-v="${i}" ${P.cap.armas.length<=1?'disabled':''}>Vender<i> ·</i> ${Math.round(ARMAS[a.id].precio*a.t*.4)} CR</button>`:''}</div></div>`}).join('')}
function subeRango(i,luego){const a=P.cap.armas[i],r=P.rec;if(!a||a.t>=3||r.artefactos<a.t)return;r.artefactos-=a.t;a.t++;sfx('mejora');toast(ARMAS[a.id].n+' sube a rango '+TIER[a.t]);guardar();
 if(a.t===3&&armaSinRama()===a)elegirRama(a,()=>{guardar();luego()});else luego()}
function irEstacion(n,tab=tabEst){escena='estacion';tabEst=tab;const st=stockEstacion(n),r=P.rec,pm=precioMod(P);
 const T=(id,t)=>`<button data-a="tab" data-v="${id}" class="${tab===id?'on':''}">${t}</button>`;let body='';
 if(tab==='mer')body=`${st.length?'':'<span class="nota">Condición «Sin mercado»: aquí no se venden armas ni objetos.</span>'}<div class="grid g3">${st.map((it,i)=>{if(it.vendido)return`<div class="carta bloq"><span class="nota">Vendido</span></div>`;const A=it.k==='arma'?ARMAS[it.id]:OBJETOS[it.id],pr=precioItem(it),ok=r.cr>=pr&&(it.k!=='arma'||puedeArma(it.id,it.t));
  return`<div class="item">${im(big(icono(A.icono),44),4.4)}<div class="col" style="gap:.1cqw"><b>${A.n}${it.k==='arma'?' '+TIER[it.t]+' '+etiq(it.id):''}</b><span class="nota">${A.d}</span>${it.k==='obj'?evoNota(it.id):''}${it.k==='arma'&&!puedeArma(it.id,it.t)?'<span class="nota rd">Sin hueco en la armería</span>':''}</div><button data-a="comprar" data-v="${i}" ${ok?'':'disabled'}>${pr} CR</button></div>`}).join('')}</div>
  <span class="nota">Armas: ${P.cap.armas.length}/${capArmas(P)} huecos (mejora la armería para llevar más). Si compras un arma que ya tienes con el hueco lleno, se fusionan y suben de rango.</span>`;
 if(tab==='sum'){const m=cascoMax(P),falta=m-P.nave.casco,cRep=Math.ceil(falta*2*pm),vm=statsCap(P).vidaMax,fv=vm-P.cap.vida,cV=Math.ceil(fv*1.5*pm);
  body=`<div class="grid g2">
   <div class="item dos">${icoRec('combustible')}<div class="col"><b>Combustible</b><span class="nota">Tienes ${r.combustible}. Sin combustible, cada salto daña el casco.</span></div><div class="fila"><button data-a="comb" data-v="1" ${r.cr<Math.round(12*pm)?'disabled':''}>+1 · ${Math.round(12*pm)} CR</button><button data-a="comb" data-v="3" ${r.cr<Math.round(33*pm)?'disabled':''}>+3 · ${Math.round(33*pm)} CR</button></div></div>
   <div class="item">${icoRec('casco')}<div class="col"><b>Reparar el casco</b><span class="nota">${P.nave.casco}/${m}. También puedes repararlo con repuestos desde la nave.</span></div><button data-a="rep" ${!falta||r.cr<cRep?'disabled':''}>${falta?cRep+' CR':'Completo'}</button></div>
   <div class="item">${icoRec('medico')}<div class="col"><b>Médico de la estación</b><span class="nota">Vida del capitán ${P.cap.vida}/${vm}.</span></div><button data-a="curar" ${!fv||r.cr<cV?'disabled':''}>${fv?cV+' CR':'Sano'}</button></div></div>
   <h3 style="margin-top:.6cqw">Enfermería</h3>${P.trip.filter(c=>c.herida).map(c=>`<div class="item">${im(retratoTrip(c,40),4)}<div class="col"><b>${c.n}</b><span class="nota rd">Herido: −25% daño</span></div><button data-a="sanar" data-v="${c.uid}" ${r.cr<Math.round(40*pm)?'disabled':''}>Curar · ${Math.round(40*pm)} CR</button></div>`).join('')||'<span class="nota">Nadie está herido.</span>'}`}
 if(tab==='con'){const lib=capTrip(P)-P.trip.length;body=`<span class="nota">Camarotes libres: ${lib}. ${lib<=0?'Mejora los camarotes desde la nave para contratar más.':''}</span><div class="grid g2">${fichaVet(n,lib)}${(n.recl||[]).map(id=>{const T2=TRIPS[id],R2=ROLES[T2.rol],pr=Math.round(T2.precio*pm),hecho=P.trip.some(c=>c.id===id);
  return`<div class="item">${im(retratoTripId(id,64),6)}<div class="col" style="gap:.1cqw"><b style="color:${R2.col}">${T2.n}</b><span class="tag">${R2.n.toUpperCase()} · SUELDO ${T2.sueldo} CR/SALTO</span><span class="nota">${R2.d}</span></div><button data-a="contratar" data-v="${id}" ${hecho||lib<=0||r.cr<pr?'disabled':''}>${hecho?'Contratado':pr+' CR'}</button></div>`}).join('')}</div>`}
 if(tab==='ctr')body=htmlContratos(n);
 if(tab==='ven')body=`<h3>Tus armas</h3><span class="nota">Tienes ${r.artefactos} ${nomRec('artefactos',r.artefactos)}. Uno sube un arma a rango II; dos, a rango III.</span><div class="grid g2">${htmlArmasRango('venArma')}</div>
  <h3 style="margin-top:.6cqw">Lo que te sobra</h3><div class="grid g2">${Object.entries(VENTA_REC).map(([k,v])=>`<div class="item dos">${icoRec(k)}<div class="col"><b>${RNOM[k][0]+RNOM[k].slice(1).toLowerCase()}</b><span class="nota">Tienes ${r[k]} · ${v} CR cada uno</span></div><div class="fila"><button data-a="vender" data-v="${k}:1" ${r[k]<1?'disabled':''}>Vender 1</button><button data-a="vender" data-v="${k}:all" ${r[k]<1?'disabled':''}>Todo · ${r[k]*v} CR</button></div></div>`).join('')}
  ${P.cap.objetos.map((o,i)=>`<div class="item">${im(big(icono(OBJETOS[o].icono),36),3.6)}<b>${OBJETOS[o].n}</b><button class="sec" data-a="venObj" data-v="${i}">Vender · ${Math.round(OBJETOS[o].precio*.4)} CR</button></div>`).join('')}</div>`;
 render(`${barraSup()}<div class="vista est">${htmlTendero(n,tab,pm)}<div class="est-lado"><div class="est-fila"><span class="lbl ${pm<1?'vd':pm>1?'rd':''}">Precios ${pm<1?'rebajados':pm>1?'inflados':'normales'} · reputación con mercantes ${P.rep.mercantes}</span><div class="fila"><button class="sec" data-a="nave">Nave</button><button data-a="zarpar">Zarpar</button></div></div>
  <div class="tabs">${T('mer','Mercado')}${T('sum','Suministros')}${T('con','Contratar')}${T('ctr','Contratos'+((P.contratos||[]).some(k=>k.tipo==='entrega'&&P.rec.repuestos>=k.cant)?' (!)':''))}${T('ven','Tus cosas'+(P.cap.armas.some(a=>a.t<3&&r.artefactos>=a.t)?' (!)':''))}</div><div class="cuerpo">${body}</div></div></div>`,
  {tab:v=>irEstacion(n,v),zarpar:()=>{guardar();irMapa()},nave:()=>irNave('mej',()=>irEstacion(n)),
   comprar:v=>{const it=st[+v],pr=precioItem(it);if(r.cr<pr)return;r.cr-=pr;it.vendido=1;cuentaDicho();sfx('compra');if(it.k==='arma'){toast(anadirArma(it.id,it.t));const a=armaSinRama();if(a){guardar();elegirRama(a,()=>{guardar();irEstacion(n)});return}}else{P.cap.objetos.push(it.id);toast(OBJETOS[it.id].n+' equipado')}guardar();irEstacion(n)},
   comb:v=>{if(pagarPrecio(P,v==='3'?33:12)){r.combustible+=+v;sfx('compra');guardar();irEstacion(n)}},
   rep:()=>{const m=cascoMax(P);if(pagarPrecio(P,(m-P.nave.casco)*2)){P.nave.casco=m;sfx('repara');guardar();irEstacion(n)}},curar:()=>{const vm=statsCap(P).vidaMax;if(pagarPrecio(P,(vm-P.cap.vida)*1.5)){P.cap.vida=vm;sfx('cura2');guardar();irEstacion(n)}},
   sanar:v=>{const c=P.trip.find(x=>x.uid==v);if(c&&pagarPrecio(P,40)){c.herida=0;sfx('cura2');guardar();irEstacion(n)}},
   contratarVet:()=>{if(contratarVet(n)){sfx('recluta');guardar();irEstacion(n)}},
   contratar:v=>{const T2=TRIPS[v];if(P.trip.length<capTrip(P)&&pagarPrecio(P,T2.precio)){const c=nuevoTrip(P,v,70);sfx('recluta');nota(c.n+' se une a la tripulación.');guardar();irEstacion(n)}},
   vender:v=>{const[k,q]=v.split(':'),PV=VENTA_REC,c=q==='all'?r[k]:1;r[k]-=c;r.cr+=c*PV[k];sfx('vende');guardar();irEstacion(n)},
   rango:v=>subeRango(+v,()=>irEstacion(n)),
   venArma:v=>{const a=P.cap.armas[+v];if(P.cap.armas.length<=1)return;r.cr+=Math.round(ARMAS[a.id].precio*a.t*.4);P.cap.armas.splice(+v,1);sfx('vende');guardar();irEstacion(n)},
   aceptar:v=>{const c=ofertasContrato(n)[+v];if(c.acept||(P.contratos||[]).length>=3)return;aceptarContrato(c);sfx('contrato');guardar();irEstacion(n)},
   entregar:v=>{const c=P.contratos.find(x=>x.uid==v);if(!c||P.rec.repuestos<c.cant)return;dar(P,{repuestos:-c.cant});toast(cumplirContrato(c));guardar();irEstacion(n)},
   venObj:v=>{const o=P.cap.objetos[+v];r.cr+=Math.round(OBJETOS[o].precio*.4);P.cap.objetos.splice(+v,1);sfx('vende');guardar();irEstacion(n)}},()=>{guardar();irMapa()})}

/* ================= NAVE: mejoras, salas, hangar, tripulación, capitán ================= */
let tabNave='nave',volverNave=null,selPieza='s:camarotes';
const costeTxt=c=>`${c[0]} CR + ${c[1]} repuestos`;
const costeMej=(s,lv)=>{const c=s.cost[0]===0?s.cost[lv+1]:s.cost[lv];return c&&DESCUENTO<1?c.map(v=>Math.round(v*DESCUENTO)):c};
const puedePagar=c=>P.rec.cr>=c[0]&&P.rec.repuestos>=c[1];
/* niveles en segmentos: encendidos, el siguiente rayado y los que no caben en esta nave apagados */
const nivSeg=(lv,mx,tope)=>`<span class="nv-niv">${Array.from({length:tope},(_,i)=>`<i class="${i<lv?'on':i===lv&&lv<mx?'sig':i>=mx?'no':''}"></i>`).join('')}</span>`;
const mejoraNave=(t,k)=>{const s=(t==='s'?SALAS:RANURAS).find(x=>x.k===k),lv=t==='s'?P.nave.salas[k]:P.nave.up[k],mx=t==='s'?s.ef.length-1:Math.min(s.ef.length-1,Math.max(lv,topeRanura(k)));return{s,lv,mx,coste:lv<mx?costeMej(s,lv):null}};
const ICO_RAN={canon:'n_canon',torretas:'n_torreta',motor:'n_motor',escudo:'n_escudo',blindaje:'n_casco',garfio:'n_garfio'};
let PLANO_CACHE={k:'',c:null};
function planoCache(){const k=P.nave.id+JSON.stringify(P.nave.salas);if(PLANO_CACHE.k!==k)PLANO_CACHE={k,c:big(planoNave(P.nave.id,P.nave.salas),424,224)};return PLANO_CACHE.c}
/* lo pendiente en cada pestaña de la nave (sale en las pestañas y en el botón de la carta) */
function avisosNave(){return{nave:[...SALAS.map(q=>mejoraNave('s',q.k)),...RANURAS.map(q=>mejoraNave('r',q.k))].filter(x=>x.lv<x.mx&&puedePagar(x.coste)).length,hang:P.flota.filter(f=>f.hp<fmax(f)).length,trip:P.trip.filter(c=>!c.rama&&c.nv>=3).length,cap:P.cap.armas.filter((a,i)=>P.cap.armas.findIndex((b,j)=>j>i&&b.id===a.id&&b.t===a.t&&a.t<3)>=0).length}}
function irNave(tab=tabNave,volver){escena='nave';if(tab==='mej'){tab='nave';if(!selPieza.startsWith('r'))selPieza='r:canon'}else if(tab==='salas'){tab='nave';if(!selPieza.startsWith('s'))selPieza='s:camarotes'}
 tabNave=tab;if(volver!==undefined)volverNave=volver;const r=P.rec,C2=CAPITANES[P.cap.id];let body='';
 const mec=(P.trip.some(c=>c.rol==='mecanico'&&!c.herida)?.7:1)*(naveEs('colmena')?.5:1),costeRep=f=>Math.ceil((f.hp<=0?FT[f.t].recons:(fmax(f)-f.hp)*4)*mec);
 const sec=(t,em,col)=>`<div class="nv-sect"${col?` style="--c:${col}"`:''}>${t}${em?` <em>· ${em}</em>`:''}</div>`;
 /* ---------- NAVE: plano de las salas, exterior y detalle ---------- */
 if(tab==='nave'){const[t,k]=selPieza.split(':'),{s,lv,mx,coste}=mejoraNave(t,k),max=lv>=mx,full=lv>=s.ef.length-1;
  const hot=Object.entries(PLANO_SITIOS).map(([kk,[x,y]])=>{if(!SALAS.some(q=>q.k===kk))return'';const m=mejoraNave('s',kk);const up=m.lv<m.mx&&puedePagar(m.coste);
   return`<button class="nv-hot${selPieza==='s:'+kk?' on':''}" data-a="selN" data-v="s:${kk}" aria-label="${m.s.n}" style="left:${(x+1)/2.12}%;top:${(y+1)/1.12}%;width:${44/2.12}%;height:${30/1.12}%"><span class="${m.lv>=m.mx?'mx':up?'up':''}">${m.lv>=m.mx?'MÁX':m.lv+'/'+(m.s.ef.length-1)}${up?' ▲':''}</span></button>`}).join('');
  const ext=RANURAS.map(q=>{const m=mejoraNave('r',q.k),up=m.lv<m.mx&&puedePagar(m.coste);return`<button class="nv-ext${selPieza==='r:'+q.k?' on':''}" data-a="selN" data-v="r:${q.k}"><span class="nv-ico">${im(big(icono(ICO_RAN[q.k]),24),2)}</span><b>${q.n}</b>${up?'<span class="nv-up">▲</span>':''}${nivSeg(m.lv,m.mx,q.ef.length-1)}</button>`}).join('');
  const det=`<div class="nv-det"><span class="tag">${t==='s'?'SALA INTERIOR':'EXTERIOR DE LA NAVE'}</span><h3>${s.n}</h3><div class="fila" style="gap:.7cqw">${nivSeg(lv,mx,s.ef.length-1)}<span class="tag au">NIVEL ${lv}/${s.ef.length-1}</span></div>
   ${t==='s'?`<div class="nv-antes">${im(big(miniSala(k,lv),88,60))}<span class="nv-fl">${max?'':'▶'}</span>${lv<mx?im(big(miniSala(k,lv+1),88,60)):`<span class="tag vd" style="text-align:center">${full?'AL MÁXIMO':'NO CABE'}</span>`}</div>`:`<div class="nv-navedet">${im(imgNave(P.nave.id,P.nave.up,96,144,P.nave.salas))}</div>`}
   <div class="nv-efecto"><span class="tag">AHORA</span><span>${s.ef[lv]||'Sin construir'}</span>${!max?`<span class="tag au">SIGUIENTE</span><span class="cy">${s.ef[lv+1]}</span>`:''}${s.ef.slice(lv+2,mx+1).map(e=>`<span class="tag">LUEGO</span><span class="dim">${e}</span>`).join('')}</div>
   <div class="nv-pie">${max?`<span class="tag ${full?'vd':''}">${full?'MÁXIMO':'NO CABE EN ESTA NAVE'}</span>`:`<span class="nota">Tienes ${r.cr} CR y ${r.repuestos} repuestos.</span><button data-a="${t==='s'?'sala':'ran'}" data-v="${k}" ${puedePagar(coste)?'':'disabled'}>${lv===0?'Construir':'Mejorar'} · ${costeTxt(coste)}</button>`}</div></div>`;
  body=`<div class="nv-pd"><div class="nv-izq">${sec('Plano','pulsa una sala')}<div class="nv-plano">${im(planoCache())}${hot}</div>${sec('Exterior','pulsa una pieza','#7cc4ff')}<div class="nv-exts">${ext}</div></div>${det}</div>`}
 /* ---------- HANGAR: bahías ---------- */
 if(tab==='hang'){const cap=capHangar(P),n=Math.max(3,cap,P.flota.length);
  const constr=Object.entries(FT).map(([k,T2])=>`<div class="nv-constr">${im(big(spr[spCaza(k,1)][0],32))}<span><b style="color:${T2.col}">${nomCaza(k)}</b> <span class="tag">${T2.rol.toUpperCase()}</span></span><button class="sec" data-a="constr" data-v="${k}" ${r.repuestos<T2.cost?'disabled':''}>${T2.cost} repuestos</button></div>`).join('');
  const bahias=Array.from({length:n},(_,i)=>{const f=P.flota[i];
   if(!f&&i>=cap)return`<div class="nv-bahia libre cerrada"><span class="tag">BAHÍA ${i+1}</span><div class="nv-pad"><span class="tag">CERRADA</span></div><span class="nota">${cap?'Esta nave no tiene más plazas de hangar.':'Esta nave no tiene hangar: no puede llevar cazas.'}</span></div>`;
   if(!f)return`<div class="nv-bahia libre"><span class="tag">BAHÍA ${i+1} · LIBRE</span><span class="nota">Construye un caza:</span>${constr}</div>`;
   const T2=FT[f.t],mx=fmax(f),[est,ec]=f.hp<=0?['DESTRUIDO','#ff4d6d']:f.hp<mx?['DAÑADO','#ffd34d']:['OPERATIVO','#5cff9a'],out=i>=cap,cr=costeRep(f);
   return`<div class="nv-bahia${out?' fuera':''}" style="--lc:${ec}"><span class="nv-luz"></span><span class="tag">BAHÍA ${i+1}${out?' · SIN PLAZA':''}</span><div class="nv-pad">${im(big(spr[spCaza(f.t,f.nv)][0],48))}</div>
    <div class="fila" style="justify-content:space-between;flex-wrap:nowrap"><b class="nv-nom" style="color:${T2.col}">${nomCaza(f.t)}</b><span class="tag">${T2.rol.toUpperCase()}</span></div>
    <div class="fila" style="gap:.6cqw">${nivSeg(f.nv,3,3)}<span class="tag">NIVEL ${f.nv}/3</span></div><span class="nota">${T2.d}</span>
    <div class="nv-medidor"><span class="tag" style="color:${ec}">${est}</span>${barra(f.hp,mx,ec)}<span>${f.hp}/${mx}</span></div>
    <div class="nv-acc">${f.hp<mx?`<button data-a="repF" data-v="${i}" ${r.repuestos<cr?'disabled':''}>${f.hp<=0?'Reconstruir':'Reparar'} · ${cr} repuestos</button>`:''}${f.nv<3?`<button class="sec" data-a="mejF" data-v="${i}" ${r.repuestos<f.nv*70?'disabled':''}>Mejorar · ${f.nv*70} repuestos</button>`:''}<button class="sec" data-a="desF" data-v="${i}">Desguazar (+${Math.round(T2.recons*.4)} repuestos)</button></div></div>`}).join('');
  body=`${sec('Hangar',`${Math.min(P.flota.length,cap)}/${cap} plazas ocupadas`,'#5ce1ff')}<span class="nota">Los cazas despegan en los duelos de naves; si caen, hay que reconstruirlos.${naveEs('colmena')?' La cubierta de la Colmena repara los cazas a mitad de precio.':''}${P.trip.some(c=>c.rol==='mecanico'&&!c.herida)?' <span class="au">Tu mecánico abarata las reparaciones un 30%.</span>':''}</span><div class="nv-bahias" style="--n:${n}">${bahias}</div>`}
 /* ---------- TRIPULACIÓN: tarjetas ---------- */
 if(tab==='trip'){const g=capGrupo(P);
  const tarjeta=(c,i)=>{const R2=ROLES[c.rol],mc=c.moral<25?'#ff4d6d':c.moral<60?'#ffd34d':'#5cff9a';
   return`<div class="nv-trip${i<g?' grupo':''}" style="--rc:${R2.col}"><div class="fila" style="flex-wrap:nowrap;gap:.8cqw">${im(retratoTrip(c,72))}<div class="col" style="gap:.15cqw"><b class="nv-nom" style="color:${R2.col}">${c.n}</b><span class="tag" style="color:${R2.col}">${R2.n.toUpperCase()} · NIVEL ${c.nv}</span></div></div>
    <div class="nv-estados">${i<g?'<span class="nv-chip au">EN EL EQUIPO</span>':''}${c.herida?'<span class="nv-chip rd">HERIDO · −25% DAÑO</span>':''}${moralDano(c)>1?'<span class="nv-chip vd">MORAL ALTA · +10% DAÑO</span>':moralDano(c)<1?'<span class="nv-chip rd">MORAL BAJA · −10% DAÑO</span>':''}${c.moral<25?'<span class="nv-chip rd">PUEDE DESERTAR</span>':''}${!c.rama&&c.nv>=3?'<span class="nv-chip vd">¡ELIGE RAMA!</span>':''}</div>
    <span class="nota">${R2.d}</span>${R2.nave?`<span class="nota cy">En la nave: ${R2.nave}</span>`:''}
    <div class="nv-medidor"><span class="tag">MORAL</span>${barra(c.moral,100,mc)}<span style="color:${mc}">${c.moral}%</span></div><div class="nv-medidor"><span class="tag">EXPERIENCIA</span>${barra(c.xp,xpNivel(c.nv),'#5ce1ff')}<span>${c.xp}/${xpNivel(c.nv)}</span></div>
    ${c.herida?'<span class="nota rd">Cúralo en una estación o con una médica.</span>':''}
    ${c.rama==='leyenda'?`<span class="nota au">Legendario: ${R2.ramas.map(x=>x.n).join(' y ')} a la vez.</span>`:c.rama?`<span class="nota au">Rama: ${R2.ramas.find(x=>x.id===c.rama).n}</span>`:c.nv>=3?`<span class="tag vd">ELIGE RAMA</span>${R2.ramas.map(x=>`<button class="nv-rama" data-a="rama" data-v="${c.uid}:${x.id}"><b>${x.n}</b><span>${x.d}</span></button>`).join('')}`:'<span class="nota">Elige rama al llegar a nivel 3.</span>'}
    <div class="nv-tpie"><span class="tag">${c.sueldo} CR POR SALTO</span>${i>0?`<button class="sec" data-a="subir" data-v="${i}" title="Subir en el orden">▲ Subir</button>`:''}<button class="mal" data-a="despedir" data-v="${c.uid}">Despedir</button></div></div>`};
  body=`${sec('Tripulación',`camarotes ${P.trip.length}/${capTrip(P)} · ${g===1?'el primero baja':'los '+g+' primeros bajan'} contigo a los abordajes`,'#7ee0a0')}<span class="nota">Mejora la esclusa para llevar a más gente en los abordajes; el orden decide quién baja.</span>
   ${COMBOS.filter(k=>P.trip.some(c=>c.rol===k.a)&&P.trip.some(c=>c.rol===k.b)).map(k=>`<div class="nv-combo"><span class="nv-chip" style="color:#c79bff">COMBINACIÓN</span><b>${k.n}</b><span class="dim">${k.d}</span></div>`).join('')}
   ${P.trip.length?`<div class="nv-g3">${P.trip.map(tarjeta).join('')}</div>`:'<span class="nota">No tienes tripulación. Contrata en las estaciones.</span>'}`}
 /* ---------- CAPITÁN: una página ---------- */
 if(tab==='cap'){const s=statsCap(P),hk=P.hab||C2.hab||'embestida',H2=HAB[hk];
  const armas=P.cap.armas.map((a,i)=>{const A=armaStat(a),dup=P.cap.armas.findIndex((b,j)=>j!==i&&b.id===a.id&&b.t===a.t);return`<div class="nv-arma">${im(big(icono(ARMAS[a.id].icono),44))}<div class="col" style="gap:.15cqw"><div class="fila" style="gap:.6cqw"><b${a.ev?' style="color:var(--f)"':''}>${nomArma(a)}</b>${etiq(a.id)}</div><span class="nota">${evoArma(a)?EVOS[a.id].d:ARMAS[a.id].d}</span>${ramaArma(a)?`<span class="nota vi">Rama · ${ramaArma(a).n}: ${ramaArma(a).d}</span>`:''}${!a.ev&&EVOS[a.id]?`<span class="nota dim">Evoluciona a rango III con: ${OBJETOS[EVOS[a.id].obj].n}</span>`:''}<div class="nv-datos"><span>Daño <b>${A.dano.toFixed(1)}</b></span><span>Cada <b>${A.cd.toFixed(2)} s</b></span><span>Alcance <b>${Math.round(A.alc)}</b></span>${i>=capArmas(P)?'<span class="rd">No cabe en la armería</span>':''}</div></div>${dup>i&&a.t<3?`<button data-a="fusion" data-v="${i}:${dup}">Fusionar</button>`:'<span></span>'}</div>`}).join('');
  const cuenta=etiquetas(P.cap.armas.slice(0,capArmas(P)));
  const sin=Object.keys(ETIQ).map(k=>{const n=cuenta[k]||0,qs=SINERGIAS.filter(q=>q.et===k),tope=Math.max(3,...qs.map(q=>q.n));return`<div class="nv-sin" style="--ec:${ETIQ[k].col}"><b style="color:${ETIQ[k].col}">${ETIQ[k].n}</b><span class="nv-cnt">${Array.from({length:tope},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span><span>${qs.map(q=>`<span class="${n>=q.n?'':'dim'}"><span style="color:${ETIQ[k].col}">${q.n}:</span> ${q.d}</span>`).join(' · ')}</span></div>`}).join('');
  const rep=Object.entries(P.rep).map(([k,v])=>{const col=v>20?'#7ee0a0':v<-20?'#ff6464':'#a29d92',w=Math.min(50,Math.abs(v)/2);return`<div class="nv-rep"><span>${k[0].toUpperCase()+k.slice(1)}</span><div class="nv-diver"><i style="background:${col};${v>=0?`left:50%;width:${w}%`:`right:50%;width:${w}%`}"></i></div><span style="color:${col}">${v>0?'+':''}${v}${v>30?' · amistosos':v<-30?' · hostiles':''}</span></div>`}).join('');
  body=`<div class="nv-capdos"><div class="col" style="gap:.7cqw">${sec('Armas',`${P.cap.armas.length}/${capArmas(P)}`)}${armas}
   ${sec('Habilidad')}<div class="nv-hab"><span class="nv-bola">${TACTIL?'●':etiquetaCtl('hab').slice(0,3)}</span><div class="col" style="gap:.15cqw"><span class="tag au">RECARGA ${+recargaHab(hk).toFixed(1)} S · ${TACTIL?'BOTÓN REDONDO':etiquetaCtl('hab')}</span><b class="nv-nom">${H2.n}</b><span class="nota">${H2.d}</span>${mejorasHab(hk).filter(q=>hm(q.id)).map(q=>`<span class="nota cy">${q.n}: ${q.d}</span>`).join('')}</div></div>
   ${sec('Objetos')}${P.cap.objetos.map(o=>`<div class="nv-arma">${im(big(icono(OBJETOS[o].icono),36))}<div class="col" style="gap:.1cqw"><b>${OBJETOS[o].n}</b><span class="nota">${OBJETOS[o].d}</span></div><span></span></div>`).join('')||'<span class="nota">Ninguno. Cómpralos en las estaciones.</span>'}</div>
   <div class="col" style="gap:.7cqw">${sec('Atributos',null,'#7cc4ff')}<div class="stats nv-stats"><span class="dim">Vida</span><span>${P.cap.vida}/${s.vidaMax}</span><span class="dim">Daño</span><span>${Math.round(s.dano*100)}%</span><span class="dim">Cadencia</span><span>${Math.round(s.cadencia*100)}%</span><span class="dim">Velocidad</span><span>${Math.round(s.vel)}</span><span class="dim">Alcance</span><span>${Math.round(s.alcance*100)}%</span><span class="dim">Crítico</span><span>${Math.round(s.crit*100)}%</span><span class="dim">Regeneración</span><span>${s.regen.toFixed(1)}/s</span><span class="dim">Armadura</span><span>${s.armadura}</span><span class="dim">Botín extra</span><span>${Math.round(s.suerte*100)}%</span></div>
   ${sec('Sinergias',null,'#c79bff')}<div>${sin}</div><span class="nota">Se activan al llevar varias armas con la misma etiqueta.</span>
   ${sec('Reputación',null,'#7ee0a0')}${rep}<span class="nota">Mercantes: cambian los precios. Piratas: si te aprecian, la persecución avanza menos. Armada: si te odia, manda patrullas.</span></div></div>`}
 /* ---------- columna fija: la nave y el capitán ---------- */
 const m=cascoMax(P),chat=Math.min(m-P.nave.casco,r.repuestos*(naveEs('remiendo')?2:1)),sv=statsCap(P);
 const lado=`<aside class="nv-lado"><div class="fila" style="flex-wrap:nowrap;gap:.9cqw;align-items:center"><div class="nv-navemini">${im(imgNave(P.nave.id,P.nave.up,64,96,P.nave.salas))}</div><div class="col" style="gap:.25cqw;flex:1"><span class="tag">TU NAVE</span><b class="nv-titnave">${SHIPS.find(q=>q.id===P.nave.id).n}</b><span class="tag">CASCO ${P.nave.casco}/${m}</span>${barra(P.nave.casco,m,'#5ce1ff')}
   <button class="sec nv-peq" data-a="repChat" ${chat?'':'disabled'}>${chat?`Reparar con repuestos (+${chat})`:'Casco entero'}</button></div></div>
  <div class="nv-caps"><div><span class="tag">CAMAROTES</span><b>${P.trip.length}/${capTrip(P)}</b></div><div><span class="tag">ABORDAJE</span><b>${capGrupo(P)} contigo</b></div><div><span class="tag">HANGAR</span><b>${Math.min(P.flota.length,capHangar(P))}/${capHangar(P)}</b></div><div><span class="tag">ARMERÍA</span><b>${P.cap.armas.length}/${capArmas(P)}</b></div></div>
  ${naveEs('remiendo')?'<span class="nota">La Remiendo repara el doble con los mismos repuestos.</span>':''}
  <div class="nv-combate"><span class="tag">NAVE NIVEL ${P.nave.nivel||1}</span><span title="${HAB[habNave()].d}"><b>${HAB[habNave()].n}</b></span><span class="dim nv-cartas">${resumenCartasNave()||'Sin cartas de nave. El botín del espacio sube su nivel.'}</span></div>
  <div class="nv-capi">${im(retratoCap(P.cap.id,48))}<div class="col" style="gap:.2cqw;flex:1"><span class="tag">CAPITÁN · NIVEL ${P.cap.nivel}</span><b class="au">${C2.n}</b><span class="tag">VIDA ${P.cap.vida}/${sv.vidaMax}</span>${barra(P.cap.vida,sv.vidaMax,'#ff4d6d')}<span class="tag">EXPERIENCIA</span>${barra(P.cap.xp,xpCap(P.cap.nivel),'#5ce1ff')}</div></div></aside>`;
 /* pestañas con aviso de lo pendiente */
 const avisos=avisosNave();
 const T=(id,t)=>`<button data-a="tab" data-v="${id}" class="${tab===id?'on':''}">${t}${avisos[id]?`<i class="nv-aviso">${avisos[id]}</i>`:''}</button>`;
 const back=volverNave||irMapa;
 render(`${barraSup()}<div class="vista nv"><div class="cab"><div class="col" style="gap:.1cqw"><span class="tag">TU NAVE</span><h2>${{nave:'La nave',hang:'Hangar',trip:'Tripulación',cap:'Capitán'}[tab]}</h2></div><button data-a="volver">Volver</button></div><div class="tabs">${T('nave','Nave')}${T('hang','Hangar')}${T('trip','Tripulación')}${T('cap','Capitán')}</div><div class="nv-dos">${lado}<div class="cuerpo">${body}</div></div></div>`,
  {tab:v=>irNave(v),volver:()=>{volverNave=null;guardar();back()},selN:v=>{selPieza=v;irNave()},
   repChat:()=>{const m=cascoMax(P),k=naveEs('remiendo')?2:1,c=Math.min(m-P.nave.casco,r.repuestos*k);r.repuestos-=Math.ceil(c/k);P.nave.casco+=c;sfx('repara');guardar();irNave()},
   ran:v=>{const s=RANURAS.find(x=>x.k===v),lv=P.nave.up[v],c=costeMej(s,lv);if(!c||!puedePagar(c)||lv>=topeRanura(v))return;r.cr-=c[0];r.repuestos-=c[1];const antes=cascoMax(P);P.nave.up[v]++;P.nave.casco+=cascoMax(P)-antes;registrarNave();sfx('mejora');toast(s.n+': '+s.ef[P.nave.up[v]]);guardar();irNave()},
   sala:v=>{const s=SALAS.find(x=>x.k===v),lv=P.nave.salas[v],c=costeMej(s,lv);if(!c||!puedePagar(c))return;r.cr-=c[0];r.repuestos-=c[1];P.nave.salas[v]++;registrarNave();sfx('mejora');toast(s.n+': '+s.ef[P.nave.salas[v]]);guardar();irNave()},
   constr:v=>{const t=FT[v];if(r.repuestos<t.cost)return;r.repuestos-=t.cost;P.flota.push({t:v,nv:1,hp:t.hp});sfx('compra');guardar();irNave()},
   repF:v=>{const f=P.flota[+v],c=costeRep(f);if(r.repuestos<c)return;r.repuestos-=c;f.hp=fmax(f);sfx('repara');guardar();irNave()},
   mejF:v=>{const f=P.flota[+v];if(r.repuestos<f.nv*70)return;r.repuestos-=f.nv*70;f.nv++;f.hp=fmax(f);sfx('mejora');guardar();irNave()},
   desF:v=>{const f=P.flota[+v];r.repuestos+=Math.round(FT[f.t].recons*.4);P.flota.splice(+v,1);sfx('vende');guardar();irNave()},
   rama:v=>{const[u,id]=v.split(':'),c=P.trip.find(x=>x.uid==u);c.rama=id;sfx('mejora');guardar();irNave()},
   subir:v=>{const i=+v,t=P.trip;[t[i-1],t[i]]=[t[i],t[i-1]];guardar();irNave()},
   despedir:v=>{const c=P.trip.find(x=>x.uid==v);modal(`<h3>¿Despedir a ${c.n}?</h3><p class="dim">Se baja en la próxima estación. El resto de la tripulación pierde algo de moral.</p><div class="fila"><button class="mal" data-a="si">Despedir</button><button class="sec" data-a="no">Cancelar</button></div>`,{si:()=>{P.trip=P.trip.filter(x=>x!==c);moral(P,-5);nota(c.n+' deja la tripulación.');guardar();irNave()},no:cerrarModales})},
   fusion:v=>{const[i,j]=v.split(':').map(Number),a=P.cap.armas;a[i].t++;a.splice(j,1);sfx('mejora');toast(ARMAS[a[i].id].n+' sube a '+TIER[a[i].t]);guardar();const q=armaSinRama();if(q){elegirRama(q,()=>{guardar();irNave()});return}irNave()}},()=>{volverNave=null;guardar();back()})}

/* ================= SECTOR SUPERADO, FIN ================= */
function irSectorSuperado(){escena='resultado';const v=P.sector,s=secDe(v+1),J=secDe(v).jefe,o=P.statsSec||{combates:0,kills:0,saltos:0},
  cifras=[['COMBATES',P.stats.combates-(o.combates||0)],['BAJAS',P.stats.kills-(o.kills||0)],['SALTOS',P.stats.saltos-(o.saltos||0)]];
 const jf=granT(J,300,220)||spr[J][0];
 render(`<div class="capa fin superado k"><div class="res-cab"><span class="lbl">Sector ${v} superado</span><h1 class="jt">${secDe(v).n}<br>es tuyo</h1><div class="res-fig vencido">${im(copiaT(filoT(jf,'#ffffff',4)))}<i class="tacha"></i></div></div>
  <div class="fin-cuerpo"><div class="fin-cifras">${cifras.map(([n,c],i)=>`<div><b class="cuenta" data-n="${Math.max(0,c)}" data-i="${i}">0</b><span class="lbl">${aFrase(n)}</span></div>`).join('')}</div>
   <div class="fin-notas"><p>Siguiente: <b>${s.n}</b>. ${s.d}</p><p class="nota">Reparas el 40% del casco y cargas 2 de combustible en el salto largo. Los enemigos serán más duros.</p></div></div>
  <button data-a="ok" class="tecla on continuar">Saltar al sector ${v+1}<span class="k2">Intro</span></button></div>`,
  {ok:()=>{fallanContratos();P.sector++;P.mapa=generarSector(P.sector);P.nodo=P.mapa.inicio;P.mapa.nodos[P.nodo].visto=1;cartasSector();P.amenaza=amenazaIni();P.nave.casco=Math.min(cascoMax(P),P.nave.casco+Math.round(cascoMax(P)*.4));P.rec.combustible+=2;P.pendiente=null;ICONOS_MAPA=null;
   P.statsSec={...P.stats};nota('Llegas '+conPrep('a',secDe(P.sector).n)+'.');if(secDe(P.sector).aviso){nota(secDe(P.sector).aviso);setTimeout(()=>toast(secDe(P.sector).aviso),4200)}guardar();UI.innerHTML='';transicionSector(P.sector-1,P.sector,irMapa)}});
 animarCuentas()}
/* las cifras marcadas con .cuenta suben contando, una detrás de otra (data-n: valor, data-i: orden, data-pre/data-suf: texto alrededor) */
function animarCuentas(){const t0=performance.now(),els=[...UI.querySelectorAll('.cuenta')];if(!els.length)return;const pasoN=()=>{const t=(performance.now()-t0)/1000;let sigue=0;
  for(const e of els){const k=Math.max(0,Math.min(1,(t-.3-e.dataset.i*.35)/.9)),n=+e.dataset.n;e.textContent=(e.dataset.pre||'')+Math.round(n*(1-Math.pow(1-k,3)))+(e.dataset.suf||'');if(k<1)sigue=1;else if(!e.dataset.fin){e.dataset.fin=1;sfx('estrella')}}
  if(sigue&&UI.contains(els[0]))requestAnimationFrame(pasoN)};requestAnimationFrame(pasoN)}
function irFin(victoria){escena='titulo';CAMP_FIJA=null;CAMP_FIJA=CAMPS_TINTA.includes(P.campana)?P.campana:null;const st={...P.stats},sec=P.sector,capId=P.cap.id,tot0=P.totalIni??LEG.total,ren=finPartida(victoria);
 if(hayCofre(victoria,P))abrirCofre(nivelCofre(victoria,P),()=>pantallaFin(victoria,st,sec,capId,tot0,ren));else pantallaFin(victoria,st,sec,capId,tot0,ren)}
function pantallaFin(victoria,st,sec,capId,tot0,ren){const F=campActual().fin||FIN_GENERICO,n=(t,cl='au')=>`<span class="nota ${cl}">${t}</span>`;
 const cifra=(n,v,i,suf='')=>`<div><b class="cuenta" data-n="${v}" data-i="${i}" data-suf="${suf}">0</b><span class="lbl">${n}</span></div>`;
 render(`<div class="capa fin k ${victoria?'victoria':'derrota'}"><div class="res-cab"><span class="lbl">${victoria?'Victoria':'Fin de la partida'}${P.dif&&P.dif!=='capitan'?' · '+dif().n:''}</span><h1 class="jt">${victoria?F.t:'Tu viaje<br>acaba aquí'}</h1><div class="res-fig">${im(copiaT(filoT(big(RETR.cap(),200),'#ffffff',5)))}</div></div>
  <div class="fin-cuerpo"><div class="fin-izq"><div class="fin-cifras">${cifra('Sector',sec,0,' / '+numSectores())}${cifra('Combates',st.combates,1)}${cifra('Enemigos',st.kills,2)}${cifra('Saltos',st.saltos,3)}</div>
    <div class="fin-ren"><b class="cuenta" data-n="${ren}" data-i="4" data-pre="+">+0</b><span>de renombre${P.marca?`<br><span class="lbl">${MARCAS[P.marca].n}: ×${multMarca(P.marca).toFixed(2).replace('.',',')}</span>`:''}</span></div>${htmlRangoFin(tot0)}</div>
   <div class="fin-notas"><p>${victoria?F.d:'Tu nave se pierde en el vacío. Pero tu nombre sigue corriendo de boca en boca.'}</p>${htmlMaesNueva(capId,P.maesNueva)}${n('El renombre se gasta en el legado: capitanes nuevos y ventajas para las próximas partidas.','')}
    ${P.retoNuevo?n(`Condición superada: ${P.retoNuevo.toLowerCase()} (+${PREMIO_RETO} de renombre).`):''}${P.cartaNueva?n('La Carta del Vacío se ha agrietado: en «Nueva partida» podrás elegir su ruta.'):''}${P.marcaNueva?n(`Desbloqueas la ${P.marcaNueva.replace('Marca','marca')} de Ojo Rojo.`):''}${!victoria&&LEG.caido?n(`Los restos de tu nave quedan a la deriva ${enSector(LEG.caido.sector,LEG.caido.campana)}. En la próxima partida podrás recuperar parte del botín.`,''):''}${n(CAPITANES[capId].n+' · '+aFrase(textoMaes(capId)),'')}</div></div>
  <div class="fila fin-pie"><button class="tecla" data-a="tit">Volver al título</button><button class="tecla on continuar" data-a="leg">Ir al legado</button></div></div>`,{leg:irLegado,tit:irTitulo});P=null;animarCuentas();animarRango()}

/* ================= LEGADO, OPCIONES, AYUDA ================= */
/* Legado del capitán: columna fija con el capitán, el renombre y los récords; a la derecha, cinco pestañas.
   (Logros y Récords son ahora la «Hoja de servicio»). Al comprar o ponerse algo, la lista se queda donde estaba */
function irLegado(tab='ven'){escena='titulo';tab={log:'hoja',rec:'hoja'}[tab]||tab;const ant=UI.querySelector('.leg [data-a="tab"].on'),sube=ant&&ant.dataset.v===tab?UI.querySelector('.leg .cuerpo').scrollTop:0;
 const T=(id,t)=>`<button data-a="tab" data-v="${id}" class="${tab===id?'on':''}">${t}</button>`,H=t=>`<h3 style="margin:.6cqw 0">${t}</h3>`;let body='';
 if(tab==='ven'){const tiene=m=>LEG.mej.includes(m.id),falta=m=>m.req&&!LEG.mej.includes(m.req);
  const fila=m=>`<div class="leg-fila${tiene(m)?' on':''}${falta(m)?' bloq':''}" style="--r:${RAMAS_LEG[m.r][1]}"><span class="leg-ico">${im(big(icono(m.i),30),2.6)}</span><div class="col" style="gap:.05cqw"><b>${m.n}</b><span class="nota">${m.d}${falta(m)?` <span class="au">Necesita ${LEGADO_MEJ.find(x=>x.id===m.req).n.toLowerCase()}.</span>`:''}</span></div>${
   tiene(m)?'<span class="tag vd">COMPRADA</span>':`<button data-a="comprar" data-v="${m.id}" ${LEG.renombre<m.coste||falta(m)?'disabled':''}>${m.coste} renombre</button>`}</div>`;
  body=`<span class="nota">Las ventajas se aplican al empezar una partida nueva.</span>${textoSellos()?`<span class="nota au">Sellos del cofre para la próxima partida: ${textoSellos()}</span>`:''}
  <div class="leg-ramas">${Object.entries(RAMAS_LEG).map(([k,[n,col]])=>`<div class="leg-rama"><span class="leg-rama-t" style="--r:${col}">${n}</span>${LEGADO_MEJ.filter(m=>m.r===k).map(fila).join('')}</div>`).join('')}</div>`}
 if(tab==='cap')body=`<span class="nota">La maestría sube con el renombre que gana cada capitán.</span><div class="grid g3">${Object.entries(CAPITANES).map(([id,c])=>{const t=LEG.caps.includes(id);return`<div class="carta${t?'':' bloq'}">${im(retratoCap(id,72),7)}<b>${c.n}</b>${t?`<span class="tag au">${textoMaes(id)}</span><span class="nota">${MAES_BONUS.slice(0,nivelMaes(id)).join(' · ')||'Gana renombre con este capitán para subir su maestría.'}</span>`:c.coste?`<button data-a="cap" data-v="${id}" ${LEG.renombre<c.coste?'disabled':''}>${c.coste} renombre</button>`:`<span class="tag">${c.de||''}</span>`}</div>`}).join('')}</div>`;
 if(tab==='des')body=`${H('Marcas de Ojo Rojo')}<span class="nota">${LEG.marcaMax?`Tienes desbloqueadas hasta la ${MARCAS[LEG.marcaMax].n.replace('Marca','marca')}. Elígela en los preparativos antes de zarpar: cada marca suma un 25% de renombre.`:'Llega al último sector para desbloquear la marca I: una travesía más dura que da más renombre.'} Cada vez que llegas al último sector con tu marca más alta, se desbloquea la siguiente.</span>
  ${H('Cadena del Leviatán')}<span class="nota">${textoLev()}</span>
  ${LEG.caido?`${H('Pecio del caído')}<span class="nota au">Los restos de ${nomCaido(LEG.caido)} siguen a la deriva ${enSector(LEG.caido.sector,LEG.caido.campana)}. Búscalos en tu próxima partida.</span>`:''}
  ${H('Reserva del mercado')}<div class="grid g2">${Object.keys(ARMAS).filter(k=>ARMAS[k].res).map(k=>{const A=ARMAS[k],ok=LEG.total>=A.res||(LEG.planos||[]).includes(k);return`<div class="item">${im(big(icono(A.icono),36),3.6)}<div class="col" style="gap:.1cqw"><b>${A.n}</b>${etiq(k)}<span class="nota">${ok?'Ya aparece en las tiendas.':'Se desbloquea con '+A.res+' de renombre total.'}</span></div><span class="tag ${ok?'vd':''}">${ok?'EN VENTA':LEG.total+'/'+A.res}</span></div>`}).join('')}</div>
  ${H('Tripulantes legendarios')}<div class="grid g4">${LEGENDARIOS.map(id=>{const T2=TRIPS[id],t=legTiene(id);return`<div class="carta${t?'':' bloq'}">${im(retratoTripId(id,76),6)}<b class="${t?'au':'dim'}">${T2.n}</b><span class="tag" style="color:${ROLES[T2.rol].col}">${ROLES[T2.rol].n.toUpperCase()}</span><span class="nota">${t?T2.d:'Sale en los cofres de botín de hierro y de oro.'}</span></div>`}).join('')}</div>
  ${H('Veteranos')}${(LEG.vet||[]).length?`<div class="grid g2">${LEG.vet.map(v=>`<div class="item"><div class="col" style="gap:.1cqw"><b>${v.n||'Tripulante'}</b><span class="nota">Nivel ${v.nv}. Sirvió con ${v.cap||'otro capitán'}. Puede aparecer en las estaciones para volver a contratarlo.</span></div></div>`).join('')}</div>`:'<span class="nota">Los tripulantes de nivel 2 o más que lleguen al segundo sector contigo podrán volver en otras partidas.</span>'}`;
 if(tab==='taq')body=htmlTaquilla();
 if(tab==='hoja')body=htmlHoja();
 /* columna del capitán */
 const r=rangoAct(),R=RANGOS[r],S=RANGOS[r+1],capId=P&&P.cap?P.cap.id:(typeof selCap!=='undefined'&&CAPITANES[selCap]?selCap:'varo'),Cp=CAPITANES[capId];
 const lado=`<aside class="leg-lado"><div class="fila" style="flex-wrap:nowrap;gap:.8cqw">${im(retratoCap(capId,72),5.6)}<div class="col" style="gap:.1cqw"><span class="tag">${P&&P.cap?'Capitán en travesía':'Último capitán'}</span><b class="leg-nom">${Cp.n}</b><span class="tag au">${textoMaes(capId)}</span></div></div>
  <div class="leg-chapa"><div class="col" style="gap:0"><span class="tag">Renombre</span><span class="leg-num">${LEG.renombre}</span></div><div class="col" style="gap:.2cqw;flex:1"><span class="tag au">${R.n}</span><div class="barra-rango"><i style="width:${S?Math.round((LEG.total-R.min)/(S.min-R.min)*100):100}%"></i></div><span class="nota">${S?`${LEG.total} / ${S.min} para ${S.n}`:'Rango máximo'}</span></div></div>
  <div class="stats"><span class="dim">Partidas</span><span>${LEG.rec.partidas}</span><span class="dim">Victorias</span><span>${LEG.rec.victorias}</span><span class="dim">Sector más lejano</span><span>${LEG.rec.sector}</span><span class="dim">Trofeos</span><span>${trofeos()}</span></div>
  <span class="nota" style="margin-top:auto">Ventajas compradas: ${LEGADO_MEJ.filter(m=>LEG.mej.includes(m.id)).length} de ${LEGADO_MEJ.length}</span></aside>`;
 render(`<div class="vista leg" style="padding-top:2cqw"><div class="cab"><h2>Legado del capitán</h2><button data-a="volver">Volver</button></div>
  <div class="tabs">${T('ven','Ventajas')}${T('cap','Capitanes')}${T('hoja','Hoja de servicio')}${T('des','Desbloqueos')}${T('taq','Taquilla')}</div><div class="leg-dos">${lado}<div class="cuerpo">${body}</div></div></div>`,
  {volver:irTitulo,tab:v=>irLegado(v),bit:()=>irBitacora(),...accionesTaquilla(()=>irLegado('taq')),
   comprar:v=>{const m=LEGADO_MEJ.find(x=>x.id===v);if(LEG.renombre>=m.coste&&!(m.req&&!LEG.mej.includes(m.req))){LEG.renombre-=m.coste;LEG.mej.push(v);guardarLegado();sfx('compra');irLegado('ven')}},
   cap:v=>{const c=CAPITANES[v];if(c.coste&&LEG.renombre>=c.coste){LEG.renombre-=c.coste;LEG.caps.push(v);guardarLegado();sfx('logro');irLegado('cap');comprobarLogros()}}},irTitulo);if(sube)UI.querySelector('.leg .cuerpo').scrollTop=sube}
/* a qué se adapta la salida del sonido (js/sonido.js, perfilSalida) */
const SALIDAS={auto:'Automático',altavoz:'Altavoz pequeño',equipo:'Auriculares o equipo'};
function irOpciones(volver){const esc0=escena;/* las opciones que cambian el aspecto de la página entera */
 const canal=(id,n,v)=>`<div class="canal"><label class="lbl" for="${id}">${n}</label><span class="bisel lect"><span class="crt"><span class="jt fo" id="${id}n">${Math.round(v*100)}</span></span></span><input type="range" min="0" max="1" step=".1" value="${v}" id="${id}"></div>`;
 const sw=(k,n,d,on)=>`<div class="interruptor"><div class="col" style="gap:.1cqw"><b>${n}</b><span class="nota">${d}</span></div><button class="btnf sw${on?' on':''}" role="switch" aria-checked="${on}" aria-label="${n}" data-a="t" data-v="${k}"><span class="led${on?' on':''}"></span>${on?'Sí':'No'}</button></div>`;
 const html=`<div class="cab-opc"><h3>Opciones</h3></div>
  <div class="opc-cuerpo"><div class="mezcla chapa"><span class="lbl">Sonido</span>${canal('vol','Efectos',OPC.sonido)}${canal('volm','Música',OPC.musica??.5)}${canal('vola','Ambiente',OPC.ambiente??.5)}${VOZ_DIR?canal('volz','Voces',volVoz()):''}<div class="canal sale"><label class="lbl">Suena por</label><button class="btnf" data-a="salida" title="En un altavoz pequeño se quitan los graves que no puede dar y se realza lo demás">${SALIDAS[OPC.salida||'auto']}</button></div></div>
   <div class="switches chapa"><span class="lbl">Pantalla y ayudas</span>
    ${sw('sacudida','Fuerza de los golpes','La imagen tiembla y se para un instante.',!!OPC.sacudida)}${sw('numeros','Números de daño','Cifras flotantes al golpear.',!!OPC.numeros)}
    ${sw('consejos','Consejos del tutorial','Avisos la primera vez que ves algo.',OPC.consejos!==false)}
    ${sw('dialogos','Escenas de historia','Diálogos y viñetas durante el viaje.',OPC.dialogos!==false)}
    ${sw('grande','Texto grande','Letra mayor en menús, avisos y combate.',!!OPC.grande)}${sw('calma','Menos destellos','Sin fogonazos blancos ni parpadeos.',!!OPC.calma)}
    ${TACTIL?sw('bandas','Controles en los lados','En las franjas negras, si el móvil es alargado.',OPC.bandas!==false)+sw('zurdo','Para zurdos','La palanca a la derecha y los botones a la izquierda.',!!OPC.zurdo):''}${IMPACTO.puedeVibrar()?sw('vibra','Vibración','Al recibir daño, en explosiones y con la habilidad.',OPC.vibra!==false):''}</div></div>
  <div class="opc-pie"><button class="btnf on" data-a="ctl">Controles</button>${typeof INSTALA!=='undefined'&&INSTALA.puede()?'<button class="btnf" data-a="inst">Instalar el juego</button>':''}<button class="sec" data-a="rep">Repetir el tutorial</button>${PORTAL?'':'<button class="sec" data-a="full">Pantalla completa</button>'}<button class="mal" data-a="borrar">Borrar todo el progreso</button><button class="tecla on" data-a="ok" style="margin-left:auto"><span class="led on"></span>Listo<span class="k2">Esc</span></button></div>${/* al final, aunque se vea arriba: el primer botón se lleva el foco, y no puede ser el de cambiar de idioma */esc0==='combate'?'':htmlIdioma()}`;
 const acc={salida:(v,b)=>{const K=Object.keys(SALIDAS);OPC.salida=K[(K.indexOf(OPC.salida||'auto')+1)%K.length];guardarOpc();b.textContent=SALIDAS[OPC.salida];audio();perfilSalida();sfx('explosion')},t:(v,b)=>{/* vale lo que se ve en el botón: hay opciones que, sin tocar, están en «Sí» */OPC[v]=b.getAttribute('aria-checked')!=='true';guardarOpc();const on=!!OPC[v];b.classList.toggle('on',on);b.setAttribute('aria-checked',on);b.innerHTML=`<span class="led${on?' on':''}"></span>${on?'Sí':'No'}`;aplicaOpc()},ctl:()=>irControles(),inst:(v,b)=>INSTALA.pide(b),idi:v=>ponIdioma(v),full:pantallaCompleta,
  rep:(v,b)=>{LEG.consejos=[];LEG.repite=1;LEG.prologo=0;LEG.huida=0;LEG.dedo=0;LEG.toque=0;OPC.consejos=true;guardarOpc();guardarLegado();b.textContent='Hecho: verás de nuevo las explicaciones y el prólogo';b.disabled=true},
  borrar:()=>{modal(`<h3>¿Borrar todo?</h3><p class="dim">${PORTAL?'Se pierden la partida en curso, el renombre y los desbloqueos.':'Se pierden en este dispositivo la partida en curso, el renombre y los desbloqueos, y se cierra la sesión. La copia de la nube no se borra.'}</p><div class="fila"><button class="mal" data-a="si">Borrar</button><button class="sec" data-a="no2">Cancelar</button></div>`,{si:()=>{[K_PARTIDA,K_LEGADO,K_MARCA,K_SES].forEach(k=>localStorage.removeItem(k));location.reload()},no2:()=>{UI.querySelector('.capa:last-child').remove()}})},
  ok:()=>{cerrarModales();if(volver===irTitulo)irTitulo();else if(esc0==='mapa')irMapa();else volver&&volver()}};
 const d=modal(html,acc,'modal panel k opciones');for(const id of['vol','volm','vola',...(VOZ_DIR?['volz']:[])]){const r=d.querySelector('#'+id);r.addEventListener('input',()=>{d.querySelector('#'+id+'n').textContent=Math.round(r.value*100)})}d.querySelector('#vol').addEventListener('input',e=>{OPC.sonido=+e.target.value;guardarOpc();audio();volumenes();sfx('compra')});d.querySelector('#volm').addEventListener('input',e=>{OPC.musica=+e.target.value;guardarOpc();audio();volumenes()});d.querySelector('#vola').addEventListener('input',e=>{OPC.ambiente=+e.target.value;guardarOpc();audio();volAmbiente()});VOZ_DIR&&d.querySelector('#volz').addEventListener('input',e=>{OPC.voces=+e.target.value;guardarOpc();audio();clearTimeout(tVoz);tVoz=setTimeout(pruebaVoz,250)});alEsc=acc.ok}
/* texto grande (css/texto-grande.css, que genera herramientas/texto-grande.js), menos destellos y las bandas táctiles */
function aplicaOpc(){const b=document.body.classList;b.toggle('txt-grande',!!OPC.grande);b.toggle('calma',!!OPC.calma);mideBandas()}
/* al mover el volumen de las voces suena una frase corta para oír cómo queda */
let tVoz=0,vozPrueba=null;
function pruebaVoz(){if(!volVoz()||typeof cargarVoz!=='function')return;(vozPrueba?Promise.resolve(vozPrueba):cargarVoz('j_ojo_meg1')).then(v=>{vozPrueba=v;if(pruebaVoz.para)pruebaVoz.para();pruebaVoz.para=v.play()}).catch(()=>{})}
/* ayuda por pestañas: se cambia de pestaña dentro del mismo cuadro, sin volver a pintarlo */
/* «Cómo se juega»: el manual de a bordo. Cada sección: [nombre, subtítulo, [[título, texto], ...]] */
const AYUDA={
 bas:['Lo básico','Tu primera travesía',[
  ['Objetivo','Cruza los sectores de la ruta y vence a sus jefes. La primera ruta, la de Ojo Rojo, tiene tres: el Cinturón de Kessa, la Nebulosa del Velo y la Frontera de la Armada.'],
  ['Prólogo','La primera partida empieza con la huida de Puerto Garfio: aprendes a luchar a pie y a pilotar el carguero. Dura unos tres minutos, no puedes morir y, una vez dentro, se puede saltar. Para repetirla: Opciones, «Repetir el tutorial».'],
  ['Mapa','Elige el siguiente destino entre los conectados. Cada salto gasta combustible y créditos para pagar a la tripulación. Alguien te persigue: si su barra llega al 100%, te embosca.'],
  ['Recursos','Son cuatro. Créditos: salen de los abordajes y sirven para comprar, contratar y pagar los sueldos. Repuestos: salen de los duelos de naves y sirven para mejorar la nave, los cazas y el casco. Artefactos: hay uno en cada planeta, y suben de rango el arma que elijas. Combustible: se compra en las estaciones, y cada salto gasta uno. Toca la barra de arriba para verlo cuando quieras.'],
  ['Dificultad','Se elige con el capitán: Grumete, Marinero o Capitán. El renombre y los trofeos son los mismos; las marcas, solo en Capitán. Con la partida empezada se puede bajar desde el menú, pero no subir.'],
  ['Condiciones','Uno de cada tres combates trae una condición: a oscuras, bodega llena, guardia de élite… Es más difícil y paga más. Se ve en la carta antes de saltar.'],
  ['Lo que se intuye','Dos columnas por delante se ve si hay combate, tienda o suceso. Con un motor mejor sabes también qué es exactamente.'],
  ['Destinos','Mercantes, pecios y planetas dan combate y botín. Las estaciones venden, reparan y contratan. También hay tormentas, mercado negro, astilleros, refugios, élites, arenas y más, cada uno con sus decisiones.'],
  ['Contratos y reputación','Acepta encargos en las estaciones. Mercantes, piratas y Armada recuerdan lo que haces: cambian precios, refugios y patrullas.'],
  ['Reto del día','Cada día, un viaje de un solo sector con el mismo capitán, la misma nave, la misma carta y la misma suerte para todo el mundo, sin las ventajas de tu legado. El primer intento va a la tabla; después puedes practicar. Suman los combates, las bajas (hasta sesenta por combate), los objetivos, el lugarteniente y el jefe y, si lo vences, el casco, la vida y la rapidez. Dejar un combate a medias y repetirlo resta, cada vez más.'],
  ['Si caes','La partida termina, pero el renombre que ganaste se queda en tu legado. La partida se guarda sola en cada salto.']]],
 com:['Combate','Armas, nave y habilidades',[
  ['Controles','WASD o flechas, o mantén pulsado el ratón. En el móvil, arrastra el dedo por la imagen o el círculo de la izquierda para moverte, y toca el botón amarillo para la habilidad; en Opciones se cambian de lado. También con mando: conéctalo y pulsa un botón. Las teclas se cambian en Opciones. Tus armas disparan solas al enemigo más cercano.'],
  ['Tres tipos','Abordaje a pie (da créditos), duelo de naves con tus cazas (da repuestos) y desembarco en planetas (da un artefacto y algunos créditos). Cada facción y cada sector tiene su propio escenario.'],
  ['Abordajes por salas','En cargueros y bases luchas sala a sala: al limpiar una, cruza la puerta de arriba para pasar a la siguiente. Los enemigos que dejes vivos entrarán detrás de ti.'],
  ['Habilidad','De serie, con Espacio; con mando, la A; o tocando el botón redondo. Cada capitán tiene la suya y, con maestría, una alternativa. En el espacio, la habilidad depende del estilo de tu carguero.'],
  ['Sinergias','Cada arma tiene etiquetas: energía, filo, explosivo, balística o fuego. Con dos o tres de la misma se activan bonificaciones. Míralas en Capitán.'],
  ['Cuotas','Cada oleada pide un número de bajas. Si llegas antes de que acabe el tiempo, la oleada termina y cobras un premio. Si no, los enemigos vivos pasan a la siguiente. La última solo se gana cumpliendo la cuota.'],
  ['Objetivos','En la mitad de los combates hay un encargo aparte: sabotear, rescatar, cazar, proteger o quedarte a cargar la bodega. Es opcional y se paga bien.'],
  ['Terreno','Cajas, rocas y consolas cierran el paso y paran las balas, también las tuyas: úsalas para cubrirte. Los bidones revientan de un disparo, los cristales devuelven las balas y los jefes lo rompen todo.'],
  ['Subir de nivel','El botín da experiencia. Al subir de nivel eliges una de tres cartas y puedes pedir otra mano una vez. Las hay de atributo, de arma y de habilidad.'],
  ['Posturas de la nave','En el espacio cambias entre Fuego (disparas más rápido), Defensa (carga el escudo y aguantas más) y Huida (corres más). De serie, con la E o con 1, 2 y 3; con mando, LB y RB; o tocándolas.'],
  ['Nivel de la nave','El botín que recoges en el espacio sube de nivel a la nave y te deja elegir cartas para ella: cañón, casco, cazas, escudo o su habilidad.'],
  ['Ramas y evoluciones','Las armas suben de rango comprando otra igual o con artefactos, en «Tus cosas», en las estaciones. A rango III eliges una de sus dos ramas. Si además llevas su objeto, evoluciona: en Capitán ves con cuál.'],
  ['Jefes y lugartenientes','Cada sector acaba en un jefe, y por el camino hay lugartenientes. Lee el aviso de cada uno: casi todos tienen un truco para vencerlos. Ninguno se gana quieto: si te paras, te fijan y cae un golpe donde estás. Tampoco se duermen, se aturden ni se dejan arrastrar.']]],
 nav:['Nave y tripulación','Tu carguero y su gente',[
  ['Cargueros','Cada carguero reparte distinto casco, bodega, hangar, velocidad y armas, y los especiales tienen una ventaja y un coste. Los bloqueados se desbloquean con renombre y trofeos.'],
  ['Mejoras','Cañón, torretas, motor, escudo, blindaje y garfio. Se compran con créditos y repuestos, y se ven en el casco de la nave.'],
  ['Salas','Camarotes, esclusa, armería, bodega, enfermería y puente. El plano de la pestaña Nave muestra el interior, que cambia al mejorarlas.'],
  ['Cazas','Constrúyelos y reconstruye los derribados con repuestos, y súbelos de nivel en el hangar: ganan vida y cambian de aspecto.'],
  ['Tripulación','Te acompaña en los abordajes. Cuida su moral pagando los sueldos en cada salto: con más del 70% hacen un 10% más de daño, con menos del 35% un 10% menos, y si se hunde desertarán. Algunas parejas activan combinaciones.'],
  ['Veteranos y legendarios','Quien llega lejos contigo puede volver a contratarse en otras partidas. Los legendarios salen en los cofres y se embarcan en los preparativos.']]],
 cam:['Campañas','La Carta del Vacío',[
  ['La Carta','La carta que robas a Ojo Rojo marca la ruta. Al ganar su campaña se agrieta y enseña tres caras nuevas: tres campañas más.'],
  ['Tres rutas','La ruta del Leviatán, el canto del Enjambre y el corazón del Velo. Cada una tiene sus sectores, sus enemigos, su perseguidor y sus reglas. Se eligen en la carta al empezar.'],
  ['Fragmentos','Ganar cada una de esas tres rutas te da un fragmento de la carta. Cada fragmento que llevas la hace brillar más: las rutas siguientes serán más duras.'],
  ['El Arca','Con los tres fragmentos se enciende la última cara. Al final te espera una puerta, y una decisión que se queda para siempre en tu legado.'],
  ['Trofeos','Vencer a un lugarteniente da 1 trofeo, a un jefe 3 y ganar la campaña 5. Sirven para desbloquear cargueros de esa campaña.'],
  ['Películas','Las campañas se abren y se cierran con su película. Toca para avanzar o pulsa Saltar. En Opciones puedes quitar los diálogos.']]],
 leg:['Legado','Lo que queda entre partidas',[
  ['Renombre','Cada partida suma renombre según lo lejos que llegues. Gástalo en Legado: ventajas para tus próximas partidas, capitanes nuevos y uniformes y pinturas de la taquilla.'],
  ['Maestría','Cada capitán sube de maestría con el renombre que gana: da bonificaciones, su habilidad alternativa y los capítulos de su historia.'],
  ['Preparativos','Antes de zarpar eliges marca (más dura, más renombre), condición, reliquias de la bitácora, módulo y tripulantes legendarios, según lo que tengas.'],
  ['Pecio del caído','Si mueres, los restos de tu nave quedan en ese sector. En la siguiente partida puedes rescatar parte del botín y un arma u objeto.'],
  ['Cofre de botín','Al terminar una partida en la que llegaste lejos abres un cofre de madera, hierro u oro. Eliges un premio entre tres.'],
  ['Rango y logros','El renombre total te sube de rango, y los logros dan renombre, uniformes y pinturas. Lo ves en Legado.'],
  ['Bitácora','Desde el título: enemigos descubiertos, armas y objetos que has usado y las historias de tus capitanes.']]]};
function irAyuda(volver=irTitulo,tab='bas'){const ks=Object.keys(AYUDA);
 const pagina=(k,i)=>{const[n,sub,L]=AYUDA[k];return`<div class="ay-pag ayp" data-p="${k}"${k===tab?'':' hidden'}><div class="ay-tit"><span class="lbl">${String(i+1).padStart(2,'0')} · ${sub}</span><h2 class="jt fo">${n}</h2></div>
   <div class="ay-fichas">${L.map(([t,x],j)=>`<div class="ay-ficha"><span class="ay-num">${String(j+1).padStart(2,'0')}</span><b>${t}</b><p>${x}</p></div>`).join('')}</div></div>`};
 const d=modal(`<div class="ay-cab"><span class="led on"></span><span class="lbl">Manual de a bordo</span><h3 class="jt">Cómo se juega</h3><span class="lbl ay-ayuda solo-pc">← → cambiar de sección · Esc cerrar</span></div>
  <div class="ay-cuerpo"><div class="ay-indice tabs">${ks.map((k,i)=>`<button data-a="ayt" data-v="${k}" class="${k===tab?'on':''}"><span class="ay-n">${String(i+1).padStart(2,'0')}</span>${AYUDA[k][0]}</button>`).join('')}
   <button class="tecla on ay-ok" data-a="ok">Entendido<span class="k2">Intro</span></button></div>
   <div class="ay-pantalla bisel"><div class="crt">${ks.map(pagina).join('')}</div></div></div>`,
  {ayt:v=>mostrar(v),ok:cerrar},'modal ayuda chapa rem k');
 function mostrar(v){tab=v;d.querySelectorAll('[data-a="ayt"]').forEach(x=>x.classList.toggle('on',x.dataset.v===v));d.querySelectorAll('.ayp').forEach(x=>x.hidden=x.dataset.p!==v);const c=d.querySelector('.ay-pantalla .crt');if(c)c.scrollTop=0}
 function cerrar(){removeEventListener('keydown',teclas,true);cerrarModales();if(escena==='mapa')irMapa();else if(volver===irTitulo)irTitulo()}
 /* flechas para cambiar de sección; Intro o Esc para cerrar */
 function teclas(e){if(!d.isConnected){removeEventListener('keydown',teclas,true);return}const i=ks.indexOf(tab);
  if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();mostrar(ks[(i+1)%ks.length])}else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();mostrar(ks[(i+ks.length-1)%ks.length])}
  else if(e.key==='Escape'||e.key==='Enter'){e.preventDefault();e.stopPropagation();cerrar()}}
 addEventListener('keydown',teclas,true)}

function pantallaCompleta(){const d=document,j=d.documentElement;
 if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}
 const f=j.requestFullscreen||j.webkitRequestFullscreen;if(!f){toast('Este navegador no permite pantalla completa. En iPhone: Compartir > Añadir a pantalla de inicio.');return}
 Promise.resolve(f.call(j)).then(()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}

/* ================= CUENTA (guardado en la nube) ================= */
function irCuenta(){cerrarModales();
 if(SES){modal(`<span class="tag cy">GUARDADO EN LA NUBE</span><h3>Cuenta: ${SES.usuario}</h3><p class="dim">Tu partida, tu legado y tus opciones se guardan también en la nube. Entra con este usuario en otro dispositivo para seguir donde lo dejaste.</p>
  <span class="nota" id="nubeEst">${textoNube()}</span><div class="fila"><button data-a="sinc">Sincronizar ahora</button><button class="sec" data-a="salir">Cerrar sesión</button><button class="sec" data-a="vol">Volver</button></div>`,
  {sinc:async(v,b)=>{b.disabled=true;const cambio=await nubeAlArrancar();b.disabled=false;toast(cambio?'Cargada la partida más reciente de la nube.':NUBE_EST==='ok'?'Todo sincronizado.':'No hay conexión con el servidor.');if(cambio)irTitulo()},
   salir:async()=>{await nubeSalir();toast('Sesión cerrada. Tu progreso sigue en este dispositivo y en la nube.');irTitulo()},vol:cerrarModales});alEsc=cerrarModales;return}
 const d=modal(`<span class="tag cy">GUARDADO EN LA NUBE</span><h3>Entrar o crear cuenta</h3><p class="dim">Con una cuenta puedes jugar la misma partida en el portátil, el ordenador y el móvil, y salir en la tabla del reto del día (los demás ven tu usuario). Sin cuenta se guarda solo en este dispositivo.</p>
  <form class="col" id="fcuenta" autocomplete="on"><label class="campo">Usuario<input name="usuario" autocomplete="username" maxlength="20" autocapitalize="none" spellcheck="false" required></label>
  <label class="campo">Contraseña<input name="clave" type="password" autocomplete="current-password" maxlength="72" required></label>
  <span class="nota">Usuario: de 3 a 20 letras sin tilde, números o «_». Contraseña: al menos 6 caracteres. No hay forma de recuperarla: apúntala.</span>
  <span class="nota rd" id="cerr"></span>
  <div class="fila"><button type="submit" data-v="entrar">Entrar</button><button type="submit" class="sec" data-v="crear">Crear cuenta</button><button type="button" class="sec" data-a="vol">Cancelar</button></div></form>`,{vol:cerrarModales});
 alEsc=cerrarModales;const f=d.querySelector('form'),err=d.querySelector('#cerr');f.usuario.focus();
 f.addEventListener('submit',async e=>{e.preventDefault();const crear=(e.submitter&&e.submitter.dataset.v)==='crear',bts=f.querySelectorAll('button');
  bts.forEach(b=>b.disabled=true);err.textContent=crear?'Creando cuenta…':'Entrando…';err.className='nota cy';
  try{const r=await nubeEntrar(f.usuario.value,f.clave.value,crear);cerrarModales();
   if(r.conflicto){elegirCopia(r.nube);return}
   toast(crear?'Cuenta creada. Tu progreso ya está en la nube.':r.cargada?'Progreso cargado de la nube.':'Sesión iniciada.');irTitulo()}
  catch(x){err.className='nota rd';err.textContent=textoError(x);bts.forEach(b=>b.disabled=false)}})}
function elegirCopia(d){const fch=new Date(d.marca).toLocaleString(LOCAL,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}),loc=marcaLocal()?new Date(marcaLocal()).toLocaleString(LOCAL,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'—';
 const res=(p,l)=>`${p?'Partida en curso: sector '+p.sector+', nivel '+p.cap.nivel:'Sin partida en curso'} · Renombre ${(l&&l.renombre)||0}`;
 modal(`<span class="tag au">DOS COPIAS DISTINTAS</span><h3>¿Con qué progreso te quedas?</h3><p class="dim">Este dispositivo y tu cuenta tienen progreso diferente. La copia que no elijas se sustituye.</p>
  <div class="grid g2"><div class="carta"><b class="cy">En la nube</b><span class="nota">${res(d.partida,d.legado)}</span><span class="tag">GUARDADA ${fch.toUpperCase()}</span><button data-a="nube">Usar la de la nube</button></div>
  <div class="carta"><b class="au">En este dispositivo</b><span class="nota">${res(leer(K_PARTIDA,null),LEG)}</span><span class="tag">GUARDADA ${loc.toUpperCase()}</span><button class="sec" data-a="local">Usar la de este dispositivo</button></div></div>`,
  {nube:()=>{aplicarNube(d);estadoNube('ok');toast('Progreso cargado de la nube.');irTitulo()},local:async()=>{ponMarca(Date.now());await nubeSubir();toast('Tu progreso de este dispositivo se ha subido a la nube.');irTitulo()}});alEsc=null}
