/* Capitán del vacío: efectos y música sintetizados en el navegador (sin archivos de audio)
   Mezcla: efectos -> bus de efectos (con una sala corta) ┐
           música  -> canal del tema -> bus de música (con eco y reverberación) ┴> compresor -> altavoces
   La música es un secuenciador de estilo synthwave: cada tema define tonalidad, acordes y melodía escrita a mano;
   los instrumentos entran por capas según la intensidad (0 calma … 3 máxima), que el juego cambia según lo que pasa. */
let AC=null,BUS=null,RUIDO=null;const ult={};
const MUS={id:null,deseado:null,tema:null,canal:null,sig:0,paso:0};
function audio(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();montarBuses(AC);if(MUS.deseado)ponMusica(MUS.deseado,true)}catch(e){AC=null}}
 if(AC&&AC.state==='suspended'&&!document.hidden)AC.resume();return AC}
function impulso(a,seg,caida=2.6){const n=a.sampleRate*seg|0,b=a.createBuffer(2,n,a.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,caida)}return b}
function montarBuses(a){const comp=a.createDynamicsCompressor();comp.threshold.value=-12;comp.knee.value=10;comp.ratio.value=3.5;comp.attack.value=.004;comp.release.value=.18;comp.connect(a.destination);
 const sfx=a.createGain(),mus=a.createGain(),musF=a.createBiquadFilter();musF.type='lowpass';musF.frequency.value=20000;musF.Q.value=.9;sfx.connect(comp);mus.connect(musF);musF.connect(comp);
 const rev=a.createConvolver();rev.buffer=impulso(a,3.2,2.4);const revG=a.createGain();revG.gain.value=.65;rev.connect(revG);revG.connect(mus);
 /* eco de ida y vuelta: rebota de izquierda a derecha */
 const pan=v=>{if(a.createStereoPanner){const p=a.createStereoPanner();p.pan.value=v;return p}return a.createGain()};
 const eco=a.createDelay(1.5),ecoR=a.createDelay(1.5),fL=a.createBiquadFilter(),fR=a.createBiquadFilter(),fb1=a.createGain(),fb2=a.createGain(),pL=pan(-.7),pR=pan(.7);
 for(const fl of[fL,fR]){fl.type='lowpass';fl.frequency.value=2200}fb1.gain.value=fb2.gain.value=.42;eco.delayTime.value=ecoR.delayTime.value=.4;
 eco.connect(fL);fL.connect(pL);pL.connect(mus);pL.connect(rev);fL.connect(fb1);fb1.connect(ecoR);ecoR.connect(fR);fR.connect(pR);pR.connect(mus);pR.connect(rev);fR.connect(fb2);fb2.connect(eco);
 const sala=a.createConvolver();sala.buffer=impulso(a,.8,3.5);const salaG=a.createGain();salaG.gain.value=.3;sala.connect(salaG);salaG.connect(sfx);
 RUIDO=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const d=RUIDO.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 BUS={comp,sfx,mus,musF,rev,eco,ecoR,sala,pan};volumenes()}
const volMus=()=>OPC.musica??.5;
function volumenes(){if(!BUS)return;const t=AC.currentTime;BUS.sfx.gain.setTargetAtTime(OPC.sonido*1.5,t,.03);BUS.mus.gain.setTargetAtTime(volMus()*.45,t,.08)}

/* ---------- voces ---------- */
const var1=(k=.06)=>1+(Math.random()-.5)*k;
const conecta=(n,dest)=>{for(const d of[].concat(dest))d&&n.connect(d)};
function env(g,t,a,dur,vol){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(a+.01,dur))}
/* oscilador con barrido de tono, filtro opcional con barrido y vibrato */
function osc(dest,t,dur,tipo,f,f2,vol,o={}){const a=AC,os=a.createOscillator(),g=a.createGain();os.type=tipo;os.frequency.setValueAtTime(f,t);
 if(f2&&f2!==f)os.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+(o.desliz||dur));if(o.det)os.detune.value=o.det;let n=os;
 if(o.filt){const fl=a.createBiquadFilter();fl.type=o.ft||'lowpass';fl.frequency.setValueAtTime(o.filt,t);if(o.filt2)fl.frequency.exponentialRampToValueAtTime(o.filt2,t+dur);fl.Q.value=o.q||.8;os.connect(fl);n=fl}
 if(o.vib){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=o.vib;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*(o.vibP||.01),t+(o.vibD||.12));l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+dur+.05)}
 n.connect(g);env(g,t,o.a||.004,dur,vol);conecta(g,dest);os.start(t);os.stop(t+dur+.05)}
