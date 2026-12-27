/* La Sombra del Leviatán: la banda sonora de las películas, escrita viñeta a viñeta (docs/plan-sonido.md, «Partituras de película»).
   Una película con partitura no lleva un tema de fondo: cada viñeta dice qué suena al aparecer. Tres piezas:
     ESCENAS_CINE  las secciones de música (la taberna, la persecución…). Se cambian en el acto, sin esperar al compás, y por eso casan con el dibujo.
     cn…           los golpes musicales (una campana, un metal, un acordeón que se muere). Son efectos: su nivel se mide con los demás.
     PARTITURA     la tabla: plano → una entrada por cada viñeta suya, en orden.
   Al cambiar una sección o un golpe: node herramientas/sonido/nivelar.js --solo efectos,musica
   Para oírlo: node herramientas/sonido/grabar-cine.js a1 salida.mp4 */

/* ---------- instrumentos ---------- */
/* notas que se mantienen: cuerdas, acordeón, órgano. o: a entrada · r salida · filt/filt2 brillo · crece (cuánto acaba valiendo) · trem temblor por segundo */
function sostI(d,t,dur,notas,v,o={}){const a=AC,g=a.createGain(),fl=a.createBiquadFilter(),en=Math.min(o.a??.25,dur*.8),sa=o.r??.35,fin=t+dur+sa;let sal=g;
 fl.type='lowpass';fl.Q.value=.6;fl.frequency.setValueAtTime(o.filt||1800,t);if(o.filt2)fl.frequency.linearRampToValueAtTime(o.filt2,t+dur);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+en);g.gain.linearRampToValueAtTime(v*(o.crece||1),t+dur);g.gain.linearRampToValueAtTime(.0001,fin);fl.connect(g);
 if(o.trem){const h=a.createGain(),l=a.createOscillator(),lg=a.createGain(),p=o.hondo??.6;h.gain.value=1-p/2;l.type='triangle';l.frequency.value=o.trem;lg.gain.value=p/2;l.connect(lg);lg.connect(h.gain);g.connect(h);sal=h;l.start(t);l.stop(fin+.02)}
 conecta(sal,d);for(const n of[].concat(notas))for(const det of o.det||[-7,6]){const s=a.createOscillator();if(ONDAS[o.onda||'calida'])s.setPeriodicWave(ONDAS[o.onda||'calida']);else s.type='sawtooth';s.frequency.value=mf(n);s.detune.value=det+deriva();s.connect(fl);s.start(t);s.stop(fin+.02)}}
const acordeonI=(d,t,dur,notas,v)=>sostI(d,t,dur,notas,v,{onda:'pulso',a:.018,r:.05,filt:2700,det:[-13,1,12]});
/* cuerda pellizcada, corta y con madera */
const pizzI=(d,t,n,v)=>{const f=mf(n);osc(d,t,.3,'calida',f,f,v,{a:.002,filt:2800,filt2:320});ruido(d,t,.018,v*.35,{ft:'bandpass',f:1300,q:1.2,a:.001})};
const arpaI=(d,t,n,v,dur=1.5)=>{const f=mf(n);osc(d,t,dur,'suave',f,f,v,{a:.003,filt:3800,filt2:800});osc(d,t,dur*.5,'sine',f*2,f*2,v*.3,{a:.002})};
/* campana de torre: parciales que no son armónicos, los graves duran más */
const campanonI=(d,t,f,v,L=6)=>{for(const[k,a,q]of[[.5,.8,1],[1,1,.85],[1.19,.55,.6],[1.5,.35,.5],[2,.5,.45],[2.52,.26,.3],[3.01,.2,.24],[4.1,.13,.14],[5.4,.08,.08]])osc(d,t,L*q,'sine',f*k,f*k*.999,v*a,{a:.003,desliz:L})};

