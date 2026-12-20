/* La Sombra del Leviatán: efectos y música sintetizados en el navegador (sin archivos de audio)
   Mezcla: efectos -> bus de efectos (con una sala corta) ┐
           música  -> canal del tema -> bus de música (con eco y reverberación) ┴> compresor -> altavoces
   La música es un secuenciador de estilo synthwave: cada tema define tonalidad, acordes y melodía escrita a mano;
   los instrumentos entran por capas según la intensidad (0 calma … 3 máxima), que el juego cambia según lo que pasa. */
let AC=null,BUS=null,RUIDO=null;const ult={};
const MUS={id:null,deseado:null,tema:null,canal:null,sig:0,paso:0};
function audio(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();montarBuses(AC);if(MUS.deseado)ponMusica(MUS.deseado,true);if(AMB.deseado)ponAmbiente(AMB.deseado)}catch(e){AC=null}}
 if(AC&&AC.state==='suspended'&&!document.hidden)AC.resume();return AC}
function impulso(a,seg,caida=2.6,oscura=0){const n=a.sampleRate*seg|0,b=a.createBuffer(2,n,a.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let y=0;
  for(let i=0;i<n;i++){const x=Math.random()*2-1,k=oscura?.85-.8*(i/n)*oscura:1;y+=(x-y)*Math.max(.04,k);d[i]=y*Math.pow(1-i/n,caida)}}return b}
/* ondas «analógicas»: armónicos que caen más rápido que en una onda perfecta, menos chillonas */
let ONDAS={};
function crearOndas(a){const mk=fn=>{const N=40,re=new Float32Array(N+1),im=new Float32Array(N+1);for(let k=1;k<=N;k++)im[k]=fn(k);return a.createPeriodicWave(re,im)};
 ONDAS={calida:mk(k=>1/Math.pow(k,1.25)*(k>18?.5:1)),pulso:mk(k=>Math.sin(Math.PI*k*.28)/k/Math.pow(k,.3)),suave:mk(k=>k===1?1:k===2?.35:k===3?.18:1/(k*k*1.5))}}
function montarBuses(a){const comp=a.createDynamicsCompressor();comp.threshold.value=-12;comp.knee.value=10;comp.ratio.value=3.5;comp.attack.value=.004;comp.release.value=.18;comp.connect(a.destination);
 const sfx=a.createGain(),mus=a.createGain(),musF=a.createBiquadFilter();musF.type='lowpass';musF.frequency.value=20000;musF.Q.value=.9;sfx.connect(comp);const sat=a.createWaveShaper(),cal=a.createBiquadFilter();const cu=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;cu[i]=Math.tanh(x*1.6)/Math.tanh(1.6)}sat.curve=cu;sat.oversample='2x';
 cal.type='lowpass';cal.frequency.value=11000;cal.Q.value=.5;mus.connect(sat);sat.connect(cal);cal.connect(musF);musF.connect(comp);
 crearOndas(a);const rev=a.createConvolver();rev.buffer=impulso(a,3.4,2.4,1);const revG=a.createGain();revG.gain.value=.65;rev.connect(revG);revG.connect(mus);
 /* eco de ida y vuelta: rebota de izquierda a derecha */
 const pan=v=>{if(a.createStereoPanner){const p=a.createStereoPanner();p.pan.value=v;return p}return a.createGain()};
 const eco=a.createDelay(1.5),ecoR=a.createDelay(1.5),fL=a.createBiquadFilter(),fR=a.createBiquadFilter(),fb1=a.createGain(),fb2=a.createGain(),pL=pan(-.7),pR=pan(.7);
 for(const fl of[fL,fR]){fl.type='lowpass';fl.frequency.value=2200}fb1.gain.value=fb2.gain.value=.42;eco.delayTime.value=ecoR.delayTime.value=.4;
 eco.connect(fL);fL.connect(pL);pL.connect(mus);pL.connect(rev);fL.connect(fb1);fb1.connect(ecoR);ecoR.connect(fR);fR.connect(pR);pR.connect(mus);pR.connect(rev);fR.connect(fb2);fb2.connect(eco);
 const sala=a.createConvolver();sala.buffer=impulso(a,.8,3.5);const salaG=a.createGain();salaG.gain.value=.3;sala.connect(salaG);salaG.connect(sfx);
 RUIDO=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const d=RUIDO.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 BUS={comp,sfx,mus,musF,rev,eco,ecoR,sala,pan};volumenes()}
const volMus=()=>OPC.musica??.5;
function volumenes(){if(!BUS)return;const t=AC.currentTime;BUS.sfx.gain.setTargetAtTime(OPC.sonido*1.5,t,.03);BUS.mus.gain.setTargetAtTime(volMus()*.26,t,.08)}

/* ---------- voces ---------- */
const var1=(k=.06)=>1+(Math.random()-.5)*k;
const conecta=(n,dest)=>{for(const d of[].concat(dest))d&&n.connect(d)};
function env(g,t,a,dur,vol){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(a+.01,dur))}
/* oscilador con barrido de tono, filtro opcional con barrido y vibrato */
function osc(dest,t,dur,tipo,f,f2,vol,o={}){const a=AC,os=a.createOscillator(),g=a.createGain();if(ONDAS[tipo])os.setPeriodicWave(ONDAS[tipo]);else os.type=tipo;os.frequency.setValueAtTime(f,t);
 if(f2&&f2!==f)os.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+(o.desliz||dur));if(o.det)os.detune.value=o.det;let n=os;
 if(o.filt){const fl=a.createBiquadFilter();fl.type=o.ft||'lowpass';fl.frequency.setValueAtTime(o.filt,t);if(o.filt2)fl.frequency.exponentialRampToValueAtTime(o.filt2,t+dur);fl.Q.value=o.q||.8;os.connect(fl);n=fl}
 if(o.vib){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=o.vib;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*(o.vibP||.01),t+(o.vibD||.12));l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+dur+.05)}
 n.connect(g);env(g,t,o.a||.004,dur,vol);conecta(g,dest);os.start(t);os.stop(t+dur+.05)}
/* ruido filtrado (golpes, explosiones, platos) */
function ruido(dest,t,dur,vol,o={}){const a=AC,s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=o.marron&&MARRON?MARRON:RUIDO;fl.type=o.ft||'lowpass';
 fl.frequency.setValueAtTime(o.f||2000,t);if(o.f2)fl.frequency.exponentialRampToValueAtTime(Math.max(30,o.f2),t+dur);fl.Q.value=o.q||.7;
 s.connect(fl);fl.connect(g);env(g,t,o.a||.002,dur,vol);conecta(g,dest);s.start(t,Math.random()*1.5);s.stop(t+dur+.05)}

/* ---------- efectos ---------- */
const T0=()=>AC.currentTime+.005;
const SFX={
 disparo:(D,R)=>{const t=T0();osc(D,t,.07,'square',880*var1(),300,.045,{filt:3200})},
 laser:(D,R)=>{const t=T0(),f=1500*var1();osc(D,t,.12,'sawtooth',f,f*.25,.045,{filt:4500,filt2:900});osc(D,t,.09,'sine',f/2,f/8,.05)},
 escopeta:(D,R)=>{const t=T0();ruido(R,t,.18,.16,{f:4200,f2:280});osc(D,t,.13,'sine',160,45,.18)},
 tajo:(D,R)=>{const t=T0();ruido(D,t,.13,.11,{ft:'bandpass',f:5200*var1(.2),f2:1100,q:1.5,a:.025})},
 impacto:(D,R)=>{const t=T0();osc(D,t,.07,'sine',190*var1(.2),60,.12);ruido(D,t,.03,.05,{ft:'highpass',f:3000,f2:2000})},
 baja:(D,R)=>{const t=T0();osc(D,t,.1,'square',430*var1(.3),110,.035,{filt:1500});ruido(R,t,.09,.06,{f:2600,f2:400})},
 explosion:(D,R)=>{const t=T0();ruido(R,t,.75,.22,{f:1500,f2:55});osc(D,t,.55,'sine',115*var1(),28,.3,{desliz:.35});ruido(D,t+.04,.28,.05,{ft:'highpass',f:2600,f2:1200})},
 moneda:(D,R)=>{const t=T0();osc(R,t,.06,'triangle',1320,1320,.065);osc(R,t+.05,.14,'triangle',1980,1980,.065)},
 nivel:(D,R)=>{const t=T0();[523,659,784,1046].forEach((f,i)=>osc(R,t+i*.07,.32,'triangle',f,f,.085,{vib:6}));osc(R,t+.28,.7,'sine',2093,2093,.035)},
 dolor:(D,R)=>{const t=T0();osc(D,t,.22,'sawtooth',240*var1(),90,.1,{filt:1300,filt2:300});ruido(D,t,.08,.06,{f:2000,f2:400})},
 escudo:(D,R)=>{const t=T0();osc(R,t,.26,'sine',500,1500,.1,{vib:18,vibP:.03,vibD:.02});osc(R,t,.26,'triangle',750,2250,.035)},
 alarma:(D,R)=>{const t=T0();for(let i=0;i<2;i++){osc(D,t+i*.24,.11,'square',760,760,.04,{filt:2200});osc(D,t+i*.24+.12,.11,'square',560,560,.04,{filt:2200})}},
 click:(D,R)=>{const t=T0();osc(D,t,.035,'triangle',1150,820,.045)},
 compra:(D,R)=>{const t=T0();ruido(D,t,.03,.05,{ft:'highpass',f:4200,f2:3000});osc(R,t,.06,'square',900,900,.035,{filt:3000});osc(R,t+.06,.18,'triangle',1350,1350,.07)},
 error:(D,R)=>{const t=T0();osc(D,t,.17,'square',200,150,.055,{filt:900});osc(D,t,.17,'square',207,155,.04,{filt:900})},
 salto:(D,R)=>{const t=T0();osc(R,t,.75,'sawtooth',70,1400,.07,{filt:380,filt2:5200});ruido(D,t,.75,.06,{ft:'bandpass',f:300,f2:4200,q:2,a:.35})},
 puerta:(D,R)=>{const t=T0();ruido(R,t,.36,.09,{ft:'bandpass',f:1300,f2:300,q:1.2,a:.03});osc(D,t+.26,.12,'square',92,60,.08,{filt:600})},
 jefe:(D,R)=>{const t=T0();for(const d of[0,.55]){osc(R,t+d,.5,'sawtooth',110,104,.085,{filt:750,a:.05});osc(R,t+d,.5,'sawtooth',165,156,.055,{filt:750,a:.05})}},
 victoria:(D,R)=>{const t=T0();[523,659,784].forEach((f,i)=>osc(R,t+i*.12,.22,'triangle',f,f,.1));[523,659,784,1046].forEach(f=>osc(R,t+.4,1.3,'triangle',f,f,.055,{vib:5,a:.02}))},
 derrota:(D,R)=>{const t=T0();[392,311,262,196].forEach((f,i)=>osc(R,t+i*.2,.36,'triangle',f,f*.97,.1));osc(R,t+.8,1.7,'sawtooth',98,92,.06,{filt:500})}};
