/* La Sombra del Leviatán: cuotas de bajas y objetivos de combate.
   - Cuota: cada oleada se gana al llegar a un número de bajas, con premio. Si se acaba el tiempo antes, la oleada pasa igual, pero sin
     premio y con los que sigan vivos detrás de ti. La última no se gana esperando: hay que cumplir su cuota.
   - Objetivos: la mitad de los combates normales traen uno (C.mis): sabotaje, rescate, caza, escolta o bodega. Son opcionales y dan un premio aparte. */

/* ---------- cuotas ---------- */
/* sin cuota: jefes, prólogo, pruebas de destreza, cerraduras del Arca y los combates en los que se trata de aguantar (la lanzadera) */
const conCuota=cfg=>!cfg.jefe&&!cfg.guion&&!cfg.sinArmas&&!cfg.sinCuota&&!cfg.lanzadera&&!cfg.cerradura&&cfg.dur<999;
/* la cuota es una parte de los enemigos que da tiempo a que aparezcan en la oleada (misma cuenta que pasoCombate) */
const CUOTA={A:.38,B:.36,C:.5};
const ritmoOla=()=>Math.max(.28,1.05-C.ola*.13-C.cfg.sector*.08)*.9/(C.ship?DENS_ESPACIO:1)/(C.cfg.mas||1);
const cuotaOla=()=>Math.round(CUOTA[C.cfg.modo]*C.cfg.dur/ritmoOla()*(C.cfg.cuota||1)*dif().cuota);
function empiezaOla(){if(C.cfg.minado)siembraMinas();C.bajasOla=0;C.prorroga=0;C.cuota=conCuota(C.cfg)?cuotaOla():0}
/* premio por cumplir la cuota: botín que vuela hacia ti */
function premioCuota(){const p=C.pl,n=2+C.ola+C.cfg.sector;for(let i=0;i<n;i++){const a=i/n*6.283;C.dr.push({x:Math.max(20,Math.min(CW-20,p.x+Math.cos(a)*54)),y:Math.max(24,Math.min(CH-20,p.y+Math.sin(a)*42)),tipo:C.cfg.botin,v:C.cfg.botin==='cr'?2:1,atr:1})}
 C.cuotas=(C.cuotas||0)+1}
/* los que quedan vivos al cruzar una puerta entran detrás de ti a los pocos segundos */
function guardaVivos(){const v=C.en.filter(e=>e.hp>0&&!e.E.jefe&&!e.E.fija&&!e.E.deObj&&!e.huye&&e.k!=='mina').slice(0,6);C.en=[];C.arrastre=v.length?{t:3.2,en:v}:null}
function actualizaVivos(dt){const A=C.arrastre;if(!A)return;A.t-=dt;if(A.t>0)return;C.arrastre=null;A.en.forEach((e,i)=>{e.x=CW/2+(i%3-1)*20;e.y=CH-6+(i/3|0)*14;C.en.push(e)});sfx('puerta',CW/2);grito('arrastre','¡Los que dejamos vivos vienen detrás! ¡Vigila la puerta de abajo!')}

