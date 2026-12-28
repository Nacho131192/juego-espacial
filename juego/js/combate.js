/* La Sombra del Leviatán: combate por oleadas (A abordaje a pie, B duelo de naves, C desembarco) */
let C=null;
/* tamaño del campo de combate: en el espacio es más amplio que la pantalla y se dibuja con zum (ZM) para que quepa */
let CW=W,CH=H,ZM=1;const ZM_ESPACIO=.8,DENS_ESPACIO=1.5;
const near=(x,y,arr,max=1e9,f)=>{let b=null,bd=max;for(const e of arr){if(f&&!f(e))continue;if(e.bajo)continue;const d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;b=e}}return b};
/* rampa de las explosiones: humo, brasa, fuego y destello (sin rosas) */
const FXR=['#2a2422','#5a2614','#a03e18','#e06a22','#ffa848','#ffe0a0'];
/* núcleo de un disparo: su propio color aclarado, en lugar de blanco puro */
const NB={};const nucB=c=>NB[c]||(NB[c]='#'+hex(c.length===4?'#'+[...c.slice(1)].map(x=>x+x).join(''):c).map(v=>Math.round(v+(255-v)*.4).toString(16).padStart(2,'0')).join(''));
const xpCap=n=>n*6+4;

function iniciarCombate(cfg,fin){
 const s=cfg.sector,ship=cfg.modo==='B',cs=statsCap(P);
 const d={...SHIPS.find(q=>q.id===P.nave.id),st:stNave(P)};
 ZM=ship?ZM_ESPACIO:1;CW=Math.round(W/ZM);CH=Math.round(H/ZM);
 C={cfg,fin,ship,t:0,ola:1,timer:cfg.dur,estado:'jugando',pausa:0,inter:0,en:[],bl:[],eb:[],dr:[],fx:[],nums:[],rocks:[],al:[],ft:[],marcas:[],sol:[],memb:[],
  botin:{cr:0,repuestos:0,artefactos:0},kills:0,spawn:1,shake:0,ban:0,banTxt:'',haz:0,brecha:null,gey:null,jefe:null,nivPend:0,
  mult:(cfg.mult||1)*[1,1,1.2,1.4][P.nave.salas.bodega]*(1+(d.st.Bodega-3)*.06)*(1+cs.suerte),cs,d,
  obj:cfg.obj?{x:CW/2+170,y:CH/2-92,p:0,done:0}:null,
  pl:{x:CW/2,y:CH/2+20,inv:1,cd:0,tc:0,face:1,mv:0,vx:0,vy:-1}};
 const p=C.pl;
 if(ship){p.max=cascoMax(P);p.hp=P.nave.casco;p.shield=0;
  /* Sombra: empieza fuera del radar (intocable 3 s), pero en las emboscadas no carga el escudo */
  if(d.id==='sombra'){p.inv=3;C.oculta=3;C.sinEscudo=cfg.tipo==='emboscada'}if(cfg.sinEscudo)C.sinEscudo=1}
 else{p.max=cs.vidaMax;p.hp=Math.min(P.cap.vida,p.max);p.armas=P.cap.armas.slice(0,capArmas(P)).map(a=>({a,cd:Math.random()*.5}))}
 if(ship){C.ft=(cfg.sinCazas?[]:P.flota.slice(0,capHangar(P)).filter(f=>f.hp>0)).map((f,i)=>({f,k:spCaza(f.t,f.nv),x:CW/2+(i-1)*30,y:CH/2+50,cd:Math.random(),ang:i*2.1,inv:0,vx:0,vy:-1}));
  for(let i=0;i<(cfg.rocas||0);i++)C.rocks.push({x:Math.random()*CW,y:Math.random()*CH,vx:(Math.random()-.5)*10,vy:(Math.random()-.5)*10,r:ROCKS[i%4],hp:14})}
 else{const grupo=P.trip.filter(c=>!c.ko).slice(0,capGrupo(P));
  C.al=grupo.map((c,i)=>({c,k:'c_'+c.id,rol:c.rol,x:CW/2+(i-1)*24,y:CH/2+40,cd:Math.random(),ang:i*Math.PI*2/Math.max(1,grupo.length),face:1,hp:tripHpMax(c),max:tripHpMax(c),ko:0,inv:0}))}
 /* habilidad, sinergias, objetos especiales y salas */
 p.habK=ship?(cfg.guion?'andanada':habNave()):(P.hab&&HAB[P.hab]?P.hab:(CAPITANES[P.cap.id].hab||'embestida'));p.habMax=recargaHab(p.habK,ship);p.hab=1;p.lento=0;p.rapido=0;p.dash=null;
 C.sin=ship?[]:sinergiasDe(p.armas.map(w=>w.a));C.esp={};for(const k of['estalla','vamp','espejo','loro'])C.esp[k]=ship?0:tieneEsp(P,k);
 C.engs=ship?motoresNave(d,P.nave.up):[];C.burbuja=0;C.minas=[];C.rayos=[];C.arcos=[];C.charcos=[];C.caida=null;C.muerte=null;C.pulsos=[];C.humo=null;C.vapor=null;C.puerta=null;C.trans=0;C.semilla=Math.random()*3|0;limpiarEscenarios();C.fondoK=claveEscenario(cfg,null);if(!(cfg.salas&&!cfg.jefe))montaTerreno();
 C.habUsada=0;IMPACTO.limpia();
 C.loro=C.esp.loro?{x:p.x,y:p.y-20,cd:0,ang:0,face:1}:null;
 eligeObjetivo(cfg);empiezaOla();
 if(cfg.salas&&!cfg.jefe){C.sala=0;entraSala(true)}
 C.combos=COMBOS.filter(k=>{const roles=ship?P.trip.map(c=>c.rol):C.al.map(a=>a.rol);return roles.includes(k.a)&&roles.includes(k.b)});
 if(cfg.jefe){const J=ENEM[cfg.jefe];const e=spawnEn(cfg.jefe,CW/2,-30);C.jefe=e;e.y=J.nave&&!J.lug?-40:-30;e.entra=1;banner(J.n,3);sfx('jefe');JEFE_NUEVO=e}
 else if(!C.salas&&!cfg.guion)banner(cfg.titulo.toUpperCase()+(cfg.cond?' · '+CONDICIONES[cfg.cond].n.toUpperCase():''),2);
 if(cfg.blanco){const[x,y]=puntoSpawn(),e=spawnEn({A:'bruto',B:'fragata',C:'nodriza'}[cfg.modo],x,y,true);e.hp*=1.3;e.max*=1.3;e.blanco=1;banner('OBJETIVO: '+cfg.blanco.toUpperCase(),2.6)}
 precargaT();hudCombate(true);if(cfg.guion)ganchosCombate('inicio');if(JEFE_NUEVO){const e=JEFE_NUEVO;JEFE_NUEVO=null;presentaJefe(e)}}
let JEFE_NUEVO=null;

function banner(t,d=1.8){C.ban=d;C.banTxt=t}
const S=id=>C.sin.some(q=>q.id===id);
const areaMul=()=>S('ex2')?1.3:1;
/* salas del abordaje: cada oleada en una sala distinta del carguero */
function entraSala(prim){const k=C.cfg.salas[C.sala],p=C.pl;C.salas=1;C.fondoK=claveEscenario(C.cfg,k);
 if(!prim)guardaVivos();p.x=CW/2;p.y=CH-60;C.al.forEach((a,i)=>{a.x=CW/2+(i-1)*24;a.y=CH-40});for(const d of C.dr)recoger(d);C.dr=[];C.minas=[];C.vapor=null;C.humo=null;
 C.obj=C.cfg.obj&&k==='puente'?{x:CW/2+170,y:CH/2-92,p:0,done:0}:null;montaTerreno();
 /* tramos con guion (el prólogo jugable): la sala la monta su director */
 if(C.cfg.guion){ganchosCombate('sala',k);return}
 banner(SALAN[k]+(prim?(C.cfg.cond?' · '+CONDICIONES[C.cfg.cond].n.toUpperCase():''):' · OLEADA '+(C.ola+1)),2);
 if(k==='puente')for(const X of[CW/2-130,CW/2+130]){const t=spawnEn('torreta',X,92);t.fija=1}}
/* ajuste de cada campaña por sector, para que ninguna sea un muro ni un paseo: escEsp en el espacio (se mide con «node pruebas/equilibrio.js --presion»)
   y escPie a pie (también mueve un poco el daño). No toca los combates de jefe */
const ajusteCamp=()=>C.cfg.jefe?1:((C.cfg.modo==='B'?campActual().escEsp:campActual().escPie)||[])[C.cfg.sector-1]||1;
/* cuánta vida de más llevan todos los enemigos (0.77.0, a petición de Nacho: Madre Brasa caía demasiado pronto). Un 10 % en todas las campañas, menos los
   combates de jefe y lugarteniente de las que no son la de Ojo Rojo: esos ya eran mucho más duros y llevan la mitad. El tutorial se queda como estaba */
const vidaDeMas=()=>C.cfg.guion?1:C.cfg.jefe&&P&&P.campana&&P.campana!==CAMPANA?1.05:1.1;
function escala(){const s=C.cfg.sector,aj=ajusteCamp();return{v:vidaDeMas()*campActual().escala[s-1]*aj*(P&&P.campana&&P.campana!==CAMPANA&&!campActual().sinFrag?1+.15*(P.fragIni||0):1)*(1+.1*(C.ola-1))*marcaVida(),d:(campActual().danoBase||1)*(C.cfg.modo==='B'?1:Math.sqrt(aj))*(1+.3*(s-1))*marcaDano()}}
/* qué enemigo sale ahora. En el reto del día, los mismos y en el mismo orden para todos (js/reto-dia.js) */
let tocaEnemigo=en=>pesoAl(en);
function spawnEn(k,x,y,elite){const E=ENEM[k],sc=escala(),m=(elite?3:1)*(E.jefe?marcaJefe()*(C.cfg.vidaJefe||1):1);
 const e={k,E,x,y,hp:E.vida*sc.v*m,max:E.vida*sc.v*m,dano:E.dano*sc.d*(elite?1.3:1),sp:E.vel*(E.jefe?1:1+.03*C.ola)*(C.cfg.modo==='C'&&['bug','larva','nodriza'].includes(k)?1+.15*(C.cfg.sector-1):1),fl:0,wob:Math.random()*6,face:1,cd:E.cd?Math.random()*E.cd:0,hitcd:0,t:0,vx:0,vy:0,elite:!!elite,st:0,qt:0,quema:0};
 if(C.cfg.prisa){e.sp*=C.cfg.prisa;e.dano*=C.cfg.prisa}
 /* mulDano0: el daño que recibe desde que aparece, antes de que su IA lo ajuste (p. ej. un jefe que solo se hiere en un momento, mientras entra en escena) */
 if(E.mulDano0!==undefined)e.mulDano=E.mulDano0;
 const cc=cazaCamp(k,C.cfg);if(cc&&spr[cc])e.sk=cc;else if(spr[k+'A']&&esArmada(C.cfg))e.sk=k+'A';C.en.push(e);return e}
const esArmada=c=>c.tipo==='patrulla'||!!c.armada||c.jefe==='acorazado'||c.jefe==='centinela';
function puntoSpawn(){const m=C.cfg.modo;
 if(m==='A'){const[x,y]=pick(LOCKS);return[x+(Math.random()-.5)*16,y+(Math.random()-.5)*16]}
 if(m==='C'){const[x,y]=pick(CRACKS);return[x+(Math.random()-.5)*20,y+(Math.random()-.5)*14]}
 const s=Math.random()*4|0,t=Math.random();return[[t*CW,-24],[t*CW,CH+24],[-24,t*CH],[CW+24,t*CH]][s]}

function disparo(x,y,tx,ty,o){const a=Math.atan2(ty-y,tx-x)+(o.sp||0);C.bl.push({x,y,vx:Math.cos(a)*o.vel,vy:Math.sin(a)*o.vel,col:o.col,life:o.life||1.4,dmg:o.dmg,area:o.area||0,perf:o.perf||1,hit:[],gr:o.gr,tx,ty,llama:o.llama,cura:o.cura});tiroT(x,y,tx,ty,o);
 if(!o.llama)C.fx.push({x:x+Math.cos(a)*5,y:y+Math.sin(a)*5,vx:0,vy:0,life:.06,col:'#fff',big:1})}
