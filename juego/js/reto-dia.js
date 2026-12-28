/* La Sombra del Leviatán: el reto del día.
   Cada día, a medianoche (hora de la península), un viaje nuevo de un solo sector con su jefe: el mismo capitán, la misma nave, la misma carta,
   las mismas tiendas y la misma suerte para todo el mundo. El primer intento puntúa y entra en la tabla común; los demás son de práctica.

   Tres cosas lo hacen igual para todos:
   - El azar. conSemilla(clave, f) cambia Math.random por un generador que solo depende del día y de la clave mientras dura f. Se envuelven los
     sorteos (carta, tiendas, sucesos, cartas de nivel, terreno, objetivos…) uno a uno, con la clave de dónde y cuándo pasan: así no importa en qué
     orden juegue cada uno. Dentro del combate, lo que depende de los reflejos (por dónde entra cada enemigo) sigue siendo azar de verdad.
   - El legado. Mientras dura el reto, LEG es uno neutro: sin ventajas, sin maestría y con todas las armas en las tiendas. El del jugador espera en
     LEG_REAL (estado.js) y vuelve al salir.
   - La partida va en su propio hueco (K_DIA): no pisa la que tengas a medias.

   El servidor está en supabase/reto.sql: una cuenta, un intento al día, y los puntos se calculan allí con la misma cuenta que puntosReto(). */