/* efectos de combate: armas, enemigos, golpes, muertes por familia y botín */
Object.assign(SFX,{
 /* armas del capitán */
 pistola:(D,R)=>{const t=T0(),f=1400*var1(.1);osc(D,t,.065,'square',f,f*.35,.03,{filt:4200});osc(D,t,.05,'sine',f/2,f/5,.03)},
 rifle:(D,R)=>{const t=T0();ruido(R,t,.05,.07,{ft:'highpass',f:2600});osc(D,t,.11,'sawtooth',950*var1(),210,.04,{filt:3200,filt2:700});osc(D,t,.09,'sine',125,55,.07)},
 tajo:(D,R)=>{const t=T0();ruido(D,t,.15,.1,{ft:'bandpass',f:1400*var1(.2),f2:5200,q:1.6,a:.03});osc(R,t+.04,.18,'triangle',2400*var1(.08),2380,.011);osc(R,t+.04,.16,'triangle',3610*var1(.08),3590,.008)},
 llamas:(D,R)=>{const t=T0();ruido(D,t,.22,.05,{f:950*var1(.2),f2:420,a:.03});ruido(D,t+.02,.03,.025,{ft:'highpass',f:3500})},
 lanzar:(D,R)=>{const t=T0();osc(D,t,.09,'sine',230,105,.09);ruido(D,t,.02,.04,{ft:'highpass',f:2000})},
 arco:(D,R)=>{const t=T0();osc(D,t,.13,'sawtooth',1900*var1(.1),2900,.03,{filt:5000,vib:55,vibP:.12,vibD:.005});ruido(R,t,.11,.045,{ft:'bandpass',f:3200,q:2})},
 filo:(D,R)=>{const t=T0();osc(D,t,.045,'triangle',3100*var1(.15),2500,.018);ruido(D,t,.02,.02,{ft:'highpass',f:5000})},
 minaPon:(D,R)=>{const t=T0();osc(D,t,.035,'square',1800,1800,.022,{filt:4000});osc(D,t+.07,.035,'square',2400,2400,.018,{filt:4000})},
 hacha:(D,R)=>{const t=T0();osc(D,t,.28,'sawtooth',190,140,.03,{filt:900,vib:16,vibP:.25,vibD:.01});ruido(D,t,.22,.05,{ft:'bandpass',f:900,f2:2200,q:1.3,a:.04})},
 latigo:(D,R)=>{const t=T0();ruido(D,t,.05,.07,{ft:'highpass',f:2600,a:.002});osc(D,t+.03,.09,'sawtooth',2400*var1(.08),700,.03,{filt:5200});osc(R,t,.16,'suave',900,1900,.02)},
 dardo:(D,R)=>{const t=T0();ruido(D,t,.05,.05,{ft:'bandpass',f:3800,q:2,a:.002});osc(D,t,.05,'square',1400*var1(.1),900,.012,{filt:3000})},
 haz:(D,R)=>{const t=T0();osc(D,t,.13,'sawtooth',220*var1(.04),226,.012,{filt:1600,vib:28,vibP:.12,vibD:.01});osc(D,t,.13,'sine',880,884,.008)},
 singu:(D,R)=>{const t=T0();osc(R,t,.6,'sine',260,40,.12);osc(D,t,.5,'suave',60,30,.07);ruido(R,t,.5,.03,{f:300,f2:80})},
 pulso:(D,R)=>{const t=T0();osc(R,t,.38,'sine',95,44,.15);osc(R,t,.22,'suave',420,190,.045);ruido(D,t,.18,.04,{f:600,f2:150})},
 arpon:(D,R)=>{const t=T0();ruido(D,t,.16,.07,{ft:'bandpass',f:2200,f2:600,q:1.4,a:.01});for(let k=0;k<4;k++)osc(D,t+.03+k*.032,.03,'square',k%2?1150:900,k%2?1100:860,.018,{filt:3000})},
 vapor:(D,R)=>{const t=T0();ruido(R,t,.32,.08,{ft:'highpass',f:3200,f2:1400,a:.01});osc(D,t,.11,'sine',140,50,.11)},
 /* armas de la nave */
 canon:(D,R)=>{const t=T0();osc(D,t,.15,'sawtooth',620*var1(.08),150,.045,{filt:2600,filt2:600});osc(D,t,.13,'sine',150,58,.08)},
 torretaN:(D,R)=>{const t=T0();osc(D,t,.05,'square',1650*var1(.1),900,.022,{filt:3600})},
 caza:(D,R)=>{const t=T0();osc(D,t,.045,'triangle',2300*var1(.15),1250,.02)},
 misiles:(D,R)=>{const t=T0();ruido(R,t,.55,.07,{ft:'bandpass',f:380,f2:2600,q:1.2,a:.06});osc(D,t,.45,'sawtooth',210,820,.022,{filt:1600});for(let k=0;k<4;k++)ruido(D,t+k*.06,.04,.04,{ft:'highpass',f:2400})},
 /* disparos enemigos: más graves y apagados que los tuyos, para distinguirlos */
 enBala:(D,R)=>{const t=T0();osc(D,t,.075,'square',540*var1(.12),260,.026,{filt:1800})},
 enLaser:(D,R)=>{const t=T0();osc(D,t,.13,'sawtooth',1050*var1(.08),600,.026,{filt:2500})},
 enFuego:(D,R)=>{const t=T0();ruido(D,t,.13,.04,{f:1200,f2:420,a:.015})},
 enAcido:(D,R)=>{const t=T0();ruido(D,t,.09,.05,{ft:'bandpass',f:1100,f2:2600,q:3});osc(D,t,.07,'sine',300,520,.03)},
 enHielo:(D,R)=>{const t=T0();osc(R,t,.16,'triangle',2650*var1(.06),1800,.026);ruido(R,t,.1,.018,{ft:'highpass',f:6200})},
 /* acciones enemigas */
 apunta:(D,R)=>{const t=T0();osc(D,t,.5,'sine',1900,2600,.012,{a:.05})},
 excava:(D,R)=>{const t=T0();ruido(R,t,.6,.06,{f:300,f2:120,a:.1,marron:1});for(let k=0;k<4;k++)ruido(D,t+k*.1,.05,.03,{ft:'bandpass',f:600,q:2})},
 emerge:(D,R)=>{const t=T0();ruido(R,t,.35,.12,{f:1400,f2:150});osc(D,t,.25,'sine',120,45,.12);for(let k=0;k<5;k++)ruido(D,t+.05+k*.04,.03,.03,{ft:'highpass',f:2500})},
 kami:(D,R)=>{const t=T0();for(const[d,f]of[[0,1300],[.2,1500],[.33,1700],[.42,1900],[.5,2100]])osc(D,t+d,.035,'square',f,f,.022,{filt:4000})},
 cura:(D,R)=>{const t=T0();[660,880,1320].forEach((f,k)=>osc(R,t+k*.05,.28,'triangle',f,f*1.02,.022,{a:.02}))},
 carga:(D,R)=>{const t=T0();osc(R,t,.55,'sawtooth',80,210,.06,{filt:300,filt2:1600});ruido(D,t,.5,.035,{f:300,f2:1800,a:.3})},
 /* golpes según lo que recibe: carne, quitina o metal */
 golpeH:(D,R)=>{const t=T0();osc(D,t,.06,'sine',165*var1(.2),78,.05);ruido(D,t,.035,.03,{f:1500,f2:500})},
 golpeB:(D,R)=>{const t=T0();ruido(D,t,.06,.045,{ft:'bandpass',f:900*var1(.3),f2:500,q:3})},
 golpeM:(D,R)=>{const t=T0(),f=900*var1(.2);osc(D,t,.07,'triangle',f,f*.97,.022);osc(D,t,.06,'triangle',f*1.51,f*1.48,.014);ruido(D,t,.02,.025,{ft:'highpass',f:4000})},
 critico:(D,R)=>{const t=T0();osc(R,t,.07,'square',2500,1800,.024,{filt:5000});ruido(D,t,.03,.04,{ft:'highpass',f:3000})},
 /* muertes por familia */
 bajaH:(D,R)=>{const t=T0();osc(D,t,.17,'sawtooth',185*var1(.25),88,.045,{filt:900,filt2:300});osc(D,t+.03,.14,'sine',120,48,.08);ruido(D,t+.03,.1,.04,{f:900,f2:200})},
 bajaB:(D,R)=>{const t=T0();ruido(R,t,.2,.07,{ft:'bandpass',f:800*var1(.3),f2:260,q:4});osc(D,t,.11,'sine',420,120,.04);osc(D,t,.05,'triangle',2600*var1(.2),1800,.014)},
 bajaM:(D,R)=>{const t=T0();ruido(R,t,.32,.09,{f:2600,f2:180});osc(D,t,.16,'square',320*var1(.2),60,.028,{filt:1200});osc(R,t+.02,.22,'triangle',1720*var1(.1),1700,.01)},
 explosionG:(D,R)=>{const t=T0();ruido(R,t,1.4,.24,{f:1800,f2:45});osc(D,t,1.1,'sine',95,24,.32,{desliz:.8});ruido(D,t+.25,.9,.12,{f:900,f2:60,a:.05});ruido(R,t+.5,1.2,.06,{f:400,f2:50,a:.2})},
 /* botín según el material */
 chatarra:(D,R)=>{const t=T0(),f=1750*var1(.12);osc(R,t,.09,'triangle',f,f,.035);osc(R,t+.015,.08,'triangle',f*1.43,f*1.43,.02)},
 piezas:(D,R)=>{const t=T0();osc(D,t,.03,'square',1100,1100,.025,{filt:3000});osc(D,t+.045,.04,'square',1500,1500,.022,{filt:3000})},
 mineral:(D,R)=>{const t=T0();osc(R,t,.25,'sine',2093,2093,.03);osc(R,t+.03,.3,'sine',3136,3140,.02,{vib:9,vibP:.004})},
 artefacto:(D,R)=>{const t=T0();[784,988,1175,1568].forEach((f,k)=>osc(R,t+k*.06,.45,'triangle',f,f,.035,{vib:6}))},
 /* habilidades */
 embestida:(D,R)=>{const t=T0();ruido(R,t,.25,.09,{ft:'bandpass',f:500,f2:2600,q:1.3,a:.02});osc(D,t,.2,'sine',110,60,.07)},
 torbellino:(D,R)=>{const t=T0();for(let k=0;k<3;k++)ruido(R,t+k*.08,.16,.07,{ft:'bandpass',f:1200+k*700,f2:3600,q:2,a:.03})},
 humo:(D,R)=>{const t=T0();ruido(R,t,.7,.08,{ft:'highpass',f:2200,f2:900,a:.04});osc(D,t,.12,'sine',180,90,.06)},
 inyeccion:(D,R)=>{const t=T0();ruido(D,t,.12,.06,{ft:'highpass',f:3000,a:.005});osc(R,t+.1,.45,'triangle',440,880,.05,{vib:7})},
 descarga:(D,R)=>{const t=T0();ruido(R,t,.35,.09,{ft:'bandpass',f:2600,q:1.5});osc(R,t,.3,'sawtooth',220,1800,.035,{filt:4000,vib:40,vibP:.1,vibD:.01})}});