/* bocas de fuego de cada nave enemiga, en píxeles del dibujo (proa hacia abajo, origen en el centro) */
const BOCAS={fragata:[[0,29],[-26,17],[26,17]],caza2:[[0,21],[-24,-2],[24,-2]]};
function bocaFuego(e,i){const B=BOCAS[e.sk||e.k]||BOCAS[e.k];if(!B||e.mira===undefined)return[e.x,e.y];const[lx,ly]=B[i%B.length],a=e.mira-Math.PI/2,c=Math.cos(a),s=Math.sin(a);return[e.x+lx*c-ly*s,e.y+lx*s+ly*c]}
function disparoEn(x,y,tx,ty,dmg,col='#ff4d6d',sp=150,off=0,o={}){sfxDisparoEn(x,col,o);tiroEnT(x,y);const a=Math.atan2(ty-y,tx-x)+off;C.eb.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,dmg,col,life:o.life||4,frio:o.frio,sz:o.sz})}
/* n: tamaño del estallido; sin: quien llama ya ha dado su propio aviso de dibujo */
function boom(x,y,n=18,sin){if(!sin)evT(n>=10?'expl':'chispa',{x,y,r:n>=40?60:14,v:(x+y|0)&7,rot:n>=40?'¡BUM!':0});for(let i=0;i<n;i++){const a=Math.random()*6.28,s=20+Math.random()*90;C.fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.3+Math.random()*.5,ramp:1})}C.fx.push({x,y,vx:0,vy:0,life:.14,col:'#fff',ring:1})}
function golpe(e,d,col='#fff',crit,fuego){if(e.hp<=0||e.bajo)return;if(e.mulDano!==undefined&&e.mulDano!==null)d*=e.mulDano;if(C.ship){if(e.elite||e.E.jefe)d*=1+nst('elite')}else{if(C.cs.elite&&(e.elite||e.E.jefe))d*=1+C.cs.elite;if(crit&&C.cs.critD)d*=1+.5*C.cs.critD}if(fuego&&S('fu2'))e.quema=3;e.hp-=d;e.fl=.08;golpeT(e,col,crit);if(crit)IMPACTO.da('critico');if(OPC.numeros)C.nums.push({x:e.x,y:e.y-18,v:Math.round(d),life:.55,col:crit?'#ffd34d':col});if(col!=='#ff9a3c'||crit)sfx(e.tapa||(d<=0||e.mulDano!=null&&e.mulDano<=.1?'inmune':crit?'critico':'golpe'+familiaEn(e)),e.x);e.tapa=0}
function anch(ax,ay){const s=spr.ship[0],p=C.pl,dx=(ax+1)*ESC_NAVE-s.width/2,dy=(ay+9)*ESC_NAVE-s.height/2,r=(p.ang??-Math.PI/2)+Math.PI/2,c=Math.cos(r),sn=Math.sin(r);return[p.x+dx*c-dy*sn,p.y+dx*sn+dy*c]}
/* la nave gira poco a poco hacia donde se mueve */
function girarNave(p,vx,vy,dt){if(!vx&&!vy)return;if(p.ang==null)p.ang=-Math.PI/2;const obj=Math.atan2(vy,vx);let d=((obj-p.ang+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;const m=7*dt;p.ang+=Math.abs(d)<=m?d:Math.sign(d)*m}

/* daño al jugador */
function herirJugador(d,x,y){const p=C.pl;if(p.inv>0)return;
 if(C.ship&&p.shield>=1){if(nhm('n_burbuja')&&!p.burb2){p.burb2=1;sfx('escudo')}/* doble burbuja: el primer golpe no la rompe */else{p.shield=0;p.burb2=0;sfx('escudoRoto')}p.inv=.5;C.burbuja=.45;boom(x,y,8);IMPACTO.da('escudo',Math.atan2(p.y-y,p.x-x));return}
 if(p.sobre>0&&!C.ship)d*=.5;if(C.ship)d*=postura().dan*(nhm('n_reactivo')?.88:1);if(C.humo&&C.humo.refugio&&Math.hypot(p.x-C.humo.x,p.y-C.humo.y)<C.humo.r)d*=.5;d=Math.max(1,Math.round(d-(C.ship?0:C.cs.armadura)));p.hp-=d;p._gp=C.t;IMPACTO.da('herido',Math.atan2(p.y-y,p.x-x),Math.max(.7,Math.min(1.5,.6+d/p.max*4)));if(C.cfg.seguro)p.hp=Math.max(1,p.hp);p.inv=.6+(!C.ship&&C.cs.reflejos||0);if(OPC.sacudida)C.shake=.2;C.nums.push({x:p.x,y:p.y-24,v:d,life:.6,col:'#ff4d6d'});sfx(C.ship?'dolorNave':'dolor');
 /* en Grumete, una vez por sector, no caes (tampoco la nave) */
 if(p.hp<=0&&!C.cfg.guion&&dif().levanta&&P.levantaSec!==P.sector){P.levantaSec=P.sector;ultimaVoluntad('¡TODAVÍA NO!',.5);return}
 if(p.hp<=0&&!C.ship&&!C.cfg.guion&&ventaja('voluntad')&&!P.voluntadUsada){P.voluntadUsada=1;ultimaVoluntad();return}
 if(p.hp<=0){p.hp=0;empezarMuerte()}}
/* Última voluntad: una vez por partida, el capitán se levanta con el 40% de la vida */
function ultimaVoluntad(txt='¡ÚLTIMA VOLUNTAD!',k=.4){const p=C.pl;p.hp=Math.max(1,Math.round(p.max*k));p.inv=2.5;C.eb=[];banner(txt,1.8);sfx('ultima');if(OPC.sacudida)C.shake=.4;
 for(let i=0;i<36;i++){const a=Math.random()*Math.PI*2,s=50+Math.random()*120;C.fx.push({x:p.x,y:p.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.5+Math.random()*.4,col:Math.random()<.5?'#ffd34d':'#ffffff'})}}

/* un arma que dispara vuelve al capitán hacia su blanco: se queda mirándolo un momento, aunque ande de espaldas, en vez de girarse y volver en cada disparo */
function encara(p,x){p.face=x>p.x?1:-1;p._tm=C.t}
function pasoCombate(dt){if(!C||C.estado!=='jugando')return;dt=tiempoCaida(dt);dt=tiempoMuerte(dt);dt=tiempoGrito(dt);fichaAviso();if(C.estado!=='jugando')return;
 const p=C.pl,cfg=C.cfg,ship=C.ship,cs=C.cs;C.t+=dt;if(C.guia)/* la guía paso a paso (guia.js) sujeta la oleada */GUIA.frena();
 if(C.ban>0)C.ban-=dt;
 /* oleadas */
 if(C.trans>0){C.trans-=dt;if(C.trans<=.3&&!C.transOk){C.transOk=1;C.sala++;entraSala()}if(C.trans<=0)C.transOk=0}
 if(C.puerta){if(Math.hypot(p.x-CW/2,p.y-34)<26&&C.trans<=0){C.puerta=null;C.trans=.6;C.inter=1.4;sfx('puerta')}}
 else if(C.inter>0){C.inter-=dt;if(C.inter<=0){C.ola++;C.timer=cfg.dur;empiezaOla();if(!C.salas){banner('OLEADA '+C.ola,1.4);sfx('oleadaEntra')}}}
 else if(!cfg.jefe&&!cfg.guion&&!C.extra){C.timer-=dt;
  if(C.cuota>0&&C.bajasOla>=C.cuota&&(C.timer<=0||!misionPendiente())&&!(C.ola>=cfg.oleadas&&C.en.some(e=>e.blanco))/* el de la recompensa tiene que caer */){finOleada('cuota');return}
  /* sin tiempo: la oleada pasa, salvo la última, que se gana cumpliendo la cuota */
  if(C.timer<=0){if(C.cuota>0&&C.ola>=cfg.oleadas){if(!C.prorroga){C.prorroga=1;banner('¡SIN TIEMPO! ACABA CON ELLOS',2)}}else{finOleada('tiempo');return}}}
 /* peligros */
 C.haz+=dt;
 /* sala de máquinas: fugas de vapor */
 if(C.fondoK.includes('maquinas')&&C.inter<=0){if(!C.vapor&&C.haz>5){C.haz=0;C.vapor={x:90+Math.random()*(CW-180),y:80+Math.random()*(CH-160),t:2.4,tick:0}}
  if(C.vapor){const V=C.vapor;V.t-=dt;if(V.t<1.4){V.tick-=dt;if(V.tick<=0){V.tick=.5;if(Math.hypot(p.x-V.x,p.y-V.y)<32)herirJugador(2,V.x,V.y);for(const e of C.en)if(!e.E.jefe&&Math.hypot(e.x-V.x,e.y-V.y)<32)golpe(e,4,'#dfe4f3')}
    for(let i=0;i<3;i++){const a=Math.random()*6.28,r=Math.random()*30;C.fx.push({x:V.x+Math.cos(a)*r,y:V.y+Math.sin(a)*r*.6,vx:(Math.random()-.5)*20,vy:-20-Math.random()*30,life:.5,col:Math.random()<.5?'#dfe4f3':'#9aa3c0'})}}if(V.t<=0)C.vapor=null}}
 if(cfg.modo==='A'&&!cfg.jefe&&!C.salas){if(!C.brecha&&C.haz>15){C.haz=0;C.brecha={L:pick(LOCKS),t:2.8};banner('¡BRECHA EN EL CASCO!');sfx('alarma')}
  if(C.brecha){const b=C.brecha,[LX,LY]=b.L;b.t-=dt;for(const e of[...C.en,p]){if(e.E&&e.E.jefe)continue;const d=Math.hypot(LX-e.x,LY-e.y);if(d<170&&d>0){const f=(e===p?30:150)*(1-d/170)+(e===p?0:30);e.x+=(LX-e.x)/d*f*dt;e.y+=(LY-e.y)/d*f*dt;if(e!==p&&d<26){e.hp=0;e.sucked=1}}}
   for(let i=0;i<3;i++){const a=Math.random()*6.28,r=60+Math.random()*90;C.fx.push({x:LX+Math.cos(a)*r,y:LY+Math.sin(a)*r,vx:-Math.cos(a)*r*2,vy:-Math.sin(a)*r*2,life:.35,col:'#cfe8ff'})}if(b.t<=0)C.brecha=null}}
 if(cfg.geiser){if(!C.gey&&C.haz>8){C.haz=0;const[X,Y]=pick(CRACKS);C.gey={x:X,y:Y,t:1.6,hit:0}}
  if(C.gey){const G=C.gey;G.t-=dt;if(G.t<.4&&!G.hit){G.hit=1;sfx('explosion');for(const e of C.en)if(Math.hypot(e.x-G.x,e.y-G.y)<40)golpe(e,10,'#ff7ab6');if(Math.hypot(p.x-G.x,p.y-G.y)<40)herirJugador(4,G.x,G.y);
   for(let i=0;i<40;i++){const a=-Math.PI/2+(Math.random()-.5)*1.6,s=40+Math.random()*140;C.fx.push({x:G.x,y:G.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.5+Math.random()*.4,col:Math.random()<.5?'#b07bff':'#ff7ab6'})}}if(G.t<=0)C.gey=null}}
 if(C.estado!=='jugando')return;
 /* movimiento */
 let[mx,my]=entradaMov();
 p.hab-=dt;p.lento-=dt;p.rapido-=dt;p.sobre=(p.sobre||0)-dt;p.furia=(p.furia||0)-dt;
 if(window.__auto&&!cfg.sinDisparar&&p.hab<=0&&near(p.x,p.y,C.en,70))HABPED=1;
 if(HABPED){HABPED=0;if(p.hab<=0&&C.inter<=0&&!C.puerta)usarHab(mx,my);else if(p.hab>.15)sfx('habNo')}
 if(window.__auto&&!mx&&!my){let ax=(CW/2-p.x)*.004,ay=(CH/2-p.y)*.004;if(C.puerta){ax=(CW/2-p.x)*.05;ay=(30-p.y)*.05}if(C.meta){ax=(C.meta[0]-p.x)*.05;ay=(C.meta[1]-p.y)*.05}if(C.obj&&!C.obj.done){ax+=(C.obj.x-p.x)*.006;ay+=(C.obj.y+20-p.y)*.006}const mm=metaMision();if(mm){const d=Math.hypot(mm[0]-p.x,mm[1]-p.y)||1,k=Math.min(1.1,d*.03);ax+=(mm[0]-p.x)/d*k;ay+=(mm[1]-p.y)/d*k}
  for(const e of[...C.en,...C.eb,...C.arcos.map(a=>({x:a.tx,y:a.ty})),...C.charcos,...C.sol.filter(s=>s.mecha>0),...(C.miras||[]),...(C.arpones||[])]){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<110&&d>0){ax-=(e.x-p.x)/d*(110-d)/110*1.4;ay-=(e.y-p.y)/d*(110-d)/110*1.4}}const dd=near(p.x,p.y,C.dr,cfg.guion?1e9:180,d=>!d.espera);if(dd&&!C.meta){const k=cfg.guion?Math.max(.006,1.2/(Math.hypot(dd.x-p.x,dd.y-p.y)||1)):.006;ax+=(dd.x-p.x)*k;ay+=(dd.y-p.y)*k}
  /* con arma de corto alcance, el piloto automático se acerca a pegar como haría un jugador */
  const A0=!ship&&p.armas[0]&&ARMAS[p.armas[0].a.id];if(A0&&A0.alc<120&&!C.extra/* con la bodega abierta, lo primero es la carga */){const o=near(p.x,p.y,C.en,420);if(o){const d=Math.hypot(o.x-p.x,o.y-p.y)||1;if(d>A0.alc*.8){ax+=(o.x-p.x)/d*1.6;ay+=(o.y-p.y)/d*1.6}}}
  const l=Math.hypot(ax,ay)||1;mx=ax/l;my=ay/l}
 const s0=spr.ship[0],hw=ship?Math.min(s0.width,s0.height)*.42-12:16,hh=ship?Math.min(s0.width,s0.height)*.42-14:22;
 const sp=(ship?(50+C.d.st.Velocidad*16+P.nave.up.motor*16)*(1+nst('vel'))*postura().vel:cs.vel)*(p.lento>0?.6:1)*(p.red>0?.67:1)*(p.rapido>0?1.35:1)*(C.memb.length&&enMembrana(p)?.62:1),l=Math.hypot(mx,my)||1;
 if(mx||my){p.vx=mx/l;p.vy=my/l}
 if(ship)girarNave(p,p.dash?p.dash.vx:mx,p.dash?p.dash.vy:my,dt);
 if(p.dash){const D=p.dash;D.t-=dt;p.inv=Math.max(p.inv,.08);p.x=Math.max(hw+12,Math.min(CW-hw-12,p.x+D.vx*dt));p.y=Math.max(hh+14,Math.min(CH-hh-14,p.y+D.vy*dt));
  C.fx.push({x:p.x+(Math.random()-.5)*8,y:p.y+(Math.random()-.5)*10,vx:-D.vx*.1,vy:-D.vy*.1,life:.25,col:D.dmg?'#f0b860':'#9aa3c0'});
  if(D.dmg)for(const e of C.en)if(e.hp>0&&!D.hit.includes(e)&&Math.hypot(e.x-p.x,e.y-p.y)<e.E.r+12){D.hit.push(e);golpe(e,D.dmg,'#ffd34d');if(D.caza&&e.hp<=0){p.hab=Math.min(p.hab,.15);p.repite=D.caza}if(!e.E.jefe){e.x+=D.vx*.08;e.y+=D.vy*.08}}
  if(D.fuego&&(D.tf=(D.tf||0)-dt)<=0){D.tf=.04;brasa(p.x,p.y+8,15,3,D.fuego*.5)}
  if(D.t<=0){p.dash=null;if(D.fin)D.fin()}}
 else{p.x=Math.max(hw+12,Math.min(CW-hw-12,p.x+mx/l*sp*dt));p.y=Math.max(hh+14,Math.min(CH-hh-14,p.y+my/l*sp*dt))}if(C.limite)C.limite(p);if(C.sol.length){const q=chocaSol(p,6);if(q&&window.__auto)rodea(p,p.x+mx*60,p.y+my*60,q,sp*.8,dt)}if(mx&&!(C.t-(p._tm??-9)<.7))p.face=mx>0?1:-1;p.mv=!!(mx||my)||!!p.dash;
 if(C.obj&&!C.obj.done&&Math.hypot(C.obj.x-p.x,C.obj.y+20-p.y)<40){C.obj.p+=dt/3;if(C.obj.p>=1){C.obj.done=1;C.botin.repuestos+=24;banner('CONSOLA HACKEADA: +24 REPUESTOS');boom(C.obj.x,C.obj.y,10);sfx('logro')}}
 p.inv-=dt;if(C.oculta>0)C.oculta-=dt;
 if(!ship&&cs.regen>0&&p.hp<p.max)p.hp=Math.min(p.max,p.hp+cs.regen*dt);
 /* armas */
 if(ship)armasNave(dt);else armasCap(dt);
 cazas(dt);aliados(dt);
 /* aparición de enemigos */
 /* en el espacio el campo es más amplio: más enemigos a la vez y llegan antes para mantener la presión */
 C.spawn-=dt;const dens=ship&&!cfg.jefe?DENS_ESPACIO:1,tope=Math.round(((cfg.jefe?4:10+C.ola*4)+cfg.sector*3)*dens*(cfg.mas||1)*(C.extra?1.2:1));
 if(C.inter<=0&&!C.puerta&&!cfg.guion&&C.spawn<=0&&C.en.length<tope&&!(cfg.jefe&&!C.jefe)){const[x,y]=puntoSpawn(),k=tocaEnemigo(cfg.en);
  const el=!cfg.jefe&&!['larva','mina','kami'].includes(k)&&Math.random()<.03+.02*cfg.sector+(cfg.elites||0);spawnEn(k,x,y,el);C.spawn=(cfg.jefe?2.2:Math.max(.28,1.05-C.ola*.13-cfg.sector*.08))*(.6+Math.random()*.6)/dens/(cfg.mas||1)}
 enemigos(dt);extras(dt);
 /* rocas */
 /* las rocas van a la deriva despacio y reaparecen por el lado contrario al salir */
 for(const r of C.rocks){r.x=((r.x+30+r.vx*dt)%(CW+60)+CW+60)%(CW+60)-30;r.y=((r.y+30+r.vy*dt)%(CH+60)+CH+60)%(CH+60)-30}
 /* balas del jugador */
 for(const b of C.bl){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(C.sol.length&&!b.gr&&!b.boom&&!b.mis&&balaSol(b,1)){b.life=0;continue}
  if(b.gr){if(Math.hypot(b.tx-b.x,b.ty-b.y)<8)b.life=0;if(b.life<=0){explosion(b.x,b.y,b.area,b.dmg,null,b.fuego);if(b.alEstallar)b.alEstallar(b)}continue}
  if(b.boom){b.rot=(b.rot||0)+dt*18;if(!b.vuelta&&Math.hypot(b.x-b.ox,b.y-b.oy)>b.alc){if(b.flota>0){/* giro suspendido: se queda en el sitio golpeando */b.flota-=dt;b.x-=b.vx*dt;b.y-=b.vy*dt;if((b.tf=(b.tf||0)-dt)<=0){b.tf=.2;b.hit=[]}}else{b.vuelta=1;b.hit=[]}}
   if(b.vuelta){const a=Math.atan2(p.y-b.y,p.x-b.x),v=Math.hypot(b.vx,b.vy);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;if(Math.hypot(p.x-b.x,p.y-b.y)<10){b.life=0;continue}}b.life=Math.max(b.life,.2)}
  if(b.mis){const o=near(b.x,b.y,C.en,300);if(o){const a=Math.atan2(o.y-b.y,o.x-b.x),a0=Math.atan2(b.vy,b.vx),v=Math.hypot(b.vx,b.vy)+dt*120;let da=((a-a0+Math.PI*3)%(Math.PI*2))-Math.PI;const na=a0+Math.max(-5*dt,Math.min(5*dt,da));b.vx=Math.cos(na)*v;b.vy=Math.sin(na)*v}
   if(Math.random()<.6)C.fx.push({x:b.x,y:b.y,vx:0,vy:0,life:.25,ramp:1})}
  for(const e of C.en){if(e.hp<=0||e.bajo||b.hit.includes(e))continue;if(Math.hypot(e.x-b.x,e.y-b.y)<e.E.r+(b.rad||0)){let d=b.dmg,cr=Math.random()<cs.crit,bloq=0;if(cr)d*=2;if(e.E.escudo&&b.vx*e.vx+b.vy*e.vy<0){d*=.3;e.tapa='bloqueo';/* suena a que lo para, no a golpe */C.fx.push({x:b.x,y:b.y,vx:-b.vx*.1,vy:-b.vy*.1,life:.15,col:'#dfe4f3',big:1})}
   /* coraza frontal (el ariete): de frente no entra nada mientras no esté vuelto */
   if((e.E.frente||e.E.refleja)&&!(e.vuelto>0)&&b.vx*Math.cos(e.dir||0)+b.vy*Math.sin(e.dir||0)<0){d=0;bloq=1;e.tapa=e.E.refleja?'rebote':'bloqueo';C.fx.push({x:b.x,y:b.y,vx:-b.vx*.1,vy:-b.vy*.1,life:.15,col:'#c0a0ff',big:1});
    /* el guardián prismático devuelve la bala */
    if(e.E.refleja&&(C.reflejadas=(C.reflejadas||0)+1)%2){C.eb.push({x:b.x,y:b.y,vx:-b.vx*.7,vy:-b.vy*.7,dmg:Math.max(1,b.dmg*.35),col:'#a8e0f4',life:2})}}
   golpe(e,d,b.col,cr,b.llama||b.fuego);b.hit.push(e);
   /* la coraza para la bala entera: ni veneno, ni esquirlas, ni explosión, ni empujón */
   if(bloq){b.life=0;break}if(b.ven)envenenar(e,b.ven,b.topeVen);if(b.alGolpe)b.alGolpe(e,b);
   if((b.tira||b.empuja)&&!e.E.jefe&&!e.E.fija){const p2=C.pl,dx=p2.x-e.x,dy=p2.y-e.y,dd=Math.hypot(dx,dy)||1;if(b.tira){const k=Math.min(70,Math.max(0,dd-26))/dd;e.x+=dx*k;e.y+=dy*k}else{const f=14*b.empuja;e.x-=dx/dd*f;e.y-=dy/dd*f}}if(b.ancla)anclazo(e,b);if(b.area)explosion(b.x,b.y,b.area,b.dmg*.5,e,b.fuego);
   if(b.reb&&b.hit.length>=b.perf){const o=near(b.x,b.y,C.en,120,q=>q!==e&&q.hp>0);if(o){b.reb--;b.perf++;const v=Math.hypot(b.vx,b.vy),a=Math.atan2(o.y-b.y,o.x-b.x);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;b.life=Math.max(b.life,.6)}}
   if(!b.llama)C.fx.push({x:b.x,y:b.y,vx:0,vy:0,life:.08,col:'#fff',big:1});if(b.hit.length>=b.perf){b.life=0;break}}}
  for(const r of C.rocks)if(b.life>0&&Math.hypot(r.x-b.x,r.y-b.y)<r.r.width/2){r.hp-=3;b.life=0;C.fx.push({x:b.x,y:b.y,vx:0,vy:0,life:.1,col:'#ad9a86',big:1});if(r.hp<=0){boom(r.x,r.y,24);sfx('explosion');for(let q=0;q<3;q++)soltar(r.x+(Math.random()-.5)*20,r.y+(Math.random()-.5)*20,'repuestos');r.x=-25;r.y=Math.random()*CH;r.hp=14}}}
 C.bl=C.bl.filter(b=>b.life>0&&b.x>-20&&b.x<CW+20&&b.y>-20&&b.y<CH+20);
 /* balas enemigas */
 for(const b of C.eb){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(C.sol.length&&balaSol(b,0)){b.life=0;continue}
  if(Math.hypot(p.x-b.x,p.y-b.y)<(ship?s0.width/3:9)){if(p.inv>0&&p.dash)continue;
   if(C.esp.espejo&&!C.cfg.sinArmas&&Math.random()<.15*C.esp.espejo){b.life=0;C.bl.push({x:b.x,y:b.y,vx:-b.vx*1.6,vy:-b.vy*1.6,col:'#bff4ff',life:1.2,dmg:b.dmg*3,perf:1,hit:[]});C.fx.push({x:p.x,y:p.y,vx:0,vy:0,life:.14,col:'#5ce1ff',ring:1});continue}
   if(b.frio&&p.inv<=0)p.lento=1.6;herirJugador(b.dmg,b.x,b.y);b.life=0;continue}
  for(const a of C.al)if(!a.ko&&!a.guion&&Math.hypot(a.x-b.x,a.y-b.y)<9){herirAliado(a,b.dmg);b.life=0;break}
  for(const f of C.ft)if(b.life>0&&f.inv<=0&&Math.hypot(f.x-b.x,f.y-b.y)<9){herirCaza(f,b.dmg);b.life=0;break}}
 C.eb=C.eb.filter(b=>b.life>0&&b.x>-20&&b.x<CW+20&&b.y>-20&&b.y<CH+20);
 /* bajas */
 for(const e of C.en)if(e.hp<=0){if(e.hecho)continue;e.hecho=1;ganchosCombate('baja',e);if((e.elite||e.E.lug||e.E.r>=15&&!e.E.nave)&&!e.sucked&&!e.E.jefe)IMPACTO.da('baja',Math.atan2(e.y-p.y,e.x-p.x));if(e.E.alMorir&&!e.sucked)e.E.alMorir(e);if(e.E.jefe||e.E.nave||/dron|kami|torreta|mina|repar/.test(e.k)){boom(e.x,e.y,e.E.jefe?60:18);if(!e.E.jefe)calcoT(e.x,e.y+10,22)}else{evT('baja',{x:e.x,y:e.y-4,r:Math.max(16,e.E.r*1.7),v:(e.x|0)&7,col:'#ffd91a'});boom(e.x,e.y,8,1)}caidoT(e);sfx(e.E.jefe&&!e.E.lug?'explosionG':e.E.jefe||(C.ship&&e.E.nave)?'explosion':'baja'+familiaEn(e),e.x);if(!e.sucked&&e.k!=='mina'&&!e.E.deObj){C.kills++;if(!(C.inter>0))C.bajasOla++;anotarBaja(e.k)}
  if(e.E.crias&&!e.sucked)for(let i=0;i<e.E.crias;i++)spawnEn('larva',e.x+(i-1)*14,e.y+(Math.random()-.5)*10);
  if(e.k==='kami'&&!e.boom)explosion(e.x,e.y,30,6);
  if(!e.sucked&&!e.E.jefe&&e.k!=='mina'){const pe=(S('ex3')?.25:0)+.2*C.esp.estalla;if(pe&&Math.random()<pe)setTimeout(()=>C&&explosion(e.x,e.y,30*areaMul(),5*cs.dano),60);
   const v=(S('fi3')?1:0)+C.esp.vamp;if(v&&!ship&&p.hp<p.max){p.hp=Math.min(p.max,p.hp+v);C.nums.push({x:p.x,y:p.y-30,v,life:.5,col:'#9fffb0'})}}
  if(!e.sucked&&e.k!=='mina'&&e.k!=='larva'&&(e.E.jefe||!cfg.jefe||Math.random()<.35)){const n=e.E.jefe?(e.E.lug?25:40):(e.elite?5:(e.k==='bruto'||e.k==='fragata'||e.k==='nodriza'?4:1));for(let i=0;i<n;i++)soltar(e.x+(Math.random()-.5)*(n>1?40:0),e.y+(Math.random()-.5)*(n>1?40:0),cfg.botin)}
  if(e===C.jefe){C.jefe=null;C.en.forEach(o=>{if(o!==e){o.hp=0;o.sucked=1}});C.botin.repuestos+=e.E.lug?45:75;if(e.E.lug)C.botin.artefactos++;empezarCaida(e)}}
 C.en=C.en.filter(e=>e.hp>0);
 /* botín */
 const im=ship?90+nst('iman'):cs.iman,rc=ship?Math.min(s0.width,s0.height)*.3:12;
 for(const d of C.dr){if(d.espera)continue;d.x=Math.max(14,Math.min(CW-14,d.x));d.y=Math.max(14,Math.min(CH-14,d.y));const dd=Math.hypot(p.x-d.x,p.y-d.y);if(dd<im||d.atr){d.x+=(p.x-d.x)*dt*7;d.y+=(p.y-d.y)*dt*7}if(dd<rc){d.got=1;recoger(d)}}
 C.dr=C.dr.filter(d=>!d.got);
 for(const f of C.fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.9;f.vy*=.9;f.life-=dt}C.fx=C.fx.filter(f=>f.life>0);
 for(const n of C.nums){n.y-=dt*20;n.life-=dt}C.nums=C.nums.filter(n=>n.life>0);C.shake-=dt;
 if(C.nivPend>0&&C.estado==='jugando'&&!C.guia)abrirSubidaNivel();
 /* tras caer el jefe se espera un momento y se cierra el combate; si hay una subida de nivel o una pausa abiertas, se espera a que se cierren */
 else if(C.finJefe&&C.t>=C.finJefe&&C.estado==='jugando')terminar(true)}

function explosion(x,y,r,d,ex,fuego){for(const s of C.sol)if(s.tipo==='bidon'&&!s.fin&&Math.hypot(s.x-x,s.y-y)<r+8)prendeBidon(s,.14);evT('expl',{x,y,r,v:(x*3+y|0)&7,rot:r>=30&&C.t-(C.rotT??-9)>.7?(C.rotT=C.t,(x+y|0)%2?'¡BUM!':'¡CRAC!'):0});calcoT(x,y,r);boom(x,y,16,1);sfx('explosion',x);if(r>=20&&Math.hypot(C.pl.x-x,C.pl.y-y)<r+190)IMPACTO.da('explosion',Math.atan2(C.pl.y-y,C.pl.x-x),Math.min(1.4,r/34));for(const o of C.en)if(o!==ex&&Math.hypot(o.x-x,o.y-y)<r)golpe(o,d,'#ff9a3c',0,fuego)}
/* tipo: cr, repuestos o cristal (vale créditos). art: el dibujo, si no es el del tipo; un engranaje vale por tres planchas */
function soltar(x,y,tipo){if(tipo!=='cr'&&Math.random()<.3)return;const v=tipo==='cr'?1+rnd(3):1;C.dr.push(sacaDe({x,y,tipo,v}));if(Math.random()<.1)C.dr.push({x:x+4,y:y+3,tipo:'repuestos',art:'engranaje',v:3})}
function recoger(d){const v=Math.max(1,Math.round(d.v*C.mult));C.botin[d.tipo==='cristal'?'cr':d.tipo]+=v;sfx({repuestos:'chatarra',engranaje:'piezas',cristal:'mineral',artefactos:'artefacto'}[d.art||d.tipo]||'moneda',d.x);
 /* C.topeXp (el prólogo, tras su subida de nivel): la barra se llena, pero el siguiente nivel espera al próximo combate */
 if(C.ship)xpNave();else{P.cap.xp++;if(P.cap.xp>=xpCap(P.cap.nivel)){if(C.topeXp)P.cap.xp=xpCap(P.cap.nivel)-1;else{P.cap.xp=0;P.cap.nivel++;C.nivPend++}}}}

/* fin de oleada. modo: 'cuota' (bajas cumplidas: los demás se retiran y hay premio) o 'tiempo' (los que queden vivos siguen en la siguiente) */
function finOleada(modo){const p=C.pl,ult=C.ola>=C.cfg.oleadas,siguen=modo==='tiempo'&&!ult&&C.cuota>0;
 if(!C.ship&&C.cs.marea&&p.hp<p.max){p.hp=Math.min(p.max,p.hp+C.cs.marea);C.nums.push({x:p.x,y:p.y-30,v:C.cs.marea,life:.8,col:'#9fffb0'})}
 cierraMision(ult);
 if(!siguen){for(const e of C.en)if(!((e.huye||e.blanco||e.E.deObj)&&!ult&&!(C.salas&&e.E.deObj))){boom(e.x,e.y,8);e.fuera=1}C.en=C.en.filter(e=>!e.fuera)}C.eb=[];for(const d of C.dr)d.atr=1;
 if(modo==='cuota')premioCuota();
 if(ult&&C.mis&&C.mis.k==='bodega'&&C.mis.est==='espera'){empiezaBodega();return}
 if(ult){cierraCombate();return}
 if(C.salas){C.puerta={t:0};C.inter=0;banner(siguen?'SE ACABÓ EL TIEMPO: ¡A LA PUERTA!':'SALA DESPEJADA: CRUZA LA PUERTA',2.4);sfx('oleada');return}
 C.inter=siguen?1.2:2.2;banner(siguen?'SIN CUOTA: LOS QUE QUEDAN NO SE VAN':modo==='cuota'?'¡CUOTA CUMPLIDA!':'OLEADA SUPERADA',1.8);sfx('oleada');if(C.obj){C.obj.p=0;C.obj.done=0}}
function cierraCombate(){for(const e of C.en)boom(e.x,e.y,8);C.en=[];C.eb=[];for(const d of C.dr)d.atr=1;banner('¡VICTORIA!',2);C.estado='saliendo';const Cf=C;setTimeout(()=>{if(C===Cf)terminar(true)},1300)}

/* armas del capitán */
function armasCap(dt){if(C.cfg.sinArmas||C.cfg.sinDisparar)return;const p=C.pl,cs=C.cs,cad=cs.cadencia*(S('en2')?1.1:1)*(p.sobre>0?1.6:1)*(p.furia>0?1.4:1),dmul=cs.dano*(S('fi2')?1.15:1),pb=S('ba2')?1:0;
 p.armas.forEach((w,wi)=>{w.cd-=dt;const A=armaStat(w.a),alc=A.alc*cs.alcance,dmg=A.dano*dmul,en=(A.et||[]).includes('energia')&&S('en3');
  if(armaNueva(A,w,p,cs,cad,dmg,alc,pb))return;
  if(ARMA_TIPOS[A.tipo]){ARMA_TIPOS[A.tipo](A,w,p,cs,cad,dmg,alc,pb);return}
  /* armas que no necesitan blanco */
  if(A.tipo==='orbita'){const n=A.n2+(w.a.t>=3?1:0),R=alc;for(let i=0;i<n;i++){const a=C.t*4.2+i*6.283/n+wi,bx=p.x+Math.cos(a)*R,by=p.y-4+Math.sin(a)*R*.8;
    if(A.corta)for(const b of C.eb)if(Math.hypot(b.x-bx,b.y-by)<9){b.life=0;C.fx.push({x:b.x,y:b.y,vx:0,vy:0,life:.12,col:'#dfe4f3',big:1})}
    for(const e of C.en)if(e.hp>0&&(e['oc'+wi]||0)<=C.t&&Math.hypot(e.x-bx,e.y-by)<e.E.r+5){e['oc'+wi]=C.t+A.cd/cad;let d=dmg,cr=Math.random()<cs.crit;if(cr)d*=2;golpe(e,d,'#dfe4f3',cr);sfx('filo',bx);if(!e.E.jefe&&!e.E.fija){e.x+=(e.x-p.x)*.08;e.y+=(e.y-p.y)*.08}}}return}
  if(A.tipo==='mina'){if(w.cd<=0&&C.en.length&&C.minas.length<(A.tope||8)){w.cd=A.cd/cad;for(const s of A.deDos?[-12,12]:[0])C.minas.push({x:p.x+s,y:p.y+8,t:0,dmg,area:A.area*areaMul(),metralla:w.a.r==='metralla',imanta:A.imanta});sfx('minaPon',p.x,evo(w))}return}
  if(w.cd>0)return;const tg=(A.fuerte&&masFuerte(p,alc+10))||cercaVisto(p.x,p.y,alc+10);if(!tg)return;const n0=C.bl.length;
  w.cd=A.cd/cad;const ox=p.x+p.face*8,oy=p.y-4;encara(p,tg.x);
  if(A.tipo==='bala')disparo(ox,oy,tg.x,tg.y,{vel:A.vel,col:A.col,dmg,perf:(A.perf||1)+pb}),C.bl[C.bl.length-1].reb=en?1:0,sfx(w.a.id==='rifle'?'rifle':'pistola',ox,evo(w));
  else if(A.tipo==='arpon'){const n=A.n2||1;for(let i=0;i<n;i++){disparo(ox,oy,tg.x,tg.y,{vel:A.vel,col:A.col,dmg,perf:(A.perf||1)+pb,sp:(i-(n-1)/2)*.3});const b=C.bl[C.bl.length-1];b.tira=1;b.ox=p.x;b.oy=p.y;b.ancla=A.ancla;if(A.perf)b.gordo=1.7}sfx('arpon',ox,evo(w))}
  else if(A.tipo==='vapor'){for(let i=0;i<A.n2;i++)disparo(ox,oy,tg.x,tg.y,{vel:A.vel*(.8+Math.random()*.3),col:A.col,dmg,sp:(i-(A.n2-1)/2)*(A.junto||.16),life:alc/A.vel,perf:2+pb});const mias=C.bl.slice(-A.n2);
   /* Válvula abierta: el mismo chorro, también a los lados y a la espalda */
   if(A.valvula)for(const b of[...mias])for(const g of[1.571,3.142,-1.571]){const c=Math.cos(g),s=Math.sin(g);const q={...b,vx:b.vx*c-b.vy*s,vy:b.vx*s+b.vy*c,hit:[],life:b.life*.8};C.bl.push(q);mias.push(q)}
   for(const[i,b]of mias.entries()){b.empuja=A.empuja||1;b.fuego=1;b.limpia=A.valvula;if(A.caldera&&i%3===0)brasa(b.x+b.vx*b.life*.7,b.y+b.vy*b.life*.7,18,2.6,dmg*.3,1)}sfx('vapor',ox,evo(w))}
  else if(A.tipo==='abanico'){for(let i=0;i<A.n2;i++)disparo(ox,oy,tg.x,tg.y,{vel:A.vel*(.9+Math.random()*.2),col:A.col,dmg,sp:(i-(A.n2-1)/2)*.12,life:.5,perf:1+pb});sfx('escopeta',ox,evo(w));IMPACTO.da('cañon',Math.atan2(oy-tg.y,ox-tg.x))}
  else if(A.tipo==='rayo'){const pts=[[ox,oy]],hit=[];let cur=tg;const n=A.n2+(en?2:0);
   while(cur&&hit.length<n){hit.push(cur);pts.push([cur.x,cur.y]);let d=dmg,cr=Math.random()<cs.crit;if(cr)d*=2;if(cur.E.escudo&&(p.x-cur.x)*cur.vx+(p.y-cur.y)*cur.vy>0)d*=.3;golpe(cur,d,A.col,cr);const l=cur;if(A.aturde)aturdir(l,A.aturde);cur=near(l.x,l.y,C.en,A.salto||80,q=>!hit.includes(q)&&q.hp>0)}
   C.rayos.push({pts,life:.14,col:A.col});sfx('arco',ox,evo(w))}
  else if(A.tipo==='boom'){disparo(ox,oy,tg.x,tg.y,{vel:A.vel,col:A.col,dmg,perf:99,life:3});const b=C.bl[C.bl.length-1];b.boom=1;b.ox=p.x;b.oy=p.y;b.alc=alc;sfx('hacha',ox,evo(w))}
  else if(A.tipo==='pulso'){const q={x:p.x,y:p.y,r:6,max:alc,dmg,hit:[],col:A.col,borra:A.borra,empuje:A.empuje,aturde:A.aturde};C.pulsos.push(q);if(w.a.r==='eco')C.pulsos.push({...q,dmg:dmg*.65,hit:[],espera:.28});sfx('pulso',p.x,evo(w))}
  else if(A.tipo==='llama'){disparo(ox,oy,tg.x,tg.y,{vel:A.vel,col:A.col,dmg,sp:(Math.random()-.5)*(A.disp||.35),life:alc/A.vel,perf:99,llama:1});sfx('llamas',ox,evo(w))}
  else if(A.tipo==='granada'){disparo(ox,oy,tg.x,tg.y,{vel:A.vel,col:A.col,dmg,gr:1,area:A.area*areaMul(),life:2});C.bl[C.bl.length-1].fuego=1;sfx('granada',ox,evo(w));IMPACTO.da('cañon',Math.atan2(oy-tg.y,ox-tg.x),.8)}
  else if(A.tipo==='tajo'){const ang=Math.atan2(tg.y-p.y,tg.x-p.x),arco=A.arco||1.2;let nt=0;sfx('tajo',p.x,evo(w));atacaT(p,'tajo',1);
   for(const e of C.en){const d=Math.hypot(e.x-p.x,e.y-p.y),da=Math.abs(((Math.atan2(e.y-p.y,e.x-p.x)-ang+Math.PI*3)%(Math.PI*2))-Math.PI);if(d<alc+e.E.r&&da<arco){nt++;let dd=dmg,cr=Math.random()<cs.crit;if(cr)dd*=2;golpe(e,dd,'#fff',cr);if(!e.E.jefe){e.x+=(e.x-p.x)/d*10;e.y+=(e.y-p.y)/d*10}}}
   if(nt)IMPACTO.da('tajo',ang,1+.15*Math.min(nt,4));
   if(A.chupa&&nt){const v=Math.min(1.2,nt*.4);p.hp=Math.min(p.max,p.hp+v);C.fx.push({x:p.x,y:p.y-14,vx:0,vy:-20,life:.4,col:'#ff6a7a',big:1})}
   const nf=Math.round(6+arco*7);for(let i=0;i<nf;i++){const a=ang-arco*.92+i*arco*1.84/nf;C.fx.push({x:p.x+Math.cos(a)*alc*.8,y:p.y+Math.sin(a)*alc*.8,vx:Math.cos(a)*30,vy:Math.sin(a)*30,life:.14,col:A.chupa&&i%3===0?'#e0405a':i%2?'#eef0f2':'#b8c2cc'})}}
  retoqueArma(A,w,p,C.bl.slice(n0),tg,dmg,alc)})}

/* habilidad activa */
let HABPED=0;
function pedirHabilidad(){HABPED=1}
function usarHab(mx,my){const p=C.pl,k=p.habK,cs=C.cs;p.hab=p.habMax;C.habUsada=1;IMPACTO.da('habilidad',Math.atan2(my||p.vy||0,mx||p.vx||0));typeof GESTO!=='undefined'&&GESTO.usada();
 let dx=mx||p.vx||0,dy=my||p.vy||0;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
 if(C.ship){usarHabNave(k,dx,dy);return}
 if(usarHab2(k,p,cs,dx,dy)){trasHab(k,p,cs);return}
 if(k==='embestida'){p.dash={t:.22,vx:dx*400,vy:dy*400,dmg:12*cs.dano,hit:[]};p.inv=.3;sfx('embestida',p.x)}
 else if(k==='torbellino'){p.inv=.3;sfx('torbellino',p.x);for(const e of C.en){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<58+e.E.r){golpe(e,15*cs.dano,'#fff');if(!e.E.jefe&&!e.E.fija&&d>0){e.x+=(e.x-p.x)/d*28;e.y+=(e.y-p.y)/d*28}}}
  for(let i=0;i<36;i++){const a=i/36*6.283;C.fx.push({x:p.x+Math.cos(a)*40,y:p.y+Math.sin(a)*30,vx:-Math.sin(a)*120,vy:Math.cos(a)*90,life:.22,col:i%2?'#ffffff':'#ff8a9a'})}}
 else if(k==='humo'){const e=near(p.x,p.y,C.en,400);if(e){const a=Math.atan2(p.y-e.y,p.x-e.x);dx=Math.cos(a);dy=Math.sin(a)}C.humo={x:p.x,y:p.y,t:3.5,r:62};p.dash={t:.18,vx:dx*320,vy:dy*320,dmg:0,hit:[]};p.inv=.4;sfx('humo',p.x)}
 else if(k==='inyeccion'){const c=Math.round(p.max*.15);p.hp=Math.min(p.max,p.hp+c);p.inv=1;p.rapido=3;C.nums.push({x:p.x,y:p.y-30,v:c,life:.8,col:'#9fffb0'});sfx('inyeccion',p.x);
  for(let i=0;i<24;i++){const a=Math.random()*6.28;C.fx.push({x:p.x,y:p.y,vx:Math.cos(a)*60,vy:Math.sin(a)*60-20,life:.5,col:'#5cff9a'})}}
 else if(k==='descarga'){anilloPlasma(p,cs,0);sfx('descarga',p.x)}
 else if(k==='abordaje'){const e=near(p.x,p.y,C.en,280);if(e){const a=Math.atan2(e.y-p.y,e.x-p.x);dx=Math.cos(a);dy=Math.sin(a)}p.dash={t:.28,vx:dx*460,vy:dy*460,dmg:20*cs.dano,hit:[]};p.inv=.4;sfx('embestida',p.x);sfx('tajo',p.x)}
 else if(k==='trampa'){const n=hm('tra_campo')?5:3,se=hm('tra_senuelo'),R=n>3||se?34:26;for(let i=0;i<n;i++){const a=i/n*6.283+C.t;C.minas.push({x:p.x+Math.cos(a)*R,y:p.y+8+Math.sin(a)*R*.78,t:0,dmg:14*cs.dano,/* el señuelo tarda un poco más en armarse, para que dé tiempo a juntarlos */...(se?{area:42,imanta:2,mecha:.8}:{area:34})})}sfx('minaPon',p.x)}
 else if(k==='sedante'){C.humo={x:p.x,y:p.y,t:4,r:80,dano:5*cs.dano};sfx('humo',p.x)}

 trasHab(k,p,cs)}