/* ---------- golpes musicales ---------- */
Object.assign(SFX,{
 /* el cartón de título: quinta abierta de metal, timbal y una campanilla */
 cnCartel:{c:'cine',db:-17,d:3.2,s:.6,az:0,var:1,f:(D,t)=>{metalI(D,t,1.5,[38,45,50],.1,{brillo:1700});trompaI(D,t,2,38,.12);golpeK(D,t,'timbal',.7,.85);golpeK(D,t,'taiko',.6,.75);cristalI(D,t+.06,1.8,81,.05)}},
 /* «¡Por Ojo Rojo!»: un grito a coro y las jarras */
 cnBrindis:{c:'cine',db:-20,d:1.2,s:.35,az:0,var:1,f:(D,t)=>{coroI(D,t,.42,[45,50,57,62],.32);golpeK(D,t,'taiko',.35);[.1,.13,.19,.3,.36].forEach((k,i)=>{tin(D,t+k,.1-.012*i,2350+i*330,.32);tin(D,t+k,.05,3900+i*210,.2)});golpeK(D,t+.34,'bombo',.3)}},
 /* salta la alarma: metal con la segunda menor clavada */
 cnSobresalto:{c:'cine',db:-16,d:1.8,s:.3,az:0,var:1,f:(D,t)=>{metalI(D,t,.95,[38,45,50,51],.12,{brillo:4000});golpeK(D,t,'bombo',.9);golpeK(D,t,'taiko',.8,.8);golpeK(D,t,'choque',.35);osc(D,t,1.1,'calida',mf(26)*1.5,mf(26),.25,{desliz:.1,filt:700})}},
 /* el acordeón se queda sin aire */
 cnAcordeon:{c:'cine',db:-19.5,d:1.5,s:.4,az:0,var:1,f:(D,t)=>{for(const n of[62,65,69])for(const det of[-13,12])osc(D,t,1.35,'pulso',mf(n),mf(n-9),.12,{a:.01,det,desliz:1.2,filt:2600,filt2:420});tin(D,t+1.28,.12,2750,.35)}},
 /* la compuerta revienta: se oye en el pecho y luego nada */
 cnEstruendo:{c:'cine',db:-14.5,d:2.8,s:.45,az:0,var:1,f:(D,t)=>{ruido(D,t,.03,.9,{ft:'highpass',f:1800,a:.0006});ruido(D,t,2.1,.95,{f:3600,f2:70});ruido(D,t+.05,1,.35,{ft:'bandpass',f:480,f2:160,q:.8});osc(D,t,2,'sine',96,27,1,{desliz:1.1});golpeK(D,t,'bombo',1,.7);golpeK(D,t,'choque',.4,.8);for(let i=0;i<7;i++)metal(D,t+.35+i*.13,.05,420+(i*137)%500,.3)}},
 /* «¡Dooong!»: las hojas se juntan */
 cnCampana:{c:'cine',db:-14.5,d:6.4,s:.7,az:0,var:1,f:(D,t)=>{campanonI(D,t,146.8,.34,6.2);golpeK(D,t,'timbal',.9,.8);golpeK(D,t,'taiko',.9,.65);metalI(D,t,1.6,[26,38,45],.1,{brillo:1300});coroI(D,t+.02,2.4,[38,50,57],.14);ruido(D,t,1.6,.3,{f:900,f2:60})}},
 /* el golpe de los finales y del cartón de cierre */
 cnGolpe:{c:'cine',db:-16.5,d:3,s:.6,az:0,var:1,f:(D,t)=>{metalI(D,t,1.9,[38,45,50,53,57],.09,{brillo:2900});trompaI(D,t,2.2,38,.12);coroI(D,t,1.9,[50,53,57],.09);golpeK(D,t,'timbal',.9);golpeK(D,t,'bombo',.9,.8);golpeK(D,t,'choque',.4)}}});

/* ---------- secciones ----------
   db: nivel buscado (lo mide nivelar.js tocando a la intensidad `mide`) · cp: pasos por compás (12: seis por ocho) · L: pasos que dura la vuelta ·
   m: melodía, grado:pasos (lo que sigue al motivo del Leviatán, 4 2 0 1 2, está hecho con él) · f(M, paso, instante, canal, lo que dura un paso, intensidad) */