/* tiempo mínimo entre dos sonidos iguales (ms): los que se repiten mucho, más espaciados */
const TOPE={haz:115,dardo:70,llamas:110,enFuego:110,golpeH:65,golpeB:65,golpeM:65,filo:80,caza:90,torretaN:90,enBala:60,canon:70,chatarra:55,piezas:55,mineral:55,moneda:55};
/* ganancia de cada efecto para que se oigan en su sitio: peligros e impactos por encima, disparos constantes por debajo */
const GAN={pistola:1.6,arco:2.6,llamas:1.5,filo:1.8,torretaN:2.4,caza:2,enBala:1.8,enLaser:1.8,enFuego:1.8,enAcido:1.7,enHielo:1.8,golpeB:6,golpeM:2.2,golpeH:1.3,critico:1.4,bajaB:2.6,chatarra:1.3,disparo:1.5,laser:1.3,baja:1.4};
let presup=0,presupT=0;
/* sfx(nombre, x): x es la posición horizontal en pantalla; el sonido sale de ese lado */
function sfx(k,x){if(!OPC.sonido||!AC||!BUS||AC.state!=='running')return;const n=performance.now();if(ult[k]&&n-ult[k]<(TOPE[k]||45))return;
 /* no más de 12 efectos cada 100 ms: en los momentos caóticos el móvil no se ahoga */
 if(n-presupT>100){presupT=n;presup=0}if(++presup>12&&!['explosionG','jefe','nivel','victoria','derrota','dolor','escudo'].includes(k))return;ult[k]=n;
 try{const[D,R,lim]=salidaSfx(k,x);SFX[k]&&SFX[k](D,R);if(lim)setTimeout(lim,3000)}catch(e){}}
/* salida de un efecto: ganancia propia y posición en el estéreo; la sala recibe la misma ganancia */
function salidaSfx(k,x){if(!GAN[k]&&(x==null||!AC.createStereoPanner))return[BUS.sfx,[BUS.sfx,BUS.sala],null];
 let dest=BUS.sfx;const nodos=[];if(x!=null&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=Math.max(-.75,Math.min(.75,(x/CW-.5)*1.4));p.connect(BUS.sfx);dest=p;nodos.push(p)}
 const g=AC.createGain(),gs=AC.createGain();g.gain.value=gs.gain.value=GAN[k]||1;g.connect(dest);gs.connect(BUS.sala);nodos.push(g,gs);
 return[g,[g,gs],()=>{for(const n of nodos)try{n.disconnect()}catch(e){}}]}
/* familia de un enemigo para elegir sus sonidos */
function familiaEn(e){const k=e.k;if(['bug','larva','nodriza','reina','escarcha','escupidor','excavador'].includes(k))return'B';if(e.E.nave||['dron','torreta','mina','kami','minador','centinela','acorazado'].includes(k)||(C&&C.ship))return'M';return'H'}
/* disparo enemigo: el sonido sale del color y tipo del proyectil */
function sfxDisparoEn(x,col,o){sfx(o&&o.frio?'enHielo':col==='#5ce1ff'?'enLaser':col==='#ff9a3c'?'enFuego':col==='#9fff6a'?'enAcido':'enBala',x)}


