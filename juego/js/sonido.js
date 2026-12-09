/* Capitán del vacío: efectos de sonido sintetizados (sin archivos) */
let AC=null;const ult={};
function audio(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){AC=null}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tono(f1,f2,dur,tipo='square',vol=.2,ruido=false){const a=AC;if(!a)return;const t=a.currentTime,g=a.createGain();g.gain.setValueAtTime(vol*OPC.sonido,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);g.connect(a.destination);
 if(ruido){const n=a.sampleRate*dur|0,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const fl=a.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(f1,t);fl.frequency.exponentialRampToValueAtTime(Math.max(40,f2),t+dur);s.connect(fl);fl.connect(g);s.start(t);return}
 const o=a.createOscillator();o.type=tipo;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+dur);o.connect(g);o.start(t);o.stop(t+dur)}
const SFX={disparo:()=>tono(900,300,.07,'square',.05),laser:()=>tono(1200,400,.09,'sawtooth',.05),escopeta:()=>tono(2000,200,.12,'',.12,true),tajo:()=>tono(3000,600,.1,'',.09,true),
 impacto:()=>tono(300,90,.05,'square',.04),explosion:()=>tono(900,60,.35,'',.18,true),moneda:()=>tono(1300,1900,.06,'triangle',.07),nivel:()=>{tono(520,1040,.18,'triangle',.12);setTimeout(()=>tono(780,1560,.2,'triangle',.1),90)},
 dolor:()=>tono(220,80,.18,'sawtooth',.12),escudo:()=>tono(600,1500,.2,'sine',.12),alarma:()=>tono(700,500,.25,'square',.06),click:()=>tono(700,900,.04,'square',.05),
 victoria:()=>{[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tono(f,f,.16,'triangle',.12),i*110))},derrota:()=>{[392,311,262,196].forEach((f,i)=>setTimeout(()=>tono(f,f*.98,.25,'triangle',.12),i*160))},
 salto:()=>tono(80,1600,.6,'sawtooth',.08),compra:()=>{tono(900,900,.05,'square',.06);setTimeout(()=>tono(1350,1350,.08,'square',.06),60)},error:()=>tono(200,150,.15,'square',.08)};
function sfx(k){if(!OPC.sonido||!AC)return;const n=performance.now();if(ult[k]&&n-ult[k]<45)return;ult[k]=n;try{SFX[k]&&SFX[k]()}catch(e){}}
