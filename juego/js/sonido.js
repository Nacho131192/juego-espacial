/* La Sombra del Leviatán: motor de sonido (WebAudio). Las decisiones y las cifras están explicadas en docs/plan-sonido.md
     efectos.js        los efectos, hechos por capas en el navegador
     efectos-nivel.js  el volumen de cada uno, MEDIDO: lo escribe herramientas/sonido/nivelar.js (no se toca a mano)
     musica.js         los temas, el secuenciador y los remates
   Camino de la señal:
     efecto -> voz (ganancia propia, posición) -> grupo (avisos · acción · interfaz) -> efectos ┐
     música -> bajada automática (musD, musDen) ────────────────────────────────────────────────┼> maestro -> salida
     ambiente -> bajada automática (ambD) ──────────────────────────────────────────────────────┤   (compresor suave,
     voces y cinemáticas ───────────────────────────────────────────────────────────────────────┘    limitador y tope)
   Nada importante se pierde: cada efecto tiene una categoría con prioridad (CAT). Si hay demasiadas voces, calla la menos importante;
   el daño recibido y los avisos de peligro no se callan nunca y además apartan un instante la música y el resto de la pelea. */
let AC=null,BUS=null,RUIDO=null;const ult={};
const MUS={id:null,deseado:null,tema:null,canal:null,sig:0,paso:0};
function audio(){if(!AC){try{/* si se tocó la puerta antes de que cargara el juego, el permiso para sonar lo tiene ese contexto */AC=(window.PUERTA0||{}).ac||new(window.AudioContext||window.webkitAudioContext)();montarBuses(AC);if(MUS.deseado)ponMusica(MUS.deseado,true);if(AMB.deseado)ponAmbiente(AMB.deseado)}catch(e){AC=null}}
 if(AC&&AC.state==='suspended'&&!document.hidden)AC.resume();return AC}
function impulso(a,seg,caida=2.6,oscura=0){const n=a.sampleRate*seg|0,b=a.createBuffer(2,n,a.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let y=0;
  for(let i=0;i<n;i++){const x=Math.random()*2-1,k=oscura?.85-.8*(i/n)*oscura:1;y+=(x-y)*Math.max(.04,k);d[i]=y*Math.pow(1-i/n,caida)}}return b}
/* ondas «analógicas»: armónicos que caen más rápido que en una onda perfecta, menos chillonas */
let ONDAS={};
function crearOndas(a){const mk=fn=>{const N=40,re=new Float32Array(N+1),im=new Float32Array(N+1);for(let k=1;k<=N;k++)im[k]=fn(k);return a.createPeriodicWave(re,im)};
 ONDAS={calida:mk(k=>1/Math.pow(k,1.25)*(k>18?.5:1)),pulso:mk(k=>Math.sin(Math.PI*k*.28)/k/Math.pow(k,.3)),suave:mk(k=>k===1?1:k===2?.35:k===3?.18:1/(k*k*1.5))}}
/* curva de saturación: k, cuánto aprieta; asim, cuánto se descentra (añade armónicos pares) */
function curva(k,asim=0){const c=new Float32Array(1025),z=Math.tanh(k*asim),m=Math.max(Math.abs(Math.tanh(k*(1+asim))-z),Math.abs(Math.tanh(k*(asim-1))-z));for(let i=0;i<1025;i++){const x=i/512-1;c[i]=(Math.tanh(k*(x+asim))-z)/m}return c}
function montarBuses(a){const G=(v=1,...dest)=>{const g=a.createGain();g.gain.value=v;for(const d of dest)g.connect(d);return g},
  F=(tipo,f,q=.7,db=0)=>{const n=a.createBiquadFilter();n.type=tipo;n.frequency.value=f;n.Q.value=q;n.gain.value=db;return n},
  D=(u,r,at,re,kn)=>{const c=a.createDynamicsCompressor();c.threshold.value=u;c.ratio.value=r;c.attack.value=at;c.release.value=re;c.knee.value=kn;return c};
 /* salida: corte de graves inútiles, presencia y armónicos (perfilSalida los ajusta al altavoz), compresor suave, limitador y tope */
 const tope=a.createWaveShaper(),tc=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1,m=Math.abs(x);tc[i]=Math.sign(x)*(m<.8?m:.8+.12*Math.tanh((m-.8)/.12))}tope.curve=tc;tope.connect(a.destination);
 const lim=D(-5,20,.001,.09,0),pega=D(-15,2,.014,.18,10);pega.connect(lim);lim.connect(tope);
 const paso=F('highpass',32),realce=F('peaking',2700,.75,0),comp=G(1.12,paso);paso.connect(realce);realce.connect(pega);
 /* graves que un altavoz pequeño no puede mover: se oyen por sus armónicos (de 180 a 900 Hz) */
 const arG=G(0,pega),arS=a.createWaveShaper(),arB=F('bandpass',430,.55),arE=G(5,arS),arL=F('lowpass',190,.6);arS.curve=curva(1.6,.35);comp.connect(arL);arL.connect(arE);arS.connect(arB);arB.connect(arG);
 /* efectos: tres grupos; el de acción se aparta cuando hay un aviso o recibes un golpe */
 const sfx=G(1,comp),avisos=G(1,sfx),accion=G(1,sfx),ui=G(1,sfx);
 const mus=a.createGain(),musF=F('lowpass',20000,.9),musD=G(1,comp),musDen=G(1,musD);const sat=a.createWaveShaper(),cal=F('lowpass',11000,.5);sat.curve=curva(1.6);sat.oversample='2x';
 mus.connect(sat);sat.connect(cal);cal.connect(musF);musF.connect(musDen);
 crearOndas(a);const rev=a.createConvolver();rev.buffer=impulso(a,2.6,2.6,1);const revG=G(.6,mus);rev.connect(revG);
 /* eco de ida y vuelta: rebota de izquierda a derecha */
 const pan=v=>{if(a.createStereoPanner){const p=a.createStereoPanner();p.pan.value=v;return p}return a.createGain()};
 const eco=a.createDelay(1.5),ecoR=a.createDelay(1.5),fL=F('lowpass',2200),fR=F('lowpass',2200),fb1=G(.42),fb2=G(.42),pL=pan(-.7),pR=pan(.7);eco.delayTime.value=ecoR.delayTime.value=.4;
 eco.connect(fL);fL.connect(pL);pL.connect(mus);pL.connect(rev);fL.connect(fb1);fb1.connect(ecoR);ecoR.connect(fR);fR.connect(pR);pR.connect(mus);pR.connect(rev);fR.connect(fb2);fb2.connect(eco);
 /* sala corta: seca, de viñeta */
 const sala=a.createConvolver();sala.buffer=impulso(a,.55,3.2);const salaG=G(.5,sfx);sala.connect(salaG);
 /* la del ambiente, aparte: más larga y con el volumen del ambiente */
 const salaAmb=a.createConvolver();salaAmb.buffer=impulso(a,1.6,2.6,.7);
 RUIDO=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const d=RUIDO.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 BUS={salaAmb,comp,sfx,avisos,accion,ui,mus,musF,musD,musDen,rev,eco,ecoR,sala,pan,paso,realce,arG};volumenes();perfilSalida()}