/* ---------- música (synthwave por capas) ---------- */
const ESCALAS={eolico:[0,2,3,5,7,8,10],dorico:[0,2,3,5,7,9,10],frigio:[0,1,3,5,7,8,10],armonica:[0,2,3,5,7,8,11],frigdom:[0,1,4,5,7,8,10]};
const mf=n=>440*Math.pow(2,(n-69)/12);
/* melodías escritas a mano en grados de la escala: «grado:duración en semicorcheas», compases separados por «|» */
const MELOS={
 titulo:'4:8 2:4 0:4|1:8 2:8|5:8 4:4 2:4|4:16|4:8 6:4 7:4|6:8 4:8|8:8 7:4 6:4|4:16',
 mapa1:'4:6 3:2 2:4 0:4|2:4 3:4 4:8|5:6 4:2 3:4 5:4|6:8 5:4 3:4|7:6 6:2 4:4 2:4|4:12 .:4|6:4 4:4 2:4 1:4|0:12 .:4',
 mapa2:'4:8 3:4 4:4|0:16|5:8 4:4 1:4|2:16|7:8 5:4 4:4|2:12 .:4|1:8 0:4 -1:4|0:16',
 mapa3:'0:4 2:4 4:6 4:2|5:4 4:4 2:8|7:6 5:2 4:4 2:4|4:12 .:4|3:4 5:4 7:6 8:2|7:8 5:8|6:4 4:4 6:4 8:4|6:12 .:4',
 combate1:'4:3 4:3 3:2 4:4 7:4|5:3 5:3 4:2 3:4 5:4|4:3 4:3 3:2 4:2 7:2 9:4|8:4 7:4 6:4 4:4',
 combate2:'0:2 4:2 7:2 4:2 9:4 7:4|8:2 5:2 3:2 5:2 8:4 9:4|9:4 7:4 5:4 4:4|4:6 3:2 1:4 0:4',
 mapa4:'0:8 2:4 4:4|5:12 4:4|3:8 2:4 0:4|2:12 .:4|4:8 5:4 7:4|9:12 7:4|5:8 4:4 2:4|0:12 .:4',
 mapa5:'0:8 4:8|3:8 2:8|0:4 2:4 4:8|5:12 .:4|4:8 2:8|3:8 1:8|0:8 4:4 2:4|0:12 .:4',
 combate5:'0:4 0:2 2:2 4:4 2:4|3:4 3:2 4:2 5:4 4:4|0:4 4:2 5:2 7:4 5:4|4:4 3:4 2:4 0:4',
 mapa6:'0:4 2:4 4:4 7:4|6:8 4:8|5:4 4:4 2:4 4:4|0:12 .:4|2:4 4:4 5:4 7:4|9:8 7:8|5:4 4:4 2:4 1:4|0:12 .:4',
 combate6:'0:2 2:2 4:2 7:2 4:4 2:4|6:2 4:2 2:2 4:2 6:8|5:2 7:2 9:2 7:2 5:4 4:4|2:4 4:4 1:4 0:4',
 mapa7:'0:16|1:12 .:4|0:8 4:8|3:12 .:4|0:16|5:12 .:4|4:8 1:8|0:12 .:4',
 combate7:'0:4 1:4 0:4 4:4|3:4 1:4 0:8|0:4 1:4 3:4 5:4|4:8 1:4 0:4',
 combate4:'0:3 0:3 2:2 4:4 5:4|7:3 5:3 4:2 2:4 0:4|0:3 0:3 2:2 4:2 7:2 9:4|7:4 5:4 4:4 2:4',
 combate3:'0:2 0:2 2:2 4:4 7:4 4:2|5:2 5:2 7:2 9:4 7:4 5:2|3:2 3:2 5:2 7:4 8:4 7:2|6:4 8:4 11:4 6:4',
 jefe:'0:3 1:3 2:2 4:4 1:4|5:3 3:3 1:2 0:8|7:3 8:3 9:2 11:4 8:4|6:4 5:4 3:4 1:4',
 /* prólogo: frases sueltas y tensas, con silencios */
 prologo:'.:16|.:16|4:8 3:4 1:4|0:16|.:16|.:16|5:6 4:2 1:8|0:12 .:4',
 /* el Arca: una sola voz, lenta, que sube y se queda */
 arca:'0:8 2:8|4:12 .:4|5:8 4:8|2:16|0:8 2:8|4:8 7:8|6:8 4:8|4:16'};
/* sectores: Kessa (re dórico, chatarreros), Velo (mi frigio, niebla y algo vivo), Frontera (do menor armónica, marcial) */
const SECT_MUS=[{raiz:38,modo:'dorico',prog:[0,3,0,6],bpm:92,bpmC:120},{raiz:40,modo:'frigio',prog:[0,1,5,0],bpm:80,bpmC:112},{raiz:36,modo:'armonica',prog:[0,5,3,4],bpm:96,bpmC:126},
 /* 4: la Corriente de los Ecos (ruta del Leviatán): do# eólico, lento y frío */{raiz:37,modo:'eolico',prog:[0,5,3,6],bpm:72,bpmC:108},
 /* 5: el Santuario de los Cantores: fa dórico, solemne como un coro */{raiz:41,modo:'dorico',prog:[0,3,4,0],bpm:66,bpmC:104},
 /* 6: la Migración: mi bemol eólico, amplio y en marcha */{raiz:39,modo:'eolico',prog:[0,6,5,4],bpm:84,bpmC:118},
 /* 7: el Cementerio: do frigio, casi quieto */{raiz:36,modo:'frigio',prog:[0,1,0,5],bpm:58,bpmC:100}];
function leerMelodia(txt){const out=[];let st=0;for(const bar of txt.split('|')){let b=0;for(const tk of bar.trim().split(/\s+/)){const[d,l]=tk.split(':');const n=+l||1;if(d!=='.')out.push([st+b,+d,n]);b+=n}st+=16}return out}
/* el número del final es el estilo de música (los de las campañas nuevas pasan de 9); sin melodía propia, usa la de un estilo de siempre */
const melo=(k,s)=>MELOS[k+s]||MELOS[k+((s-1)%7+1)];
function temaDe(id){const n=+((id.match(/\d+$/)||['1'])[0]),s=SECT_MUS[n-1]?n:1,B=SECT_MUS[s-1];
 const base=id==='prologo'?{tipo:'cine',raiz:38,modo:'frigio',prog:[0,1,0,5],cpa:2,bpm:98,mel:MELOS.prologo}
  /* el tema del Arca (cinemáticas E1 a E5): re dórico, solemne y sin amenaza */
  :id==='arca'?{tipo:'cine',calma:1,raiz:38,modo:'dorico',prog:[0,3,5,4],cpa:2,bpm:66,mel:MELOS.arca}
  :id==='titulo'?{tipo:'titulo',raiz:45,modo:'eolico',prog:[0,5,2,6],cpa:2,bpm:84,mel:MELOS.titulo}
  :id.startsWith('mapa')?{tipo:'mapa',raiz:B.raiz,modo:B.modo,prog:B.prog,cpa:2,bpm:B.bpm,mel:melo('mapa',s)}
  :id.startsWith('combate')?{tipo:'combate',raiz:B.raiz,modo:B.modo,prog:B.prog,cpa:1,bpm:B.bpmC,mel:melo('combate',s)}
  :{tipo:'jefe',raiz:B.raiz,modo:'frigdom',prog:[0,1,0,6],cpa:1,bpm:138,mel:MELOS.jefe};
 const M={id,...base,E:ESCALAS[base.modo]};M.L=M.prog.length*M.cpa*16;M.melo={};for(const[st,d,n]of leerMelodia(M.mel))if(st<M.L)M.melo[st]=[d,n];return M}
const gradoMidi=(M,d,oct)=>M.raiz+oct+M.E[((d%7)+7)%7]+12*Math.floor(d/7);
/* acorde de séptima sobre el grado c (el sonido típico de los fondos synthwave) */
const acorde=(M,c)=>[0,2,4,6].map(k=>gradoMidi(M,c+k,12));

/* ---------- interpretación «humana» ----------
   - nada cae exactamente en la rejilla: pequeños adelantos y retrasos, y un poco de swing en las semicorcheas
   - cada golpe y cada nota tiene su fuerza (acentos en los tiempos fuertes y variación)
   - los acordes se enlazan por la nota más cercana en lugar de saltar todos en paralelo
   - las repeticiones cambian: adornos en la melodía, otro dibujo de arpegio, notas de paso en el bajo, redobles distintos
   - los osciladores derivan unos centésimos, como un sintetizador analógico */
const humo=ms=>(Math.random()-.5)*2*ms/1000;
const vari=(v,k=.15)=>v*(1-k/2+Math.random()*k);
/* azar repetible: la misma vuelta y compás dan la misma decisión (los adornos no cambian al azar cada vez) */
function dado(a,b,c=0){let h=(Math.imul(a+1,2654435761)^Math.imul(b+7,40503)^Math.imul(c+3,9973))>>>0;h^=h>>>15;h=Math.imul(h,2246822519)>>>0;h^=h>>>13;return(h>>>0)/4294967296}
const deriva=()=>(Math.random()-.5)*10;
/* coloca cada nota del acorde en la octava más cercana a un centro fijo: los acordes se enlazan sin saltos */
function voces(M,c,centro){return acorde(M,c).map(n=>{while(n<centro-6)n+=12;while(n>centro+6)n-=12;return n}).sort((x,y)=>x-y)}

/* instrumentos */
function padI(ch,t,D,notas,vol){const a=AC,fl=a.createBiquadFilter(),g=a.createGain();fl.type='lowpass';fl.Q.value=.6;fl.frequency.setValueAtTime(550,t);fl.frequency.linearRampToValueAtTime(1300+Math.random()*400,t+D*.55);fl.frequency.linearRampToValueAtTime(650,t+D+.4);
 fl.connect(g);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(1.4,D*.4));g.gain.setValueAtTime(vol,t+D*.82);g.gain.linearRampToValueAtTime(.0001,t+D+.8);conecta(g,[ch.duck,ch.rev]);
 /* deriva lenta común: el acorde «respira» */
 const l=a.createOscillator(),lg=a.createGain();l.frequency.value=.12+Math.random()*.1;lg.gain.value=5;l.connect(lg);l.start(t);l.stop(t+D+.9);
 notas.forEach((n,k)=>{const t0=t+k*.018+Math.random()*.02;for(const det of[-8,8]){const o=a.createOscillator(),p=BUS.pan(det<0?-.5:.5);o.setPeriodicWave(ONDAS.calida);o.frequency.value=mf(n);o.detune.value=det+deriva();lg.connect(o.detune);o.connect(p);p.connect(fl);o.start(t0);o.stop(t+D+.9)}})}