/* minas propias, ondas, rayos, humo y mascota */
function extras(dt){const p=C.pl;
 for(const m of C.minas){m.t+=dt;if(m.imanta)for(const e of C.en)if(e.hp>0&&!e.E.jefe&&!e.E.fija){const d=Math.hypot(e.x-m.x,e.y-m.y);if(d<95&&d>4){const v=42*m.imanta*dt;e.x-=(e.x-m.x)/d*v;e.y-=(e.y-m.y)/d*v}}
  if(m.t>(m.mecha||.5)){const e=near(m.x,m.y,C.en,18);if(e||m.t>20){m.fin=1;if(e){explosion(m.x,m.y,m.area,m.dmg);if(m.metralla)esquirlas(m)}}}}C.minas=C.minas.filter(m=>!m.fin);
 for(const q of C.pulsos){if(q.espera>0){q.espera-=dt;q.x=p.x;q.y=p.y;continue}q.r+=230*dt;if(q.borra)for(const b of C.eb)if(Math.abs(Math.hypot(b.x-q.x,b.y-q.y)-q.r)<9){b.life=0;C.fx.push({x:b.x,y:b.y,vx:0,vy:0,life:.15,col:q.col,big:1})}
  for(const e of C.en){if(e.hp<=0||q.hit.includes(e))continue;const d=Math.hypot(e.x-q.x,e.y-q.y);if(Math.abs(d-q.r)<e.E.r+4){q.hit.push(e);golpe(e,q.dmg,q.col);if(q.aturde)aturdir(e,q.aturde);if(!e.E.jefe&&!e.E.fija&&d>0){const f=22*(q.empuje||1);e.x+=(e.x-q.x)/d*f;e.y+=(e.y-q.y)/d*f}}}}C.pulsos=C.pulsos.filter(q=>q.r<q.max);
 for(const r of C.rayos)r.life-=dt;C.rayos=C.rayos.filter(r=>r.life>0);actualizaNuevos(dt);actualizaArmas2(dt);actualizaHab2(dt);actualizaCartas(dt);actualizaTerreno(dt);actualizaMision(dt);actualizaNave(dt);
 if(C.humo){C.humo.t-=dt;if(Math.random()<.5){const a=Math.random()*6.28,r=Math.random()*C.humo.r;C.fx.push({x:C.humo.x+Math.cos(a)*r,y:C.humo.y+Math.sin(a)*r*.7,vx:0,vy:-8,life:.6,col:Math.random()<.5?'#9aa3c0':'#6a7088'})}const H2=C.humo;if(H2.dano){H2.tk=(H2.tk||0)-dt;if(H2.tk<=0){H2.tk=.5;for(const e of C.en)if(e.hp>0&&Math.hypot(e.x-H2.x,e.y-H2.y)<H2.r){golpe(e,H2.dano,'#9fc8a0');if(H2.duerme)adormece(e)}if(H2.cura)anestesia(H2)}}if(C.humo.t<=0)C.humo=null}
 const L=C.loro;if(L){L.ang+=dt*1.6;L.cd-=dt;const e=near(p.x,p.y,C.en,160);let tx=p.x+Math.cos(L.ang)*26,ty=p.y-26+Math.sin(L.ang)*8;if(e&&L.cd<.5){tx=e.x;ty=e.y-6}
  L.face=tx>L.x?1:-1;L.x+=(tx-L.x)*Math.min(1,dt*6);L.y+=(ty-L.y)*Math.min(1,dt*6);if(e&&L.cd<=0&&Math.hypot(e.x-L.x,e.y-L.y)<e.E.r+8){golpe(e,4*C.esp.loro*C.cs.dano,'#5cff9a');L.cd=.8}}}

