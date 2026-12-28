/* LA SOMBRA DEL LEVIATÁN · intro de presentación a tinta (12 s)
   1) El sello del estudio. 2) Una nave diminuta cruza el negro. 3) Cinco tiras, una por campaña, con lo que espera al final de cada una.
   4) Silencio. 5) El ojo del leviatán se abre y cae el título, justo donde lo deja la portada: la intro acaba en el menú sin corte.
   - renderAt(t): pinta el instante t (función pura de t). - banda(): sintetiza la música y los efectos, con los mismos tiempos (T).
   - introJuego(cb): la intro al abrir el juego (la llama principal.js), con «Pulsa para empezar». Un toque durante la intro la termina.
   Grabación a vídeo: herramientas/intro/ (intro.html y grabar.js). */
(()=>{
const W=640,H=360,DUR=12;
/* ================= el guion de tiempos: lo leen la imagen y el sonido ================= */
const T={sello:.1,posa:.7,letras:.95,finS:2.5,nave:2.5,tiras:4.5,paso:.34,silencio:7.1,ojo:7.7,titulo:9.3,fin:DUR};
const azar=seed=>{let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
let F=null,f=null;const A={};
/* quién espera al final de cada campaña, y su color */
const TIRAS=[['ojorojo','ojo'],['leviatan','anciano'],['enjambre','colmenamadre'],['velo','archivero'],['arca','guardianF']];
/* los jefes y la banda sonora vienen ya hechos (img/intro-jefes.webp y audio/intro.mp3, de herramientas/intro/previos.js); si no se pueden cargar, se fabrican aquí */
const enWeb=/^http/.test(location.protocol),conV=u=>u+'?v='+VERSION;
async function pintaJefes(){const L=[];for(const[,k]of TIRAS){const im=granT(k,190,250);L.push(im&&filoT(im,'#ffffff',3));await new Promise(r=>setTimeout(r,0))}return L}
async function jefesHechos(){const im=new Image();im.src=conV('img/intro-jefes.webp');await im.decode();const n=TIRAS.length,an=im.width/n,al=im.height;return TIRAS.map((_,i)=>{const[c,x]=lienzoT(an/R,al/R,R);x.drawImage(im,i*an,0,an,al,0,0,an/R,al/R);return c})}
async function prepara(){A.jefes=await(enWeb?jefesHechos().catch(pintaJefes):pintaJefes());TITULO.empezar();while(!TITULO.listo)await new Promise(r=>setTimeout(r,20))}

/* ================= planos ================= */
/* el sello de Meteor Wake Studio: un meteoro atraviesa un anillo y deja tres surcos, a dos tintas */
const ROCA=[[[-9,-4,-3,-10,6,-9,11,-1,8,8,-1,11,-9,6],'#ffffff'],[[-1,11,8,8,11,-1,4,1,1,6],'#2fd6ff'],[[-5,-3,-2,-6,1,-5,0,-1,-4,0],'#050409']];
/* los surcos, de la roca hacia atrás; los dos primeros solo recortan el anillo. l: cuánto se alargan */
const SURCOS=l=>[[[4,-15,-96*l,-20,-60*l,-8,4,-3],0],[[4,18,-96*l,24,-60*l,9,4,4],0],[[4,-13,-84*l,-13,-50*l,-7,4,-6],'#ffffff'],[[4,-4,-112*l,0,4,4],'#2fd6ff'],[[4,13,-84*l,13,-50*l,7,4,6],'#ffffff']];
function planoSello(t){f.fillStyle='#050409';f.fillRect(0,0,W,H);const cx=W/2,cy=138,GI=.62,k=entraT((t-T.sello)/(T.posa-T.sello)),u=t-T.posa;
 if(u>0)rayasT(f,cx,cy,40,64+entraT(u/.3)*26,420,'#17131f',5,0,1.6);
 const q=entraT(u/.22);if(u>0){f.fillStyle='#ffffff';f.beginPath();f.arc(cx,cy,46*q,0,6.284);f.fill();f.fillStyle='#050409';f.beginPath();f.arc(cx,cy,39*q,0,6.284);f.fill()}
 /* entra de abajo a la izquierda, con la estela larga, y se clava en el centro */
 const r=(1-k)*430,x=cx-Math.cos(GI)*r,y=cy+Math.sin(GI)*r;f.save();f.translate(x,y);f.save();f.rotate(-GI);for(const[p,c]of SURCOS(1+(1-k)*2.4)){if(!c&&u<=0)continue;figT(f,p);f.fillStyle=c||'#050409';f.fill()}f.restore();
 f.translate(8,-6);f.rotate((1-k)*2.6);f.scale(2.1,2.1);for(const[p,c]of ROCA){figT(f,p);f.fillStyle=c;f.fill()}f.restore();
 if(t>T.letras){const e=1.35-.35*entraT((t-T.letras)/.14);f.save();f.translate(cx,248);f.scale(e,e);f.font='38px "Jersey 10"';f.textAlign='center';f.fillStyle='#ffffff';f.fillText('Meteor Wake Studio',0,0);f.restore()}
 tapaT(f,(t-T.finS+.22)/.22)}
/* la nave cruza un brochazo de nebulosa, y detrás pasa algo mucho más grande */
function planoNave(t){const u=t-T.nave;f.fillStyle='#050409';f.fillRect(0,0,W,H);brochazoT(f,340-u*16,210,380,92,-.16,'#0c2c50',4);brochazoT(f,300-u*24,196,280,38,-.16,'#1c5f9e',7);{const r=rngE(12);for(let i=0;i<150;i++){const z=r(),X=((r()*W-u*(10+z*46))%W+W)%W,Y=r()*H;f.fillStyle=z>.7?'#ffffff':'#6a6284';const q=z>.9?2:1;f.fillRect(X,Y,q+(z>.8?u*3:0),q)}}
 ballenaT(f,W+240-u*330,60+Math.sin(u)*6,1.5,'#050409','#2b2438',.05);
 {const n=TITULO.nave,e=.66;f.save();f.translate(-60+u*330,250-u*26);f.rotate(-.09);for(const q of[-4,4])estelaT(f,-n.width*e/2+8,q,46,3.6,t+q);f.drawImage(n,-n.width*e/2,-n.height*e/2,n.width*e,n.height*e);f.restore()}tapaT(f,1-u/.22);tapaT(f,(t-T.tiras+.18)/.18)}
/* cinco tiras en diagonal, una detrás de otra */
function planoTiras(t){f.fillStyle='#050409';f.fillRect(0,0,W,H);const n=TIRAS.length,an=(W-8)/n;for(let i=0;i<n;i++){const u=t-T.tiras-i*T.paso;if(u<0)break;const k=entraT(u/.16),x0=4+i*an,p=(a,b)=>[(i?a:-120)+46,-6,(i<n-1?b:W+120)+46,-6,(i<n-1?b:W+120)-46,H+6,(i?a:-120)-46,H+6],dy=(1-k)*(i&1?H:-H),c=ACENTOS[TIRAS[i][0]],on=u>.07;f.save();f.translate(0,dy);figT(f,p(x0,x0+an-7));f.clip();losaT(f,[-100,-20,W+100,-20,W+100,H+20,-100,H+20],c);const cx=x0+an/2-(i?3:0);rayasT(f,cx,176,34,84,460,on?'#ffffff':c[1],i*9+3+(OPC.calma?0:(t*10|0)%3),0,1.1);
  const s=A.jefes[i];if(s){const z=(on?1+.12*(1-entraT((u-.07)/.2)):1.12);const q=on?s:siluetaT(s,'#050409');f.drawImage(q,cx-s.width*z/2,186-s.height*z/2,s.width*z,s.height*z)}f.restore()}
 if(t>T.silencio-.16){f.fillStyle='#050409';f.globalAlpha=1;tapaT(f,(t-T.silencio+.16)/.16)}}
/* el título, medido como el de la portada (css/tinta.css, #inicio h1) */
function titulo(k){const u=W/100,x0=3.4*u,y0=3*u,s1=4.4*u,s2=17*u,h2=s2*.76,yb=y0+s1+h2,linea=(tam,top,lh)=>{f.font=tam+'px "Jersey 10"';const m=f.measureText('L'),a=m.fontBoundingBoxAscent,d=m.fontBoundingBoxDescent;return top+(lh-a-d)/2+a};
 f.save();f.translate(x0,yb);if(k<1){f.translate(240,-50);f.scale(2.1-1.1*k,2.1-1.1*k);f.translate(-240,50)}f.transform(1,0,-Math.tan(7*Math.PI/180),1,0,0);f.textAlign='left';f.lineJoin='round';
 const b1=linea(s1,y0,s1)-yb;f.fillStyle='#2fd6ff';f.fillText('La sombra del',.4*u,b1);const b2=linea(s2,y0+s1,h2)-yb;if('letterSpacing'in f)f.letterSpacing=-.02*s2+'px';f.lineWidth=1.1*u;f.strokeStyle='#000000';f.strokeText('Leviatán',0,b2);f.fillStyle='#ffffff';f.fillText('Leviatán',0,b2);if('letterSpacing'in f)f.letterSpacing='0px';f.restore()}
function planoOjo(t){const u=t-T.ojo,ab=suavT((u-.12)/.85),tem=u<.5&&!OPC.calma?Math.sin(u*70)*1.2*(1-u*2):0,z=t-T.titulo;f.save();f.translate(tem,0);TITULO.parpado(1-ab);TITULO.dibuja(f,t,t<T.ojo+.9);f.restore();if(u<.3){f.globalAlpha=1-u/.3;f.fillStyle='#050409';f.fillRect(0,0,W,H);f.globalAlpha=1}
 if(z>0){const q=z<.24&&!OPC.calma?(1-z/.24)*7:0;f.save();f.translate(Math.sin(z*90)*q,Math.cos(z*80)*q);titulo(entraT(z/.13));f.restore();if(z<.12){f.globalAlpha=fogonazo(1-z/.12);f.fillStyle='#ffffff';f.fillRect(0,0,W,H);f.globalAlpha=1}}}
function renderAt(t){f.setTransform(R,0,0,R,0,0);f.globalAlpha=1;f.globalCompositeOperation='source-over';f.imageSmoothingEnabled=false;
 if(t<T.finS)planoSello(t);else if(t<T.tiras)planoNave(t);else if(t<T.silencio)planoTiras(t);else if(t<T.ojo){f.fillStyle='#050409';f.fillRect(0,0,W,H)}else planoOjo(t)}

/* ================= sonido: todo sintetizado, con los tiempos de T ================= */
async function banda(){const SR=48000,ctx=new OfflineAudioContext(2,SR*DUR,SR),rnd=azar(99);
 const ruidoB=(()=>{const b=ctx.createBuffer(1,SR*3,SR),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=rnd()*2-1;return b})();
 const reverb=(seg,dec)=>{const b=ctx.createBuffer(2,SR*seg,SR);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(rnd()*2-1)*Math.pow(1-i/d.length,dec)}const cv=ctx.createConvolver();cv.buffer=b;return cv};
 const master=ctx.createGain();master.gain.value=.9;const comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=3;comp.attack.value=.01;comp.release.value=.25;master.connect(comp);comp.connect(ctx.destination);
 /* dos mitades: lo de antes del silencio (con su reverb) se corta en seco; lo de después tiene la suya */
 const mk=(corte)=>{const dry=ctx.createGain(),rv=reverb(4,2.6),send=ctx.createGain(),out=ctx.createGain();send.gain.value=.55;dry.connect(out);send.connect(rv);rv.connect(out);out.connect(master);
  if(corte!=null){out.gain.setValueAtTime(1,corte-.03);out.gain.linearRampToValueAtTime(0,corte)}return{dry,send}};
 const B1=mk(T.silencio),B2=mk(null);
 const bus=t=>t<T.silencio?B1:B2;
 const env=(g,t0,at,pk,dur,rel)=>{g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(pk,t0+at);g.gain.setValueAtTime(pk,t0+Math.max(at,dur));g.gain.exponentialRampToValueAtTime(.0001,t0+Math.max(at,dur)+rel)};
 const sale=(node,t,rev=.5,pan=0)=>{const b=bus(t),p=ctx.createStereoPanner();p.pan.value=pan;node.connect(p);p.connect(b.dry);const s=ctx.createGain();s.gain.value=rev;p.connect(s);s.connect(b.send);return p};
 /* colchón: dos sierras desafinadas por nota, por un filtro que se abre */
 const colchon=(t0,dur,fr,o={})=>{const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.Q.value=.7;lp.frequency.setValueAtTime(o.c0||300,t0);lp.frequency.exponentialRampToValueAtTime(o.c1||1400,t0+(o.ca||dur*.6));
  const g=ctx.createGain();env(g,t0,o.at||1,o.v||.05,dur-(o.rel||1.5),o.rel||1.5);lp.connect(g);sale(g,t0,o.rev??.6);
  for(const fq of fr)for(const d of[-6,6]){const os=ctx.createOscillator();os.type=o.tipo||'sawtooth';os.frequency.value=fq;os.detune.value=d+(rnd()-.5)*4;os.connect(lp);os.start(t0);os.stop(t0+dur+.1)}};
 /* campana: parciales inarmónicos */
 const campana=(t,fq,v=.08,dur=2.5,pan=0,rev=.8)=>{for(const[m,a,dd]of[[1,1,1],[2.01,.45,.7],[2.76,.3,.5],[5.4,.14,.3],[.5,.25,1.2]]){const os=ctx.createOscillator(),g=ctx.createGain();os.frequency.value=fq*m;env(g,t,.004,v*a,0,dur*dd);os.connect(g);sale(g,t,rev,pan);os.start(t);os.stop(t+dur*dd+.1)}};
 /* golpe grave: seno que cae y ruido de cuerpo */
 const golpe=(t,v=.6,f0=90,f1=30,dur=1.6)=>{const os=ctx.createOscillator(),g=ctx.createGain();os.frequency.setValueAtTime(f0,t);os.frequency.exponentialRampToValueAtTime(f1,t+dur*.6);env(g,t,.005,v,0,dur);os.connect(g);sale(g,t,.25);os.start(t);os.stop(t+dur+.1);
  const n=ctx.createBufferSource(),lp=ctx.createBiquadFilter(),gn=ctx.createGain();n.buffer=ruidoB;lp.type='lowpass';lp.frequency.setValueAtTime(2400,t);lp.frequency.exponentialRampToValueAtTime(120,t+.5);env(gn,t,.002,v*.5,0,.6);n.connect(lp);lp.connect(gn);sale(gn,t,.5);n.start(t,rnd()*2);n.stop(t+.8)};
 /* timbal */
 const timbal=(t,fq=65,v=.35)=>{const os=ctx.createOscillator(),g=ctx.createGain();os.frequency.setValueAtTime(fq*1.5,t);os.frequency.exponentialRampToValueAtTime(fq,t+.08);env(g,t,.003,v,0,.7);os.connect(g);sale(g,t,.35);os.start(t);os.stop(t+.8);
  const n=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),gn=ctx.createGain();n.buffer=ruidoB;bp.type='bandpass';bp.frequency.value=900;bp.Q.value=.8;env(gn,t,.001,v*.35,0,.12);n.connect(bp);bp.connect(gn);sale(gn,t,.3);n.start(t,rnd()*2);n.stop(t+.2)};
 /* soplo: ruido por un pasabanda que barre, con paneo que viaja */
 const soplo=(t,dur,f0,f1,v=.2,p0=0,p1=0,q=1.4)=>{const n=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),g=ctx.createGain(),p=ctx.createStereoPanner();n.buffer=ruidoB;bp.type='bandpass';bp.Q.value=q;
  bp.frequency.setValueAtTime(f0,t);bp.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+dur*.55);g.gain.linearRampToValueAtTime(0,t+dur);
  p.pan.setValueAtTime(p0,t);p.pan.linearRampToValueAtTime(p1,t+dur);n.connect(bp);bp.connect(g);g.connect(p);const b=bus(t);p.connect(b.dry);const s=ctx.createGain();s.gain.value=.35;p.connect(s);s.connect(b.send);n.start(t,rnd()*1.5);n.stop(t+dur+.05)};
 /* metales: sierras con un filtro que se abre de golpe */
 const metal=(t,fr,v=.06,dur=1.2)=>{const lp=ctx.createBiquadFilter(),g=ctx.createGain();lp.type='lowpass';lp.Q.value=2;lp.frequency.setValueAtTime(300,t);lp.frequency.exponentialRampToValueAtTime(2600,t+.12);lp.frequency.exponentialRampToValueAtTime(700,t+dur);
  env(g,t,.02,v,dur*.3,dur*.7);lp.connect(g);sale(g,t,.45);for(const fq of fr)for(const d of[-9,0,9]){const os=ctx.createOscillator();os.type='sawtooth';os.frequency.value=fq;os.detune.value=d;os.connect(lp);os.start(t);os.stop(t+dur+.1)}};
 /* canto de leviatán: voz grave con formantes, que sube y vuelve, con vibrato */
 const canto=(t,dur)=>{const os=ctx.createOscillator(),vib=ctx.createOscillator(),vg=ctx.createGain(),g=ctx.createGain(),f1=ctx.createBiquadFilter(),f2=ctx.createBiquadFilter(),mx=ctx.createGain();os.type='sawtooth';
  os.frequency.setValueAtTime(98,t);os.frequency.exponentialRampToValueAtTime(147,t+dur*.4);os.frequency.exponentialRampToValueAtTime(131,t+dur*.7);os.frequency.exponentialRampToValueAtTime(87,t+dur);
  vib.frequency.value=4.5;vg.gain.value=2.2;vib.connect(vg);vg.connect(os.frequency);f1.type='bandpass';f1.frequency.setValueAtTime(400,t);f1.frequency.linearRampToValueAtTime(700,t+dur*.4);f1.frequency.linearRampToValueAtTime(350,t+dur);f1.Q.value=6;
  f2.type='bandpass';f2.frequency.value=1100;f2.Q.value=8;os.connect(f1);os.connect(f2);f1.connect(mx);f2.connect(mx);mx.gain.value=1;env(g,t,dur*.3,.22,dur*.4,dur*.4);mx.connect(g);sale(g,t,1);os.start(t);vib.start(t);os.stop(t+dur+.1);vib.stop(t+dur+.1)};
 /* subida: ruido que se abre y un seno que sube */
 const subida=(t0,t1,v=.12)=>{const n=ctx.createBufferSource(),hp=ctx.createBiquadFilter(),g=ctx.createGain();n.buffer=ruidoB;hp.type='bandpass';hp.Q.value=1.2;hp.frequency.setValueAtTime(300,t0);hp.frequency.exponentialRampToValueAtTime(6000,t1);
  g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t1);n.connect(hp);hp.connect(g);sale(g,t0,.3);n.loop=true;n.start(t0);n.stop(t1);
  const os=ctx.createOscillator(),go=ctx.createGain();os.type='triangle';os.frequency.setValueAtTime(110,t0);os.frequency.exponentialRampToValueAtTime(880,t1);go.gain.setValueAtTime(0,t0);go.gain.linearRampToValueAtTime(v*.5,t1);os.connect(go);sale(go,t0,.3);os.start(t0);os.stop(t1)};
 const motivo=(t,v=.07,oct=1)=>{campana(t,1318.5*oct,v,2.2,-.2);campana(t+.18,1760*oct,v,2.2,0);campana(t+.36,2637*oct,v,3,.2)};

 /* el sello: algo llega, se clava y suena el nombre */
 soplo(T.sello,.65,400,3200,.16,-.9,0,1.6);golpe(T.posa,.75,95,32,1.4);timbal(T.posa,62,.5);campana(T.letras,1174.7,.07,1.8,0,.8);campana(T.letras+.01,1760,.035,1.6,.1,.8);
 colchon(0,T.tiras+.3,[36.71,55,73.42],{c0:120,c1:520,at:1.2,v:.06,rel:.8,rev:.3});
 /* la nave, y lo que pasa por detrás */
 soplo(T.nave+.1,1.9,200,1200,.11,-.9,.9,.9);canto(T.nave+.3,1.7);campana(T.nave+.35,2637,.03,2,-.3,1);
 /* cinco golpes, uno por campaña, cada vez más arriba */
 [73.42,77.78,87.31,98,110].forEach((q,i)=>{const t=T.tiras+i*T.paso;golpe(t,.5+i*.07,90+i*6,34,.9);timbal(t+.02,58+i*5,.42);metal(t+.05,[q,q*2,q*3],.05+i*.008,.55);soplo(t-.05,.2,700,4200,.14,i&1?.6:-.6,0,1.4)});
 subida(T.tiras+4*T.paso+.2,T.silencio,.1);
 /* silencio, y el ojo */
 golpe(T.ojo+.12,.55,60,24,2.4);canto(T.ojo+.1,1.6);colchon(T.ojo,T.titulo-T.ojo+.1,[36.71,55,58.27],{c0:100,c1:700,at:.9,v:.06,rel:.2});subida(T.ojo+.8,T.titulo,.07);
 /* el título */
 golpe(T.titulo,1,95,28,2.6);timbal(T.titulo,55,.6);soplo(T.titulo-.02,.5,800,9000,.16,-.8,.8,1.6);metal(T.titulo,[73.42,110,146.8,174.6],.075,2.2);
 colchon(T.titulo,DUR-T.titulo,[36.71,73.42,110,146.8,174.6,220,329.6],{c0:600,c1:2400,ca:.4,at:.03,v:.05,rel:1.6});motivo(T.titulo+.3,.06);
 const buf=await ctx.startRendering();return[buf.getChannelData(0),buf.getChannelData(1)]}

