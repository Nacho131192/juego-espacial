/* La Sombra del Leviatán: la banda sonora de las películas, escrita viñeta a viñeta (docs/plan-sonido.md, «Partituras de película»).
   Cada viñeta dice qué suena al aparecer, y la música no se calla de principio a fin. Tres piezas:
     ESCENAS_CINE  las secciones de música (la taberna, la persecución…), que dan vueltas sin fin. Se cambian en el acto, sin esperar al compás.
     cn…           los golpes musicales (una campana, un metal, un acordeón que se muere). Son efectos: su nivel se mide con los demás.
     PARTITURA     la tabla: plano → una entrada por cada viñeta suya, en orden.
   Al cambiar una sección: node herramientas/sonido/nivelar.js --solo escenas   (un golpe: --solo efectos)
   Para saber si se calla:  node herramientas/sonido/musica-cine.js a1          Para oírlo:  node herramientas/sonido/grabar-cine.js a1 salida.mp4 */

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
   La música no se calla nunca: todas las secciones dan vueltas sin fin y llevan debajo un colchón de acordes en el registro medio, el que da
   cualquier altavoz, en el que cada acorde pisa el final del anterior. Los golpes, los bajos y la melodía van encima.
     db: nivel buscado a plena intensidad (lo mide nivelar.js, una vez por intensidad: con menos instrumentos no suena más flojo) ·
     cp: pasos por compás (12: seis por ocho) · prog: acorde de cada compás · m: melodía, grado:pasos (4 2 0 1 2 es el motivo del Leviatán) ·
     cama: volumen del colchón · f(M, paso, instante, canal, lo que dura un paso, intensidad): lo que toca. Sin f, la orquesta común (tocaSeccion):
     voz y oct: quién lleva la melodía y en qué octava · arp [quién, notas del acorde, cada cuántos pasos, volumen, octava] · bajo: x la tónica, q la quinta, o la octava ·
     perc: [golpe, dibujo, volumen, desde qué intensidad, tono] · coro: desde qué intensidad canta el coro */
Object.assign(ESCALAS,{mixolidio:[0,2,4,5,7,9,10]});
const leeEscena=(txt,cp)=>{const o={};let st=0;for(const c of(txt||'').split('|')){let b=0;for(const k of c.trim().split(/\s+/)){if(!k)continue;const[d,l]=k.split(':'),n=+l||1;if(d!=='.')o[st+b]=[+d,n];b+=n}st+=cp}return o};
const SAL1=ch=>[ch.seco,ch.rev],SAL2=ch=>[ch.seco,ch.rev,ch.eco],MOTIVO_PELI='4:8 2:4 0:4|1:8 2:8|5:8 4:4 2:4|4:16|4:8 6:4 7:4|6:8 4:8|8:8 7:4 6:4|4:16';
/* la misma nota, en la octava que empieza en `lo` */
const enOctava=(n,lo)=>{while(n>=lo+12)n-=12;while(n<lo)n+=12;return n};
const camaI=(D,t,dur,A,v,o)=>sostI(D,t,dur,[0,1,2].map(k=>enOctava(A[k],57)),v,{a:.1,r:.55,filt:1500,filt2:2000,...o});
/* cuántos compases seguidos dura el acorde que empieza en este (0 si ya venía sonando) */
const duraAcorde=(M,b)=>{const P=M.prog;if(b&&P[b-1]===P[b])return 0;let k=1;while(b+k<P.length&&P[b+k]===P[b])k++;return k};
const VOCES_PELI={
 trompa:(D,E,t,l,n,v)=>{trompaI(D,t,l*1.05,n,v);sostI(D,t,l,n,v*.22,{a:.05,r:.2,filt:1600})},metal:(D,E,t,l,n,v)=>metalI(D,t,l*.95,n,v*.66,{brillo:2600}),
 cristal:(D,E,t,l,n,v)=>{cristalI(E,t,l*1.3,n,v*.55);sostI(D,t,l,n,v*.26,{a:.08,r:.25,filt:2400})},coro:(D,E,t,l,n,v)=>{coroI(D,t,l,[n],v*1.1);sostI(D,t,l,n,v*.34,{a:.1,r:.3,filt:2200})},
 cuerda:(D,E,t,l,n,v)=>sostI(D,t,l,n,v*.62,{a:.06,r:.25,filt:2800}),acordeon:(D,E,t,l,n,v)=>acordeonI(D,t,l*.93,[n],v*.6),
 zumbido:(D,E,t,l,n,v)=>{osc(E,t,l,'pulso',mf(n),mf(n),v*.6,{a:.04,filt:1900,vib:13,vibP:.008,vibD:.1});sostI(D,t,l,n,v*.26,{a:.05,r:.15,onda:'pulso',filt:1500,trem:11,hondo:.4})}};
const ARPEGIO_PELI={arpa:(D,E,t,d,n,v)=>arpaI(E,t,n,v,.9),cristal:(D,E,t,d,n,v)=>cristalI(E,t,.9,n,v*.6),pizz:(D,E,t,d,n,v)=>pizzI(D,t,n,v*1.4),cuerda:(D,E,t,d,n,v)=>cuerdaI(D,t,d*1.7,n,v*1.2)};
/* la orquesta común */
function tocaSeccion(M,p,t,ch,d,I){const cp=M.cp,s=p%M.L,i=s%cp,b=s/cp|0,A=acorde(M,M.prog[b]),D=SAL1(ch),E=SAL2(ch);
 if(M.arp){const[k,q,cada,v,oc=12]=M.arp;if(i%cada===0){const z=q[(s/cada)%q.length|0];if(z!=null)ARPEGIO_PELI[k](D,E,t+humo(5),d*cada,A[z%4]+oc+12*(z>>2),v*(i%(cada*4)?.85:1))}}
 if(M.bajo&&I){const c=M.bajo[i];if(c&&c!=='.'){let l=1;while(i+l<cp&&M.bajo[i+l]==='.')l++;const r=enOctava(A[0],33),n=c==='q'?enOctava(A[2],33):c==='o'?r+12:r;if(l>3)sostI(D,t,l*d,[n,n+12],.045,{a:.04,r:.2,filt:800});else{cuerdaI(D,t+humo(4),d*l*.95,n,.075);cuerdaI(D,t+humo(4),d*l*.95,n+12,.045)}}}
 for(const[k,q,v,de=1,to=1]of M.perc||[])if(I>=de){const f=fuerzaG(q[s%q.length]);if(f)golpeK(D,t+humo(4),k,vari(v*f,.12),to)}
 if(M.coro&&I>=M.coro&&i===0){const k=duraAcorde(M,b);if(k)coroI(D,t,k*cp*d,[0,1,2].map(j=>enOctava(A[j],60)),.05)}
 if(I>=3&&s===0)golpeK(D,t,'choque',.2);
 const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],M.oct),tt=t+humo(6),l=m[1]*d;VOCES_PELI[M.voz](D,E,tt,l,n,[.06,.075,.08,.085][I]);if(I>=2&&M.doble)VOCES_PELI[M.doble](D,E,tt,l,n-12,.055)}}