/* ---------- objetivos ---------- */
/* arte: generador (a pie), repetidor (espacio), jaula, sonda y carguero */
reg('gensab',26,30,f=>[['e',13,26,12,3.4,'#07080a'],['p',[3,26,5,9,21,9,23,26],GM2],['r',5,9,16,2,GM4],['r',7,13,12,9,VID],['r',8,14,10,7,f?'#ff8a3c':'#e0601c',{glow:1}],['r',11,14,1,7,VID],['r',15,14,1,7,VID],['r',8,2,3,7,GM1],['r',15,2,3,7,GM1],['e',9.5,2.4,2,1.4,f?'#ffd08a':'#ff8a3c',{glow:1}],['e',16.5,2.4,2,1.4,f?'#ff8a3c':'#ffd08a',{glow:1}],['r',4,23,18,2,HAZ]]);
reg('repsab',30,30,f=>[['e',15,15,7,7,GM2],['e',15,15,4.6,4.6,VID],['e',15,15,2.6,2.6,f?'#ff8a3c':'#e0601c',{glow:1}],['r',1,13,8,4,GM1],['r',21,13,8,4,GM1],['r',2,14,6,2,'#3a6a9a'],['r',22,14,6,2,'#3a6a9a'],['l',15,8,15,1.4,.8,GM4],['l',15,22,15,28.6,.8,GM4],['e',15,1.6,1.3,1.3,f?'#ffd08a':'#ff5a3c',{glow:1}],['e',15,28.4,1.3,1.3,f?'#ff5a3c':'#ffd08a',{glow:1}]]);
reg1('jaulaobj',28,34,[['e',14,31,13,3,'#07080a'],['r',2,28,24,4,GM2],['r',2,2,24,4,GM2],['r',2,2,24,1,GM4],...[3,8,13.2,18.4,23].map(x=>['r',x,5,1.8,24,GM3]),...[3,8,13.2,18.4,23].map(x=>['r',x,5,.6,24,GM4]),['r',11,15,6,6,LAT],['e',14,18,1.2,1.4,VID]]);
reg('sondaobj',26,32,f=>[['e',13,29,12,3,'#07080a'],['l',5,29,10,16,1.4,GM3],['l',21,29,16,16,1.4,GM3],['l',13,30,13,18,1.4,GM2],['r',7,7,12,11,GM2],['r',7,7,12,1.4,GM4],['r',9,10,8,5,VID],['r',10,11,f?6:4,1,'#5cff9a',{glow:1}],['r',10,13,f?3:5,1,'#5ce1ff',{glow:1}],['l',13,7,13,1.6,.8,GM4],['e',13,1.8,1.4,1.4,f?'#5cff9a':'#2a8a5a',{glow:1}],['r',5,17,16,1.6,HAZ]]);
reg1('cargobj',64,28,[['p',[2,9,10,5,14,5,14,23,10,23,2,19],GM2],['p',[52,6,60,10,63,14,60,18,52,22],GM2],['r',10,11.5,44,5,GM3],...[0,1,2].map(i=>['r',15+i*12.4,4.5,11,9,['#6b5e4b','#4e6163','#6c3b33'][i]]),...[0,1,2].map(i=>['r',15+i*12.4,14.5,11,9,['#4e6163','#6c3b33','#6b5e4b'][i]]),...[0,1,2].flatMap(i=>[['l',18+i*12.4,5,18+i*12.4,13,.5,VID,{o:.5}],['l',22+i*12.4,15,22+i*12.4,23,.5,VID,{o:.5}]]),['r',56,11,3,1.4,'#ffe0a0',{glow:1}],['r',56,15.6,3,1.4,'#ffe0a0',{glow:1}],['r',0,8,3,4,ENG,{glow:1}],['r',0,16,3,4,ENG,{glow:1}],['l',4,9,12,6,.6,GM4]]);
Object.assign(ENEM,{gensab:{k:'gensab',vida:26,vel:0,dano:0,xp:0,ia:'quieto',r:13,fija:1,deObj:1,n:'Generador'},repsab:{k:'repsab',vida:34,vel:0,dano:0,xp:0,ia:'quieto',r:14,fija:1,nave:1,deObj:1,n:'Repetidor'}});
IA_NUEVAS.quieto=()=>[0,0];

const OBJETIVOS={
 sabotear:{n:'Sabotaje',modos:'ABC',txt:()=>C.ship?'¡Tres repetidores piden refuerzos! ¡Destrúyelos antes de que acabe el combate!':'¡Tres generadores alimentan este sitio! ¡Destrúyelos antes de irte!'},
 rescatar:{n:'Rescate',modos:'AC',txt:()=>'¡Hay alguien en una jaula! ¡Quédate a su lado y ábrela!'},
 cazar:{n:'Caza',modos:'ABC',txt:()=>'¡Ese lleva la paga y se escapa! ¡Que no salga vivo de aquí!'},
 proteger:{n:'Escolta',modos:'BC',txt:()=>C.ship?'¡Un carguero pide paso! ¡Que llegue entero al otro lado!':'¡La sonda está sacando datos! ¡Que no la rompan!'},
 bodega:{n:'Bodega llena',modos:'ABC',txt:()=>'¡Hay más botín ahí! ¡Quédate en el círculo dorado para cargarlo o sal por el verde!'}};