const volMus=()=>OPC.musica??.5;
function volumenes(){if(!BUS)return;const t=AC.currentTime;BUS.sfx.gain.setTargetAtTime(OPC.sonido*1.5,t,.03);BUS.mus.gain.setTargetAtTime(volMus()*.52,t,.08)}
/* ¿altavoz pequeño? En «Automática», los móviles y tabletas; quien use auriculares lo cambia en Opciones */
const altavozMini=()=>OPC.salida==='altavoz'||(OPC.salida!=='equipo'&&!!TACTIL);
function perfilSalida(){if(!BUS)return;const m=altavozMini(),t=AC.currentTime;BUS.mini=m;BUS.paso.frequency.setTargetAtTime(m?105:32,t,.05);BUS.realce.gain.setTargetAtTime(m?2.5:0,t,.05);BUS.arG.gain.setTargetAtTime(m?.55:0,t,.05)}

/* ---------- bajada automática ----------
   agacha(nodo, dB, cuánto se mantiene): baja en unos 12 ms y vuelve sin que se note. Una bajada floja no interrumpe a una fuerte en curso */
function agacha(n,db,mant=.15,vuelve=.14){const t=AC.currentTime,v=Math.pow(10,-db/20),q=n._b;if(q&&t<q.hasta&&q.v<v)return;n._b={v,hasta:t+mant};n.gain.cancelScheduledValues(t);n.gain.setTargetAtTime(v,t,.012);n.gain.setTargetAtTime(1,t+mant,vuelve)}
/* una voz grabada aparta la música, la pelea y el ambiente mientras habla */
function hablaVoz(dur){if(!AC||!BUS)return;agacha(BUS.musD,8,dur,.3);agacha(BUS.accion,4,dur,.2);if(BUS.ambD)agacha(BUS.ambD,6,dur,.3)}

/* ---------- categorías ----------
   p: prioridad (la más alta gana) · n: cuántas suenan a la vez · b: grupo · db: nivel buscado (dB, golpe de 50 ms con ponderación K,
   volúmenes de fábrica) · baja: lo que aparta [música, acción, ambiente, segundos] */
const CAT={
 dano:{p:6,n:2,b:'avisos',db:-14,baja:[8,7,8,.2]},
 remate:{p:6,n:2,b:'avisos',db:-16,baja:[10,4,8,.5]},
 aviso:{p:5,n:3,b:'avisos',db:-16.5,baja:[5,3.5,4,.32]},
 estado:{p:4,n:3,b:'avisos',db:-20,baja:[2.5,0,0,.1]},
 ui:{p:4,n:5,b:'ui',db:-25},
 cine:{p:4,n:6,b:'ui',db:-21},
 gordo:{p:3,n:3,b:'accion',db:-17,baja:[3.5,0,3,.14]},
 hab:{p:3,n:3,b:'accion',db:-18.5,baja:[2,0,0,.1]},
 arma:{p:2,n:6,b:'accion',db:-21},
 enemigo:{p:2,n:4,b:'accion',db:-25},
 baja:{p:1,n:3,b:'accion',db:-23},
 golpe:{p:1,n:3,b:'accion',db:-26.5},
 botin:{p:0,n:2,b:'accion',db:-27}};
const VOCES=[],INTOCABLE=5;/* desde esta prioridad, nunca se descarta */
const maxVoces=()=>BUS&&BUS.mini?14:24;
const callaVoz=q=>{const t=AC.currentTime;q.fin=0;try{q.g.gain.cancelScheduledValues(t);q.g.gain.setTargetAtTime(0,t,.008)}catch(e){}};
/* sitio para una voz nueva: primero el tope de su categoría y después el total; se calla la más antigua de las menos importantes */
function hayHueco(c){const t=AC.currentTime,K=CAT[c];for(let i=VOCES.length-1;i>=0;i--)if(VOCES[i].fin<=t)VOCES.splice(i,1);
 const mias=VOCES.filter(q=>q.c===c);if(mias.length>=K.n){callaVoz(mias[0]);VOCES.splice(VOCES.indexOf(mias[0]),1)}
 if(VOCES.length>=maxVoces()){let peor=null;for(const q of VOCES)if(!peor||q.p<peor.p)peor=q;if(peor.p>K.p)return K.p>=INTOCABLE;callaVoz(peor);VOCES.splice(VOCES.indexOf(peor),1)}
 return true}
/* cuánta pelea hay: con muchas voces a la vez la música cede hasta 3 dB (lo llama musicaSegunEscena en cada cuadro) */
let cedida=0;function cedeMusica(){if(!BUS)return;const t=AC.currentTime;let n=0;for(const q of VOCES)if(q.fin>t&&q.p>=1)n++;const db=ESCENAS_CINE[MUS.id]?0:Math.min(3,Math.max(0,n-5)*.5);if(Math.abs(db-cedida)>=.5){cedida=db;BUS.musDen.gain.setTargetAtTime(Math.pow(10,-db/20),t,db?.12:.5)}}

/* ---------- piezas ---------- */
const var1=(k=.06)=>1+(Math.random()-.5)*k;
const conecta=(n,dest)=>{for(const d of[].concat(dest))d&&n.connect(d)};
function env(g,t,a,dur,vol){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(a+.01,dur))}
/* mientras suena un efecto, su variación de tono y de brillo (la música toca siempre con 1) */
let TONO=1,BRILLO=1;
/* oscilador con barrido de tono, filtro opcional con barrido y vibrato */
function osc(dest,t,dur,tipo,f,f2,vol,o={}){const a=AC,os=a.createOscillator(),g=a.createGain();f*=TONO;f2=f2?f2*TONO:0;if(ONDAS[tipo])os.setPeriodicWave(ONDAS[tipo]);else os.type=tipo;os.frequency.setValueAtTime(f,t);
 if(f2&&f2!==f)os.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+(o.desliz||dur));if(o.det)os.detune.value=o.det;let n=os;
 if(o.filt){const fl=a.createBiquadFilter();fl.type=o.ft||'lowpass';fl.frequency.setValueAtTime(o.filt*BRILLO,t);if(o.filt2)fl.frequency.exponentialRampToValueAtTime(o.filt2*BRILLO,t+dur);fl.Q.value=o.q||.8;os.connect(fl);n=fl}
 if(o.vib){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=o.vib;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*(o.vibP||.01),t+(o.vibD||.12));l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+dur+.05)}
 n.connect(g);env(g,t,o.a||.004,dur,vol);conecta(g,dest);os.start(t);os.stop(t+dur+.05)}
