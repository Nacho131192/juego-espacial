/* La Sombra del Leviatán: las pantallas del reto del día (js/reto-dia.js): la portada con la tabla, y el final con las cuentas.
   La portada tiene tres diseños en prueba (RETO_V: a portada de cómic · b cartel de «Se busca» · c tablero) */
let RETO_V='a',retoVer='hoy';
const milR=n=>Math.round(n).toLocaleString('es-ES').replace('-','−'),nomJefeR=Q=>{const s=CAMP_DATOS[Q.campana].sectores[0];return s.combJefe(1,s).titulo};
/* «contra la capitana Ámbar» */
const conArt=t=>t.replace(/^(La|El) /,x=>x.toLowerCase());
/* un dibujo sin el aire de alrededor, para que todos los jefes salgan igual de grandes */
function recortaR(c){const r=c._r||1,w=c.width*r,h=c.height*r,d=c.getContext('2d').getImageData(0,0,w,h).data;let a=w,b=h,e=0,f=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>40){if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y}
 const[o,g]=cv2(Math.ceil((e-a+1)/r)+2,Math.ceil((f-b+1)/r)+2);g.imageSmoothingEnabled=false;g.drawImage(c,1-a/r,1-b/r);return o}
const faltaR=()=>{const s=RETO.queda(),h=s/3600|0,m=s%3600/60|0;return h?`${h} h ${m} min`:`${Math.max(1,m)} min`};
/* la partida a medias, si todavía cuenta (la de ayer, hasta las seis) */
function retoAMedias(){const q=RETO.aMedias();if(!q)return null;const h=RETO.hoy(),d=q.dia.d;if(d===h||d===RETO.diaAntes(h)&&86400-RETO.queda()<6*3600)return q;try{localStorage.removeItem(K_DIA)}catch(e){}return null}
/* lo que pone en el menú del título */
function retoLema(){const d=RETO.hoy(),A=RETO.jugado(d),Q=RETO.retoDe(d);return retoAMedias()?'A medias':A.p!=null?milR(A.p)+' puntos'+(A.n?' · puesto '+A.n:''):`N.º ${Q.n} · ${CAPITANES[Q.cap].n}`}

/* ---------- la tabla ---------- */
let retoDatos={};
function htmlTablaR(d){const D=retoDatos[d],yo=SES&&SES.usuario;if(!D)return'<p class="rt-vacia">Cargando la tabla…</p>';if(D.error)return`<p class="rt-vacia">No hay conexión con la tabla.</p><button class="btnf" data-a="reintenta">Volver a probar</button>`;
 if(!D.tabla.length)return`<p class="rt-vacia">${d===RETO.hoy()?'Nadie ha terminado el de hoy todavía.<br>El primer puesto está libre.':'Ese día no terminó nadie.'}</p>`;
 const fila=f=>`<li class="${f.u===yo?'yo':''}${f.n<4?' podio':''}"><b class="rt-n">${f.n}</b><span class="rt-u">${f.u}</span><span class="rt-j">${f.j?'jefe vencido':'cayó antes'}</span><span class="rt-s">${RETO.reloj(f.s)}</span><b class="rt-p">${milR(f.p)}</b></li>`;
 const dentro=D.tabla.some(f=>f.u===yo),mia=!dentro&&D.yo&&D.yo.acabado?`<li class="rt-salto"></li>${fila({n:D.yo.n,u:yo,p:D.yo.p,s:D.yo.s,j:D.yo.j})}`:'';
 return`<ol class="rt-lista" tabindex="0">${D.tabla.map(fila).join('')}${mia}</ol>`}