/* window.__objetivo: para las pruebas ('no' = ninguno) */
function eligeObjetivo(cfg){C.mis=null;const F=window.__objetivo;if(!conCuota(cfg)||F==='no'||cfg.sinObj||cfg.blanco)return;
 const L=Object.keys(OBJETIVOS).filter(k=>OBJETIVOS[k].modos.includes(cfg.modo));let k=F||cfg.objetivo;if(!k){if(Math.random()>=.5)return;k=pick(L)}if(!L.includes(k))return;
 cfg.obj=0;C.obj=null;const n=cfg.salas?cfg.salas.length:0;C.mis={k,est:'espera',sala:n?(k==='bodega'?n-1:k==='cazar'?Math.random()*n|0:1+(Math.random()*(n-1)|0)):0,ola:k==='cazar'&&!n?1+(Math.random()*Math.min(2,cfg.oleadas)|0):1}}
/* un sitio libre, lejos de las puertas y de ti */
function sitioMision(r=20,sep=70){for(let g=0;g<200;g++){const x=60+Math.random()*(CW-120),y=64+Math.random()*(CH-130);if(Math.hypot(x-C.pl.x,y-C.pl.y)<110||Math.hypot(x-CW/2,y-CH/2)<60||Math.abs(x-CW/2)<50&&(y<90||y>CH-90))continue;
  if(C.sol.some(s=>Math.abs(s.x-x)<s.w/2+r+8&&Math.abs(s.y-y)<s.h/2+r+8)||(C.mis.sit||[]).some(q=>Math.hypot(q[0]-x,q[1]-y)<sep))continue;if(C.cfg.modo==='C'&&CRACKS.some(([a,b])=>Math.hypot(a-x,b-y)<40))continue;(C.mis.sit=C.mis.sit||[]).push([x,y]);return[x,y]}return[CW/2+140,CH/2]}
function montaMision(){const M=C.mis;if(!M||M.est!=='espera')return;if(C.salas?C.sala!==M.sala:C.ola<M.ola)return;const O=OBJETIVOS[M.k];
 if(M.k==='bodega')return;/* esta empieza al ganar la última oleada */
 M.est='activa';M.t=0;
 if(M.k==='sabotear'){M.n=3;M.h=0;for(let i=0;i<3;i++){const[x,y]=sitioMision(16,120),e=spawnEn(C.ship?'repsab':'gensab',x,y);e.face=1}}
 else if(M.k==='rescatar'){[M.x,M.y]=sitioMision(20);M.p=0}
 else if(M.k==='cazar'){M.t=3.5;M.est='aviso'}
 else if(M.k==='proteger'){const s=escala();if(C.ship){const d=Math.random()<.5?1:-1;C.prot={x:d>0?-30:CW+30,y:CH*(Math.random()<.5?.28:.72),vx:d*(CW+60)/30,face:d,r:24,k:'cargobj',max:Math.round(70*s.d)}}else{const[x,y]=sitioMision(18);C.prot={x,y,vx:0,face:1,r:13,k:'sondaobj',max:Math.round(46*s.d)};M.dur=26}C.prot.hp=C.prot.max;C.prot.inv=0}
 if(M.k!=='cazar'){banner('OBJETIVO · '+O.n.toUpperCase(),2.4);grito('obj_'+M.k,O.txt())}}