Object.assign(ESCENAS_CINE,{
 /* ===== LA HUIDA (A1) ===== */
 cine_hu_puerto:{n:'Puerto Garfio',db:-26.5,bpm:78,modo:'eolico',prog:[0,0,5,5,2,2,6,6],m:MOTIVO_PELI,cama:.024,f(M,p,t,ch,d,I){const s=p%128,i=s%16,A=acorde(M,M.prog[s>>4]),D=SAL1(ch);
  if(s%32===0){sostI(D,t,32*d,[A[0]-12,A[2]-12],.05,{a:.1,r:.9,filt:700});golpeK(D,t,'timbal',.36,.9)}
  if(i%2===0)arpaI(SAL2(ch),t+humo(6),A[[0,2,1,2,3,2,1,2][i/2]]+12,.028,.9);if(I>=2&&(i===0||i===10))golpeK(D,t,'taiko',i?.16:.26,.85);
  const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],12);trompaI(D,t+humo(8),m[1]*d*1.05,n,.085);if(I>=2)sostI(D,t,m[1]*d,n+12,.035,{a:.1,filt:2400})}}},
 /* la canción de la taberna, en seis por ocho: los piratas cantan el motivo del Leviatán sin saber lo que es */
 cine_hu_taberna:{n:'La canción de la taberna',db:-27,bpm:168,cp:12,modo:'dorico',prog:[0,0,0,6,0,3,0,0, 3,3,0,0,6,6,0,0],cama:.012,m:'4:2 4:2 2:2 0:2 1:2 2:2|3:2 2:2 1:2 0:6|4:2 4:2 2:2 0:2 1:2 2:2|1:2 -1:2 1:2 3:6|4:2 5:2 6:2 7:4 6:2|5:2 3:2 5:2 7:6|4:2 2:2 0:2 3:2 1:2 -1:2|0:6 0:6|5:4 5:2 6:4 5:2|3:6 5:6|4:4 4:2 5:4 4:2|2:6 4:6|6:4 6:2 8:4 6:2|5:2 4:2 3:2 1:6|4:2 3:2 2:2 3:2 1:2 -1:2|0:6 0:6',
  f(M,p,t,ch,d,I){const s=p%M.L,i=s%12,bar=s/12|0,A=acorde(M,bar%8===6&&i>=6?6:M.prog[bar]),D=SAL1(ch);
   if(i===0||i===6){const n=(i&&bar%8!==6?A[2]-12:A[0])-12;osc(D,t,.3,'calida',mf(n),mf(n),.16,{a:.004,filt:900,filt2:300});golpeK(D,t,'bombo',i?.16:.34)}
   if(i===4||i===10)acordeonI(D,t,d*1.5,[A[0],A[1],A[2]],.02);if(i===6)golpeK(D,t+humo(5),I>=2?'palma':'aro',I>=2?.3:.12);if(I>=2&&(i===2||i===8))golpeK(D,t,'maraca',.12);
   const m=M.melo[s];if(m){const N=[gradoMidi(M,m[0],24)];if(I>=2)N.push(gradoMidi(M,m[0]-2,24));acordeonI(D,t+humo(6),m[1]*d*.9,N,.045);if(I>=2)osc(D,t,m[1]*d,'suave',mf(N[0]+12),mf(N[0]+12),.02,{a:.01,vib:5.5,vibP:.006,vibD:.1})}
   /* el barullo: voces sueltas y alguna jarra */
   if(p%5===0)coroI([ch.rev],t+Math.random()*.1,.1+Math.random()*.16,[43+Math.random()*14],.035);if(Math.random()<.02)tin(D,t,.02,2500+Math.random()*900,.3)}},
 /* de puntillas: la misma canción, pellizcada y despacio, sobre unas cuerdas que contienen el aliento */
 cine_hu_sigilo:{n:'De puntillas',db:-26.5,bpm:104,modo:'armonica',prog:[0,0,5,4,0,3,5,4],cama:.026,trem:7,m:'4:2 .:2 2:2 .:2 0:2 .:2 1:2 2:2|3:2 .:6 0:2 .:6|5:2 .:2 4:2 .:2 2:2 .:2 1:2 2:2|1:2 .:2 -1:2 .:10|4:2 .:2 7:2 .:2 4:2 .:2 2:2 0:2|3:2 .:2 5:2 .:2 7:2 .:6|5:2 .:2 4:2 .:2 2:2 .:2 0:2 2:2|1:2 .:2 4:2 .:2 6:2 .:6',f(M,p,t,ch,d,I){const s=p%128,i=s%16,b=s>>4,A=acorde(M,M.prog[b]),D=SAL1(ch);
  if(i===0||i===8)pizzI(D,t+humo(6),A[0]-12,.2);if(i===6)pizzI(D,t+humo(6),A[2]-24,.15);if(i===14)pizzI(D,t+humo(6),acorde(M,M.prog[(b+1)%8])[0]-13,.13);
  if(i%2===0)cuerdaI(D,t+humo(4),d*1.3,A[[0,2,1,2][(i>>1)%4]]+(I>=2?0:12),.026);
  if(i===4||i===12)golpeK(D,t+humo(4),'aro',.13);if(I>=2&&i%4===2)golpeK(D,t,'plato',.05);
  const m=M.melo[s];if(m)pizzI(SAL2(ch),t+humo(8),gradoMidi(M,m[0],24),.12);if(I>=2&&i===0){sostI(D,t,16*d,[50,51],.02,{a:.1,r:.4,filt:900,trem:6,hondo:.5});golpeK(D,t,'timbal',.2,.8)}}},
 cine_hu_carta:{n:'La Carta del Vacío',db:-26,bpm:74,modo:'eolico',prog:[0,5,2,6,0,5,3,4],cama:.026,m:'4:4 2:2 0:2 1:4 2:4|5:6 4:2 2:8|4:4 6:4 9:8|8:4 7:4 6:8|7:4 6:2 4:2 2:4 4:4|5:6 7:2 9:8|7:4 5:4 3:4 5:4|4:8 8:8',f(M,p,t,ch,d,I){const s=p%128,i=s%16,A=acorde(M,M.prog[s>>4]),D=SAL1(ch),E=SAL2(ch);
  if(i===0){sostI(D,t,16*d,[A[0]+24,A[2]+24],.011,{a:.3,r:.8,filt:4200,trem:5,hondo:.25});sostI(D,t,16*d,[A[0]-12,A[0]],.045,{a:.1,r:.8,filt:800});if(I>=2)coroI(D,t,16*d,[A[0],A[1],A[2]],.06)}
  if(i%2===0)cristalI(E,t+humo(6),.9,A[[0,2,3,1,2,3,1,2][i>>1]]+24,.014);
  const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],24);cristalI(E,t+humo(8),m[1]*d*1.3,n,.045);trompaI(D,t+humo(8),m[1]*d,n-12,I>=2?.08:.065)}}},
 cine_hu_alarma:{n:'La alarma',db:-27.5,bpm:138,modo:'frigio',prog:[0,0,1,1,0,0,6,1],cama:.018,trem:13,m:'0:8 1:4 0:4|2:12 1:4|1:8 3:4 1:4|4:16|0:8 1:4 0:4|4:12 2:4|3:8 1:8|1:8 3:8',f(M,p,t,ch,d,I){const s=p%128,i=s%16,b=s>>4,D=SAL1(ch),r=enOctava(acorde(M,M.prog[b])[0],38);
  if(i===0)sostI(D,t,16*d,[62,63,69],.02,{a:.04,r:.2,filt:3200,trem:13,hondo:.6});if(i%2===0){const n=r+[0,0,1,0,0,0,1,b%2?-2:3][i/2];cuerdaI(D,t,d*1.6,n+12,.075);cuerdaI(D,t,d*1.6,n,.06)}
  if('x..x..x.x..x..x.'[i]==='x')golpeK(D,t,'taiko',i%8?.32:.5,.9);if(I>=2&&(i===4||i===12))golpeK(D,t,'caja',.2);if(I>=2&&s>=124)golpeK(D,t,'tom',.2+.05*(s-124),1-.08*(s-124));
  const m=M.melo[s];if(m)metalI(D,t+humo(4),m[1]*d*.9,gradoMidi(M,m[0],12),I>=2?.05:.035,{brillo:2200})}},
 /* Ojo Rojo por el intercomunicador: metales graves, a pisotones */
 cine_hu_ojorojo:{n:'La voz de Ojo Rojo',db:-27,bpm:96,modo:'frigio',prog:[0,0,0,1,0,6,1,0],cama:.022,trem:12,m:'0:4 .:2 0:2 1:6 .:2|0:4 .:2 -1:2 -3:6 .:2|0:4 .:2 0:2 3:6 .:2|1:8 3:8|4:4 .:2 4:2 5:6 .:2|3:4 .:2 1:2 -1:6 .:2|1:4 3:4 5:4 3:4|1:8 0:8',f(M,p,t,ch,d,I){const s=p%128,i=s%16,D=SAL1(ch),A=acorde(M,M.prog[s>>4]);
  if(s%32===0)sostI(D,t,32*d,[62,63],.014,{a:.1,r:.4,filt:2600,trem:12,hondo:.6});if(i%2===0)cuerdaI(D,t+humo(4),d*1.6,A[0]+(i%8===6?1:0),.045);if(i===0||i===6||i===8)golpeK(D,t,'taiko',i===6?.3:.5,.8);if(i>=13)golpeK(D,t+humo(3),'caja',.07+.04*(i-13));if(i===8)golpeK(D,t,'yunque',.1,.7);
  const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],12);metalI(D,t,m[1]*d*.9,[n-12,n-5,n],.075,{brillo:2100});osc(D,t,m[1]*d,'calida',mf(n-12),mf(n-12),.12,{a:.006,filt:600})}}},
 /* la persecución: la canción de la taberna otra vez, en menor, con tambores y casi al doble */
 cine_hu_caza:{n:'¡Cogedlos!',db:-27,bpm:196,cp:12,modo:'eolico',prog:[0,0,5,6,0,3,4,0, 3,3,0,0,5,6,4,4],cama:.02,m:'4:2 4:2 2:2 0:2 1:2 2:2|3:2 2:2 1:2 0:6|5:2 5:2 4:2 2:2 4:2 5:2|6:6 8:6|7:4 6:2 4:2 2:2 0:2|3:2 5:2 7:2 5:6|4:2 5:2 4:2 1:6|0:12|3:2 3:2 5:2 7:4 5:2|3:2 2:2 3:2 5:6|4:2 4:2 7:2 9:4 7:2|4:6 2:6|5:2 5:2 7:2 9:4 7:2|6:2 8:2 10:2 8:6|4:2 5:2 4:2 8:4 4:2|1:6 4:6',f(M,p,t,ch,d,I){const s=p%M.L,i=s%12,bar=s/12|0,A=acorde(M,M.prog[bar]),D=SAL1(ch);
  if(i%2===0){const n=A[[0,0,2,0,0,1][i/2]]-12,a=i%6?.75:1;cuerdaI(D,t+humo(4),d*1.7,n,.085*a);cuerdaI(D,t+humo(4),d*1.7,n+12,.045*a)}
  if('x.....x.x...'[i]==='x')golpeK(D,t,'taiko',i===8?.26:.46,.9);if(i===0)golpeK(D,t,'bombo',.5);if(I>=2&&i===6)golpeK(D,t,'caja',.26);if(I>=2&&bar%4===3&&i>=8&&i%2===0)golpeK(D,t,'caja',.16);if(I>=2&&i%4===0)golpeK(D,t,'platoA',.05);if(I>=3&&s===0)golpeK(D,t,'choque',.24);
  const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],24);metalI(D,t+humo(4),m[1]*d*.9,I>=3?[n,n-12]:n-12,.055,{brillo:3000});sostI(D,t,m[1]*d*.95,n,.03,{a:.015,r:.06,filt:3200})}}},
 /* «Pues abrámonos paso»: el motivo, entero y de frente */
 cine_hu_contraluz:{n:'A contraluz',db:-27,bpm:104,modo:'eolico',prog:[0,0,5,6,0,5,6,6],cama:.024,m:'4:8 2:4 0:4|1:8 2:8|2:4 4:4 5:8|6:6 4:2 6:8|7:8 4:4 2:4|5:8 7:8|8:6 7:2 6:8|8:16',f(M,p,t,ch,d,I){const s=p%128,i=s%16,A=acorde(M,M.prog[s>>4]),D=SAL1(ch);
  if(i%2===0){const n=A[0]-12;cuerdaI(D,t,d*1.6,n,.08*(i%8?.75:1));cuerdaI(D,t,d*1.6,n+(i%4?12:19),.04)}if(i===0||i===8)golpeK(D,t,'taiko',i?.3:.46,.85);if(i===14||i===15)golpeK(D,t,'taiko',.2,.95);
  if(i===0)golpeK(D,t,'timbal',.4);if(I>=3&&i===0)coroI(D,t,16*d,[A[0]+12,A[1]+12,A[2]+12],.05);if(I>=2&&(i===4||i===12))golpeK(D,t,'caja',.16);if(I>=3&&s===0)golpeK(D,t,'choque',.22);
  const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],12);metalI(D,t+humo(4),m[1]*d*.95,I>=2?[n,n+12]:n,.06,{brillo:2700});trompaI(D,t,m[1]*d,n,.07)}}},

 /* ===== SOLTAR AMARRAS Y LA VICTORIA (A2 y A3) ===== */
 cine_sa_salida:{n:'La salida',db:-27.5,bpm:126,modo:'dorico',prog:[0,0,3,3,6,6,0,0],cama:.022,voz:'metal',oct:12,doble:'trompa',coro:3,m:'0:4 4:8 5:4|4:4 2:4 0:8|3:4 7:8 8:4|7:12 5:4|6:4 8:4 10:8|9:4 8:4 6:8|7:8 4:4 2:4|0:12 2:4',
  arp:['cuerda',[0,2,1,2,3,2,1,2],2,.03,0],bajo:'x.x.x.x.x.x.x.q.',perc:[['taiko','x..x..x.x..x..x.',.4,1,.9],['caja','....x.......x...',.24,2],['platoA','..x...x...x...x.',.05,2],['timbal','x...............',.3,3]]},
 cine_tr_triunfo:{n:'La victoria',db:-27,bpm:116,modo:'jonico',prog:[0,3,4,0,5,3,4,0],cama:.024,voz:'metal',oct:12,doble:'trompa',coro:3,m:'0:4 0:2 2:2 4:8|5:4 3:4 5:8|4:4 4:2 6:2 8:8|7:12 4:4|5:4 5:2 7:2 9:8|7:4 5:4 3:8|4:4 6:4 8:4 6:4|7:12 4:4',
  arp:['cuerda',[0,1,2,1],2,.03,12],bajo:'x...q...x...q...',perc:[['timbal','x.......x.......',.34],['caja','x.ggx.g.x.ggx.gg',.16,2],['platoA','....x.......x...',.06,2]]},
 cine_tr_frontera:{n:'Tres luces',db:-26,bpm:84,modo:'eolico',prog:[0,0,5,5,2,2,6,6],cama:.026,voz:'cristal',oct:24,doble:'trompa',coro:2,m:MOTIVO_PELI,arp:['arpa',[0,2,1,2,3,2,1,2],2,.03],bajo:'x.......q.......',perc:[['taiko','x..g............',.3,2,.8]]},

 /* ===== LA RUTA DEL LEVIATÁN (B1, B2 y F4) ===== */
 cine_lv_eco:{n:'El que duerme',db:-26.5,bpm:80,modo:'eolico',prog:[0,0,5,5,3,3,4,4],cama:.028,voz:'trompa',oct:12,doble:'coro',coro:2,m:'0:12 2:4|4:12 2:4|5:8 7:8|4:12 2:4|3:8 5:8|7:12 5:4|8:6 7:2 4:8|1:12 4:4',arp:['arpa',[0,2,3,2,5,3,2,1],2,.03,0],bajo:'x...............',perc:[['timbal','x...............x.......g.......',.34,1,.85],['taiko','..........x.....',.2,3,.8]]},
 /* la canción de trabajo de los balleneros: tirar del cabo, a golpe de bota */
 cine_lv_balleneros:{n:'La canción de los balleneros',db:-27,bpm:138,cp:12,modo:'eolico',prog:[0,0,6,0,0,3,4,0, 2,2,6,6,3,3,4,4],cama:.02,voz:'acordeon',oct:24,doble:'trompa',coro:3,m:'0:4 0:2 2:4 2:2|4:4 2:2 0:6|1:4 1:2 3:4 1:2|0:12|4:4 4:2 7:4 6:2|5:4 3:2 5:6|4:4 1:2 4:4 1:2|0:12|4:4 4:2 6:4 4:2|2:6 4:6|3:4 3:2 6:4 3:2|1:6 3:6|5:4 5:2 7:4 5:2|3:4 5:2 7:6|4:2 3:2 1:2 4:4 1:2|4:12',
  arp:['cuerda',[0,2,1],2,.03,0],bajo:'x.....q.....',perc:[['taiko','x...........',.46,1,.8],['bombo','x.....g.....',.4],['yunque','......x.....',.1,2,.8],['palma','......x.....',.22,3]]},
 /* el corazón del Anciano: late todo el rato */
 cine_lv_corazon:{n:'El corazón del Anciano',db:-26,bpm:76,modo:'eolico',prog:[0,0,3,3,5,5,4,4],cama:.028,voz:'cuerda',oct:24,doble:'trompa',coro:2,m:'0:8 1:4 2:4|1:4 0:12|3:8 5:4 3:4|7:12 5:4|5:8 4:4 2:4|5:12 4:4|4:8 1:8|1:12 4:4',arp:['cuerda',[0,2,1,2],2,.028,0],bajo:'x.......x.......',perc:[['taiko','x..g....x..g....',.4,1,.72],['timbal','x...............',.24,2,.8]]},
 cine_lv_canto:{n:'Canta',db:-26.5,bpm:78,modo:'dorico',prog:[0,3,3,6,0,2,6,4],cama:.028,voz:'coro',oct:12,doble:'trompa',coro:2,m:'7:8 9:8|5:12 7:4|7:8 5:8|3:12 4:4|4:8 7:8|9:12 8:4|8:8 6:8|4:16',arp:['arpa',[0,2,3,5,3,2,1,2],2,.03],bajo:'x.......q.......',perc:[['timbal','x...............',.34,1,.9],['taiko','x.........x.....',.26,3,.85]]},

 /* ===== EL CANTO DEL ENJAMBRE (C1 y C2) ===== */
 cine_en_marea:{n:'La marea',db:-27,bpm:96,modo:'frigio',prog:[0,0,1,1,0,0,6,1],cama:.022,trem:11,voz:'zumbido',oct:24,doble:'metal',coro:3,m:'0:4 1:4 0:4 1:4|4:8 2:8|1:4 3:4 5:4 3:4|3:12 1:4|4:4 5:4 4:4 2:4|6:8 4:8|6:4 5:4 3:4 1:4|1:12 3:4',arp:['cuerda',[0,3,0,2,0,3,1,2],2,.034,0],bajo:'x..x..x..x..x.x.',perc:[['sonajero','x..x..x..x..x.x.',.13],['taiko','x.....x.........',.34],['caja','....g.......x...',.14,3]]},
 /* una tarde cualquiera en la colonia: una caja de música, en mayor */
 cine_en_colonia:{n:'Una tarde cualquiera',db:-26,bpm:96,raiz:41,modo:'jonico',prog:[0,5,3,4,0,5,1,4],cama:.024,voz:'cristal',oct:24,doble:'cuerda',m:'4:4 2:4 4:4 7:4|5:8 4:4 2:4|3:4 5:4 7:4 5:4|4:12 1:4|4:4 2:4 4:4 7:4|9:8 7:4 5:4|8:4 7:4 5:4 3:4|4:16',arp:['arpa',[0,2,1,2],2,.034,0],bajo:'x.......q.......',perc:[['maraca','..g...g...g...g.',.1,2]]},
 /* la Armada: tambor de regimiento y metales. Es la marcha del almirante Hask */
 cine_en_cuarentena:{n:'La Armada',db:-27,bpm:112,modo:'armonica',prog:[0,0,3,4,0,5,4,0],cama:.02,voz:'metal',oct:12,doble:'trompa',m:'0:6 0:2 2:4 4:4|4:8 2:8|3:6 3:2 5:4 7:4|6:12 4:4|7:6 7:2 4:4 2:4|5:8 7:8|6:4 4:4 1:4 6:4|7:12 4:4',arp:['cuerda',[0,0,2,0,1,0,2,0],2,.03,0],bajo:'x...x...x...x.q.',perc:[['caja','x.ggx.ggx.ggxgxg',.2],['timbal','x.......x.......',.34],['bombo','x.......x.......',.3,2]]},
 cine_en_jaula:{n:'La jaula',db:-26,bpm:80,modo:'frigio',prog:[0,0,5,5,1,1,0,0],cama:.026,trem:9,voz:'coro',oct:12,doble:'zumbido',coro:3,m:'4:8 2:8|4:12 5:4|7:8 5:8|7:12 5:4|5:8 3:8|1:12 3:4|2:12 1:4|0:16',arp:['cuerda',[0,2,1,2,3,2,1,2],2,.03,0],bajo:'x.....x.........',perc:[['taiko','x.....g.........',.34,1,.8],['sonajero','x..x..x..x..x.x.',.1,2]]},
 cine_en_colonos:{n:'Los que quedaron',db:-26,bpm:76,modo:'eolico',prog:[0,5,2,6,3,0,4,4],cama:.028,voz:'cuerda',oct:24,doble:'trompa',coro:3,m:'2:6 1:2 0:8|5:6 4:2 2:8|4:6 5:2 4:4 2:4|1:12 3:4|3:6 4:2 5:8|4:6 2:2 0:8|1:8 4:8|4:16',arp:['arpa',[0,2,1,2,3,2,1,2],2,.032],bajo:'x.......q.......',perc:[['timbal','x...............',.24,2,.9]]},

 /* ===== EL CORAZÓN DEL VELO (D1, D2 y D3) ===== */
 cine_ve_niebla:{n:'Pesa, ¿verdad?',db:-26,bpm:84,modo:'frigio',prog:[0,0,1,1,3,3,0,0],cama:.028,voz:'cristal',oct:24,doble:'trompa',coro:2,m:'7:6 8:2 7:8|4:12 7:4|5:6 8:2 5:8|3:12 5:4|7:6 10:2 7:8|5:12 3:4|4:6 3:2 2:8|0:16',arp:['cristal',[0,2,3,2,1,2,3,2],2,.03],bajo:'x.......x.......',perc:[['taiko','x..g............',.3,2,.8],['timbal','x...............',.3,3,.9]]},
 cine_ve_archivo:{n:'Los que la llevaron',db:-26,bpm:80,modo:'dorico',prog:[0,0,3,3,6,6,4,4],cama:.028,voz:'cristal',oct:24,doble:'cuerda',coro:2,m:'0:4 4:4 7:8|9:12 7:4|7:4 5:4 3:8|5:12 7:4|9:4 8:4 6:8|8:12 6:4|8:4 6:4 4:8|4:16',arp:['arpa',[0,2,1,2,3,2,1,2],2,.032,0],bajo:'x.......q.......',perc:[['timbal','x...............',.28,3,.9]]},
 cine_ve_roto:{n:'Las luces se apagan',db:-26,bpm:72,modo:'frigio',prog:[0,0,1,1,5,5,1,0],cama:.03,voz:'trompa',oct:12,doble:'cuerda',coro:2,m:'4:12 2:4|2:12 0:4|1:12 3:4|5:8 3:8|2:12 4:4|0:12 2:4|1:8 3:8|0:16',arp:['cuerda',[0,2,1,2],2,.03,0],bajo:'x.......x.......',perc:[['timbal','x...............',.3,1,.8],['taiko','..........g.....',.4,2,.7]]},

 /* ===== EL ARCA (E1, E2 y E3) ===== */
 cine_ar_luces:{n:'La llave entera',db:-26.5,bpm:84,modo:'dorico',prog:[0,0,3,3,0,0,4,4],cama:.028,voz:'trompa',oct:12,doble:'coro',coro:2,m:'0:8 2:8|4:12 7:4|5:8 4:8|3:12 2:4|0:8 2:8|4:8 7:8|6:8 4:8|4:16',arp:['cristal',[0,2,1,3,2,3,1,2],2,.032],bajo:'x.......q.......',perc:[['timbal','x...............',.34],['taiko','x.....x...x.....',.24,3,.85]]},
 cine_ar_rendija:{n:'La rendija',db:-26,bpm:76,modo:'dorico',prog:[0,0,6,6,3,3,0,0],cama:.03,voz:'coro',oct:12,doble:'cristal',coro:3,m:'4:8 6:8|7:12 6:4|8:8 6:8|3:12 6:4|5:8 7:8|10:12 7:4|9:8 7:8|4:16',arp:['arpa',[0,2,3,2,1,2,3,2],2,.03],bajo:'x...............',perc:[['timbal','x...............',.26,2,.85]]},
 cine_ar_cruzar:{n:'Hacia la luz',db:-25.5,bpm:88,raiz:41,modo:'lidio',prog:[0,0,1,1,4,4,0,0],cama:.028,voz:'coro',oct:12,doble:'trompa',coro:2,m:'4:8 7:8|9:12 7:4|8:8 10:8|12:12 10:4|11:8 8:8|6:8 8:8|9:8 7:8|7:16',arp:['arpa',[0,2,3,5,3,2,1,2],2,.032],bajo:'x.......q.......',perc:[['timbal','x...............',.34],['taiko','x.........x.....',.24,3,.9]]},

 /* ===== SELLAR (E4) ===== */
 cine_se_llave:{n:'La llave gira',db:-26,bpm:80,modo:'dorico',prog:[0,3,0,6,0,3,6,4],cama:.028,voz:'trompa',oct:12,doble:'coro',coro:2,m:'0:4 2:4 4:8|5:4 4:4 3:8|0:4 2:4 4:4 7:4|6:12 8:4|9:4 7:4 4:8|5:4 7:4 5:8|6:4 8:4 6:8|4:16',arp:['arpa',[0,2,1,2],2,.03],bajo:'x.......q.......',perc:[['timbal','x...............',.26,2,.9]]},
 /* las hojas se acercan: el bajo sube semitono a semitono y se queda uno antes de llegar. Lo que falta lo pone la campana */
 cine_se_hojas:{n:'Las hojas se cierran',db:-26.5,bpm:76,L:64,f(M,p,t,ch,d){const D=SAL1(ch),k=Math.min(1,.35+p/26),n=33+Math.min(4,p>>2);
  if(p%4===0){sostI(D,t,4*d,[n,n+7,n+12],.06,{a:.04,r:.16,filt:700+1100*k,trem:p>=12?9:0,hondo:.4});sostI(D,t,4*d,[n+24,n+31],.03,{a:.04,r:.2,filt:1200+1200*k,trem:p>=12?9:0,hondo:.4});coroI(D,t,4*d,p>=8?[n+24,n+25]:[n+24],.03+.03*k);golpeK(D,t,'taiko',.3+.35*k,.7);golpeK(D,t+d*.5,'taiko',.14+.16*k,.75)}if(p%2===0)golpeK(D,t,'timbal',.1+.2*k);if(p>=16)golpeK(D,t,'caja',.05+.09*k)}},
 /* la puerta ya está cerrada: el acorde al que le faltaba un semitono, a todo coro */
 cine_se_sellada:{n:'La puerta, sellada',db:-26.5,bpm:76,modo:'eolico',prog:[0,0,5,5,3,3,4,4],cama:.03,voz:'trompa',oct:12,doble:'metal',coro:1,m:'0:8 4:8|7:12 4:4|5:8 7:8|9:12 7:4|7:8 5:8|3:12 5:4|4:8 1:8|4:16',arp:['cuerda',[0,2,1,2],2,.03,0],bajo:'x.......x.......',perc:[['timbal','x.......g.......',.4,1,.85],['taiko','x...............',.36,2,.7]]},
 /* tres gemas, tres voces: la intensidad es cuántas quedan encendidas. Sin ninguna, el acorde se vuelve menor */
 cine_se_gemas:{n:'Una a una',db:-26,bpm:80,L:128,m:'4:8 2:4 0:4|1:8 2:8|5:8 4:4 2:4|4:16|4:8 2:4 0:4|1:8 2:8|3:8 1:8|0:16',modo:'jonico',f(M,p,t,ch,d,I){const D=SAL1(ch),E=SAL2(ch),s=p%128,i=s%16,b=s>>4,g=[0,0,3,3,0,0,4,0][b],A=I?acorde(M,g):[50,53,57,60].map(n=>n+[0,0,-2,-2,0,0,-5,0][b]);
  if(i===0){camaI(D,t,16*d,A,.03);sostI(D,t,16*d,[enOctava(A[0],38),enOctava(A[2],38)],.035,{a:.08,r:.4,filt:800})}if(i%2===0)arpaI(E,t+humo(6),A[[0,2,1,2][(i>>1)%4]]+12,I?.034:.026);if(I>=2&&i%4===2)cristalI(E,t+humo(8),1.2,A[[1,2,0,3][i>>2]]+24,.024);
  const m=M.melo[s];if(m&&I!==0){const n=gradoMidi(M,m[0],24);if(I>=3)cristalI(E,t,m[1]*d*1.2,n,.04);sostI(D,t,m[1]*d,I>=2?n:n-12,.032,{a:.07,r:.25,filt:2300})}else if(m)sostI(D,t,m[1]*d,A[2]+(m[1]>8?0:12),.03,{a:.1,r:.3,filt:1700})}},
 /* el Guardián se inclina: acordes de iglesia, y en mayor */
 cine_se_guardian:{n:'El Guardián se inclina',db:-25.5,bpm:80,modo:'mixolidio',prog:[3,6,0,0,3,6,0,4],cama:.03,voz:'trompa',oct:12,doble:'coro',coro:1,m:'7:8 5:8|6:8 8:8|9:12 7:4|9:16|10:8 12:8|8:8 6:8|7:12 4:4|4:16',arp:['arpa',[0,2,1,2,3,2,1,2],2,.028],bajo:'x.......x.......',perc:[['timbal','x...............',.36,1,.85]]},
 /* el Arca se apaga: un lamento, con el bajo que baja de cuatro en cuatro y vuelve a empezar */
 cine_se_negro:{n:'Negro',db:-26,bpm:76,modo:'eolico',prog:[0,6,5,4,0,6,5,4],cama:.03,voz:'cuerda',oct:12,doble:'trompa',coro:2,m:'7:12 8:4|6:12 7:4|5:12 4:4|4:12 1:4|9:12 8:4|8:8 6:8|7:8 5:8|4:16',arp:['arpa',[0,2,1,2],2,.03],bajo:'x.......x.......',perc:[['timbal','x...............',.24,2,.8]]},

 /* ===== EL EPÍLOGO (E5) ===== */
 /* el diario: el motivo en mayor, con arpa y cristal. La única música cálida del final */
 cine_di_diario:{n:'Días después',db:-26,bpm:84,raiz:41,modo:'jonico',prog:[0,4,5,3,0,2,3,4],cama:.026,voz:'cristal',oct:24,doble:'cuerda',m:'4:8 2:4 0:4|1:8 2:8|0:8 2:4 4:4|3:12 5:4|4:8 7:8|6:8 4:8|5:4 4:4 3:4 0:4|1:12 4:4',arp:['arpa',[0,2,1,2,4,2,1,2],2,.036,0],bajo:'x.......q.......'},
 /* dos puntos dorados que miran: cuerdas con reloj */
 cine_di_comprador:{n:'El que espera',db:-26.5,bpm:88,modo:'frigio',prog:[0,0,1,1,0,0,6,1],cama:.026,trem:5,voz:'cristal',oct:24,doble:'trompa',m:'4:6 4:2 1:8|2:8 1:8|3:6 3:2 1:8|1:12 3:4|4:6 4:2 1:8|2:8 4:8|6:6 5:2 3:8|1:16',arp:['cuerda',[0,2,0,1],2,.034,0],bajo:'x.....x.........',perc:[['aro','x...x...x...x...',.1],['taiko','x..g............',.32,2,.7]]},
 cine_di_final:{n:'La sombra del Leviatán',db:-27,bpm:86,modo:'eolico',prog:[0,0,5,5,2,2,6,6],cama:.024,m:MOTIVO_PELI,f(M,p,t,ch,d,I){const s=p%128,i=s%16,A=acorde(M,M.prog[s>>4]),D=SAL1(ch);
  if(i===0){sostI(D,t,16*d,[A[0]-12,A[0]],.03,{a:.08,r:.4,filt:1500});golpeK(D,t,'timbal',.42,.9);if(I>=2)coroI(D,t,16*d,[A[0]+12,A[1]+12,A[2]+12],.055)}if(s%32===0)golpeK(D,t,'choque',.2);if(i===8||i===11)golpeK(D,t,'taiko',.3,.85);if(i%2===0)cuerdaI(D,t,d*1.6,A[i%4?2:0]-(i%8?0:12),.05);
  const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],12);metalI(D,t+humo(4),m[1]*d*.95,[n,n+12],.055,{brillo:2500});trompaI(D,t,m[1]*d,n,.08)}}}});
