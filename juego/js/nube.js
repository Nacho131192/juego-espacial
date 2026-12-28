/* La Sombra del Leviatán: guardado en la nube (Supabase) con usuario y contraseña.
   El juego sigue guardando en el navegador; si hay sesión, además sube una copia
   y al arrancar se queda con la más reciente (la de la nube o la local).
   La clave pública de Supabase puede ir en el código: solo permite llamar a las
   funciones cv_* y cada una comprueba el token de sesión del jugador. */
const NUBE={url:'https://lucacqqxvkioobypyjge.supabase.co',clave:'sb_publishable_04HC_5dzlGgmyEqDYSFgvA_rwRa6pZe'};
const K_SES='cv_sesion_v1',K_MARCA='cv_marca_v1';
let SES=/* en un portal no hay cuentas propias ni se llama a ningún servidor */PORTAL?null:leer(K_SES,null),NUBE_EST=SES?'pendiente':'',NUBE_HORA=null,_subirT=null,_subiendo=null;

async function rpc(fn,args,keepalive){if(PORTAL)throw new Error('red');
 let r;try{r=await fetch(NUBE.url+'/rest/v1/rpc/'+fn,{method:'POST',keepalive:!!keepalive,headers:{apikey:NUBE.clave,'Content-Type':'application/json'},body:JSON.stringify(args)})}
 catch(e){throw new Error('red')}
 const t=await r.text();let d=null;try{d=t?JSON.parse(t):null}catch(e){}
 if(!r.ok)throw new Error((d&&d.message)||'http'+r.status);
 if(d&&d.error)throw new Error(d.error);
 return d}
const TXT_ERR={usuario_invalido:'El usuario debe tener de 3 a 20 caracteres: letras sin tilde, números o «_».',clave_invalida:'La contraseña debe tener entre 6 y 72 caracteres.',
 usuario_ocupado:'Ese usuario ya existe. Elige otro o entra con él.',credenciales:'Usuario o contraseña incorrectos.',bloqueado:'Demasiados intentos fallidos. Espera 15 minutos.',
 sesion:'La sesión ha caducado. Vuelve a entrar.',red:'No hay conexión con el servidor. Se sigue guardando en este dispositivo.',demasiado_grande:'La partida es demasiado grande para la nube.'};
const textoError=e=>TXT_ERR[e.message]||('Error del servidor ('+e.message+').');

const marcaLocal=()=>+(localStorage.getItem(K_MARCA)||0);
const ponMarca=m=>{try{localStorage.setItem(K_MARCA,String(m))}catch(e){}};
const hayProgresoLocal=()=>hayPartida()||LEG.total>0||LEG.rec.partidas>0;
function estadoNube(e){NUBE_EST=e;if(e==='ok')NUBE_HORA=new Date();const el=document.getElementById('nubeEst');if(el)el.innerHTML=textoNube()}
function textoNube(){if(!SES)return'Sin sesión: se guarda solo en este dispositivo.';
 return'Nube ('+SES.usuario+'): '+({pendiente:'conectando…',subiendo:'guardando…',ok:'guardado'+(NUBE_HORA?' a las '+NUBE_HORA.toLocaleTimeString(LOCAL,{hour:'2-digit',minute:'2-digit'}):''),error:'sin conexión, se guarda en local'}[NUBE_EST]||'')}

/* llamada desde estado.js en cada guardado local */
function nubeCambio(){ponMarca(Date.now());if(!SES)return;clearTimeout(_subirT);_subirT=setTimeout(()=>nubeSubir(),1200)}
async function nubeSubir(keepalive){if(!SES)return false;clearTimeout(_subirT);_subirT=null;estadoNube('subiendo');
 try{await rpc('cv_guardar',{p_token:SES.token,p_partida:leer(K_PARTIDA,null),p_legado:legadoReal(),p_opciones:OPC,p_marca:marcaLocal()},keepalive);estadoNube('ok');return true}
 catch(e){if(e.message==='sesion')cerrarSesionLocal(TXT_ERR.sesion);else estadoNube('error');return false}}
/* si se cierra la pestaña con un guardado pendiente, se manda ya */
document.addEventListener('visibilitychange',()=>{if(document.hidden&&_subirT)nubeSubir(true)});

function aplicarNube(d){LEG_REAL=null;
 if(d.partida)escribir(K_PARTIDA,d.partida);else borrarPartidaSinAviso();
 LEG=migraLegado(Object.assign(LEG_NUEVO(),d.legado||{}));escribir(K_LEGADO,LEG);
 if(d.opciones){OPC=Object.assign(OPC,d.opciones);escribir(K_OPC,OPC)}
 ponMarca(d.marca||Date.now());P=null}
function borrarPartidaSinAviso(){try{localStorage.removeItem(K_PARTIDA)}catch(e){}}
function cerrarSesionLocal(msg){SES=null;try{localStorage.removeItem(K_SES)}catch(e){}estadoNube('');if(msg&&typeof toast==='function')toast(msg)}

/* al arrancar: se queda con la copia más reciente. Devuelve true si cargó la de la nube */
async function nubeAlArrancar(){if(!SES)return false;estadoNube('pendiente');
 try{const d=await rpc('cv_cargar',{p_token:SES.token});
  if(d.marca>marcaLocal()){aplicarNube(d);estadoNube('ok');return true}
  if(marcaLocal()>d.marca)await nubeSubir();else estadoNube('ok');return false}
 catch(e){if(e.message==='sesion')cerrarSesionLocal(TXT_ERR.sesion);else estadoNube('error');return false}}

/* entrar o crear cuenta. Devuelve {conflicto, nube} cuando hay progreso distinto en los dos sitios */
async function nubeEntrar(usuario,clave,crear){
 const r=await rpc(crear?'cv_registrar':'cv_entrar',{p_usuario:usuario,p_clave:clave});
 SES={usuario:r.usuario,token:r.token};escribir(K_SES,SES);estadoNube('pendiente');
 if(crear){if(!marcaLocal())ponMarca(Date.now());await nubeSubir();return{}}
 const d=await rpc('cv_cargar',{p_token:SES.token});
 const nubeVacia=!d.marca;
 if(nubeVacia){if(!marcaLocal())ponMarca(Date.now());await nubeSubir();return{}}
 if(!hayProgresoLocal()||d.marca===marcaLocal()){aplicarNube(d);estadoNube('ok');return{cargada:true}}
 estadoNube('ok');return{conflicto:true,nube:d}}
async function nubeSalir(){if(_subirT)await nubeSubir();const t=SES&&SES.token;cerrarSesionLocal();if(t)rpc('cv_salir',{p_token:t}).catch(()=>{})}