function bajoI(ch,t,dur,n,vol,duro){const f=mf(n);osc(ch.duck,t,dur,duro?'calida':'suave',f,f,vol,{filt:duro?850:480,filt2:duro?170:150,a:.006,det:deriva()});osc(ch.duck,t,dur,'sine',f>90?f/2:f,f>90?f/2:f,vol*.65,{a:.006})}
function arpI(ch,t,dur,n,vol,corte){const f=mf(n);osc([ch.seco,ch.eco],t,dur,'pulso',f,f,vol,{filt:corte,filt2:corte*.45,a:.004,det:deriva()})}
function contraI(ch,t,dur,n,vol){const f=mf(n);osc([ch.seco,ch.eco,ch.rev],t,dur,'suave',f,f,vol,{a:.012,filt:1600,filt2:600,det:deriva()})}
/* voz solista: dos osciladores cálidos, filtro que se abre al atacar y se cierra después, vibrato que llega tarde
   y solo en notas largas; el ligado (portamento) solo entre notas pegadas y cercanas */
function leadI(ch,t,dur,n,vol,lig){const f=mf(n),a=AC,g=a.createGain(),fl=a.createBiquadFilter(),largo=dur>.35;fl.type='lowpass';fl.Q.value=1.1;
 fl.frequency.setValueAtTime(lig?2000:3200,t);fl.frequency.exponentialRampToValueAtTime(1700,t+Math.min(.5,dur));fl.connect(g);
 const at=lig?.025:largo?.05:.012;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+at);g.gain.setValueAtTime(vol*(largo?.8:.9),t+Math.max(at+.01,dur*.6));
 g.gain.linearRampToValueAtTime(vol*(largo?.62:.8),t+dur);g.gain.exponentialRampToValueAtTime(.0001,t+dur+(largo?.22:.09));conecta(g,[ch.seco,ch.rev,ch.eco]);
 const f0=lig&&MUS.ultLead?MUS.ultLead:f;MUS.ultLead=f;
 for(const det of[-5,5]){const o=a.createOscillator();o.setPeriodicWave(ONDAS.calida);o.frequency.setValueAtTime(f0,t);if(f0!==f)o.frequency.exponentialRampToValueAtTime(f,t+.07);o.detune.value=det+deriva();
  if(largo){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=4.6+Math.random()*1.2;const d0=t+.18+Math.random()*.12;lg.gain.setValueAtTime(0,t);lg.gain.setValueAtTime(0,d0);lg.gain.linearRampToValueAtTime(f*.011,Math.max(d0+.05,t+dur));l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+dur+.3)}
  o.connect(fl);o.start(t);o.stop(t+dur+.3)}}
function bombo(ch,t,v,d16){osc(ch.seco,t,.32,'sine',118+Math.random()*10,42,v,{desliz:.1});ruido(ch.seco,t,.012,v*.25,{ft:'highpass',f:2500});
 /* bombeo: los fondos y el bajo bajan un instante con cada bombo */
 const g=ch.duck.gain;if(g.cancelAndHoldAtTime)g.cancelAndHoldAtTime(t);else g.cancelScheduledValues(t);g.linearRampToValueAtTime(.35,t+.012);g.linearRampToValueAtTime(1,t+d16*3.2)}
function caja(ch,t,v){ruido([ch.seco,ch.rev,ch.rev],t,.2+Math.random()*.04,v,{ft:'bandpass',f:1600+Math.random()*300,q:.7});osc(ch.seco,t,.09,'triangle',205+Math.random()*12,150,v*.7)}
const plato=(ch,t,v,abierto)=>ruido(ch.seco,t,abierto?.2+Math.random()*.06:.03+Math.random()*.012,v,{ft:'highpass',f:abierto?5800:7000+Math.random()*1500});
const platoC=(ch,t,v)=>{ruido([ch.seco,ch.rev],t,1.8,v*.8,{ft:'bandpass',f:6500,f2:4000,q:.5,a:.006});ruido(ch.rev,t,2.2,v*.5,{ft:'highpass',f:3000,a:.02})};
const tom=(ch,t,f,v)=>osc([ch.seco,ch.rev],t,.28,'sine',f,f*.55,v);

/* ritmos por tipo de tema: a = bajo, k = bombo, s = caja, h = plato cerrado, o = plato abierto */
const RIT={
 titulo:{a:'x.......x..x....',k:'',s:'',h:'',o:''},
 mapa:{a:'x..x..x.x..x..x.',k:'x.......x.......',s:'........x.......',h:'..x...x...x...x.',o:'..............x.'},
 combate:{a:'x.o.x.o.x.o.x.oo',k:'x...x...x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',o:'..x...x...x...x.'},
 cine:{a:'x.......x.......',k:'x.......x..x....',s:'....x.......x...',h:'..x...x...x...x.',o:'..x...x...x...x.'},
 jefe:{a:'x.xxx.xxx.xxx.xo',k:'x...x...x...x.x.',s:'....x.......x..x',h:'xxxxxxxxxxxxxxxx',o:'..x...x...x...x.'}};
/* dibujos de arpegio (posiciones dentro del acorde): cambian de una vuelta a otra */
const ARPS=[[0,1,2,3,2,1,0,2],[0,2,1,3,0,2,1,3],[3,2,1,0,1,2,3,1],[0,1,3,2,1,3,2,0]];
/* fuerza de cada semicorchea del compás: tiempos fuertes, contratiempos y el resto */
const ACENTO=[1,.55,.75,.6,.92,.55,.75,.62,.96,.55,.75,.6,.9,.55,.78,.66];
/* mezcla de cada tipo de tema */
const MEZ={cine:{pad:.07,ba:.085,ar:.016,le:.04,co:0},titulo:{pad:.075,ba:.085,ar:.02,le:.045,co:.035},mapa:{pad:.065,ba:.075,ar:.019,le:.04,co:.03},combate:{pad:.06,ba:.095,ar:.019,le:.042,co:0},jefe:{pad:.06,ba:.095,ar:.017,le:.045,co:0}};

/* música de la cinemática: nada de sintetizadores del menú; dron grave, campanas lejanas, latido, cuerdas en staccato y tambores de guerra */
function tocarCine(M,p,t,ch){if(p%16===0)MUS.int=MUS.intObj;const s=p%M.L,i=s%16,d16=60/M.bpm/4,I=MUS.int,ci=Math.floor(s/(16*M.cpa)),A=acorde(M,M.prog[ci]),raiz=A[0]-12,ini=s%(16*M.cpa)===0;
 /* dron grave y aire: siempre */
 if(ini){const D=16*M.cpa*d16;for(const[n,v,tp,fc]of[[raiz-12,.045,'suave',380],[raiz-5,.025,'suave',420],[A[2]+12,.01,'calida',1100]]){const a=AC,fl=a.createBiquadFilter(),g=a.createGain(),o=a.createOscillator();
   if(ONDAS[tp])o.setPeriodicWave(ONDAS[tp]);o.frequency.value=mf(n);o.detune.value=deriva();fl.type='lowpass';fl.frequency.value=fc;o.connect(fl);fl.connect(g);
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+D*.4);g.gain.setValueAtTime(v,t+D*.8);g.gain.linearRampToValueAtTime(.0001,t+D+.8);conecta(g,[ch.seco,ch.rev]);o.start(t);o.stop(t+D+.9)}
  /* campana lejana al cambiar de acorde */
  const fb=mf(A[1]+24);osc([ch.rev,ch.eco],t+.05,2.6,'sine',fb,fb,.018,{a:.004});osc(ch.rev,t+.05,1.4,'triangle',fb*2.76,fb*2.76,.006,{a:.004})}
 /* latido: lub-dub una vez por compás (dos en tensión) */
 if(!M.calma&&I>=1&&(i===0||i===3||(I>=2&&(i===8||i===11)))){osc(ch.seco,t,.26,'sine',i%8===0?72:64,44,i%8===0?.2:.14,{desliz:.12})}
 /* tema en calma (el Arca): en lugar de la amenaza, un arpegio de quintas con mucha sala y, en el clímax, timbal y la melodía doblada */
 if(M.calma){if(I>=2&&(i===0||i===8))[A[0],A[2],A[1]+12].forEach((n,k)=>{const fq=mf(n);osc([ch.seco,ch.rev],t+k*d16*2+humo(8),d16*7,'suave',fq,fq,.02,{a:.2,filt:1600})});
  if(I>=3&&i===0){const fq=mf(raiz);osc([ch.seco,ch.rev],t,1.3,'sine',fq*1.5,fq,.2,{desliz:.3});ruido(ch.rev,t,.5,.03,{f:260,f2:90})}
  const m2=M.melo[s];if(m2&&I>=3){const fq=mf(gradoMidi(M,m2[0],24));osc([ch.rev,ch.eco],t+humo(10),m2[1]*d16*1.1,'suave',fq,fq,.014,{a:.2,filt:2400})}}
 /* cuerdas graves en staccato con el semitono del modo frigio: la amenaza */
 if(!M.calma&&I>=2&&i%2===0){const n=raiz+12+[0,0,1,0,0,0,1,3][(i/2)%8],fq=mf(n);osc(ch.duck,t,d16*1.3,'calida',fq,fq,.055,{filt:900,filt2:350,a:.008,det:deriva()})}
 /* tambores de guerra en la huida */
 if(!M.calma&&I>=3){if('x..x..x.x..x..x.'[i]==='x'){osc([ch.seco,ch.rev],t,.38,'sine',112,52,.32,{desliz:.2});ruido(ch.seco,t,.12,.09,{ft:'bandpass',f:220,q:1.2})}
  if(i===0&&Math.floor(s/16)%2===0){osc([ch.seco,ch.rev],t,.9,'sine',60,34,.38,{desliz:.5});ruido(ch.rev,t,.6,.05,{f:300,f2:80})}}
 /* melodía de viento, lenta y con mucha sala */
 const m=M.melo[s];if(m&&I>=1){const fq=mf(gradoMidi(M,m[0],12));osc([ch.seco,ch.rev,ch.eco],t+humo(10),m[1]*d16*1.1,'suave',fq,fq,.03,{a:.12,vib:4.6,vibP:.006,vibD:.3,filt:1800})}}