/* armas de la nave */
function armasNave(dt){if(C.cfg.sinDisparar)return;const p=C.pl,u=P.nave.up,D=C.d,cad=postura().cad*(1+nst('cad')),fz=1+nst('dano');p.cd-=dt;p.tc-=dt;
 const roles=P.trip.filter(c=>!c.herida).map(c=>c.rol);
 const extra=(roles.includes('artillera')?1:0),tg=near(p.x,p.y,C.en,260);const[nx,ny]=anch(...D.nose);
 if(tg&&p.cd<=0){sfx('canon',nx);const dmg=(4+u.canon*2+D.st.Armas+extra)*fz,pf=nhm('n_perfora')?2:1;disparo(nx,ny,tg.x,tg.y,{vel:320,col:'#ffd34d',dmg,perf:pf});C.tirosN=(C.tirosN||0)+1;if(nhm('n_explosiva')&&C.tirosN%4===0){const b=C.bl[C.bl.length-1];b.area=30;b.gordo=2;b.dmg*=1.3}
  if(nhm('n_popa'))disparo(p.x*2-nx,p.y*2-ny,p.x*2-tg.x,p.y*2-tg.y,{vel:320,col:'#ffd34d',dmg:dmg*.5,perf:pf});C.fx.push({x:nx,y:ny,vx:0,vy:0,life:.05+.03*u.canon,col:'#ffd08a',big:u.canon>=2});if(u.canon>=3){disparo(nx-8,ny+8,tg.x,tg.y,{vel:320,col:'#ffd34d',dmg:dmg*.6});disparo(nx+8,ny+8,tg.x,tg.y,{vel:320,col:'#ffd34d',dmg:dmg*.6})}p.cd=(.5-u.canon*.05-D.st.Armas*.02)/cad;sfx('laser',nx)}
 const r=near(p.x,p.y,C.rocks,150);if(!tg&&r&&p.cd<=0){disparo(nx,ny,r.x,r.y,{vel:320,col:'#ffd34d',dmg:3});p.cd=.45}
 if(u.torretas&&p.tc<=0){const e=near(p.x,p.y,C.en,240);if(e){D.tur.slice(0,u.torretas).forEach(([a,b])=>{const[tx,ty]=anch(a,b);disparo(tx,ty,e.x,e.y,{vel:300,col:'#5ce1ff',dmg:(4+(roles.includes('tirador')?1:0))*fz*(1+nst('tor'))})});p.tc=.55/cad;sfx('torretaN',p.x)}}
 if(u.escudo&&!C.sinEscudo)p.shield=Math.min(1,p.shield+dt/(10-u.escudo*2)*postura().esc*(1+nst('esc')));
 if(roles.includes('mecanico')&&p.hp<p.max)p.hp=Math.min(p.max,p.hp+dt*.25)}