/* ruido filtrado (golpes, explosiones, platos) */
function ruido(dest,t,dur,vol,o={}){const a=AC,s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=RUIDO;fl.type=o.ft||'lowpass';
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
function sfx(k){if(!OPC.sonido||!AC||!BUS||AC.state!=='running')return;const n=performance.now();if(ult[k]&&n-ult[k]<45)return;ult[k]=n;
 try{SFX[k]&&SFX[k](BUS.sfx,[BUS.sfx,BUS.sala])}catch(e){}}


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
 combate3:'0:2 0:2 2:2 4:4 7:4 4:2|5:2 5:2 7:2 9:4 7:4 5:2|3:2 3:2 5:2 7:4 8:4 7:2|6:4 8:4 11:4 6:4',
 jefe:'0:3 1:3 2:2 4:4 1:4|5:3 3:3 1:2 0:8|7:3 8:3 9:2 11:4 8:4|6:4 5:4 3:4 1:4'};
/* sectores: Kessa (re dórico, chatarreros), Velo (mi frigio, niebla y algo vivo), Frontera (do menor armónica, marcial) */
const SECT_MUS=[{raiz:38,modo:'dorico',prog:[0,3,0,6],bpm:92,bpmC:120},{raiz:40,modo:'frigio',prog:[0,1,5,0],bpm:80,bpmC:112},{raiz:36,modo:'armonica',prog:[0,5,3,4],bpm:96,bpmC:126}];
function leerMelodia(txt){const out=[];let st=0;for(const bar of txt.split('|')){let b=0;for(const tk of bar.trim().split(/\s+/)){const[d,l]=tk.split(':');const n=+l||1;if(d!=='.')out.push([st+b,+d,n]);b+=n}st+=16}return out}
function temaDe(id){const s=Math.max(1,Math.min(3,+id.slice(-1)||1)),B=SECT_MUS[s-1];
 const base=id==='titulo'?{tipo:'titulo',raiz:45,modo:'eolico',prog:[0,5,2,6],cpa:2,bpm:84,mel:MELOS.titulo}
  :id.startsWith('mapa')?{tipo:'mapa',raiz:B.raiz,modo:B.modo,prog:B.prog,cpa:2,bpm:B.bpm,mel:MELOS['mapa'+s]}
  :id.startsWith('combate')?{tipo:'combate',raiz:B.raiz,modo:B.modo,prog:B.prog,cpa:1,bpm:B.bpmC,mel:MELOS['combate'+s]}
  :{tipo:'jefe',raiz:B.raiz,modo:'frigdom',prog:[0,1,0,6],cpa:1,bpm:138,mel:MELOS.jefe};
 const M={id,...base,E:ESCALAS[base.modo]};M.L=M.prog.length*M.cpa*16;M.melo={};for(const[st,d,n]of leerMelodia(M.mel))if(st<M.L)M.melo[st]=[d,n];return M}
const gradoMidi=(M,d,oct)=>M.raiz+oct+M.E[((d%7)+7)%7]+12*Math.floor(d/7);
/* acorde de séptima sobre el grado c (el sonido típico de los fondos synthwave) */
const acorde=(M,c)=>[0,2,4,6].map(k=>gradoMidi(M,c+k,12));

/* instrumentos */
function padI(ch,t,D,notas,vol){const a=AC,fl=a.createBiquadFilter(),g=a.createGain();fl.type='lowpass';fl.Q.value=.7;fl.frequency.setValueAtTime(600,t);fl.frequency.linearRampToValueAtTime(1500,t+D*.5);fl.frequency.linearRampToValueAtTime(700,t+D);
 fl.connect(g);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(1.2,D*.35));g.gain.setValueAtTime(vol,t+D*.8);g.gain.linearRampToValueAtTime(.0001,t+D+.6);conecta(g,[ch.duck,ch.rev]);
 for(const n of notas)for(const det of[-9,9]){const o=a.createOscillator(),p=BUS.pan(det<0?-.55:.55);o.type='sawtooth';o.frequency.value=mf(n);o.detune.value=det;o.connect(p);p.connect(fl);o.start(t);o.stop(t+D+.7)}}
function bajoI(ch,t,dur,n,vol,duro){const f=mf(n);osc(ch.duck,t,dur,'sawtooth',f,f,vol,{filt:duro?900:520,filt2:duro?180:140,a:.004});osc(ch.duck,t,dur,'sine',f>90?f/2:f,f>90?f/2:f,vol*.7,{a:.004})}
function arpI(ch,t,dur,n,vol,corte){const f=mf(n);osc([ch.seco,ch.eco],t,dur,'square',f,f,vol,{filt:corte,filt2:corte*.4,a:.003})}
function leadI(ch,t,dur,n,vol){const f=mf(n),a=AC,g=a.createGain(),fl=a.createBiquadFilter();fl.type='lowpass';fl.frequency.value=2600;fl.Q.value=1.2;fl.connect(g);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.025);g.gain.setValueAtTime(vol*.85,t+Math.max(.03,dur-.04));g.gain.exponentialRampToValueAtTime(.0001,t+dur+.12);conecta(g,[ch.seco,ch.rev,ch.eco]);
 const f0=MUS.ultLead||f;MUS.ultLead=f;for(const det of[-6,6]){const o=a.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);o.detune.value=det;
  if(dur>.25){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=5.2;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.012,t+.25);l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+dur+.15)}
  o.connect(fl);o.start(t);o.stop(t+dur+.15)}}
