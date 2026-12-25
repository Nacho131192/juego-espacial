/* La Sombra del Leviatán: música. Temas, secuenciador por capas y remates (docs/plan-sonido.md, fase 3).
   · Mapa, título y películas: un secuenciador con capas según la intensidad (0 calma … 3 máxima).
   · Combate, jefes y jefes finales: piezas de 30 a 40 segundos en dos partes (A, ritmo y gancho; B, estribillo; los jefes finales añaden C,
     el motivo del Leviatán, que es el del título). Seis pistas (ritmo, percusión, bajo, armonía, melodía y tensión) que entran y salen
     con la intensidad, y cinco orquestas, una por campaña.
   · Los golpes de batería se dibujan una vez en memoria (KIT): suenan con mucho menos trabajo que fabricándolos cada vez. */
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
 if(/^(combate|jefe|final)/.test(id))return piezaDe(id,s,B);if(TEMAS_CINE[id])return temaCine(id);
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
function bombo(ch,t,v,d16){golpeK(ch.seco,t,'bombo',v*2.6);
 /* bombeo: los fondos y el bajo bajan un instante con cada bombo */
 const g=ch.duck.gain;if(g.cancelAndHoldAtTime)g.cancelAndHoldAtTime(t);else g.cancelScheduledValues(t);g.linearRampToValueAtTime(.35,t+.012);g.linearRampToValueAtTime(1,t+d16*3.2)}
const caja=(ch,t,v)=>golpeK([ch.seco,ch.rev],t,'caja',v*2.4);
const plato=(ch,t,v,abierto)=>golpeK(ch.seco,t,abierto?'platoA':'plato',v*3);
const platoC=(ch,t,v)=>golpeK([ch.seco,ch.rev],t,'choque',v*2);
const tom=(ch,t,f,v)=>golpeK([ch.seco,ch.rev],t,'tom',v*2.6,f/160);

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

/* =====================================================================================
   BATERÍA EN MEMORIA: cada golpe se calcula una vez, muestra a muestra
   ===================================================================================== */
const KIT={};
function creaKit(){const SR=32000,mk=(k,seg,f)=>{const n=SR*seg|0,b=AC.createBuffer(1,n,SR),d=b.getChannelData(0);f(d,n);let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(d[i]));for(let i=0;i<n;i++)d[i]=d[i]/m*(i>n-160?(n-i)/160:1);KIT[k]=b},R=()=>Math.random()*2-1,E=(i,s)=>Math.exp(-i/(SR*s)),T=Math.tanh;
 /* bombo: barrido con chasquido y algo de saturación, para que se oiga también en un altavoz pequeño */
 mk('bombo',.34,(d,n)=>{let f=0;for(let i=0;i<n;i++){f+=(46+130*E(i,.022)+300*E(i,.004))/SR;d[i]=T(2.6*Math.sin(6.2832*f)*E(i,.11))+R()*.35*E(i,.0025)}});
 mk('caja',.26,(d,n)=>{let y=0,f=0,g=0;for(let i=0;i<n;i++){const x=R();y+=(x-y)*.28;f+=(188+90*E(i,.01))/SR;g+=332/SR;d[i]=T(1.8*((x-y)*.8*E(i,.055)+Math.sin(6.2832*f)*.7*E(i,.045)+Math.sin(6.2832*g)*.3*E(i,.03)))}});
 mk('plato',.055,(d,n)=>{let a=0,b=0;for(let i=0;i<n;i++){const x=R(),h=x-a;a=x;const h2=h-b;b=h;d[i]=h2*E(i,.012)}});
 mk('platoA',.3,(d,n)=>{let a=0,b=0;for(let i=0;i<n;i++){const x=R()+Math.sign(Math.sin(i*2.1))*.25,h=x-a;a=x;d[i]=(h-b*.5)*E(i,.09);b=h}});
 mk('choque',1.5,(d,n)=>{let a=0;for(let i=0;i<n;i++){const x=R(),h=x-a*.75;a=x;d[i]=h*(E(i,.32)+.5*E(i,.03))+(Math.sin(i*1.31)+Math.sin(i*1.93)+Math.sin(i*2.57))*.12*E(i,.2)}});
 mk('palma',.2,(d,n)=>{let y=0,z=0;for(let i=0;i<n;i++){const s=i/SR,x=R();y+=(x-y)*.45;z+=(y-z)*.09;const g=s<.011?E(i,.003):s<.022?E(i-.011*SR,.003):E(i-.022*SR,.035);d[i]=T(2.4*(y-z)*g)}});
 mk('bongoA',.17,(d,n)=>{let f=0;for(let i=0;i<n;i++){f+=(405+120*E(i,.006))/SR;d[i]=Math.sin(6.2832*f)*E(i,.04)+R()*.3*E(i,.003)}});
 mk('bongoB',.24,(d,n)=>{let f=0;for(let i=0;i<n;i++){f+=(268+90*E(i,.008))/SR;d[i]=Math.sin(6.2832*f)*E(i,.06)+R()*.25*E(i,.004)}});
 mk('tom',.42,(d,n)=>{let f=0;for(let i=0;i<n;i++){f+=(118+85*E(i,.03))/SR;d[i]=T(1.7*Math.sin(6.2832*f)*E(i,.12))+R()*.2*E(i,.006)}});
 mk('taiko',.7,(d,n)=>{let f=0,y=0;for(let i=0;i<n;i++){f+=(72+48*E(i,.03))/SR;const x=R();y+=(x-y)*.12;d[i]=T(2.2*Math.sin(6.2832*f)*E(i,.19))+y*1.4*E(i,.03)+x*.2*E(i,.003)}});
 mk('yunque',.42,(d,n)=>{for(let i=0;i<n;i++){let v=0;[[1187,1,.1],[1874,.7,.08],[2653,.55,.05],[3511,.4,.035],[4620,.3,.02]].forEach(([f,a,s])=>{v+=a*Math.sin(6.2832*f*i/SR)*E(i,s)});d[i]=v+R()*.5*E(i,.002)}});
 mk('maraca',.07,(d,n)=>{let a=0;for(let i=0;i<n;i++){const x=R();d[i]=(x-a)*Math.min(1,i/(SR*.012))*E(i,.018);a=x}});
 mk('aro',.05,(d,n)=>{for(let i=0;i<n;i++)d[i]=Math.sin(6.2832*1720*i/SR)*E(i,.006)+.6*Math.sin(6.2832*510*i/SR)*E(i,.01)+R()*.3*E(i,.002)});
 mk('sonajero',.12,(d,n)=>{for(let i=0;i<n;i++){const s=i/SR;d[i]=R()*Math.pow(Math.max(0,Math.sin(6.2832*62*s)),6)*E(i,.045)}});
 mk('timbal',.95,(d,n)=>{let f=0,g=0;for(let i=0;i<n;i++){f+=(98+12*E(i,.05))/SR;g+=147.5/SR;d[i]=T(1.5*(Math.sin(6.2832*f)*E(i,.26)+.45*Math.sin(6.2832*g)*E(i,.16)))+R()*.18*E(i,.006)}})}
/* un golpe del kit; tono: velocidad de lectura */
function golpeK(dest,t,k,v,tono=1){if(!KIT[k]){if(!KIT._n){KIT._n=1;creaKit()}if(!KIT[k])return}const s=AC.createBufferSource(),g=AC.createGain();s.buffer=KIT[k];s.playbackRate.value=tono*(.985+Math.random()*.03);g.gain.value=v;s.connect(g);conecta(g,dest);s.start(Math.max(0,t))}

/* =====================================================================================
   INSTRUMENTOS DE LAS PIEZAS DE COMBATE
   ===================================================================================== */