function herirCaza(a,d){a.f.hp=Math.max(0,a.f.hp-d);a.inv=.5;C.nums.push({x:a.x,y:a.y-14,v:Math.round(d),life:.6,col:'#ff4d6d'});if(a.f.hp<=0){a.dead=1;boom(a.x,a.y,26);if(OPC.sacudida)C.shake=.25;banner('CAZA PERDIDO · '+nomCaza(a.f.t).toUpperCase());sfx('explosion',a.x);sfx('aliadoCae')}}
function cazas(dt){const p=C.pl,pil=P.trip.filter(c=>c.rol==='piloto'&&!c.herida),bon=1+pil.length*.25+(pil.some(c=>tieneRama(c,'as'))?.25:0),pista=C.combos.some(k=>k.a==='piloto');
 const s0=spr.ship[0],RO=Math.max(s0.width,s0.height)/2+16;
 for(const a of C.ft){const T2=FT[a.f.t];a.inv-=dt;a.cd-=dt;if(pista&&a.f.hp<fmax(a.f)&&C.t%5<dt)a.f.hp++;
  /* los cazas giran en formación alrededor de la nave (repartidos por igual) y disparan desde la órbita */
  const e=near(a.x,a.y,C.en,170,o=>o.x>10&&o.x<CW-10&&o.y>10&&o.y<CH-10),i=C.ft.indexOf(a),an=C.t*.9+i*6.283/C.ft.length,tx=p.x+Math.cos(an)*RO,ty=p.y+Math.sin(an)*RO*.85;
  const dx=tx-a.x,dy=ty-a.y,dd=Math.hypot(dx,dy)||1,v=Math.min(T2.sp*(1+.1*(a.f.nv-1)),dd*3);a.vx+=(dx/dd*v-a.vx)*Math.min(1,dt*5);a.vy+=(dy/dd*v-a.vy)*Math.min(1,dt*5);a.x=Math.max(12,Math.min(CW-12,a.x+a.vx*dt));a.y=Math.max(12,Math.min(CH-12,a.y+a.vy*dt));
  if(T2.heal){if(a.cd<=0&&p.hp<p.max){p.hp=Math.min(p.max,p.hp+a.f.nv*1.5);a.cd=T2.cd;C.nums.push({x:p.x,y:p.y-34,v:a.f.nv,life:.6,col:'#9fffb0'})}}
  else if(e&&a.cd<=0&&Math.hypot(e.x-a.x,e.y-a.y)<150){disparo(a.x,a.y,e.x,e.y,{vel:320,col:T2.col,dmg:(T2.dmg+a.f.nv-1)*bon*(1+nst('caza')),area:T2.area?30:0});a.cd=T2.cd;sfx('caza',a.x)}}
 if(C.ft.some(a=>a.dead))C.ft=C.ft.filter(a=>!a.dead)}