/* ruido filtrado (golpes, explosiones, platos) */
function ruido(dest,t,dur,vol,o={}){const a=AC,s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=o.marron&&MARRON?MARRON:RUIDO;fl.type=o.ft||'lowpass';
 fl.frequency.setValueAtTime((o.f||2000)*BRILLO,t);if(o.f2)fl.frequency.exponentialRampToValueAtTime(Math.max(30,o.f2*BRILLO),t+dur);fl.Q.value=o.q||.7;
 s.connect(fl);fl.connect(g);env(g,t,o.a||.002,dur,vol);conecta(g,dest);s.start(t,Math.random()*1.5);s.stop(t+dur+.05)}

/* ---------- reproducir un efecto ---------- */
/* variante: nunca la misma dos veces seguidas */
const RR={};function variante(k,n){const a=RR[k]??-1;let v=Math.random()*(n-1)|0;if(a>=0&&v>=a)v++;return RR[k]=n>1?v%n:0}
/* el botín recogido de seguido sube de nota, como una racha */
const RACHA={n:0,t:0},ESC_RACHA=[0,2,4,7,9,12,14,16];
function racha(){const t=performance.now();RACHA.n=t-RACHA.t<420?Math.min(ESC_RACHA.length-1,RACHA.n+1):0;RACHA.t=t;return Math.pow(2,ESC_RACHA[RACHA.n]/12)}
/* BANCO: los efectos que más se repiten se graban en memoria (cuatro tomas de cada uno, con su tono y su brillo) la primera vez que hacen
   falta, sin parar el juego. A partir de ahí, un disparo es una sola pieza en vez de diez: en un móvil lento cuesta la quinta parte */
const BANCO={},COLA_BANCO=[],CON_BANCO={arma:1,enemigo:1,golpe:1,baja:1,botin:1,gordo:1};let grabando=0;
function pideToma(id){if(BANCO[id]!==undefined)return;BANCO[id]=null;COLA_BANCO.push(id);if(!grabando){grabando=1;(async()=>{while(COLA_BANCO.length){const q=COLA_BANCO.shift();try{BANCO[q]=await grabaTomas(q)}catch(e){}await new Promise(r=>setTimeout(r,40))}grabando=0})()}}
async function grabaTomas(id){const ev=id.endsWith('*'),E=SFX[ev?id.slice(0,-1):id],O=window.OfflineAudioContext||window.webkitOfflineAudioContext,n=Math.min(4,E.var||4),SR=32000,d=(E.d||.35)+(ev?.2:.12),oc=new O(1,Math.ceil(n*d*SR),SR),AC0=AC,ON0=ONDAS;
 /* las recetas fabrican sus piezas en AC: se cambia solo mientras se encargan, sin soltar el hilo */
 try{AC=oc;crearOndas(oc);for(let i=0;i<n;i++){const g=oc.createGain();g.connect(oc.destination);TONO=ev?.84:1;BRILLO=.88+.08*i;E.f(g,.004+i*d,i,{ev});if(ev)cuerpoEv(g,.004+i*d)}}finally{AC=AC0;ONDAS=ON0;TONO=BRILLO=1}
 const x=(await oc.startRendering()).getChannelData(0),L=[];for(let i=0;i<n;i++){const a=Math.round(i*d*SR),m=Math.round(d*SR),b=AC.createBuffer(1,m,SR),y=b.getChannelData(0);y.set(x.subarray(a,a+m));for(let j=0;j<240;j++)y[m-1-j]*=j/240;L.push(b)}return L}
let TAVISO=0;const SIN_DEF={};
/* un enemigo grande llama a otros: el cuerno. Devuelve 1 para poder ir dentro de una condición */
const avInvoca=e=>(sfx('avInvoca',e&&e.x),1);
/* sfx(nombre, x, o): x es la posición horizontal en pantalla; el sonido sale de ese lado.
   o.ev: arma evolucionada (más grave y con más cuerpo) · o.tono: multiplica la nota · o.v: multiplica el volumen */
function sfx(k,x,o){if(!OPC.sonido||!AC||!BUS||AC.state!=='running')return;const E=SFX[k];if(!E){if(!SIN_DEF[k]){SIN_DEF[k]=1;console.warn('Sonido sin definir: '+k)}return}
 const n=performance.now();if(ult[k]&&n-ult[k]<(E.cada||45))return;if(!hayHueco(E.c))return;ult[k]=n;try{tocaEf(k,x,o)}catch(e){}}
function tocaEf(k,x,o={},T=AC.currentTime+.006){const E=SFX[k],K=CAT[E.c],g=AC.createGain(),nodos=[g];let t=T;
 /* dos avisos seguidos no se pisan: el segundo espera a que se reconozca el primero */
 if(E.c==='aviso'){t=Math.max(t,TAVISO);if(t>T+.4)t=T+.4;TAVISO=t+.16}
 g.gain.value=(NIVEL_EF[k]??1)*(o.v||1);let dest=BUS[K.b];
 if(x!=null&&AC.createStereoPanner){const p=AC.createStereoPanner(),an=typeof CW==='number'?CW:640;p.pan.value=Math.max(-.7,Math.min(.7,(x/an-.5)*1.4));p.connect(dest);dest=p;nodos.push(p)}
 g.connect(dest);if(E.s){const gs=AC.createGain();gs.gain.value=E.s;g.connect(gs);gs.connect(BUS.sala);nodos.push(gs)}
 const az=E.az??.035,ev=o.ev&&E.c==='arma',id=ev?k+'*':k,B=CON_BANCO[E.c]&&AC.startRendering===undefined?BANCO[id]:0;
 if(B===undefined)pideToma(id);
 if(B){const s=AC.createBufferSource();s.buffer=B[variante(k,B.length)];s.playbackRate.value=(1+(Math.random()-.5)*2*az)*(o.tono||1)*(E.c==='botin'?racha():1);s.connect(g);s.start(t)}
 else{TONO=(1+(Math.random()-.5)*2*az)*(o.tono||1)*(ev?.84:1)*(E.c==='botin'?racha():1);BRILLO=1+(Math.random()-.5)*(az?.24:0);
 try{E.f(g,t,variante(k,E.var||4),o);if(ev)cuerpoEv(g,t)}finally{TONO=BRILLO=1}}
 const dur=E.d||.35;VOCES.push({k,c:E.c,p:K.p,fin:t+dur,g});
 /* en las películas la música no se aparta: ahí manda ella */if(K.baja&&!E.quieto&&!ESCENAS_CINE[MUS.id]){const[m,ac,am,s]=K.baja,mant=(E.mant??s)+(t-T);agacha(BUS.musD,m,mant);if(ac)agacha(BUS.accion,ac,mant);if(am&&BUS.ambD)agacha(BUS.ambD,am,mant)}
 setTimeout(()=>{for(const q of nodos)try{q.disconnect()}catch(e){}},(t-AC.currentTime+dur+1.2)*1000)}