/* ================= arranque ================= */
/* lienzo de la película: 640×360 lógicos, 1920×1080 reales */
const lienzo=()=>{if(!F){[F,f]=cv2(W,H)}return F};
let preparada=null;
const preparar=()=>preparada||(preparada=(async()=>{lienzo();await prepara();return true})());
const liberar=()=>{A.jefes=null;preparada=null;TITULO.parpado(null)};
/* la banda sonora como AudioBuffer: la grabada o, si no hay red, la sintetizada (con el pico a .89) */
async function bandaHecha(){const r=await fetch('audio/intro.mp3');if(!r.ok)throw 0;const b=await r.arrayBuffer();return new Promise((ok,no)=>new OfflineAudioContext(2,1,48000).decodeAudioData(b,ok,no))}
async function bandaSint(){const L=await banda();let pk=0;for(const c of L)for(let i=0;i<c.length;i++)pk=Math.max(pk,Math.abs(c[i]));const g=pk>0?.89/pk:1,B=new OfflineAudioContext(2,1,48000).createBuffer(2,L[0].length,48000);L.forEach((c,i)=>B.copyToChannel(c.map(v=>v*g),i));return B}
const suenaIntro=()=>enWeb?bandaHecha().catch(bandaSint):bandaSint();
window.INTRO={T,DUR,W,H,renderAt:t=>renderAt(t),banda,pintaJefes,preparar,lienzo:()=>lienzo(),liberar};

