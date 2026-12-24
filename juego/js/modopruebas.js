/* ================= MODO DE PRUEBAS =================
   Oculto: solo aparece al abrir el juego con ?pruebas=1 en la dirección.
   Un botón pequeño arriba a la izquierda abre atajos para equilibrar el juego sin jugar partidas enteras. */
const MODO_PRUEBAS=/[?&]pruebas=1\b/.test(location.search);
function accionesPruebas(){const hay=()=>!!P&&!P.fin,enMapa=()=>hay()&&escena==='mapa';
 return[
  ['Recursos +1000','Créditos, chatarra, piezas y mineral; combustible y raciones +10.',hay,()=>{const r=P.rec;r.cr+=1000;r.chatarra+=1000;r.piezas+=1000;r.mineral+=1000;r.combustible+=10;r.raciones+=10}],
  ['Curar todo','Vida del capitán, casco y cazas al máximo.',hay,()=>{P.cap.vida=P.cap.vidaMax;P.nave.casco=cascoMax(P);P.flota.forEach(f=>f.hp=fmax(f))}],
  ['Subir de nivel','El capitán sube un nivel al recoger el próximo botín en un combate a pie.',hay,()=>{P.cap.xp=9999}],
  ['Nave al máximo','Todas las mejoras y salas al tope, y los cazas a nivel 3.',hay,()=>{for(const R of RANURAS)P.nave.up[R.k]=R.ef.length-1;for(const S of SALAS)P.nave.salas[S.k]=S.ef.length-1;P.flota.forEach(f=>{f.nv=3;f.hp=fmax(f)});P.nave.casco=cascoMax(P);registrarNave()}],
  ['Revelar el mapa','Ves todos los destinos del sector.',enMapa,()=>{P.mapa.nodos.forEach(n=>n.visto=1)}],
  ['Saltar de sector','Pasas al siguiente sector sin el jefe.',()=>hay()&&!ultimoSector(),()=>{fallanContratos();P.sector++;P.mapa=generarSector(P.sector);P.nodo=P.mapa.inicio;P.mapa.nodos[P.nodo].visto=1;cartasSector();P.amenaza=amenazaIni();P.pendiente=null;ICONOS_MAPA=null}],
  ['Persecución a cero','El perseguidor vuelve al 10%.',hay,()=>{P.amenaza=10}],
  ['Ganar el combate','Acaba con todos los enemigos del combate en curso.',()=>!!C,()=>{for(const e of C.en)e.hp=0;if(C.jefe)C.jefe.hp=0;if(C.timer>.2)C.timer=.1;if(C.cuota){C.ola=C.cfg.oleadas;C.mis=null;C.puerta=null;C.inter=0;C.bajasOla=C.cuota}}],
  ['Dar los legendarios','Los cuatro tripulantes legendarios pasan a tu legado.',()=>true,()=>{LEG.legend=[...LEGENDARIOS];guardarLegado()}],
  ['Abrir un cofre','Muestra un cofre de botín al azar (madera, hierro u oro). El premio que elijas se queda.',()=>!C,()=>{const enP=hay();abrirCofre(Math.random()*3|0,()=>{if(enP&&escena==='mapa')irMapa();else irTitulo()})}],
  ['Renombre +500','Para probar ventajas y capitanes.',()=>true,()=>{LEG.renombre+=500;LEG.total+=500;guardarLegado()}],
  ['Desbloquear todo el legado','Capitanes, ventajas, marcas hasta la V y la reserva del mercado.',()=>true,()=>{LEG.caps=Object.keys(CAPITANES);LEG.mej=LEGADO_MEJ.map(m=>m.id);LEG.marcaMax=MARCAS.length-1;LEG.total=Math.max(LEG.total,9999);LEG.rec.partidas=Math.max(1,LEG.rec.partidas);guardarLegado()}]]}
function panelPruebas(){const L=accionesPruebas();
 const d=modal(`<span class="tag rd">MODO DE PRUEBAS</span><h3>Atajos para equilibrar</h3><span class="nota">Solo visible con ?pruebas=1. Lo que hagas aquí se guarda como si lo hubieras jugado.</span>
  <div class="col" style="gap:.4cqw;margin-top:.6cqw">${L.map(([n,t,ok],i)=>`<div class="fila" style="justify-content:space-between"><span class="nota">${t}</span><button class="sec" data-a="pr" data-v="${i}" ${ok()?'':'disabled'}>${n}</button></div>`).join('')}</div><button data-a="ok">Cerrar</button>`,
  {pr:(v,b)=>{L[+v][3]();if(P)guardar();sfx('compra');toast('Hecho: '+L[+v][0].toLowerCase()+'.');b.disabled=!L[+v][2]()},
   ok:()=>{cerrarModales();if(escena==='mapa')irMapa();else if(escena==='titulo'&&!C)irTitulo()}});alEsc=()=>ACC.ok()}
if(MODO_PRUEBAS)addEventListener('load',()=>{const b=document.createElement('button');b.id='btnPruebas';b.textContent='P';b.title='Modo de pruebas';
 b.style.cssText='position:fixed;left:6px;bottom:6px;z-index:999;width:28px;height:28px;padding:0;font-size:13px;opacity:.55;background:#3a0d12;color:#ffb0b0;border:1px solid #ff4d6d;box-shadow:none';
 b.addEventListener('click',e=>{e.stopPropagation();if(!UI.querySelector('.capa'))panelPruebas()});document.body.appendChild(b)});