const leeEscena=(txt,cp)=>{const o={};let st=0;for(const c of(txt||'').split('|')){let b=0;for(const k of c.trim().split(/\s+/)){if(!k)continue;const[d,l]=k.split(':'),n=+l||1;if(d!=='.')o[st+b]=[+d,n];b+=n}st+=cp}return o};
const SAL1=ch=>[ch.seco,ch.rev],SAL2=ch=>[ch.seco,ch.rev,ch.eco],MOTIVO_PELI='4:8 2:4 0:4|1:8 2:8|5:8 4:4 2:4|4:16|4:8 6:4 7:4|6:8 4:8|8:8 7:4 6:4|4:16';
Object.assign(ESCENAS_CINE,{
 /* no suena nada: los silencios también se escriben */
 cine_silencio:{bpm:60,L:16,f(){}},

 /* ===== LA HUIDA (A1) ===== */
 cine_hu_puerto:{n:'Puerto Garfio',db:-26.5,mide:1,bpm:78,raiz:38,modo:'eolico',L:128,prog:[0,5,2,6],m:MOTIVO_PELI,f(M,p,t,ch,d,I){const s=p%128,i=s%16,A=acorde(M,M.prog[s>>5]),D=SAL1(ch);
  if(s%32===0){sostI(D,t,32*d,[A[0]-12,A[2]-12],.055,{a:.5,r:.9,filt:620});golpeK(D,t,'timbal',I?.36:.2,.9);if(I)sostI(D,t,32*d,[A[0],A[1],A[2]],.02,{a:.9,r:.9,filt:1300,filt2:2300})}
  if(I&&i%2===0)arpaI(SAL2(ch),t+humo(6),A[[0,2,1,2,3,2,1,2][i/2]]+12,.026,.9);if(I&&(i===0||i===10))golpeK(D,t,'taiko',i?.16:.26,.85);
  const m=M.melo[s];if(m&&I){const n=gradoMidi(M,m[0],12);trompaI(D,t+humo(8),m[1]*d*1.05,n,.085);if(I>=2)sostI(D,t,m[1]*d,n+12,.03,{a:.1,filt:2400})}}},
 /* la canción de la taberna, en seis por ocho: los piratas cantan el motivo del Leviatán sin saber lo que es */
 cine_hu_taberna:{n:'La canción de la taberna',db:-26.5,mide:2,bpm:168,cp:12,raiz:38,modo:'dorico',L:96,prog:[0,0,0,6,0,3,0,0],m:'4:2 4:2 2:2 0:2 1:2 2:2|3:2 2:2 1:2 0:6|4:2 4:2 2:2 0:2 1:2 2:2|1:2 -1:2 1:2 3:6|4:2 5:2 6:2 7:4 6:2|5:2 3:2 5:2 7:6|4:2 2:2 0:2 3:2 1:2 -1:2|0:6 0:6',
  f(M,p,t,ch,d,I){const s=p%96,i=s%12,bar=s/12|0,A=acorde(M,bar===6&&i>=6?6:M.prog[bar]),D=SAL1(ch);
   if(i===0||i===6){const n=(i&&bar!==6?A[2]-12:A[0])-12;osc(D,t,.3,'calida',mf(n),mf(n),.16,{a:.004,filt:900,filt2:300});golpeK(D,t,'bombo',i?.16:.34)}
   if(i===4||i===10)acordeonI(D,t,d*1.5,[A[0],A[1],A[2]],.016);if(i===6)golpeK(D,t+humo(5),I>=2?'palma':'aro',I>=2?.3:.12);if(I>=2&&(i===2||i===8))golpeK(D,t,'maraca',.12);
   const m=M.melo[s];if(m){const N=[gradoMidi(M,m[0],24)];if(I>=2)N.push(gradoMidi(M,m[0]-2,24));acordeonI(D,t+humo(6),m[1]*d*.9,N,.045);if(I>=2)osc(D,t,m[1]*d,'suave',mf(N[0]+12),mf(N[0]+12),.02,{a:.01,vib:5.5,vibP:.006,vibD:.1})}
   /* el barullo: voces sueltas y alguna jarra */
   if(p%5===0)coroI([ch.rev],t+Math.random()*.1,.1+Math.random()*.16,[43+Math.random()*14],.035);if(Math.random()<.02)tin(D,t,.02,2500+Math.random()*900,.3)}},
 /* de puntillas: la misma canción, pellizcada y despacio */
 cine_hu_sigilo:{n:'De puntillas',db:-28,mide:2,bpm:100,raiz:38,modo:'armonica',L:64,prog:[0,0,5,4],m:'4:2 .:2 2:2 .:2 0:2 .:2 1:2 2:2|3:2 .:6 0:2 .:6|5:2 .:2 4:2 .:2 2:2 .:2 1:2 2:2|1:2 .:2 -1:2 .:10',f(M,p,t,ch,d,I){const s=p%64,i=s%16,A=acorde(M,M.prog[s>>4]),D=SAL1(ch);
  if(i===0||i===8)pizzI(D,t+humo(6),A[0]-12,.2);if(i===6)pizzI(D,t+humo(6),A[2]-24,.15);if(i===14)pizzI(D,t+humo(6),acorde(M,M.prog[((s>>4)+1)%4])[0]-13,.13);
  if(i===4||i===12)golpeK(D,t+humo(4),'aro',.13);if(I>=2&&i%4===2)golpeK(D,t,'plato',.05);
  const m=M.melo[s];if(m)pizzI(SAL2(ch),t+humo(8),gradoMidi(M,m[0],24),.1);
  /* el guardia: un semitono grave que no se resuelve */if(I>=2&&i===0){sostI(D,t,16*d,[38,39],.035,{a:.5,r:.6,filt:500,trem:6,hondo:.5});golpeK(D,t,'timbal',.2,.8)}}},
 cine_hu_carta:{n:'La Carta del Vacío',db:-26,mide:2,bpm:70,raiz:38,modo:'eolico',L:64,prog:[0,5,2,6],m:'4:4 2:2 0:2 1:4 2:4|5:6 4:2 2:8|4:4 6:4 9:8|8:4 7:4 6:8',f(M,p,t,ch,d,I){const s=p%64,i=s%16,A=acorde(M,M.prog[s>>4]),D=SAL1(ch),E=SAL2(ch);
  if(i===0){sostI(D,t,16*d,[A[0]+24,A[2]+24],.011,{a:1,r:.8,filt:4200,trem:5,hondo:.25});if(I)sostI(D,t,16*d,[A[0]-12,A[0]],.045,{a:.7,r:.8,filt:700});if(I>=2){coroI(D,t,16*d,[A[0],A[1],A[2]],.06);sostI(D,t,16*d,[A[0]+12,A[1]+12,A[2]+12],.016,{a:.6,r:.7,filt:1700,filt2:3000})}}
  if(i%(I>=2?2:4)===0)cristalI(E,t+humo(6),.9,A[[0,2,3,1,2,3,1,2][(i>>1)%8]]+24,I>=2?.013:.017);
  const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],24);if(I===1)trompaI(D,t+humo(8),m[1]*d,n-12,.075);else cristalI(E,t+humo(8),m[1]*d*1.3,n,I>=2?.05:.034);if(I>=2)trompaI(D,t,m[1]*d,n-12,.07)}}},
 cine_hu_alarma:{n:'La alarma',db:-26.5,mide:2,bpm:138,raiz:38,modo:'frigio',L:32,f(M,p,t,ch,d,I){const s=p%32,i=s%16,D=SAL1(ch);
  if(i===0)sostI(D,t,16*d,[62,63,69],.024,{a:.04,r:.1,filt:3200,trem:13,hondo:.8});if(i%2===0){const n=38+[0,0,1,0,0,0,1,s>15?-2:3][i/2];cuerdaI(D,t,d*1.5,n+12,.07);cuerdaI(D,t,d*1.5,n,.07)}
  if('x..x..x.x..x..x.'[i]==='x')golpeK(D,t,'taiko',i%8?.32:.5,.9);if(I>=2&&(i===4||i===12))golpeK(D,t,'caja',.2);if(I>=2&&s>=28)golpeK(D,t,'tom',.2+.05*(s-28),1-.08*(s-28))}},
 /* Ojo Rojo por el intercomunicador: metales graves, a pisotones */
 cine_hu_ojorojo:{n:'La voz de Ojo Rojo',db:-26,mide:2,bpm:96,raiz:38,modo:'frigio',L:64,m:'0:4 .:2 0:2 1:6 .:2|0:4 .:2 -1:2 -3:6 .:2|0:4 .:2 0:2 3:6 .:2|1:8 0:8',f(M,p,t,ch,d,I){const s=p%64,i=s%16,D=SAL1(ch);
  if(s%32===0)sostI(D,t,32*d,[62,63],.016,{a:.3,r:.3,filt:2600,trem:12,hondo:.7});if(i===0||i===6||i===8)golpeK(D,t,'taiko',i===6?.3:.5,.8);if(i>=13)golpeK(D,t+humo(3),'caja',.07+.04*(i-13));if(i===8)golpeK(D,t,'yunque',.1,.7);
  const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],12);metalI(D,t,m[1]*d*.85,[n-12,n-5,n],.075,{brillo:1900});osc(D,t,m[1]*d,'calida',mf(n-12),mf(n-12),.12,{a:.006,filt:600})}}},
 /* la persecución: la canción de la taberna otra vez, en menor, con tambores y casi al doble */
 cine_hu_caza:{n:'¡Cogedlos!',db:-24.5,mide:3,bpm:196,cp:12,raiz:38,modo:'eolico',L:96,prog:[0,0,5,6,0,3,4,0],m:'4:2 4:2 2:2 0:2 1:2 2:2|3:2 2:2 1:2 0:6|5:2 5:2 4:2 2:2 4:2 5:2|6:6 8:6|7:4 6:2 4:2 2:2 0:2|3:2 5:2 7:2 5:6|4:2 5:2 4:2 1:6|0:12',f(M,p,t,ch,d,I){const s=p%96,i=s%12,bar=s/12|0,A=acorde(M,M.prog[bar]),D=SAL1(ch);
  if(i%2===0){const n=A[[0,0,2,0,0,1][i/2]]-12,a=i%6?.75:1;cuerdaI(D,t+humo(4),d*1.7,n,.085*a);cuerdaI(D,t+humo(4),d*1.7,n+12,.04*a)}
  if('x.....x.x...'[i]==='x')golpeK(D,t,'taiko',i===8?.26:.46,.9);if(i===0)golpeK(D,t,'bombo',.5);if(I>=2&&i===6)golpeK(D,t,'caja',.26);if(I>=2&&bar%4===3&&i>=8&&i%2===0)golpeK(D,t,'caja',.16);if(I>=2&&i%4===0)golpeK(D,t,'platoA',.05);if(I>=3&&s===0)golpeK(D,t,'choque',.24);
  if(I>=2&&i===0)sostI(D,t,12*d,[A[0],A[1],A[2]],.018,{a:.03,r:.08,filt:2200});
  const m=M.melo[s];if(m&&I>=2){const n=gradoMidi(M,m[0],24);metalI(D,t+humo(4),m[1]*d*.9,I>=3?[n,n-12]:n-12,.055,{brillo:3000});sostI(D,t,m[1]*d*.95,n,.03,{a:.015,r:.06,filt:3200})}}},
 /* «Pues abrámonos paso»: el motivo, entero y de frente */
 cine_hu_contraluz:{n:'A contraluz',db:-25,mide:3,bpm:104,raiz:38,modo:'eolico',L:128,prog:[0,0,5,6,0,5,6,6],m:'4:8 2:4 0:4|1:8 2:8|2:4 4:4 5:8|6:6 4:2 6:8|7:8 4:4 2:4|5:8 7:8|8:6 7:2 6:8|8:16',f(M,p,t,ch,d,I){const s=p%128,i=s%16,A=acorde(M,M.prog[s>>4]),D=SAL1(ch),k=I?1:Math.min(1,.45+p/80);
  if(i%2===0){const n=A[0]-12;cuerdaI(D,t,d*1.6,n,.08*k*(i%8?.75:1));if(I)cuerdaI(D,t,d*1.6,n+(i%4?12:19),.035)}if(i===0||i===8)golpeK(D,t,'taiko',(i?.3:.46)*k,.85);if(i===14||i===15)golpeK(D,t,'taiko',.2*k,.95);
  if(I>=2){if(i===0){golpeK(D,t,'timbal',.4);sostI(D,t,16*d,[A[0],A[1],A[2]],.02,{a:.15,r:.3,filt:1800,filt2:2600});if(I>=3)coroI(D,t,16*d,[A[0]+12,A[1]+12,A[2]+12],.05)}if(i===4||i===12)golpeK(D,t,'caja',.16);if(s===0)golpeK(D,t,'choque',.22);
   const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],12);metalI(D,t+humo(4),m[1]*d*.95,[n,n+12],.06,{brillo:2700});trompaI(D,t,m[1]*d,n,.07)}}}},

 /* ===== SELLAR (E4) ===== */
 cine_se_llave:{n:'La llave gira',db:-27.5,mide:1,bpm:72,raiz:38,modo:'dorico',L:64,prog:[0,3,0,6],m:'0:4 2:4 4:8|5:4 4:4 2:8|0:4 2:4 4:4 7:4|6:12 .:4',f(M,p,t,ch,d,I){const s=p%64,i=s%16,A=acorde(M,M.prog[s>>4]),D=SAL1(ch);
  if(i===0){sostI(D,t,16*d,[A[0]-12,A[2]-12,A[0]],.036,{a:.7,r:.8,filt:900});coroI([ch.rev],t,16*d,[A[0]+12,A[2]+12],.03);cristalI([ch.rev,ch.eco],t+.05,1.8,A[1]+24,.02)}const m=M.melo[s];if(m)trompaI(D,t+humo(8),m[1]*d*1.05,gradoMidi(M,m[0],12),.09)}},
 /* las hojas se acercan: el bajo sube semitono a semitono y se para uno antes de llegar. Lo que falta lo pone la campana */
 cine_se_hojas:{n:'Las hojas se cierran',db:-26.5,mide:1,bpm:76,L:64,f(M,p,t,ch,d){const D=SAL1(ch),k=Math.min(1,p/22),n=33+Math.min(4,p>>2);
  if(p%4===0){sostI(D,t,4*d,[n,n+7,n+12],.05+.03*k,{a:.05,r:.12,filt:500+1300*k,trem:p>=12?9:0,hondo:.55});if(p>=8)coroI(D,t,4*d,[n+24,n+25],.03+.03*k);golpeK(D,t,'taiko',.3+.35*k,.7);golpeK(D,t+d*.5,'taiko',.14+.16*k,.75)}if(p>=12&&p%2===0)golpeK(D,t,'timbal',.1+.2*k);if(p>=16)golpeK(D,t,'caja',.05+.09*k)}},
 /* tres gemas, tres voces: la intensidad es cuántas quedan encendidas */
 cine_se_gemas:{n:'Una a una',db:-28.5,mide:3,bpm:72,L:64,f(M,p,t,ch,d,I){const D=SAL1(ch),s=p%8;
  if(s===0){if(I>=3)sostI(D,t,8*d,[62],.05,{a:.3,r:.6,filt:1500});if(I>=1)sostI(D,t,8*d,[45,57],.05,{a:.35,r:.7,onda:'suave',filt:900,trem:4.5,hondo:.2})}
  if(I>=2&&p%4===2)cristalI(SAL2(ch),t+humo(8),1.2,p%8===2?78:66,.032)}},
 /* el Guardián se inclina: tres acordes de iglesia y el último, mayor */
 cine_se_guardian:{n:'El Guardián se inclina',db:-26.5,mide:2,bpm:66,L:64,ac:[[43,50,59,62,67],[36,48,55,64,67],[38,50,57,66,69]],alto:[74,72,74],f(M,p,t,ch,d){const D=SAL1(ch),j=p<8?0:p<16?1:2;if(p<=16?p%8===0:p%32===16){const A=M.ac[j],L=(j<2?8:32)*d;coroI(D,t,L,A.slice(1),.075);sostI(D,t,L,A,.026,{a:.3,r:.9,filt:1300});trompaI(D,t,L*.9,A[0],.07);trompaI(D,t+.02,L*.9,M.alto[j]-12,.06);golpeK(D,t,'timbal',j<2?.22:.4,.8)}}},
 /* el Arca se apaga: cuatro acordes que bajan, cada uno más lejos, y después solo una campana de vez en cuando */
 cine_se_negro:{n:'Negro',db:-29,mide:1,bpm:66,L:32,ac:[[38,50,57,65],[36,48,55,64],[34,46,53,62],[33,45,52]],f(M,p,t,ch,d){const D=SAL1(ch);if(p<32&&p%8===0){const j=p>>3,k=[1,.72,.5,.34][j];sostI(D,t,(j<3?8:14)*d,M.ac[j],.034*k,{a:.5,r:1.4,filt:1200-220*j});coroI([ch.rev],t,8*d,M.ac[j].slice(-2),.05*k)}if(p>=48&&p%48===0)campanonI([ch.rev],t,146.8,.03,5)}},

 /* ===== EL EPÍLOGO (E5) ===== */
 /* el diario: el motivo en mayor, con arpa y cristal. La única música cálida del final */
 cine_di_diario:{n:'Días después',db:-26,mide:2,bpm:80,raiz:41,modo:'jonico',L:128,prog:[0,4,5,3,0,2,3,4],m:'4:8 2:4 0:4|1:8 2:8|0:8 2:4 4:4|3:12 .:4|4:8 7:8|6:8 4:8|5:4 4:4 3:4 0:4|1:12 .:4',f(M,p,t,ch,d,I){const s=p%128,i=s%16,A=acorde(M,M.prog[s>>4]),D=SAL1(ch);
  if(i%2===0)arpaI(SAL2(ch),t+humo(8),A[[0,2,1,2][(i>>1)%4]]+(i>=8?12:0),i%8?.03:.045);if(i===0){osc(D,t,2.4,'suave',mf(A[0]-12),mf(A[0]-12),.09,{a:.01,filt:700});if(I)sostI(D,t,16*d,[A[0],A[1],A[2]],.017,{a:.6,r:.6,filt:1500})}
  const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],24);cristalI(SAL2(ch),t+humo(8),m[1]*d*1.2,n,.04);if(I>=2)sostI(D,t,m[1]*d,n,.024,{a:.12,r:.25,filt:2300})}}},
 cine_di_comprador:{n:'El que espera',db:-30,mide:2,bpm:60,raiz:38,modo:'frigio',L:64,f(M,p,t,ch,d,I){const s=p%32,D=SAL1(ch);if(s===0){sostI(D,t,32*d,[26,38,44],.04,{a:1.6,r:1.4,filt:420,trem:.7,hondo:.4});sostI(D,t,32*d,[74,75],.006,{a:2,r:1.4,filt:3600,trem:6,hondo:.5})}
  if(I>=1&&s===8)cristalI(SAL2(ch),t,2.2,68,.04);if(I>=1&&s===12)cristalI(SAL2(ch),t,2.6,62,.04);if(I>=2&&(s%16===0||s%16===3))golpeK(D,t,'taiko',s%16?.22:.34,.62)}},
 cine_di_final:{n:'La sombra del Leviatán',db:-25.5,mide:3,bpm:86,raiz:38,modo:'eolico',L:128,prog:[0,5,2,6],m:MOTIVO_PELI,f(M,p,t,ch,d,I){const s=p%128,i=s%16,A=acorde(M,M.prog[s>>5]),D=SAL1(ch);
  if(i===0){sostI(D,t,16*d,[A[0]-12,A[0],A[1],A[2]],.026,{a:.12,r:.4,filt:1500,filt2:2300});golpeK(D,t,'timbal',.42,.9);if(I>=2)coroI(D,t,16*d,[A[0]+12,A[1]+12,A[2]+12],.055)}if(s%32===0)golpeK(D,t,'choque',.2);if(i===8||i===11)golpeK(D,t,'taiko',.3,.85);if(i%2===0)cuerdaI(D,t,d*1.6,A[i%4?2:0]-12,.05);
  const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],12);metalI(D,t+humo(4),m[1]*d*.95,[n,n+12],.055,{brillo:2500});trompaI(D,t,m[1]*d,n,.08)}}}});