/* ================= la pantalla de inicio («Pulsa para empezar») =================
   El navegador no deja sonar nada hasta que el jugador toca la pantalla: esta es la pantalla que pide ese toque.
   El ojo está cerrado; debajo, el aviso en su tira amarilla. Mientras se preparan los dibujos y la banda sonora, cuatro marcas. */
const PUERTA={dur:.55};
function pintaPuerta(t,{listo,pide,kc}){f.setTransform(R,0,0,R,0,0);f.globalAlpha=1;f.globalCompositeOperation='source-over';f.imageSmoothingEnabled=false;TITULO.parpado(1);TITULO.dibuja(f,t,true);
 const tactil=typeof TACTIL!=='undefined'&&TACTIL,espera=pide&&!listo,conf=kc>=0,on=conf?OPC.calma||Math.floor(kc/.07)%2:!espera,msg=espera?'Un momento…':tactil?'Toca para empezar':'Pulsa para empezar';
 f.save();f.translate(W/2,286);f.rotate(-.045);const e=1+(conf||OPC.calma?0:Math.sin(t*3)*.018);f.scale(e,e);f.font='34px "Jersey 10"';f.textAlign='center';const w=f.measureText(msg).width+58;figT(f,[-w/2+12,-27,w/2+4,-27,w/2-12,13,-w/2-4,13]);f.fillStyle=on?'#ffd91a':conf?'#ffffff':'#2b2438';f.fill();f.fillStyle=on||conf?'#000000':'#b3acc6';f.fillText(msg,0,2);f.restore();
 const pq=(s,x,al,c='#857d9c')=>{f.font='11px "Jersey 10"';f.textAlign=al;f.fillStyle=c;f.fillText(s,x,H-14)};pq('Mejor con sonido',W/2,'center','#b3acc6');pq('© 2026 Meteor Wake Studio',W-18,'right');if(typeof VERSION!=='undefined')pq('Versión '+VERSION,18,'left');
 if(!listo){const n=Math.floor(t*4)%5;for(let i=0;i<4;i++){const x=W/2-29+i*16;figT(f,[x+3,318,x+12,318,x+9,324,x,324]);f.fillStyle=i<n?'#ffffff':'#2b2438';f.fill()}}
 if(conf)tapaT(f,(kc-.25)/.3)}