function tocarPaso(M,p,t0,ch){if(M.tipo==='cine'){tocarCine(M,p,t0,ch);return}const s=p%M.L,i=s%16,d16=60/M.bpm/4,vuelta=Math.floor(p/M.L),X=MEZ[M.tipo],R=RIT[M.tipo],bar=Math.floor(s/16),frase=Math.floor(p/16);
 const lento=M.tipo==='titulo'||M.tipo==='mapa',sw=(i%2?(lento?.14:.07)*d16:0),t=t0+sw;
 if(i===0){if(MUS.intObj>MUS.int&&MUS.intObj>=2)platoC(ch,t,.055);else if(MUS.int>=2&&frase%4===0&&MUS.relleno&&dado(vuelta,bar,1)<.6)platoC(ch,t,.04);MUS.relleno=0;MUS.int=MUS.intObj;MUS.trans=MUS.transObj}
 const I=MUS.int,tr=MUS.trans,ci=Math.floor(s/(16*M.cpa)),cA=M.prog[ci],A=acorde(M,cA).map(n=>n+tr),finAc=(s+1)%(16*M.cpa)===0||(s+2)%(16*M.cpa)===0;
 /* fondo: siempre, con las voces enlazadas */
 if(s%(16*M.cpa)===0)padI(ch,t0+humo(8),16*M.cpa*d16,voces(M,cA,M.raiz+19).map(n=>n+tr),vari(X.pad,.1));
 /* arpegio: siempre; a intensidad 3 pasa a semicorcheas. El filtro sube y baja despacio en lugar de reiniciarse */
 const rapido=I>=3,seq=ARPS[(vuelta+(M.tipo==='combate'?bar>>1:0))%ARPS.length];
 if(rapido||i%2===0){const k=rapido?i%8:(i/2)%8,n=A[seq[k]]+12,fase=p/(16*4)*Math.PI*2,corte=1250+750*Math.sin(fase)+(I>=2?500:0);
  arpI(ch,t+humo(4),d16*(rapido?.85:1.5+Math.random()*.4),n,vari(X.ar*(I===0?.7:1)*(.75+.35*ACENTO[i])),corte)}
 /* bajo: desde intensidad 1; antes de cambiar de acorde, a veces una nota de paso hacia el siguiente */
 const b=R.a[i];if(I>=1&&b!=='.'){let n=A[0]-12+(b==='o'?12:0);
  if(finAc&&b!=='o'&&dado(vuelta,ci,2)<.55){const sig=M.prog[(ci+1)%M.prog.length],dir=dado(vuelta,ci,3)<.5?-1:1;n=gradoMidi(M,sig+dir,0)+tr;while(n>A[0]-6)n-=12;while(n<A[0]-19)n+=12}
  const corto=M.tipo==='combate'||M.tipo==='jefe';bajoI(ch,t+humo(3),d16*(corto?.75+Math.random()*.15:1.6),n,vari(X.ba*ACENTO[i],.12),corto)}
 if(I>=1&&R.h[i]==='x'&&!(I>=3&&R.o[i]==='x'))plato(ch,t+humo(5),vari(.03*ACENTO[i],.3));
 /* batería: desde intensidad 2, con notas fantasma en la caja y algún bombo de más */
 if(I>=2){if(R.k[i]==='x'||(M.tipo!=='mapa'&&i===10&&dado(frase,i,4)<.25))bombo(ch,t0+humo(3),vari(.26,.08),d16);
  if(R.s[i]==='x')caja(ch,t0+humo(4),vari(.1,.1));else if((i===7||i===10||i===15)&&dado(frase,i,5)<.22)caja(ch,t+humo(4),.022)}
 if(I>=3&&R.o[i]==='x')plato(ch,t+humo(5),vari(.03,.25),true);
 /* redobles al final de cada frase de cuatro compases, distintos cada vez */
 if(I>=2&&frase%4===3&&i>=12){MUS.relleno=1;const tipo=dado(Math.floor(frase/4),0,6)*3|0,j=i-12;
  if(tipo===0)caja(ch,t0+humo(3),.03+j*.022);else if(tipo===1)tom(ch,t0+humo(3),[220,190,160,128][j],.06+j*.012);else if(j===2)plato(ch,t,.04,true)}
 /* melodía. Título siempre; mapa en vueltas alternas; combate desde 2 (alternas) y siempre en 3; jefe siempre */
 const toca=M.tipo==='titulo'||M.tipo==='jefe'||(M.tipo==='cine'&&I>=1)||(M.tipo==='mapa'&&I>=1&&vuelta%2===0)||(M.tipo==='combate'&&(I>=3||(I>=2&&vuelta%2===1)));
 const m=M.melo[s];
 if(m&&toca){const vez=M.tipo==='mapa'?vuelta>>1:vuelta,[d,len]=m,prev=MUS.prevMel;
  let nota=gradoMidi(M,d,24)+tr;const pegada=prev&&prev.fin===s,cerca=pegada&&Math.abs(nota-prev.n)<=2&&dado(vez,s,7)<.45;
  const fuerza=vari(X.le*(.82+.2*ACENTO[i]),.1),dur=len*d16*(M.melo[s+len]?.97:.85),tt=t+humo(lento?9:5)+(lento?.006:0);
  /* adornos en las repeticiones: apoyatura desde la nota de arriba, o nota partida con bordadura */
  const adorno=vez%2===1&&len>=4?dado(vez,s,8):1;
  if(adorno<.3){const ap=gradoMidi(M,d+1,24)+tr;leadI(ch,tt,d16*.55,ap,fuerza*.85,false);leadI(ch,tt+d16*.5,dur-d16*.5,nota,fuerza,true)}
  else if(adorno<.5&&len>=6){const h=Math.floor(len/2);leadI(ch,tt,h*d16*.97,nota,fuerza,cerca);leadI(ch,tt+h*d16,(len-h-1)*d16,gradoMidi(M,d-1,24)+tr,fuerza*.8,true);leadI(ch,tt+(len-1)*d16,d16*.95,nota,fuerza*.85,true)}
  else leadI(ch,tt,dur,nota,fuerza,cerca);
  /* en el clímax, la melodía doblada una octava por debajo */
  if(I>=3&&M.tipo!=='titulo')leadI(ch,tt+.004,dur,nota-12,fuerza*.45,false);
  MUS.prevMel={n:nota,fin:s+len}}
 /* contramelodía suave en las vueltas del mapa y del título sin melodía principal */
 if(X.co&&!toca&&I>=1&&(i===0||i===6||i===10)&&dado(vuelta,s,9)<.7){const k=[0,2,1,3][(bar+i)%4],n=(k===3?A[0]+12:A[k]);contraI(ch,t+humo(10),d16*(i===0?5:3),n,vari(X.co,.2))}
 /* latido con poca vida */
 if(MUS.peligro&&(i===0||i===3||i===8||i===11))osc(ch.seco,t0,.18,'sine',62,40,i%8===0?.16:.1)}