for(const k in ESCENAS_CINE){const q=ESCENAS_CINE[k];q.cp=q.cp||16;q.L=q.L||q.prog.length*q.cp;q.melo=leeEscena(q.m,q.cp);q.E=ESCALAS[q.modo||'eolico'];q.raiz=q.raiz||38;
 /* el colchón va delante de lo que toque cada una */
 const f=q.f||tocaSeccion;q.f=(M,p,t,ch,d,I)=>{if(M.cama){const s=p%M.L;if(s%M.cp===0){const b=s/M.cp,k=duraAcorde(M,b);if(k)camaI(SAL1(ch),t,k*M.cp*d,acorde(M,M.prog[b]),M.cama,{filt:1400+200*I,filt2:1800+250*I,trem:M.trem||0,hondo:.35})}}f(M,p,t,ch,d,I)}}

/* ---------- la partitura ----------
   m: sección que entra (si es la que ya suena, sigue por donde iba) · otra: empezarla de nuevo · n: intensidad, de 0 a 3 · s, e: segundos en que se va lo
   anterior y entra lo nuevo; siempre se solapan · fx: [segundo, efecto, volumen] y ton: [segundo, qué nota propia del plano]; sin ellos suenan los que trae el
   plano · y: [segundo, otro cambio de música] · dura: milisegundos antes de pasar sola a la siguiente (si no, lo que se tarda en leerla) */
