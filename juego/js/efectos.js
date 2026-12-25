/* La Sombra del Leviatán: los efectos de sonido, hechos por capas en el navegador (docs/plan-sonido.md, fases 1, 2, 4 y 5).
   Cada entrada: c, categoría (sonido.js, CAT) · f(D, t, n, o), la receta: D la salida, t el instante, n la variante (0 a 3; nunca se repite
   dos veces seguidas) · d, lo que dura · s, cuánta sala lleva · cada, milisegundos entre dos iguales · az, cuánto baila el tono
   (0,035 si no se dice) · db, nivel buscado si no es el de su categoría.
   Los volúmenes de aquí dentro solo reparten las capas: el nivel final lo pone NIVEL_EF (efectos-nivel.js), que se mide.
   Al cambiar una receta: node herramientas/sonido/nivelar.js

   Las cuatro capas de un arma: chasquido (clq), pegada (pga), mecánica (mec) y cola (colaR). */
const clq=(D,t,v,f=3200,d=.012)=>ruido(D,t,d,v,{ft:'highpass',f,a:.0006});
const pga=(D,t,v,f0,f1,d=.12,tp='calida')=>osc(D,t,d,tp,f0,f1,v,{desliz:d*.7,a:.0012,filt:2600,filt2:500});
const mec=(D,t,v,f=1900)=>{osc(D,t,.018,'square',f,f*.9,v,{filt:5200,a:.0008});osc(D,t+.026,.022,'square',f*.72,f*.66,v*.8,{filt:4200,a:.0008})};
const colaR=(D,t,v,d,f0,f1,q=.6)=>ruido(D,t,d,v,{ft:'bandpass',f:f0,f2:f1,q,a:.01});
const tin=(D,t,v,f,d=.1)=>osc(D,t,d,'triangle',f,f*.995,v,{a:.001});
/* metal golpeado: parciales que no son armónicos */
const metal=(D,t,v,f,d=.3)=>{[[1,1],[1.51,.7],[2.36,.5],[3.31,.32]].forEach(([k,a])=>osc(D,t,d/(.6+k*.4),'triangle',f*k,f*k*.992,v*a,{a:.001}))};
/* cristal que se rompe: astillas agudas repartidas */
const astillas=(D,t,v,n,d,f0=2400,f1=5200)=>{for(let i=0;i<n;i++)tin(D,t+Math.random()*d,v*(1-i/n*.5),f0+Math.random()*(f1-f0),.05+Math.random()*.09)};
/* papel: ruido con mordida, como una hoja que se mueve */
const ruidoPapel=(D,t,v,d,f0=1800,f1=4200)=>{ruido(D,t,d,v,{ft:'bandpass',f:f0,f2:f1,q:.9,a:d*.35});for(let i=0;i<3;i++)clq(D,t+d*(.2+.25*i)+Math.random()*.01,v*.35,3000,.008)};
const esc=(n,L)=>L[n%L.length];