function ponMusica(id,forzar){MUS.deseado=id;if(!AC||!BUS||(MUS.id===id&&!forzar))return;MUS.id=id;const t=AC.currentTime;
 if(MUS.canal){const F=MUS.canal.fades;for(const f of F){f.gain.cancelScheduledValues(t);f.gain.setTargetAtTime(0,t,.35)}setTimeout(()=>{for(const f of F)try{f.disconnect()}catch(e){}},4000)}
 MUS.canal=null;MUS.tema=null;if(!id)return;const M=temaDe(id);
 /* canal del tema: seco (con el nodo de bombeo), envío a reverberación y a eco, los tres con fundido */
 const mk=(dest,v)=>{const n=AC.createGain(),f=AC.createGain();n.gain.value=v;f.gain.setValueAtTime(.0001,t);f.gain.linearRampToValueAtTime(1,t+1.2);n.connect(f);f.connect(dest);return[n,f]};
 const[seco,f1]=mk(BUS.mus,1),[rev,f2]=mk(BUS.rev,.3),[eco,f3]=mk(BUS.eco,.28),duck=AC.createGain();duck.connect(seco);
 const dt=60/M.bpm*.75;BUS.eco.delayTime.setTargetAtTime(dt,t,.1);BUS.ecoR.delayTime.setTargetAtTime(dt,t,.1);
 MUS.canal={seco,rev,eco,duck,fades:[f1,f2,f3]};MUS.tema=M;MUS.paso=0;MUS.sig=t+.15;MUS.int=MUS.intObj;MUS.trans=MUS.transObj=0;MUS.ultLead=null;MUS.prevMel=null;MUS.relleno=0}
function planificar(hasta){const M=MUS.tema;if(!AC||!M||volMus()<=0)return;if(MUS.sig<AC.currentTime-.1)MUS.sig=AC.currentTime+.05;
 const d16=60/M.bpm/4;while(MUS.sig<hasta){try{tocarPaso(M,MUS.paso,MUS.sig,MUS.canal)}catch(e){}MUS.sig+=d16;MUS.paso++}}
setInterval(()=>{if(AC&&AC.state==='running')planificar(AC.currentTime+.3)},70);
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden)AC.suspend();else AC.resume()});

/* ---------- música adaptativa: qué suena y con cuánta intensidad ---------- */
Object.assign(MUS,{int:1,intObj:1,trans:0,transObj:0,peligro:false,corte:20000});
function temaActual(){if(MUS.forzado)return MUS.forzado;if(escena==='combate'&&C&&C.cfg){const s=C.cfg.sector||(P&&P.sector)||1;return(C.cfg.jefe?'jefe':'combate')+musSector(s)}
 if(P&&!P.fin&&P.mapa&&['mapa','estacion','nave','resultado'].includes(escena))return'mapa'+musSector(P.sector);return'titulo'}
/* qué música lleva cada sector: la suya si la campaña la elige (por ejemplo, la 4 en la Corriente de los Ecos) */
function musSector(s){const q=P&&secDe(s);return(q&&q.mus)||s}
function estadoMusica(){let int=1,trans=0,peligro=false,corte=20000;
 if(escena==='combate'&&C&&C.cfg){const p=C.pl,cfg=C.cfg;
  if(cfg.jefe){const j=C.jefe;int=2;if(j&&j.hp<j.max*.4){int=3;trans=1}}
  else if(C.inter>0)int=1;else int=(C.ola>=cfg.oleadas||C.en.length>14)?3:2;
  peligro=!!p&&p.max>0&&p.hp>0&&p.hp<p.max*.3&&C.estado==='jugando';
  if(peligro)corte=900;if(C.estado==='nivel')corte=1400;if(C.caida&&!C.caida.final)corte=420}
 else if(escena==='estacion'||escena==='nave')int=0;
 else if(escena==='mapa'&&P)int=P.amenaza>=70?2:1;
 return{int,trans,peligro,corte}}
function musicaSegunEscena(){const id=temaActual();if(id!==MUS.deseado)ponMusica(id);try{ambienteSegunEscena()}catch(e){}
 const e=MUS.forzado?{int:MUS.intForzado??1,trans:0,peligro:false,corte:20000}:estadoMusica();MUS.intObj=e.int;MUS.transObj=e.trans;MUS.peligro=e.peligro;
 if(BUS&&e.corte!==MUS.corte){MUS.corte=e.corte;BUS.musF.frequency.setTargetAtTime(e.corte,AC.currentTime,.25)}}

/* ---------- ambiente ----------
   Una base continua por lugar (zumbido de motores, ventilación, viento…) y sucesos sueltos de vez en cuando
   (crujidos del casco, pitidos, ráfagas, bichos). Además, pasos que cambian con el suelo y, en el espacio,
   el rugido de los motores que sigue a la velocidad de la nave. */
const AMB={id:null,deseado:null,g:null,fuentes:[],eventos:[],motor:null,paso:0,px:null,py:null};
let MARRON=null;
const volAmb=()=>OPC.ambiente??.5;
function busAmbiente(){if(BUS.amb)return BUS.amb;const g=AC.createGain();g.connect(BUS.comp);BUS.amb=g;
 /* ruido marrón (grave, como un rumor lejano) */
 const n=AC.sampleRate*4;MARRON=AC.createBuffer(1,n,AC.sampleRate);const d=MARRON.getChannelData(0);let y=0;for(let i=0;i<n;i++){y=(y+.02*(Math.random()*2-1))/1.02;d[i]=y*3.5}
 volAmbiente();return g}
function volAmbiente(){if(BUS&&BUS.amb)BUS.amb.gain.setTargetAtTime(volAmb()*.55,AC.currentTime,.1)}
/* capas continuas */
function capaRuido(dest,t,o){const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=o.marron?MARRON:RUIDO;s.loop=true;fl.type=o.ft||'lowpass';fl.frequency.value=o.f;fl.Q.value=o.q||.7;
 s.connect(fl);fl.connect(g);g.gain.value=o.vol;g.connect(dest);
 /* oscilación lenta del volumen o del filtro: el viento sopla a ráfagas, la ventilación respira */
 if(o.lfo){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=o.lfo;lg.gain.value=o.vol*(o.prof||.5);l.connect(lg);lg.connect(g.gain);l.start(t);AMB.fuentes.push(l)}
 if(o.lfoF){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=o.lfoF;lg.gain.value=o.f*(o.profF||.4);l.connect(lg);lg.connect(fl.frequency);l.start(t);AMB.fuentes.push(l)}
 s.start(t,Math.random()*1.5);AMB.fuentes.push(s);return g}
function capaTono(dest,t,o){const os=AC.createOscillator(),g=AC.createGain();if(ONDAS[o.tipo])os.setPeriodicWave(ONDAS[o.tipo]);else os.type=o.tipo||'sine';os.frequency.value=o.f;os.detune.value=deriva();
 g.gain.value=o.vol;os.connect(g);g.connect(dest);if(o.lfo){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=o.lfo;lg.gain.value=o.vol*.6;l.connect(lg);lg.connect(g.gain);l.start(t);AMB.fuentes.push(l)}
 os.start(t);AMB.fuentes.push(os);return g}
/* sucesos sueltos */
const SUC={
 crujido:(D,t)=>{osc(D,t,.9,'sawtooth',72*var1(.3),52,.02,{filt:380,a:.35});ruido(D,t+.2,.5,.012,{ft:'bandpass',f:240,q:3,a:.2})},
 tic:(D,t)=>{for(let k=0;k<2+Math.random()*3;k++)osc(D,t+k*.07+Math.random()*.03,.03,'triangle',1300*var1(.4),1200,.008)},
 pitido:(D,t)=>{const f=[1568,1760,2093][Math.random()*3|0];osc(D,t,.08,'sine',f,f,.008);osc(D,t+.14,.08,'sine',f*1.25,f*1.25,.006)},
 radio:(D,t)=>{for(let k=0;k<5+Math.random()*6;k++)ruido(D,t+k*.09,.07,.012*Math.random()+.004,{ft:'bandpass',f:1100+Math.random()*700,q:5})},
 aviso:(D,t)=>{osc(D,t,.5,'triangle',880,880,.016,{a:.02});osc(D,t+.32,.7,'triangle',660,660,.014,{a:.02})},
 golpeMetal:(D,t)=>{const f=400*var1(.5);osc(D,t,.35,'triangle',f,f*.98,.012);osc(D,t,.3,'triangle',f*2.7,f*2.6,.006);ruido(D,t,.05,.015,{f:900})},
 puertaLejos:(D,t)=>ruido(D,t,.8,.012,{ft:'bandpass',f:900,f2:300,q:1,a:.1}),
 traqueteo:(D,t)=>{for(let k=0;k<4+Math.random()*5;k++)ruido(D,t+k*.05+Math.random()*.02,.025,.012,{ft:'highpass',f:2500})},
 gota:(D,t)=>osc(D,t,.09,'sine',1500*var1(.4),650,.012),
 chisporroteo:(D,t)=>{for(let k=0;k<3+Math.random()*4;k++)ruido(D,t+Math.random()*.4,.015,.01,{ft:'highpass',f:3000})},
 casco:(D,t)=>{osc(D,t,1.6,'sawtooth',48*var1(.2),40,.03,{filt:200,a:.6});ruido(D,t,1.4,.02,{f:160,a:.5,marron:1})},
 radar:(D,t)=>osc(D,t,.5,'sine',1318,1318,.009,{a:.004}),
 rafaga:(D,t)=>ruido(D,t,2.4,.05,{ft:'bandpass',f:320,f2:900,q:.9,a:1}),
 silbido:(D,t)=>osc(D,t,2.2,'sine',900*var1(.3),1150,.006,{a:.8,vib:.7,vibP:.05}),
 hielo:(D,t)=>{ruido(D,t,.05,.03,{ft:'highpass',f:4500});osc(D,t,.25,'sine',3100*var1(.2),2900,.008)},
 grillo:(D,t)=>{const f=3800+Math.random()*900;for(let k=0;k<3;k++)osc(D,t+k*.06,.035,'sine',f,f*1.04,.006)},
 trino:(D,t)=>{const f=1800+Math.random()*800;for(let k=0;k<3+Math.random()*3;k++)osc(D,t+k*.09,.06,'sine',f,f*1.5,.007)},
 llamada:(D,t)=>osc(D,t,1.4,'suave',260*var1(.3),420,.014,{a:.3,vib:4,vibP:.03}),
 susurro:(D,t)=>ruido(D,t,3,.02,{ft:'bandpass',f:700,f2:1400,q:6,a:1.2}),
 estatica:(D,t)=>ruido(D,t,.6,.008,{ft:'bandpass',f:2400,q:2,a:.1})};