/* familia de un enemigo para elegir cómo suena al golpearlo y al caer: B bicho o carne de monstruo, V cristal, M metal y H persona */
const FAM_SON={};for(const[f,L]of[['B','bug larva nodriza reina escarcha escupidor excavador zangano ariete portaesporas brote tejedora nido langosta sacoesp colmenaflot nidosup hiladora zumbadora gusano colmenamadre corazoncolmena remora cria polipo pez anciano'],
 ['V','cristal cristalOrden astilla prismatico lente cascaron espina eco cantor espejo coro copiaG fantasma'],['M','dron torreta mina kami minador centinela acorazado gensab repsab garra selloP vigia portalK heraldo guardianP guardianF arponcomp faro']])for(const k of L.split(' '))FAM_SON[k]=f;
const familiaEn=e=>FAM_SON[e.k]||(e.E.nave||(C&&C.ship)?'M':'H');
/* disparo enemigo: el sonido sale del color y tipo del proyectil */
function sfxDisparoEn(x,col,o){sfx(o&&o.frio?'enHielo':col==='#5ce1ff'?'enLaser':col==='#ff9a3c'?'enFuego':col==='#9fff6a'?'enAcido':'enBala',x)}

/* ---------- ambiente ----------
   Cada escenario suena a lo suyo: una base continua (motores, viento, respiración…) y sucesos sueltos, repartidos por el estéreo y con
   distancia. El lugar sale del escenario que se está pintando (C.fondoK) y de la campaña. Dentro hay sala; fuera, casi nada.
   Con un jefe delante los sucesos llegan más seguidos. Además, pasos según el suelo y, en el espacio, los motores según la velocidad. */
const AMB={id:null,deseado:null,g:null,fuentes:[],eventos:[],motor:null,paso:0,px:null,py:null};
let MARRON=null;
const volAmb=()=>OPC.ambiente??.5;
function busAmbiente(){if(BUS.amb)return BUS.amb;const g=AC.createGain(),d=AC.createGain();g.connect(d);d.connect(BUS.comp);BUS.amb=g;BUS.ambD=d;const sg=AC.createGain();sg.gain.value=.9;BUS.salaAmb.connect(sg);sg.connect(g);
 /* ruido marrón (grave, como un rumor lejano). El final se funde con el principio: al repetirse no hace «clic» */
 const n=AC.sampleRate*4,x=AC.sampleRate*.25|0,r=new Float32Array(n+x);let y=0;for(let i=0;i<n+x;i++){y=(y+.02*(Math.random()*2-1))/1.02;r[i]=y*3.5}
 MARRON=AC.createBuffer(1,n,AC.sampleRate);const c=MARRON.getChannelData(0);for(let i=0;i<n;i++){const k=i<x?i/x:1;c[i]=r[i]*Math.sqrt(k)+(i<x?r[n+i]*Math.sqrt(1-k):0)}
 volAmbiente();return g}
function volAmbiente(){if(BUS&&BUS.amb)BUS.amb.gain.setTargetAtTime(volAmb()*1.1,AC.currentTime,.1)}
/* capas continuas */
function capaRuido(dest,t,o){const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=o.marron?MARRON:RUIDO;s.loop=true;fl.type=o.ft||'lowpass';fl.frequency.value=o.f;fl.Q.value=o.q||.7;
 s.connect(fl);fl.connect(g);g.gain.value=o.vol;g.connect(dest);
 /* oscilación lenta del volumen o del filtro: el viento sopla a ráfagas, la ventilación respira */
 if(o.lfo){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=o.lfo;lg.gain.value=o.vol*(o.prof||.5);l.connect(lg);lg.connect(g.gain);l.start(t);AMB.fuentes.push(l)}
 if(o.lfoF){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=o.lfoF;lg.gain.value=o.f*(o.profF||.4);l.connect(lg);lg.connect(fl.frequency);l.start(t);AMB.fuentes.push(l)}
 s.start(t,Math.random()*1.5);AMB.fuentes.push(s);return g}
function capaTono(dest,t,o){const os=AC.createOscillator(),g=AC.createGain();if(ONDAS[o.tipo])os.setPeriodicWave(ONDAS[o.tipo]);else os.type=o.tipo||'sine';os.frequency.value=o.f;os.detune.value=(Math.random()-.5)*10;
 g.gain.value=o.vol;let n=os;if(o.filt){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.filt;os.connect(fl);n=fl}n.connect(g);g.connect(dest);if(o.lfo){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=o.lfo;lg.gain.value=o.vol*(o.prof||.6);l.connect(lg);lg.connect(g.gain);l.start(t);AMB.fuentes.push(l)}
 os.start(t);AMB.fuentes.push(os);return g}