function herirAliado(a,d){if(a.inv>0||a.ko)return;a.hp-=d;a.inv=.5;C.nums.push({x:a.x,y:a.y-16,v:Math.round(d),life:.6,col:'#ff4d6d'});if(a.hp<=0){a.hp=0;a.ko=1;banner(a.c.n.toUpperCase()+' CAE',1.4);sfx('aliadoCae',a.x)}}
function aliados(dt){const p=C.pl,cmb=id=>C.combos.some(k=>k.n===id);
 C.al.forEach((a,i)=>{if(a.ko||a.guion)return;a.inv-=dt;a.ang+=dt*.8;let tx=p.x+Math.cos(a.ang)*34,ty=p.y+Math.sin(a.ang)*22,vk=4;const ox=a.x;
  /* el abordador sale a por lo que se acerque al capitán (sin alejarse más de 120) */
  if(a.rol==='abordador'){const o=near(p.x,p.y,C.en,120);if(o){const d=Math.hypot(o.x-a.x,o.y-a.y)||1;tx=o.x-(o.x-a.x)/d*(o.E.r+4);ty=o.y-(o.y-a.y)/d*(o.E.r+4);vk=3}}
  a.x+=(tx-a.x)*Math.min(1,dt*vk);a.y+=(ty-a.y)*Math.min(1,dt*vk);if(C.sol.length&&Math.hypot(a.x-p.x,a.y-p.y)<120){const q=chocaSol(a,5);if(q)rodea(a,tx,ty,q,60,dt)}a.cd-=dt;
  const R=ROLES[a.rol],c=a.c,her=c.herida?.75:1,alc=R.alc*(tieneRama(c,'franco')?1.6:1),e=cercaVisto(a.x,a.y,alc);a.face=e?(e.x>a.x?1:-1):(a.x>ox?1:-1);
  let dmg=(R.dano+(c.nv-1))*her+(c.rama==='franco'?3:0)/* la legendaria solo toma el alcance de esta rama: con 5 disparos sería demasiado */+(tieneRama(c,'rompe')?6:0)+(cmb('Fuego cruzado')&&(a.rol==='tirador'||a.rol==='artillera')?3:0);if(tieneRama(c,'halcon'))dmg*=1.5;dmg*=(1+(C.cs.mando||0))*moralDano(c);
  if(e&&a.cd<=0){
   if(a.rol==='artillera'){const n=3+(c.rama==='metra'?2:esLeg(c)?1:0)+(cmb('Fuego sostenido')?1:0);for(let q=0;q<n;q++)setTimeout(()=>C&&e&&disparo(a.x+a.face*12,a.y-3,e.x,e.y,{vel:300,col:R.col,dmg}),q*70);a.cd=R.cd}
   else if(a.rol==='abordador'){atacaT(a,'tajo',1);golpe(e,dmg,R.col);if(esLeg(c))for(const o of C.en)if(o!==e&&o.hp>0&&Math.hypot(o.x-e.x,o.y-e.y)<36)golpe(o,dmg*.6,R.col);if(!e.E.jefe){e.x+=(e.x-a.x)*.4;e.y+=(e.y-a.y)*.4}boom(e.x,e.y,5);if(cmb('Carnicero y cirujana'))p.hp=Math.min(p.max,p.hp+1);a.cd=R.cd*(esLeg(c)?.7:1)}
   else if(a.rol==='tirador'){disparo(a.x+a.face*12,a.y-3,e.x,e.y,{vel:480,col:R.col,dmg,perf:3});a.cd=R.cd}
   else{disparo(a.x+a.face*10,a.y-2,e.x,e.y,{vel:290,col:R.col,dmg,area:tieneRama(c,'quimica')?22:0});a.cd=R.cd*(a.rol==='mecanico'&&cmb('Fuego sostenido')?.8:1)}}
  if(a.rol==='mecanico'&&C.t%3<dt)p.hp=Math.min(p.max,p.hp+(tieneRama(c,'soldador')?2:1));
  if(a.rol==='medica'&&C.t%3<dt){for(const o of C.al)if(!o.ko)o.hp=Math.min(o.max,o.hp+2);if(tieneRama(c,'cirujana'))p.hp=Math.min(p.max,p.hp+1)}})}

function enemigos(dt){const p=C.pl,ship=C.ship;
 for(const e of C.en){const E=e.E;e.fl-=dt;e.cd-=dt;e.hitcd-=dt;e.t+=dt;if(e.hp<=0)continue;
  if(e.quema>0){e.quema-=dt;e.qt-=dt;if(e.qt<=0){e.qt=.5;golpe(e,1.5*C.cs.dano,'#ff9a3c');C.fx.push({x:e.x+(Math.random()-.5)*10,y:e.y-8,vx:0,vy:-30,life:.3,col:'#ff9a3c'})}}
  /* objetivo: el más cercano entre jugador, aliados y cazas */
  let tg=p,dmin=Math.hypot(p.x-e.x,p.y-e.y);for(const o of[...C.al.filter(a=>!a.ko&&!a.guion),...C.ft]){const d=Math.hypot(o.x-e.x,o.y-e.y);if(d<dmin*.8){dmin=d;tg=o}}
  if(e.tgFijo)tg=e.tgFijo;
  /* la mitad de los enemigos va a por lo que hay que proteger */
  if(C.prot&&!E.jefe&&(e.aProt??(e.aProt=Math.random()<.5)))tg=C.prot;
  if(e.entra){e.y+=30*dt;if(e.y>(E.nave?70:60))e.entra=0;continue}
  /* aturdido (el pulso de la llave): ni se mueve ni ataca */
  if(e.aturdido>0&&!E.jefe){e.aturdido-=dt;e.vx=e.vy=0;continue}
  /* peleándose con otra facción (el Corazón del Arca): no te hacen caso; los mueve js/arca.js */
  if(C.rina>0&&e.fac&&!E.jefe)continue;
  let ang=Math.atan2(tg.y-e.y,tg.x-e.x),vel=e.sp;const dT=Math.hypot(tg.x-e.x,tg.y-e.y);
  if(C.humo&&!E.jefe&&Math.hypot(e.x-C.humo.x,e.y-C.humo.y)<C.humo.r){vel*=.4;ang+=Math.sin(e.t*5+e.wob)*1.6}
  if(E.ia==='melee'){ang+=Math.sin(C.t*3+e.wob)*.3}
  else if(E.ia==='tirador'){const d=Math.hypot(tg.x-e.x,tg.y-e.y);if(d<E.dist)ang+=Math.PI;else if(d<E.dist+30)vel*=.2;
   if(e.cd<=0&&d<E.dist+120){const n=E.rafaga||1;for(let i=0;i<n;i++)setTimeout(()=>{if(!C||e.hp<=0)return;const[bx,by]=bocaFuego(e,i),q=e.aProt&&C.prot||p;disparoEn(bx,by,q.x,q.y,e.dano,'#ff4d6d',150)},i*140);e.cd=E.cd}}
  else if(E.ia==='kami'){if(e.st===0){if(dT<70){e.st=1;e.tt=.7;sfx('kami',e.x)}}
   else if(e.st===1){vel=0;e.tt-=dt;if((e.t*14|0)%2)e.fl=.05;if(e.tt<=0){e.st=2;e.tt=.8;e.da=ang}}
   else{ang=e.da;vel=250;e.tt-=dt;if(Math.hypot(p.x-e.x,p.y-e.y)<(ship?spr.ship[0].width/(3*ESC_NAVE)+8:16)||e.tt<=0){e.boom=1;e.hp=0;explosion(e.x,e.y,30,6);if(Math.hypot(p.x-e.x,p.y-e.y)<34)herirJugador(e.dano,e.x,e.y)}}}
  else if(E.ia==='cura'){if(dT<E.dist)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
   if(e.cd<=0){e.cd=2.2;atacaT(e,'alza');let n=0;for(const o of C.en)if(o!==e&&o.hp>0&&o.hp<o.max&&!o.E.jefe&&Math.hypot(o.x-e.x,o.y-e.y)<100){o.hp=Math.min(o.max,o.hp+4+C.cfg.sector*2);n++;for(let i=0;i<4;i++)C.fx.push({x:o.x+(Math.random()-.5)*12,y:o.y-6,vx:0,vy:-30,life:.5,col:'#5cff9a'})}
    if(n)sfx('cura',e.x);if(n)for(let i=0;i<24;i++){const a=i/24*6.28;C.fx.push({x:e.x+Math.cos(a)*20,y:e.y+Math.sin(a)*14,vx:Math.cos(a)*90,vy:Math.sin(a)*60,life:.4,col:'#9fffb0'})}}}
  else if(E.ia==='torreta'){vel=0;e.face=p.x>e.x?1:-1;if(e.cd<=0&&dT<300){for(let i=0;i<3;i++)setTimeout(()=>C&&e.hp>0&&disparoEn(e.x,e.y-14,p.x,p.y,e.dano,'#ff4d6d',170),i*120);e.cd=E.cd}}
  else if(E.ia==='minador'){if(e.da===undefined){e.da=Math.atan2(CH/2-e.y+(Math.random()-.5)*120,CW/2-e.x)}ang=e.da;
   if(e.x<-50||e.x>CW+50||e.y<-50||e.y>CH+50){e.da=Math.atan2(CH/2-e.y,CW/2-e.x)+(Math.random()-.5)*.8}
   if(e.cd<=0&&e.x>20&&e.x<CW-20&&e.y>20&&e.y<CH-20){spawnEn('mina',e.x,e.y);e.cd=E.cd;sfx('minaPon',e.x)}}
  else if(E.ia==='mina'){vel=0;if(e.t>14&&!e.eterna){e.hp=0;e.sucked=1;e.boom=1}
   else if(e.t>.6&&Math.hypot(p.x-e.x,p.y-e.y)<(ship?spr.ship[0].width/(3*ESC_NAVE)+12:22)){e.hp=0;e.boom=1;e.sucked=1;boom(e.x,e.y,20);sfx('explosion');herirJugador(e.dano,e.x,e.y)}}
  else if(IA_NUEVAS[E.ia]){[ang,vel]=IA_NUEVAS[E.ia](e,dt,tg,dT,ang,vel)}
  else if(E.ia==='jefe_brasa'){const c=e.t%6.5;
   if(c<3.8){if(dT<130&&e.cd<=0){e.cd=.09;const fx=e.x+e.face*24,fy=e.y+8;disparoEn(fx,fy,tg.x,tg.y,e.dano*.35,'#ff9a3c',150,(Math.random()-.5)*.5,{life:.75})}vel*=dT<90?.2:1}
   else if(c<4.4){vel=0;if(e.tel===undefined)sfx('avCarga',e.x);e.tel=e.tel??ang;e.da=e.tel}else if(c<5.3){if(e.tel!==undefined)sfx('embiste',e.x);ang=e.da;vel=270;e.tel=undefined}else vel*=.3;
   if(e.hp<e.max*.5&&e.t%8<dt&&avInvoca(e))for(let i=0;i<2;i++)spawnEn('pir',e.x+(i?30:-30),e.y)}
  else if(E.ia==='jefe_escarcha'){const fu=e.hp<e.max*.5;if(e.cd<=0){const n=fu?24:16;for(let i=0;i<n;i++)disparoEn(e.x,e.y,e.x+Math.cos(i/n*6.28+e.t),e.y+Math.sin(i/n*6.28+e.t),e.dano*.6,'#8ae8ff',95,0,{frio:1});e.cd=fu?2.6:3.5;sfx('ondaHielo',e.x)}
   if(e.t%6<dt&&avInvoca(e))for(let i=0;i<3;i++)spawnEn('larva',e.x+(i-1)*24,e.y+24)}
  else if(E.ia==='jefe_centinela'){ang=0;vel=0;e.x=CW/2+Math.sin(e.t*.5)*200;e.y=78+Math.sin(e.t*.9)*10;
   const L=e.las||(e.las={t:4,f:0});L.t-=dt;
   if(L.f===0&&L.t<=0){L.f=1;L.t=1.2;sfx('avLaser',e.x)}
   if(L.f===1){if(L.t>.3)L.a=Math.atan2(p.y-e.y,p.x-e.x);if(L.t<=0){L.f=2;L.t=.55;sfx('enRayo',e.x)}}
   else if(L.f===2){const cx=Math.cos(L.a),cy=Math.sin(L.a),px=p.x-e.x,py=p.y-e.y,pr=px*cx+py*cy;if(pr>0&&Math.abs(px*cy-py*cx)<(ship?14:9))herirJugador(e.dano*1.5,p.x,p.y);if(L.t<=0){L.f=0;L.t=e.hp<e.max*.5?3:4.5}}
   if(e.cd<=0&&L.f===0){for(let i=-1;i<=1;i++)disparoEn(e.x,e.y+30,p.x,p.y,e.dano*.6,'#5ce1ff',170,i*.2);e.cd=1.8}
   if(e.t%7<dt){sfx('minaPon',e.x);spawnEn('mina',e.x-30,e.y+20);spawnEn('mina',e.x+30,e.y+20);if(e.hp<e.max*.5)spawnEn('kami',e.x,e.y+30)}}
  else if(E.ia==='jefe_ojo'){vel*=1;if(e.t%5>=4.4&&e.t%5-dt<4.4)sfx('avCarga',e.x);if(e.t%5<.6){if(e.t%5<dt)sfx('embiste',e.x);vel*=4.5}if(e.cd<=0){for(let i=0;i<14;i++)disparoEn(e.x,e.y,e.x+Math.cos(i/14*6.28),e.y+Math.sin(i/14*6.28),e.dano*.7,'#ff4d6d',120);e.cd=3.2;sfx('onda',e.x)}if(e.hp<e.max*.5&&e.t%7<dt&&avInvoca(e)){for(let i=0;i<3;i++)spawnEn('pir',e.x+(i-1)*20,e.y+20)}}
  else if(E.ia==='jefe_reina'){if(e.cd<=0){for(let i=-2;i<=2;i++)disparoEn(e.x,e.y,p.x,p.y,e.dano*.6,'#9fff6a',130,i*.18);e.cd=e.hp<e.max*.5?2.2:3.3}if(e.t%5.5<dt&&avInvoca(e)){for(let i=0;i<3;i++)spawnEn('bug',e.x+(i-1)*24,e.y+20)}}
  else if(E.ia==='jefe_acor'){ang=0;vel=0;e.x=CW/2+Math.sin(e.t*.4)*180;e.y=84+Math.sin(e.t*.7)*10;
   if(e.cd<=0){if((e.t|0)%10<5){for(let i=-2;i<=2;i++)disparoEn(e.x,e.y+38,p.x,p.y,e.dano*.6,'#ff9a3c',160,i*.14)}else{for(let i=0;i<18;i++)disparoEn(e.x,e.y+20,e.x+Math.cos(i/18*6.28),e.y+20+Math.sin(i/18*6.28),e.dano*.6,'#ff4d6d',110)}e.cd=e.hp<e.max*.5?1.3:2}
   if(e.t%6<dt&&avInvoca(e))for(let i=0;i<2;i++)spawnEn(Math.random()<.5?'caza':'caza2',e.x+(i?62:-62),e.y+38)}
  if(e.huye)[ang,vel]=huida(e,dt);
  if(e.frenado>0){e.frenado-=dt;vel*=.4}
  e.vx=Math.cos(ang)*vel;e.vy=Math.sin(ang)*vel;e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.vx)e.face=e.vx>0?1:-1;
  /* las naves que disparan giran la proa hacia su blanco poco a poco (máx. 2,2 rad/s) */
  if(E.nave&&E.ia==='tirador'&&!E.jefe){const obj=Math.atan2(p.y-e.y,p.x-e.x);if(e.mira===undefined)e.mira=obj;let da=((obj-e.mira+Math.PI*3)%(Math.PI*2))-Math.PI;e.mira+=Math.max(-2.2*dt,Math.min(2.2*dt,da))}
  if(!E.jefe&&!E.fija)for(const o of C.en)if(o!==e&&!o.E.jefe){const d=Math.hypot(o.x-e.x,o.y-e.y);if(d<16&&d>0){e.x-=(o.x-e.x)/d*.8;e.y-=(o.y-e.y)/d*.8}}
  if(C.sol.length)chocaEnemigo(e,tg,dt);
  amagaT(e,Math.hypot(tg.x-e.x,tg.y-e.y),tg.x);
  /* contacto */
  if(e.hitcd<=0&&E.ia!=='mina'&&E.ia!=='kami'&&!e.bajo&&e.dano>0){const rr=E.r*.8;
   if(Math.hypot(e.x-p.x,e.y-p.y)<(ship?spr.ship[0].width/(3*ESC_NAVE):12)+rr*.5){const mo=ship&&C.d.id==='morsa';herirJugador(e.dano*(mo?.5:1),e.x,e.y);e.hitcd=.8;if(ship&&!E.jefe&&E.ia==='melee'){e.hp-=4}if(mo)golpe(e,(E.jefe?6:12)+P.nave.up.blindaje*3,'#ffd34d')}
   else if(C.prot&&e.aProt&&Math.hypot(e.x-C.prot.x,e.y-C.prot.y)<rr+C.prot.r){hiereProt(e.dano);e.hitcd=.8}
   else{for(const a of C.al)if(!a.ko&&!a.guion&&Math.hypot(a.x-e.x,a.y-e.y)<rr+8){herirAliado(a,e.dano);e.hitcd=.8;break}
    for(const f of C.ft)if(f.inv<=0&&Math.hypot(f.x-e.x,f.y-e.y)<rr+6){herirCaza(f,e.dano*.6);golpe(e,3);e.hitcd=.8;break}}}}}