const cabTablaR=()=>{const h=RETO.hoy(),d=retoVer==='hoy'?h:RETO.diaAntes(h),D=retoDatos[d],n=D&&D.total;return`<div class="rt-cab"><button class="rt-dia${retoVer==='hoy'?' on':''}" data-a="dia" data-v="hoy">Hoy</button>${RETO.numero(h)>1?`<button class="rt-dia${retoVer==='ayer'?' on':''}" data-a="dia" data-v="ayer">Ayer</button>`:''}<span class="lbl">${n?n+(n===1?' ha terminado':' han terminado'):''}</span></div>`};
const bloqueTablaR=()=>{const h=RETO.hoy(),d=retoVer==='hoy'?h:RETO.diaAntes(h);return`<div class="rt" id="rt">${cabTablaR()}${htmlTablaR(d)}</div>`};
async function traeTablaR(){const h=RETO.hoy(),d=retoVer==='hoy'?h:RETO.diaAntes(h);try{const r=await RETO.tabla(d);retoDatos[d]=r;if(r.hoy!==h){irReto();return}}catch(e){retoDatos[d]={error:1}}pintaTablaR()}
function pintaTablaR(){const q=document.getElementById('rt');if(!q)return;const t=q.querySelector('.rt-lista'),y=t?t.scrollTop:0;q.outerHTML=bloqueTablaR();const n=document.querySelector('#rt .rt-lista'),yo=n&&n.querySelector('.yo');if(n)n.scrollTop=y||(yo&&yo.offsetTop-n.offsetTop>n.clientHeight-30?yo.offsetTop-n.offsetTop-n.clientHeight/2:0)}