const SFX={
 /* ================= ARMAS DEL CAPITÁN (28) ================= */
 pistola:{c:'arma',s:.06,f:(D,t,n)=>{clq(D,t,.4,3600);osc(D,t,.085,'square',esc(n,[1560,1690,1450,1610]),300,.3,{filt:5200,filt2:1300});pga(D,t,.55,270,90,.08);mec(D,t+.07,.06,2100);colaR(D,t+.02,.07,.11,2600,900)}},
 rifle:{c:'arma',db:-18.5,s:.22,d:.45,f:(D,t,n)=>{clq(D,t,.7,3000,.016);osc(D,t,.2,'sawtooth',esc(n,[3300,3050,3500,3150]),240,.5,{filt:7000,filt2:1100});pga(D,t,.7,200,52,.16);colaR(D,t+.02,.22,.34,2600,700);tin(D,t+.01,.16,3150,.34);tin(D,t+.01,.1,4700,.26)}},
 escopeta:{c:'arma',db:-18.5,s:.16,d:.42,f:(D,t,n)=>{for(const k of[0,.006,.014])clq(D,t+k,.45,2400,.012);ruido(D,t,.2,.85,{f:5400,f2:420});pga(D,t,1,210,48,.19);colaR(D,t+.05,.16,.24,900,260);const m=t+.17+n*.008;ruido(D,m,.04,.62,{ft:'bandpass',f:1700,q:1.4});ruido(D,m+.08,.05,.75,{ft:'bandpass',f:1000,q:1.4});mec(D,m+.08,.12,1200)}},
 tajo:{c:'arma',d:.32,s:.1,f:(D,t,n)=>{const a=n%2;ruido(D,t,.16,.6,{ft:'bandpass',f:a?4600:850,f2:a?950:5000,q:1.5,a:.045});[2400,3610,5120].forEach((f,i)=>tin(D,t+.055,.07-i*.018,f*(1+n*.02),.26));pga(D,t+.045,.22,340,160,.06)}},
 llamas:{c:'arma',db:-26,cada:110,d:.25,f:(D,t,n)=>{ruido(D,t,.21,.5,{f:1250+n*90,f2:430,a:.035});osc(D,t,.18,'sawtooth',74,58,.14,{filt:420,a:.03});for(let i=0;i<2;i++)clq(D,t+Math.random()*.14,.22,2600,.01)}},
 granada:{c:'arma',d:.3,s:.05,f:(D,t,n)=>{pga(D,t,.85,340+n*14,96,.12);osc(D,t,.075,'triangle',540+n*20,230,.4,{a:.001});clq(D,t,.2,1800);ruido(D,t,.09,.24,{f:1000,f2:300});mec(D,t+.1,.09,1500)}},
 mortero:{c:'arma',db:-19,d:.55,s:.12,f:(D,t,n)=>{pga(D,t,1,235,62,.2);clq(D,t,.35,1500,.02);ruido(D,t,.14,.35,{f:1100,f2:200});osc(D,t+.05,.42,'sine',480+n*25,1500,.055,{a:.08,vib:7,vibP:.012});mec(D,t+.17,.1,1100)}},
 arco:{c:'arma',d:.25,s:.1,f:(D,t,n)=>{osc(D,t,.17,'sawtooth',1750+n*110,2900,.22,{filt:6000,vib:57,vibP:.15,vibD:.004});ruido(D,t,.13,.3,{ft:'bandpass',f:3400,q:1.8});for(let i=0;i<3;i++)clq(D,t+.03+Math.random()*.11,.4,2800,.007);pga(D,t,.4,300,120,.07)}},
 filo:{c:'arma',db:-26,cada:80,d:.12,f:(D,t,n)=>{tin(D,t,.2,3000+n*190,.07);tin(D,t,.1,4550+n*240,.05);clq(D,t,.2,4600);pga(D,t,.16,420,220,.03)}},
 minaPon:{c:'arma',db:-24,d:.2,f:(D,t)=>{mec(D,t,.3,1200);pga(D,t,.4,220,110,.05);osc(D,t+.08,.03,'square',1800,1800,.16,{filt:4200});osc(D,t+.13,.035,'square',2400,2400,.14,{filt:4600})}},
 hacha:{c:'arma',d:.32,f:(D,t,n)=>{for(let i=0;i<3;i++)ruido(D,t+i*.075,.09,.4-.08*i,{ft:'bandpass',f:700+n*40,f2:2100,q:1.4,a:.03});osc(D,t,.27,'sawtooth',196,140,.13,{filt:1100,vib:15,vibP:.25,vibD:.01});pga(D,t,.35,240,110,.08)}},
 pulso:{c:'arma',db:-18.5,d:.45,s:.2,f:(D,t,n)=>{pga(D,t,1,150,46,.36);osc(D,t,.34,'suave',440+n*16,90,.42,{a:.003});ruido(D,t,.28,.28,{f:900,f2:150});clq(D,t,.3,2600)}},
 larva:{c:'arma',d:.24,f:(D,t,n)=>{osc(D,t,.08,'sine',230+n*18,760,.55,{a:.004});ruido(D,t,.09,.32,{ft:'bandpass',f:900,f2:2500,q:3.5});for(let i=0;i<3;i++)osc(D,t+.08+i*.034,.018,'square',1700+Math.random()*500,1500,.09,{filt:3600})}},
 aguijon:{c:'arma',d:.24,s:.08,f:(D,t,n)=>{clq(D,t,.55,4600);osc(D,t,.075,'sawtooth',3300+n*120,620,.3,{filt:6500,filt2:1400});tin(D,t+.02,.09,4150,.16);pga(D,t,.5,310,120,.07)}},
 esporas:{c:'arma',d:.45,s:.06,f:(D,t,n)=>{ruido(D,t,.17,.6,{f:850+n*40,f2:240,a:.004});osc(D,t,.13,'sine',250,92,.6,{a:.003});ruido(D,t+.09,.3,.08,{ft:'highpass',f:4200,a:.08});osc(D,t+.05,.09,'sine',420,700,.12)}},
 prisma:{c:'arma',d:.4,s:.18,f:(D,t,n)=>{clq(D,t,.4,4000);const f=esc(n,[1976,2093,1865,2217]);[1,1.5,2.01].forEach((k,i)=>osc(D,t,.24-i*.04,'triangle',f*k,f*k*.985,.2-.05*i,{a:.002}));osc(D,t,.09,'sawtooth',2600,700,.18,{filt:5200});pga(D,t,.42,360,130,.09)}},
 esquirlas:{c:'arma',d:.36,s:.12,f:(D,t,n)=>{clq(D,t,.5,4200,.02);ruido(D,t,.1,.3,{ft:'highpass',f:3800,f2:2600});astillas(D,t,.17,6,.09,2200+n*90,5200);pga(D,t,.6,290,105,.1)}},
 rebote:{c:'arma',db:-23,d:.24,s:.12,f:(D,t,n)=>{osc(D,t,.17,'triangle',1250+n*90,3500,.3,{a:.001});tin(D,t,.14,2600,.08);clq(D,t,.35,3800)}},
 lanzaluz:{c:'arma',db:-18.5,d:.5,s:.22,f:(D,t,n)=>{clq(D,t,.4,3600);for(const k of[1,1.5,2])osc(D,t+.03,.4,'calida',587*k+n*9,587*k,.34/k,{a:.03,filt:5600,filt2:2600,vib:31,vibP:.008,vibD:.02});ruido(D,t+.02,.32,.12,{ft:'highpass',f:4200,a:.05});pga(D,t,.34,240,90,.08)}},
 glifos:{c:'arma',db:-24,cada:90,d:.26,s:.12,f:(D,t,n)=>{const f=esc(n,[988,1175,1319,1480]);osc(D,t,.17,'suave',f,f,.3,{a:.002});tin(D,t,.14,f*2.76,.09);clq(D,t,.16,4400);pga(D,t,.25,300,150,.04)}},
 cetro:{c:'arma',db:-18.5,d:.75,s:.28,f:(D,t)=>{osc(D,t,.55,'sine',120,500,.5,{a:.03,vib:9,vibP:.05});ruido(D,t,.5,.34,{ft:'bandpass',f:520,f2:2700,q:1.1,a:.2});osc(D,t+.2,.4,'triangle',1318,1318,.09);osc(D,t+.28,.4,'triangle',1976,1976,.07);pga(D,t,.6,130,52,.2)}},
 arpon:{c:'arma',d:.32,f:(D,t,n)=>{pga(D,t,.85,265,82,.1);clq(D,t,.4,2400);ruido(D,t,.15,.4,{ft:'bandpass',f:2300,f2:620,q:1.3,a:.006});for(let i=0;i<5;i++)osc(D,t+.05+i*(.03+n*.002),.022,'square',i%2?1190:930,i%2?1130:880,.1,{filt:3200})}},
 vapor:{c:'arma',d:.4,f:(D,t)=>{ruido(D,t,.34,.5,{ft:'highpass',f:3300,f2:1400,a:.008});ruido(D,t,.14,.35,{ft:'bandpass',f:820,q:1});pga(D,t,.7,190,58,.13);mec(D,t+.02,.09,900)}},
 latigo:{c:'arma',d:.3,s:.12,f:(D,t,n)=>{ruido(D,t,.09,.3,{ft:'bandpass',f:700,f2:3900,q:1.3,a:.06});const k=t+.065;clq(D,k,.95,2300,.03);osc(D,k,.09,'sawtooth',2500+n*90,640,.26,{filt:5800});osc(D,k,.16,'suave',900,1900,.12);pga(D,k,.35,380,140,.05)}},
 dardo:{c:'arma',db:-23.5,cada:70,d:.12,f:(D,t,n)=>{ruido(D,t,.05,.5,{ft:'bandpass',f:3500+n*140,q:1.8,a:.0015});osc(D,t,.05,'square',1500,860,.16,{filt:3400});pga(D,t,.32,330,160,.045)}},
 haz:{c:'arma',db:-26,cada:115,az:.01,var:2,d:.18,f:(D,t)=>{osc(D,t,.16,'sawtooth',330,338,.2,{filt:2600,vib:28,vibP:.11,vibD:.01,a:.02});osc(D,t,.16,'triangle',1320,1326,.1,{a:.02});ruido(D,t,.14,.05,{ft:'highpass',f:3800,a:.03})}},
 singu:{c:'arma',db:-18.5,d:.85,s:.25,f:(D,t)=>{ruido(D,t,.42,.3,{ft:'bandpass',f:3200,f2:220,q:1.1,a:.25});osc(D,t,.7,'calida',330,40,.55,{a:.01,filt:2200,filt2:300});pga(D,t+.34,.9,120,38,.36);clq(D,t+.34,.25,2000)}},
 torretaPon:{c:'arma',db:-21,d:.45,f:(D,t)=>{[900,1150,1500].forEach((f,i)=>mec(D,t+i*.075,.2,f));osc(D,t+.05,.22,'sawtooth',150,430,.16,{filt:1400});pga(D,t,.5,200,90,.08);osc(D,t+.3,.05,'square',1760,1760,.14,{filt:4000})}},
 torretaN:{c:'arma',db:-25,cada:90,d:.12,f:(D,t,n)=>{osc(D,t,.055,'square',1500+n*70,760,.3,{filt:4200,filt2:1600});pga(D,t,.32,260,130,.04);clq(D,t,.16,4000)}},

 /* ================= HABILIDADES ================= */
 embestida:{c:'hab',d:.32,f:(D,t,n)=>{ruido(D,t,.27,.55,{ft:'bandpass',f:480,f2:3300,q:1.1,a:.02});pga(D,t,.75,190,64,.16);osc(D,t,.2,'sawtooth',110,250,.14,{filt:900,filt2:2400});clq(D,t,.2,2600)}},
 torbellino:{c:'hab',d:.45,s:.1,f:(D,t)=>{for(let k=0;k<3;k++){ruido(D,t+k*.085,.16,.5,{ft:'bandpass',f:1100+k*650,f2:3800,q:1.8,a:.035});tin(D,t+.03+k*.085,.05,2500+k*400,.12)}pga(D,t,.5,260,90,.14)}},
 humo:{c:'hab',db:-20,d:.7,f:(D,t)=>{pga(D,t,.8,230,80,.13);clq(D,t,.3,1800);ruido(D,t,.65,.35,{ft:'highpass',f:2400,f2:900,a:.04})}},
 inyeccion:{c:'hab',d:.6,s:.15,az:.01,f:(D,t)=>{mec(D,t,.2,1600);ruido(D,t+.03,.12,.25,{ft:'highpass',f:3000,a:.005});osc(D,t+.12,.42,'triangle',440,880,.32,{vib:7});osc(D,t+.2,.36,'triangle',660,1320,.16,{vib:7})}},
 descarga:{c:'hab',d:.5,s:.2,f:(D,t)=>{for(let i=0;i<5;i++){clq(D,t+i*.055+Math.random()*.012,.6,2600,.012);osc(D,t+i*.055,.05,'sawtooth',900+Math.random()*1600,500,.22,{filt:5200})}osc(D,t,.36,'sawtooth',2300,190,.26,{filt:5200,filt2:900,vib:42,vibP:.14,vibD:.01});pga(D,t,.5,180,56,.2)}},
 sobrecarga:{c:'hab',d:.6,s:.1,f:(D,t)=>{osc(D,t,.5,'sawtooth',90,420,.3,{filt:500,filt2:3600});ruido(D,t,.45,.2,{ft:'bandpass',f:600,f2:3600,q:1,a:.3});for(let i=0;i<4;i++)osc(D,t+.12+i*.09,.04,'square',700+i*260,700+i*260,.12,{filt:4200})}},
 andanada:{c:'hab',db:-17,d:.6,s:.15,f:(D,t)=>{for(let i=0;i<4;i++){pga(D,t+i*.055,.6,230-i*18,62,.14);clq(D,t+i*.055,.4,2400);ruido(D,t+i*.055,.12,.35,{f:3200,f2:400})}colaR(D,t+.2,.16,.34,1200,280)}},
 misiles:{c:'hab',d:.6,f:(D,t)=>{for(let k=0;k<4;k++){clq(D,t+k*.06,.35,2200,.02);ruido(D,t+k*.06,.3,.2,{ft:'bandpass',f:420,f2:2900,q:1.1,a:.05})}osc(D,t,.45,'sawtooth',210,860,.12,{filt:1900});pga(D,t,.5,200,80,.12)}},
 barrera:{c:'hab',d:.5,s:.2,f:(D,t)=>{osc(D,t,.35,'calida',220,440,.4,{a:.01,filt:2600});metal(D,t,.12,520,.4);pga(D,t,.6,180,70,.14)}},
 bordada:{c:'hab',db:-16.5,d:.7,s:.2,f:(D,t)=>{for(let i=0;i<6;i++){pga(D,t+i*.035,.6,210-i*12,50,.2);clq(D,t+i*.035,.35,2000,.016)}ruido(D,t,.4,.6,{f:3600,f2:200});colaR(D,t+.15,.2,.4,900,200)}},
 siembra:{c:'hab',d:.5,f:(D,t)=>{for(let i=0;i<4;i++)mec(D,t+i*.07,.22,1000+i*120);ruido(D,t,.3,.35,{ft:'bandpass',f:500,f2:2400,q:1.1,a:.03});pga(D,t,.5,200,80,.1)}},
 campana:{c:'hab',d:1.3,s:.3,az:.005,f:(D,t)=>{cristalI(D,t,1.1,69,.5,1.4);cristalI(D,t,.9,76,.25,2.1);pga(D,t,.5,220,110,.12)}},
 prismas:{c:'hab',d:.6,s:.25,az:.01,f:(D,t)=>{[1319,1661,1976,2637].forEach((f,i)=>osc(D,t+i*.045,.35,'triangle',f,f,.2,{a:.002}));clq(D,t,.25,4200)}},
 cantoNave:{c:'hab',d:1.1,s:.35,az:.01,f:(D,t)=>{osc(D,t,1,'suave',196,392,.45,{a:.15,vib:5,vibP:.02});osc(D,t+.12,.85,'suave',294,588,.25,{a:.15,vib:5.6,vibP:.02});ruido(D,t,.8,.06,{ft:'bandpass',f:900,f2:1700,q:3,a:.3})}},
 pulsoLlave:{c:'hab',db:-16.5,d:1,s:.3,az:0,f:(D,t)=>{pga(D,t,.9,180,52,.4);[587,880,1175].forEach((f,i)=>osc(D,t+.03+i*.05,.7,'calida',f,f,.2,{a:.01,filt:4200,filt2:900}));clq(D,t,.4,2600)}},

 /* ================= ARMAS DE LA NAVE ================= */
 canon:{c:'arma',db:-20.5,cada:70,s:.05,d:.2,f:(D,t,n)=>{clq(D,t,.35,2600);osc(D,t,.14,'sawtooth',740+n*30,150,.32,{filt:3400,filt2:700});pga(D,t,.8,225,62,.14);colaR(D,t+.02,.09,.12,1500,400)}},
 laser:{c:'arma',db:-24,cada:70,d:.15,f:(D,t,n)=>{osc(D,t,.11,'sawtooth',1500+n*60,370,.26,{filt:4600,filt2:1000});osc(D,t,.09,'sine',750,190,.3);clq(D,t,.12,4200)}},
 caza:{c:'arma',db:-26,cada:90,d:.1,f:(D,t,n)=>{osc(D,t,.05,'triangle',2150+n*120,1050,.4,{a:.001});pga(D,t,.22,320,170,.035);clq(D,t,.1,4600)}},

 /* ================= DISPAROS Y ACCIONES DEL ENEMIGO: más nasales y graves que los tuyos ================= */
 enBala:{c:'enemigo',cada:60,d:.14,f:(D,t,n)=>{osc(D,t,.085,'square',560+n*24,230,.3,{filt:1900,filt2:700,q:2});pga(D,t,.3,200,105,.05)}},
 enLaser:{c:'enemigo',d:.18,f:(D,t,n)=>{osc(D,t,.14,'sawtooth',1080+n*40,560,.28,{filt:2700,q:2.2});osc(D,t,.12,'square',540,280,.12,{filt:1500})}},
 enFuego:{c:'enemigo',cada:110,d:.2,f:(D,t)=>{ruido(D,t,.16,.6,{f:1500,f2:430,a:.018});osc(D,t,.12,'sawtooth',120,70,.14,{filt:700})}},
 enAcido:{c:'enemigo',d:.2,f:(D,t,n)=>{ruido(D,t,.1,.45,{ft:'bandpass',f:1000,f2:2600,q:2.6});osc(D,t,.08,'sine',300+n*20,620,.4);osc(D,t+.07,.06,'sine',500,820,.2)}},
 enHielo:{c:'enemigo',d:.24,s:.1,f:(D,t,n)=>{osc(D,t,.17,'triangle',2500+n*90,1700,.28);osc(D,t,.12,'triangle',3750,2700,.1);ruido(D,t,.08,.1,{ft:'highpass',f:5200});pga(D,t,.2,300,160,.05)}},
 enArpon:{c:'enemigo',db:-22,d:.32,f:(D,t)=>{pga(D,t,.8,230,75,.11);ruido(D,t,.2,.4,{ft:'bandpass',f:1700,f2:500,q:1.3,a:.006});for(let i=0;i<5;i++)osc(D,t+.05+i*.035,.022,'square',i%2?820:640,600,.1,{filt:2300})}},
 enLanza:{c:'enemigo',db:-24,d:.22,f:(D,t,n)=>{pga(D,t,.7,250+n*12,90,.1);ruido(D,t,.09,.3,{f:900,f2:260});osc(D,t+.03,.12,'sine',320,520,.1,{a:.04})}},
 enRed:{c:'enemigo',db:-22,d:.4,f:(D,t)=>{ruido(D,t,.28,.45,{ft:'bandpass',f:2600,f2:600,q:1.6,a:.05});for(let i=0;i<4;i++)osc(D,t+.03+i*.05,.05,'suave',900-i*130,700-i*110,.14)}},
 enRayo:{c:'gordo',db:-17.5,d:.65,s:.15,f:(D,t)=>{clq(D,t,.6,2200,.02);osc(D,t,.5,'sawtooth',185,150,.32,{filt:4600,filt2:700});osc(D,t,.5,'sawtooth',277,226,.2,{filt:4200,filt2:600,vib:24,vibP:.03,vibD:.01});ruido(D,t,.45,.22,{ft:'bandpass',f:3200,f2:1100,q:.8});pga(D,t,.9,170,46,.3)}},
 onda:{c:'enemigo',db:-19.5,d:.5,s:.18,f:(D,t)=>{osc(D,t,.42,'suave',165,560,.5,{a:.01});ruido(D,t,.42,.28,{ft:'bandpass',f:380,f2:2300,q:1,a:.05});pga(D,t,.6,150,70,.14)}},
 ondaHielo:{c:'enemigo',db:-19.5,d:.5,s:.22,f:(D,t)=>{ruido(D,t,.35,.22,{ft:'highpass',f:3600,f2:5600,a:.03});[2349,2794,3520].forEach((f,i)=>osc(D,t+i*.03,.3,'triangle',f,f*.98,.18,{a:.003}));osc(D,t,.3,'suave',240,700,.3)}},
 canto:{c:'aviso',db:-19.5,cada:900,d:1.1,s:.4,f:(D,t)=>{osc(D,t,1,'suave',330,520,.45,{a:.12,vib:4.6,vibP:.025,vibD:.2,desliz:.5});osc(D,t+.08,.9,'suave',495,780,.2,{a:.15,vib:5,vibP:.025,desliz:.5});osc(D,t,.9,'calida',110,165,.25,{a:.1,filt:900})}},
 tractor:{c:'aviso',db:-20.5,cada:900,d:1,f:(D,t)=>{for(let i=0;i<8;i++){const f=620-i*48;osc(D,t+i*.115,.09,'square',f,f*.8,.26,{filt:2400,a:.004});osc(D,t+i*.115,.09,'sawtooth',f/3,f/3.4,.3,{filt:1300,a:.004})}}},
 cura:{c:'enemigo',d:.4,s:.15,az:.01,f:(D,t)=>{[660,880,1320].forEach((f,k)=>osc(D,t+k*.055,.28,'triangle',f,f*1.02,.24,{a:.02}))}},
 excava:{c:'aviso',db:-21,cada:300,d:.65,f:(D,t)=>{ruido(D,t,.6,.6,{f:520,f2:240,a:.1,marron:1});osc(D,t,.55,'sawtooth',62,92,.3,{filt:520,vib:21,vibP:.2,vibD:.02});for(let k=0;k<6;k++)ruido(D,t+k*.085,.05,.3,{ft:'bandpass',f:650+k*70,q:2})}},
 emerge:{c:'gordo',db:-19,d:.45,f:(D,t)=>{pga(D,t,1,190,48,.24);ruido(D,t,.34,.6,{f:1900,f2:180});for(let k=0;k<6;k++)clq(D,t+.05+k*.04,.25,1800,.014)}},
 embiste:{c:'enemigo',db:-19.5,d:.4,f:(D,t)=>{ruido(D,t,.34,.7,{ft:'bandpass',f:500,f2:3600,q:1.3,a:.12});osc(D,t,.3,'sawtooth',92,250,.25,{filt:600,filt2:2200});pga(D,t,.6,160,70,.12)}},
 invisible:{c:'enemigo',db:-22,d:.5,s:.25,f:(D,t)=>{osc(D,t,.4,'suave',1200,260,.3,{a:.05});ruido(D,t,.4,.16,{ft:'bandpass',f:3600,f2:900,q:1.4,a:.1})}},
 escudoEn:{c:'enemigo',db:-20,d:.5,s:.15,f:(D,t)=>{osc(D,t,.24,'square',240,520,.22,{filt:1900,q:2});metal(D,t+.06,.13,430,.4);pga(D,t,.5,170,85,.1)}},
 picado:{c:'enemigo',db:-21.5,cada:200,d:.6,f:(D,t,n)=>{osc(D,t,.55,'pulso',420+n*30,1500,.3,{a:.03,filt:3600,vib:34,vibP:.05,vibD:.02,desliz:.5});ruido(D,t+.1,.4,.14,{ft:'bandpass',f:1500,f2:3000,q:1.4,a:.2})}},
 mecha:{c:'enemigo',db:-22,cada:120,d:.4,f:(D,t)=>{ruido(D,t,.35,.35,{ft:'highpass',f:2600,f2:4600,a:.03});for(let i=0;i<5;i++)clq(D,t+i*.06+Math.random()*.02,.4,3200,.008)}},
 kami:{c:'aviso',db:-20,az:0,var:1,cada:200,d:.6,f:(D,t)=>{[[0,1300],[.19,1500],[.32,1700],[.41,1900],[.48,2100],[.54,2300]].forEach(([d,f])=>osc(D,t+d,.036,'square',f,f,.3,{filt:4600}))}},

 /* ================= AVISOS: cada peligro, una silueta que no se parece a las demás =================
    láser: un tono que sube y tiembla cada vez más deprisa · embestida: dos pisotones y un bramido que crece ·
    zona: el silbido de bomba que cae, con tictac · invocación: una llamada de cuerno de dos notas · mira: dos chasquidos de cerrojo y un hilo de tono fijo */
 avLaser:{c:'aviso',cada:250,az:0,var:1,d:.95,mant:.5,f:(D,t)=>{let k=0,p=.115;for(let i=0;k<.86;i++){osc(D,t+k,p*.8,'pulso',860*Math.pow(2.3,k/.86),880*Math.pow(2.3,k/.86),.3+.16*k,{filt:5200,a:.003});k+=p;p=Math.max(.03,p*.86)}osc(D,t,.9,'sawtooth',210,520,.1,{a:.3,filt:1600})}},
 avCarga:{c:'aviso',cada:250,az:.02,var:2,d:.6,mant:.45,f:(D,t)=>{for(const d of[0,.17]){pga(D,t+d,1,250,92,.12);ruido(D,t+d,.07,.45,{f:1300,f2:300});clq(D,t+d,.25,1500,.016)}osc(D,t+.2,.38,'sawtooth',112,330,.34,{a:.12,filt:600,filt2:2500,vib:26,vibP:.06,vibD:.02})}},
 avZona:{c:'aviso',cada:250,az:0,var:1,d:.85,mant:.5,f:(D,t)=>{osc(D,t,.78,'triangle',2050,560,.34,{a:.02,vib:8,vibP:.014,vibD:.1});for(let i=0;i<4;i++){osc(D,t+i*.19,.03,'square',i%2?760:980,i%2?720:930,.34,{filt:3000,a:.001});clq(D,t+i*.19,.18,2600,.008)}}},
 avInvoca:{c:'aviso',cada:900,az:0,var:1,d:.75,mant:.45,s:.25,f:(D,t)=>{metalI(D,t,.17,57,.3,{brillo:2100});metalI(D,t+.2,.46,64,.34,{brillo:2600});ruido(D,t+.2,.42,.07,{ft:'bandpass',f:2600,q:3,a:.15})}},
 avMira:{c:'aviso',cada:250,db:-20.5,az:0,var:1,d:.6,mant:.35,f:(D,t)=>{mec(D,t,.55,1500);mec(D,t+.095,.6,1900);osc(D,t+.15,.42,'triangle',1480,1480,.2,{a:.03});osc(D,t+.15,.42,'triangle',2220,2220,.08,{a:.03})}},
 expuesto:{c:'aviso',db:-20,cada:400,az:0,var:1,d:.5,mant:.2,s:.2,f:(D,t)=>{[784,1175,1568,2349].forEach((f,i)=>osc(D,t+i*.05,.26,'pulso',f,f,.24,{a:.002,filt:6000}));clq(D,t,.2,4200)}},
 fase:{c:'aviso',db:-16,cada:900,az:0,var:1,d:1.2,mant:.6,s:.2,f:(D,t)=>{metalI(D,t,1,[38,45,51],.3,{brillo:2300,cae:1});golpeK(D,t,'taiko',1.2);golpeK(D,t,'choque',.6);pga(D,t,.8,170,46,.3)}},
 aviso:{c:'estado',db:-23,cada:200,az:.02,d:.2,f:(D,t,n)=>{osc(D,t,.045,'sine',420,980,.5,{a:.002});clq(D,t,.12,2600);const f=esc(n,[988,1047,932,1109]);osc(D,t+.05,.05,'triangle',f,f,.3);osc(D,t+.105,.07,'triangle',f*1.33,f*1.33,.3)}},
 ficha:{c:'estado',db:-19,cada:300,az:.02,d:.45,s:.1,f:(D,t)=>{ruidoPapel(D,t,.5,.13,1400,4600);pga(D,t+.1,1,260,80,.12);clq(D,t+.1,.4,2000,.018);osc(D,t+.17,.09,'triangle',880,880,.22);osc(D,t+.25,.14,'triangle',1175,1175,.22)}},
 alarma:{c:'aviso',cada:300,az:0,var:1,d:.55,f:(D,t)=>{for(let i=0;i<2;i++){osc(D,t+i*.26,.12,'square',760,760,.24,{filt:2600});osc(D,t+i*.26+.13,.12,'square',560,560,.24,{filt:2600})}}},

 /* ================= ESTADOS ================= */
 /* daño recibido: lo primero de toda la mezcla. Un golpe seco con el centro entre 300 y 2500 Hz, para que salga en cualquier altavoz */
 dolor:{c:'dano',cada:120,d:.3,f:(D,t,n)=>{clq(D,t,.6,2000,.02);pga(D,t,1,esc(n,[430,400,460,420]),92,.18);osc(D,t,.2,'sawtooth',esc(n,[620,580,660,600]),150,.42,{filt:3400,filt2:500,q:1.6});ruido(D,t,.12,.5,{ft:'bandpass',f:1900,f2:520,q:.8})}},
 dolorNave:{c:'dano',cada:120,d:.45,s:.1,f:(D,t,n)=>{clq(D,t,.5,1600,.025);pga(D,t,1,330,62,.26);metal(D,t,.24,esc(n,[310,285,335,300]),.34);ruido(D,t,.24,.45,{f:2600,f2:240});for(let i=0;i<3;i++)clq(D,t+.09+i*.05,.16,2600,.01)}},
 pocaVida:{c:'estado',db:-19,cada:500,az:0,var:1,d:.45,quieto:1,f:(D,t)=>{for(const[d,v]of[[0,1],[.17,.7]]){pga(D,t+d,v,190,58,.15);osc(D,t+d,.09,'suave',380,190,v*.22,{a:.004})}}},
 inmune:{c:'estado',db:-22,cada:140,az:.03,d:.24,s:.08,quieto:1,f:(D,t,n)=>{clq(D,t,.4,4200);osc(D,t,.17,'triangle',2500+n*110,3900,.34,{a:.001});tin(D,t,.2,3350,.06);osc(D,t,.035,'square',330,300,.2,{filt:1300})}},
 bloqueo:{c:'estado',db:-22,cada:140,az:.03,d:.22,quieto:1,f:(D,t,n)=>{clq(D,t,.35,1800,.014);metal(D,t,.34,470+n*22,.14);pga(D,t,.5,300,170,.05)}},
 habLista:{c:'estado',db:-20.5,cada:600,az:0,var:1,d:.42,s:.15,f:(D,t)=>{clq(D,t,.2,3800);osc(D,t,.09,'triangle',1319,1319,.36,{a:.001});osc(D,t+.075,.3,'triangle',1976,1976,.4,{a:.001});osc(D,t+.075,.26,'pulso',1976,1976,.07,{filt:6000})}},
 habNo:{c:'estado',db:-24,cada:250,az:0,var:1,d:.18,quieto:1,f:(D,t)=>{for(const d of[0,.07]){osc(D,t+d,.04,'square',240,200,.4,{filt:900});clq(D,t+d,.12,1400,.01)}}},
 escudo:{c:'estado',d:.4,s:.15,az:.01,f:(D,t)=>{osc(D,t,.28,'suave',500,1500,.4,{vib:18,vibP:.03,vibD:.02});osc(D,t,.28,'triangle',750,2250,.16)}},
 escudoListo:{c:'estado',db:-20.5,cada:600,az:0,var:1,d:.55,s:.2,f:(D,t)=>{osc(D,t,.26,'suave',330,990,.42,{a:.03});osc(D,t+.2,.3,'triangle',1480,1480,.28,{a:.002});osc(D,t+.2,.3,'triangle',2220,2220,.12,{a:.002})}},
 escudoRoto:{c:'dano',db:-15.5,cada:200,d:.45,s:.15,f:(D,t)=>{clq(D,t,.6,2600,.02);osc(D,t,.24,'sawtooth',1500,240,.3,{filt:5000,filt2:800});astillas(D,t,.18,8,.2,1700,4600);pga(D,t,.8,280,80,.14)}},
 aliadoCae:{c:'estado',db:-19,cada:300,az:0,var:1,d:.6,f:(D,t)=>{[659,523,392].forEach((f,i)=>osc(D,t+i*.11,.2,'pulso',f,f*.97,.32,{filt:3200}));pga(D,t+.33,.7,220,70,.16)}},

 /* ================= GOLPES, según lo que recibe: carne, quitina, metal o cristal ================= */
 golpeH:{c:'golpe',cada:65,d:.1,f:(D,t,n)=>{pga(D,t,.75,230+n*16,92,.055);ruido(D,t,.035,.4,{ft:'bandpass',f:1500+n*120,q:.8});clq(D,t,.14,2400,.008)}},
 golpeB:{c:'golpe',cada:65,d:.1,f:(D,t,n)=>{ruido(D,t,.055,.6,{ft:'bandpass',f:820+n*110,f2:460,q:2.2});osc(D,t,.045,'sawtooth',340+n*22,150,.22,{filt:1500});clq(D,t,.2,3000,.007)}},
 golpeM:{c:'golpe',cada:65,d:.12,f:(D,t,n)=>{const f=880+n*75;tin(D,t,.34,f,.08);tin(D,t,.22,f*1.51,.06);tin(D,t,.12,f*2.4,.04);clq(D,t,.24,3600,.009);pga(D,t,.24,260,130,.04)}},
 golpeV:{c:'golpe',cada:65,d:.12,f:(D,t,n)=>{const f=1900+n*170;tin(D,t,.3,f,.07);tin(D,t,.2,f*1.62,.05);clq(D,t,.26,4400,.01);pga(D,t,.2,340,180,.035)}},
 critico:{c:'golpe',db:-20.5,cada:80,d:.18,s:.06,f:(D,t,n)=>{clq(D,t,.5,2400,.014);pga(D,t,1,470+n*20,96,.13);osc(D,t,.075,'square',2500+n*90,1150,.2,{filt:5600});ruido(D,t,.07,.4,{ft:'bandpass',f:2300,q:.9})}},

 /* ================= MUERTES, POR FAMILIA ================= */
 bajaH:{c:'baja',d:.24,f:(D,t,n)=>{osc(D,t,.17,'square',esc(n,[370,340,400,355]),108,.24,{filt:1700,filt2:420,q:1.8});pga(D,t+.02,.6,190,56,.13);ruido(D,t+.02,.1,.3,{f:1500,f2:260})}},
 bajaB:{c:'baja',d:.26,f:(D,t,n)=>{ruido(D,t,.2,.55,{ft:'bandpass',f:900+n*70,f2:250,q:2.6});osc(D,t,.12,'sine',470,120,.4);osc(D,t,.055,'triangle',2500+n*100,1700,.14);osc(D,t+.08,.06,'sine',300,520,.18)}},
 bajaM:{c:'baja',d:.36,f:(D,t,n)=>{ruido(D,t,.28,.5,{f:3200,f2:240});osc(D,t,.16,'square',360+n*20,64,.2,{filt:1500});pga(D,t,.5,210,58,.13);for(let i=0;i<3;i++)tin(D,t+.06+i*.055+Math.random()*.02,.1,1300+Math.random()*1500,.09)}},
 bajaV:{c:'baja',d:.36,s:.12,f:(D,t)=>{clq(D,t,.5,3600,.02);astillas(D,t,.2,8,.18,1900,5000);pga(D,t,.4,300,120,.07)}},
 explosion:{c:'gordo',cada:60,d:.6,s:.1,f:(D,t,n)=>{clq(D,t,.75,1900,.022);pga(D,t,1.1,215+n*12,40,.42);ruido(D,t,.55,.9,{f:3000,f2:90});ruido(D,t,.18,.4,{ft:'bandpass',f:620,q:.7});for(let i=0;i<5;i++)clq(D,t+.1+i*.055+Math.random()*.03,.2-.025*i,1700,.014)}},
 explosionG:{c:'gordo',db:-13.5,mant:.6,cada:200,d:1.6,s:.2,f:(D,t)=>{clq(D,t,.8,1600,.03);pga(D,t,1.3,190,32,.9);ruido(D,t,1.3,1,{f:2600,f2:55});pga(D,t+.2,.8,130,30,.7);ruido(D,t+.2,.9,.55,{f:1300,f2:70,a:.04});for(let i=0;i<10;i++)clq(D,t+.2+i*.09+Math.random()*.05,.2-.014*i,1500,.018)}},

 /* ================= BOTÍN: recogido de seguido, sube de nota ================= */
 chatarra:{c:'botin',cada:55,az:.01,d:.14,f:(D,t)=>{tin(D,t,.35,1175,.09);tin(D,t+.012,.2,1762,.07);clq(D,t,.12,3600)}},
 piezas:{c:'botin',cada:55,az:.01,d:.12,f:(D,t)=>{osc(D,t,.035,'square',988,988,.25,{filt:3400});osc(D,t+.045,.045,'square',1319,1319,.25,{filt:3400})}},
 mineral:{c:'botin',cada:55,az:.01,d:.3,s:.1,f:(D,t)=>{osc(D,t,.22,'triangle',1568,1568,.3,{a:.001});osc(D,t+.03,.24,'triangle',2349,2355,.16,{a:.001})}},
 moneda:{c:'botin',cada:55,az:.005,d:.2,f:(D,t)=>{osc(D,t,.05,'triangle',1319,1319,.35,{a:.001});osc(D,t+.045,.15,'triangle',1976,1976,.35,{a:.001});clq(D,t,.08,5000)}},
 artefacto:{c:'botin',db:-20,az:0,var:1,d:.7,s:.2,f:(D,t)=>{[784,988,1175,1568].forEach((f,k)=>osc(D,t+k*.06,.45,'triangle',f,f,.3,{vib:6}))}},

 /* ================= PROGRESO Y REMATES ================= */
 nivel:{c:'estado',db:-18.5,cada:200,az:0,var:1,d:.9,s:.2,f:(D,t)=>{[523,659,784,1047].forEach((f,i)=>osc(D,t+i*.065,.3,'pulso',f,f,.2,{filt:4600,a:.002}));osc(D,t+.27,.55,'triangle',1047,1047,.3,{vib:6});osc(D,t+.27,.55,'triangle',1568,1568,.18,{vib:6});clq(D,t+.27,.3,3600,.02)}},
 logro:{c:'estado',db:-20,cada:300,az:0,var:1,d:.7,s:.2,f:(D,t)=>{osc(D,t,.12,'triangle',784,784,.34);osc(D,t+.1,.12,'triangle',988,988,.34);osc(D,t+.2,.45,'triangle',1319,1319,.36,{vib:5});tin(D,t+.2,.12,2637,.3)}},
 oleada:{c:'estado',db:-18.5,cada:500,az:0,var:1,d:.8,s:.12,f:(D,t)=>{golpeK(D,t,'tom',.7,1.3);golpeK(D,t+.1,'tom',.7,1.1);golpeK(D,t+.2,'bombo',.8);golpeK(D,t+.2,'choque',.3);metalI(D,t+.2,.4,[62,69],.2,{brillo:2900})}},
 oleadaEntra:{c:'estado',db:-20,cada:500,az:0,var:1,d:.7,f:(D,t)=>{golpeK(D,t,'taiko',.9);golpeK(D,t+.2,'taiko',.9);metalI(D,t+.2,.32,[50,57],.2,{brillo:1700,cae:1})}},
 ultima:{c:'remate',db:-15,cada:500,az:0,var:1,d:1.2,s:.2,f:(D,t)=>{ruido(D,t,.4,.5,{ft:'bandpass',f:400,f2:5200,q:.9,a:.36});metalI(D,t+.38,.8,[57,64,69],.34,{brillo:3600});golpeK(D,t+.38,'bombo',1);golpeK(D,t+.38,'choque',.6)}},
 victoria:{c:'remate',cada:900,az:0,var:1,d:1.7,mant:1.4,s:.15,f:(D,t)=>remate('victoria',D,t)},
 victoriaJ:{c:'remate',cada:900,az:0,var:1,d:3.4,mant:2.8,s:.15,f:(D,t)=>remate('victoriaJ',D,t)},
 derrota:{c:'remate',cada:900,az:0,var:1,d:2.9,mant:2.4,s:.2,f:(D,t)=>remate('derrota',D,t)},
 jefe:{c:'remate',db:-19,cada:900,az:0,var:1,d:.7,mant:.6,f:(D,t)=>remate('jefe',D,t)},
 golpeJefe:{c:'remate',db:-12.5,cada:900,az:0,var:1,d:1.6,mant:1.2,s:.15,f:(D,t)=>remate('golpeJefe',D,t)},
 sello:{c:'remate',db:-16.5,cada:200,az:.02,d:.5,mant:.3,s:.12,f:(D,t)=>{clq(D,t,.5,1700,.02);pga(D,t,1.1,250,58,.2);metal(D,t,.2,330,.36);ruido(D,t,.12,.45,{f:2200,f2:260})}},

 /* ================= MENÚS Y ECONOMÍA: papel, tinta y sellos ================= */
 click:{c:'ui',cada:40,d:.07,f:(D,t,n)=>{ruido(D,t,.018,.55,{ft:'bandpass',f:2300+n*160,q:.9,a:.0008});pga(D,t,.42,520+n*24,300,.028)}},
 foco:{c:'ui',db:-33,cada:70,d:.05,f:(D,t,n)=>{ruido(D,t,.014,.5,{ft:'bandpass',f:3300+n*220,q:1.2,a:.001})}},
 abre:{c:'ui',db:-27,cada:120,d:.25,f:(D,t)=>ruidoPapel(D,t,.5,.16,1300,4200)},
 cierra:{c:'ui',db:-28,cada:120,d:.2,f:(D,t)=>ruidoPapel(D,t,.5,.12,3900,1300)},
 pestana:{c:'ui',db:-27,cada:60,d:.12,f:(D,t,n)=>{ruidoPapel(D,t,.45,.07,2000+n*150,4000);pga(D,t+.05,.25,420,260,.03)}},
 compra:{c:'ui',db:-22,az:.01,d:.35,s:.06,f:(D,t,n)=>{clq(D,t,.25,4200);osc(D,t,.05,'triangle',988,988,.32,{a:.001});osc(D,t+.055,.05,'triangle',1319,1319,.32,{a:.001});osc(D,t+.11,.2,'triangle',1976,1976,.34,{a:.001});for(let i=0;i<3;i++)tin(D,t+.03+i*.03,.1,3300+Math.random()*900,.04)}},
 vende:{c:'ui',db:-22,az:.01,d:.45,s:.05,f:(D,t)=>{pga(D,t,.6,230,120,.06);mec(D,t+.02,.2,900);for(let i=0;i<6;i++)tin(D,t+.09+i*.038,.2,3500-i*260+Math.random()*200,.05);osc(D,t+.1,.12,'triangle',1319,1319,.16);osc(D,t+.2,.16,'triangle',988,988,.16)}},
 repara:{c:'ui',db:-22,az:.02,d:.6,f:(D,t)=>{for(let i=0;i<3;i++)osc(D,t+i*.055,.045,'sawtooth',230+i*30,300+i*30,.2,{filt:1900});for(const d of[.22,.36]){metal(D,t+d,.24,620,.13);clq(D,t+d,.35,2600);pga(D,t+d,.4,260,140,.05)}ruido(D,t+.44,.12,.1,{ft:'highpass',f:4200})}},
 cura2:{c:'ui',db:-22,az:.01,d:.5,s:.12,f:(D,t)=>{ruido(D,t,.09,.25,{ft:'highpass',f:3200,a:.01});[587,740,880].forEach((f,i)=>osc(D,t+.06+i*.07,.24,'triangle',f,f,.28,{a:.01}))}},
 recluta:{c:'ui',db:-21,az:.01,d:.55,s:.08,f:(D,t)=>{pga(D,t,.9,210,84,.1);clq(D,t,.4,1500,.02);ruidoPapel(D,t+.05,.3,.12);[392,523,659].forEach((f,i)=>osc(D,t+.13+i*.07,.16,'pulso',f,f,.17,{filt:3000}))}},
 contrato:{c:'ui',db:-21,az:.01,d:.45,f:(D,t)=>{for(let i=0;i<4;i++)ruido(D,t+i*.045,.04,.35,{ft:'bandpass',f:3000+i*240*(i%2?-1:1),q:1.4,a:.012});pga(D,t+.26,1,260,76,.12);clq(D,t+.26,.45,1600,.02)}},
 mejora:{c:'ui',db:-20,az:0,var:1,d:.7,s:.1,f:(D,t)=>{for(const d of[0,.12]){metal(D,t+d,.2,700,.1);clq(D,t+d,.3,2600)}[523,784,1047,1568].forEach((f,i)=>osc(D,t+.24+i*.05,.28,'pulso',f,f,.17,{filt:5000}))}},
 error:{c:'ui',db:-21.5,cada:180,az:0,var:1,d:.26,f:(D,t)=>{for(const d of[0,.11]){osc(D,t+d,.075,'square',208,165,.36,{filt:1500,q:2});osc(D,t+d,.075,'square',294,233,.18,{filt:1700})}pga(D,t,.3,200,120,.05)}},
 llave:{c:'ui',db:-20,az:0,var:1,d:.7,s:.2,f:(D,t)=>{mec(D,t,.3,1100);mec(D,t+.08,.3,1500);[1175,1568,2349].forEach((f,i)=>osc(D,t+.18+i*.05,.4,'triangle',f,f,.24))}},
 dibuja:{c:'ui',db:-27,cada:50,d:.4,f:(D,t)=>{for(let i=0;i<5;i++)ruido(D,t+i*.05,.045,.35,{ft:'bandpass',f:2600+Math.random()*1200,q:1.6,a:.014})}},
 pausaOn:{c:'ui',db:-20,cada:150,az:0,var:1,d:.35,f:(D,t)=>{ruidoPapel(D,t,.35,.09,4200,1500);osc(D,t+.03,.09,'pulso',659,659,.26,{filt:2600});osc(D,t+.12,.17,'pulso',440,440,.28,{filt:2000});pga(D,t+.12,.5,190,80,.08)}},
 pausaOff:{c:'ui',db:-20,cada:150,az:0,var:1,d:.32,f:(D,t)=>{osc(D,t,.08,'pulso',440,440,.26,{filt:2200});osc(D,t+.08,.16,'pulso',659,659,.28,{filt:3200});ruidoPapel(D,t+.04,.3,.1,1500,4300)}},
 mapa:{c:'ui',db:-23,cada:300,az:.02,d:.55,f:(D,t)=>{ruidoPapel(D,t,.55,.24,900,3000);ruidoPapel(D,t+.2,.45,.18,1600,4200);pga(D,t+.36,.4,200,110,.05)}},
 mapaNodo:{c:'ui',db:-24,cada:60,az:.01,d:.16,f:(D,t,n)=>{ruido(D,t,.03,.4,{ft:'bandpass',f:2700,q:1.3});const f=esc(n,[740,784,698,831]);osc(D,t+.012,.1,'triangle',f,f*1.02,.36,{a:.002})}},
 ruta:{c:'ui',db:-22,az:0,var:1,d:.5,f:(D,t)=>{for(let i=0;i<5;i++)osc(D,t+i*.05,.035,'square',560+i*70,560+i*70,.2,{filt:2600});pga(D,t+.26,.8,240,90,.1);clq(D,t+.26,.3,2000,.016)}},
 carta:{c:'ui',db:-24,cada:35,az:.05,d:.12,f:(D,t,n)=>{ruido(D,t,.05,.6,{ft:'bandpass',f:1700+n*230,f2:4200,q:.9,a:.02});clq(D,t+.045,.35,2800,.009);pga(D,t+.045,.18,380,240,.025)}},
 cartaElige:{c:'ui',db:-20,az:.01,d:.5,s:.08,f:(D,t)=>{ruido(D,t,.1,.5,{ft:'bandpass',f:900,f2:3800,q:.8,a:.06});pga(D,t+.1,1,280,84,.11);clq(D,t+.1,.5,1800,.02);[659,988,1319].forEach((f,i)=>osc(D,t+.13+i*.04,.25,'triangle',f,f,.2))}},
 cartaGira:{c:'ui',db:-24,az:.04,d:.2,f:(D,t)=>{ruido(D,t,.07,.45,{ft:'bandpass',f:3600,f2:1500,q:1,a:.015});ruido(D,t+.08,.06,.5,{ft:'bandpass',f:1600,f2:3800,q:1,a:.02});clq(D,t+.14,.4,2600)}},
 baraja:{c:'ui',db:-23,az:.02,var:2,d:.55,f:(D,t)=>{for(let i=0;i<9;i++){const d=t+i*.038;ruido(D,d,.028,.4+.03*i,{ft:'bandpass',f:2300+i*130,q:1,a:.004})}pga(D,t+.37,.5,260,130,.05);clq(D,t+.37,.35,2200)}},
 estante:{c:'ui',db:-25,cada:80,d:.1,f:(D,t,n)=>{pga(D,t,.6,310+n*20,170,.05);ruido(D,t,.03,.3,{ft:'bandpass',f:1500,q:1})}},

 /* ================= CAPA CÓMIC: página, tinta y bocadillo =================
    viven entre 1,5 y 5 kHz, cortas y sin graves; cuando hay un aviso de peligro, el grupo de interfaz no lleva nada de la pelea */
 pagina:{c:'cine',db:-21,cada:200,az:.05,d:.42,f:(D,t,n)=>{ruidoPapel(D,t,.6,.24,900+n*90,3600);ruido(D,t+.17,.1,.5,{ft:'bandpass',f:3400,f2:1500,q:.9,a:.03});pga(D,t+.25,.35,210,120,.05);clq(D,t+.25,.3,2400,.012)}},
 vineta:{c:'cine',db:-25,cada:90,az:.05,d:.16,f:(D,t,n)=>{ruido(D,t,.07,.5,{ft:'bandpass',f:1500+n*200,f2:3900,q:1,a:.03});pga(D,t+.06,.4,330,190,.04);clq(D,t+.06,.3,2600,.008)}},
 bocadillo:{c:'cine',db:-27,cada:70,az:.05,d:.12,f:(D,t,n)=>{osc(D,t,.05,'sine',380+n*40,900+n*60,.5,{a:.003});clq(D,t+.03,.16,2800,.007)}},
 bocadilloGrito:{c:'cine',db:-22,cada:120,az:.04,d:.2,f:(D,t)=>{pga(D,t,.9,430,130,.09);osc(D,t,.07,'square',900,1500,.18,{filt:4200});clq(D,t,.4,2400,.014)}},
 cartela:{c:'cine',db:-28,cada:90,az:.05,d:.26,f:(D,t)=>{for(let i=0;i<4;i++)ruido(D,t+i*.055,.04,.4,{ft:'bandpass',f:3000+Math.random()*1100,q:1.8,a:.013})}},
 tinta:{c:'ui',db:-25,cada:200,az:.05,d:.36,f:(D,t,n)=>{ruido(D,t,.3,.5,{ft:'bandpass',f:700+n*60,f2:3100,q:.8,a:.12});osc(D,t+.2,.07,'sine',520,240,.22,{a:.01});osc(D,t+.26,.05,'sine',760,380,.14,{a:.01})}},
 trazo:{c:'cine',db:-26,cada:80,az:.06,d:.2,f:(D,t,n)=>{ruido(D,t,.15,.5,{ft:'bandpass',f:n%2?3800:1900,f2:n%2?1700:4200,q:1.5,a:.05})}},
 salpica:{c:'cine',db:-22,cada:120,az:.06,d:.26,f:(D,t)=>{ruido(D,t,.05,.6,{f:2600,f2:600});for(let i=0;i<4;i++)osc(D,t+.03+i*.03+Math.random()*.02,.05,'sine',900-i*120,380,.22,{a:.004})}},

 /* ================= NAVE, PUERTAS Y ESCENAS ================= */
 puerta:{c:'cine',d:.45,s:.12,f:(D,t)=>{ruido(D,t,.34,.5,{ft:'bandpass',f:1500,f2:420,q:1.1,a:.03});pga(D,t+.26,.9,180,70,.12);clq(D,t+.26,.35,1800,.016)}},
 puertaLejos:{c:'cine',db:-27,d:.9,s:.5,f:(D,t)=>{ruido(D,t,.8,.5,{ft:'bandpass',f:900,f2:320,q:1,a:.1});pga(D,t+.6,.4,150,70,.16)}},
 salto:{c:'cine',db:-17.5,cada:300,d:.95,s:.2,f:(D,t)=>{osc(D,t,.62,'sawtooth',72,1500,.3,{filt:420,filt2:5600,a:.1});ruido(D,t,.62,.35,{ft:'bandpass',f:300,f2:4600,q:1.5,a:.4});pga(D,t+.6,1,200,40,.28);ruido(D,t+.6,.32,.45,{f:4200,f2:260})}},
 golpeMetal:{c:'cine',db:-20,d:.5,s:.2,f:(D,t,n)=>{metal(D,t,.4,360+n*24,.42);pga(D,t,.6,210,80,.1);clq(D,t,.35,2000,.014)}},
 tic:{c:'ui',db:-24,cada:35,az:.12,d:.08,f:(D,t,n)=>{pga(D,t,.7,360+n*40,190,.035);clq(D,t,.3,1900,.008)}},
 nave:{c:'cine',db:-21,d:1.7,s:.15,f:(D,t)=>{ruido(D,t,1.6,.6,{ft:'bandpass',f:320,f2:1300,q:.8,a:.7});osc(D,t,1.6,'sawtooth',86,64,.3,{a:.6,filt:900,filt2:400})}},
 cofreGolpe:{c:'ui',db:-19,cada:100,az:.03,d:.35,f:(D,t)=>{pga(D,t,1.1,200,66,.16);metal(D,t,.18,430,.2);clq(D,t,.4,1500,.018)}},
 cofreAbre:{c:'ui',db:-17.5,cada:300,az:0,var:1,d:1.2,s:.25,f:(D,t)=>{ruido(D,t,.2,.4,{ft:'bandpass',f:700,f2:2300,q:1.4,a:.08});pga(D,t+.12,.9,230,74,.16);[523,659,784,1047,1319,1568].forEach((f,i)=>osc(D,t+.16+i*.05,.5,'triangle',f,f,.24,{vib:6}))}},
 estrella:{c:'ui',db:-20,cada:80,az:0,var:4,d:.4,s:.15,f:(D,t,n)=>{const f=esc(n,[1319,1568,1760,2093]);clq(D,t,.3,4000);osc(D,t,.3,'triangle',f,f,.36,{a:.001});tin(D,t,.14,f*2,.2);ruido(D,t+.04,.2,.1,{ft:'highpass',f:5000,a:.03})}},
 llegada:{c:'cine',db:-20,az:0,var:1,d:.9,s:.25,f:(D,t)=>{metalI(D,t,.5,[62,69],.22,{brillo:2600});golpeK(D,t,'timbal',.7);osc(D,t+.1,.5,'triangle',1175,1175,.14)}},
 luz:{c:'cine',db:-21,az:0,var:1,d:1.6,s:.4,f:(D,t)=>{coroI(D,t,1.1,[62,69,74],.3);osc(D,t,1.3,'triangle',1480,2960,.08,{a:.6})}},
 radar:{c:'cine',db:-25,d:.5,s:.3,az:.01,f:(D,t)=>{osc(D,t,.45,'triangle',1318,1318,.4,{a:.003});tin(D,t,.1,2636,.2)}},
 comunicado:{c:'cine',db:-24,cada:150,d:.3,f:(D,t)=>{for(let k=0;k<4;k++)ruido(D,t+k*.05,.045,.4,{ft:'bandpass',f:1300+Math.random()*700,q:3});osc(D,t+.2,.05,'square',1175,1175,.16,{filt:3000})}},
 nota:{c:'ui',db:-20,cada:60,az:0,var:1,d:.4,s:.2,f:(D,t)=>{osc(D,t,.35,'triangle',784,784,.4,{a:.002});osc(D,t,.3,'triangle',1568,1568,.12,{a:.002})}},

 /* ================= PRÓLOGO JUGABLE ================= */
 botas:{c:'cine',db:-22,d:1.25,s:.1,f:(D,t)=>{for(let i=0;i<9;i++){const d=i*.13+Math.random()*.04;ruido(D,t+d,.08,.5+Math.random()*.2,{ft:'bandpass',f:420,f2:200,q:.8});pga(D,t+d,.4,150,70,.07)}}},
 megafono:{c:'cine',db:-22,d:.6,s:.3,f:(D,t)=>{ruido(D,t,.05,.5,{ft:'highpass',f:2600});osc(D,t+.05,.34,'sine',2350,2580,.18,{a:.08,vib:9,vibP:.01});osc(D,t+.05,.5,'sawtooth',100,100,.14,{filt:900,a:.05})}},
 megafonoFin:{c:'cine',db:-25,d:.15,f:(D,t)=>{ruido(D,t,.04,.5,{ft:'highpass',f:2400});osc(D,t,.1,'square',240,140,.25,{filt:1200})}},
 compuerta:{c:'cine',db:-19,d:1.35,s:.2,f:(D,t)=>{osc(D,t,1.05,'sawtooth',310,205,.24,{filt:1700,filt2:700,vib:27,vibP:.05,vibD:.02,a:.06});osc(D,t,1.05,'sawtooth',463,318,.14,{filt:2100,vib:31,vibP:.06,vibD:.02,a:.08});ruido(D,t,1.05,.35,{ft:'bandpass',f:950,f2:420,q:2.2,a:.1});pga(D,t+1.02,.9,170,55,.2);ruido(D,t+1.02,.16,.5,{f:1100,f2:200})}},
 escotilla:{c:'cine',db:-17.5,d:1.05,s:.2,f:(D,t)=>{for(let i=0;i<3;i++)osc(D,t+i*.07,.05,'square',420-i*60,300,.2,{filt:2000});pga(D,t+.24,1,200,52,.24);ruido(D,t+.24,.14,.5,{f:1400,f2:200});ruido(D,t+.3,.7,.24,{ft:'highpass',f:3400,f2:1500,a:.05})}},
 chispa:{c:'cine',db:-28,cada:90,d:.08,f:(D,t)=>{ruido(D,t,.05,.5,{ft:'highpass',f:4600});osc(D,t,.04,'square',2400,1500,.14,{filt:6000})}},
 porrazo:{c:'gordo',db:-19,d:.32,s:.15,f:(D,t,n)=>{pga(D,t,1.1,185,50,.2);ruido(D,t,.15,.5,{f:900,f2:150});metal(D,t,.12,410+n*16,.26)}},
 rescate:{c:'estado',db:-20,az:0,var:1,d:.55,s:.2,f:(D,t)=>{ruido(D,t,.1,.4,{ft:'bandpass',f:700,f2:1900,q:1.4});[523,784,1046].forEach((f,k)=>osc(D,t+.06+k*.06,.3,'triangle',f,f,.3,{a:.02,vib:6}))}},
 cargaSalto:{c:'cine',db:-21,d:1.5,f:(D,t)=>{osc(D,t,1.5,'sawtooth',52,120,.3,{filt:400,filt2:1700,a:.4});osc(D,t,1.5,'suave',208,384,.2,{a:.4})}},
 saltoPro:{c:'cine',db:-14.5,d:2.1,s:.3,f:(D,t)=>{osc(D,t,1.25,'sawtooth',60,2100,.3,{filt:420,filt2:7200,a:.5});ruido(D,t,1.25,.35,{ft:'bandpass',f:240,f2:5200,q:1.4,a:.6});pga(D,t+1.16,1.2,220,36,.5);ruido(D,t+1.16,.8,.55,{f:5200,f2:120})}},
 golpePro:{c:'remate',db:-16,d:.5,mant:.2,s:.1,f:(D,t)=>{pga(D,t,1.1,190,42,.4);ruido(D,t,.26,.5,{f:1800,f2:160});clq(D,t,.4,2600,.03)}}};
/* capa de más para un arma evolucionada: pegada grave y un destello */
function cuerpoEv(D,t){pga(D,t,.75,150,44,.2);colaR(D,t+.015,.14,.24,1400,300);osc(D,t+.02,.16,'triangle',1760,2640,.05)}
/* lo que se le pasa a sfx según el arma: evolucionada, más gorda */
const evo=w=>w&&w.a&&w.a.ev?{ev:1}:undefined;