/* subida de nivel: tres cartas (js/cartas.js) y, si un arma llega a rango III, su rama */
function abrirSubidaNivel(){C.estado='nivel';C.nivPend--;sfx('nivel');if(C.ship){abrirSubidaNave();return}const Cf=C,fin=()=>{if(C!==Cf)return;C.cs=statsCap(P);C.estado='jugando';alEsc=pausaCombate};
 mostrarSubida(cartasNivel(),c=>{const a=aplicarCarta(c);if(a)elegirRama(a,fin);else fin()},{otra:cartasNivel})}

function terminar(victoria){if(!C||C.estado==='fin')return;C.estado='fin';
 if(victoria&&C.cfg.premio)for(const k in C.cfg.premio)C.botin[k]=(C.botin[k]||0)+C.cfg.premio[k];
 const r={victoria,botin:C.botin,kills:C.kills,cfg:C.cfg,heridos:[],subidas:[],cazasPerdidos:0,mision:C.mis&&C.mis.est==='hecha'?{n:OBJETIVOS[C.mis.k].n,premio:C.mis.premio}:null,cuotas:C.cuotas||0};
 if(victoria){for(const d of C.dr)recoger(d);C.dr=[];/* en los planetas siempre hay un artefacto */if(C.cfg.botin==='cristal'&&!C.cfg.jefe&&!C.cfg.guion)C.botin.artefactos++}
 if(C.ship){P.nave.casco=Math.max(0,Math.round(C.pl.hp))}else{P.cap.vida=Math.max(0,Math.round(C.pl.hp))}
 if(victoria){if(C.d.id==='fortuna')r.botin.cr=Math.round(r.botin.cr*(PORTAL&&Math.random()<.5?1.3:.85));
  if(C.cfg.jefe&&ENEM[C.cfg.jefe])r.trofeos=ganaTrofeos(ENEM[C.cfg.jefe].lug?1:3);
  dar(P,{cr:r.botin.cr,repuestos:r.botin.repuestos,artefactos:r.botin.artefactos});
  P.stats.combates++;P.stats.kills+=C.kills;if(C.cfg.jefe)P.stats.jefes++;
  const enf=P.nave.salas.enfermeria,cura=[.2,.3,1][enf]+(CAPITANES[P.cap.id].bonus.curaSalto?.2:0);P.cap.vida=Math.min(statsCap(P).vidaMax,P.cap.vida+Math.round(statsCap(P).vidaMax*cura));
  const medica=C.al.some(a=>a.rol==='medica'&&!a.ko);
  for(const a of C.al){if(a.ko&&!a.c.invitado){if(!(medica||enf>=2)&&Math.random()<.5&&!a.c.herida){a.c.herida=1;r.heridos.push(a.c.n)}}}
  for(const c of P.trip){c.xp+=C.al.some(a=>a.c===c)?2:1;if(c.xp>=xpNivel(c.nv)&&c.nv<5){c.xp=0;c.nv++;r.subidas.push(c.n+' sube a nivel '+c.nv)}if(medica||enf>=2)c.herida=0;c.moral=Math.min(100,c.moral+4)}
  if(C.cfg.tipo==='mercante'){cambiaRep(P,'mercantes',-6);cambiaRep(P,'armada',-3);if(P.nave.up.garfio)dar(P,{repuestos:15})}
  if(C.cfg.tipo==='base'){cambiaRep(P,'piratas',-10);cambiaRep(P,'armada',5);cambiaRep(P,'mercantes',4)}}
 logrosCombate(victoria,C.cfg.jefe,C.pl.hp/C.pl.max);anotarEquipo();guardarLegado();
 if(!C.cfg.guion&&(victoria||!C.muerte))sfx(victoria?(C.cfg.jefe?'victoriaJ':'victoria'):'derrota');
 const f=C.fin;setTimeout(()=>{C=null;f(r)},victoria?200:900)}