const PARTITURA={
 'A1 P01':[{m:'cine_hu_puerto',n:1,fx:[[.12,'cnCartel']],dura:3500}],
 'A1 P02':[{m:'cine_hu_puerto',n:2,fx:[[.9,'caza',.7],[1.15,'caza',.5]]}],
 'A1 P03':[{m:'cine_hu_taberna',n:1,s:.25,e:.02},{m:'cine_hu_taberna',n:2,fx:[[.08,'cnBrindis'],[1.15,'golpeM',.6]]}],
 'A1 P04':[{m:'cine_hu_taberna',n:1,fx:[[.25,'puertaLejos'],[1.5,'golpeB',.5]]}],
 'A1 P05':[{m:'cine_hu_sigilo',n:1},{m:'cine_hu_sigilo',n:2,fx:[[.15,'golpeM',.4]]}],
 'A1 P06':[{m:'cine_hu_sigilo',n:2,fx:[[.3,'click'],[.95,'click'],[1.35,'puerta']],y:[[1.7,{m:'cine_hu_carta',n:1,s:.6}]],dura:3000}],
 'A1 P07':[{m:'cine_hu_carta',n:1,dura:2600}],
 'A1 P08':[{m:'cine_hu_carta',n:2,fx:[[.05,'escudo',.6]]}],
 'A1 P09':[{m:'cine_hu_carta',n:2}],
 'A1 P10':[{m:'cine_hu_carta',n:2,fx:[[.9,'click',.7]],dura:1900},{m:'cine_hu_alarma',n:2,s:.12,e:.01,fx:[[0,'cnSobresalto'],[.45,'alarma'],[1.35,'alarma'],[2.25,'alarma',.8]],dura:3000}],
 'A1 P11':[{m:'cine_hu_alarma',n:1,fx:[[.02,'cnAcordeon'],[1.6,'alarma',.4]],dura:2400}],
 'A1 P12':[{m:'cine_hu_ojorojo',n:2,s:.2,e:.02,fx:[[0,'megafono'],[.05,'ruidoTV'],[.1,'golpeM']]}],
 'A1 P13':[{m:'cine_hu_caza',n:2,s:.2,e:.02},{m:'cine_hu_caza',n:3,fx:[[.12,'rifle',.8],[.5,'enBala'],[.8,'enBala']]}],
 'A1 P14':[{m:'cine_hu_caza',n:3,fx:[[0,'cnEstruendo'],[1.3,'golpeB'],[1.75,'golpeB'],[2.1,'golpeB'],[2.5,'golpeB']]}],
 'A1 P15':[{m:'cine_hu_contraluz',n:3,s:.2,e:.01,fx:[[0,'cnGolpe',.8],[1.6,'click']]}],

 'A2 P01':[{m:'cine_sa_salida',n:2}],'A2 P02':[{m:'cine_sa_salida',n:3}],'A2 P03':[{m:'cine_sa_salida',n:3}],
 'A2 P04':[{m:'cine_hu_ojorojo',n:2,s:.25},{m:'cine_hu_contraluz',n:2,s:.3}],
 'A2 P05':[{m:'cine_hu_carta',n:2}],
 'A2 P06':[{m:'cine_di_final',n:3,s:.25,e:.01,fx:[[0,'cnGolpe'],[.02,'fx_golpe_titulo']]}],

 'A3 P01':[{m:'cine_sa_salida',n:3}],
 'A3 P02':[{m:'cine_tr_triunfo',n:2,s:.3}],'A3 P03':[{m:'cine_tr_triunfo',n:2}],'A3 P04':[{m:'cine_tr_triunfo',n:3,dura:2400}],
 'A3 P05':[{m:'cine_tr_frontera',n:1}],'A3 P06':[{m:'cine_tr_frontera',n:2}],'A3 P07':[{m:'cine_tr_frontera',n:3}],'A3 P08':[{m:'cine_tr_frontera',n:2}],'A3 P09':[{m:'cine_tr_frontera',n:3}],
 'A3 P10':[{m:'cine_tr_triunfo',n:3,s:.25,e:.01,fx:[[0,'victoria'],[.02,'fx_golpe_titulo',.8]]}],
 'A3 P11':[{m:'cine_di_comprador',n:2}],

 'B1 P01':[{m:'cine_lv_eco',n:1}],'B1 P02':[{m:'cine_lv_eco',n:2}],'B1 P03':[{m:'cine_lv_eco',n:2,dura:2400}],'B1 P04':[{m:'cine_lv_eco',n:3}],
 'B1 P05':[{m:'cine_lv_balleneros',n:2},{m:'cine_lv_balleneros',n:2,dura:2400}],'B1 P06':[{m:'cine_lv_balleneros',n:3,dura:2400}],
 'B1 P07':[{m:'cine_lv_eco',n:2}],'B1 P08':[{m:'cine_lv_eco',n:3,otra:1,s:.3,e:.01,fx:[[0,'cnGolpe'],[.02,'fx_golpe_titulo']]}],

 'B2 P01':[{m:'cine_lv_corazon',n:1}],'B2 P02':[{m:'cine_lv_corazon',n:2}],'B2 P03':[{m:'cine_lv_corazon',n:2}],
 'B2 P04':[{m:'cine_lv_canto',n:2,s:.4}],'B2 P05':[{m:'cine_lv_canto',n:2},{m:'cine_lv_canto',n:2},{m:'cine_lv_canto',n:3}],
 'B2 P06':[{m:'cine_lv_canto',n:2}],'B2 P07':[{m:'cine_lv_canto',n:3}],'B2 P08':[{m:'cine_lv_eco',n:1}],'B2 P09':[{m:'cine_lv_eco',n:2}],'B2 P10':[{m:'cine_lv_eco',n:2}],
 'B2 P11':[{m:'cine_lv_canto',n:3,s:.4}],
 'F4 P02':[{m:'cine_lv_canto',n:3}],'F4 P03':[{m:'cine_lv_canto',n:3}],

 'C1 P01':[{m:'cine_en_marea',n:1,dura:2200}],'C1 P02':[{m:'cine_en_marea',n:2}],'C1 P03':[{m:'cine_en_marea',n:2},{m:'cine_en_marea',n:3,dura:2200},{m:'cine_en_marea',n:3}],
 'C1 P04':[{m:'cine_en_colonia',n:2},{m:'cine_en_colonia',n:2,dura:2600},{m:'cine_en_marea',n:2,s:.25,e:.02}],
 'C1 P05':[{m:'cine_en_cuarentena',n:2,s:.3}],'C1 P06':[{m:'cine_en_marea',n:1},{m:'cine_en_marea',n:2}],
 'C1 P07':[{m:'cine_en_marea',n:3,otra:1,s:.25,e:.01,fx:[[0,'cnGolpe'],[.02,'fx_golpe_titulo'],[.3,'fx_enjambre',.6]]}],

 'C2 P01':[{m:'cine_en_marea',n:3}],'C2 P02':[{m:'cine_en_marea',n:2}],
 'C2 P03':[{m:'cine_en_jaula',n:2},{m:'cine_en_jaula',n:3}],'C2 P04':[{m:'cine_en_jaula',n:3}],'C2 P05':[{m:'cine_en_jaula',n:2},{m:'cine_en_jaula',n:1,dura:2400}],
 'C2 P06':[{m:'cine_en_colonos',n:2}],'C2 P07':[{m:'cine_en_jaula',n:1},{m:'cine_en_jaula',n:2}],'C2 P08':[{m:'cine_en_jaula',n:3}],

 'D1 P01':[{m:'cine_ve_niebla',n:1}],'D1 P02':[{m:'cine_ve_niebla',n:2}],'D1 P03':[{m:'cine_ve_niebla',n:2,dura:2400}],'D1 P04':[{m:'cine_ve_niebla',n:2},{m:'cine_ve_niebla',n:3}],'D1 P05':[{m:'cine_ve_niebla',n:2}],
 'D1 P06':[{m:'cine_en_cuarentena',n:2,s:.25,e:.02},{m:'cine_en_cuarentena',n:3,dura:2400}],'D1 P07':[{m:'cine_ve_niebla',n:2}],
 'D1 P08':[{m:'cine_ve_niebla',n:3,otra:1,s:.25,e:.01,fx:[[0,'cnGolpe'],[.02,'fx_golpe_titulo']]}],

 'D2 P01':[{m:'cine_ve_archivo',n:1}],'D2 P02':[{m:'cine_ve_archivo',n:1},{m:'cine_ve_archivo',n:2}],'D2 P03':[{m:'cine_ve_archivo',n:2},{m:'cine_ve_archivo',n:2},{m:'cine_ve_archivo',n:2,dura:2200},{m:'cine_ve_archivo',n:2}],
 'D2 P04':[{m:'cine_ve_archivo',n:1},{m:'cine_ve_archivo',n:2}],'D2 P05':[{m:'cine_ve_archivo',n:3}],'D2 P06':[{m:'cine_ve_archivo',n:2}],'D2 P07':[{m:'cine_ve_archivo',n:3}],

 'D3 P01':[{m:'cine_ve_roto',n:1}],'D3 P02':[{m:'cine_ve_roto',n:1},{m:'cine_ve_roto',n:2}],'D3 P03':[{m:'cine_ve_roto',n:2}],'D3 P04':[{m:'cine_ve_roto',n:3}],'D3 P05':[{m:'cine_ve_roto',n:2},{m:'cine_ve_roto',n:3}],

 'E1 P01':[{m:'cine_ar_luces',n:1}],'E1 P02':[{m:'cine_ar_luces',n:2},{m:'cine_ar_luces',n:2}],'E1 P03':[{m:'cine_ar_luces',n:3}],
 'E1 P04a':[{m:'cine_en_cuarentena',n:2,s:.3,dura:3200}],'E1 P04b':[{m:'cine_hu_ojorojo',n:2,s:.3,dura:3200}],'E1 P04c':[{m:'cine_lv_canto',n:2,s:.3,dura:3200}],'E1 P04d':[{m:'cine_di_comprador',n:2,s:.3}],
 'E1 P05':[{m:'cine_ar_luces',n:3}],'E1 P06a':[{m:'cine_ar_luces',n:2}],'E1 P06b':[{m:'cine_en_cuarentena',n:2,s:.3}],'E1 P06c':[{m:'cine_ve_archivo',n:2}],'E1 P07':[{m:'cine_hu_contraluz',n:3,s:.3}],
 'E1 P08':[{m:'cine_ar_luces',n:3,s:.3,e:.01,fx:[[0,'cnGolpe'],[.02,'fx_golpe_titulo']]}],

 'E2 P01':[{m:'cine_se_guardian',n:2}],'E2 P02':[{m:'cine_ar_rendija',n:1},{m:'cine_ar_rendija',n:2}],'E2 P03':[{m:'cine_ar_rendija',n:2},{m:'cine_ar_rendija',n:3},{m:'cine_ar_rendija',n:2}],'E2 P04':[{m:'cine_ar_rendija',n:2},{m:'cine_ar_rendija',n:3}],

 'E3 P01':[{m:'cine_ar_cruzar',n:1},{m:'cine_ar_cruzar',n:1,dura:2400}],'E3 P02':[{m:'cine_ar_cruzar',n:2,dura:2200}],'E3 P03':[{m:'cine_ar_cruzar',n:3}],'E3 P04':[{m:'cine_ar_cruzar',n:3,dura:3000}],'E3 P05':[{m:'cine_ar_cruzar',n:2}],

 'E4 P01':[{m:'cine_se_llave',n:2,fx:[[2.1,'fx_llave',.9],[2.4,'golpeMetal']],ton:[[0,0],[2.4,1]],dura:4400}],
 'E4 P02':[{m:'cine_se_hojas',n:1,s:.3,e:.02,fx:[[.05,'puertaLejos'],[.3,'fx_puerta',.8]],dura:4600},{m:'cine_se_sellada',n:3,s:.12,e:.01,fx:[[0,'cnCampana'],[.02,'golpeMetal']],dura:5200}],
 'E4 P03':[{m:'cine_se_gemas',n:3,dura:3600},{m:'cine_se_gemas',n:3,ton:[[.25,0]],dura:2800},
  {m:'cine_se_gemas',n:3,fx:[[.4,'click'],[.4,'fx_gema_apaga',.8],[1.9,'click'],[1.9,'fx_gema_apaga',.8]],ton:[[.4,0],[1.9,1]],y:[[.4,{n:2}],[1.9,{n:1}]],dura:3400},{m:'cine_se_gemas',n:1,fx:[[.7,'click'],[.7,'fx_gema_apaga',.9]],ton:[[.7,0]],y:[[.7,{n:0}]],dura:3000}],
 'E4 P04':[{m:'cine_se_guardian',n:3,fx:[[1.4,'fx_guardian',.9],[1.5,'golpeMetal']],ton:[[1.5,1]],dura:6000}],
 'E4 P05':[{m:'cine_se_negro',n:2,fx:[[.1,'fx_anillos_paran']],ton:[[.1,0]],dura:9000}],

 'E5 P01':[{m:'cine_di_diario',n:1},{m:'cine_di_diario',n:2,ton:[[.1,0]]},{m:'cine_di_diario',n:2}],
 'E5 P02':[{m:'cine_di_comprador',n:1,fx:[[.25,'click'],[.25,'fx_radio',.4]],ton:[[.8,0]]},{m:'cine_di_comprador',n:2,fx:[[8.2,'click'],[8.2,'fx_holo_off',.6]]}],
 'E5 P03':[{m:'cine_di_final',n:3,s:.25,e:.01,fx:[[0,'cnGolpe'],[.02,'fx_golpe_titulo']]}]};