/* metales de cómic: sierra con el filtro que se abre de golpe; cae: la nota se desploma al final */
function metalI(d,t,dur,notas,v,o={}){const a=AC,fl=a.createBiquadFilter(),g=a.createGain(),b=o.brillo||3000;fl.type='lowpass';fl.Q.value=1.4;fl.frequency.setValueAtTime(480,t);fl.frequency.exponentialRampToValueAtTime(b,t+.045);fl.frequency.exponentialRampToValueAtTime(b*.42,t+Math.max(.09,dur));
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.018);g.gain.linearRampToValueAtTime(v*.72,t+Math.max(.05,dur*.75));g.gain.exponentialRampToValueAtTime(.0001,t+dur+.09);fl.connect(g);conecta(g,d);
 for(const n of[].concat(notas))for(const det of[-8,8]){const s=a.createOscillator(),f=mf(n);s.type='sawtooth';s.frequency.setValueAtTime(f*.965,t);s.frequency.exponentialRampToValueAtTime(f,t+.03);if(o.cae)s.frequency.exponentialRampToValueAtTime(f*.6,t+dur+.09);s.detune.value=det+deriva();
  if(dur>.4&&!o.cae){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=5.2;lg.gain.setValueAtTime(0,t+.2);lg.gain.linearRampToValueAtTime(f*.009,t+.45);l.connect(lg);lg.connect(s.frequency);l.start(t);l.stop(t+dur+.1)}
  s.connect(fl);s.start(t);s.stop(t+dur+.12)}}
/* trompa de niebla: cálida, con el ataque blando */
function trompaI(d,t,dur,n,v){const f=mf(n);osc(d,t,dur*1.15,'calida',f*.99,f,v,{a:.05,desliz:.06,filt:1500,filt2:700,det:-6});osc(d,t,dur*1.1,'calida',f/2,f/2,v*.6,{a:.04,filt:900,det:5})}
/* insecto: pulso con temblor rápido */
function zumbidoI(d,t,dur,n,v){const f=mf(n);osc(d,t,dur*1.05,'pulso',f,f,v,{a:.008,filt:3400,filt2:1500,vib:19,vibP:.011,vibD:.01});osc(d,t,dur,'square',f*1.006,f*1.006,v*.35,{a:.008,filt:2600,filt2:900})}
/* campana de cristal (FM): el modulador se apaga antes que la nota */
function cristalI(d,t,dur,n,v,r=3.5){const a=AC,f=mf(n),c=a.createOscillator(),m=a.createOscillator(),mg=a.createGain(),g=a.createGain(),L=Math.max(.5,dur*1.6);c.frequency.value=f;m.frequency.value=f*r;mg.gain.setValueAtTime(f*2.2,t);mg.gain.exponentialRampToValueAtTime(f*.02,t+L*.45);m.connect(mg);mg.connect(c.frequency);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+L);c.connect(g);conecta(g,d);c.start(t);m.start(t);c.stop(t+L+.02);m.stop(t+L+.02)}
/* coro: sierra por dos formantes de «o» */
function coroI(d,t,dur,notas,v){const a=AC,g=a.createGain(),f1=a.createBiquadFilter(),f2=a.createBiquadFilter(),g2=a.createGain(),m=a.createGain();f1.type=f2.type='bandpass';f1.frequency.value=520;f1.Q.value=2.2;f2.frequency.value=940;f2.Q.value=4;g2.gain.value=.8;m.connect(f1);m.connect(f2);f1.connect(g);f2.connect(g2);g2.connect(g);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.5,dur*.35));g.gain.setValueAtTime(v,t+dur*.8);g.gain.linearRampToValueAtTime(.0001,t+dur+.35);conecta(g,d);
 for(const n of notas)for(const det of[-11,9]){const s=a.createOscillator();s.type='sawtooth';s.frequency.value=mf(n);s.detune.value=det+deriva();s.connect(m);s.start(t);s.stop(t+dur+.4)}}
/* cuerda en picado */
const cuerdaI=(d,t,dur,n,v)=>{const f=mf(n);osc(d,t,Math.max(.09,dur),'calida',f,f,v,{a:.006,filt:3200,filt2:800,det:deriva()})};
/* guitarra apagada con pedal de «uacha» */
function wahI(d,t,dur,notas,v,abre){for(const n of notas){const f=mf(n);osc(d,t,dur,'pulso',f,f,v,{a:.003,ft:'bandpass',q:3.2,filt:abre?650:1900,filt2:abre?2300:700})}}
/* bajo con chasquido: pulgar (grave) o tirón (agudo) */
function bajoFunk(d,t,dur,n,v,tiron){const f=mf(n);osc(d,t,dur,'calida',f,f,v,{a:.003,filt:tiron?3600:1700,filt2:tiron?600:240,q:1.6});osc(d,t,dur*.9,'sine',f,f,v*.55,{a:.004});if(tiron)ruido(d,t,.014,v*.35,{ft:'highpass',f:2600,a:.0008})}
/* bajo ácido: filtro muy resonante que se mueve con la pieza */
const bajoAcido=(d,t,dur,n,v,corte)=>{const f=mf(n);osc(d,t,dur,'sawtooth',f,f,v*.8,{a:.003,filt:corte,filt2:corte*.28,q:7});osc(d,t,dur,'sine',f,f,v*.5,{a:.004})};
/* quinta distorsionada: guitarra eléctrica de jefe */
function quintaI(st,t,dur,n,v){const d=st.dist;if(!d)return;for(const[q,k]of[[0,1],[7,.8],[12,.55]]){const f=mf(n+q);osc(d,t,dur,'sawtooth',f,f,v*k,{a:.004,filt:2600,filt2:1500,det:deriva()})}}

/* =====================================================================================
   PARTITURAS
   Cada pieza: raíz y modo del sector, y partes de 8 compases. gan: gancho de 4 compases · mel: 8 compases. Grados de la escala: 0 la tónica, 7 la octava
   ===================================================================================== */