/* sucesos sueltos */
const SUC={
 crujido:(D,t)=>{osc(D,t,.9,'sawtooth',72*var1(.3),52,.03,{filt:700,a:.35});ruido(D,t+.2,.5,.02,{ft:'bandpass',f:420,q:3,a:.2})},
 tic:(D,t)=>{for(let k=0;k<2+Math.random()*3;k++)osc(D,t+k*.07+Math.random()*.03,.03,'triangle',1300*var1(.4),1200,.014)},
 pitido:(D,t)=>{const f=[1568,1760,2093][Math.random()*3|0];osc(D,t,.08,'sine',f,f,.012);osc(D,t+.14,.08,'sine',f*1.25,f*1.25,.009)},
 radio:(D,t)=>{for(let k=0;k<5+Math.random()*6;k++)ruido(D,t+k*.09,.07,.02*Math.random()+.008,{ft:'bandpass',f:1100+Math.random()*700,q:5})},
 aviso:(D,t)=>{osc(D,t,.5,'triangle',880,880,.02,{a:.02});osc(D,t+.32,.7,'triangle',660,660,.018,{a:.02})},
 golpeMetal:(D,t)=>{const f=400*var1(.5);osc(D,t,.35,'triangle',f,f*.98,.022);osc(D,t,.3,'triangle',f*2.7,f*2.6,.011);ruido(D,t,.05,.02,{f:900})},
 puertaLejos:(D,t)=>ruido(D,t,.8,.022,{ft:'bandpass',f:900,f2:300,q:1,a:.1}),
 traqueteo:(D,t)=>{for(let k=0;k<4+Math.random()*5;k++)ruido(D,t+k*.05+Math.random()*.02,.025,.02,{ft:'highpass',f:2500})},
 gota:(D,t)=>osc(D,t,.09,'sine',1500*var1(.4),650,.02),
 chisporroteo:(D,t)=>{for(let k=0;k<3+Math.random()*4;k++)ruido(D,t+Math.random()*.4,.015,.018,{ft:'highpass',f:3000})},
 casco:(D,t)=>{osc(D,t,1.6,'sawtooth',48*var1(.2),40,.05,{filt:420,a:.6});ruido(D,t,1.4,.03,{f:300,a:.5,marron:1})},
 radar:(D,t)=>osc(D,t,.5,'sine',1318,1318,.012,{a:.004}),
 rafaga:(D,t)=>ruido(D,t,2.4,.05,{ft:'bandpass',f:320,f2:900,q:.9,a:1}),
 silbido:(D,t)=>osc(D,t,2.2,'sine',900*var1(.3),1150,.012,{a:.8,vib:.7,vibP:.05}),
 hielo:(D,t)=>{ruido(D,t,.05,.03,{ft:'highpass',f:4500});osc(D,t,.25,'sine',3100*var1(.2),2900,.012)},
 grillo:(D,t)=>{const f=3800+Math.random()*900;for(let k=0;k<3;k++)osc(D,t+k*.06,.035,'sine',f,f*1.04,.009)},
 trino:(D,t)=>{const f=1800+Math.random()*800;for(let k=0;k<3+Math.random()*3;k++)osc(D,t+k*.09,.06,'sine',f,f*1.5,.012)},
 llamada:(D,t)=>osc(D,t,1.4,'suave',260*var1(.3),420,.024,{a:.3,vib:4,vibP:.03}),
 susurro:(D,t)=>ruido(D,t,3,.03,{ft:'bandpass',f:700,f2:1400,q:6,a:1.2}),
 estatica:(D,t)=>ruido(D,t,.6,.012,{ft:'bandpass',f:2400,q:2,a:.1}),
 /* mina y piedra */
 pico:(D,t)=>{for(let k=0;k<2+Math.random()*3;k++)osc(D,t+k*.42,.16,'triangle',980*var1(.2),940,.02)},
 derrumbe:(D,t)=>{ruido(D,t,.9,.035,{f:700,f2:220,a:.05});for(let k=0;k<6;k++)ruido(D,t+k*.11+Math.random()*.06,.03,.025,{ft:'bandpass',f:900+Math.random()*900,q:2})},
 polvo:(D,t)=>ruido(D,t,1.1,.014,{ft:'highpass',f:3200,f2:2200,a:.3}),
 /* mar de hueso y ballena */
 ballena:(D,t)=>{const f=150*var1(.3);osc(D,t,2.6,'suave',f,f*1.9,.05,{a:.6,vib:3.4,vibP:.025,vibD:.5,desliz:1.3});osc(D,t+.4,2,'suave',f*2,f*3,.018,{a:.7,vib:3.8,vibP:.03,desliz:1.2})},
 cadena:(D,t)=>{for(let k=0;k<5+Math.random()*4;k++)osc(D,t+k*.055+Math.random()*.02,.04,'square',(700+Math.random()*700),600,.008,{filt:2600})},
 ola:(D,t)=>ruido(D,t,3.2,.05,{ft:'bandpass',f:420,f2:1100,q:.6,a:1.4}),
 huesoViento:(D,t)=>{const f=[294,330,392][Math.random()*3|0];osc(D,t,2.4,'suave',f,f*1.02,.02,{a:.9,vib:.8,vibP:.02});ruido(D,t,2.2,.016,{ft:'bandpass',f:f*3,q:9,a:.8})},
 rezo:(D,t)=>{const f=[147,165,196][Math.random()*3|0];for(const k of[1,1.5,2])osc(D,t,2.6,'calida',f*k,f*k,.014,{a:.8,filt:900,vib:4.6,vibP:.006})},
 latido:(D,t)=>{for(const d of[0,.24]){osc(D,t+d,.22,'calida',120,58,d?.045:.07,{filt:700});}},
 /* colonia y colmena */
 zumbido:(D,t)=>{const f=170*var1(.4);osc(D,t,1.6,'pulso',f,f*1.25,.014,{a:.5,filt:1500,vib:21,vibP:.05,vibD:.05})},
 aleteo:(D,t)=>{for(let k=0;k<9;k++)ruido(D,t+k*.034,.024,.022*(1-k/12),{ft:'bandpass',f:1300+k*60,q:1.4})},
 chasquea:(D,t)=>{for(let k=0;k<3+Math.random()*4;k++)osc(D,t+k*.045+Math.random()*.012,.014,'square',1900*var1(.4),1500,.011,{filt:4200})},
 viscoso:(D,t)=>{ruido(D,t,.22,.03,{ft:'bandpass',f:460,f2:1300,q:3,a:.05});osc(D,t+.08,.12,'sine',210,420,.024)},
 respira:(D,t)=>{ruido(D,t,1.7,.04,{ft:'bandpass',f:360,f2:760,q:1,a:.9});ruido(D,t+1.8,1.6,.032,{ft:'bandpass',f:700,f2:300,q:1,a:.4})},
 sirena:(D,t)=>osc(D,t,2.4,'pulso',392,523,.009,{a:.4,filt:1300,vib:.9,vibP:.12,vibD:.1}),
 lamento:(D,t)=>osc(D,t,1.1,'suave',330*var1(.25),230,.014,{a:.25,vib:5,vibP:.02}),
 /* velo */
 campanilla:(D,t)=>{const f=[1568,1865,2093,2489][Math.random()*4|0];osc(D,t,1.1,'triangle',f,f,.014,{a:.002});osc(D,t,.6,'triangle',f*2.76,f*2.76,.006,{a:.002})},
 ecoVoz:(D,t)=>{const f=300*var1(.4);for(let k=0;k<3;k++)ruido(D,t+k*.34,.3,.03/(k+1),{ft:'bandpass',f:f*3,q:7,a:.08})},
 pagina:(D,t)=>ruido(D,t,.35,.02,{ft:'bandpass',f:1600,f2:3600,q:1,a:.15}),
 agrieta:(D,t)=>{for(let k=0;k<4;k++)osc(D,t+k*.05+Math.random()*.03,.05,'triangle',2300+Math.random()*2200,2200,.012,{a:.001})},
 /* arca */
 glifo:(D,t)=>{const f=[196,220,262][Math.random()*3|0];osc(D,t,1.8,'calida',f,f,.028,{a:.5,filt:1400});osc(D,t+.1,1.6,'triangle',f*4,f*4,.007,{a:.6})},
 mecanismo:(D,t)=>{osc(D,t,.7,'sawtooth',130,190,.018,{filt:900,a:.1});for(let k=0;k<4;k++)osc(D,t+.12+k*.13,.03,'square',620,560,.012,{filt:2200})},
 anillo:(D,t)=>{osc(D,t,3,'calida',87,110,.04,{a:1.1,filt:900});ruido(D,t,2.8,.018,{ft:'bandpass',f:650,f2:1100,q:2,a:1.2})},
 orden:(D,t)=>{for(let k=0;k<4;k++)osc(D,t+k*.16,.12,'pulso',[262,233,262,196][k]*var1(.05),220,.016,{filt:1500,a:.02})},
 servo:(D,t)=>osc(D,t,.45,'sawtooth',240,360,.012,{filt:1300,a:.04})};