/* la entrada de una viñeta (v.k: su plano, con un + si es la variante de otra partida; v.n0: qué número hace entre las de ese plano) */
const partituraDe=v=>{const L=PARTITURA[v.k.replace('+','')];return L?L[Math.min(v.n0||0,L.length-1)]:null};
/* los efectos grabados que pide la partitura de un plano, para tenerlos cargados */
const grabadosDe=k=>(PARTITURA[k]||[]).flatMap(q=>(q.fx||[]).map(f=>f[1])).filter(n=>/^fx_/.test(n));
let RELOJ_CINE=[];
function callaPartitura(){for(const r of RELOJ_CINE)clearTimeout(r);RELOJ_CINE=[]}
/* cambia la música. Lo anterior tarda en irse más de lo que lo nuevo tarda en entrar: no queda hueco entre las dos */
function musicaCine(q){const n0=MUS.intForzado;if(q.n!=null)MUS.intForzado=q.n;const otra=q.m&&(q.m!==MUS.forzado||q.otra);if(otra){MUS.fund={sale:q.s??.45,espera:0,entra:q.e??.12};MUS.forzado=q.m;if(q.otra&&MUS.id===q.m)ponMusica(q.m,true)}
 musicaSegunEscena();MUS.fund=null;if(!otra&&MUS.intForzado!==n0)replanea();if(AC&&AC.state==='running')planificar(AC.currentTime+adelanto())}
/* al abrir la película, mientras se dibuja la primera página, ya suena la música de su primera viñeta */
function abreMusicaCine(v){const q=partituraDe(v);MUS.intForzado=q.n;MUS.forzado=null;musicaCine({m:q.m,n:q.n,e:.25})}
function tocaPartitura(q,v,K){callaPartitura();const en=(s,f)=>{const r=setTimeout(()=>{if(K.vivo())try{f()}catch(e){console.error('partitura',v.k,e)}},s*1000);/* lo que entra con el dibujo suena aunque el lector pase enseguida; lo que viene más tarde se va con su viñeta */if(s>.15)RELOJ_CINE.push(r)};
 musicaCine(q);for(const[s,k]of q.y||[])en(s,()=>musicaCine(k));if(!q.fx)K.deSerie(v,en,!q.ton);for(const[s,n,vo]of q.fx||[])en(s,()=>K.efecto(n,vo));for(const[s,i]of q.ton||[])en(s,()=>v.ton[i]&&v.ton[i][1]())}