/* parte B (estribillo) de cada combate; el gancho de la parte A es la melodía de siempre de ese sector */
const ESTRIB={
 1:{p:[3,3,0,0,6,3,0,4],m:'7:3 7:3 5:2 7:4 8:4|9:6 7:2 5:8|7:3 4:3 2:2 4:4 7:4|4:12 .:4|6:3 8:3 6:2 8:4 10:4|9:4 7:4 5:4 3:4|4:3 7:3 9:2 11:4 9:4|8:8 6:4 4:4'},
 2:{p:[5,6,0,0,5,6,1,1],m:'7:4 5:4 9:4 7:4|8:6 6:2 8:8|7:2 8:2 7:2 4:2 7:8|4:12 .:4|9:4 7:4 5:4 7:4|10:6 8:2 6:8|8:3 8:3 7:2 5:4 3:4|1:4 3:4 5:4 8:4'},
 3:{p:[0,0,3,3,5,5,4,4],m:'0:2 2:2 4:2 7:2 9:4 7:4|8:4 7:4 4:8|5:2 7:2 10:2 7:2 10:4 9:4|8:4 7:4 5:8|9:4 7:4 5:4 7:4|12:6 11:2 9:8|11:4 8:4 6:4 8:4|11:6 9:2 8:4 6:4'},
 4:{p:[5,6,0,0,5,6,4,4],m:'9:6 7:2 5:8|8:6 6:2 8:8|7:4 9:4 11:8|9:4 7:4 4:8|5:4 7:4 9:4 12:4|10:6 8:2 6:4 8:4|11:6 8:2 6:4 8:4|11:16'},
 5:{p:[3,3,0,0,6,6,4,0],m:'7:8 5:4 7:4|10:8 9:8|9:8 7:4 4:4|7:12 .:4|8:8 6:4 8:4|10:8 8:8|8:4 6:4 4:4 6:4|7:16'},
 6:{p:[5,5,6,6,2,2,6,4],m:'7:4 9:4 12:6 9:2|7:8 5:8|8:4 10:4 13:6 10:2|8:8 6:8|9:4 11:4 9:4 6:4|4:8 6:8|8:4 10:4 8:4 6:4|8:4 6:4 4:8'},
 7:{p:[1,1,0,0,5,6,1,0],m:'8:6 7:2 5:8|3:8 5:8|7:6 4:2 2:8|0:12 .:4|5:6 7:2 9:8|8:6 6:2 10:8|8:4 7:4 5:4 3:4|4:12 .:4'},
 8:{p:[5,5,1,1,5,6,1,0],m:'7:2 .:2 7:2 5:2 9:4 7:4|5:8 7:4 9:4|8:2 .:2 8:2 5:2 3:4 5:4|8:12 .:4|9:2 .:2 9:2 7:2 5:4 7:4|8:4 6:4 10:8|8:3 8:3 5:2 8:4 7:4|4:4 2:4 0:8'},
 9:{p:[0,0,5,5,3,3,4,4],m:'0:2 4:2 7:4 .:2 7:2 9:4|7:8 4:8|5:2 7:2 9:4 .:2 9:2 12:4|9:8 7:8|5:2 7:2 10:4 .:2 10:2 12:4|10:8 7:8|8:4 11:4 8:4 6:4|4:8 6:8'},
 10:{p:[3,3,0,0,1,1,6,0],m:'7:3 5:3 3:2 5:4 7:4|10:8 8:4 7:4|9:3 7:3 8:2 7:4 4:4|2:4 4:4 7:8|8:3 5:3 8:2 10:4 8:4|12:6 10:2 8:8|6:4 8:4 10:4 8:4|7:6 8:2 7:8'},
 11:{p:[2,3,0,0,2,3,4,4],m:'6:6 4:2 9:8|7:6 5:2 10:8|9:4 7:4 4:8|7:12 .:4|9:4 11:4 9:4 6:4|10:4 7:4 5:4 7:4|8:4 6:4 11:8|8:8 6:4 4:4'},
 12:{p:[5,2,6,0,5,2,6,4],m:'9:2 12:2 14:2 12:2 9:4 7:4|9:4 11:4 13:8|10:2 13:2 15:2 13:2 10:4 8:4|9:4 7:4 4:8|9:2 12:2 14:2 12:2 16:4 14:4|13:4 11:4 9:8|10:4 8:4 6:4 8:4|11:8 8:8'},
 13:{p:[3,6,0,0,3,6,2,4],m:'7:6 5:2 10:4 9:4|8:6 6:2 10:8|9:4 7:4 4:4 2:4|4:12 .:4|5:4 7:4 10:4 12:4|13:6 10:2 8:8|9:4 6:4 4:4 6:4|8:12 .:4'},
 14:{p:[5,6,0,0,5,6,1,1],m:'5:3 7:1 9:4 7:4 5:4|6:3 8:1 10:8 8:4|7:3 9:1 11:4 9:4 7:4|4:12 .:4|9:3 7:1 5:4 9:4 12:4|10:3 8:1 6:4 10:8|8:3 10:1 12:8 10:4|8:4 5:4 3:4 1:4'},
 15:{p:[5,6,2,0,5,6,4,4],m:'5:4 7:2 9:2 12:8|10:4 8:2 6:2 10:8|9:4 11:4 9:4 6:4|7:8 4:8|9:4 7:2 9:2 12:4 14:4|13:4 10:2 8:2 10:8|11:4 8:4 6:4 8:4|11:6 10:2 8:8'},
 16:{p:[0,3,5,4,0,3,4,4],m:'7:3 7:1 9:4 11:8|10:4 7:4 5:8|9:3 9:1 12:4 14:8|13:4 11:4 8:8|7:3 9:1 11:4 14:8|12:4 10:4 7:8|8:4 11:4 13:4 15:4|13:8 11:8'}};
/* un tema de jefe por campaña */
const JEFES_MUS={
 ojorojo:{n:'El rey pirata',raiz:38,modo:'armonica',bpm:126,
  A:{p:[0,0,5,4,0,0,3,4],m:'.:16|.:8 7:2 8:2 9:4|7:12 .:4|8:4 6:4 4:8|0:3 4:3 7:2 9:4 7:4|8:3 7:3 6:2 7:8|7:3 5:3 3:2 5:4 7:4|8:4 11:4 8:8'},
  B:{p:[5,5,0,0,3,3,4,4],m:'9:4 7:2 9:2 12:8|9:4 7:4 5:8|9:4 7:2 9:2 11:8|9:4 7:4 4:8|10:4 9:2 10:2 12:8|10:4 7:4 5:8|8:2 11:2 13:4 11:4 8:4|11:6 13:2 15:8'}},
 leviatan:{n:'La saloma de las Fauces',raiz:37,modo:'eolico',bpm:104,
  A:{p:[0,0,5,6,0,0,3,4],m:'0:4 4:3 4:1 4:4 5:4|4:4 2:4 0:8|9:4 9:3 9:1 7:4 5:4|8:4 6:4 8:8|0:4 4:3 4:1 7:4 9:4|7:4 4:4 2:8|5:4 7:3 5:1 3:4 5:4|4:12 .:4'},
  B:{p:[5,6,0,0,3,3,4,4],m:'12:6 9:2 7:8|13:6 10:2 8:8|11:6 9:2 7:8|4:4 7:4 9:4 11:4|12:6 10:2 7:8|5:4 7:4 10:4 12:4|11:6 8:2 6:8|8:4 11:4 13:8'}},
 enjambre:{n:'La Reina',raiz:36,modo:'frigdom',bpm:128,
  A:{p:[0,0,1,0,0,0,6,0],m:'0:2 1:2 0:2 .:2 4:2 5:2 4:4|0:2 1:2 0:2 .:2 7:2 8:2 7:4|8:2 7:2 5:2 8:2 10:4 8:4|7:4 4:4 1:4 0:4|0:2 1:2 0:2 .:2 4:2 5:2 4:4|7:2 8:2 9:2 8:2 7:2 5:2 4:4|6:2 8:2 10:2 8:2 6:4 5:4|4:4 1:4 0:8'},
  B:{p:[3,3,0,0,1,1,6,6],m:'10:4 7:4 5:4 7:4|12:6 10:2 7:8|9:4 7:4 4:4 7:4|11:6 9:2 7:8|12:4 10:4 8:4 5:4|8:6 10:2 12:8|13:4 10:4 8:4 10:4|13:6 12:2 10:8'}},
 velo:{n:'El Coro',raiz:40,modo:'dorico',bpm:112,
  A:{p:[0,0,3,3,0,0,4,4],m:'7:4 9:4 11:8|9:4 7:4 4:8|10:4 12:4 14:8|12:4 10:4 7:8|7:4 9:4 11:4 14:4|13:4 11:4 9:8|8:4 11:4 13:8|11:4 8:4 6:8'},
  B:{p:[2,3,0,0,2,3,4,4],m:'13:6 11:2 9:8|14:6 12:2 10:8|11:4 9:4 7:4 9:4|11:16|9:2 11:2 13:4 16:8|10:2 12:2 14:4 17:8|15:6 13:2 11:8|13:4 11:4 8:8'}},
 arca:{n:'La marcha de Hask',raiz:38,modo:'armonica',bpm:120,
  A:{p:[0,0,5,4,0,3,4,0],m:'0:3 0:1 4:4 7:8|9:3 8:1 7:4 4:8|5:3 5:1 9:4 12:8|11:4 8:4 6:8|7:3 7:1 11:4 14:8|12:3 11:1 10:4 7:8|8:4 11:4 13:4 11:4|7:12 .:4'},
  B:{p:[3,3,0,0,5,5,4,4],m:'10:6 9:2 7:8|5:4 7:4 10:8|11:6 9:2 7:8|4:4 7:4 9:8|12:6 11:2 9:8|7:4 9:4 12:8|13:6 11:2 8:8|6:4 8:4 11:4 13:4'}}};