function bombo(ch,t,v,d16){osc(ch.seco,t,.32,'sine',125,42,v,{desliz:.1});ruido(ch.seco,t,.012,v*.3,{ft:'highpass',f:2500});
 /* bombeo: los fondos y el bajo bajan un instante con cada bombo */
 const g=ch.duck.gain;g.cancelScheduledValues(t);g.setValueAtTime(.3,t);g.linearRampToValueAtTime(1,t+d16*3.2)}
function caja(ch,t,v){ruido([ch.seco,ch.rev,ch.rev],t,.22,v,{ft:'bandpass',f:1700,q:.7});osc(ch.seco,t,.09,'triangle',210,150,v*.7)}
const plato=(ch,t,v,abierto)=>ruido(ch.seco,t,abierto?.22:.035,v,{ft:'highpass',f:abierto?6000:8000});
const platoC=(ch,t,v)=>ruido([ch.seco,ch.rev],t,1.6,v,{ft:'highpass',f:4500,f2:3000});
const tom=(ch,t,f,v)=>osc([ch.seco,ch.rev],t,.25,'sine',f,f*.55,v);

/* ritmos por tipo de tema: a = bajo, k = bombo, s = caja, h = plato cerrado, o = plato abierto */
const RIT={
 titulo:{a:'x.x.x.x.x.x.x.x.',k:'',s:'',h:'',o:''},
 mapa:{a:'x.x.x.x.x.x.x.x.',k:'x.......x.......',s:'........x.......',h:'..x...x...x...x.',o:'..............x.'},
 combate:{a:'x.o.x.o.x.o.x.o.',k:'x...x...x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',o:'..x...x...x...x.'},
 jefe:{a:'x.xxx.xxx.xxx.xo',k:'x...x...x...x.x.',s:'....x.......x..x',h:'xxxxxxxxxxxxxxxx',o:'..x...x...x...x.'}};
/* mezcla de cada tipo de tema */
const MEZ={titulo:{pad:.1,ba:.09,ar:.022,le:.045},mapa:{pad:.085,ba:.08,ar:.02,le:.04},combate:{pad:.06,ba:.1,ar:.02,le:.042},jefe:{pad:.06,ba:.1,ar:.018,le:.045}};

function tocarPaso(M,p,t,ch){const s=p%M.L,i=s%16,d16=60/M.bpm/4,vuelta=Math.floor(p/M.L),X=MEZ[M.tipo],R=RIT[M.tipo];
 if(i===0){if(MUS.intObj>MUS.int&&MUS.intObj>=2)platoC(ch,t,.06);MUS.int=MUS.intObj;MUS.trans=MUS.transObj}
 const I=MUS.int,tr=MUS.trans,ci=Math.floor(s/(16*M.cpa)),A=acorde(M,M.prog[ci]).map(n=>n+tr);
 /* fondo: siempre */
 if(s%(16*M.cpa)===0)padI(ch,t,16*M.cpa*d16,A,X.pad);
 /* arpegio: siempre; a intensidad 3 pasa a semicorcheas y se abre el filtro */
 const rapido=I>=3,seq=[0,1,2,3,2,1,0,2];if(rapido||i%2===0){const k=rapido?i%8:(i/2)%8,n=A[seq[k]]+12,corte=900+1700*(s/M.L)+(I>=2?600:0);arpI(ch,t,d16*(rapido?.9:1.7),n,X.ar*(I===0?.7:1),corte)}
 /* bajo: desde intensidad 1 */
 const b=R.a[i];if(I>=1&&b!=='.'){const n=A[0]-12+(b==='o'?12:0);bajoI(ch,t,d16*.9,n,X.ba,M.tipo==='jefe'||M.tipo==='combate')}
 if(I>=1&&R.h[i]==='x'&&!(I>=3&&R.o[i]==='x'))plato(ch,t,i%4===0?.03:.02);
 /* batería: desde intensidad 2 */
 if(I>=2){if(R.k[i]==='x')bombo(ch,t,.26,d16);if(R.s[i]==='x')caja(ch,t,.1)}
 if(I>=3&&R.o[i]==='x')plato(ch,t,.03,true);
 /* redoble de toms al final de la vuelta en el momento más intenso */
 if(I>=3&&s>=M.L-4)tom(ch,t,[220,185,150,120][s-(M.L-4)],.09);
 /* melodía: título siempre; mapa en vueltas alternas; combate a partir de 2 (a vueltas alternas) y siempre en 3; jefe siempre */
 const m=M.melo[s],suena=M.tipo==='titulo'||M.tipo==='jefe'||(M.tipo==='mapa'&&I>=1&&vuelta%2===0)||(M.tipo==='combate'&&(I>=3||(I>=2&&vuelta%2===1)));
 if(m&&suena)leadI(ch,t,m[1]*d16*.95,gradoMidi(M,m[0],24)+tr,X.le);
 /* latido con poca vida */
 if(MUS.peligro&&(i===0||i===3||i===8||i===11))osc(ch.seco,t,.18,'sine',62,40,i%8===0?.16:.1)}