/* ¿retiene este objetivo el final de la oleada? (la cuota ya está, pero queda algo por hacer aquí) */
const misionPendiente=()=>!!(C.mis&&C.mis.est==='activa'&&(C.mis.k==='sabotear'||C.mis.k==='rescatar'||C.mis.k==='proteger'));
function ganaMision(){const M=C.mis,s=C.cfg.sector,b=C.botin,da=o=>Object.entries(o).map(([k,v])=>{v=Math.round(v*C.mult);b[k]+=v;return'+'+v+' '+RNOM[k]});let t=[];M.est='hecha';
 if(M.k==='sabotear'){t=da({piezas:4+2*s});P.amenaza=Math.max(0,P.amenaza-6);t.push('−6% PERSECUCIÓN')}
 else if(M.k==='rescatar'){t=da({cr:18+8*s});for(const c of P.trip)c.moral=Math.min(100,c.moral+4);if(!C.cfg.prisioneros)C.cfg.prisioneros=1}
 else if(M.k==='cazar')t=da({cr:22+10*s,...(Math.random()<.35?{artefactos:1}:{piezas:3})});
 else if(M.k==='proteger')t=da({cr:16+8*s,piezas:2+s});
 else t=da({[C.cfg.botin]:C.cfg.botin==='cr'?18+8*s:7+3*s,piezas:2+s});
 M.premio=t.join(' · ');banner('OBJETIVO CUMPLIDO · '+M.premio,3);sfx('victoria')}
/* al acabar la última oleada (o al dejar una sala), lo que esté a medias se pierde; el carguero que siga entero cuenta como salvado */
function cierraMision(ult){const M=C.mis;if(!M||M.k==='bodega'||M.est!=='activa'||!(ult||(C.salas&&M.k!=='cazar')))return;if(M.k==='proteger'&&C.prot&&(M.p||0)>.35)ganaMision();else M.est='perdida';C.prot=null}
function pierdeMision(txt){C.mis.est='perdida';C.prot=null;banner(txt,2);sfx('dolor')}
/* el oficial que huye: se aparta de ti pegado a los bordes, y al final busca una salida */
function huida(e,dt){const M=C.mis,p=C.pl;if(M.t<=0){const S=C.cfg.modo==='A'?LOCKS:[[0,e.y],[CW,e.y],[e.x,0],[e.x,CH]],q=S.reduce((a,b)=>Math.hypot(a[0]-e.x,a[1]-e.y)<Math.hypot(b[0]-e.x,b[1]-e.y)?a:b);
  if(Math.hypot(q[0]-e.x,q[1]-e.y)<20||M.t<-7){e.sucked=1;e.hp=0;pierdeMision('SE ESCAPA CON LA PAGA');return[0,0]}return[Math.atan2(q[1]-e.y,q[0]-e.x),e.sp*1.3]}
 const d=Math.hypot(e.x-p.x,e.y-p.y)||1;let ax=(e.x-p.x)/d*Math.max(.15,1-d/230),ay=(e.y-p.y)/d*Math.max(.15,1-d/230);const m=60;ax+=Math.max(0,1-e.x/m)*1.5-Math.max(0,1-(CW-e.x)/m)*1.5;ay+=Math.max(0,1-(e.y-20)/m)*1.5-Math.max(0,1-(CH-20-e.y)/m)*1.5;
 const g=C.t*.7+e.wob;ax+=Math.cos(g)*.35;ay+=Math.sin(g)*.35;return[Math.atan2(ay,ax),e.sp*(d<170?1.18:.7)]}
