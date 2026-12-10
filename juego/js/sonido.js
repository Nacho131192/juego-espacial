/* Capitán del vacío: efectos y música sintetizados en el navegador (sin archivos de audio)
   Mezcla: efectos -> bus de efectos (con una sala corta) ┐
           música  -> canal del tema -> bus de música (con eco y reverberación) ┴> compresor -> altavoces
   La música es un secuenciador: cada tema define tonalidad, acordes, ritmo de bajo, arpegio, batería y una melodía
   que se genera una sola vez a partir del nombre del tema (siempre suena igual). */
let AC=null,BUS=null,RUIDO=null;const ult={};
const MUS={id:null,deseado:null,tema:null,canal:null,sig:0,paso:0};
function audio(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();montarBuses(AC);if(MUS.deseado)ponMusica(MUS.deseado,true)}catch(e){AC=null}}
 if(AC&&AC.state==='suspended'&&!document.hidden)AC.resume();return AC}
function impulso(a,seg,caida=2.6){const n=a.sampleRate*seg|0,b=a.createBuffer(2,n,a.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,caida)}return b}
function montarBuses(a){const comp=a.createDynamicsCompressor();comp.threshold.value=-12;comp.knee.value=10;comp.ratio.value=3.5;comp.attack.value=.004;comp.release.value=.18;comp.connect(a.destination);
 const sfx=a.createGain(),mus=a.createGain();sfx.connect(comp);mus.connect(comp);
 const rev=a.createConvolver();rev.buffer=impulso(a,2.8);const revG=a.createGain();revG.gain.value=.6;rev.connect(revG);revG.connect(mus);
 const eco=a.createDelay(1.5),ecoFb=a.createGain(),ecoF=a.createBiquadFilter();ecoF.type='lowpass';ecoF.frequency.value=1700;ecoFb.gain.value=.36;eco.delayTime.value=.4;
 eco.connect(ecoF);ecoF.connect(ecoFb);ecoFb.connect(eco);ecoF.connect(mus);ecoF.connect(rev);
 const sala=a.createConvolver();sala.buffer=impulso(a,.8,3.5);const salaG=a.createGain();salaG.gain.value=.3;sala.connect(salaG);salaG.connect(sfx);
 RUIDO=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const d=RUIDO.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 BUS={comp,sfx,mus,rev,eco,sala};volumenes()}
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

/* ---------- música ---------- */
const ESCALAS={eolico:[0,2,3,5,7,8,10],dorico:[0,2,3,5,7,9,10],frigio:[0,1,3,5,7,8,10],armonica:[0,2,3,5,7,8,11],frigdom:[0,1,4,5,7,8,10]};
const mf=n=>440*Math.pow(2,(n-69)/12);
/* cada sector tiene su carácter; el combate y el jefe derivan del tema del sector */
const SECT_MUS=[
 /* Cinturón de Kessa: re dórico, chatarreros y trabajo en las rocas */
 {raiz:38,modo:'dorico',prog:[0,3,0,6],bpm:88,atipo:'square',mtipo:'triangle',arp:'0.1.2.1.0.1.2.3.',mel:'x...x.x.....x...x.....x.x.......',k:'x.......x.......',h:'....x.......x...'},
 /* Nebulosa del Velo: mi frigio, niebla y algo vivo */
 {raiz:40,modo:'frigio',prog:[0,1,5,0],bpm:74,atipo:'triangle',mtipo:'sine',arp:'0..2..1..3..2...',mel:'x.......x...x...........x...x...',k:null,h:'..........x.....',eco:1},
 /* Frontera de la Armada: do menor armónica, marcial */
 {raiz:36,modo:'armonica',prog:[0,5,3,4],bpm:100,atipo:'square',mtipo:'triangle',arp:'0.2.1.2.0.2.1.3.',mel:'x..x..x.x...x...x..x..x.x.......',k:'x.......x.......',h:'..x...x...x...x.',s:'............x.xx'}];