/* ---------- dibujo ---------- */
function dibujaCombate(g){const p=C.pl,ship=C.ship,cfg=C.cfg;if(COLA_T.length)pasoColaT();g.save();if(IMPACTO.x||IMPACTO.y)g.translate(IMPACTO.x,IMPACTO.y);if(C.shake>0&&OPC.sacudida)g.translate((Math.random()-.5)*7|0,(Math.random()-.5)*7|0);const FN=fondo(C.fondoK);g.drawImage(FN,0,0);
 if(ship)for(const s of STARS){const x=((s.x-C.t*3*s.z)%W+W)%W;const z=s.z===3?1.34:s.z===2?1:.67;g.fillStyle=s.z===3?'#ffffff':s.z===2?'#8f86a8':'#4a4260';g.fillRect(x,(s.y+C.t*1.5*s.z)%H,z,z)}
 if(ZM!==1)g.scale(ZM,ZM);
 for(const c of C.calcos||[]){const d=C.t-c.t,s=calcoArte(c.r,c.v);g.globalAlpha=limT((34-d)/6)*limT(d/.15)*.85;g.drawImage(s,c.x-s.width/2,c.y-s.height/2)}g.globalAlpha=1;
 if(FN._gr)grietasT(g,cfg.geiser);
 if(C.gey&&C.gey.t>.4&&(C.t*10|0)%2){aroT(g,C.gey.x,C.gey.y,40,26,'#ff7ab6',2)}
 if(cfg.modo==='A'){const blink=(C.t*2|0)%2;g.fillStyle=blink?acentoDe()[0]:'#2b2438';if(!cfg.guion)for(const[X,Y]of LOCKS){X===CW/2?(g.fillRect(X-36,Y-2,4,4),g.fillRect(X+32,Y-2,4,4)):(g.fillRect(X-2,Y-36,4,4),g.fillRect(X-2,Y+32,4,4))}
  if(C.puerta&&!cfg.guion){const X=CW/2,Y=18,b=(C.t*4|0)%2;g.fillStyle='#05061a';g.fillRect(X-26,Y-7,52,14);g.fillStyle=b?'#5cff9a':'#2a8a5a';g.fillRect(X-36,Y-2,4,4);g.fillRect(X+32,Y-2,4,4);
   const ay=46+Math.sin(C.t*6)*3;for(let i=0;i<9;i++){g.fillStyle=OUT;g.fillRect(X-i-1,ay+i-1,2*i+3,3);}for(let i=0;i<9;i++){g.fillStyle=i<2?'#ffffff':'#5cff9a';g.fillRect(X-i,ay+i,2*i+1,1)}g.fillStyle='#5cff9a';g.fillRect(X-3,ay+9,7,9)}
  if(C.vapor){const V=C.vapor;g.fillStyle='#14172a';g.fillRect(V.x-8,V.y-3,16,6);g.fillStyle='#4a5278';g.fillRect(V.x-7,V.y-2,14,1);if(V.t>1.4&&(C.t*8|0)%2){aroT(g,V.x,V.y,32,20,'#ffb52e',2)}}
  if(C.brecha){const[X,Y]=C.brecha.L,hz=X===CW/2;g.fillStyle=(C.t*12|0)%2?'#ffffff':'#05061a';hz?g.fillRect(X-26,Y-7,52,14):g.fillRect(X-7,Y-26,14,52)}
  const o=C.obj;if(o){g.drawImage(prop.cons,o.x-13,o.y-10);barraT(g,o.x,o.y-20,30,o.done?1:o.p,o.done?'#5cff9a':'#5ce1ff',4);
   if(!o.done&&(C.t*3|0)%2){aroT(g,o.x,o.y+20,30,14,'#5ce1ff',1.6)}}}
 if(C.memb.length)dibujaMembranas(g);dibujaMisionSuelo(g);if(ship)dibujaPostura(g);dibujaSueloNuevos(g);dibujaBrasas(g);
 for(const m of C.minas){const X=m.x|0,Y=m.y|0;if(m.imanta){/* la que atrae: un aro que se cierra sobre ella */const q=1-(C.t*1.3+X*.07)%1;g.globalAlpha=.45*(1-q*.7);g.strokeStyle='#ff8a9a';g.lineWidth=.7;g.beginPath();g.ellipse(X,Y,6+q*22,4+q*14,0,0,6.283);g.stroke();g.globalAlpha=1}g.fillStyle=OUT;g.fillRect(X-4,Y-3,9,7);g.fillStyle='#4a3e54';g.fillRect(X-3,Y-2,7,5);g.fillStyle='#8a7a98';g.fillRect(X-3,Y-2,7,1);g.fillStyle=m.t>.5&&(C.t*5|0)%2?'#ff4d6d':'#5a1a28';g.fillRect(X-1,Y-1,3,2)}
 if(C.humo){const h=C.humo,a=Math.min(1,h.t);/* bocanadas: sombra abajo y luz arriba, más densas en el centro */const[c1,c2,c3]=h.dano?['#3f5a48','#5e7a64','#8fb09a']:['#4a5068','#6a7088','#9aa0b8'];
  for(const[c,dy,k,al]of[[c1,3,1,.3],[c2,0,.84,.26],[c3,-3.4,.46,.24]]){g.fillStyle=c;g.globalAlpha=al*a;for(let i=0;i<16;i++){const an=i*2.4+C.t*.22,r=h.r*.8*Math.sqrt((i+.3)/16),s=(h.r*(.36-i*.006)+Math.sin(C.t*1.3+i*1.7)*2)*k;g.beginPath();g.ellipse(h.x+Math.cos(an)*r,h.y+Math.sin(an)*r*.7+dy,s,s*.72,0,0,6.283);g.fill()}}g.globalAlpha=1}
 /* quién es quién se lee en el suelo: el capitán con aro blanco, los suyos con el color de su oficio y los de élite en dorado */
 if(!ship){for(const e of C.en)if(e.elite&&!e.bajo)aroT(g,e.x,e.y+PIES_T-1,e.E.r+5,(e.E.r+5)*.4,'#ffb52e',2);for(const a of C.al)if(!a.ko&&!a.guion)aroT(g,a.x,a.y+PIES_T-1,14,5.4,ROLES[a.rol]?ROLES[a.rol].col:'#ffffff',2,.35,2.79);if(!C.muerte)aroT(g,p.x,p.y+PIES_T-1,18,7,'#ffffff',2.2)}
 else for(const e of C.en)if(e.elite){const R=e.E.r+7;aroT(g,e.x,e.y,R,R,'#ffb52e',2,C.t*2,C.t*2+4.6)}
 for(const r of C.rocks){const F=filoT(r.r,'#b3a8cc',2);g.drawImage(F,(r.x-r.r.width/2|0)-M_FILO,(r.y-r.r.height/2|0)-M_FILO)}
 dibujaBotin(g);dibujaCaidos(g);if(C.muerte&&!ship)capCaido(g,1);
 const ents=[...C.sol.map(s=>({sol:s,o:{y:s.y-2}})),...C.en.map(e=>({o:e,k:e.sk||e.k,fl:e.fl>0,an:!e.E.nave,fx:!e.E.nave&&(!e.E.jefe||e.E.lug)&&!e.E.fija,rot:e.E.nave&&!e.E.jefe,fly:e.E.vuela||e.E.nave})),...C.al.map(a=>({o:a,k:a.k,an:!a.ko,fx:1,ko:a.ko,fl:a.inv>0&&(C.t*12|0)%3===0})),...C.ft.map(a=>({o:a,k:a.k,fl:a.inv>0&&(C.t*12|0)%3===0,rot:1,ft:1})),...(C.muerte?[]:[{o:p,k:ship?'ship':'cap',fl:p.inv>0&&(C.t*12|0)%3===0,pl:1,fx:!ship,an:!ship}])].sort((a,b)=>a.o.y-b.o.y);
 for(const it of ents){if(it.sol){dibujaSolido(g,it.sol);continue}const o=it.o,moving=it.pl?p.mv:(o.guion?o.mv:1),fr=it.an&&moving?((C.t*7+o.x*.05|0)&1):0,suave=it.fl&&(OPC.calma||o.E&&(o.E.jefe||o.E.r>=15||o.elite)),s=(it.fl&&!suave?flash:spr)[it.k][fr],sf=suave?flash[it.k][fr]:null,X=o.x-s.width/2|0,Y=(o.y-s.height/2|0)-(fr&&it.fx?1:0);
  g.globalAlpha=o.alfa??(o.E&&o.E.trans||1);
  let Y1=Y;const pie=!ship&&!it.ko&&!it.rot;if(!pie&&!ship)sombraT(g,o.x,(o.y+s.height/2|0)+3,s.width*.7);
  if(it.pl&&ship){g.save();if(C.oculta>0)g.globalAlpha=.4;g.translate(o.x|0,o.y|0);g.rotate((p.ang??-Math.PI/2)+Math.PI/2);const X0=-s.width/2|0,Y0=-s.height/2|0;
   const E=ESC_NAVE,mo=P.nave.up.motor,fl=(8+mo*3+((C.t*30|0)%3)*2)*E*postura().llama*(p.dash?2.2:1),LL=mo>=3||(conPosturas()&&posturaK()==='huida')?['#2fa2ff','#8fe0ff','#ffffff']:['#ff7a1e','#ffd91a','#ffffff'];for(const[ex,ey]of C.engs)llamaT(g,X0+(ex+1)*E,Y0+(ey+9)*E-2*E,2.1*E,fl,LL);
   {const f=filoT(s,'#ffffff',2.4);g.drawImage(f,X0-M_FILO,Y0-M_FILO)}if(sf){g.globalAlpha=.3;g.drawImage(sf,X0,Y0)}g.restore()}
  if(it.ko){g.save();g.globalAlpha=.55;g.translate(o.x|0,o.y|0);g.rotate(Math.PI/2);g.drawImage(s,-s.width/2|0,-s.height/2|0);g.restore();continue}
  else if(it.rot){g.save();g.translate(o.x|0,o.y|0);g.rotate((o.mira??Math.atan2(o.vy||0,o.vx||0))+(it.ft?Math.PI/2:-Math.PI/2));{const f=ship?filoT(s,it.ft?'#7fe3ff':'#b3a8cc',2):s,m=ship?M_FILO:0;g.drawImage(f,(-s.width/2|0)-m,(-s.height/2|0)-m)}if(sf){g.globalAlpha=.3;g.drawImage(sf,-s.width/2|0,-s.height/2|0)}g.restore()}
  else if(pie)Y1=figuraEnT(g,it);
  else if(it.fx&&o.face<0){g.save();g.translate(X+s.width,Y);g.scale(-1,1);g.drawImage(s,0,0);if(sf){g.globalAlpha=.3;g.drawImage(sf,0,0)}g.restore()}else if(!(it.pl&&ship)){if(ship)g.drawImage(filoT(s,'#b3a8cc',2),X-M_FILO,Y-M_FILO);else g.drawImage(s,X,Y);if(sf){const a0=g.globalAlpha;g.globalAlpha=.3;g.drawImage(sf,X,Y);g.globalAlpha=a0}}
  if(o.elite){const y=Y1-9;g.fillStyle=TINTA_N;g.beginPath();g.moveTo(o.x-7,y-5);g.lineTo(o.x-3,y-2.4);g.lineTo(o.x,y-7);g.lineTo(o.x+3,y-2.4);g.lineTo(o.x+7,y-5);g.lineTo(o.x+5.8,y+3);g.lineTo(o.x-5.8,y+3);g.fill();g.fillStyle='#ffb52e';g.beginPath();g.moveTo(o.x-5.2,y-2.2);g.lineTo(o.x-2.6,y-.4);g.lineTo(o.x,y-4.4);g.lineTo(o.x+2.6,y-.4);g.lineTo(o.x+5.2,y-2.2);g.lineTo(o.x+4.4,y+1.7);g.lineTo(o.x-4.4,y+1.7);g.fill()}
  if(o.max&&!it.pl&&!o.E?.jefe&&o.hp<o.max&&!it.ft)barraT(g,o.x,Y1-5,Math.min(30,s.width-10),o.hp/o.max,o.c?'#6ce39a':'#ff8a2a');
  if(it.pl&&ship&&C.burbuja>0){C.burbuja-=1/60;const Rr=Math.max(s.width,s.height)/2+8,al=Math.max(0,C.burbuja/.45);g.globalAlpha=al;aroT(g,o.x,o.y,Rr,Rr*.92,'#7fe3ff',3);g.fillStyle='#7fe3ff';g.globalAlpha=.16*al;g.beginPath();g.ellipse(o.x,o.y,Rr,Rr*.92,0,0,6.283);g.fill();g.globalAlpha=1}
  if(it.pl&&ship&&p.shield>0){const Rr=Math.max(s.width,s.height)/2+7,ll=p.shield>=1;aroT(g,o.x,o.y,Rr,Rr,ll?'#5ce1ff':'#2a6a88',ll?2.2:1.6,C.t*.6,C.t*.6+6.283*Math.min(1,p.shield))}}
 g.globalAlpha=1;
 /* mascota y armas en órbita */
 if(C.loro){const L=C.loro,s=icono('loro');g.save();g.translate(L.x|0,L.y|0);if(L.face<0)g.scale(-1,1);g.drawImage(s,-8,-9+((C.t*8|0)%2),16,17);g.restore()}
 if(!ship)p.armas.forEach((w,wi)=>{if(ARMAS[w.a.id].tipo!=='orbita')return;const A=armaStat(w.a);const n=A.n2+(w.a.t>=3?1:0),R=A.alc*C.cs.alcance;for(let i=0;i<n;i++){const a=C.t*4.2+i*6.283/n+wi,bx=p.x+Math.cos(a)*R,by=p.y-4+Math.sin(a)*R*.8;
   g.save();g.translate(bx|0,by|0);g.rotate(C.t*14);g.fillStyle=OUT;g.fillRect(-5,-1.5,10,3);g.fillRect(-1.5,-5,3,10);g.fillStyle='#dfe4f3';g.fillRect(-4,-.5,8,1);g.fillRect(-.5,-4,1,8);g.fillStyle='#ffd34d';g.fillRect(-1,-1,2,2);g.restore()}});
 for(const b of C.bl)if(b.boom){const s=icono('hach');g.save();g.translate(b.x|0,b.y|0);g.rotate(b.rot);const q=b.rad?28:16;g.drawImage(s,-q/2,-q/2,q,q);g.restore()}
 /* avisos de los lugartenientes */
 for(const e of C.en){if(e.tel!==undefined){g.strokeStyle=(C.t*12|0)%2?'#ff2f55':'#7a1a2a';g.lineWidth=2.4;g.setLineDash([9,6]);g.beginPath();g.moveTo(e.x+Math.cos(e.tel)*20,e.y+Math.sin(e.tel)*20);g.lineTo(e.x+Math.cos(e.tel)*220,e.y+Math.sin(e.tel)*220);g.stroke();g.setLineDash([])}
  const L=e.las;if(L&&L.f>=1){const cx=Math.cos(L.a),cy=Math.sin(L.a);if(L.f===1){if((C.t*14|0)%2){g.fillStyle='#ff4d6d';for(let r=24;r<700;r+=4)g.fillRect(e.x+cx*r,e.y+cy*r,1,1)}}
   else{for(const[w,c]of[[13,TINTA_N],[9,'#ff2f55'],[4,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(e.x+cx*20,e.y+cy*20);g.lineTo(e.x+cx*700,e.y+cy*700);g.stroke()}}}}
 dibujaArmas2(g);dibujaDormidos(g);
 g.globalCompositeOperation='lighter';dibujaArmas2Luz(g);
 for(const q of C.pulsos){if(q.espera>0)continue;g.globalAlpha=limT((1-q.r/q.max)*2.2);aroT(g,q.x,q.y,q.r,q.r*.8,q.col,4*(1-q.r/q.max)+1.4);g.globalAlpha=1}
 dibujaHabNave(g);dibujaMisionAire(g);dibujaAireNuevos(g);dibujaCaida(g);dibujaMuerte(g);
 g.globalCompositeOperation='source-over';dibujaEfectosT(g);dibujaRayosT(g);
 for(const b of C.bl)if(b.tira){const n=Math.hypot(b.x-C.pl.x,b.y-C.pl.y)/4|0;g.fillStyle='#8a8f98';for(let i=1;i<n;i+=2)g.fillRect(C.pl.x+(b.x-C.pl.x)*i/n-.5,C.pl.y-4+(b.y-C.pl.y+4)*i/n-.5,1,1)}
 dibujaBalasProp(g);
 dibujaBalasEn(g);
 dibujaNumerosT(g);if(!ship&&!C.muerte&&!cfg.guion&&!C.grito)flechaT(g,p);
 if(ZM!==1)g.scale(1/ZM,1/ZM);pintaVinetaT(g);if(ZM!==1)g.scale(ZM,ZM);dibujaGrito(g);
 if(C.trans>0){g.fillStyle='#05061a';g.globalAlpha=Math.max(0,1-Math.abs(C.trans-.3)/.3);g.fillRect(0,0,CW,CH);g.globalAlpha=1}
 g.restore()}