function actualizaMision(dt){actualizaVivos(dt);const M=C.mis,p=C.pl;
 /* quien empieza por un duelo de naves aún no ha visto el consejo de los combates a pie, que es el que cuenta lo de las bajas */
 if(C.cuota>0&&C.t>2&&C.inter<=0&&!(LEG.consejos||[]).includes('combate'))grito('cuota','¡Arriba pone las bajas que nos piden! Si llegamos, la oleada acaba antes y hay premio. ¡La última solo se gana así!');
 if(!M)return;
 if(M.est==='espera'){if(C.inter<=0&&!C.puerta&&C.trans<=0&&C.t>1.2)montaMision();return}
 if(M.k==='sabotear'&&M.est==='activa'){const v=C.en.filter(e=>e.E.deObj&&e.hp>0).length;M.h=M.n-v;if(!v)ganaMision()}
 else if(M.k==='rescatar'&&M.est==='activa'){const d=Math.hypot(M.x-p.x,M.y-p.y);if(d<38)M.p+=dt/3;else M.p=Math.max(0,M.p-dt*.1);if(M.p>=1){ganaMision();boom(M.x,M.y,14);
   const usados=P.trip.map(c=>c.id),id=pick(Object.keys(TRIPS).filter(k=>!TRIPS[k].leg&&!usados.includes(k)))||'zek',T=TRIPS[id],c={uid:-1,invitado:1,id,n:T.n,rol:T.rol==='piloto'?'tirador':T.rol,nv:Math.min(3,C.cfg.sector),xp:0,moral:60,herida:0,rama:null};registrarTrip(c);C.al.push({c,k:'c_'+id,rol:c.rol,x:M.x,y:M.y,cd:0,ang:Math.random()*6,face:1,hp:tripHpMax(c),max:tripHpMax(c),ko:0,inv:1})}}
 else if(M.k==='cazar'){if(M.est==='aviso'){M.t-=dt;if(M.t<=0&&C.inter<=0){const L=Object.keys(C.cfg.en).filter(k=>C.cfg.en[k]>0&&ENEM[k]&&['melee','tirador'].includes(ENEM[k].ia)),k=L.length?L.reduce((a,b)=>C.cfg.en[a]>=C.cfg.en[b]?a:b):{A:'pir',B:'caza',C:'bug'}[C.cfg.modo],[x,y]=puntoSpawn();
    const e=spawnEn(k,Math.max(30,Math.min(CW-30,x)),Math.max(40,Math.min(CH-40,y)),true);e.huye=1;e.hp*=1.15;e.max=e.hp;e.dano*=.6;e.sp=Math.max(46,Math.min(74,e.sp));M.e=e;M.est='activa';M.t=20;banner('OBJETIVO · CAZA',2.2);grito('obj_cazar',OBJETIVOS.cazar.txt())}}
  else if(M.est==='activa'){M.t-=dt;if(M.e.hp<=0&&!M.e.sucked)ganaMision();else if(!C.en.includes(M.e))pierdeMision('SE ESCAPA CON LA PAGA')}}
 else if(M.k==='proteger'&&M.est==='activa'){const q=C.prot;if(!q)return;q.inv-=dt;q.x+=q.vx*dt;M.t+=dt;M.p=C.ship?Math.min(1,M.t/30):Math.min(1,M.t/M.dur);
  for(const b of C.eb)if(b.life>0&&Math.hypot(b.x-q.x,(b.y-q.y)*1.2)<q.r){b.life=0;hiereProt(b.dmg)}
  if(!C.prot)return;if(M.p>=1){ganaMision();if(!C.ship)boom(q.x,q.y,10);C.prot=null}}
 else if(M.k==='bodega'&&C.extra)pasoBodega(dt)}
function hiereProt(d){const q=C.prot;if(!q||q.inv>0)return;q.hp-=d;q.inv=.35;C.nums.push({x:q.x,y:q.y-22,v:Math.round(d),life:.6,col:'#ff4d6d'});if(q.hp<=0){boom(q.x,q.y,40);sfx('explosion',q.x);pierdeMision(C.ship?'EL CARGUERO HA CAÍDO':'LA SONDA HA CAÍDO')}}
/* la bodega: tras la última oleada, quedarse a cargar o marcharse */
function empiezaBodega(){const M=C.mis;M.est='activa';C.inter=0;const d=C.pl.x<CW/2?1:-1;let q=[CW/2+d*150,CH/2+(Math.random()-.5)*60];if(C.terreno){M.sit=[];q=sitioMision(26)}
 C.extra={x:q[0],y:q[1],p:0,sx:CW/2,sy:C.salas?50:CH/2,ts:0};if(Math.hypot(C.extra.x-C.extra.sx,C.extra.y-C.extra.sy)<110)C.extra.x=C.extra.sx+d*150;C.eb=[];C.prorroga=0;C.cuota=0;banner('BODEGA ABIERTA: QUÉDATE A CARGAR O SAL',2.8);grito('obj_bodega',OBJETIVOS.bodega.txt())}