for(const k in ESCENAS_CINE){const q=ESCENAS_CINE[k];q.melo=leeEscena(q.m,q.cp||16);q.E=ESCALAS[q.modo||'eolico'];q.raiz=q.raiz||38}

/* ---------- la partitura ----------
   m: sección que entra (si es la que ya suena, sigue) · otra: empezarla de nuevo · n: intensidad · s, e, h: segundos en que se va lo anterior, entra lo nuevo y espera
   c: tapar la música (corte en Hz) y v: su volumen (la fiesta, detrás de una pared) · fx: [segundo, efecto, volumen] · ton: [segundo, qué nota propia del plano] ·
   y: [segundo, otro cambio de música] · dura: milisegundos antes de pasar sola a la siguiente (si no, lo que se tarda en leerla) */
const PARTITURA={
 'A1 P01':[{m:'cine_hu_puerto',n:0,e:.5,fx:[[.12,'cnCartel']],dura:3500}],
 'A1 P02':[{m:'cine_hu_puerto',otra:1,n:1,s:.5,e:.1,fx:[[.9,'caza',.7],[1.15,'caza',.5]]}],
 'A1 P03':[{m:'cine_hu_taberna',n:1,s:.1,e:.02},{n:2,fx:[[.08,'cnBrindis'],[1.15,'golpeM',.6]]}],
 'A1 P04':[{n:1,c:420,v:.6,fx:[[.25,'puertaLejos'],[1.5,'golpeB',.5]]}],
 'A1 P05':[{m:'cine_hu_sigilo',n:1,s:.4,e:.15},{n:2,fx:[[.15,'golpeM',.4]]}],
 /* se para la música; clic, clic, y la puerta */
 'A1 P06':[{m:'cine_silencio',s:.03,fx:[[.3,'click'],[.95,'click'],[1.35,'puerta']],y:[[1.75,{m:'cine_hu_carta',n:0,e:1.2}]],dura:3200}],
 'A1 P07':[{m:'cine_hu_carta',n:0,dura:3000}],
 'A1 P08':[{m:'cine_hu_carta',otra:1,n:2,s:.6,e:.05,fx:[[.05,'escudo',.6]]}],
 'A1 P09':[{n:1}],
 /* coge la carta: nada. Y luego, todo */
 'A1 P10':[{m:'cine_silencio',s:.05,fx:[[.9,'click',.7]],dura:2300},{m:'cine_hu_alarma',n:2,e:.01,fx:[[0,'cnSobresalto'],[.45,'alarma'],[1.35,'alarma'],[2.25,'alarma',.8]],dura:3000}],
 'A1 P11':[{m:'cine_silencio',s:.03,fx:[[.02,'cnAcordeon'],[1.75,'alarma',.3]],dura:2700}],
 'A1 P12':[{m:'cine_hu_ojorojo',n:2,e:.02,fx:[[0,'megafono'],[.05,'ruidoTV'],[.1,'golpeM']]}],
 'A1 P13':[{m:'cine_hu_caza',n:1,s:.08,e:.02},{m:'cine_hu_caza',n:3,otra:1,s:.05,e:.01,fx:[[.12,'rifle',.8],[.5,'enBala'],[.8,'enBala']]}],
 /* revienta la compuerta: se corta la música y vuelve desde abajo */
 'A1 P14':[{m:'cine_silencio',s:.02,fx:[[0,'cnEstruendo'],[1.3,'golpeB'],[1.75,'golpeB'],[2.1,'golpeB'],[2.5,'golpeB']],y:[[1.5,{m:'cine_hu_contraluz',n:0,e:1.2}]]}],
 'A1 P15':[{m:'cine_hu_contraluz',n:3,otra:1,s:.08,e:.01,fx:[[0,'cnGolpe',.8],[1.6,'click']]}],

 'E4 P01':[{m:'cine_se_llave',n:1,s:.5,e:.6,fx:[[2.1,'fx_llave',.9],[2.4,'golpeMetal']],ton:[[0,0],[2.4,1]],dura:4400}],
 'E4 P02':[{m:'cine_se_hojas',n:1,s:.35,e:.05,fx:[[.05,'puertaLejos'],[.3,'fx_puerta',.8]],dura:4600},{m:'cine_silencio',s:.02,fx:[[0,'cnCampana'],[.02,'golpeMetal']],dura:5200}],
 'E4 P03':[{m:'cine_se_gemas',n:3,s:.4,e:.8,dura:3600},{n:3,ton:[[.25,0]],dura:2800},
  {n:3,fx:[[.4,'click'],[.4,'fx_gema_apaga',.8],[1.9,'click'],[1.9,'fx_gema_apaga',.8]],ton:[[.4,0],[1.9,1]],y:[[.4,{n:2}],[1.9,{n:1}]],dura:3400},{n:1,fx:[[.7,'click'],[.7,'fx_gema_apaga',.9]],ton:[[.7,0]],y:[[.7,{m:'cine_silencio',s:.25}]],dura:3000}],
 'E4 P04':[{m:'cine_se_guardian',n:2,e:.3,fx:[[1.8,'fx_guardian',.9],[1.9,'golpeMetal']],ton:[[1.9,1]],dura:6600}],
 'E4 P05':[{m:'cine_se_negro',n:1,s:.6,e:.3,fx:[[.1,'fx_anillos_paran']],ton:[[.1,0]],dura:9000}],
 'E5 P01':[{m:'cine_di_diario',n:1,s:.6,e:.8,h:.15},{n:1,ton:[[.1,0]]},{n:2}],
 'E5 P02':[{m:'cine_di_comprador',n:0,s:.25,e:1.2,fx:[[.25,'click'],[.25,'fx_radio',.4]],ton:[[.8,0]]},{n:2,fx:[[8.2,'click'],[8.2,'fx_holo_off',.6]],y:[[8.2,{n:0}]]}],
 'E5 P03':[{m:'cine_di_final',n:3,s:.15,e:.01,fx:[[0,'cnGolpe'],[.02,'fx_golpe_titulo']]}]};