/* ---------- la portada ---------- */
function irReto(){CAMP_FIJA=null;RETO.sale();escena='titulo';C=null;const d=RETO.hoy(),Q=RETO.retoDe(d),A=RETO.jugado(d),M=retoAMedias(),cap=CAPITANES[Q.cap],nave=SHIPS.find(s=>s.id===Q.nave),sec=CAMP_DATOS[Q.campana].sectores[0],jefe=nomJefeR(Q),hecho=A.p!=null,gastado=A.ini||A.visto;
 CAMP_FIJA=Q.campana;
 const fCap=im(copiaT(filoT(retratoCap(Q.cap,180),'#ffffff',5))),fNave=im(copiaT(filoT(imgNave(nave.id,null,96,144),'#ffffff',4))),fJefe=im(copiaT(filoT(recortaR(spr[sec.jefe][0]),RETO_V==='b'?'#050409':'#ffffff',sec.jefe==='faro'||spr[sec.jefe][0].height>90?3:2)));
 const cond=Q.cond?RETOS[Q.cond]:null;
 /* qué se puede hacer: seguir, jugar el intento o practicar */
 const [acc,txt]=M?['seguir',M.dia.d===d?'Seguir el reto':'Seguir el de ayer']:!gastado?['jugar','Jugar mi intento']:['practicar','Practicar'];
 const nota=M?(M.dia.puntua?'Tienes el intento a medias.':'Tienes una práctica a medias.'):hecho&&A.env===1?`Tu intento: <b>${milR(A.p)} puntos</b>${A.n?`, ${A.n}.º de ${A.t}`:''}.`
  :hecho&&A.env===0?`Tu intento: <b>${milR(A.p)} puntos</b>. Se enviará a la tabla en cuanto haya conexión.`
  :hecho&&A.env?`Tu intento: <b>${milR(A.p)} puntos</b>. No ha entrado en la tabla: ${A.env==='tarde'?'llegó después de las seis de la mañana':'el servidor no dio por buenas las cuentas'}.`
  :A.otro?'Gastaste el intento de hoy en otro aparato. Aquí puedes practicar.':A.visto?`Has jugado el de hoy sin cuenta${A.mejor?`: <b>${milR(A.mejor)} puntos</b>`:''}. Mañana puedes entrar en la tabla.`:SES?`Un intento y a la tabla, como <b>${SES.usuario}</b>. Después puedes practicar.`:'Un intento y a la tabla. Para salir en ella hace falta una cuenta.';
 const dato=(l,v,x='')=>`<div class="rd-dato"><span class="lbl">${l}</span><b>${v}</b>${x?`<span class="tenue">${x}</span>`:''}</div>`;
 const datos=dato('Nave',nave.n,nave.rasgo?nave.rasgo.v:'')+dato('Ruta',sec.n,'Un solo sector, con '+conArt(jefe)+' al final.')+dato('Condición',cond?cond.n:'Ninguna',cond?cond.d:'');
 const pie=`<div class="rd-pie"><button class="tecla" data-a="volver">Volver<span class="k2">Esc</span></button><p class="rd-nota">${nota}</p>${hecho?'<button class="tecla" data-a="copia">Copiar resultado</button>':''}<button class="tecla on" data-a="${acc}">${txt}<span class="k2">Intro</span></button></div>`;
 const queda=`<span class="rd-queda">Cambia en <b id="rdq">${faltaR()}</b></span>`;
 const V={
 /* a: la portada del cómic de hoy, con su número, su precio y su título */
 a:()=>`<div class="rd-port"><div class="rd-dibujo"><div class="rd-trama"></div><div class="rd-jefe">${fJefe}</div><div class="rd-cap">${fCap}</div><div class="rd-nave">${fNave}</div></div>
   <div class="rd-cabecera"><span>Reto del día</span><i>Número ${Q.n}<small>${RETO.fecha(d)}</small></i></div><div class="rd-precio"><span>Precio</span><b>Un intento</b></div>
   <h2 class="jt"><small>${cap.n}</small>contra ${conArt(jefe)}</h2></div>
  <div class="rd-lado"><div class="rd-tit"><h3>La tabla</h3>${queda}</div>${bloqueTablaR()}<div class="rd-datos">${datos}</div></div>`,
 /* b: el jefe, en busca y captura; la tabla son los cazadores */
 b:()=>`<div class="rd-cartel"><span class="rd-num">Reto del día n.º ${Q.n} · ${RETO.fecha(d)}</span><h2>Se busca</h2><div class="rd-foto">${fJefe}</div><h3>${jefe}</h3><p>La última vez se dejó ver en ${conArt(sec.n)}. Cobra quien lo haga mejor, y solo hay un intento.</p><div class="rd-recomp"><span>Mejor marca de hoy</span><b>${(q=>q&&q.tabla&&q.tabla[0]?milR(q.tabla[0].p):'—')(retoDatos[d])}</b></div></div>
  <div class="rd-lado"><div class="rd-quien"><div class="rd-mini">${fCap}</div><div><span class="lbl">Lo persigue</span><b>${cap.n}</b><span class="tenue">En la ${nave.n}${cond?`. ${cond.n}: ${cond.d.charAt(0).toLowerCase()+cond.d.slice(1)}`:'.'}</span></div></div><div class="rd-tit"><h3>Cazadores</h3>${queda}</div>${bloqueTablaR()}</div>`,
 /* c: el tablero: las cuatro cartas del día arriba y la tabla debajo, a todo lo ancho */
 c:()=>`<div class="rd-tit"><h2>Reto del día <em>${Q.n}</em></h2>${queda}</div>
  <div class="rd-cartas"><div class="rd-carta">${fCap}<span><i>Capitán</i><b>${cap.n}</b></span></div><div class="rd-carta nv">${fNave}<span><i>Nave</i><b>${nave.n}</b></span></div><div class="rd-carta jf">${fJefe}<span><i>${sec.n}</i><b>${jefe}</b></span></div><div class="rd-carta cd"><p>${cond?cond.d:'Sin condiciones: hoy se juega limpio.'}</p><span><i>Condición</i><b>${cond?cond.n:'Ninguna'}</b></span></div></div>${bloqueTablaR()}`};
 render(`<div class="reto k rd-${RETO_V}">${V[RETO_V]()}${pie}</div>`,{volver:irTitulo,dia:v=>{retoVer=v;pintaTablaR();traeTablaR()},reintenta:()=>{delete retoDatos[d];pintaTablaR();traeTablaR()},copia:()=>copiaReto(d),
  seguir:()=>RETO.sigue(),practicar:()=>RETO.zarpa(d,0),jugar:(v,b)=>juegaReto(d,b)},irTitulo);
 const on=UI.querySelector('.tecla.on');on&&on.focus({preventScroll:true});clearInterval(irReto.t);irReto.t=setInterval(()=>{const q=document.getElementById('rdq');if(!q){clearInterval(irReto.t);return}if(RETO.hoy()!==d){irReto();return}q.textContent=faltaR()},20000);
 traeTablaR();RETO.pendientes()}
/* gastar el intento: con cuenta y conexión, a la tabla; si no, se avisa antes */
function sinTablaR(d,tit,txt,conCuenta){modal(`<h3>${tit}</h3><p class="dim">${txt}</p><div class="fila">${conCuenta?'<button data-a="cta">Entrar o registrarme</button>':'<button data-a="otra">Volver a probar</button>'}<button class="sec" data-a="solo">Jugar sin tabla</button><button class="sec" data-a="no">Cancelar</button></div>`,
 {cta:()=>{RETO.alEntrar=1;irCuenta()},otra:()=>{cerrarModales();juegaReto(d)},solo:()=>{cerrarModales();RETO.visto(d);RETO.zarpa(d,0)},no:cerrarModales})}