/* cada lugar: base continua, sucesos con su frecuencia [mínimo, máximo] en segundos, y sala (cuánto resuena) */
const LUGARES={
 nada:{base:[],suc:[]},
 vacio:{base:[['r',{marron:1,f:140,vol:.25,lfo:.05,prof:.3}],['r',{f:700,ft:'bandpass',q:.7,vol:.006,lfo:.07,prof:.7}]],suc:[['estatica',9,20],['radar',12,25]],sala:.6},
 nave:{base:[['r',{marron:1,f:190,vol:.32,lfo:.07,prof:.15}],['t',{f:55,tipo:'calida',vol:.03,lfo:.11,filt:420}],['r',{f:900,ft:'bandpass',q:.6,vol:.014,lfo:.18,prof:.3}]],suc:[['crujido',6,14],['pitido',8,20],['tic',5,12]],sala:.45},
 estacion:{base:[['r',{marron:1,f:240,vol:.22}],['r',{f:620,ft:'bandpass',q:1.4,vol:.03,lfo:.7,prof:.6,lfoF:.23}],['r',{f:420,ft:'bandpass',q:2,vol:.02,lfo:1.3,prof:.7}]],suc:[['aviso',18,35],['golpeMetal',3,9],['puertaLejos',8,16],['pitido',6,14]],sala:.5},
 /* interiores */
 mercante:{base:[['r',{marron:1,f:180,vol:.28}],['t',{f:60,tipo:'calida',vol:.022,filt:500}],['r',{f:1100,ft:'bandpass',q:.6,vol:.014,lfo:.2,prof:.3}]],suc:[['pitido',5,12],['puertaLejos',9,18],['tic',6,14]],sala:.5},
 corbeta:{base:[['r',{marron:1,f:220,vol:.26}],['t',{f:73,tipo:'calida',vol:.026,filt:620}],['t',{f:110,tipo:'calida',vol:.012,filt:700,lfo:.5}]],suc:[['orden',7,16],['servo',4,9],['pitido',4,9],['puertaLejos',8,16]],sala:.55},
 pirata:{base:[['r',{marron:1,f:200,vol:.34,lfo:.09,prof:.2}],['t',{f:47,tipo:'calida',vol:.03,lfo:.17,filt:460}],['r',{f:2600,ft:'highpass',vol:.004,lfo:.5,prof:.8}]],suc:[['crujido',3,8],['traqueteo',3,7],['gota',1.5,4],['chisporroteo',2,5],['cadena',6,13]],sala:.45},
 ballenera:{base:[['r',{marron:1,f:210,vol:.34,lfo:.11,prof:.35}],['r',{f:460,ft:'bandpass',q:.8,vol:.03,lfo:.13,prof:.6}]],suc:[['cadena',3,7],['crujido',2.5,6],['gota',2,5],['ballena',14,28],['golpeMetal',6,13]],sala:.4},
 colonial:{base:[['r',{marron:1,f:180,vol:.26}],['r',{f:840,ft:'bandpass',q:1.2,vol:.016,lfo:3.1,prof:.9}]],suc:[['chisporroteo',1.5,4],['sirena',11,22],['chasquea',3,8],['lamento',12,24],['puertaLejos',9,18]],sala:.55},
 colmenaviva:{base:[['r',{f:420,ft:'bandpass',q:.8,vol:.05,lfo:.3,prof:.8}],['t',{f:92,tipo:'pulso',vol:.018,filt:900,lfo:5.5,prof:.5}]],suc:[['viscoso',1.5,4],['chasquea',1.5,4],['zumbido',4,9],['latido',2.6,3.2]],sala:.3},
 laboratorio:{base:[['r',{marron:1,f:200,vol:.2}],['t',{f:120,tipo:'calida',vol:.014,filt:900}],['r',{f:1500,ft:'bandpass',q:.8,vol:.01,lfo:.22,prof:.3}]],suc:[['pitido',2.5,6],['campanilla',4,9],['servo',4,10],['estatica',6,13]],sala:.5},
 cazadora:{base:[['r',{marron:1,f:170,vol:.3}],['t',{f:49,tipo:'calida',vol:.034,filt:380,lfo:.08}]],suc:[['servo',3,8],['radar',5,9],['susurro',9,18],['tic',4,9]],sala:.6},
 insignia:{base:[['r',{marron:1,f:230,vol:.28}],['t',{f:65,tipo:'calida',vol:.03,filt:560}],['r',{f:950,ft:'bandpass',q:.7,vol:.014,lfo:.4,prof:.4}]],suc:[['orden',5,12],['puertaLejos',5,11],['aviso',14,26],['servo',5,11]],sala:.6},
 estacionarca:{base:[['r',{marron:1,f:190,vol:.24}],['t',{f:98,tipo:'calida',vol:.022,filt:700,lfo:.09}]],suc:[['mecanismo',4,9],['glifo',6,12],['estatica',7,15],['golpeMetal',7,15]],sala:.7},
 /* espacio: con motores; cada campaña, sus cosas ahí fuera */
 espacio:{base:[['r',{marron:1,f:150,vol:.3,lfo:.06,prof:.2}],['t',{f:41,tipo:'calida',vol:.03,filt:360}]],suc:[['casco',7,16],['radar',4,8],['radio',10,22]],sala:.3,motor:1},
 'espacio-leviatan':{base:[['r',{marron:1,f:170,vol:.32,lfo:.09,prof:.5}],['r',{f:380,ft:'bandpass',q:.7,vol:.025,lfo:.06,prof:.8}]],suc:[['ballena',7,15],['casco',8,17],['radar',7,13]],sala:.6,motor:1},
 'espacio-enjambre':{base:[['r',{marron:1,f:160,vol:.28}],['t',{f:86,tipo:'pulso',vol:.014,filt:800,lfo:4.6,prof:.6}]],suc:[['zumbido',4,9],['aleteo',4,10],['casco',9,18],['chasquea',4,9]],sala:.3,motor:1},
 'espacio-velo':{base:[['r',{f:520,ft:'bandpass',q:.7,vol:.04,lfo:.07,prof:.7,lfoF:.05}],['r',{marron:1,f:140,vol:.22}]],suc:[['susurro',5,11],['campanilla',5,12],['ecoVoz',8,17],['radar',9,17]],sala:.7,motor:1},
 'espacio-arca':{base:[['r',{marron:1,f:150,vol:.28}],['t',{f:55,tipo:'calida',vol:.03,filt:520,lfo:.05}]],suc:[['anillo',7,14],['glifo',6,13],['orden',9,18],['casco',10,20]],sala:.6,motor:1},
 /* planetas */
 rojo:{base:[['r',{f:420,vol:.06,lfo:.09,prof:.7,lfoF:.05}],['r',{f:3600,ft:'highpass',vol:.004,lfo:.13,prof:.8}]],suc:[['rafaga',5,11],['polvo',4,9]],sala:.05},
 mina:{base:[['r',{marron:1,f:210,vol:.26}],['r',{f:520,ft:'bandpass',q:1,vol:.02,lfo:.1,prof:.6}]],suc:[['pico',4,9],['derrumbe',9,18],['gota',2,5],['cadena',7,15]],sala:.8},
 hielo:{base:[['r',{f:700,vol:.045,lfo:.08,prof:.7}],['r',{f:1300,ft:'bandpass',q:4,vol:.018,lfo:.11,prof:.8,lfoF:.07,profF:.3}]],suc:[['silbido',5,12],['hielo',4,10],['rafaga',8,16]],sala:.1},
 selva:{base:[['r',{f:520,vol:.03,lfo:.07,prof:.5}],['r',{f:4200,ft:'bandpass',q:8,vol:.008,lfo:21,prof:.9}]],suc:[['grillo',1,3],['trino',2,6],['gota',1,3],['llamada',9,20]],sala:.15},
 hueso:{base:[['r',{f:480,vol:.05,lfo:.07,prof:.8,lfoF:.04}],['t',{f:98,tipo:'suave',vol:.012,lfo:.06}]],suc:[['huesoViento',5,11],['rafaga',7,14],['ballena',15,30],['polvo',6,12]],sala:.3},
 playa:{base:[['r',{f:640,ft:'bandpass',q:.5,vol:.05,lfo:.11,prof:.8}],['r',{f:3000,ft:'highpass',vol:.004,lfo:.11,prof:.9}]],suc:[['ola',4,7],['huesoViento',8,16],['ballena',13,26]],sala:.12},
 lomo:{base:[['r',{f:560,vol:.05,lfo:.09,prof:.7}],['r',{f:330,ft:'bandpass',q:.8,vol:.03,lfo:.17,prof:.9}]],suc:[['ballena',6,13],['latido',5,8],['rafaga',7,14]],sala:.15},
 templo:{base:[['r',{marron:1,f:180,vol:.24}],['t',{f:73.4,tipo:'calida',vol:.026,filt:600,lfo:.07}]],suc:[['rezo',4,9],['gota',3,7],['campanilla',9,18]],sala:1},
 dentro:{base:[['r',{f:360,ft:'bandpass',q:.7,vol:.06,lfo:.16,prof:.9}],['r',{marron:1,f:160,vol:.26}]],suc:[['latido',1.9,2.3],['viscoso',2.5,6],['respira',6,10],['gota',2,5]],sala:.6},
 colonia:{base:[['r',{f:520,vol:.045,lfo:.08,prof:.7}],['r',{f:1500,ft:'bandpass',q:2,vol:.008,lfo:7,prof:.9}]],suc:[['sirena',9,18],['chisporroteo',2,6],['aleteo',5,11],['lamento',9,20],['rafaga',9,18]],sala:.15},
 cultivo:{base:[['r',{f:640,vol:.03,lfo:.09,prof:.6}],['r',{f:3600,ft:'bandpass',q:6,vol:.008,lfo:17,prof:.9}]],suc:[['chasquea',2,5],['zumbido',5,11],['gota',2,5],['aleteo',4,9]],sala:.2},
 galeria:{base:[['r',{marron:1,f:200,vol:.28}],['r',{f:420,ft:'bandpass',q:1.2,vol:.03,lfo:.12,prof:.7}]],suc:[['derrumbe',7,15],['chasquea',2,5],['gota',2,5],['polvo',5,10],['respira',11,20]],sala:.9},
 colmena:{base:[['r',{f:440,ft:'bandpass',q:.8,vol:.055,lfo:.28,prof:.85}],['t',{f:78,tipo:'pulso',vol:.02,filt:850,lfo:4.2,prof:.6}]],suc:[['latido',2.2,2.6],['viscoso',1.5,4],['zumbido',3,7],['aleteo',4,9]],sala:.45},
 niebla:{base:[['r',{f:600,ft:'bandpass',q:.5,vol:.045,lfo:.06,prof:.6,lfoF:.04}],['r',{marron:1,f:130,vol:.2}]],suc:[['susurro',4,9],['ecoVoz',6,13],['campanilla',9,18]],sala:.8},
 cristal:{base:[['r',{f:1700,ft:'bandpass',q:5,vol:.016,lfo:.1,prof:.8,lfoF:.06,profF:.25}],['t',{f:392,tipo:'suave',vol:.005,lfo:.09}]],suc:[['campanilla',2,5],['agrieta',5,11],['ecoVoz',9,18]],sala:.9},
 monasterio:{base:[['r',{marron:1,f:170,vol:.22}],['t',{f:110,tipo:'calida',vol:.02,filt:700,lfo:.06}]],suc:[['rezo',5,11],['campanilla',4,9],['susurro',8,16]],sala:1},
 archivo:{base:[['r',{marron:1,f:180,vol:.22}],['t',{f:82.4,tipo:'calida',vol:.022,filt:620,lfo:.05}]],suc:[['pagina',2.5,6],['susurro',4,9],['ecoVoz',5,11],['agrieta',10,20]],sala:1},
 antesala:{base:[['r',{marron:1,f:180,vol:.26}],['t',{f:65.4,tipo:'calida',vol:.03,filt:560,lfo:.06}]],suc:[['glifo',4,9],['derrumbe',12,24],['orden',9,18],['mecanismo',7,14]],sala:.85},
 anillos:{base:[['r',{f:420,ft:'bandpass',q:.6,vol:.04,lfo:.09,prof:.8}],['t',{f:73,tipo:'calida',vol:.034,filt:620,lfo:.12}]],suc:[['anillo',4,8],['mecanismo',5,10],['glifo',7,14]],sala:.7},
 corazon:{base:[['t',{f:87,tipo:'calida',vol:.034,filt:720,lfo:.35}],['r',{f:900,ft:'bandpass',q:1,vol:.014,lfo:.35,prof:.8}]],suc:[['glifo',2.5,6],['campanilla',6,13],['anillo',8,16],['latido',4,6]],sala:.9},
 jardin:{base:[['r',{f:560,vol:.026,lfo:.06,prof:.5}],['t',{f:98,tipo:'calida',vol:.018,filt:700,lfo:.07}]],suc:[['trino',4,9],['campanilla',4,9],['gota',2,5],['glifo',9,17]],sala:.5}};