/* la entrada de una viñeta (v.k: su plano; v.n0: qué número hace entre las de ese plano). null: esa película aún no tiene partitura */
const partituraDe=v=>{const L=PARTITURA[v.k];return L?L[Math.min(v.n0||0,L.length-1)]:null};
/* los efectos grabados que pide la partitura de un plano, para tenerlos cargados */
const grabadosDe=k=>(PARTITURA[k]||[]).flatMap(q=>(q.fx||[]).map(f=>f[1])).filter(n=>/^fx_/.test(n));
let RELOJ_CINE=[];
function callaPartitura(){for(const r of RELOJ_CINE)clearTimeout(r);RELOJ_CINE=[]}
/* cambia la música: K.vivo() dice si la película sigue abierta */
function musicaCine(q){if(q.n!=null)MUS.intForzado=q.n;MUS.corteForzado=q.c||null;if(q.m&&(q.m!==MUS.forzado||q.otra)){MUS.fund={sale:q.s??.2,espera:q.h||0,entra:q.e??.05};MUS.forzado=q.m;if(q.otra&&MUS.id===q.m)ponMusica(q.m,true)}
 musicaSegunEscena();MUS.fund=null;const ch=MUS.canal;if(ch){const N=[ch.seco,ch.rev,ch.eco];ch.base=ch.base||N.map(n=>n.gain.value);N.forEach((n,i)=>n.gain.setTargetAtTime(ch.base[i]*(q.v??1),AC.currentTime,.12))}
 if(AC&&AC.state==='running')planificar(AC.currentTime+.3)}
function tocaPartitura(q,v,K){callaPartitura();const en=(s,f)=>{const r=setTimeout(()=>{if(K.vivo())try{f()}catch(e){console.error('partitura',v.k,e)}},s*1000);/* lo que entra con el dibujo suena aunque el lector pase enseguida; lo que viene más tarde se va con su viñeta */if(s>.15)RELOJ_CINE.push(r)};
 musicaCine(q);for(const[s,k]of q.y||[])en(s,()=>musicaCine({c:q.c,v:q.v,...k}));for(const[s,n,vo]of q.fx||[])en(s,()=>K.efecto(n,vo));for(const[s,i]of q.ton||[])en(s,()=>v.ton[i]&&v.ton[i][1]())}