async function juegaReto(d,b){if(!SES){sinTablaR(d,'¿Quieres salir en la tabla?','Hace falta una cuenta: usuario y contraseña, sin correo. Los demás verán tu nombre de usuario. Si juegas sin cuenta, el reto de hoy ya no podrá contar para la tabla.',1);return}
 if(b){b.disabled=true;b.textContent='Conectando…'}
 try{const r=await RETO.pideIntento(d);if(r.ok){RETO.zarpa(d,1);return}toast('Ya gastaste el intento de hoy en otro aparato. Puedes practicar.');irReto()}
 catch(e){if(e.message==='sesion'){cerrarSesionLocal(TXT_ERR.sesion);irReto();return}if(e.message==='otro_dia'){retoDatos={};RETO.olvida();irReto();return}irReto();sinTablaR(d,'No hay conexión con la tabla','Sin conexión no se puede apuntar tu intento. Puedes esperar o jugarlo sin que cuente para la tabla de hoy.')}}
/* el resultado, para pegarlo donde quieras */
function copiaReto(d){const A=RETO.jugado(d),Q=RETO.retoDe(d),q=A.q||{},url=/^http/.test(location.protocol)?location.origin+location.pathname:'';const t=`La Sombra del Leviatán · Reto del día n.º ${Q.n}\n${CAPITANES[Q.cap].n} contra ${nomJefeR(Q)}\n${milR(A.p??A.mejor)} puntos${A.n?`, ${A.n}.º de ${A.t}`:''}${q.s?` · ${q.j?'jefe vencido':'caí antes del jefe'} · ${RETO.reloj(q.s)}`:''}${url?'\n'+url:''}`;
 const ok=()=>toast('Resultado copiado: pégalo donde quieras.'),mal=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let v=0;try{v=document.execCommand('copy')}catch(e){}a.remove();v?ok():toast('Este navegador no deja copiar.')};
 try{navigator.clipboard.writeText(t).then(ok,mal)}catch(e){mal()}return t}

/* ---------- el final ---------- */
RETO.pantallaFinal=f=>{const{Q,q,p,victoria}=f;escena='titulo';CAMP_FIJA=Q.campana;RETO.fin=f;
 render(`<div class="capa fin k reto-fin ${victoria?'victoria':'derrota'}"><div class="res-cab"><span class="lbl">Reto del día n.º ${Q.n} · ${f.puntua?'tu intento':'práctica'}</span><h1 class="jt">${victoria?'¡Reto<br>superado!':'Hasta aquí<br>has llegado'}</h1><div class="res-fig">${im(copiaT(filoT(big(f.ret,200),'#ffffff',5)))}</div></div>
  <div class="rf-cuerpo"><div class="rf-cuentas">${RETO.PUNTOS.filter(l=>l[1](q)||/Comb.*ganados|Jefe/.test(l[0])).map((l,i)=>`<div style="--i:${i}"><span>${l[0]}</span><i>${l[2](q)}</i><b>${milR(l[1](q))}</b></div>`).join('')}</div>
   <div class="rf-total"><span class="lbl">Puntos</span><b class="cuenta" data-n="${p}" data-i="2">0</b><p id="rfp"></p>${f.ren?`<span class="nota au">+${f.ren} de renombre</span>`:''}</div></div>
  <div class="fila fin-pie"><button class="tecla" data-a="tit">Volver al título</button><button class="tecla" data-a="copia">Copiar resultado</button><button class="tecla on continuar" data-a="tabla">Ver la tabla</button></div></div>`,{tit:irTitulo,copia:()=>copiaReto(f.d),tabla:irReto},irReto);puestoR();animarCuentas()};
function puestoR(){const e=document.getElementById('rfp'),f=RETO.fin;if(!e||!f)return;const A=RETO.jugado(f.d);
 e.innerHTML=!f.puntua?(SES||!A.visto?`Práctica: no cuenta para la tabla.${A.p!=null?` Tu intento fue de ${milR(A.p)}.`:''}`:'Sin cuenta no entra en la tabla. Mañana hay otro.'):A.env===1?`Puesto <b>${A.n}</b> de ${A.t}`:A.env===0?(navigator.onLine===false?'Sin conexión: se enviará cuando vuelva.':'Enviando a la tabla…'):'No ha entrado en la tabla.'}
RETO.alCambiar=()=>{retoDatos={};puestoR();if(document.querySelector('.reto .rd-pie'))irReto()};