/* extras de la nave en el mapa: lo que se cuela de fuera en cada campaña */
const EXTRA_CAMP={leviatan:[['ballena',14,30]],enjambre:[['zumbido',13,26]],velo:[['susurro',9,20]],arca:[['anillo',14,28]]};
const EXTRA_SECTOR={2:[['estatica',9,19]],3:[['radio',6,13]]};
/* escenario pintado → lugar */
const LUGAR_ESC={'ojorojo.corbeta':'corbeta','ojorojo.mina':'mina','leviatan.ballenera':'ballenera','leviatan.templo':'templo','leviatan.dentro':'dentro','leviatan.lomo':'lomo','leviatan.playa':'playa','enjambre.colmenaviva':'colmenaviva','enjambre.cultivo':'cultivo',
 'velo.venn':'laboratorio','velo.monasterio':'monasterio','arca.insignia':'insignia','arca.estacion':'estacionarca','arca.cazadora':'cazadora','arca.jardin':'jardin'};
const LUGAR_FAC={propia:'nave',mercante:'mercante',mercante_f:'corbeta',pirata:'pirata',pirata_j:'pirata',colonial:'colonial',laboratorio:'laboratorio',cazadora:'cazadora'};
const campAct=()=>(P&&P.campana)||'ojorojo';
function lugarActual(){if(AMB.forzado)return AMB.forzado;if(escena==='combate'&&C&&C.cfg){const cfg=C.cfg,k=String(C.fondoK||'').split('|');if(cfg.modo==='B'){const c=campAct();return LUGARES['espacio-'+c]?'espacio-'+c:'espacio'}
  if(k[0]==='nue'&&LUGAR_ESC[k[1]])return LUGAR_ESC[k[1]];if(cfg.modo==='C')return LUGARES[cfg.fondo]?cfg.fondo:'rojo';return LUGAR_FAC[facCombate(cfg)]||'mercante'}
 if(P&&!P.fin&&P.mapa){if(escena==='estacion')return'estacion';if(['mapa','nave','resultado'].includes(escena))return'nave'+P.sector}return'vacio'}