function pasoBodega(dt){const X=C.extra,p=C.pl,M=C.mis;X.ts+=dt;if(Math.hypot(p.x-X.x,(p.y-X.y)*1.2)<(C.ship?52:40)){X.p+=dt/11;M.p=X.p;if(Math.random()<.4)C.fx.push({x:X.x+(Math.random()-.5)*50,y:X.y+(Math.random()-.5)*30,vx:0,vy:-30,life:.4,col:'#f2c14e'})}
 if(X.p>=1){ganaMision();C.extra=null;cierraCombate();return}
 if(X.ts>2&&Math.hypot(p.x-X.sx,(p.y-X.sy)*1.2)<(C.ship?44:30)){X.sal=(X.sal||0)+dt;if(X.sal>.7){M.est='perdida';C.extra=null;cierraCombate()}}else X.sal=0}
/* hacia dónde va el piloto automático (simulador y pruebas) */
function metaMision(){const M=C.mis;if(!M||M.est!=='activa')return null;if(M.k==='rescatar')return[M.x,M.y+18];if(C.extra)return C.pl.hp<C.pl.max*.3?[C.extra.sx,C.extra.sy]:[C.extra.x,C.extra.y];if(M.k==='cazar'&&M.e&&M.e.hp>0)return[M.e.x,M.e.y];
 if(M.k==='sabotear'){const e=near(C.pl.x,C.pl.y,C.en,1e9,q=>q.E.deObj);return e?[e.x,e.y]:null}if(C.prot)return[C.prot.x,C.prot.y+34];return null}

/* ---------- lo que se lee en el contador ---------- */
function textoMision(){const M=C.mis;if(!M||M.est==='espera'||M.est==='aviso')return'';if(M.est==='hecha')return'OBJETIVO CUMPLIDO';if(M.est==='perdida')return'';const pc=v=>Math.round(Math.max(0,Math.min(1,v||0))*100)+'%';
 return M.k==='sabotear'?(C.ship?'REPETIDORES ':'GENERADORES ')+M.h+'/'+M.n:M.k==='rescatar'?'JAULA '+pc(M.p):M.k==='cazar'?(M.t>0?'SE ESCAPA EN '+Math.ceil(M.t)+' S':'¡VA HACIA LA SALIDA!'):M.k==='proteger'?(C.ship?'CARGUERO ':'SONDA ')+(C.prot?Math.ceil(C.prot.hp)+'/'+C.prot.max:'')+' · '+pc(M.p):'CARGA '+pc(M.p)}