/* jefes finales: su parte A propia, el estribillo del jefe de la campaña como recuerdo (B) y el motivo del Leviatán, la melodía del título (C) */
const MOTIVO_LEV={p:[0,0,5,5,2,2,6,4],m:'4:8 2:4 0:4|1:8 2:8|5:8 4:4 2:4|4:16|4:8 6:4 7:4|6:8 4:8|8:8 7:4 6:4|4:16'};
const FINALES_MUS={
 ojorojo:{n:'El Acorazado',raiz:36,modo:'armonica',bpm:144,partes:'ABC',A:{p:[0,0,0,0,5,5,4,4],m:'0:4 0:3 0:1 2:4 4:4|7:12 .:4|9:4 7:3 4:1 7:4 4:4|2:8 4:8|5:4 5:3 5:1 7:4 9:4|12:12 .:4|11:4 8:3 6:1 8:4 11:4|13:8 11:8'}},
 leviatan:{n:'El Anciano',raiz:37,modo:'eolico',bpm:108,partes:'AC',A:{p:[0,0,5,5,3,3,4,4],m:'0:8 4:8|7:12 5:4|9:8 7:8|5:16|3:8 7:8|10:12 9:4|8:8 6:8|4:16'}},
 enjambre:{n:'El corazón de la Colmena',raiz:36,modo:'frigdom',bpm:144,partes:'ABC',A:{p:[0,1,0,1,0,1,6,0],m:'7:2 .:2 7:2 .:2 8:2 7:2 5:2 4:2|5:4 8:4 12:8|7:2 .:2 7:2 .:2 9:2 8:2 7:2 4:2|5:4 3:4 1:8|11:2 .:2 11:2 .:2 12:2 11:2 9:2 7:2|8:4 10:4 12:8|13:4 12:4 10:4 8:4|7:16'}},
 velo:{n:'El Archivero',raiz:38,modo:'dorico',bpm:116,partes:'AC',A:{p:[0,3,0,3,2,3,4,4],m:'4:4 7:4 11:8|10:4 7:4 5:8|9:4 11:4 14:8|12:4 10:4 7:8|13:4 11:4 9:8|14:4 12:4 10:8|15:6 13:2 11:8|8:4 6:4 4:8'}},
 arca:{n:'El Guardián',raiz:41,modo:'armonica',bpm:144,partes:'ABC',A:{p:[0,0,3,3,5,5,4,4],m:'7:6 9:2 11:8|14:8 11:8|12:6 10:2 7:8|10:8 12:8|9:6 11:2 12:8|16:8 14:8|15:6 13:2 11:8|13:8 15:8'}}};
/* qué campaña es cada estilo de música (1-3 Ojo Rojo, 4-7 Leviatán, 8-10 Enjambre, 11-13 Velo, 14-16 Arca) y qué jefes son finales */
const campMus=s=>s<=3?'ojorojo':s<=7?'leviatan':s<=10?'enjambre':s<=13?'velo':'arca';
const JEFES_FINALES=['acorazado','anciano','arponcomp','colmenamadre','corazoncolmena','archivero','guardianF','guardianP'];

/* ---------- orquestas ----------
   Cada campaña suena a lo suyo. En los dibujos de 16 semicorcheas: x golpe, g golpe fantasma. En el bajo: x raíz, o octava, f quinta, t tercera */
const ORQ={
 /* Ojo Rojo: persecución pirata. Bajo con chasquido, guitarra apagada, bongos y metales */
 ojorojo:{rit:{A:{bombo:'x..x..x...x..x..',caja:'....x..g.g..x..g',plato:'x.xxx.xxx.xxx.x.',platoA:'..............x.'},B:{bombo:'x..x..x.x.x..x..',caja:'....x..g.g..x.gg',palma:'....x.......x...',plato:'x.xxx.xxx.xxx.x.',platoA:'..x...x...x...x.'}},
  per:{bongoA:'..x..x....x..x.x',bongoB:'......x......x..',maraca:'x.x.x.x.x.x.x.x.'},baj:{A:'x..xo..x.x.ft.o.',B:'x.ox.ox.x.ox.fo.'},corto:.8},
 /* Leviatán: faena en la ballenera. Tambores grandes, yunque, coro y trompas */
 leviatan:{rit:{A:{taiko:'x.....x.x.......',tom:'...g......g.x...',caja:'............g...'},B:{taiko:'x.....x.x.....x.',bombo:'x...x...x...x...',caja:'....x.......x.gx',platoA:'..x...x...x...x.'}},
  per:{yunque:'....x.......x...',maraca:'x.gxx.gxx.gxx.gx',tom:'..............gg'},baj:{A:'x.......x.....f.',B:'x..x..f.x..x..f.'},corto:1.7},
 /* Enjambre: maquinaria viva. Bajo ácido, sonajeros a contratiempo y zumbidos */
 enjambre:{rit:{A:{bombo:'x...x...x...x...',aro:'..x..x....x..x..',platoA:'..x...x...x...x.'},B:{bombo:'x...x...x...x.x.',caja:'....x..g....x.gg',plato:'xxxxxxxxxxxxxxxx',platoA:'..x...x...x...x.'}},
  per:{sonajero:'x..x..x..x..x.x.',bongoA:'...g..x..g..x...'},baj:{A:'xxoxxtxoxxoxfxox',B:'xxoxxtxoxxoxfxoo'},corto:.7},
 /* Velo: vidrio y eco. Campanas en arpegio, coro y un ritmo partido */
 velo:{rit:{A:{bombo:'x.........x.....',aro:'....x.......x..g',maraca:'x.xxx.xxx.xxx.xx'},B:{bombo:'x.....x...x.....',caja:'....x..g.g..x..g',plato:'x.x.x.x.x.x.x.x.',platoA:'..............x.'}},
  per:{maraca:'..x...x...x...x.',aro:'......g..g......'},baj:{A:'x.....x...f.....',B:'x..x..x...f..o..'},corto:1.5},
 /* Arca: marcha militar. Caja de desfile, timbales, cuerda y metales */
 arca:{rit:{A:{caja:'x.ggx.ggx.ggxgxg',bombo:'x.......x.......'},B:{bombo:'x...x...x...x...',caja:'x.ggx.gxx.ggxgxx',platoA:'..x...x...x...x.'}},
  per:{timbal:'x.......x.....x.',plato:'..x...x...x...x.'},baj:{A:'x...x.x.x...x.x.',B:'x.xxx.xxx.xxx.xx'},corto:.85}};
/* con un jefe, la batería es de banda de rock; con el final, con doble bombo */
const RIT_JEFE={A:{bombo:'x..x..x.x..x..x.',caja:'....x.......x...',plato:'x.x.x.x.x.x.x.x.'},B:{bombo:'x.xx..x.x.xx..x.',caja:'....x..g....x.gx',platoA:'x...x...x...x...',plato:'..x...x...x...x.'}};
const RIT_FINAL={A:{bombo:'x.xxx.xxx.xxx.xx',caja:'....x.......x...',plato:'x.x.x.x.x.x.x.x.'},B:{bombo:'xxxxx.xxxxxxx.xx',caja:'....x..g....x.gx',platoA:'x...x...x...x...'}};
/* volumen de cada pista según la intensidad, y el de la pieza entera */
const PISTAS=['rit','per','baj','arm','mel','ten'];
const CAPAS_INT=[{rit:0,per:.7,baj:.6,arm:.85,mel:0,ten:0},{rit:.5,per:1,baj:.9,arm:.9,mel:0,ten:0},{rit:1,per:.9,baj:1,arm:1,mel:1,ten:0},{rit:1,per:1,baj:1,arm:1,mel:1,ten:1}];
const NIV_INT=[.55,.72,.92,1.14];

/* ---------- montaje de una pieza ---------- */
function piezaDe(id,s,B){const jefe=id.startsWith('jefe'),fin=id.startsWith('final'),camp=campMus(s),O=ORQ[camp],J=JEFES_MUS[camp],X=fin?FINALES_MUS[camp]:jefe?J:null;
 const P=X?{A:X.A,B:fin?J.B:X.B,C:MOTIVO_LEV}:{A:{p:[...B.prog,...B.prog],g:melo('combate',s)},B:ESTRIB[s]||ESTRIB[(s-1)%7+1]};
 const orden=(X&&X.partes||'AB').split(''),M={id,tipo:'pieza',pieza:1,clase:fin?'final':jefe?'jefe':'combate',camp,O,n:X?X.n:null,raiz:X?X.raiz:B.raiz,modo:X?X.modo:B.modo,bpm:X?X.bpm:B.bpmC,E:ESCALAS[X?X.modo:B.modo]};
 M.partes=orden.map((k,i)=>{const q=P[k],r={k,ini:i*128,p:q.p,m:{}};for(const[st,d,n]of leerMelodia(q.m||q.g))if(st<128)r.m[st]=[d,n];r.gancho=!q.m;return r});
 M.L=M.partes.length*128;M.dur=M.L*60/M.bpm/4;/* a dónde salta cuando sube la tensión: al estribillo; con un jefe final, al motivo */M.clim=M.partes[M.partes.length-1].ini;return M}