function ponAmbiente(id){AMB.deseado=id;if(!AC||!BUS||AMB.id===id)return;AMB.id=id;const t=AC.currentTime,bus=busAmbiente();
 if(AMB.g){const g=AMB.g,F=AMB.fuentes;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.5);setTimeout(()=>{for(const s of F)try{s.stop()}catch(e){}try{g.disconnect()}catch(e){}},4000)}
 AMB.fuentes=[];AMB.eventos=[];AMB.motor=null;const sec=+(id.match(/\d$/)||[0])[0],k=id.replace(/\d$/,''),L=LUGARES[k]||LUGARES.vacio;
 const g=AC.createGain(),rv=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(NIVEL_AMB[k]??1,t+2);g.connect(bus);rv.gain.value=L.sala??.4;g.connect(rv);rv.connect(BUS.salaAmb);AMB.g=g;
 for(const[q,o]of L.base)(q==='r'?capaRuido:capaTono)(g,t,o);
 /* motor de la nave en el espacio: su volumen lo marca la velocidad */
 if(L.motor)AMB.motor=capaRuido(g,t,{f:900,ft:'bandpass',q:.8,vol:0});
 for(const[n,a,b]of[...L.suc,...(k==='nave'&&sec?[...(EXTRA_SECTOR[sec]||[]),...(EXTRA_CAMP[campAct()]||[])]:[])])AMB.eventos.push({n,a,b,sig:t+a*.3+Math.random()*(b-a)*.6})}
/* un suceso: en algún punto del estéreo y a cierta distancia (cuanto más lejos, más flojo y apagado) */
function suceso(n,t){const p=BUS.pan(Math.random()*1.5-.75),fl=AC.createBiquadFilter(),g=AC.createGain(),l=Math.random();fl.type='lowpass';fl.frequency.value=9000-6800*l;g.gain.value=1.15-.6*l;fl.connect(g);g.connect(p);p.connect(AMB.g);try{SUC[n](fl,t)}catch(x){}setTimeout(()=>{try{p.disconnect()}catch(x){}},6000)}
function ambPlanificar(hasta){if(!AC||!AMB.g||volAmb()<=0)return;const k=escena==='combate'&&C&&C.cfg&&C.cfg.jefe?.6:1;for(const e of AMB.eventos)if(e.sig<hasta){suceso(e.n,Math.max(e.sig,AC.currentTime));e.sig=Math.max(e.sig,AC.currentTime-1)+(e.a+Math.random()*(e.b-e.a))*k}}
setInterval(()=>{if(AC&&AC.state==='running')ambPlanificar(AC.currentTime+.4)},200);
/* pasos según el suelo */
const PASO={metal:(D,t,v)=>{osc(D,t,.06,'calida',190*var1(.2),110,.05*v,{filt:1500});ruido(D,t,.03,.03*v,{ft:'highpass',f:3000})},
 arena:(D,t,v)=>ruido(D,t,.07,.06*v,{ft:'bandpass',f:2200*var1(.3),q:.8}),
 nieve:(D,t,v)=>{for(let k=0;k<3;k++)ruido(D,t+k*.018,.03,.045*v,{ft:'highpass',f:2600*var1(.3)})},
 barro:(D,t,v)=>{ruido(D,t,.08,.08*v,{f:900*var1(.2),f2:400});osc(D,t,.06,'suave',130,80,.05*v)},
 carne:(D,t,v)=>{ruido(D,t,.09,.09*v,{ft:'bandpass',f:520*var1(.3),f2:1100,q:2.4});osc(D,t+.02,.05,'sine',210,320,.03*v)},
 cristal:(D,t,v)=>{osc(D,t,.05,'triangle',2300*var1(.25),2200,.022*v,{a:.001});ruido(D,t,.02,.03*v,{ft:'highpass',f:4200})},
 piedra:(D,t,v)=>{ruido(D,t,.045,.07*v,{ft:'bandpass',f:1300*var1(.25),q:1});osc(D,t,.05,'calida',170,110,.035*v,{filt:900})}};
const SUELO_PASO={rojo:'arena',playa:'arena',hueso:'arena',mina:'piedra',hielo:'nieve',lomo:'carne',selva:'barro',cultivo:'barro',colonia:'barro',dentro:'carne',colmena:'carne',colmenaviva:'carne',cristal:'cristal',monasterio:'cristal',archivo:'cristal',templo:'piedra',galeria:'piedra',niebla:'piedra',antesala:'piedra',anillos:'piedra',corazon:'piedra',jardin:'barro'};
function ambienteSegunEscena(){const id=lugarActual();if(id!==AMB.deseado)ponAmbiente(id);if(!AC||!BUS||!AMB.g||escena!=='combate'||!C||!C.pl)return;
 const p=C.pl,v=AMB.px==null?0:Math.hypot(p.x-AMB.px,p.y-AMB.py);AMB.px=p.x;AMB.py=p.y;const n=performance.now();
 if(AMB.motor){AMB.motor.gain.setTargetAtTime(Math.min(.05,v*.012),AC.currentTime,.15);return}
 /* pasos: un paso cada 0,3 s mientras te mueves */
 if(v>.8&&C.estado==='jugando'&&n-AMB.paso>300&&OPC.sonido){AMB.paso=n;const D=BUS.pan(Math.max(-.6,Math.min(.6,(p.x/CW-.5)*1.2)));D.connect(BUS.accion);PASO[SUELO_PASO[id]||'metal'](D,AC.currentTime+.01,1.6*var1(.3));setTimeout(()=>{try{D.disconnect()}catch(e){}},1500)}}