/* ---------- dibujo ---------- */
const aroM=(g,x,y,rx,ry,col,p=1,an=1.6)=>{g.strokeStyle=col;g.lineWidth=an;g.beginPath();g.ellipse(x,y,rx,ry,0,-1.571,-1.571+6.283*p);g.stroke()};
function dibujaMisionSuelo(g){const M=C.mis,T=C.t;if(!M)return;
 if(M.k==='rescatar'&&M.est==='activa'){g.globalAlpha=.35;aroM(g,M.x,M.y+14,34,18,'#5cff9a',1,1);g.globalAlpha=1;if(M.p>0)aroM(g,M.x,M.y+14,34,18,'#5cff9a',M.p,2.4);const s=spr.jaulaobj[0];g.drawImage(s,Math.round(M.x-s.width/2),Math.round(M.y-s.height/2))}
 if(C.extra){const X=C.extra,R=C.ship?52:40,b=.5+.5*Math.sin(T*4);g.globalAlpha=.1+.06*b;g.fillStyle='#f2c14e';g.beginPath();g.ellipse(X.x,X.y,R,R/1.2,0,0,6.283);g.fill();g.globalAlpha=.5;aroM(g,X.x,X.y,R,R/1.2,'#f2c14e',1,1);g.globalAlpha=1;aroM(g,X.x,X.y,R,R/1.2,'#ffe08a',X.p,3);
  for(const[a,c]of[[-9,'#6b5e4b'],[3,'#4e6163']]){g.fillStyle=OUT;g.fillRect(X.x+a-1,X.y-7,12,13);g.fillStyle=c;g.fillRect(X.x+a,X.y-6,10,11);g.fillStyle='#f2c14e';g.fillRect(X.x+a+3,X.y-2,4,2)}
  const S=C.ship?44:30;g.globalAlpha=.1+.06*b;g.fillStyle='#5cff9a';g.beginPath();g.ellipse(X.sx,X.sy,S,S/1.2,0,0,6.283);g.fill();g.globalAlpha=1;aroM(g,X.sx,X.sy,S,S/1.2,'#5cff9a',1,1);if(X.sal>0)aroM(g,X.sx,X.sy,S,S/1.2,'#c8ffd8',X.sal/.7,3);g.fillStyle='#5cff9a';g.font='7px Silkscreen';g.textAlign='center';g.fillText('SALIR',X.sx,X.sy+3)}
 if(C.prot){const q=C.prot,s=spr[q.k][(T*4|0)&1]||spr[q.k][0];if(!C.ship){g.globalAlpha=.35;aroM(g,q.x,q.y+12,24,12,'#5ce1ff',1,1);g.globalAlpha=1;aroM(g,q.x,q.y+12,24,12,'#5ce1ff',M.p||0,2.2)}
  g.save();g.translate(Math.round(q.x),Math.round(q.y));if(q.face<0)g.scale(-1,1);if(C.ship){g.fillStyle='#ffb35a';g.globalAlpha=.7+.3*Math.sin(T*30);g.fillRect(-42,-7,10,3);g.fillRect(-42,3,10,3);g.globalAlpha=1}g.drawImage(s,-s.width/2,-s.height/2);if(q.inv>0&&(T*20|0)%2){g.globalAlpha=.35;g.drawImage(flash[q.k][0],-s.width/2,-s.height/2)}g.restore();
  const w=C.ship?44:26,Y=q.y-s.height/2-6;g.fillStyle=OUT;g.fillRect(q.x-w/2-1,Y-1,w+2,4);g.fillStyle='#5cff9a';g.fillRect(q.x-w/2,Y,w*Math.max(0,q.hp/q.max),2)}}
/* flecha dorada sobre lo que hay que destruir o cazar; si queda lejos, otra al lado del capitán que apunta hacia allí */
function dibujaMisionAire(g){const M=C.mis;if(!M||M.est!=='activa')return;const L=M.k==='sabotear'?C.en.filter(e=>e.E.deObj&&e.hp>0):M.k==='cazar'&&M.e&&M.e.hp>0?[M.e]:[],b=Math.sin(C.t*6)*2,p=C.pl;
 for(const e of L){const Y=e.y-(C.ship?26:28)+b;g.fillStyle=OUT;for(let i=0;i<6;i++)g.fillRect(e.x-6+i-1,Y+i-1,12-2*i+2,3);g.fillStyle='#ffd34d';for(let i=0;i<6;i++)g.fillRect(e.x-6+i,Y+i,12-2*i,1)}
 const q=M.k==='rescatar'?[M.x,M.y]:L.length?(e=>[e.x,e.y])(L.reduce((a,c)=>Math.hypot(a.x-p.x,a.y-p.y)<Math.hypot(c.x-p.x,c.y-p.y)?a:c)):null;if(!q)return;const d=Math.hypot(q[0]-p.x,q[1]-p.y);if(d<120)return;
 const a=Math.atan2(q[1]-p.y,q[0]-p.x),r=C.ship?58:30;g.save();g.translate(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r);g.rotate(a);g.globalAlpha=.85;g.fillStyle=OUT;g.beginPath();g.moveTo(8,0);g.lineTo(-4,-6);g.lineTo(-1,0);g.lineTo(-4,6);g.fill();g.fillStyle=M.k==='rescatar'?'#5cff9a':'#ffd34d';g.beginPath();g.moveTo(6,0);g.lineTo(-3,-4.4);g.lineTo(-.6,0);g.lineTo(-3,4.4);g.fill();g.restore()}