const fuerzaG=c=>c==='x'?1:c==='g'?.32:0;
/* la voz solista de cada orquesta */
function solista(M,st,t,dur,n,v,lig){const d=st.mel;switch(M.camp){
 case'ojorojo':metalI(d,t,dur*.92,n,v*.8,{brillo:3400,cae:dur>.8&&Math.random()<.3});break;
 case'leviatan':trompaI(d,t,dur,n,v*1.05);osc(d,t,dur,'suave',mf(n+12),mf(n+12),v*.22,{a:.04,filt:2600});break;
 case'enjambre':zumbidoI(d,t,dur,n,v*.85);break;
 case'velo':cristalI(d,t,dur,n,v*.95);osc(d,t,dur*1.1,'suave',mf(n),mf(n),v*.4,{a:.05,vib:5,vibP:.008,vibD:.25});break;
 default:metalI(d,t,dur*.95,n,v*.66,{brillo:2700});cuerdaI(d,t,Math.min(.4,dur),n+12,v*.35)}}
/* armonía: cada orquesta acompaña a su manera */
function armonia(M,st,P,i,bar,t,d16,A,I){const d=st.arm,B=P.k!=='A',ini=i===0,V=voces2(A,M.raiz+19);
 switch(M.camp){
 case'ojorojo':if('..x..x....x..x..'[i]==='x')wahI(d,t,d16*.8,[V[1]+12,V[2]+12],.05,i%4!==2);if(B&&ini)metalI(d,t,d16*2.2,V.slice(0,3),.05,{brillo:2600,cae:bar%2});if(B&&i===6)metalI(d,t,d16*1.2,V.slice(0,3),.042,{brillo:2900});break;
 case'leviatan':if(ini&&bar%2===0)coroI(d,t,d16*31,V.slice(0,3),.075);if(ini&&bar%4===3)trompaI(d,t,d16*14,A[0]-12,.09);break;
 case'enjambre':if((B?'x..x..x...x..x..':'x.....x.........')[i]==='x'){const n=V.slice(0,3);for(const q of n)osc(d,t,d16*1.3,'square',mf(q),mf(q),.02,{filt:2300,filt2:500})}break;
 case'velo':if(i%2===0){const k=[0,2,1,3,2,1,3,2][(i/2+bar)%8];cristalI(d,t,d16*3,A[k%A.length]+12,.034,2)}if(ini&&bar%2===0)coroI(d,t,d16*30,V.slice(0,2),.045);break;
 default:if('x.xxx.xxx.xxx.xx'[i]==='x')cuerdaI(d,t,d16*.9,A[[0,2,1,2][i%4]],.055*(i%4?.75:1));if(B&&ini)metalI(d,t,d16*5,V.slice(0,3),.045,{brillo:2000})}
 if(M.clase!=='combate'&&M.O!==ORQ.velo){const g=(B?'x..x..x.x..x..x.':'x.....x...x.x...')[i];if(g==='x')quintaI(st,t,d16*(i%8===0?2.6:1.1),A[0]-12,.16)}}
const voces2=(A,c)=>A.map(n=>{while(n<c-6)n+=12;while(n>c+6)n-=12;return n}).sort((x,y)=>x-y);
function mezclaPistas(ch,I,t,pronto){const C0=CAPAS_INT[I];for(const k of PISTAS)if(ch.obj[k]!==C0[k]){ch.obj[k]=C0[k];ch.niv[k].gain.setTargetAtTime(C0[k],t,pronto?.01:C0[k]?.12:.35)}ch.todo.gain.setTargetAtTime(NIV_INT[I],t,pronto?.01:.25)}
/* una semicorchea de una pieza de combate. Los pasos negativos son la entrada: un redoble de dos tiempos */
function tocarPieza(M,p0,t0,ch){let p=p0;const d16=60/M.bpm/4,st=ch.st,O=M.O;
 if(p<0){const j=p+8;golpeK(st.rit0,t0,'caja',.14+j*.03);if(j%2===0)golpeK(st.rit0,t0,'tom',.3+j*.03,1.5-j*.09);if(j===4)metalI(st.arm0,t0,d16*3.4,[M.raiz+12,M.raiz+19],.05,{brillo:2200});return}
 /* salto a la parte final cuando la pelea se pone seria: solo una vez, al empezar un grupo de cuatro compases */
 if(p%64===0&&MUS.salto){const s0=p%M.L;MUS.salto=0;if(s0<M.clim){p=MUS.paso=Math.floor(p/M.L)*M.L+M.clim}}
 const s=p%M.L,q=M.partes[Math.floor(s/128)],r=s%128,i=r%16,bar=r>>4,vuelta=Math.floor(p/M.L),B=q.k!=='A';
 if(i===0){if(MUS.intObj>MUS.int&&MUS.intObj>=2)golpeK([ch.st.rit0,ch.rev],t0,'choque',.32);MUS.int=MUS.intObj;MUS.trans=MUS.transObj;mezclaPistas(ch,MUS.int,t0,p===0);if(bar===0&&MUS.int>=2)golpeK([st.rit,ch.rev],t0,'choque',.34)}
 const I=MUS.int,L=CAPAS_INT[I],tr=MUS.trans,c=q.p[bar],A=acorde(M,c).map(n=>n+tr),sw=i%2?.06*d16:0,t=t0+sw;
 /* ritmo y percusión */
 const R=M.clase==='final'?RIT_FINAL:M.clase==='jefe'?RIT_JEFE:null,rit=(R||O.rit)[B?'B':'A'],relleno=(bar===7||bar===3&&vuelta%2)&&i>=(bar===7?8:12);
 if(L.rit){if(relleno){const j=i-8;if(M.camp==='leviatan'||M.clase!=='combate')golpeK(st.rit,t+humo(2),'tom',.42+j*.03,[1.5,1.5,1.3,1.3,1.1,1.1,.9,.9][j]);else golpeK(st.rit,t+humo(2),'caja',.12+j*.035);if(i===8)golpeK(st.rit,t0,'bombo',.6)}
  else for(const k in rit){const v=fuerzaG(rit[k][i]);if(!v)continue;const w={bombo:.72,caja:.44,plato:.1*(.6+ACENTO[i]*.5),platoA:.12,palma:.34,taiko:.85,tom:.42,aro:.2,maraca:.1}[k]||.3;if(k==='bombo'||k==='taiko'){golpeK(st.rit,t0+humo(2),k,w*v);if(v===1)bombeo(ch,t0,d16)}else golpeK(k==='caja'||k==='palma'?[st.rit,ch.revR]:st.rit,t+humo(3),k,vari(w*v,.16))}
  /* el jefe conserva algo de la percusión de su campaña */
  if(R&&O.rit.A.caja&&M.camp==='arca'&&fuerzaG(O.rit.A.caja[i]))golpeK(st.rit,t,'caja',.09)}
 if(L.per)for(const k in O.per){const v=fuerzaG(O.per[k][i]);if(v)golpeK(st.per,t+humo(5),k,vari(({bongoA:.3,bongoB:.32,maraca:.1,yunque:.16,sonajero:.26,tom:.3,timbal:.55,aro:.12,plato:.08}[k]||.2)*v,.25))}
 /* bajo */
 const b=O.baj[B?'B':'A'][i];if(L.baj&&b!=='.'){let n=A[0]-12+(b==='o'?12:0);if(b==='f')n=A[2]-12;if(b==='t')n=A[1]-12;while(n>M.raiz+14)n-=12;if(b==='o')n+=n<M.raiz?12:0;const v=.17*(.8+.25*ACENTO[i]),dur=d16*O.corto;
  if(M.camp==='ojorojo')bajoFunk(st.baj,t+humo(2),dur,n,v*.8,b==='o'||i%8===6);else if(M.camp==='enjambre')bajoAcido(st.baj,t,dur,n,v*.62,700+520*Math.sin(r/128*Math.PI*4)+I*260);else bajoI({duck:st.baj},t+humo(2),dur,n,v*.72,M.camp==='arca'||M.clase!=='combate')}
 if(L.arm)armonia(M,st,q,i,bar,t,d16,A,I);
 /* melodía. En la parte A de un combate normal, el gancho entra en el quinto compás (la primera vez) o desde el principio (las siguientes) */
 const m=q.m[q.gancho?r%64:r];if(m&&L.mel&&!(q.gancho&&bar<4&&vuelta===0)){const nota=gradoMidi(M,m[0],24)+tr,dur=m[1]*d16*.94,v=vari(.115*(.84+.2*ACENTO[i]),.08);solista(M,st,t+humo(4),dur,nota,v);
  if(I>=3&&B)solista(M,st,t+.006,dur,gradoMidi(M,m[0]-2,24)+tr,v*.42)/* segunda voz */;if(M.clase==='final'&&q.k==='C')osc(st.mel,t,dur,'calida',mf(nota-12),mf(nota-12),v*.7,{a:.02,filt:1800})}
 /* tensión: cuerda en semicorcheas y subida al final de cada parte */
 if(L.ten){if(i%2===0||B)cuerdaI(st.ten,t,d16*.8,A[[0,1,2,1][i%4]]+12,.03*(i%4?.7:1));if(bar===7&&i===0)ruido([st.ten],t0,d16*15,.06,{ft:'bandpass',f:500,f2:6000,q:.9,a:d16*13})}}