function ponMusica(id,forzar){MUS.deseado=id;if(!AC||!BUS||(MUS.id===id&&!forzar))return;MUS.id=id;const t=AC.currentTime;
 if(MUS.canal){const F=MUS.canal.fades;for(const f of F){f.gain.cancelScheduledValues(t);f.gain.setTargetAtTime(0,t,.35)}setTimeout(()=>{for(const f of F)try{f.disconnect()}catch(e){}},4000)}
 MUS.canal=null;MUS.tema=null;if(!id)return;const M=temaDe(id);
 /* canal del tema: seco (con el nodo de bombeo), envío a reverberación y a eco, los tres con fundido */
 const mk=(dest,v)=>{const n=AC.createGain(),f=AC.createGain();n.gain.value=v;f.gain.setValueAtTime(.0001,t);f.gain.linearRampToValueAtTime(1,t+1.2);n.connect(f);f.connect(dest);return[n,f]};
 const[seco,f1]=mk(BUS.mus,1),[rev,f2]=mk(BUS.rev,.3),[eco,f3]=mk(BUS.eco,.28),duck=AC.createGain();duck.connect(seco);
 const dt=60/M.bpm*.75;BUS.eco.delayTime.setTargetAtTime(dt,t,.1);BUS.ecoR.delayTime.setTargetAtTime(dt,t,.1);
 MUS.canal={seco,rev,eco,duck,fades:[f1,f2,f3]};MUS.tema=M;MUS.paso=0;MUS.sig=t+.15;MUS.int=MUS.intObj;MUS.trans=MUS.transObj=0;MUS.ultLead=null}
function planificar(hasta){const M=MUS.tema;if(!AC||!M||volMus()<=0)return;if(MUS.sig<AC.currentTime-.1)MUS.sig=AC.currentTime+.05;
 const d16=60/M.bpm/4;while(MUS.sig<hasta){try{tocarPaso(M,MUS.paso,MUS.sig,MUS.canal)}catch(e){}MUS.sig+=d16;MUS.paso++}}
setInterval(()=>{if(AC&&AC.state==='running')planificar(AC.currentTime+.3)},70);
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden)AC.suspend();else AC.resume()});

/* ---------- música adaptativa: qué suena y con cuánta intensidad ---------- */
Object.assign(MUS,{int:1,intObj:1,trans:0,transObj:0,peligro:false,corte:20000});
function temaActual(){if(escena==='combate'&&C&&C.cfg){const s=C.cfg.sector||(P&&P.sector)||1;return(C.cfg.jefe?'jefe':'combate')+s}
 if(P&&!P.fin&&P.mapa&&['mapa','estacion','nave','resultado'].includes(escena))return'mapa'+P.sector;return'titulo'}
function estadoMusica(){let int=1,trans=0,peligro=false,corte=20000;
 if(escena==='combate'&&C&&C.cfg){const p=C.pl,cfg=C.cfg;
  if(cfg.jefe){const j=C.jefe;int=2;if(j&&j.hp<j.max*.4){int=3;trans=1}}
  else if(C.inter>0)int=1;else int=(C.ola>=cfg.oleadas||C.en.length>14)?3:2;
  peligro=!!p&&p.max>0&&p.hp>0&&p.hp<p.max*.3&&C.estado==='jugando';
  if(peligro)corte=900;if(C.estado==='nivel')corte=1400}
 else if(escena==='estacion'||escena==='nave')int=0;
 else if(escena==='mapa'&&P)int=P.amenaza>=70?2:1;
 return{int,trans,peligro,corte}}
function musicaSegunEscena(){const id=temaActual();if(id!==MUS.deseado)ponMusica(id);
 const e=estadoMusica();MUS.intObj=e.int;MUS.transObj=e.trans;MUS.peligro=e.peligro;
 if(BUS&&e.corte!==MUS.corte){MUS.corte=e.corte;BUS.musF.frequency.setTargetAtTime(e.corte,AC.currentTime,.25)}}