function temaDe(id){const s=Math.max(1,Math.min(3,+id.slice(-1)||1)),B=SECT_MUS[s-1];
 if(id==='titulo')return{id,raiz:45,modo:'eolico',prog:[0,5,2,6],cpa:2,bpm:66,pad:.11,bajo:'x...............',bt:'triangle',bv:.2,arp:'0...2...1...3...',at:'triangle',av:.045,mel:'x.......x...x...x.......x.......',mt:'triangle',mv:.075,melPar:0,eco:1};
 if(id.startsWith('mapa'))return{id,raiz:B.raiz,modo:B.modo,prog:B.prog,cpa:2,bpm:B.bpm,pad:.09,bajo:'x.......x..x....',bt:'triangle',bv:.22,arp:B.arp,at:B.atipo,av:.04,mel:B.mel,mt:B.mtipo,mv:.065,melPar:1,eco:B.eco,
  k:B.k,kv:.32,h:B.h,hv:.03,s:B.s,sv:.05};
 if(id.startsWith('combate'))return{id,raiz:B.raiz,modo:B.modo,prog:B.prog,cpa:1,bpm:Math.round(B.bpm*1.34),pad:.05,bajo:'x.xox.xox.xox.x5',bt:'sawtooth',bv:.13,arp:'0120312001203120',at:B.atipo==='triangle'?'triangle':'square',av:.03,
  mel:'x.x.x...x...x.x.x.x.x...x.......',mt:s===2?'triangle':'sawtooth',mv:.045,melPar:0,k:'x...x...x...x...',kv:.42,s:'....x.......x...',sv:.09,h:'..x...x...x...x.',hv:.035};
 /* jefe: frigio dominante sobre la raíz del sector, más rápido y pesado */
 return{id,raiz:B.raiz,modo:'frigdom',prog:[0,1,0,6],cpa:1,bpm:136,pad:.06,bajo:'xx.xxx.xxx.xxx.o',bt:'sawtooth',bv:.12,arp:null,mel:'x...x.x.x...x.....x.x.x.x...x...',mt:'sawtooth',mv:.05,melPar:0,
  k:'x..x..x.x..x..x.',kv:.45,s:'....x.......x..x',sv:.1,h:'xxxxxxxxxxxxxxxx',hv:.02}}
/* la melodía se genera una vez por tema con una semilla fija: suena siempre igual */
function prepararTema(M){const E=ESCALAS[M.modo],L=M.prog.length*M.cpa*16;let h=0;for(const c of M.id)h=(h*31+c.charCodeAt(0))>>>0;
 const r=()=>(h=(h*1664525+1013904223)>>>0)/4294967296,nota=d=>M.raiz+24+E[((d%7)+7)%7]+12*Math.floor(d/7);
 M.L=L;M.E=E;M.notaG=nota;M.melo={};let prev=M.prog[0]+2,ult=null;
 for(let st=0;st<L-6;st++){if(M.mel[st%M.mel.length]!=='x')continue;const ch=M.prog[Math.floor(st/(16*M.cpa))];let d;
  if(st%8===0){const ops=[ch,ch+2,ch+4,ch+7].sort((a,b)=>Math.abs(a-prev)-Math.abs(b-prev));d=ops[r()<.7?0:1]}
  else d=prev+[-1,1,-2,2,1,-1,0][r()*7|0];d=Math.max(-1,Math.min(9,d));M.melo[st]=[nota(d),1];if(ult!==null)M.melo[ult][1]=Math.min(st-ult,M.cpa>1?8:4);ult=st;prev=d}
 if(ult!==null)M.melo[ult][1]=4;return M}