/* los fondos y el bajo se agachan un instante con cada bombo */
function bombeo(ch,t,d16){const g=ch.duck.gain;g.cancelScheduledValues(t);g.setTargetAtTime(.5,t,.006);g.setTargetAtTime(1,t+.045,d16*.9)}

/* =====================================================================================
   MÚSICA DE LAS PELÍCULAS: una partitura por película (A1 y el prólogo jugable comparten «prologo»; E1, «arca»)
   voz: quién lleva la melodía · pulso: qué late debajo cuando sube la tensión
   ===================================================================================== */
Object.assign(ESCALAS,{lidio:[0,2,4,6,7,9,11],jonico:[0,2,4,5,7,9,11]});
const TEMAS_CINE={
 cine_a2:{n:'La salida',raiz:38,modo:'dorico',prog:[0,3,6,0],bpm:100,voz:'metal',pulso:'guerra',m:'0:4 4:8 5:4|4:4 2:4 0:8|3:4 7:8 8:4|7:12 .:4|6:4 8:4 10:8|9:4 8:4 6:8|7:8 4:4 2:4|0:12 .:4'},
 cine_a3:{n:'Tres luces',raiz:45,modo:'eolico',prog:[0,5,2,6],bpm:84,voz:'cristal',pulso:'latido',m:'4:8 2:4 0:4|1:8 2:8|5:8 4:4 2:4|4:16|4:8 6:4 7:4|6:8 4:8|8:8 7:4 6:4|4:16'},
 cine_b1:{n:'El que duerme',raiz:37,modo:'eolico',prog:[0,5,3,4],bpm:72,voz:'trompa',pulso:'olas',m:'0:12 .:4|4:12 .:4|5:8 7:8|4:12 .:4|3:8 5:8|7:12 .:4|8:6 7:2 4:8|1:12 .:4'},
 cine_b2:{n:'Canta',raiz:37,modo:'dorico',prog:[5,3,0,4],bpm:66,voz:'coro',pulso:'olas',m:'7:8 9:8|5:12 .:4|7:8 5:8|3:12 .:4|4:8 7:8|9:12 .:4|8:8 6:8|4:16'},
 cine_c1:{n:'La marea',raiz:36,modo:'frigio',prog:[0,1,0,6],bpm:88,voz:'zumbido',pulso:'insecto',m:'0:4 1:4 0:4 .:4|4:8 2:8|1:4 3:4 5:4 .:4|3:12 .:4|4:4 5:4 4:4 .:4|6:8 4:8|6:4 5:4 3:4 1:4|1:12 .:4'},
 cine_c2:{n:'Hay otra que canta',raiz:41,modo:'frigio',prog:[0,5,1,0],bpm:70,voz:'coro',pulso:'insecto',m:'4:8 2:8|4:12 .:4|7:8 5:8|7:12 .:4|5:8 3:8|1:12 .:4|2:12 1:4|0:16'},
 cine_d1:{n:'Pesa, ¿verdad?',raiz:40,modo:'frigio',prog:[0,1,3,0],bpm:76,voz:'cristal',pulso:'latido',m:'7:6 8:2 7:8|4:12 .:4|5:6 8:2 5:8|3:12 .:4|7:6 10:2 7:8|5:12 .:4|4:6 3:2 1:8|0:16'},
 cine_d2:{n:'Los que la llevaron',raiz:38,modo:'dorico',prog:[0,3,5,4],bpm:63,voz:'cristal',pulso:null,m:'0:4 4:4 7:8|9:12 .:4|7:4 5:4 3:8|5:12 .:4|9:4 7:4 5:8|7:12 .:4|8:4 6:4 4:8|4:16'},
 cine_d3:{n:'Las luces se apagan',raiz:35,modo:'frigio',prog:[0,1,5,0],bpm:56,voz:'trompa',pulso:null,m:'4:12 .:4|2:12 .:4|1:16|.:16|2:12 .:4|0:12 .:4|1:8 0:8|0:16'},
 cine_e2:{n:'La rendija',raiz:43,modo:'dorico',prog:[0,6,3,0],bpm:64,voz:'coro',pulso:null,m:'4:8 6:8|7:12 .:4|8:8 6:8|3:12 .:4|5:8 7:8|10:12 .:4|9:8 7:8|4:16'},
 cine_e3:{n:'Hacia la luz',raiz:41,modo:'lidio',prog:[0,1,4,0],bpm:72,voz:'coro',pulso:'olas',m:'4:8 7:8|9:12 .:4|8:8 10:8|12:12 .:4|11:8 8:8|6:8 8:8|9:8 7:8|7:16'},
 cine_e4:{n:'Las hojas se cierran',raiz:36,modo:'eolico',prog:[0,5,3,4],bpm:60,voz:'trompa',pulso:'latido',m:'7:12 6:4|7:8 4:8|5:12 4:4|5:8 2:8|3:12 4:4|5:8 7:8|6:8 4:8|4:16'},
 cine_e5:{n:'El diario',raiz:45,modo:'jonico',prog:[0,4,5,3],bpm:68,voz:'cristal',pulso:null,m:'4:8 2:4 0:4|2:8 4:8|6:8 4:4 1:4|1:12 .:4|5:8 7:4 9:4|7:12 .:4|5:8 3:8|0:16'},
 cine_f4:{n:'Algo nuevo despierta',raiz:38,modo:'dorico',prog:[0,3,0,4],bpm:60,voz:'cristal',pulso:'latido',m:'4:8 2:4 0:4|2:12 .:4|5:8 7:8|3:12 .:4|4:8 7:4 9:4|11:12 .:4|8:8 6:8|4:16'}};