/* cada lugar: base continua y sucesos con su frecuencia [mínimo, máximo] en segundos */
const LUGARES={
 vacio:{base:[['r',{marron:1,f:70,vol:.25,lfo:.05,prof:.3}]],suc:[['estatica',9,20],['radar',12,25]]},
 nave:{base:[['r',{marron:1,f:120,vol:.32,lfo:.07,prof:.15}],['t',{f:55,tipo:'suave',vol:.018,lfo:.11}],['r',{f:1800,ft:'bandpass',q:.6,vol:.012,lfo:.18,prof:.3}]],suc:[['crujido',6,14],['pitido',8,20],['tic',5,12]]},
 estacion:{base:[['r',{marron:1,f:200,vol:.22}],['r',{f:520,ft:'bandpass',q:1.4,vol:.02,lfo:.7,prof:.6,lfoF:.23}],['r',{f:350,ft:'bandpass',q:2,vol:.012,lfo:1.3,prof:.7}]],suc:[['aviso',18,35],['golpeMetal',3,9],['puertaLejos',8,16],['pitido',6,14]]},
 mercante:{base:[['r',{marron:1,f:110,vol:.28}],['t',{f:60,vol:.012}],['t',{f:120,vol:.007}],['r',{f:2000,ft:'bandpass',q:.6,vol:.01,lfo:.2,prof:.3}]],suc:[['pitido',5,12],['puertaLejos',9,18],['tic',6,14]]},
 pirata:{base:[['r',{marron:1,f:140,vol:.34,lfo:.09,prof:.2}],['t',{f:47,tipo:'suave',vol:.02,lfo:.17}],['r',{f:2600,ft:'highpass',vol:.004,lfo:.5,prof:.8}]],suc:[['crujido',3,8],['traqueteo',3,7],['gota',1.5,4],['chisporroteo',2,5]]},
 espacio:{base:[['r',{marron:1,f:85,vol:.3,lfo:.06,prof:.2}],['t',{f:41,vol:.02}]],suc:[['casco',7,16],['radar',4,8],['radio',10,22]]},
 rojo:{base:[['r',{f:420,vol:.06,lfo:.09,prof:.7,lfoF:.05}],['r',{f:5000,ft:'highpass',vol:.004,lfo:.13,prof:.8}]],suc:[['rafaga',5,11]]},
 hielo:{base:[['r',{f:700,vol:.045,lfo:.08,prof:.7}],['r',{f:1300,ft:'bandpass',q:4,vol:.018,lfo:.11,prof:.8,lfoF:.07,profF:.3}]],suc:[['silbido',5,12],['hielo',4,10],['rafaga',8,16]]},
 selva:{base:[['r',{f:380,vol:.03,lfo:.07,prof:.5}],['r',{f:4600,ft:'bandpass',q:8,vol:.008,lfo:21,prof:.9}]],suc:[['grillo',1,3],['trino',2,6],['gota',1,3],['llamada',9,20]]}};
/* extras por sector en el mapa: en la Nebulosa susurra algo; en la Frontera se oye la radio de las patrullas */
/* nivel de cada lugar: el viento filtrado pierde mucha energía y hay que subirlo */
const NIVEL_AMB={vacio:.9,nave:.62,estacion:.8,mercante:.7,pirata:.55,espacio:.72,rojo:4.2,hielo:4.6,selva:7};
const EXTRA_SECTOR={2:[['susurro',6,14]],3:[['radio',5,11]]};
function lugarActual(){if(AMB.forzado)return AMB.forzado;if(escena==='combate'&&C&&C.cfg){const cfg=C.cfg;if(cfg.modo==='B')return'espacio';if(cfg.modo==='C')return['rojo','hielo','selva'].includes(cfg.fondo)?cfg.fondo:'rojo';
  const f=facCombate(cfg);return f==='propia'?'nave':f.startsWith('pirata')?'pirata':'mercante'}
 if(P&&!P.fin&&P.mapa){if(escena==='estacion')return'estacion';if(['mapa','nave','resultado'].includes(escena))return'nave'+P.sector}return'vacio'}
function ponAmbiente(id){AMB.deseado=id;if(!AC||!BUS||AMB.id===id)return;AMB.id=id;const t=AC.currentTime,bus=busAmbiente();
 if(AMB.g){const g=AMB.g,F=AMB.fuentes;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.5);setTimeout(()=>{for(const s of F)try{s.stop()}catch(e){}try{g.disconnect()}catch(e){}},4000)}
 AMB.fuentes=[];AMB.eventos=[];AMB.motor=null;const sec=+(id.match(/\d$/)||[0])[0],L=LUGARES[id.replace(/\d$/,'')]||LUGARES.vacio;
 const g=AC.createGain(),rv=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(NIVEL_AMB[id.replace(/\d$/,'')]||1,t+2);g.connect(bus);rv.gain.value=.4;g.connect(rv);rv.connect(BUS.sala);AMB.g=g;
 for(const[k,o]of L.base)(k==='r'?capaRuido:capaTono)(g,t,o);
 /* motor de la nave en el espacio: su volumen lo marca la velocidad */
 if(id==='espacio'){const m=capaRuido(g,t,{f:900,ft:'bandpass',q:.8,vol:0});AMB.motor=m}
 for(const[n,a,b]of[...L.suc,...(EXTRA_SECTOR[sec]||[])])AMB.eventos.push({n,a,b,sig:t+a*.3+Math.random()*(b-a)*.6})}
function ambPlanificar(hasta){if(!AC||!AMB.g||volAmb()<=0)return;for(const e of AMB.eventos)if(e.sig<hasta){const p=BUS.pan(Math.random()*1.4-.7);p.connect(AMB.g);
  try{SUC[e.n](p,Math.max(e.sig,AC.currentTime))}catch(x){}setTimeout(()=>{try{p.disconnect()}catch(x){}},5000);e.sig+=e.a+Math.random()*(e.b-e.a)}}
setInterval(()=>{if(AC&&AC.state==='running')ambPlanificar(AC.currentTime+.4)},200);
/* pasos según el suelo */
const PASO={metal:(D,t,v)=>{osc(D,t,.06,'triangle',150*var1(.2),110,.03*v);ruido(D,t,.03,.02*v,{ft:'highpass',f:3500})},
 arena:(D,t,v)=>ruido(D,t,.07,.035*v,{ft:'bandpass',f:2400*var1(.3),q:.8}),
 nieve:(D,t,v)=>{for(let k=0;k<3;k++)ruido(D,t+k*.018,.03,.025*v,{ft:'highpass',f:2800*var1(.3)})},
 barro:(D,t,v)=>{ruido(D,t,.08,.04*v,{f:650*var1(.2),f2:300});osc(D,t,.06,'sine',95,60,.03*v)}};
function ambienteSegunEscena(){const id=lugarActual();if(id!==AMB.deseado)ponAmbiente(id);if(!AC||!BUS||!AMB.g||escena!=='combate'||!C||!C.pl)return;
 const p=C.pl,v=AMB.px==null?0:Math.hypot(p.x-AMB.px,p.y-AMB.py);AMB.px=p.x;AMB.py=p.y;const n=performance.now();
 if(AMB.motor){AMB.motor.gain.setTargetAtTime(Math.min(.05,v*.012),AC.currentTime,.15);return}
 /* pasos: un paso cada 0,3 s mientras te mueves */
 if(v>.8&&C.estado==='jugando'&&n-AMB.paso>300&&OPC.sonido){AMB.paso=n;const suelo={rojo:'arena',hielo:'nieve',selva:'barro'}[id]||'metal';
  const D=BUS.pan(Math.max(-.6,Math.min(.6,(p.x/CW-.5)*1.2)));D.connect(BUS.sfx);PASO[suelo](D,AC.currentTime+.01,var1(.3));setTimeout(()=>{try{D.disconnect()}catch(e){}},1500)}}