/* sinPeli: tras el toque se pasa a cb sin poner la película (en un portal, quien llega de nuevas va derecho a jugar). Entonces lo que hay que esperar es el resto del código */
function introJuego(cb,sinPeli){const escPrev=escena;escena='intro';
 const cv=lienzo();cv.className='cine-trans intro-juego';cv.style.background='#000';JUEGO.appendChild(cv);TITULO.empezar();
 const P0=window.PUERTA0;let estado='puerta',listo=false,pide=!!(P0&&P0.pide),buf=null,src=null,gn=null,t0=0,tP=0,vivo=true;
 const reloj=()=>AC&&AC.state==='running'&&src?AC.currentTime-t0:(performance.now()-tP)/1000;
 /* prepararlo no necesita el permiso del navegador; lo que llega después de la portada (RESTO) sigue cargando mientras tanto */
 if(pide)audio();
 Promise.all(sinPeli?[RESTO]:[preparar(),suenaIntro().then(b=>{buf=b}).catch(e=>console.error('intro: sonido',e))])
  .then(()=>{listo=true;performance.mark('intro lista');if(pide)confirma()}).catch(e=>{console.error('intro',e);cerrar()});
 const suena=desde=>{if(!AC||!buf)return;try{const s=AC.createBufferSource(),g=AC.createGain(),lim=AC.createDynamicsCompressor();lim.threshold.value=-6;lim.ratio.value=12;lim.attack.value=.002;lim.release.value=.15;
   g.gain.value=.72*Math.min(1,(OPC.sonido??.6)/.6);s.buffer=buf;s.connect(g);g.connect(lim);lim.connect(AC.destination);s.start(0,desde);src=s;gn=g;t0=AC.currentTime-desde}catch(e){console.error('intro: audio',e)}};
 const empieza=()=>{if(estado==='juega'||!vivo)return;if(sinPeli){cerrar();return}estado='juega';tP=performance.now();suena(0)};
 let tConf=0;const confirma=()=>{if(estado!=='puerta'||!vivo)return;estado='confirma';tConf=performance.now();if(typeof sfx==='function')try{sfx('click')}catch(e){}};
 const toque=e=>{if(e&&e.type==='keydown'&&!['Escape',' ','Enter'].includes(e.key))return;if(e){e.preventDefault();e.stopPropagation()}audio();
  if(estado==='puerta'){pide=true;if(listo)confirma()}else if(estado==='juega')cerrar()};
 cv.addEventListener('pointerdown',toque);addEventListener('keydown',toque,true);
 const cerrar=()=>{if(!vivo)return;vivo=false;cv.removeEventListener('pointerdown',toque);removeEventListener('keydown',toque,true);if(src&&AC)try{gn.gain.setTargetAtTime(0,AC.currentTime,.12);src.stop(AC.currentTime+.6)}catch(e){}
  cv.remove();liberar();if(escena==='intro')escena=escPrev==='intro'?'titulo':escPrev;cb&&cb()};
 window.INTROcerrar=cerrar;
 const cuadro=()=>{if(!vivo)return;try{
  if(estado==='puerta'||estado==='confirma'){const ahora=performance.now();/* la puerta de la página se quita cuando esta ya tiene su dibujo */if(P0&&P0.el.isConnected&&TITULO.listo){if(P0.pide&&!pide){pide=true;audio();if(listo)confirma()}P0.quita()}const kc=estado==='confirma'?(ahora-tConf)/1000:-1;if(kc>=PUERTA.dur)empieza();else pintaPuerta(ahora/1000,{listo,pide,kc})}
  else{const t=reloj();if(t>=DUR){cerrar();return}renderAt(t)}}catch(e){console.error('intro',e);cerrar();return}
  requestAnimationFrame(cuadro)};
 cuadro()}
window.introJuego=introJuego;
})();