/* una película nombra su tema en su ficha (mus); si no, el suyo; si no tiene, el del prólogo */
const temaPeli=k=>TEMAS_CINE['cine_'+k]?'cine_'+k:TEMAS_CINE['cine_'+String(k).slice(0,2)]?'cine_'+String(k).slice(0,2):'prologo';
function temaCine(id){const q=TEMAS_CINE[id],M={id,tipo:'peli',...q,cpa:2,E:ESCALAS[q.modo],melo:{}};M.L=M.prog.length*M.cpa*16;for(const[st,d,n]of leerMelodia(q.m))if(st<M.L)M.melo[st]=[d,n];return M}
/* intensidad 0: notas largas y la melodía sola · 1: arpegio o coro · 2: late algo debajo · 3: todo, con la melodía doblada */
function tocarPeli(M,p,t,ch){if(p%16===0)MUS.int=MUS.intObj;const s=p%M.L,i=s%16,bar=s>>4,d16=60/M.bpm/4,I=MUS.int,ci=Math.floor(s/(16*M.cpa)),A=acorde(M,M.prog[ci]),raiz=A[0]-12,ini=s%(16*M.cpa)===0,D=16*M.cpa*d16,S1=[ch.seco,ch.rev],S2=[ch.seco,ch.rev,ch.eco];
 if(ini){for(const[n,v,fc]of[[raiz,.07,520],[raiz+7,.035,620],[A[1]+12,.014,1500]])osc(S1,t,D+.8,'calida',mf(n),mf(n),v,{a:D*.3,filt:fc,filt2:fc*.7,det:deriva()});if(M.voz==='coro'&&I>=1||I>=3)coroI(S1,t,D,voces2(A,M.raiz+19).slice(0,3),.045);cristalI([ch.rev,ch.eco],t+.05,1.6,A[1]+24,.018)}
 if(I>=1&&i%4===0&&M.voz!=='coro'){const n=A[[0,2,1,3][(i/4+bar)%4]]+12;osc(S2,t+humo(8),d16*5,'suave',mf(n),mf(n),.026,{a:.03,filt:2000})}
 if(I>=2){const g=M.pulso;if(g==='guerra'){if('x..x..x.x..x..x.'[i]==='x')golpeK(S1,t,'taiko',.42*(i%8?.7:1));if(I>=3&&(i===4||i===12))golpeK(S1,t,'caja',.2)}
  else if(g==='latido'){if(i===0||i===3)golpeK(S1,t,'taiko',i?.24:.36,.8);if(I>=3&&i%2===0)cuerdaI(S1,t,d16*1.4,raiz+12+[0,0,1,0,0,0,1,3][(i/2)%8],.05)}
  else if(g==='olas'){if(i===0&&bar%2===0){ruido(S1,t,D,.05,{ft:'bandpass',f:300,f2:1100,q:.7,a:D*.45});golpeK(S1,t,'timbal',.34)}if(I>=3&&(i===0||i===10))golpeK(S1,t,'taiko',.4)}
  else if(g==='insecto'){if('x..x..x..x..x.x.'[i]==='x')golpeK(S1,t,'sonajero',.14);if(i===0||i===6)golpeK(S1,t,'taiko',.3);if(I>=3&&i%2===0)cuerdaI(S1,t,d16,raiz+12+[0,1,0,3,0,1,4,3][(i/2)%8],.05)}
  else if(i===0)golpeK(S1,t,'timbal',.3)}
 const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],M.voz==='cristal'||M.voz==='coro'?24:12),dur=m[1]*d16*1.05,v=[.05,.062,.075,.09][I],tt=t+humo(10);
  if(M.voz==='cristal'){cristalI(S2,tt,dur,n,v);osc(S1,tt,dur,'suave',mf(n),mf(n),v*.45,{a:.08,vib:4.8,vibP:.006,vibD:.3})}
  else if(M.voz==='trompa')trompaI(S1,tt,dur,n+(I>=3?12:0),v*1.1);else if(M.voz==='metal')metalI(S1,tt,dur*.95,n+12,v*.55,{brillo:1500+I*600});
  else if(M.voz==='zumbido'){osc(S2,tt,dur,'pulso',mf(n+12),mf(n+12),v*.6,{a:.05,filt:1700,vib:13,vibP:.008,vibD:.1})}
  else{osc(S1,tt,dur,'suave',mf(n),mf(n),v,{a:.14,vib:4.6,vibP:.007,vibD:.35,filt:2300});coroI([ch.rev],tt,dur,[n],v*.8)}
  if(I>=3)osc(S1,tt,dur,'calida',mf(n-12),mf(n-12),v*.6,{a:.05,filt:1500})}}

/* =====================================================================================
   CAMBIO DE TEMA
   ===================================================================================== */
const claseMus=id=>!id?'':/^(combate|jefe|final)/.test(id)?'pelea':/^(cine_|prologo|arca)/.test(id)?'peli':id.startsWith('mapa')?'mapa':'titulo';
/* cómo sale lo de antes y cómo entra lo nuevo, en segundos: a la pelea se entra de golpe, con un redoble; después de una pelea se deja sitio al remate */
function fundido(de,a){if(a==='pelea')return de==='pelea'?{sale:.12,espera:0,entra:.02}:{sale:.07,espera:0,entra:.02};if(de==='pelea')return{sale:.16,espera:1.9,entra:2.2};if(a==='peli'||de==='peli')return{sale:.5,espera:.25,entra:1.6};return{sale:.35,espera:0,entra:1.2}}
function ponMusica(id,forzar){MUS.deseado=id;if(!AC||!BUS||(MUS.id===id&&!forzar))return;const de=claseMus(MUS.id);MUS.id=id;const t=AC.currentTime,X=fundido(de,claseMus(id));
 if(MUS.canal){const F=MUS.canal.fades;for(const f of F){f.gain.cancelScheduledValues(t);f.gain.setTargetAtTime(0,t,X.sale)}setTimeout(()=>{for(const f of F)try{f.disconnect()}catch(e){}},4000)}
 MUS.canal=null;MUS.tema=null;if(!id)return;const M=temaDe(id),t1=t+X.espera,niv=NIVEL_MUS[id]??NIVEL_MUS[M.tipo]??1;
 /* canal del tema: seco (con el nodo de bombeo), envío a reverberación y a eco, los tres con fundido */
 const mk=(dest,v)=>{const n=AC.createGain(),f=AC.createGain();n.gain.value=v*niv;f.gain.setValueAtTime(.0001,t);f.gain.setValueAtTime(.0001,t1);f.gain.linearRampToValueAtTime(1,t1+X.entra);n.connect(f);f.connect(dest);return[n,f]};
 const[seco,f1]=mk(BUS.mus,1),[rev,f2]=mk(BUS.rev,.3),[eco,f3]=mk(BUS.eco,.28),duck=AC.createGain();duck.connect(seco);
 const dt=60/M.bpm*.75;BUS.eco.delayTime.setTargetAtTime(dt,t,.1);BUS.ecoR.delayTime.setTargetAtTime(dt,t,.1);
 MUS.canal={seco,rev,eco,duck,fades:[f1,f2,f3]};if(M.pieza)montaPistas(MUS.canal);
 MUS.tema=M;MUS.paso=M.pieza?-8:0;MUS.sig=t1+(M.pieza?.05:.15);MUS.int=MUS.intObj;MUS.trans=MUS.transObj=0;MUS.ultLead=null;MUS.prevMel=null;MUS.relleno=0;MUS.salto=0}
/* las seis pistas de una pieza: entrada → volumen de la pista → conjunto, con su parte de sala y de eco */
function montaPistas(ch){const G=(v,...d)=>{const g=AC.createGain();g.gain.value=v;for(const x of d)g.connect(x);return g};ch.todo=G(1,ch.seco);ch.duck.disconnect();ch.duck.connect(ch.todo);ch.niv={};ch.st={};ch.obj={};
 const REV={rit:.05,per:.25,baj:0,arm:.55,mel:.6,ten:.5},ECO={per:.2,arm:.2,mel:.5};for(const k of PISTAS){const n=ch.niv[k]=G(0,k==='baj'||k==='arm'||k==='ten'?ch.duck:ch.todo);if(REV[k])n.connect(G(REV[k],ch.rev));if(ECO[k])n.connect(G(ECO[k],ch.eco));ch.st[k]=G(1,n);ch.obj[k]=-1}
 ch.st.rit0=ch.st.arm0=ch.todo;ch.revR=G(.5,ch.rev);
 const di=AC.createWaveShaper(),lp=AC.createBiquadFilter(),hp=AC.createBiquadFilter();di.curve=curva(5,.08);lp.type='lowpass';lp.frequency.value=3300;hp.type='highpass';hp.frequency.value=130;const dg=G(.34,ch.niv.arm);di.connect(lp);lp.connect(hp);hp.connect(dg);ch.st.dist=di}