function acorde(M,c){return[0,2,4].map(k=>{const d=c+k;return M.raiz+12+M.E[d%7]+12*Math.floor(d/7)})}
function tocarPaso(M,p,t,ch){const s=p%M.L,i=s%16,dur16=60/M.bpm/4,c=M.prog[Math.floor(s/(16*M.cpa))],A=acorde(M,c),vuelta=Math.floor(p/M.L);
 const seco=ch.seco,rev=ch.rev,eco=ch.eco;
 if(M.pad&&s%(16*M.cpa)===0){const D=16*M.cpa*dur16,a=AC,fl=a.createBiquadFilter(),g=a.createGain();fl.type='lowpass';fl.frequency.value=900;fl.Q.value=.6;fl.connect(g);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(M.pad,t+D*.3);g.gain.setValueAtTime(M.pad,t+D*.75);g.gain.linearRampToValueAtTime(.0001,t+D+.3);conecta(g,[seco,rev]);
  for(const n of A)for(const det of[-8,8]){const o=a.createOscillator();o.type='sawtooth';o.frequency.value=mf(n);o.detune.value=det;o.connect(fl);o.start(t);o.stop(t+D+.35)}}
 const b=M.bajo&&M.bajo[i];if(b&&b!=='.'){let n=1;while(i+n<16&&M.bajo[i+n]==='.')n++;const f=mf(A[0]-12+(b==='o'?12:b==='5'?7:0));
  osc(seco,t,Math.min(n,4)*dur16*.95,M.bt,f,f,M.bv,{filt:M.bt==='sawtooth'?700:1200,filt2:M.bt==='sawtooth'?160:500,a:.006});if(M.bt==='sawtooth')osc(seco,t,Math.min(n,4)*dur16*.9,'sine',f/2,f/2,M.bv*.9)}
 const ar=M.arp&&M.arp[i];if(ar&&ar!=='.'){const k=+ar,f=mf((k===3?A[0]+12:A[k])+12);osc([seco,M.eco?eco:null],t,dur16*1.6,M.at,f,f,M.av,{filt:2600,filt2:900})}
 if(M.k&&M.k[i]==='x'){osc(seco,t,.3,'sine',150,42,M.kv,{desliz:.12});ruido(seco,t,.015,M.kv*.25,{ft:'highpass',f:3000})}
 if(M.s&&M.s[i]==='x'){ruido([seco,rev],t,.17,M.sv,{ft:'bandpass',f:1800,q:.8});osc(seco,t,.08,'triangle',220,160,M.sv*.8)}
 if(M.h&&M.h[i]==='x')ruido(seco,t,i%4===2?.09:.04,M.hv,{ft:'highpass',f:7000});
 const m=M.melo[s];if(m&&!(M.melPar&&vuelta%2===1)){const f=mf(m[0]);osc([seco,rev,eco],t,m[1]*dur16*.95,M.mt,f,f,M.mv,{a:.02,vib:5.5,vibD:.18,filt:M.mt==='sawtooth'?2400:4000})}}
function ponMusica(id,forzar){MUS.deseado=id;if(!AC||!BUS||(MUS.id===id&&!forzar))return;MUS.id=id;const t=AC.currentTime;
 if(MUS.canal){const F=MUS.canal.fades;for(const f of F){f.gain.cancelScheduledValues(t);f.gain.setTargetAtTime(0,t,.35)}setTimeout(()=>{for(const f of F)try{f.disconnect()}catch(e){}},4000)}
 MUS.canal=null;MUS.tema=null;if(!id)return;const M=prepararTema(temaDe(id));
 /* canal del tema: seco, envío a reverberación y envío a eco, los tres con su fundido de entrada y salida */
 const mk=(dest,v)=>{const n=AC.createGain(),f=AC.createGain();n.gain.value=v;f.gain.setValueAtTime(.0001,t);f.gain.linearRampToValueAtTime(1,t+1.2);n.connect(f);f.connect(dest);return[n,f]};
 const[seco,f1]=mk(BUS.mus,1),[rev,f2]=mk(BUS.rev,.35),[eco,f3]=mk(BUS.eco,.3);
 BUS.eco.delayTime.setTargetAtTime(60/M.bpm*.75,t,.1);MUS.canal={seco,rev,eco,fades:[f1,f2,f3]};MUS.tema=M;MUS.paso=0;MUS.sig=t+.15}
function planificar(hasta){const M=MUS.tema;if(!AC||!M||volMus()<=0)return;if(MUS.sig<AC.currentTime-.1)MUS.sig=AC.currentTime+.05;
 const d16=60/M.bpm/4;while(MUS.sig<hasta){try{tocarPaso(M,MUS.paso,MUS.sig,MUS.canal)}catch(e){}MUS.sig+=d16;MUS.paso++}}
setInterval(()=>{if(AC&&AC.state==='running')planificar(AC.currentTime+.3)},70);
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden)AC.suspend();else AC.resume()});
/* tema según la pantalla: título, mapa de cada sector, combate de cada sector y jefe */
function temaActual(){if(escena==='combate'&&C&&C.cfg){const s=C.cfg.sector||(P&&P.sector)||1;return(C.cfg.jefe?'jefe':'combate')+s}
 if(P&&!P.fin&&P.mapa&&['mapa','estacion','nave','resultado'].includes(escena))return'mapa'+P.sector;return'titulo'}
function musicaSegunEscena(){const id=temaActual();if(id!==MUS.deseado)ponMusica(id)}