const RETO=(()=>{
/* ---------- el día ---------- */
const DIA1='2026-12-26',MADRID=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const partes=t=>{const o={};for(const p of MADRID.formatToParts(t))o[p.type]=p.value;return o};
let diaSrv=null;/* si el reloj del aparato va mal, manda el del servidor */
const hoy=()=>{if(diaSrv&&Date.now()<diaSrv.hasta)return diaSrv.d;const o=partes(Date.now());return`${o.year}-${o.month}-${o.day}`};
const queda=()=>{if(diaSrv&&Date.now()<diaSrv.hasta)return(diaSrv.hasta-Date.now())/1000;const o=partes(Date.now());return 86400-(+o.hour*3600+ +o.minute*60+ +o.second)};
const numero=d=>Math.round((Date.parse(d)-Date.parse(DIA1))/864e5)+1;
const diaAntes=d=>new Date(Date.parse(d)-864e5).toISOString().slice(0,10);
const fecha=d=>new Date(d+'T12:00:00Z').toLocaleDateString(LOCAL,{day:'numeric',month:'long',timeZone:'UTC'});

/* ---------- el azar con semilla ---------- */
const AZAR=Math.random;
const mezcla=s=>{let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return(h^h>>>16)>>>0};
const azarDe=s=>{let a=mezcla(s);return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const conSemilla=(k,f)=>{const r=Math.random;Math.random=azarDe(k);try{return f()}finally{Math.random=r}};
/* dentro del reto, con la clave del día; fuera, sin tocar nada */
const suerte=(k,f)=>P&&P.dia?conSemilla(P.dia.d+'|'+k,f):f();
/* dónde estás: el destino y cuántos combates llevas */
const aqui=()=>P.nodo+'|'+P.stats.combates;

/* ---------- qué toca cada día ---------- */
/* solo sectores 1: con el equipo de salida se pueden ganar todos. El Arca no entra (es el final de la historia), ni el Remiendo (sus cifras son al azar) */
const RUTAS=['ojorojo','leviatan','enjambre','velo'],NAVES=SHIPS.map(s=>s.id).filter(id=>id!=='remiendo');
/* recorre la lista entera, barajada, antes de repetir */
const turno=(L,n,k)=>{const v=Math.floor(n/L.length),r=azarDe('turno|'+k+'|'+v),a=[...L];for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a[(n%L.length+L.length)%L.length]};
function retoDe(d){const n=numero(d)-1,g=azarDe('condicion|'+d),R=Object.keys(RETOS);return{d,n:n+1,cap:turno(Object.keys(CAPITANES),n,'cap'),nave:turno(NAVES,n,'nave'),campana:turno(RUTAS,n,'ruta'),cond:g()<.4?R[g()*R.length|0]:null}}

/* ---------- los puntos (la misma cuenta que cv.puntos_reto en supabase/reto.sql) ---------- */
const PUNTOS=[
 ['Combates ganados',q=>q.c*100,q=>q.c],
 ['Enemigos',q=>q.k*2,q=>q.k],/* contados en terminar(), con tope */
 ['Objetivos cumplidos',q=>q.o*100,q=>q.o],
 ['Lugarteniente',q=>q.l*300,q=>q.l?'vencido':''],
 ['Jefe',q=>q.j*1000,q=>q.j?'vencido':''],
 ['Casco y vida al ganar',q=>q.j*(q.casco*2+q.vida*2),q=>q.casco+' % y '+q.vida+' %'],
 ['Rapidez',q=>q.j*Math.max(0,900-q.s),q=>reloj(q.s)],
 /* la primera vez puede ser un descuido; a partir de ahí, cada vez cuesta más */['Combates repetidos',q=>-q.r*q.r*150,q=>q.r]];
const puntosReto=q=>Math.max(0,PUNTOS.reduce((a,p)=>a+p[1](q),0));
const reloj=s=>(s/60|0)+':'+String(Math.round(s)%60).padStart(2,'0');
/* lo que ha pasado en la partida, tal como se manda */
const cuentas=()=>{const D=P.dia,pc=(a,b)=>Math.max(0,Math.min(100,Math.round(a/b*100)));return{c:P.stats.combates,k:D.k,o:D.o,l:D.l,j:D.j,casco:pc(P.nave.casco,cascoMax(P)),vida:pc(P.cap.vida,statsCap(P).vidaMax),s:Math.round(D.s),r:D.r}};

/* ---------- lo jugado en este aparato ---------- */
/* {día: {ini: 1 si es un intento con cuenta, u: de quién, q: cuentas, p: puntos, env: 1 en la tabla · 0 pendiente · texto si se rechazó, n, t: puesto y total, prac, mejor}} */
const K_RETOS='cv_retos_v1';let R=leer(K_RETOS,{});
const apunta=(d,o)=>{R[d]={...(R[d]||{}),...o};for(const k of Object.keys(R).sort().slice(0,-30))delete R[k];escribir(K_RETOS,R);return R[d]};
const jugado=d=>R[d]||{};
const aMedias=()=>{const q=migraPartida(leer(K_DIA,null));return q&&q.dia&&!q.fin?q:null};

/* ---------- entrar y salir: el legado neutro ---------- */
/* lo que se aprende jugando (consejos vistos, fichas, bitácora) y el aspecto sí son los del jugador */
const PROPIO=['consejos','gritos','fichas','prologo','huida','dedo','toque','repite','saltaGuia','bit','cosm','pintura','uniforme','sombrero','sombreros'];
function entra(){if(LEG_REAL)return;const A=LEG,N=Object.assign(LEG_NUEVO(),{total:1e6,caps:Object.keys(CAPITANES),naves:SHIPS.map(s=>s.id),lev:9,rango:99,rec:{partidas:9,victorias:9,sector:1,combates:0},logros:Object.keys(LOGROS)});for(const k of PROPIO)if(A[k]!==undefined)N[k]=A[k];LEG_REAL=A;LEG=N}
function sale(){if(!LEG_REAL)return;const A=LEG_REAL;for(const k of PROPIO)if(LEG[k]!==undefined)A[k]=LEG[k];LEG_REAL=null;LEG=A;if(P&&P.dia)P=null;guardarLegado()}

/* ---------- jugar ---------- */
/* puntua: 1 el intento de la tabla · 0 práctica o sin cuenta */
function zarpa(d,puntua){const Q=retoDe(d);entra();CAMP_FIJA=null;
 conSemilla(d+'|partida',()=>{nuevaPartida(Q.cap,Q.nave,{campana:Q.campana,dif:'capitan',reto:Q.cond,dia:{d,n:Q.n,puntua,s:0,k:0,o:0,l:0,j:0,r:0,en:0,ac:{},m:0}});
  /* en un viaje tan corto, una carta de salida: la misma mano para todos */P.cap.nivel=2;P.subidaIni=1});
 if(!puntua)apunta(d,{prac:(jugado(d).prac||0)+1});guardar();prepararPartida();nota('Reto del día n.º '+Q.n+': '+secDe(1).n+'.');if(Q.cond)nota('Condición: '+RETOS[Q.cond].n.toLowerCase()+'.');sfx('salto');irMapa()}
function sigue(){const q=aMedias();if(!q)return false;entra();P=q;CAMP_FIJA=null;prepararPartida();
 /* quien ya había caído no se levanta por cerrar la página */if(P.dia.caido){acaba(false);return true}
 /* cerrar la página en mitad de un combate no lo borra: se repite, pero cuesta */
 if(P.dia.en){P.dia.en=0;P.dia.r++;guardar();const n=(P.dia.r*2-1)*150;setTimeout(()=>toast('Dejaste un combate a medias: repetirlo resta '+n+' puntos.'),500)}
 continuarPartida();return true}

/* ---------- el final ---------- */
function acaba(victoria){const D=P.dia,q=cuentas(),p=puntosReto(q),d=D.d,Q=retoDe(d),A=jugado(d),ret=RETR.cap();escena='titulo';
 const ren=LEG_REAL&&LEG_REAL.dia!==d?q.c*2+(q.l+q.j)*15:0;P.fin=1;try{localStorage.removeItem(K_DIA)}catch(e){}const camp=P.campana;P=null;sale();CAMP_FIJA=camp;
 /* renombre, una vez al día: lo mismo que daría una partida normal */
 if(ren){LEG.dia=d;LEG.renombre+=ren;LEG.total+=ren}LEG.rec.retos=(LEG.rec.retos||0)+1;if(q.j)LEG.rec.retosJ=(LEG.rec.retosJ||0)+1;LEG.rec.retoMax=Math.max(LEG.rec.retoMax||0,p);guardarLegado();
 if(D.puntua)apunta(d,{q,p,env:0});else apunta(d,{mejor:Math.max(A.mejor||0,p)});
 const f={d,Q,q,p,victoria,ren,ret,puntua:D.puntua};if(D.puntua)manda(d);RETO.pantallaFinal(f)}
/* manda un intento terminado. Si no hay conexión, se queda pendiente y se vuelve a probar al abrir el juego o el reto */
const probado={};
async function manda(d){const A=jugado(d);if(!A.ini||!A.q||A.env!==0||!SES||SES.usuario!==A.u||Date.now()-(probado[d]||0)<8000)return;probado[d]=Date.now();
 try{const r=await rpc('cv_reto_acabar',{p_token:SES.token,p_dia:d,p_datos:A.q});apunta(d,{env:1,p:r.puntos,n:r.puesto,t:r.total});TABLAS={}}
 catch(e){if(e.message==='sesion')cerrarSesionLocal(TXT_ERR.sesion);else if(['datos','tarde','sin_empezar'].includes(e.message))apunta(d,{env:e.message});else return}
 RETO.alCambiar()}
const pendientes=()=>{for(const d of Object.keys(R))manda(d)};

/* ---------- la tabla ---------- */
let TABLAS={};
async function tabla(d){const v=TABLAS[d];if(v&&Date.now()-v.a<20000)return v.r;const r=await rpc('cv_reto_tabla',{p_dia:d,p_token:SES?SES.token:null});diaSrv={d:r.hoy,hasta:Date.now()+r.queda*1000};TABLAS[d]={a:Date.now(),r};if(r.yo&&r.yo.acabado&&jugado(d).env===1)apunta(d,{n:r.yo.n,t:r.total});
 /* el intento se empezó en otro aparato: aquí solo se puede practicar */if(d===r.hoy&&r.yo&&SES&&!jugado(d).ini)apunta(d,{ini:1,u:SES.usuario,otro:1,...(r.yo.acabado?{p:r.yo.p,env:1,n:r.yo.n,t:r.total}:{})});return r}
/* pide el intento al servidor: {ok} si es tuyo, {ya} si esta cuenta lo gastó */
async function pideIntento(d){const r=await rpc('cv_reto_empezar',{p_token:SES.token,p_dia:d});if(r.nuevo){apunta(d,{ini:1,u:SES.usuario});return{ok:1}}apunta(d,{ini:1,u:SES.usuario,otro:1,...(r.acabado?{p:r.puntos}:{})});return{ya:1,acabado:r.acabado}}

/* ---------- los enganches: solo hacen algo si la partida es la del reto ---------- */
const envuelve=(k,f)=>{const o=window[k];if(typeof o!=='function')throw new Error('reto-dia: falta '+k);window[k]=function(...a){return P&&P.dia?f(o,...a):o(...a)}};
/* el sonido gasta azar según haya audio o no: mientras hay semilla, usa el de verdad */
{const o=sfx;sfx=(...a)=>{const r=Math.random;if(r===AZAR)return o(...a);Math.random=AZAR;try{return o(...a)}finally{Math.random=r}}}
envuelve('saltar',(o,id)=>suerte('salto|'+P.stats.saltos,()=>o(id)));
envuelve('llegarNodo',(o,...a)=>suerte('llegada|'+aqui(),()=>o(...a)));
envuelve('abrirEvento',(o,n,...a)=>suerte('suceso|'+n.id,()=>o(n,...a)));
envuelve('stockEstacion',(o,n)=>suerte('tienda|'+n.id,()=>o(n)));
for(const k of['cartasNivel','cartasNave'])envuelve(k,(o,...a)=>suerte(k+'|'+P.cap.nivel+'|'+(P.nave.nivel||0)+'|'+P.dia.m++,()=>o(...a)));
for(const k of['montaTerreno','eligeObjetivo'])envuelve(k,(o,...a)=>suerte(k+'|'+aqui()+'|'+(C.sala||0),()=>o(...a)));
envuelve('empiezaOla',(o,...a)=>suerte('ola|'+aqui()+'|'+C.ola,()=>o(...a)));
/* los enemigos de cada combate, en el mismo orden para todos */
{const o=tocaEnemigo;tocaEnemigo=en=>{if(!(P&&P.dia))return o(en);const r=Math.random;Math.random=C.azEn||(C.azEn=azarDe(P.dia.d+'|enemigos|'+aqui()));try{return o(en)}finally{Math.random=r}}}
/* y el botín que sueltan, según cuántos llevas */
envuelve('soltar',(o,...a)=>suerte('suelta|'+aqui()+'|'+(C.nSuelta=(C.nSuelta||0)+1),()=>o(...a)));
/* cada botón fuera del combate: la misma decisión, en el mismo sitio y por la misma vez, sale igual */
{const o=accionMenu;accionMenu=(f,b)=>{if(!(P&&P.dia)||C)return o(f,b);const D=P.dia,k=aqui()+'|'+b.dataset.a+'|'+(b.dataset.v??'');const n=D.ac[k]=(D.ac[k]||0)+1;return suerte('accion|'+k+'|'+n,()=>o(f,b))}}
envuelve('iniciarCombate',(o,...a)=>{P.dia.en=1;guardar();return suerte('combate|'+aqui(),()=>o(...a))});
envuelve('terminar',(o,v)=>{if(!C||C.estado==='fin')return o(v);const D=P.dia,q=C,J=q.cfg.jefe&&ENEM[q.cfg.jefe];D.s+=Math.max(0,q.t-(q.tGuia||0));/* lo que se tarda en aprender no cuenta */D.en=0;if(!v){D.caido=1;guardar()}if(v&&!q.cfg.guion){/* sesenta por combate como mucho: que no compense quedarse con un jefe matando a los que trae */D.k+=Math.min(60,q.kills);if(q.mis&&q.mis.est==='hecha')D.o++;if(J){if(J.lug)D.l=1;else D.j=1}}return suerte('botin|'+aqui(),()=>o(v))});
/* al caer: queda apuntado desde el primer instante */
envuelve('empezarMuerte',(o,...a)=>{P.dia.caido=1;guardar();return o(...a)});
envuelve('resultados',(o,...a)=>{P.dia.en=0;return o(...a)});
/* un solo sector: al caer el jefe, se acaba */
envuelve('tras',(o,n,r)=>{if(n.tipo!=='jefe'||secDe(P.sector).jefe2&&!n.jefe2)return o(n,r);n.hecho=1;P.pendiente=null;irFin(true)});
envuelve('irFin',(o,v)=>acaba(v));
/* sin historia, sin trofeos y sin logros: es una competición */
envuelve('charla',(o,id,cb=()=>{})=>{P.flags=P.flags||{};P.flags['vis_'+id]=1;cb()});
envuelve('cinematica',(o,k,cb,sin)=>(sin||cb)());
envuelve('verCapitulo',(o,cb=()=>{})=>cb());
envuelve('ganaTrofeos',()=>0);
for(const k of['comprobarLogros','darLogro','comprobarRango','avanzaLev'])envuelve(k,()=>{});
/* cualquier vuelta al título devuelve el legado del jugador */
{const o=irTitulo;irTitulo=(...a)=>{sale();if(RETO.alEntrar&&SES){RETO.alEntrar=0;cerrarModales();return irReto()}RETO.alEntrar=0;return o(...a)}}

return{hoy,queda,numero,diaAntes,fecha,retoDe,puntosReto,PUNTOS,reloj,zarpa,sigue,aMedias,jugado,tabla,pideIntento,pendientes,manda,conSemilla,azarDe,DIA1,entra,sale,cuentas,pantallaFinal:()=>{},alCambiar:()=>{},olvida(){TABLAS={}},visto:d=>apunta(d,{visto:1}),/* los días con marca propia, del último al primero */mios:()=>Object.keys(R).filter(d=>R[d].mejor!=null||R[d].p!=null).sort().reverse(),alEntrar:0}})();