function tocar(M,p,t,ch){if(M.pieza)tocarPieza(M,p,t,ch);else if(M.tipo==='peli')tocarPeli(M,p,t,ch);else tocarPaso(M,p,t,ch)}
function planificar(hasta){const M=MUS.tema;if(!AC||!M||volMus()<=0)return;if(MUS.sig<AC.currentTime-.1)MUS.sig=AC.currentTime+.05;
 const d16=60/M.bpm/4;while(MUS.sig<hasta){try{tocar(M,MUS.paso,MUS.sig,MUS.canal)}catch(e){if(!MUS.err){MUS.err=e.message;console.error('música',M.id,e)}}MUS.sig+=d16;MUS.paso++}}
setInterval(()=>{if(AC&&AC.state==='running')planificar(AC.currentTime+.3)},70);
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden)AC.suspend();else AC.resume()});

/* ---------- música adaptativa: qué suena y con cuánta intensidad ---------- */
Object.assign(MUS,{int:1,intObj:1,trans:0,transObj:0,peligro:false,corte:20000,salto:0});
function temaActual(){if(MUS.forzado)return MUS.forzado;if(escena==='combate'&&C&&C.cfg){const s=C.cfg.sector||(P&&P.sector)||1,j=C.cfg.jefe;return(j?(JEFES_FINALES.includes(j)?'final':'jefe'):'combate')+musSector(s)}
 if(P&&!P.fin&&P.mapa&&['mapa','estacion','nave','resultado'].includes(escena))return'mapa'+musSector(P.sector);return'titulo'}
/* qué música lleva cada sector: la suya si la campaña la elige (por ejemplo, la 4 en la Corriente de los Ecos) */
function musSector(s){const q=P&&secDe(s);return(q&&q.mus)||s}
function estadoMusica(){let int=1,trans=0,peligro=false,corte=20000;
 if(escena==='combate'&&C&&C.cfg){const p=C.pl,cfg=C.cfg;
  if(cfg.jefe){const j=C.jefe;int=C.estado==='presenta'?0:2;if(j&&j.hp<j.max*.4){int=3;trans=1}}
  else if(C.inter>0)int=1;else int=(C.ola>=cfg.oleadas||C.en.length>14)?3:2;
  peligro=!!p&&p.max>0&&p.hp>0&&p.hp<p.max*.3&&C.estado==='jugando';
  if(peligro)corte=2600;if(C.estado==='nivel')corte=1400;if(C.estado==='pausa')corte=700;if(C.caida&&!C.caida.final)corte=420}
 else if(escena==='estacion'||escena==='nave')int=0;
 else if(escena==='mapa'&&P)int=P.amenaza>=70?2:1;
 return{int,trans,peligro,corte}}
function musicaSegunEscena(){const id=temaActual();if(id!==MUS.deseado)ponMusica(id);try{ambienteSegunEscena()}catch(e){}
 const e=MUS.forzado?{int:MUS.intForzado??1,trans:0,peligro:false,corte:20000}:estadoMusica();if(e.int===3&&MUS.intObj<3)MUS.salto=1;MUS.intObj=e.int;MUS.transObj=e.trans;MUS.peligro=e.peligro;
 if(BUS){cedeMusica();avisaEstados();if(e.corte!==MUS.corte){MUS.corte=e.corte;BUS.musF.frequency.setTargetAtTime(e.corte,AC.currentTime,.25)}}}
/* sonidos que dependen de cómo estás: poca vida (un latido cada segundo) y habilidad o escudo recién cargados */
const EST={hab:1,esc:1,lat:0,C:null};
function avisaEstados(){if(escena!=='combate'||!C||!C.pl||C.estado!=='jugando'||C.cfg.guion){if(!C)EST.C=null;return}const p=C.pl;if(EST.C!==C){EST.C=C;EST.hab=p.hab<=0;EST.esc=p.shield>=1;EST.lat=0;return}
 const n=performance.now();if(MUS.peligro&&n-EST.lat>(p.hp<p.max*.15?720:1000)){EST.lat=n;sfx('pocaVida')}
 const h=p.hab<=0;if(h&&!EST.hab&&!C.caida&&C.t>1.2)sfx('habLista');EST.hab=h;if(C.ship){const s=p.shield>=1;if(s&&!EST.esc)sfx('escudoListo');EST.esc=s}}

/* ---------- remates: frases cortas en el tono de lo que estaba sonando ---------- */
function remate(k,D,t){const M=MUS.tema||temaDe('titulo'),r=(M.raiz||38)+12,c=M.camp||'ojorojo',V=(notas,t0,dur,v,o)=>metalI(D,t0,dur,notas,v,o);
 if(k==='victoria'){/* bVI, bVII y la tónica mayor: el final de siempre de un héroe de tebeo */
  V([r+8,r+12,r+15],t,.15,.1);V([r+10,r+14,r+17],t+.17,.15,.1);V([r+12,r+16,r+19],t+.36,1.15,.12,{brillo:3600});golpeK(D,t,'caja',.5);golpeK(D,t+.17,'caja',.5);golpeK(D,t+.36,'choque',.45);golpeK(D,t+.36,'bombo',.9);golpeK(D,t+.36,'timbal',.6,1.1)}
 else if(k==='victoriaJ'){/* la de los jefes: el motivo del Leviatán, y a la tónica mayor */
  const m=[[7,0,.3],[3,.33,.15],[0,.5,.15],[2,.67,.3],[3,1,.3]];m.forEach(([n,d,l])=>V([r+12+n,r+n],t+d,l,.085));for(let i=0;i<8;i++)golpeK(D,t+1.33-.04*(8-i)*1.3,'caja',.16+i*.04);V([r,r+7,r+12,r+16,r+19],t+1.36,1.9,.1,{brillo:3800});coroI([D,BUS.sala],t+1.36,1.8,[r+12,r+16,r+19],.08);golpeK(D,t+1.36,'choque',.6);golpeK(D,t+1.36,'bombo',1);golpeK(D,t+1.36,'timbal',.9);golpeK(D,t+1.9,'timbal',.5);golpeK(D,t+2.1,'timbal',.7)}
 else if(k==='derrota'){/* la tónica, abajo y más abajo; el último golpe se desinfla */
  V([r+7,r+3],t,.34,.1,{brillo:2200});V([r+5,r+2],t+.38,.34,.095,{brillo:1900});V([r+3,r],t+.76,.34,.09,{brillo:1600});V([r-5,r+2],t+1.16,1.5,.11,{brillo:1300,cae:1});golpeK(D,t+1.16,'taiko',.9,.8);golpeK(D,t+1.16,'timbal',.8,.8);cristalI([D,BUS.sala],t+1.16,2,r+24,.05,1.4)}
 else if(k==='jefe'){/* crecida hasta el golpe de la presentación, a los 0,62 s */
  for(let i=0;i<9;i++)golpeK(D,t+i*.066,i%3?'tom':'taiko',.16+i*.05,.8+i*.03);coroI([D],t,.6,[r-12,r-11,r-5],.1);osc(D,t,.62,'sawtooth',mf(r-12),mf(r),.09,{a:.5,filt:400,filt2:3000})}
 else if(k==='golpeJefe'){/* el golpe: el nombre cae sobre la página */
  V([r-12,r-5,r,r+1],t,1.25,.13,{brillo:2600,cae:0});golpeK(D,t,'bombo',1);golpeK(D,t,'taiko',1,.8);golpeK(D,t,'choque',.55);golpeK(D,t,'yunque',.35,.7);osc(D,t,.9,'calida',mf(r-24)*1.5,mf(r-24),.22,{desliz:.12,filt:900})}}
