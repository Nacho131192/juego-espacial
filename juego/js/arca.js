/* La Sombra del Leviatán: el Arca (docs/campana-arca.md)
   La campaña final. Con los tres fragmentos, la carta vuelve a ser una llave entera: abre puertas precursoras en el mapa
   (gastando cargas) y, en combate, lanza el pulso de la llave (botón propio, tecla Q). Todos los que querían la carta
   convergen: la Armada de Hask (sector 1), Ojo Rojo y el Comprador (sector 2) y todos a la vez (sector 3).
   Fase 1: el sector 1, la Antesala. Fase 2: el sector 2, los Anillos. Los dibujos salen del catálogo de la fase 0 (herramientas/arca/), elegidos por
   Nacho, con la paleta obsidiana y oro. */

/* ---------- colores: paleta «obsidiana y oro» del catálogo ---------- */
const K1='#1c1a22',K2='#141218',K3='#2a2630',K4='#3a3442',KO='#e0b84a',KO2='#a8842e',KO3='#c9a24a',KL='#ffd86a',KB='#fff4d0';
const AA1='#5a6470',AA2='#3e4650',AA3='#2a3038',AAO='#c9a227';
const CN1='#18161c',CN2='#24222a',CN3='#34303c',CNO='#e0b84a';
/* los colores de los tres fragmentos (no cambian con la paleta) */
const COL_FRAG={zumbido:'#7dff9a',reflejo:'#7ddcf7',eco:'#7fe3ff'},NOM_FRAG_A={zumbido:'Zumbido',reflejo:'Reflejo',eco:'Eco'};
const REG_ARC=[];
function registrarArc(){for(const f of REG_ARC)f()}

/* ---------- piezas comunes de los dibujos ---------- */
const anilloK=(cx,cy,rx,ry,w,col,a0=0,a1=360)=>{const L=[],n=Math.max(8,Math.round((a1-a0)/15));for(let i=0;i<n;i++){const t0=(a0+(a1-a0)*i/n)*Math.PI/180,t1=(a0+(a1-a0)*(i+1)/n)*Math.PI/180;
 L.push(['l',cx+Math.cos(t0)*rx,cy+Math.sin(t0)*ry,cx+Math.cos(t1)*rx,cy+Math.sin(t1)*ry,w,col])}return L};
const luzK=(x,y,r=1.4,col=KL)=>[['e',x,y,r,r,col,{glow:1}],['e',x,y,r*.45,r*.45,'#ffffff',{glow:1}]];
const glifoK=(x,y,w=3,h=4,col=KO)=>[['r',x,y,w,h,col],['r',x+w/2-.4,y+.8,.8,h-1.6,K2]];
const marcaC=(x,y,s=2.4)=>[['e',x-s/2,y,.9,.9,'#ffd86a',{glow:1}],['e',x+s/2,y,.9,.9,'#ffd86a',{glow:1}]];
const sinPanuelo=P=>P.filter(p=>!p.includes('#a8283e')&&!p.includes('#7a1a2a'));
const soldadoA=f=>RE(sinPanuelo(sinEspada(PIR(f))),{'#c8324e':AA1,'#a8283e':AA2,'#e6e0d0':'#8a929e','#7a5034':AA2,'#3a2c44':AA3});
const gorraA=(x,y)=>[['r',x-4.4,y,8.8,2.2,AA2],['r',x-3.6,y-2.4,7.2,2.6,AA1],['r',x-4.4,y+1.4,8.8,.8,AAO]];

/* ---------- los dibujos elegidos del catálogo (herramientas/arca/disenos.js) ---------- */
/* vigia B (26×34) */
const VIGIA=f=>[
  ['e',13,32,7,1.6,'#0a0806'],['p',[9,8,17,8,19,14,17,26,9,26,7,14],K1,{g:'c'}],['p',[13,8,17,8,19,14,17,26,13,26],K2,{g:'c'}],
  ['p',[7,14,2,11-f,4,18],KO2],['p',[19,14,24,11-f,22,18],KO],['p',[10,26,13,30,16,26],K3],...luzK(13,29,.8),
  ...anilloK(13,15,7,2.4,.9,KO2,180,360),['e',13,15,3.4,3.4,K3],...luzK(13,15,2.2),...anilloK(13,15,7,2.4,.9,KO,0,180),
  ...DT([['l',9,8,7,14,.5,KO3,.9],['r',11,10,4,.5,KB,.7]])];
/* mano B (28×28) */
const GARRA=f=>[
  ['e',14,26,8,1.6,'#0a0806'],...anilloK(14,13,11,11,1.4,KO2,0,360),...anilloK(14,13,11,11,.6,KO,200+f*20,320+f*20),
  ...[0,1,2].map(i=>{const a=i*2.094-1.57+f*.1,x=14+Math.cos(a)*9,y=13+Math.sin(a)*9;return['p',[x,y,14+Math.cos(a+.3)*3,13+Math.sin(a+.3)*3,14+Math.cos(a-.3)*3,13+Math.sin(a-.3)*3],i?K1:K3]}),
  ['e',14,13,3,3,K2],...luzK(14,13,2)];
/* sello A (24×40) */
const SELLOP=f=>[
  ['e',12,38,10,2.4,'#0a0806'],['r',4,33,16,5,K3],['p',[7,8,17,8,18,34,6,34],K1,{g:'o'}],['p',[12,8,17,8,18,34,12,34],K2,{g:'o'}],['p',[7,8,12,1,17,8],KO,{g:'o'}],
  ...[0,1,2,3].map(i=>glifoK(10,12+i*5.4,4,3.4,i%2?KO2:KO)).flat(),...luzK(12,5,1.6+f*.4),...anilloK(12,5,6+f,2,.5,KL,180,360),
  ...DT([['l',7,8,6,34,.5,KO3,.9],['l',12,1,7,8,.5,KB,.9]])];
/* granadero B (32×35) */
const GRANADEROP=f=>[
  ...anilloK(6,16,4,8,1.2,KO2,90,270),...soldadoA(f),['r',10.5,4,5,2.4,AA2],['r',10,5.8,6,.8,AAO],['r',3,12,5,10,K1],...anilloK(6,16,4,8,1.2,KO,270,450),...luzK(5.5,16,1.2),
  ['r',19,17,8,2.4,AA3],...luzK(27,18.2,1,KL)];
/* heraldom B (20×20) */
const HERALDOM=f=>[
  ...anilloK(10,10,9,9,1.6,KO2,0,360),...anilloK(10,10,9,9,.7,KO,f*40,f*40+140),['e',10,10,4.4,4.4,K1],['e',10,10,3,3,K3],...luzK(10,10,1.6)];
/* orbe A (22×22) */
const ORBE=f=>[
  ...anilloK(11,11,10,3.4,1,KO2,180,360),['e',11,11,7,7,K1],['e',10,10,5,5,K3],...luzK(11,11,1.8+f*.5),...anilloK(11,11,10,3.4,1,KO,0,180),...anilloK(11,11,3.4,10,.8,KO3,270,450),
  ...DT([['l',7,7,9,6,.5,KB,.8]])];
/* fragata A (40×48) */
const FRAGLUZ=f=>[
  ...[12,24].flatMap(x=>[['r',x,0,5,5,AA3],['r',x+1,.4,3,2,'#9fd8ff',{glow:1}]]),['p',[6,5,34,5,38,20,26,36,14,36,2,20],AA1,{g:'h'}],['p',[20,5,34,5,38,20,26,36,20,36],AA2,{g:'h'}],
  ['r',17,10,6,32,KO2],['r',18,10,4,32,K1],['r',16,40,8,4,KO],...luzK(20,44,f?2.2:1.2),['r',6,18,9,1.4,AAO],['r',25,18,9,1.4,AAO],...DT([['l',6,5,2,20,.5,'#8a96a6',.95],['l',18,12,18,40,.5,KO,.8]])];
/* heraldo B (48×60) */
const HERALDO=f=>[
  ['e',24,58,15,2.4,'#0a0806'],['l',19,44,16+f,57,2.6,K3],['l',29,44,32-f,57,2.6,K3],['p',[16,18,32,18,30,46,18,46],K1,{g:'m'}],['p',[24,18,32,18,30,46,24,46],K2,{g:'m'}],
  ['e',24,10,7,7,K3],...luzK(24,10,2.8),...anilloK(24,10,8,8,.6,KO,200,340),
  ...[[-1,20],[1,20],[-1,32],[1,32]].flatMap(([s,y],i)=>{const x=24+s*10,ex=24+s*19,ey=y-6+(i>1?10:0);return[['l',x,y,ex,ey,2,K3],...anilloK(ex,ey,4.4,4.4,1.2,i%2?KO:KO2,0,360),...luzK(ex,ey,1)]}),
  ['r',17,28,14,1.4,KO],...glifoK(22,34,4,6),...DT([['l',16,18,18,46,.5,KO3,.9]])];
/* insignia B (60×90) */
const INSIGNIAH=f=>[
  ...[16,26,34,42].map(x=>['r',x,0,5,6,AA3]),['p',[10,6,50,6,56,26,50,60,36,72,24,72,10,60,4,26],AA1,{g:'h'}],['p',[30,6,50,6,56,26,50,60,36,72,30,72],AA2,{g:'h'}],
  ['r',26,40,8,46,KO2],['r',27,40,6,46,K1],['p',[25,86,30,90,35,86],KO],...luzK(30,84,f?2.4:1.4),...[0,1,2].map(i=>['r',24,46+i*12,12,1.4,KO]),
  ['r',22,12,16,20,AA3],['r',24,14,12,3,AAO],...[0,1,2].flatMap(i=>[['r',5,24+i*10,5,4,AA3],['r',50,24+i*10,5,4,AA3]]),...DT([['l',10,6,4,26,.6,'#8a96a6',.95]])];
/* puerta B (30×30) */
const ICO_PUERTA=()=>[...anilloK(15,15,11,11,2.4,KO2),...anilloK(15,15,11,11,1,KO),['r',12,12,6,7,K1],['r',13.4,9,3.2,4,KO2],...luzK(15,15.4,1.2)];
/* control B (30×30) */
const ICO_CONTROL=()=>[['p',[15,28,26,12,24,4,6,4,4,12],AA1],['p',[15,28,24,4,15,4],AA2],['r',8,10,14,1.4,AAO],['e',15,24,2,2,'#9fd8ff',{glow:1}]];
/* cerradura B (30×30) */
const ICO_CERRADURA=()=>[['e',15,15,12,12,KO2],['e',15,15,10,10,K1],...[['#7dff9a',-90],['#7ddcf7',30],['#7fe3ff',150]].map(([c,a])=>['e',15+Math.cos(a*Math.PI/180)*6,15+Math.sin(a*Math.PI/180)*6,2,2,c,{glow:1}]),['e',15,15,2,2,KO]];

/* =====================================================================================
   La campaña: datos, la llave (cargas y puertas), los controles de la Armada y el perseguidor
   ===================================================================================== */
Object.assign(TIPOS,{control:{n:'Control de la Armada',t:'CONTROL',col:'#c9a227',d:'La flota de Hask bloquea el paso. Pagar, luchar o abrirse paso con una carga de la llave.'}});
/* las cargas de la llave: empiezas con una, ganas una por lugarteniente vencido y por control superado a la fuerza; tres como máximo */
const LLAVE_MAX=3;
const llave=()=>P?(P.llave??(P.llave=1)):0;
function cambiaLlave(v){if(P)P.llave=Math.max(0,Math.min(LLAVE_MAX,llave()+v))}
/* las puertas precursoras: rutas cerradas con la marca de un fragmento. Nunca la única salida de un destino */
const FRAGS=['zumbido','reflejo','eco'];
function ponPuertas(M){const sal=id=>M.enl.filter(l=>l[0]===id&&!(l[4]&&l[4].puerta));
 const cand=M.enl.filter(l=>!l[2]&&M.nodos[l[1]].tipo!=='jefe'&&M.nodos[l[0]].tipo!=='jefe').sort(()=>Math.random()-.5);let k=0;
 for(const l of cand){if(k>=3)break;if(sal(l[0]).length<2)continue;marcasRuta(l).puerta=FRAGS[k%3];M.nodos[l[1]].trasPuerta=1;k++}}
const rutaPuerta=(a,b)=>P.mapa.enl.find(l=>l[0]===a&&l[1]===b);
const rutaVisibleArc=l=>!(l[4]&&l[4].puerta&&!l[4].abierta);
/* la puerta en la carta: una línea de oro discontinua con el anillo cerrado en medio */
function dibujaPuerta(g,l,t){if(!l[4]||!l[4].puerta)return;const M=P.mapa,[ax,ay]=mapaPos(M.nodos[l[0]]),[bx,by]=mapaPos(M.nodos[l[1]]),cerca=l[0]===P.nodo;
 g.save();g.globalAlpha=cerca?.85:.4;g.strokeStyle=KO2;g.lineWidth=1;g.setLineDash([2,2]);g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.stroke();g.setLineDash([]);
 const mx=(ax+bx)/2,my=(ay+by)/2,img=ICONOS_MAPA&&ICONOS_MAPA.puertaK;if(img)g.drawImage(img,mx-6,my-6,12,12);
 g.fillStyle=COL_FRAG[l[4].puerta];g.globalAlpha=(cerca?.7:.35)+.3*Math.sin(t*3);g.fillRect(mx-1,my+6,2,2);g.restore()}
/* las cargas de la llave en la carta del sector */
function barraLlave(g,t){const x=346,y=60,n=llave();g.save();g.font='5px Silkscreen';g.textAlign='left';g.fillStyle='#000a';g.fillText('LLAVE · '+n+' DE '+LLAVE_MAX+' CARGAS',x+.5,y-3.5);g.fillStyle=KO;g.fillText('LLAVE · '+n+' DE '+LLAVE_MAX+' CARGAS',x,y-4);
 for(let i=0;i<LLAVE_MAX;i++){const cx=x+5+i*12,on=i<n;g.globalAlpha=on?.95:.35;g.strokeStyle=on?KO:'#5a5040';g.lineWidth=1.4;g.beginPath();g.arc(cx,y+4,3.6,0,6.283);g.stroke();
  if(on){g.fillStyle=KL;g.globalAlpha=.6+.3*Math.sin(t*3+i);g.fillRect(cx-1,y+3,2,2)}}g.restore()}
/* pulsar una puerta cerrada desde la carta: abrirla gasta una carga */
function clickPuerta(n){const l=rutaPuerta(P.nodo,n.id);if(!l||!l[4]||!l[4].puerta||l[4].abierta)return false;const f=l[4].puerta,c=llave();
 modal(`<span class="tag" style="color:${KO}">PUERTA PRECURSORA</span><h3>Una puerta con la marca del ${NOM_FRAG_A[f]}</h3><p class="dim">Un anillo de oro cierra la ruta. Al acercar la carta, la marca del ${NOM_FRAG_A[f]} se enciende. Abrirla gasta una carga de la llave (tienes ${c}). Detrás suele haber algo que los precursores quisieron guardar.</p>
  ${opciones([{t:'Abrir la puerta (1 carga)',ok:c>0},{t:'Dejarla cerrada'}])}`,{op:v=>{cerrarModales();if(+v===0&&llave()>0){cambiaLlave(-1);l[4].abierta=1;sfx('moneda');nota('La puerta del '+NOM_FRAG_A[f]+' se abre con la llave.');mapaSel=n.id}pintarMapa()}});return true}
/* llegar detrás de una puerta: lo que guardaron los precursores */
function premioPuerta(msgs,n){if(n&&n.trasPuerta&&!n.premio){n.premio=1;dar(P,{cr:40+rnd(30),artefactos:1});msgs.push('Detrás de la puerta, un cofre precursor: créditos y un artefacto.')}}
/* los controles de la Armada: dos o tres en columnas distintas */
function destinosArc(nodos){const cols=[1,2,3,4,5,6].sort(()=>Math.random()-.5),k=2+(Math.random()<.5?1:0);let n=0;
 for(const c of[...cols,...cols]){if(n>=k)break;const L=nodos.filter(q=>q.col===c&&['mercante','pecio','evento','tormenta','patrulla'].includes(q.tipo));if(L.length){pick(L).tipo='control';n++}}}
Object.assign(LLEGADAS,{control:(n,av)=>{const s=P.sector,peaje=50+20*s,img=ICONOS_MAPA&&ICONOS_MAPA.control;
 nodoOpciones(n,av,'CONTROL','#c9a227','Control de la Armada','Una corbeta de guardia y dos fragatas cierran el paso. «Por orden del almirante Hask, toda nave que se acerque al Arca será inspeccionada».',[
  {t:`Pagar el peaje (${peaje} CR)`,ok:P.rec.cr>=peaje,ef:()=>{dar(P,{cr:-peaje});return'Pagas. El oficial anota tu matrícula: Hask sabrá que has pasado.'}},
  {t:'Abrirse paso a cañonazos',ef:()=>({combate:combateDe('patrulla',s,{en:{caza:1.4,caza2:.8,fragluz:.7},titulo:'El control de la Armada',armada:1}),txt:'¡Fuego a discreción!',txtFin:'El control queda atrás, humeando.',trasGanar:()=>cambiaLlave(1)})},
  {t:`Abrir paso con la llave (1 carga, tienes ${llave()})`,ok:llave()>0,ef:()=>{cambiaLlave(-1);P.amenaza=Math.max(0,P.amenaza-8);return'Acercas la carta. Los sistemas de la corbeta se apagan uno a uno y pasas entre las fragatas a oscuras. (−8% persecución)'}}],img)}});
/* tras ganar a un lugarteniente, la llave gana una carga */
const trasGanarArc=(n,r)=>{if(n&&n.tipo==='elite')cambiaLlave(1)};

CAMP_DATOS.arca={n:'El Arca',escala:[1.15,1.8,2.1],escEsp:[.75,.95,1.5],escPie:[.6,.9,1.15],danoBase:1.05,sinFrag:1,esc:'arc_',
 fin:{t:'La Antesala queda atrás',d:'La flota de Hask se retira. Más allá, los Anillos giran alrededor del Arca.'},
 perseguidor:{n:'La Armada de Hask',corto:'Hask',de:'de la Armada',barra:'La Armada de Hask te persigue',alcanza:'¡La Armada de Hask te ha alcanzado!',
  emboscada:()=>({en:{caza:1.4,caza2:.8,fragluz:.5,heraldom:.4},titulo:'¡La Armada de Hask!',armada:1})},
 combates:{},
 sectores:[{n:'La Antesala',d:'Más allá del cementerio: ruinas precursoras de obsidiana y oro, y la flota de la Armada bloqueando el paso.',planeta:'antesala',pc:['#2a2630','#3a3442','#c9a24a'],jefe:'insigniaH',esp:14,mus:14,
  aviso:'La Armada de Hask bloquea la Antesala con controles. Con la llave abres las puertas precursoras de la carta, y en combate lanzas el pulso de la llave (el botón dorado).',
  destinos:destinosArc,mapaListo:ponPuertas,rutaVisible:rutaVisibleArc,dibujaRuta:dibujaPuerta,dibujaMapaExtra:barraLlave,clickBloqueado:clickPuerta,
  trasSalto:(msgs,n)=>premioPuerta(msgs,n),trasGanar:trasGanarArc}]};

/* =====================================================================================
   El pulso de la llave: una barra que se llena al hacer daño; llena, el botón (o la tecla Q) suelta el pulso
   con un efecto de cada fragmento a la vez:
     Zumbido: aturde a los enemigos cercanos (los bichos del Enjambre, más tiempo)
     Reflejo: un escudo breve que devuelve las balas enemigas
     Eco:     una onda que frena a todos los enemigos
   ===================================================================================== */
const PULSO_DANO=160;           /* daño que hay que hacer para llenar la barra (estimación) */
const BICHOS_ENJ=['bug','larva','zangano','ariete','portaesporas','brote','colono','tejedora','langosta','sacoesp','nodriza','escupidor','excavador'];
const hayPulso=()=>!!(P&&(P.campana==='arca'||(P.nave&&P.nave.id==='arcap')));   /* en el Arca, o con la nave Arca (más débil) */
const sinPr=id=>!!(C&&C.sin&&C.sin.some(q=>q.id===id));
const pulso=()=>C&&(C.pulso||(C.pulso={c:0}));
/* el daño a los enemigos carga el pulso */
const _golpeArc=golpe;
/* con qué se suelta, según se juegue: el botón de la pantalla, la tecla elegida o el mando */
const dichoPulso=()=>TACTIL?'el botón dorado':PAD.on?dichoCtl('pulso'):dichoCtl('pulso')+' o el botón dorado';
golpe=function(e,d,...r){const h=e.hp;_golpeArc(e,d,...r);if(C&&hayPulso()&&e.hp<h&&!e.E.aliado){const q=pulso();if(q.c<1){q.c=Math.min(1,q.c+(h-Math.max(0,e.hp))/PULSO_DANO*(sinPr('pr2')?1.5:1)*(pulsoDebil()?.5:1));if(q.c>=1){sfx('moneda');grito('pulsoListo','¡La llave está cargada! ¡Suelta el pulso con '+dichoPulso()+'!')}}}};
function lanzarPulso(){if(!C||C.estado!=='jugando'||!hayPulso())return;const q=pulso();if(q.c<1)return;q.c=0;const p=C.pl,k=(sinPr('pr3')?2:1)*(pulsoDebil()?.5:1);
 /* Zumbido */
 for(const e of C.en)if(e.hp>0&&!e.E.jefe&&Math.hypot(e.x-p.x,e.y-p.y)<(C.ship?200:160))e.aturdido=(BICHOS_ENJ.includes(e.k)?5:2.5)*k;
 /* Reflejo */
 C.reflejo=3*k;
 /* Eco */
 for(const e of C.en)if(e.hp>0)e.frenado=(e.E.jefe?2.5:4)*k;
 C.ondasPulso=[{x:p.x,y:p.y,r:6,t:0}];sfx('escudo');banner('PULSO DE LA LLAVE',1);C.pulsosLlave=(C.pulsosLlave||0)+1}
GANCHOS.push({
 actualiza(dt){if(!hayPulso())return;const p=C.pl;if(!p)return;pulso();
  if(pulsoDebil())grito('pulsoArcap','¡La nave Arca lleva el pulso de la llave! Se carga al hacer daño, más despacio que en el Arca. ¡Suéltalo con '+dichoPulso()+'!');
  /* el escudo del Reflejo devuelve las balas que se acercan */
  if(C.reflejo>0){C.reflejo-=dt;const R=C.ship?46:30;for(const b of C.eb)if(b.life>0&&Math.hypot(b.x-p.x,b.y-p.y)<R){b.life=0;C.bl.push({x:b.x,y:b.y,vx:-b.vx*1.3,vy:-b.vy*1.3,col:'#7ddcf7',life:1.2,dmg:Math.max(2,b.dmg*1.5)*C.cs.dano,perf:1,hit:[]});C.devueltas=(C.devueltas||0)+1}}
  for(const o of C.ondasPulso||[]){o.t+=dt;o.r+=420*dt}if(C.ondasPulso)C.ondasPulso=C.ondasPulso.filter(o=>o.t<.9);
  const hb=document.getElementById('hpul');if(hb){const c=pulso().c;hb.style.setProperty('--c',c);hb.classList.toggle('lista',c>=1)}},
 dibujaAire(g){if(!hayPulso()||!C.pl)return;const p=C.pl;g.save();g.globalCompositeOperation='source-over';
  for(const o of C.ondasPulso||[]){const a=Math.max(0,1-o.t/.9);for(const[col,dr]of[[COL_FRAG.zumbido,0],[COL_FRAG.reflejo,10],[COL_FRAG.eco,20]]){g.globalAlpha=.6*a;g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.arc(o.x,o.y,Math.max(1,o.r-dr),0,6.283);g.stroke()}}
  if(C.reflejo>0){const R=C.ship?46:30;g.globalAlpha=.35+.2*Math.sin(C.t*14);g.strokeStyle=COL_FRAG.reflejo;g.lineWidth=1.6;g.beginPath();g.arc(p.x,p.y-4,R,0,6.283);g.stroke()}
  for(const e of C.en)if(e.hp>0&&e.aturdido>0){g.globalAlpha=.8;g.fillStyle=COL_FRAG.zumbido;for(let i=0;i<3;i++){const a=C.t*5+i*2.09;g.fillRect(e.x+Math.cos(a)*10-1,e.y-e.E.r-6+Math.sin(a)*3-1,2,2)}}
  g.restore()}});

/* =====================================================================================
   Enemigos del sector 1: defensas precursoras y la Armada de Hask con piezas precursoras
   ===================================================================================== */
/* el portal del Heraldo: un anillo de oro con la luz dentro */
const PORTALK=f=>[['e',12,27,8,1.6,'#0a0806'],...anilloK(12,13,9,11,2,KO2),...anilloK(12,13,9,11,.8,KO,f*30,f*30+200),['e',12,13,6.4,8.4,'#120e16'],['e',12,13,4,6,KL,{glow:1}],['e',12,13,2,3,'#ffffff',{glow:1}]];
REG_ARC.push(()=>{regB('vigia',26,34,VIGIA);regB('garra',28,28,GARRA);reg('selloP',24,40,f=>SOB(SELLOP(f),.85));regN('granaderoP');
 reg('heraldom',Math.ceil(20*ESC_NAVE),Math.ceil(20*ESC_NAVE),f=>SCN(HERALDOM(f),ESC_NAVE));reg('orbe',Math.ceil(22*ESC_NAVE),Math.ceil(22*ESC_NAVE),f=>SCN(ORBE(f),ESC_NAVE));
 reg('fragluz',Math.ceil(40*ESC_NAVE),Math.ceil(48*ESC_NAVE),f=>SCN(FRAGLUZ(f),ESC_NAVE));reg('portalK',24,30,PORTALK)});
ICONOS_EXTRA.push(()=>({control:raster(30,30,ICO_CONTROL()),puertaK:raster(30,30,ICO_PUERTA()),cerraduraK:raster(30,30,ICO_CERRADURA())}));
Object.assign(ENEM,{
 vigia:{k:'vigia',vida:14,vel:30,dano:3,xp:2,ia:'vigia',r:11,vuela:1,cd:3.6,dist:180,d:'Autómata precursor: apunta (se ve la línea) y dispara una ráfaga. Sal de la línea.'},
 garra:{k:'garra',vida:16,vel:40,dano:4,xp:2,ia:'garra',r:12,vuela:1,d:'Te agarra y te lanza lejos. Que no se te acerque.'},
 selloP:{k:'selloP',vida:40,vel:0,dano:0,xp:3,ia:'selloP',r:12,fija:1,d:'Fijo: protege con un escudo a los enemigos cercanos. Rómpelo primero.'},
 granaderoP:{k:'granaderoP',vida:14,vel:26,dano:3,xp:2,ia:'granaderoP',r:12,cd:4.5,dist:150,d:'Soldado de Hask: suelta ondas de anillos que empujan.'},
 heraldom:{k:'heraldom',vida:14,vel:70,dano:3,xp:1,ia:'heraldom',r:12,nave:1,cd:2.2,d:'Dron precursor: vuela en grupo y dispara de lejos.'},
 orbe:{k:'orbe',vida:22,vel:14,dano:5,xp:2,ia:'orbe',r:14,nave:1,d:'Mina precursora: abre anillos de luz que hay que esquivar.'},
 fragluz:{k:'fragluz',vida:60,vel:30,dano:6,xp:4,ia:'fragluz',r:28,nave:1,cd:4,d:'Fragata de Hask: carga un rayo largo (se ve la línea). Sal de la línea.'},
 portalK:{k:'portalK',vida:26,vel:0,dano:0,xp:1,ia:'portalK',r:12,fija:1,d:'Portal del Heraldo: mientras quede uno abierto, el Heraldo no recibe daño.'}});
/* ondas de anillos (granadero y orbe): dañan y empujan al pasar por encima */
function ondaK(x,y,max,dmg,col,v=110){(C.ondasK||(C.ondasK=[])).push({x,y,r:4,max,dmg,col,v,hit:0})}
Object.assign(IA_NUEVAS,{
 vigia(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;
  if(e.st===1){e.tt-=dt;if(e.tt>.25)e.mira=Math.atan2(p.y-e.y,p.x-e.x);if(e.tt<=0){e.st=0;e.cd=E.cd;for(let i=0;i<3;i++)setTimeout(()=>{if(!C||e.hp<=0)return;disparoEn(e.x,e.y-6,e.x+Math.cos(e.mira)*100,e.y-6+Math.sin(e.mira)*100,e.dano,KL,230)},i*110)}return[ang,0]}
  if(dT<E.dist-30)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
  if(e.cd<=0&&dT<E.dist+140){e.st=1;e.tt=.9;sfx('apunta',e.x);grito('vigia','¡Un vigía apunta! ¡Sal de la línea dorada antes de que dispare!')}return[ang+Math.sin(C.t+e.wob)*.3,vel]},
 /* la garra: se acerca, te agarra un momento y te lanza */
 garra(e,dt,tg,dT,ang,vel){const p=C.pl;
  if(C.agarre&&C.agarre.e===e){const A=C.agarre;A.t-=dt;p.x=e.x;p.y=e.y+8;if(A.t<=0){const a=Math.random()*6.283;C.lanzado={vx:Math.cos(a)*380,vy:Math.sin(a)*380,t:.3};C.agarre=null;C.agarreCd=2.5;herirJugador(e.dano*.8,p.x,p.y);e.cd=4}return[ang,0]}
  if(dT<22&&e.cd<=0&&!C.agarre&&!(C.agarreCd>0)&&!(p.dash)){C.agarre={e,t:.7};C.agarres=(C.agarres||0)+1;grito('garra','¡Una garra nos ha atrapado! ¡Rómpela antes de que se acerque!');return[ang,0]}
  return[ang+Math.sin(C.t*2+e.wob)*.4,vel]},
 selloP(e,dt){grito('sello','¡Un sello protege a los demás! ¡Rómpelo primero!');return[0,0]},
 granaderoP(e,dt,tg,dT,ang,vel){const E=e.E;if(dT<E.dist-20)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
  if(e.cd<=0&&dT<E.dist+90){e.cd=E.cd;ondaK(e.x,e.y,150,e.dano,KO);sfx('escudo',e.x);grito('granaderoP','¡Ondas de anillos! ¡Pasa entre ellas o te empujarán!')}return[ang,vel]},
 heraldom(e,dt,tg,dT,ang,vel){const p=C.pl;e.orb=(e.orb??Math.random()*6.283)+dt*.9;const tx=p.x+Math.cos(e.orb)*160,ty=p.y+Math.sin(e.orb)*110;ang=Math.atan2(ty-e.y,tx-e.x);e.mira=Math.atan2(p.y-e.y,p.x-e.x);
  if(e.cd<=0&&dT<300){disparoEn(e.x,e.y,p.x,p.y,e.dano,KL,190);e.cd=e.E.cd}return[ang,Math.min(vel,Math.hypot(tx-e.x,ty-e.y)*2)]},
 orbe(e,dt,tg,dT,ang,vel){e.on=(e.on??2+Math.random()*2)-dt;if(e.on<=0){e.on=4;ondaK(e.x,e.y,170,e.dano,KL,90);sfx('escudo',e.x);grito('orbe','¡Un orbe abre anillos de luz! ¡Cruza el anillo por donde no brille!')}return[ang,vel]},
 /* la fragata de luz: arriba, carga el rayo largo con la línea a la vista y dispara */
 fragluz(e,dt,tg,dT,ang,vel){const p=C.pl,L=e.lzF||(e.lzF={t:2+Math.random()*2,f:0});e.mira=Math.PI/2;
  if(e.y>110)ang=-Math.PI/2;else ang=p.x>e.x?0:Math.PI;vel*=.6;L.t-=dt;
  if(L.f===0&&L.t<=0){L.f=1;L.t=1.1;sfx('alarma',e.x);grito('fragluz','¡La fragata carga el cañón de luz! ¡Apártate de la línea!')}
  if(L.f===1){vel=0;if(L.t>.3)L.a=Math.atan2(p.y-e.y,p.x-e.x);if(L.t<=0){L.f=2;L.t=.5;sfx('laser',e.x)}}
  else if(L.f===2){vel=0;const cx=Math.cos(L.a),cy=Math.sin(L.a),px=p.x-e.x,py=p.y-e.y;if(px*cx+py*cy>0&&Math.abs(px*cy-py*cx)<14&&!(L.dio)){L.dio=1;herirJugador(e.dano*1.6,p.x,p.y)}if(L.t<=0){L.f=0;L.t=e.E.cd;L.dio=0}}
  return[ang,vel]},
 portalK(e,dt){e.sp2=(e.sp2??2+Math.random()*2)-dt;if(e.sp2<=0&&C.en.filter(o=>o.k==='vigia').length<6){e.sp2=6;spawnEn('vigia',e.x,e.y+10)}return[0,0]}});
GANCHOS.push({
 actualiza(dt){const p=C.pl;if(!p)return;
  /* ondas de anillos */
  if(C.agarreCd>0)C.agarreCd-=dt;if(C.ondaCd>0)C.ondaCd-=dt;
  if(C.ondasK){for(const o of C.ondasK){o.r+=o.v*dt;const d=Math.hypot(p.x-o.x,p.y-o.y)||1;if(Math.abs(d-o.r)<7&&!o.hit&&!(p.inv>0&&p.dash)&&!(C.ondaCd>0)){o.hit=1;C.ondaCd=1.5;herirJugador(o.dmg*.7,p.x,p.y);C.lanzado={vx:(p.x-o.x)/d*260,vy:(p.y-o.y)/d*260,t:.2}}}C.ondasK=C.ondasK.filter(o=>o.r<o.max)}
  /* te lanzan: la garra o las ondas */
  if(C.lanzado){const L=C.lanzado;L.t-=dt;p.x=Math.max(10,Math.min(CW-10,p.x+L.vx*dt));p.y=Math.max(20,Math.min(CH-10,p.y+L.vy*dt));if(L.t<=0)C.lanzado=null}
  if(C.agarre&&(C.agarre.e.hp<=0)){C.agarre=null}
  /* los sellos protegen a los enemigos cercanos: un cuarto del daño */
  const sellos=C.en.filter(o=>o.k==='selloP'&&o.hp>0);
  for(const o of C.en){if(o.E.jefe||o.k==='selloP'||o.hp<=0)continue;const prot=sellos.some(s=>Math.hypot(s.x-o.x,s.y-o.y)<110);
   if(prot&&o.mulDano==null){o.mulDano=.25;o._mdS=1}else if(!prot&&o._mdS){o.mulDano=undefined;o._mdS=0}}},
 dibujaSuelo(g){for(const o of C.ondasK||[]){g.save();g.globalAlpha=.65*(1-o.r/o.max);g.strokeStyle=o.col;g.lineWidth=2;g.beginPath();g.arc(o.x,o.y,o.r,0,6.283);g.stroke();g.globalAlpha*=.4;g.lineWidth=6;g.stroke();g.restore()}},
 dibujaAire(g){const T=C.t;
  for(const e of C.en){if(e.hp<=0)continue;
   if(e.k==='vigia'&&e.st===1){g.save();g.globalAlpha=e.tt<=.25?.85:.3+.15*Math.sin(T*20);g.strokeStyle=KL;g.lineWidth=e.tt<=.25?1.2:.6;g.beginPath();g.moveTo(e.x,e.y-6);g.lineTo(e.x+Math.cos(e.mira)*520,e.y-6+Math.sin(e.mira)*520);g.stroke();g.restore()}
   if(e.k==='fragluz'&&e.lzF&&e.lzF.f){const L=e.lzF;g.save();if(L.f===1){g.globalAlpha=.3+.2*Math.sin(T*20);g.strokeStyle=KL;g.lineWidth=.8}else{g.globalCompositeOperation='lighter';g.globalAlpha=.9;g.strokeStyle=KL;g.lineWidth=6}
    g.beginPath();g.moveTo(e.x,e.y+24);g.lineTo(e.x+Math.cos(L.a)*700,e.y+24+Math.sin(L.a)*700);g.stroke();if(L.f===2){g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke()}g.restore()}
   if(e.k==='selloP'){g.save();g.globalAlpha=.25+.1*Math.sin(T*4);g.strokeStyle=KL;g.lineWidth=.8;for(const o of C.en)if(o._mdS&&Math.hypot(e.x-o.x,e.y-o.y)<110){g.beginPath();g.moveTo(e.x,e.y-14);g.lineTo(o.x,o.y-6);g.stroke()}g.restore()}}}});

/* =====================================================================================
   Sector 1: el Heraldo (lugarteniente), la nave insignia de Hask (jefe), escenas, escenarios y música
   ===================================================================================== */
REG_ARC.push(()=>{regN('heraldo');reg1('insigniaH',Math.ceil(60*ESC_NAVE),Math.ceil(90*ESC_NAVE),SCN(INSIGNIAH(0),ESC_NAVE))});
Object.assign(JEFE_ICONO,{heraldo:()=>iconoN('heraldo',30,38),insigniaH:()=>raster(30,44,SC(INSIGNIAH(0),.48))});
Object.assign(RETR,{heraldo:()=>raster(32,30,T(SC(PER_HERALDO(0),.55),2.8,-1))});
Object.assign(NOMBRE,{heraldo:'El Heraldo'});
BOCAS.insigniaH=[[0,56]];
Object.assign(ENEM,{
 heraldo:{k:'heraldo',vida:520,vel:22,dano:6,xp:20,ia:'jefe_heraldo',r:22,jefe:1,lug:1,n:'EL HERALDO'},
 insigniaH:{k:'insigniaH',vida:760,vel:0,dano:7,xp:30,ia:'jefe_insigniaH',r:42,jefe:1,nave:1,n:'LA NAVE INSIGNIA DE HASK',alMorir:()=>banner('¡HASK SE RETIRA EN SU LANZADERA!',2.2)}});
const PORTALES_POS=()=>[[110,210],[CW/2,270],[CW-110,210]];
Object.assign(IA_NUEVAS,{
 /* el Heraldo: abre portales de los que salen vigías. Mientras quede uno, no recibe daño; rotos todos, queda expuesto un rato */
 jefe_heraldo(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;e.x=CW/2+Math.sin(e.t*.5)*140;e.y=110+Math.sin(e.t*.9)*8;e.face=p.x>e.x?1:-1;
  if(!e.portales){e.portales=PORTALES_POS().map(([x,y])=>spawnEn('portalK',x,y));e.expuesto=0;grito('heraldo','¡Sus portales lo protegen! ¡Rómpelos para poder herirlo!')}
  const vivos=e.portales.filter(o=>o.hp>0);
  if(!vivos.length&&!(e.expuesto>0)){e.expuesto=9;e.veces=(e.veces||0)+1;banner('EL HERALDO ESTÁ EXPUESTO',1.4);sfx('escudo')}
  if(e.expuesto>0){e.expuesto-=dt;if(e.expuesto<=0){e.portales=PORTALES_POS().slice(0,fu?3:2).map(([x,y])=>spawnEn('portalK',x,y))}}
  e.mulDano=vivos.length?0:1.3;
  if(e.cd<=0){for(const[sx,sy]of[[-30,-8],[30,-8],[-30,12],[30,12]])disparoEn(e.x+sx,e.y+sy,p.x,p.y,e.dano*.45,KL,150,(Math.random()-.5)*.2);e.cd=fu?1.8:2.6}
  return[0,0]},
 /* la nave insignia: andanadas laterales, la lanza de proa y cazas. Herida, el escudo precursor solo se rompe por detrás */
 jefe_insigniaH(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;e.x=CW/2+Math.sin(e.t*.35)*170;e.y=160+Math.sin(e.t*.6)*8;e.mira=Math.PI/2;
  if(fu&&!e.escudo){e.escudo=1;banner('¡ESCUDO PRECURSOR!',1.6);sfx('escudo')}
  if(e.escudo){e.detras=p.y<e.y-20;e.mulDano=e.detras?1.4:0;grito('escudoH','¡Escudo precursor! ¡Solo se rompe por detrás: pásale por encima!')}
  if(e.cd<=0){for(const s of[-1,1])for(let i=0;i<5;i++)disparoEn(e.x+s*34,e.y-20+i*10,e.x+s*100,e.y-20+i*10+(i-2)*18,e.dano*.5,'#ff9a3c',150);e.cd=fu?1.8:2.6}
  const L=e.lz||(e.lz={t:3,f:0});L.t-=dt;
  if(L.f===0&&L.t<=0){L.f=1;L.t=1.1;sfx('alarma');grito('lanzaH','¡Carga la lanza de proa! ¡Sal de la línea!')}
  if(L.f===1){if(L.t>.3)L.a=Math.atan2(p.y-e.y-56,p.x-e.x);if(L.t<=0){L.f=2;L.t=.5;L.dio=0;sfx('laser')}}
  else if(L.f===2){const cx=Math.cos(L.a),cy=Math.sin(L.a),px=p.x-e.x,py=p.y-e.y-56;if(px*cx+py*cy>0&&Math.abs(px*cy-py*cx)<16&&!L.dio){L.dio=1;herirJugador(e.dano*1.6,p.x,p.y)}if(L.t<=0){L.f=0;L.t=fu?3.4:4.6}}
  e.ca=(e.ca??4)-dt;if(e.ca<=0){e.ca=fu?6:8;for(const s of[-1,1])spawnEn(Math.random()<.5?'caza':'caza2',e.x+s*60,e.y+30)}
  return[0,0]}});
GANCHOS.push({dibujaAire(g){const e=C.en.find(o=>o.k==='insigniaH'&&o.hp>0);if(!e)return;const T=C.t;g.save();
 if(e.lz&&e.lz.f){const L=e.lz,y0=e.y+56;if(L.f===1){g.globalAlpha=.3+.2*Math.sin(T*20);g.strokeStyle=KL;g.lineWidth=.8}else{g.globalCompositeOperation='lighter';g.globalAlpha=.9;g.strokeStyle=KL;g.lineWidth=8}
  g.beginPath();g.moveTo(e.x,y0);g.lineTo(e.x+Math.cos(L.a)*700,y0+Math.sin(L.a)*700);g.stroke();if(L.f===2){g.strokeStyle='#ffffff';g.lineWidth=2.4;g.stroke()}g.globalCompositeOperation='source-over'}
 if(e.escudo){g.globalAlpha=.35+.15*Math.sin(T*6);g.strokeStyle=KL;g.lineWidth=2;g.beginPath();g.ellipse(e.x,e.y+10,70,56,0,.15,Math.PI-.15);g.stroke();
  if(e.detras){g.globalAlpha=.6;g.strokeStyle='#7dffb0';g.beginPath();g.ellipse(e.x,e.y-30,40,10,0,0,6.283);g.stroke()}}
 g.restore()}});
/* ---------- los combates de la Antesala ---------- */
Object.assign(CAMP_DATOS.arca.sectores[0],{
 elite:()=>({modo:'C',fondo:'antesala',oleadas:1,dur:999,en:{vigia:.4},jefe:'heraldo',botin:'cr',titulo:'El Heraldo',geiser:0}),
 combJefe:()=>({modo:'B',fondo:'nebulosa',oleadas:1,dur:999,en:{caza:1,heraldom:.5},jefe:'insigniaH',botin:'chatarra',titulo:'La nave insignia de Hask',armada:1,rocas:2})});
Object.assign(CAMP_DATOS.arca.combates,{
 mercante:()=>({en:{tir:1.4,escudero:.8,granaderoP:1,bruto:.3},titulo:'Abordaje a un carguero de la Armada'}),
 base:()=>({en:{tir:1.2,escudero:.7,granaderoP:.35,vigia:.3},titulo:'Asalto al puesto de la Armada en las ruinas',prisioneros:0}),
 planeta:()=>({en:{vigia:1.2,garra:.5,selloP:.25,granaderoP:.3},titulo:'Las ruinas de la Antesala',geiser:0}),
 pecio:()=>({en:{heraldom:1,orbe:.7,caza:.8},titulo:'Restos de leviatán ante el Arca'}),
 defensa:()=>({en:{tir:1.6,granaderoP:1},titulo:'La Armada te aborda'})});
/* ---------- continuidad: los colonos que salvaste en el Enjambre ---------- */
function colonosArca(msgs){if(P.sector===1&&!P.colArca&&(LEG.colonosMax||0)>0){P.colArca=1;dar(P,{combustible:2,raciones:4});P.nave.casco=Math.min(cascoMax(P),P.nave.casco+Math.round(cascoMax(P)*.2));
 msgs.push('Una nave de colonos de las Colonias Caídas te espera en la Antesala: son los que salvaste del Enjambre. Te dan combustible, raciones y repuestos (+20% casco).')}}
const tsArc=CAMP_DATOS.arca.sectores[0].trasSalto;CAMP_DATOS.arca.sectores[0].trasSalto=(msgs,n)=>{tsArc(msgs,n);colonosArca(msgs)};
/* ---------- escenas ---------- */
Object.defineProperty(ESCENAS,'arc_inicio',{enumerable:true,configurable:true,get:()=>[
 {q:'voz',t:'Con los tres fragmentos, la carta deja de ser un mapa. Las tres luces se juntan en una sola, dorada, y apuntan más allá del cementerio de los leviatanes.'},
 {q:'voz',t:'La llave está entera. Y canta tan fuerte que la oye toda la Frontera.'},
 ...((LEG.colonosMax||0)>0?[{q:'trip',t:'Capitán, una señal amiga: los colonos que sacamos de las Colonias Caídas. Nos esperan en la Antesala.'}]:[]),
 ...((LEG.entregados||0)>0?[{q:'almirante',t:'Gracias por los colonos que nos entregaste, capitán. Sirvieron de mucho. Ahora entrégame la llave.'}]:[{q:'almirante',t:'Aquí el almirante Hask. Sabía que vendrías. Entrégame la llave y nadie más tendrá que morir por ella.'}]),
 ...(LEG.finales&&LEG.finales.velo==='calido'?[{q:'voz',t:'En la carta, el Reflejo late con calma: los cristales del Velo están contigo.'}]:[]),
 {q:'cap',t:'Ni hablar. Todo el mundo a sus puestos: vamos a la Antesala.'}]});
Object.assign(ESCENAS,{
 arc_lug1:[{q:'voz',t:'Entre las ruinas, una figura de obsidiana se levanta. Cuatro brazos, cuatro anillos de oro, y un ojo que se enciende al oír la llave.'},
  {q:'heraldo',t:'…La llave. Ha vuelto. Que se abran los caminos.'},{q:'cap',t:'Eso suena a que no nos va a dejar pasar.'}],
 arc_jefe1:[{q:'voz',t:'La nave insignia de Hask cierra el paso. Bajo la proa brilla una lanza de oro que no es de la Armada.'},
  {q:'almirante',t:'Tecnología precursora, capitán. Me la dieron de arriba. Ríndete o te atravieso.'},{q:'cap',t:'¿De arriba de dónde, almirante?'},{q:'almirante',t:'De donde tú no vas a llegar.'}],
 arc_vence1:[{q:'voz',t:'La nave insignia se aparta, ardiendo. Una lanzadera sale disparada del puente: Hask huye.'},
  {q:'almirante',t:'Esto no ha terminado. Nos veremos en el Arca.'},{q:'voz',t:'Más allá, unos anillos gigantes giran despacio alrededor de algo que no se deja ver.'}],
 arc_final:[{q:'voz',t:'La nave insignia se aparta, ardiendo. Una lanzadera sale disparada del puente: Hask huye.'},
  {q:'voz',t:'Fin provisional: el Arca sigue en el sector 2, los Anillos, que todavía está en construcción.'}]});
/* ---------- escenarios: las ruinas de la Antesala (tierra) y el espacio ante el Arca ---------- */
PLA_EXTRA.antesala={rp:['#24222a','#2a2830','#302e36','#38353e','#423e48'],sinNido:1,dib(x,rnd,pools,jefe){
 /* polvo de hueso: costillas de leviatán medio enterradas */
 for(let i=0;i<5;i++){const X=60+rnd()*(W-120),Y=60+rnd()*(H-120),s=rnd()<.5?1:-1;x.strokeStyle='#8a8070';x.lineWidth=2.4;for(let k=0;k<4;k++){x.beginPath();x.arc(X+k*9*s,Y,14+k*2,Math.PI*1.1,Math.PI*1.9);x.stroke()}x.strokeStyle='#b8ab8a';x.lineWidth=.6;for(let k=0;k<4;k++){x.beginPath();x.arc(X+k*9*s,Y,14+k*2,Math.PI*1.15,Math.PI*1.5);x.stroke()}}
 /* pilares de obsidiana rotos con glifos de oro */
 for(const[X,Y]of sitiosE(rnd,6)){const h=18+rnd()*22;siluetaE(x,[[X-6,Y],[X-5,Y-h],[X+1,Y-h-5],[X+5,Y-h+3],[X+6,Y]],K3,'#06050a');x.fillStyle=K4;x.fillRect(X-5,Y-h+2,3,h-2);
  for(let k=0;k<3;k++){x.fillStyle=KO2;x.fillRect(X-1.5,Y-h+6+k*6,3,3);x.fillStyle=K2;x.fillRect(X-.3,Y-h+6.6+k*6,.6,1.8)}pools.push([X,Y-h/2,22,KL,.22])}
 /* líneas de glifos en el suelo */
 for(let i=0;i<4;i++){let X=rnd()*W,Y=rnd()*H;x.strokeStyle=KO2;alfa(x,.35,()=>{x.lineWidth=.8;x.beginPath();x.moveTo(X,Y);for(let s=0;s<5;s++){X+=(rnd()<.5?1:0)*30;Y+=(rnd()<.5?1:0)*20;x.lineTo(X,Y)}x.stroke()})}
 for(let i=0;i<5;i++)pools.push([rnd()*W,rnd()*H,36,KO,.15])}};
ESP_EXTRA[14]={neb:[['#0e0c12','#14111a','#1a1622','#221c2c'],['#14100c','#1c160e','#241c12','#2c2216']],pc:['#2a2630','#3a3442','#c9a24a'],dib(x,rnd,pools){
 /* costillares de leviatanes muertos a la deriva */
 for(let i=0;i<3;i++){const X=rnd()*W,Y=rnd()*H,R=30+rnd()*30;x.strokeStyle='#4a4438';x.lineWidth=2;for(let k=0;k<5;k++){x.beginPath();x.arc(X+k*8,Y,R-k*3,Math.PI*1.15,Math.PI*1.85);x.stroke()}}
 /* el Arca, lejos: un arco de oro enorme que asoma por un borde */
 const cx=W*(rnd()<.5?.12:.88),cy=-40;x.strokeStyle=KO2;x.lineWidth=3;alfa(x,.5,()=>{x.beginPath();x.ellipse(cx,cy,180,120,0,0,Math.PI);x.stroke();x.lineWidth=1;x.strokeStyle=KO;x.beginPath();x.ellipse(cx,cy,170,112,0,0,Math.PI);x.stroke()});pools.push([cx,cy+90,80,KO,.18]);
 /* luces de la flota de la Armada */
 for(let i=0;i<9;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=rnd()<.6?'#9fd8ff':KL;x.fillRect(X,Y,1,1);pools.push([X,Y,8,'#9fd8ff',.3])}}};
SECT_MUS[13]={raiz:36,modo:'frigio',prog:[0,1,4,0],bpm:66,bpmC:112};
Object.assign(MELOS,{mapa14:'0:8 1:8|3:12 .:4|5:8 3:8|1:12 .:4|0:8 3:8|5:8 7:8|5:4 3:4 1:8|0:16',
 combate14:'0:2 0:2 3:4 1:2 0:2 7:4|5:2 3:2 1:4 0:8|0:2 3:2 5:2 7:2 8:4 7:4|5:4 3:4 1:8'});
/* cazador B (30×35) */
const CAZADORC=f=>[
  ...RE(sinPanuelo(sinEspada(PIR(f))),{'#c8324e':CN1,'#a8283e':CN2,'#e6e0d0':CN3,'#7a5034':CN2,'#3a2c44':CN1,'#3a2418':CN1}),['p',[8,3,18,3,19.4,12,13,13.6,7,12],CN2],['e',13.6,8,3.2,3.4,'#0a080c'],...marcaC(14.4,8,2.4),
  ['e',6,13,4.4,3.6,KO2],...[0,1,2].map(i=>['l',2.4+i*2.4,10.4,3.6+i*2.4,15.8,.4,KO]),['l',2,12,10,12,.4,KO],['l',2,14.2,10,14.2,.4,KO]];
/* navecaz B (30×22) */
const NAVECAZ=f=>[
  ['r',13,0,4,3,CN3],['r',13.6,.2,2.8,1.6,'#ffd86a',{glow:1}],['p',[1,4,8,10,15,14,22,10,29,4,26,14,15,21,4,14],CN2,{g:'c'}],['p',[15,14,22,10,29,4,26,14,15,21],CN1,{g:'c'}],
  ['e',2.4,6,1,1,'#ffd86a',{glow:1}],['e',27.6,6,1,1,'#ffd86a',{glow:1}],...DT([['l',4,14,15,21,.5,KO,1],['l',15,21,26,14,.5,KO2,.8]])];
/* ojorec2 A (62×72) */
const OJOREC2=f=>[
  ...OJOREC(f),['p',[19.6,10,26,9,26.6,19,21,20.4],K1],['e',24.2,14,2.8,2.2,KO2],...luzK(24.2,14,1.8),['r',19.6,10,7,.8,KO],...DT([['l',21,20,26.6,19,.5,KO,.9]])];
/* cazadorjefe B (64×58) */
const CAZADORJ=f=>[
  ['r',29,0,6,4,CN3],['r',30,.4,4,2,'#ffd86a',{glow:1}],['p',[32,4,60,22-f,50,30,36,30,32,56,28,30,14,30,4,22-f],CN2,{g:'c'}],['p',[32,4,60,22-f,50,30,36,30,32,56],CN1,{g:'c'}],
  ...marcaC(32,16,4),...DT([['l',4,22,14,30,.5,KO,1],['l',60,22,50,30,.5,KO2,1],['l',32,30,32,56,.4,KO,.8]])];
/* luz B (30×18) */
const ICO_LUZ=()=>[['p',[3,10,7,10,8,15,4,15],'#3e2c22'],['r',4,7,14,4,K1],...[0,1,2].flatMap(i=>anilloK(20+i*3,9,1.6,4,.8,i%2?KO2:KO)),...luzK(28,9,1.2)];
/* glif A (22×22) */
const ICO_GLIF=()=>[...anilloK(11,11,8,8,2.4,KO2),...anilloK(11,11,8,8,1,KO),...[0,1,2,3].map(i=>['r',11+Math.cos(i*1.57)*8-1,11+Math.sin(i*1.57)*8-1,2,2,K2]),...luzK(11,11,1.6)];
/* cetro A (28×22) */
const ICO_CETRO=()=>[['p',[3,13,7,13,8,19,4,19],'#3e2c22'],['r',4,10,12,4,K1],...anilloK(20,11,6,8,1.6,KO),['e',20,11,4,6,'#0a1418'],['e',20,11,2.4,4,KL,{glow:1}]];

/* =====================================================================================
   Fase 2 · Sector 2: los Anillos. Los anillos giran (las rutas cambian de destino), Ojo Rojo persigue,
   Ojo Rojo reconstruido con piezas precursoras (lugarteniente) y el Cazador del Comprador (jefe).
   Armas precursoras y su sinergia; los Cantores, si fuiste su aliado en el Leviatán.
   ===================================================================================== */
/* ---------- los anillos giran: cada dos saltos, unas rutas por delante cambian de destino; brillan un salto antes ---------- */
function otroDestino(M,l){const d=M.nodos[l[1]],ya=M.enl.filter(q=>q[0]===l[0]).map(q=>q[1]);
 const L=M.nodos.filter(n=>n.col===d.col&&n.id!==d.id&&n.tipo!=='jefe'&&!ya.includes(n.id));return L.length?pick(L).id:null}
function giroAnillos(msgs){const M=P.mapa,col=M.nodos[P.nodo].col;M.giro=(M.giro||0)+1;
 if(M.giro%2===1){const cand=M.enl.filter(l=>!(l[4]&&l[4].puerta)&&!l[2]&&M.nodos[l[0]].col>col&&M.nodos[l[0]].tipo!=='jefe'&&M.nodos[l[1]].tipo!=='jefe').sort(()=>Math.random()-.5);let k=0;
  for(const l of cand){if(k>=3)break;if(otroDestino(M,l)!=null){marcasRuta(l).gira=1;k++}}
  if(k)msgs.push('Los anillos empiezan a girar: las rutas que brillan en oro cambiarán de destino en el próximo salto.')}
 else{let k=0;for(const l of M.enl)if(l[4]&&l[4].gira){const d=otroDestino(M,l);if(d!=null){l[1]=d;k++;M.giros=(M.giros||0)+1}l[4].gira=0}
  if(k)msgs.push('Los anillos giran: '+(k===1?'una ruta cambia':k+' rutas cambian')+' de destino.')}}
function dibujaGiro(g,t){const M=P.mapa;g.save();for(const l of M.enl)if(l[4]&&l[4].gira){const[ax,ay]=mapaPos(M.nodos[l[0]]),[bx,by]=mapaPos(M.nodos[l[1]]);
 g.globalAlpha=.35+.3*Math.sin(t*5);g.strokeStyle=KL;g.lineWidth=2.2;g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.stroke();
 const mx=(ax+bx)/2,my=(ay+by)/2;g.globalAlpha=.8;g.strokeStyle=KO;g.lineWidth=.8;g.beginPath();g.arc(mx,my,3.4,t*3,t*3+4.2);g.stroke()}g.restore()}
/* ---------- los Cantores, si en el Leviatán acabaste con buena confianza de la Orden ---------- */
const cantoresAliados=()=>(LEG.ordenMax??-100)>=30;
function cantoresArca(msgs){if(P.sector===2&&!P.cantArca&&cantoresAliados()){P.cantArca=1;P.nave.casco=Math.min(cascoMax(P),P.nave.casco+Math.round(cascoMax(P)*.35));P.trip.forEach(c=>c.herida=0);
 msgs.push('Una nave hospital de los Cantores aparece entre los anillos: «La Orden no olvida a quien cantó con los leviatanes». Reparan el casco (+35%) y curan a la tripulación.')}}

/* ---------- enemigos: el cazador del Comprador y su nave ---------- */
REG_ARC.push(()=>{regN('cazadorC');reg('navecaz',Math.ceil(30*ESC_NAVE),Math.ceil(22*ESC_NAVE),f=>SCN(NAVECAZ(f),ESC_NAVE));regN('ojorec2');
 reg1('cazadorJ',Math.ceil(64*ESC_NAVE),Math.ceil(58*ESC_NAVE),SCN(CAZADORJ(0),ESC_NAVE))});
Object.assign(ENEM,{
 cazadorC:{k:'cazadorC',vida:16,vel:34,dano:3,xp:2,ia:'cazadorC',r:12,cd:4,dist:150,d:'Cazador del Comprador: lanza una red dorada que te frena. Esquívala.'},
 navecaz:{k:'navecaz',vida:16,vel:100,dano:3,xp:2,ia:'navecaz',r:16,nave:1,cd:2.4,d:'Nave cazadora del Comprador: rápida, ataca en pasadas.'},
 ojorec2:{...ENEM.ojorec,k:'ojorec2',vida:760,ia:'jefe_ojorec2',n:'OJO ROJO, CON PIEZAS PRECURSORAS'},
 cazadorJ:{k:'cazadorJ',vida:820,vel:0,dano:7,xp:30,ia:'jefe_cazadorJ',r:38,jefe:1,nave:1,n:'EL CAZADOR DEL COMPRADOR',alMorir:()=>banner('¡EL CAZADOR HUYE!',2)}});
Object.assign(JEFE_ICONO,{ojorec2:()=>iconoN('ojorec2',30,38),cazadorJ:()=>raster(36,34,SC(CAZADORJ(0),.55))});
Object.assign(IA_NUEVAS,{
 /* el cazador: guarda la distancia y lanza la red (un proyectil lento); si te da, te frena */
 cazadorC(e,dt,tg,dT,ang,vel){const E=e.E,p=C.pl;if(dT<E.dist-20)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
  if(e.cd<=0&&dT<E.dist+100){e.cd=E.cd;const a=Math.atan2(p.y-e.y,p.x-e.x);(C.redesK||(C.redesK=[])).push({x:e.x,y:e.y-6,vx:Math.cos(a)*120,vy:Math.sin(a)*120,t:2.2,r:0});sfx('arpon',e.x);grito('cazadorC','¡Un cazador del Comprador! ¡Esquiva la red dorada o te dejará clavado!')}
  return[ang,vel]},
 /* la nave cazadora: pasadas rápidas por los lados */
 navecaz(e,dt,tg,dT,ang,vel){const p=C.pl;e.lado=e.lado??(Math.random()<.5?-1:1);e.fase=(e.fase??Math.random()*6)+dt;
  const tx=p.x+e.lado*Math.cos(e.fase*.9)*170,ty=p.y-90+Math.sin(e.fase*1.3)*60;ang=Math.atan2(ty-e.y,tx-e.x);e.mira=Math.atan2(p.y-e.y,p.x-e.x);
  if(e.cd<=0&&dT<260){disparoEn(e.x,e.y,p.x,p.y,e.dano,'#ffd86a',200);e.cd=e.E.cd}return[ang,vel]},
 /* Ojo Rojo con piezas precursoras: el de siempre, y su ojo nuevo deja rastros de luz que queman */
 jefe_ojorec2(e,dt,tg,dT,ang,vel){const r=IA_NUEVAS.jefe_ojorec(e,dt,tg,dT,ang,vel);e.ra=(e.ra??.4)-dt;
  if(e.ra<=0){e.ra=.35;(C.rastrosK||(C.rastrosK=[])).push({x:e.x,y:e.y+22,t:3.5});grito('rastros','¡Su ojo nuevo deja rastros de luz! ¡No los pises!')}return r},
 /* el Cazador del Comprador: a la vista dispara; luego se vuelve invisible, marca tu nave y cae en picado donde estabas */
 jefe_cazadorJ(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;e.mira=Math.PI/2;e.st=e.st||'vis';e.tt=(e.tt??3.5)-dt;
  if(fu&&!e.habla){e.habla=1;banner('EL COMPRADOR: «NO LO MATES. LO QUIERO ENTERO»',2.4)}
  if(e.st==='vis'){e.alfa=1;e.mulDano=undefined;e.x+=(CW/2+Math.sin(e.t*.5)*170-e.x)*Math.min(1,dt*2);e.y+=(110-e.y)*Math.min(1,dt*2);
   if(e.cd<=0){for(let i=-2;i<=2;i++)disparoEn(e.x,e.y+30,p.x,p.y,e.dano*.5,'#ffd86a',170,i*.15);e.cd=fu?1.3:1.8}
   if(e.tt<=0){e.st='oculto';e.tt=1.6;sfx('escudo')}}
  else if(e.st==='oculto'){e.alfa=.1;e.mulDano=0;if(e.tt<=0){e.st='marca';e.tt=1;e.mx=p.x;e.my=p.y;sfx('apunta');grito('marca','¡Nos ha marcado! ¡Sal del círculo antes de que caiga!')}}
  else if(e.st==='marca'){e.alfa=.25;if(e.tt<=0){e.st='picado';e.tt=.35;e.ox=e.x;e.oy=e.y}}
  else if(e.st==='picado'){const k=1-Math.max(0,e.tt)/.35;e.alfa=1;e.mulDano=undefined;e.x=e.ox+(e.mx-e.ox)*k;e.y=e.oy+(e.my-e.oy)*k;
   if(e.tt<=0){boom(e.mx,e.my,24);sfx('explosion');if(Math.hypot(p.x-e.mx,p.y-e.my)<40)herirJugador(e.dano*1.6,p.x,p.y);e.picados=(e.picados||0)+1;e.st='vis';e.tt=fu?2.8:3.6}}
  e.na=(e.na??5)-dt;if(e.na<=0){e.na=fu?7:9;for(const s of[-1,1])spawnEn('navecaz',e.x+s*70,e.y)}
  return[0,0]}});
GANCHOS.push({
 actualiza(dt){const p=C.pl;if(!p)return;
  /* las redes: vuelan, y si tocan al jugador lo frenan */
  if(C.redesK){for(const r of C.redesK){r.t-=dt;r.x+=r.vx*dt;r.y+=r.vy*dt;r.r=Math.min(9,r.r+dt*20);if(Math.hypot(p.x-r.x,p.y-r.y)<r.r+6&&!(p.inv>0&&p.dash)){r.t=0;C.redT=1.6;C.enRed=(C.enRed||0)+1;herirJugador(2,p.x,p.y)}}C.redesK=C.redesK.filter(r=>r.t>0)}
  if(C.redT>0){C.redT-=dt;p.red=1;p.lento=Math.max(p.lento,.1)}
  /* los rastros de luz de Ojo Rojo queman al pisarlos */
  if(C.rastrosK){C.qRastro=(C.qRastro||0)-dt;for(const r of C.rastrosK){r.t-=dt;if(C.qRastro<=0&&Math.hypot(p.x-r.x,p.y-r.y)<9){C.qRastro=.6;herirJugador(2,p.x,p.y);C.quemado=(C.quemado||0)+1}}C.rastrosK=C.rastrosK.filter(r=>r.t>0)}},
 dibujaSuelo(g){for(const r of C.rastrosK||[]){g.save();g.globalAlpha=Math.min(1,r.t)*.7;g.fillStyle=KO2;g.beginPath();g.ellipse(r.x,r.y,8,4,0,0,6.283);g.fill();g.globalAlpha*=.8;g.fillStyle=KL;g.beginPath();g.ellipse(r.x,r.y,4,2,0,0,6.283);g.fill();g.restore()}
  for(const e of C.en)if(e.k==='cazadorJ'&&e.hp>0&&(e.st==='marca'||e.st==='picado')){g.save();const k=e.st==='marca'?Math.max(0,e.tt):0;g.globalAlpha=.5+.3*Math.sin(C.t*16);g.strokeStyle=KL;g.lineWidth=1.4;g.beginPath();g.arc(e.mx,e.my,40+k*30,0,6.283);g.stroke();
   g.beginPath();g.moveTo(e.mx-8,e.my);g.lineTo(e.mx+8,e.my);g.moveTo(e.mx,e.my-8);g.lineTo(e.mx,e.my+8);g.stroke();g.restore()}},
 dibujaAire(g){for(const r of C.redesK||[]){g.save();g.strokeStyle=KO;g.lineWidth=.6;g.globalAlpha=.9;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(r.x-r.r,r.y+i*r.r*.6);g.lineTo(r.x+r.r,r.y+i*r.r*.6);g.moveTo(r.x+i*r.r*.6,r.y-r.r);g.lineTo(r.x+i*r.r*.6,r.y+r.r);g.stroke()}g.restore()}
  const p=C.pl;if(p&&C.redT>0){g.save();g.strokeStyle=KO;g.globalAlpha=.7;g.lineWidth=.6;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(p.x-9,p.y-4+i*5);g.lineTo(p.x+9,p.y-4+i*5);g.moveTo(p.x+i*5,p.y-13);g.lineTo(p.x+i*5,p.y+5);g.stroke()}g.restore()}}});

/* ---------- armas precursoras y su sinergia ---------- */
ETIQ.precursor={n:'Precursor',col:'#e0b84a'};
Object.assign(ICON,{luz:[30,18,ICO_LUZ()],glif:[22,22,ICO_GLIF()],cetro:[28,22,ICO_CETRO()]});
Object.assign(ARMAS,{
 lanzaluz:{n:'Lanza de luz',d:'Un rayo que atraviesa a todos los enemigos que hay en la línea.',dano:5,cd:1.1,alc:240,col:'#ffd86a',tipo:'lanzaluz',precio:85,icono:'luz',et:['precursor','energia'],camp:'arca'},
 anilloglif:{n:'Anillo de glifos',d:'Un anillo de oro gira a tu alrededor y golpea a lo que toca.',dano:4,cd:.45,alc:30,col:'#e0b84a',tipo:'anilloG',precio:80,icono:'glif',et:['precursor'],camp:'arca'},
 cetro:{n:'Cetro de la puerta',d:'Abre un portal pequeño delante de ti que se traga las balas enemigas un momento.',dano:3,cd:2.6,alc:180,col:'#ffd86a',tipo:'cetro',precio:75,icono:'cetro',et:['precursor'],camp:'arca'}});
Object.assign(RAMAS_ARMA,{
 lanzaluz:[{id:'abanico',n:'Tres amaneceres',d:'Lanza tres rayos en abanico, cada uno un 35% más flojo.',mod:A=>{A.haces=3;A.dano*=.65}},
  {id:'fija',n:'Lanza sostenida',d:'El rayo se queda encendido medio segundo y quema a quien lo cruza.',mod:A=>{A.queda=.6}}],
 anilloglif:[{id:'constelacion',n:'Constelación',d:'Dos anillos más giran contigo.',mod:A=>{A.orbes=2;A.cd*=.8}},
  {id:'mayor',n:'Anillo mayor',d:'Anillos más grandes que giran más lejos y golpean un 70% más fuerte.',mod:A=>{A.alc*=1.55;A.dano*=1.7;A.radio=2}}],
 cetro:[{id:'dos',n:'Dos puertas',d:'Abre un portal delante y otro detrás de ti, y queman un 50% más.',mod:A=>{A.puertas=2;A.dano*=1.5}},
  {id:'voraz',n:'Puerta voraz',d:'Un portal un 50% más grande, que dura un segundo más y quema sin parar.',mod:A=>{A.boca=1.5;A.mas=1;A.quema=1}}]});
Object.assign(EVOS,{
 lanzaluz:{obj:'reloj',n:'Mediodía',d:'La luz sale en cruz: adelante, atrás y a los lados.',mod:A=>{A.dano*=1.7;A.cruz=1}},
 anilloglif:{obj:'placa',n:'Corona de glifos',d:'Los anillos giran un 20% más lejos, golpean más a menudo y borran las balas enemigas que tocan.',mod:A=>{A.dano*=1.8;A.alc*=1.2;A.cd*=.7;A.borra=1}},
 cetro:{obj:'iman',n:'Puerta hambrienta',d:'El portal arrastra a los enemigos y, al cerrarse, estalla: más fuerte cuantas más balas se haya tragado.',mod:A=>{A.dano*=1.6;A.hambre=1}}});
SINERGIAS.push({et:'precursor',n:2,id:'pr2',d:'En el Arca, el daño carga el pulso de la llave un 50 % más rápido'},{et:'precursor',n:3,id:'pr3',d:'En el Arca, el pulso de la llave dura el doble'});
CAMP_DATOS.arca.stock=s=>{const ks=Object.keys(ARMAS).filter(k=>(ARMAS[k].et||[]).includes('precursor')&&!s.some(it=>it.id===k));if(ks.length)s.push({k:'arma',id:pick(ks),t:1})};
ARMA_TIPOS.lanzaluz=(A,w,p,cs,cad,dmg,alc)=>{const tg=near(p.x,p.y,C.en,alc+10);if(!tg||w.cd>0)return;w.cd=A.cd/cad;p.face=tg.x>p.x?1:-1;
 const ox=p.x+p.face*8,oy=p.y-4,a=Math.atan2(tg.y-oy,tg.x-ox),h=A.haces||1;
 /* los ángulos de cada rayo: el abanico, y con Mediodía también atrás y a los lados (más cortos) */
 const L=Array.from({length:h},(_,i)=>[a+(i-(h-1)/2)*.24,alc]);if(A.cruz)for(const g of[Math.PI/2,Math.PI,-Math.PI/2])L.push([a+g,alc*.7]);
 for(const[an,lg]of L){const x0=A.cruz?p.x:ox,ex=x0+Math.cos(an)*lg,ey=oy+Math.sin(an)*lg,n=quemaLuz(x0,oy,ex,ey,dmg,A.col);C.atravesados=Math.max(C.atravesados||0,n);
  (C.rayosLuz||(C.rayosLuz=[])).push({ox:x0,oy,ex,ey,t:A.queda||.16,t0:A.queda||.16,dmg:A.queda?dmg*.4:0,tk:.2,ancho:A.queda?1.5:1})}sfx('laser',p.x)};
/* golpea a todo lo que toca un rayo y dice a cuántos */
function quemaLuz(ox,oy,ex,ey,dmg,col){let n=0;for(const e of C.en)if(e.hp>0&&!e.bajo&&segd(e.x,e.y,ox,oy,ex,ey)<e.E.r*.7+3){golpe(e,dmg,col);n++}return n}
ARMA_TIPOS.anilloG=()=>{};
ARMA_TIPOS.cetro=(A,w,p,cs,cad,dmg,alc)=>{if(w.cd>0)return;const tg=near(p.x,p.y,C.en,alc+60);if(!tg)return;w.cd=A.cd/cad;const a=Math.atan2(tg.y-p.y,tg.x-p.x);
 for(const g of A.puertas===2?[0,Math.PI]:[0]){const s=A.boca||1,d=26*(s>1?1.25:1);(C.portalesC||(C.portalesC=[])).push({x:p.x+Math.cos(a+g)*d,y:p.y-4+Math.sin(a+g)*d,t:1.4+(A.mas||0),dmg,hit:[],s,quema:A.quema,hambre:A.hambre,n:0,tk:.4})}sfx('escudo',p.x)};
GANCHOS.push({
 actualiza(dt){const p=C.pl;if(!p)return;
  for(const r of C.rayosLuz||[]){r.t-=dt;if(r.dmg&&(r.tk-=dt)<=0){r.tk=.2;quemaLuz(r.ox,r.oy,r.ex,r.ey,r.dmg,'#ffd86a')}}if(C.rayosLuz)C.rayosLuz=C.rayosLuz.filter(r=>r.t>0);
  /* el anillo de glifos gira y golpea */
  if(!C.ship&&p.armas){const w=p.armas.find(q=>ARMAS[q.a.id].tipo==='anilloG'),A=w&&armaStat(w.a),n=w?(w.a.t>=3?2:1)+(A.orbes||0):0,rr=A&&A.radio||1;C.anillosG=[];
   for(let i=0;i<n;i++){const a=C.t*4+i*6.283/n,x=p.x+Math.cos(a)*A.alc,y=p.y-4+Math.sin(a)*A.alc*.73;C.anillosG.push([x,y,rr,A.borra]);
    if(A.borra)for(const b of C.eb)if(b.life>0&&Math.hypot(b.x-x,b.y-y)<6+4*rr){b.life=0;C.glifBalas=(C.glifBalas||0)+1;C.fx.push({x:b.x,y:b.y,vx:0,vy:0,life:.15,col:'#ffd86a',big:1})}
    for(const e of C.en)if(e.hp>0&&!e.bajo&&(e.oag||0)<=C.t&&Math.hypot(e.x-x,e.y-y)<e.E.r+2+3*rr){e.oag=C.t+A.cd;golpe(e,A.dano*C.cs.dano,'#e0b84a');C.golpesG=(C.golpesG||0)+1}}}
  /* los portales del cetro se tragan las balas y queman a lo que los toca */
  if(C.portalesC){for(const q of C.portalesC){q.t-=dt;for(const b of C.eb)if(b.life>0&&Math.hypot(b.x-q.x,b.y-q.y)<22*q.s){b.life=0;q.n++;C.tragadas=(C.tragadas||0)+1}
   /* Puerta voraz: cada cuatro décimas vuelve a quemar a los que siguen dentro */
   if(q.quema&&(q.tk-=dt)<=0){q.tk=.4;q.hit=[]}
   /* Puerta hambrienta: tira de los enemigos (menos de los jefes) y estalla al cerrarse */
   if(q.hambre){for(const e of C.en){if(e.hp<=0||e.bajo||e.E.jefe||e.E.fija)continue;const dx=q.x-e.x,dy=q.y-e.y,d=Math.hypot(dx,dy);if(d<82&&d>6){const k=Math.min(d,80*dt);e.x+=dx/d*k;e.y+=dy/d*k}}if(q.t<=0){explosion(q.x,q.y,(28+14*q.s)*areaMul(),q.dmg*(1.3+Math.min(8,q.n)*.35)*(q.quema?.75:1));C.cierres=(C.cierres||0)+1}}
   for(const e of C.en)if(e.hp>0&&!q.hit.includes(e)&&Math.hypot(e.x-q.x,e.y-q.y)<e.E.r+10*q.s){q.hit.push(e);golpe(e,q.dmg,'#ffd86a')}}C.portalesC=C.portalesC.filter(q=>q.t>0)}},
 dibujaAire(g){g.save();g.globalCompositeOperation='lighter';
  for(const r of C.rayosLuz||[]){g.globalAlpha=Math.min(1,r.t/.16);const an=(r.ancho||1)*(r.dmg?.85+.15*Math.sin(C.t*40):1);for(const[w,c]of[[4,'#6a5020'],[2,'#ffd86a'],[.8,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w*an;g.beginPath();g.moveTo(r.ox,r.oy);g.lineTo(r.ex,r.ey);g.stroke()}}
  g.globalCompositeOperation='source-over';g.globalAlpha=1;
  for(const[x,y,rr,bo]of C.anillosG||[]){const r=2+2*rr;g.strokeStyle=OUT;g.lineWidth=3;g.beginPath();g.arc(x,y,r,0,6.283);g.stroke();g.strokeStyle=bo?KL:KO;g.lineWidth=1.6;g.beginPath();g.arc(x,y,r,0,6.283);g.stroke();g.fillStyle=KL;g.fillRect(x-.7,y-.7,1.4,1.4);if(rr>1||bo)for(let i=0;i<4;i++){const a=C.t*5+i*1.571;g.fillStyle=KO;g.fillRect(x+Math.cos(a)*(r+2.4)-.7,y+Math.sin(a)*(r+2.4)-.7,1.4,1.4)}}
  for(const q of C.portalesC||[]){g.globalAlpha=Math.min(1,q.t*2);g.strokeStyle=KO;g.lineWidth=2;const s=q.s;g.beginPath();g.ellipse(q.x,q.y,12*s,16*s,0,0,6.283);g.stroke();g.fillStyle='#120e16';g.beginPath();g.ellipse(q.x,q.y,9*s,13*s,0,0,6.283);g.fill();const al=g.globalAlpha;g.fillStyle=q.quema?'#ff9a3c':KL;g.globalAlpha=al*.5;g.beginPath();g.ellipse(q.x,q.y,5*s,8*s,0,0,6.283);g.fill();
   /* la que tira de los enemigos: motas de oro que caen hacia dentro */
   if(q.hambre){g.globalAlpha=al;for(let i=0;i<10;i++){const k=(C.t*1.6+i*.1)%1,a=i*2.4+k*2,R=(1-k)*60*s+8;g.fillStyle=i%2?KO:KL;g.fillRect(q.x+Math.cos(a)*R-.8,q.y+Math.sin(a)*R*.8-.8,1.6,1.6)}}}
  g.restore()}});

/* ---------- el sector 2 ---------- */
CAMP_DATOS.arca.sectores.push({n:'Los Anillos',d:'Anillos gigantes giran alrededor del Arca. Dentro hay estaciones precursoras abandonadas, y Ojo Rojo caza entre ellas.',planeta:'anillos',pc:['#2a2630','#4a4030','#e0b84a'],jefe:'cazadorJ',esp:15,mus:15,
 perseguidor:{n:'Ojo Rojo y sus piratas',corto:'Ojo Rojo',de:'de Ojo Rojo',barra:'Ojo Rojo te persigue',alcanza:'¡Ojo Rojo te ha alcanzado!',
  emboscada:()=>({en:{fragata:.35,minador:.5,kami:.6,navecaz:.6},titulo:'¡Ojo Rojo y sus piratas!'})},
 aviso:'Los anillos giran: cada dos saltos, algunas rutas cambian de destino. Las que van a girar brillan en oro un salto antes. Ojo Rojo te pisa los talones.',
 mapaListo:ponPuertas,rutaVisible:rutaVisibleArc,dibujaRuta:dibujaPuerta,dibujaMapaExtra:(g,t)=>{barraLlave(g,t);dibujaGiro(g,t)},clickBloqueado:clickPuerta,
 trasSalto:(msgs,n)=>{premioPuerta(msgs,n);giroAnillos(msgs);cantoresArca(msgs)},trasGanar:trasGanarArc,
 elite:()=>({modo:'C',fondo:'anillos',oleadas:1,dur:999,en:{pir:.8,cazadorC:.3},jefe:'ojorec2',botin:'cr',titulo:'Ojo Rojo, otra vez',geiser:0}),
 combJefe:()=>({modo:'B',fondo:'nebulosa',oleadas:1,dur:999,en:{navecaz:.6},jefe:'cazadorJ',botin:'chatarra',titulo:'El Cazador del Comprador',rocas:2})});
CAMP_DATOS.arca.escala=[1.15,1.45,1.8];
/* los combates de cada tipo de destino, según el sector */
Object.assign(CAMP_DATOS.arca.combates,{
 mercante:s=>s===2?{en:{vigia:1,selloP:.3,garra:.6,cazadorC:.4},titulo:'Una estación precursora abandonada'}:{en:{tir:1.4,escudero:.8,granaderoP:1,bruto:.3},titulo:'Abordaje a un carguero de la Armada'},
 base:s=>s===2?{en:{pir:1.6,tir:.8,cazadorC:.6,bruto:.4},titulo:'La guarida de Ojo Rojo en un anillo',prisioneros:0}:{en:{tir:1.2,escudero:.7,granaderoP:.35,vigia:.3},titulo:'Asalto al puesto de la Armada en las ruinas',prisioneros:0},
 planeta:s=>s===2?{en:{cazadorC:1,vigia:.8,garra:.5,pir:.6},titulo:'Dentro de los anillos',geiser:0}:{en:{vigia:1.2,garra:.5,selloP:.25,granaderoP:.3},titulo:'Las ruinas de la Antesala',geiser:0},
 pecio:s=>s===2?{en:{navecaz:.8,orbe:.6,caza:.8,fragata:.2},titulo:'Restos entre los anillos'}:{en:{heraldom:1,orbe:.7,caza:.8},titulo:'Restos de leviatán ante el Arca'},
 defensa:s=>s===2?{en:{pir:1.6,cazadorC:.6},titulo:'Los piratas de Ojo Rojo te abordan'}:{en:{tir:1.6,granaderoP:1},titulo:'La Armada te aborda'}});
/* ---------- escenarios: los Anillos (tierra) y su espacio ---------- */
PLA_EXTRA.anillos={rp:['#2a2420','#302a24','#36302a','#3e3730','#463e36'],sinNido:1,dib(x,rnd,pools,jefe){
 /* el suelo curvo del anillo: bandas de oro gastado */
 for(let k=0;k<6;k++){const R=180+k*70;x.strokeStyle=k%2?'#4a4030':'#5a4a30';x.lineWidth=10;alfa(x,.55,()=>{x.beginPath();x.arc(W/2,H+260,R,Math.PI*1.08,Math.PI*1.92);x.stroke()});
  x.strokeStyle=KO2;x.lineWidth=.8;alfa(x,.5,()=>{x.beginPath();x.arc(W/2,H+260,R+6,Math.PI*1.08,Math.PI*1.92);x.stroke()})}
 /* glifos en las bandas */
 for(let i=0;i<40;i++){const a=Math.PI*(1.1+rnd()*.8),R=180+(rnd()*6|0)*70,X=W/2+Math.cos(a)*R,Y=H+260+Math.sin(a)*R;if(Y<0||Y>H)continue;x.fillStyle=KO2;x.fillRect(X-1.5,Y-1.5,3,3);x.fillStyle='#1a1620';x.fillRect(X-.3,Y-1,.6,2)}
 /* columnas y luces del anillo */
 for(const[X,Y]of sitiosE(rnd,5)){siluetaE(x,[[X-5,Y],[X-4,Y-24],[X+4,Y-24],[X+5,Y]],K3,'#06050a');x.fillStyle=KO;x.fillRect(X-4,Y-24,8,2);pools.push([X,Y-12,26,KL,.2])}
 for(let i=0;i<5;i++)pools.push([rnd()*W,rnd()*H,40,KO,.14])}};
ESP_EXTRA[15]={neb:[['#100e12','#16121a','#1c1622','#241c2a'],['#14100a','#1c160c','#241c10','#2c2214']],pc:['#2a2630','#4a4030','#e0b84a'],dib(x,rnd,pools){
 /* los anillos cruzan el espacio: arcos de oro enormes */
 for(let k=0;k<3;k++){const cx=W*(.2+rnd()*.6),cy=H*(rnd()<.5?-.6:1.6),rx=W*(.7+rnd()*.4),ry=H*(.9+rnd()*.3);x.strokeStyle=KO2;x.lineWidth=6-k*1.5;alfa(x,.45,()=>{x.beginPath();x.ellipse(cx,cy,rx,ry,(rnd()-.5)*.4,0,6.283);x.stroke()});
  x.strokeStyle=KO;x.lineWidth=.8;alfa(x,.4,()=>{x.beginPath();x.ellipse(cx,cy,rx-4,ry-4,0,0,6.283);x.stroke()})}
 for(let i=0;i<12;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=rnd()<.5?KL:'#ffffff';x.fillRect(X,Y,1,1);pools.push([X,Y,8,KL,.25])}}};
SECT_MUS[14]={raiz:38,modo:'eolico',prog:[0,6,3,4],bpm:72,bpmC:118};
Object.assign(MELOS,{mapa15:'0:8 3:8|7:12 .:4|5:8 3:8|2:12 .:4|0:8 2:8|3:8 7:8|5:4 3:4 2:8|0:16',
 combate15:'0:2 3:2 5:4 3:2 5:2 7:4|8:2 7:2 5:4 3:8|0:2 3:2 7:2 8:2 10:4 8:4|7:4 5:4 3:8'});
/* ---------- escenas del sector 2 ---------- */
Object.assign(ESCENAS,{
 arc_lug2:[{q:'voz',t:'En el pasillo del anillo, una figura medio de metal bloquea el paso. Su ojo ya no es rojo: brilla en oro.'},
  {q:'ojo',t:'¿Te gusta mi ojo nuevo, contramaestre? Precursor. El Comprador no repara en gastos.'},{q:'cap',t:'Sigues siendo el mismo, con más luces.'},{q:'ojo',t:'Y tú sigues llevando algo que no es tuyo.'}],
 arc_jefe2:[{q:'voz',t:'Una sombra con forma de raya se despega del anillo. Sus dos ojos de oro se encienden: la marca del Comprador.'},
  {q:'comprador',t:'Capitán. Has llegado más lejos que nadie. Más lejos que la última vez, incluso.'},{q:'cap',t:'¿La última vez?'},{q:'comprador',t:'Mi cazador te acompañará el resto del camino. Por las buenas o por las malas.'}],
 arc_vence2:[{q:'voz',t:'El Cazador se pierde entre los anillos, humeando. El comunicador se apaga con una risa tranquila.'},
  {q:'voz',t:'Los anillos se detienen. En el centro, por fin, el Arca: una puerta del tamaño de una luna, cerrada.'}]});
delete ESCENAS.arc_final;
ESCENAS.arc_final=[{q:'voz',t:'El Cazador se pierde entre los anillos, humeando. El comunicador se apaga con una risa tranquila.'},
 {q:'voz',t:'Fin provisional: el Arca sigue en el sector 3, el Corazón, que todavía está en construcción.'}];
CAMP_DATOS.arca.fin={t:'Los Anillos quedan atrás',d:'El Cazador huye. En el centro de los anillos, el Arca espera.'};

/* =====================================================================================
   Fase 3 · Sector 3: el Corazón del Arca. Las tres cerraduras (una columna de la carta por fragmento:
   pases por donde pases, abres una de cada), todos los perseguidores a la vez (a veces se pelean entre ellos),
   Hask con armadura precursora (lugarteniente) y el Guardián del Arca en dos combates (jefe).
   ===================================================================================== */
/* ---------- las cerraduras: tipos de destino, iconos y la marca en la carta ---------- */
const CERR={zumbido:'cerrZ',reflejo:'cerrR',eco:'cerrE'},FRAG_CERR={cerrZ:'zumbido',cerrR:'reflejo',cerrE:'eco'};
const ICO_CERR=f=>[['e',15,15,12,12,KO2],['e',15,15,10,10,K1],
 ...[['zumbido',-90],['reflejo',30],['eco',150]].flatMap(([k,a])=>{const x=15+Math.cos(a*Math.PI/180)*6,y=15+Math.sin(a*Math.PI/180)*6;return k===f?[['e',x,y,3,3,K3],['e',x,y,2.4,2.4,COL_FRAG[k],{glow:1}]]:[['e',x,y,1.8,1.8,K4]]}),['e',15,15,2,2,KO]];
for(const[f,t]of Object.entries(CERR))TIPOS[t]={n:'Cerradura del '+NOM_FRAG_A[f],t:'CERRADURA',col:COL_FRAG[f],d:'Una de las tres cerraduras del Arca, con la marca del '+NOM_FRAG_A[f]+'.'};
ICONOS_EXTRA.push(()=>({cerrZ:raster(30,30,ICO_CERR('zumbido')),cerrR:raster(30,30,ICO_CERR('reflejo')),cerrE:raster(30,30,ICO_CERR('eco'))}));
const cerrAbiertas=()=>FRAGS.filter(f=>P&&P.cerr&&P.cerr[f]).length;
/* el final cálido del Velo deja la cerradura del Reflejo medio abierta */
const reflejoMedio=()=>!!(LEG.finales&&LEG.finales.velo==='calido');
/* la carta del Corazón: tres columnas son cerraduras (todas las de la columna, del mismo fragmento). Hask espera
   en la penúltima columna. Sin atajos que se salten una cerradura; la ruta al jefe se abre con las tres */
function mapaCorazon(M){const col=c=>M.nodos.filter(n=>n.col===c);
 const tienda=[3,4].find(c=>col(c).some(n=>n.tipo==='estacion'))||3,cols=[2,tienda===3?4:3,5];M.cerrCols=cols;
 for(const n of M.nodos)if(n.tipo==='elite')n.tipo='mercante';
 cols.forEach((c,i)=>{for(const n of col(c)){n.tipo=CERR[FRAGS[i]];n.frag=FRAGS[i]}});
 const c6=col(6).filter(n=>n.tipo!=='estacion');if(c6.length)c6[0].tipo='elite';
 M.enl=M.enl.filter(l=>!(l[2]&&cols.includes(M.nodos[l[0]].col+1)));
 ponPuertas(M)}
const rutaVisibleCor=l=>rutaVisibleArc(l)&&!(P&&P.mapa&&l[1]===P.mapa.jefe&&cerrAbiertas()<3);
/* la ruta al jefe, cerrada: línea de oro con la cerradura grande y las gemas que ya se han abierto */
function dibujaCorazon(g,l,t){if(l[4]&&l[4].puerta){dibujaPuerta(g,l,t);return}const M=P.mapa;if(l[1]!==M.jefe)return;
 const[ax,ay]=mapaPos(M.nodos[l[0]]),[bx,by]=mapaPos(M.nodos[l[1]]),mx=(ax+bx)/2,my=(ay+by)/2;g.save();g.globalAlpha=.45;g.strokeStyle=KO2;g.lineWidth=1;g.setLineDash([2,3]);g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.stroke();g.setLineDash([]);
 g.globalAlpha=.9;g.strokeStyle=KO;g.beginPath();g.arc(mx,my,5,0,6.283);g.stroke();FRAGS.forEach((f,i)=>{const a=-1.57+i*2.094,on=P.cerr&&P.cerr[f];g.fillStyle=on?COL_FRAG[f]:'#3a3442';g.globalAlpha=on?.7+.3*Math.sin(t*3+i):.6;g.fillRect(mx+Math.cos(a)*3-1,my+Math.sin(a)*3-1,2,2)});g.restore()}
/* en la carta: las cargas de la llave y las cerraduras abiertas */
function barraCorazon(g,t){barraLlave(g,t);const x=346,y=82,n=cerrAbiertas();g.save();g.font='5px Silkscreen';g.textAlign='left';g.fillStyle='#000a';g.fillText('CERRADURAS · '+n+' DE 3',x+.5,y-3.5);g.fillStyle=KO;g.fillText('CERRADURAS · '+n+' DE 3',x,y-4);
 FRAGS.forEach((f,i)=>{const on=P.cerr&&P.cerr[f],cx=x+5+i*12;g.globalAlpha=on?.95:.4;g.fillStyle=on?COL_FRAG[f]:'#3a3442';g.beginPath();g.arc(cx,y+4,3,0,6.283);g.fill();if(on){g.globalAlpha=.35+.25*Math.sin(t*3+i);g.beginPath();g.arc(cx,y+4,5,0,6.283);g.fill()}});g.restore()}
/* ---------- los combates de las cerraduras: cada uno con el eco de su campaña ---------- */
function cfgCerr(f){const s=3;
 if(f==='zumbido')return combateDe('planeta',s,{modo:'C',fondo:'corazon',oleadas:3,dur:22,en:{bug:1.6,zangano:1,larva:.6,ariete:.4,tejedora:.3},botin:'mineral',titulo:'La cerradura del Zumbido',geiser:0,cerradura:f});
 if(f==='eco')return combateDe('pecio',s,{modo:'B',oleadas:3,dur:20,en:{pez:2.2,polipo:.6,heraldom:.4},botin:'chatarra',titulo:'La cerradura del Eco',rocas:2,cerradura:f});
 if(reflejoMedio())return combateDe('planeta',s,{modo:'C',fondo:'corazon',oleadas:1,dur:20,en:{astilla:1,prismatico:.5},botin:'cr',titulo:'La cerradura del Reflejo, medio abierta',geiser:0,cerradura:f});
 const regla=pick(Object.keys(REGLAS));
 return combateDe('planeta',s,{modo:'C',fondo:'corazon',oleadas:1,dur:regla==='sinDisparar'?30:999,regla,prueba:1,sinArmas:regla==='sinDisparar',en:{astilla:1,prismatico:.5,lente:.4},botin:'cr',mult:.6,geiser:0,
  titulo:'La cerradura del Reflejo: '+REGLAS[regla].t.toLowerCase(),mas:regla==='sinDisparar'?1:.5,cerradura:f})}
const DESC_CERR={
 zumbido:'Una ranura verde en una pared de oro. Al acercar la carta, el suelo zumba: algo del Enjambre duerme dentro de la cerradura, y despierta.',
 reflejo:'Una ranura azul rodeada de cristales del Velo. Una voz sin boca dice: «Muéstranos cómo te mueves». Si no superas su regla, la cerradura no se abre.',
 eco:'Una ranura cian que canta como un leviatán. El canto llama a los peces del vacío, y las ondas empujan.'};
function abreCerr(f){P.cerr=P.cerr||{};P.cerr[f]=1;cambiaLlave(1);sfx('moneda');const n=cerrAbiertas();
 return'La gema del '+NOM_FRAG_A[f]+' se enciende y la cerradura gira. La llave gana una carga. '+(n>=3?'Las tres cerraduras están abiertas: el camino al Guardián queda libre.':'Cerraduras abiertas: '+n+' de 3.')}
function llegaCerr(n,av){const f=n.frag||FRAG_CERR[n.tipo],tit='Cerradura del '+NOM_FRAG_A[f],img=ICONOS_MAPA&&ICONOS_MAPA[n.tipo];
 if(P.cerr&&P.cerr[f]){cerrarNodo(n,'Esta cerradura ya está abierta: su gema brilla en '+(f==='zumbido'?'verde':f==='reflejo'?'azul':'cian')+'.',tit);return}
 const medio=f==='reflejo'&&reflejoMedio();
 nodoOpciones(n,av,'CERRADURA',COL_FRAG[f],tit,medio?'Los cristales del Velo reconocen la carta: esta cerradura ya está medio abierta. Solo queda un combate corto.':DESC_CERR[f],[
  {t:'Acercar la carta',ef:()=>{cerrarModales();toast('¡La cerradura despierta!');combatir(cfgCerr(f),()=>{
   if(f==='reflejo'&&!medio&&P.ultimaPrueba!=='ok'){P.cerrFallos=(P.cerrFallos||0)+1;P.nave.casco=Math.max(1,P.nave.casco-Math.round(cascoMax(P)*.05));guardar();irMapa();
    llegaCerr(n,'<div class="panel" style="padding:.6cqw"><span class="nota rd">La regla no se ha cumplido: la cerradura no se abre (−5% casco). Los cristales cambian la regla: puedes volver a intentarlo.</span></div>');return}
   cerrarNodo(n,abreCerr(f),tit)});return undefined}}],img)}
for(const t of Object.values(CERR))LLEGADAS[t]=llegaCerr;
/* la cerradura del Eco canta: ondas cian que salen de los bordes y empujan */
GANCHOS.push({actualiza(dt){if(!C.cfg||C.cfg.cerradura!=='eco'||!C.pl)return;C.cantoE=(C.cantoE??2)-dt;
 if(C.cantoE<=0){C.cantoE=4;const a=Math.random()*6.283,x=CW/2+Math.cos(a)*CW*.55,y=CH/2+Math.sin(a)*CH*.55;ondaK(x,y,Math.max(CW,CH),C.cfg.sector*2,COL_FRAG.eco,120);sfx('escudo');
  grito('cantoEco','¡La cerradura canta! ¡Las ondas cian empujan: crúzalas con la embestida!')}}});
GANCHOS.push({actualiza(){if(!C.cfg||!C.cfg.cerradura||!C.pl)return;const f=C.cfg.cerradura;
 if(f==='zumbido')grito('cerrZ','¡La cerradura del Zumbido! ¡Bichos del Enjambre! ¡El pulso de la llave los deja quietos más tiempo!');
 if(f==='reflejo'&&!C.cfg.regla)grito('cerrRmedio','¡Los cristales del Velo nos conocen! ¡La cerradura está medio abierta!')}});

/* ---------- todos los perseguidores a la vez: emboscadas con dos facciones, que a veces se pelean entre ellas ---------- */
const FAC_EN={armada:{caza:1.2,caza2:.6,fragluz:.4},piratas:{fragata:.3,minador:.4,kami:.5},comprador:{navecaz:.9}};
const FAC_N={armada:'la Armada de Hask',piratas:'los piratas de Ojo Rojo',comprador:'los cazadores del Comprador'},FAC_RINA={armada:'caza',piratas:'caza2',comprador:'navecaz'};
function emboscadaTodos(){const F=Object.keys(FAC_EN).sort(()=>Math.random()-.5).slice(0,2),en={};for(const f of F)for(const[k,v]of Object.entries(FAC_EN[f]))en[k]=(en[k]||0)+v;
 const rina=Math.random()<.34;return{en,titulo:rina?'¡'+FAC_N[F[0]][0].toUpperCase()+FAC_N[F[0]].slice(1)+' contra '+FAC_N[F[1]]+'!':'¡'+FAC_N[F[0]][0].toUpperCase()+FAC_N[F[0]].slice(1)+' y '+FAC_N[F[1]]+'!',armada:F.includes('armada')?1:0,rina:rina?F:null}}
/* en la riña, cada disparo quita una parte fija de la vida del blanco: así ningún bando arrasa al otro en dos segundos
   solo por tener naves más duras, y la riña dura lo que debe (hasta 7 s, o hasta que te acerques) */
const RINA_DANO=.05;
GANCHOS.push({
 actualiza(dt){const p=C.pl;if(!p||!C.cfg||!C.cfg.rina)return;const F=C.cfg.rina;
  /* al empezar: tres de cada facción, uno frente al otro, ya peleando */
  if(!C.rinaIni){C.rinaIni=1;C.rina=7;F.forEach((f,i)=>{for(let k=0;k<3;k++){const e=spawnEn(FAC_RINA[f],i?CW*.8:CW*.2,CH*.3+k*CH*.2);e.fac=f;e.rcd=Math.random()*.6;e.entra=0;C.rinaN=(C.rinaN||0)+1}});
   grito('rina','¡Se están matando entre ellos! ¡Déjalos o aprovecha, pero en cuanto te acerques irán a por ti!')}
  if(!(C.rina>0))return;C.rina-=dt;
  const rin=C.en.filter(e=>e.fac&&e.hp>0);if(rin.some(e=>Math.hypot(e.x-p.x,e.y-p.y)<90)||new Set(rin.map(e=>e.fac)).size<2)C.rina=0;
  if(!(C.rina>0)){banner('¡AHORA VAN A POR TI!',1.4);return}
  for(const e of rin){const o=near(e.x,e.y,rin.filter(q=>q.fac!==e.fac),9999);if(!o)continue;const a=Math.atan2(o.y-e.y,o.x-e.x),d=Math.hypot(o.x-e.x,o.y-e.y);e.mira=a;e.face=o.x>e.x?1:-1;
   if(d>140){e.x+=Math.cos(a)*30*dt;e.y+=Math.sin(a)*30*dt}e.rcd-=dt;if(e.rcd<=0){e.rcd=.7;(C.tirosRina||(C.tirosRina=[])).push({x:e.x,y:e.y,o,t:.25,col:e.fac==='armada'?'#9fd8ff':e.fac==='comprador'?'#ffd86a':'#ff4d6d'});C.golpeRina=1;golpe(o,o.max*RINA_DANO);C.golpeRina=0;C.rinaGolpes=(C.rinaGolpes||0)+1}}
  for(const q of C.tirosRina||[])q.t-=dt;if(C.tirosRina)C.tirosRina=C.tirosRina.filter(q=>q.t>0)},
 dibujaAire(g){if(!C.tirosRina)return;g.save();g.globalCompositeOperation='lighter';for(const q of C.tirosRina){const k=1-q.t/.25,x=q.x+(q.o.x-q.x)*k,y=q.y+(q.o.y-q.y)*k;g.globalAlpha=.9;g.strokeStyle=q.col;g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x-(q.o.x-q.x)*.08,y-(q.o.y-q.y)*.08);g.stroke()}g.restore()}});
/* el golpe de una facción a otra no carga tu pulso: solo cuenta lo que haces tú */
const _golpeRina=golpe;golpe=function(e,d,...r){if(C&&C.golpeRina){const q=C.pulso?C.pulso.c:0;_golpeRina(e,d,...r);if(C.pulso)C.pulso.c=q;return}_golpeRina(e,d,...r)};

/* ---------- el sector 3 ---------- */
CAMP_DATOS.arca.sectores.push({n:'El Corazón del Arca',d:'Dentro del Arca: salas doradas, glifos que se encienden y, al fondo, la puerta. Todos los que querían la carta han llegado a la vez.',planeta:'corazon',pc:['#2a2630','#5a4a30','#fff4d0'],jefe:'guardianF',esp:16,mus:16,
 perseguidor:{n:'Todos a la vez',corto:'Todos',de:'de todos',barra:'Todos te persiguen',alcanza:'¡Te han alcanzado! Y no vienen solos.',emboscada:emboscadaTodos},
 aviso:'Las tres cerraduras: en tres columnas de la carta, cada destino es una cerradura de un fragmento. Ábrelas para llegar al Guardián. Todos te persiguen a la vez, y la amenaza sube más deprisa.',
 mapaListo:mapaCorazon,rutaVisible:rutaVisibleCor,dibujaRuta:dibujaCorazon,dibujaMapaExtra:barraCorazon,clickBloqueado:clickPuerta,
 /* todos a la vez: la persecución sube un 50 % más */
 trasSalto:(msgs,n)=>{premioPuerta(msgs,n);P.amenaza+=Math.round(avancePersecucion()*.5)},trasGanar:trasGanarArc});
/* los combates de siempre en el Corazón */
for(const[k,v]of Object.entries({
 mercante:{en:{vigia:1,garra:.6,selloP:.35,granaderoP:.4},titulo:'Una sala de guardia precursora'},
 base:{en:{tir:1,escudero:.6,granaderoP:.5,cazadorC:.5,pir:.6},titulo:'El campamento de los que llegaron antes',prisioneros:0},
 planeta:{en:{vigia:.8,garra:.5,cazadorC:.6,granaderoP:.5},titulo:'Las salas doradas',geiser:0},
 pecio:{en:{heraldom:1,orbe:.6,navecaz:.6,caza:.5},titulo:'Las defensas del Arca'},
 defensa:{en:{tir:1,pir:1,cazadorC:.5},titulo:'Te abordan en la puerta del Arca'}})){const prev=CAMP_DATOS.arca.combates[k];CAMP_DATOS.arca.combates[k]=s=>s===3?{...v}:prev(s)}
/* ---------- escenarios: las salas doradas del Corazón (tierra) y el interior del Arca (espacio) ---------- */
PLA_EXTRA.corazon={rp:['#2a2418','#302a1c','#363020','#3e3624','#463e2a'],sinNido:1,dib(x,rnd,pools,jefe){
 /* losas de oro gastado con glifos */
 for(let gx=0;gx<W;gx+=40)for(let gy=0;gy<H;gy+=40){if(rnd()<.55){x.strokeStyle=KO2;alfa(x,.22,()=>{x.lineWidth=.8;x.strokeRect(gx+2,gy+2,36,36)})}
  if(rnd()<.22){x.fillStyle=KO2;x.fillRect(gx+17,gy+16,6,8);x.fillStyle='#2a2418';x.fillRect(gx+19.6,gy+17.6,.8,4.8);pools.push([gx+20,gy+20,12,KO,.18])}}
 /* columnas de obsidiana con bandas de oro */
 for(const[X,Y]of sitiosE(rnd,5)){siluetaE(x,[[X-6,Y],[X-6,Y-30],[X+6,Y-30],[X+6,Y]],K3,'#06050a');x.fillStyle=KO;x.fillRect(X-6,Y-30,12,2);x.fillRect(X-6,Y-14,12,1.4);pools.push([X,Y-16,24,KL,.2])}
 /* la luz blanca de la puerta, al fondo */
 pools.push([W/2,-20,220,'#fff4d0',.22]);pools.push([W/2,20,120,'#ffffff',.18]);
 for(let i=0;i<5;i++)pools.push([rnd()*W,rnd()*H,40,KO,.12])}};
ESP_EXTRA[16]={neb:[['#120e0a','#1a140c','#221a10','#2c2214'],['#16120e','#201810','#2a2014','#342818']],pc:['#2a2630','#5a4a30','#fff4d0'],dib(x,rnd,pools){
 /* las paredes del Arca: arcos de oro que se cierran alrededor */
 for(let k=0;k<4;k++){const r=W*(.55+k*.14);x.strokeStyle=k%2?KO2:'#5a4a30';x.lineWidth=5-k;alfa(x,.4,()=>{x.beginPath();x.ellipse(W/2,H/2,r,r*.62,0,0,6.283);x.stroke()})}
 /* glifos que flotan */
 for(let i=0;i<26;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=rnd()<.5?KO:KO2;x.fillRect(X,Y,2,3);pools.push([X,Y,6,KL,.2])}
 /* la luz blanca de la puerta */
 pools.push([W/2,H*.15,160,'#fff4d0',.2])}};
SECT_MUS[15]={raiz:41,modo:'armonica',prog:[0,5,6,4],bpm:62,bpmC:122};
Object.assign(MELOS,{mapa16:'0:8 2:8|4:12 .:4|7:8 6:8|4:12 .:4|2:8 4:8|6:8 7:8|9:4 7:4 6:8|7:16',
 combate16:'0:2 4:2 7:4 6:2 4:2 2:4|0:2 2:2 4:4 7:8|9:2 7:2 6:2 4:2 7:4 9:4|11:4 9:4 7:8'});


/* =====================================================================================
   Fase 3, bloque B: Hask con armadura precursora (lugarteniente) y el Guardián del Arca en dos combates (jefe):
   fuera, en el espacio (anillos que barren y su propio pulso), y ante la puerta, en tierra (tres fases, una por fragmento;
   solo el pulso de la llave le abre la máscara). Los dibujos salen del catálogo (herramientas/arca/).
   ===================================================================================== */
/* haskarm B (46×56): la exoarmadura de bronce; dentro, la cara de Hask tras un visor cian */
const HASKV='#7fe3ff';
const HASKARM=f=>[
  ['e',23,54,14,2.4,'#0a0806'],['r',13,38,7,15-f,K1],['r',26,38,7,15-(1-f),K2],['r',12,50-f,9,4,K3],['r',25,50-(1-f),9,4,K3],
  ['p',[9,16,37,16,35,40,11,40],K1,{g:'m'}],['p',[23,16,37,16,35,40,23,40],K2,{g:'m'}],['r',11,30,24,1.6,KO],
  ['e',6,22,5,6,K3],['e',40,22,5,6,K3],['r',3,26,6,12,K1],['r',37,26,6,12,K2],['e',6,40,3.4,3,KO2],...luzK(40,39,1.6),
  ['r',16,5,14,12,K3],['r',18,8,10,6,'#1a3a48'],['e',23,11.4,3,3.2,'#d49a6a'],['r',21.4,10.4,1,1,'#1a1a22'],['r',24,10.4,1,1,'#1a1a22'],['r',18,8,10,.8,HASKV,{glow:1}],['r',18,13.4,10,.6,HASKV,{glow:1}],
  ...gorraA(23,1.6),...luzK(23,24,2.2),...DT([['l',9,16,11,40,.6,KO3,.9]])];
/* guardianf A (70×62): la luna de anillos */
const GUARDIANF=f=>[
  ...anilloK(35,31,33,9,2,KO2,180,360),...anilloK(35,31,26,22,1.4,KO2,200+f*10,340+f*10),['e',35,31,20,20,K1],['e',33,29,16,16,K3],
  ...[0,1,2,3,4,5,6,7].map(i=>{const a=i*.785;return glifoK(35+Math.cos(a)*15-1,31+Math.sin(a)*15-1.4,2,2.8,KO2)}).flat(),['e',35,31,7,7,K2],...luzK(35,31,4.4),
  ...anilloK(35,31,33,9,2,KO,0,180),...anilloK(35,31,26,22,1.4,KO,20+f*10,160+f*10),...DT([['l',22,18,30,14,.6,KB,.8]])];
/* guardianp A (64×62): el coloso de la máscara; las gemas del pecho guardan el color de cada fragmento */
const GUARDIANP=f=>[
  ['e',32,60,26,3,'#0a0806'],['r',14,44,12,15,K3],['r',38,44,12,15,K2],['p',[12,18,52,18,48,46,16,46],K1,{g:'m'}],['p',[32,18,52,18,48,46,32,46],K2,{g:'m'}],
  ['p',[4,20,12,18,14,40-f,6,44-f],K3],['p',[60,20,52,18,50,40-f,58,44-f],K2],['e',6,46-f,4,3,KO2],['e',58,46-f,4,3,KO2],
  ['p',[24,2,40,2,42,12,32,18,22,12],KO],['p',[32,2,40,2,42,12,32,18],KO2],['r',26,8,4,1.4,K2],['r',34,8,4,1.4,K2],
  ...[[COL_FRAG.zumbido,22],[COL_FRAG.reflejo,32],[COL_FRAG.eco,42]].flatMap(([c,x])=>[['e',x,30,3.4,3.4,K3],['e',x,30,2.2,2.2,c,{glow:1}]]),['r',16,38,32,1.6,KO],
  ...DT([['l',12,18,16,46,.6,KO3,.9],['l',24,2,22,12,.5,KB,.9]])];
/* la copia de cristal: el coloso en pequeño y de cristal azul */
const COPIAG=f=>RE(SC(GUARDIANP(f),.5),{[K1]:'#2a6a88',[K2]:'#1e4e66',[K3]:'#4a98c0',[KO]:'#bfefff',[KO2]:'#7ddcf7',[KO3]:'#9fe6ff'});
const ESC_GUARD=1.7;
REG_ARC.push(()=>{regN('haskarm');reg('guardianF',Math.ceil(70*ESC_GUARD),Math.ceil(62*ESC_GUARD),f=>SCN(GUARDIANF(f),ESC_GUARD));
 regN('guardianP');regN('copiaG')});
Object.assign(JEFE_ICONO,{haskarm:()=>iconoN('haskarm',30,38),guardianF:()=>raster(42,38,SC(GUARDIANF(0),.6))});
RETR.guardian=()=>raster(32,30,T(PER_GUARDIANP(0),-15.6,3));NOMBRE.guardian='El Guardián';
Object.assign(ENEM,{
 haskarm:{k:'haskarm',vida:900,vel:34,dano:7,xp:20,ia:'jefe_haskarm',r:22,jefe:1,lug:1,n:'HASK, CON ARMADURA PRECURSORA',alMorir:()=>banner('¡HASK SE RETIRA, HERIDO!',2.2)},
 guardianF:{k:'guardianF',vida:1100,vel:0,dano:7,xp:30,ia:'jefe_guardianF',r:56,jefe:1,nave:1,n:'EL GUARDIÁN DEL ARCA'},
 guardianP:{k:'guardianP',vida:700,vel:0,dano:7,xp:30,ia:'jefe_guardianP',r:34,jefe:1,fija:1,n:'EL GUARDIÁN, ANTE LA PUERTA'},
 copiaG:{k:'copiaG',vida:22,vel:30,dano:4,xp:2,ia:'copiaG',r:13,cd:2.8,dist:140,trans:.75,d:'Copia de cristal del Guardián: dispara desde lejos y se rompe con poco.'}});
/* lo que Hask absorbe con el escudo (el golpe entero, antes de que el escudo lo anule) */
const _golpeHask=golpe;golpe=function(e,d,...r){if(C&&e&&e.k==='haskarm'&&e.esc>0&&e.hp>0){e.acum=(e.acum||0)+d;C.absorbido=(C.absorbido||0)+d}_golpeHask(e,d,...r)};
Object.assign(IA_NUEVAS,{
 /* Hask: escudo que absorbe y devuelve el daño en ondas, carga en línea y llama a sus soldados. Herido, todo más rápido */
 jefe_haskarm(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;
  e.ec=(e.ec??5)-dt;
  if(e.esc>0){e.esc-=dt;e.mulDano=0;
   if(e.esc<=0){const k=Math.min(2,1+(e.acum||0)/90);ondaK(e.x,e.y,260,e.dano*k,KO,150);if((e.acum||0)>40)setTimeout(()=>{if(C&&e.hp>0)ondaK(e.x,e.y,260,e.dano*k*.7,KL,150)},250);
    banner((e.acum||0)>40?'¡HASK DEVUELVE EL DAÑO!':'EL ESCUDO SE APAGA',1.2);sfx('explosion',e.x);C.devHask=(C.devHask||0)+1;e.acum=0;e.mulDano=undefined;e.ec=fu?5.5:7.5}
   return[ang,0]}
  if(e.ec<=0&&!e.carga){e.esc=2.6;e.acum=0;sfx('escudo',e.x);grito('haskEscudo','¡Hask levanta el escudo! ¡No le dispares: devolverá todo el daño en una onda!');return[ang,0]}
  e.cc=(e.cc??4)-dt;
  if(e.carga){const K=e.carga;K.t-=dt;
   if(K.f===0){if(K.t>.25)K.a=Math.atan2(p.y-e.y,p.x-e.x);if(K.t<=0){K.f=1;K.t=.55;sfx('carga',e.x);C.cargasHask=(C.cargasHask||0)+1}return[K.a,0]}
   if(K.t<=0){e.carga=null;e.cc=fu?3.5:5}return[K.a,330]}
  if(e.cc<=0){e.carga={f:0,t:.8,a:ang};grito('haskCarga','¡Hask va a cargar! ¡Apártate de la línea!');return[ang,0]}
  e.or=(e.or??6)-dt;if(e.or<=0){e.or=fu?8:11;for(const s of[-1,1])spawnEn(Math.random()<.5?'granaderoP':'tir',e.x+s*40,e.y+10);banner('¡A MÍ LA GUARDIA!',1.2);C.ordenesHask=(C.ordenesHask||0)+1;grito('haskOrden','¡Hask llama a sus soldados! ¡Que no te rodeen!')}
  if(e.cd<=0&&dT<260){for(let i=-1;i<=1;i++)disparoEn(e.x,e.y-8,p.x,p.y,e.dano*.5,HASKV,160,i*.16);e.cd=fu?1.6:2.2}
  if(dT<90)vel*=.3;return[ang,vel]},
 /* el Guardián, fuera: anillos con huecos que barren la sala, su propio pulso (te frena y te roba carga), ráfagas y drones */
 jefe_guardianF(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;e.x=CW/2+Math.sin(e.t*.22)*120;e.y=120+Math.sin(e.t*.4)*10;e.mira=Math.PI/2;
  e.ba=(e.ba??2)-dt;if(e.ba<=0){e.ba=fu?2.6:3.4;const n=fu?1:2,g0=Math.random()*6.283;
   (C.barridos||(C.barridos=[])).push({x:e.x,y:e.y,r:e.E.r,v:fu?95:80,huecos:[...Array(n)].map((_,i)=>g0+i*Math.PI),gira:(Math.random()<.5?-1:1)*.35,ancho:fu?.75:.95,dmg:e.dano,hit:0});
   sfx('escudo');grito('barrido','¡Los anillos del Guardián barren la sala! ¡Pasa por el hueco!')}
  e.pu=(e.pu??9)-dt;if(e.pu<=0&&!(e.cargaP>0)){e.cargaP=1.4;sfx('alarma');grito('pulsoG','¡El Guardián carga su propio pulso! ¡Embiste a través de la onda o te frenará!')}
  if(e.cargaP>0){e.cargaP-=dt;if(e.cargaP<=0){e.pu=fu?9:12;(C.pulsosG||(C.pulsosG=[])).push({x:e.x,y:e.y,r:e.E.r,hit:0,dmg:e.dano*.5});sfx('escudo');banner('EL GUARDIÁN USA LA LLAVE',1.2)}}
  if(e.cd<=0){const k=fu?12:8;for(let i=0;i<k;i++)disparoEn(e.x,e.y,e.x+Math.cos(i/k*6.283+e.t),e.y+Math.sin(i/k*6.283+e.t),e.dano*.5,KL,110);e.cd=fu?2:2.8}
  e.hm=(e.hm??6)-dt;if(e.hm<=0){e.hm=fu?8:11;for(const s of[-1,1])spawnEn('heraldom',e.x+s*80,e.y+40)}
  return[0,0]},
 /* el Guardián, ante la puerta: tres fases (Zumbido, Reflejo, Eco). Las balas apenas le hacen nada: el pulso le abre la máscara 6 s */
 jefe_guardianP(e,dt,tg,dT,ang,vel){const p=C.pl;e.x=CW/2;e.y=100;e.face=1;
  const fa=e.hp>e.max*2/3?0:e.hp>e.max/3?1:2,f=FRAGS[fa];e.frag=f;
  if(fa!==e.fase){if(e.fase!==undefined){banner(['','LA FASE DEL REFLEJO','LA FASE DEL ECO'][fa],1.6);sfx('alarma')}e.fase=fa;(e.fases||(e.fases=[])).push(fa);e.abierto=0}
  if((C.pulsosLlave||0)>(e.pv||0)){e.pv=C.pulsosLlave;e.abierto=6;e.aperturas=(e.aperturas||0)+1;banner('¡LA MÁSCARA SE ABRE!',1.2);sfx('nivel')}
  if(e.abierto>0)e.abierto-=dt;e.mulDano=e.abierto>0?2:.2;
  grito('guardianP','¡Las balas apenas le hacen nada! ¡Carga el pulso de la llave y suéltalo para abrirle la máscara!');
  /* la puerta, detrás, carga la llave poco a poco */
  const q=pulso();if(q.c<1){q.c=Math.min(1,q.c+dt*.05);if(q.c>=1){sfx('moneda');grito('pulsoListo','¡La llave está cargada! ¡Suelta el pulso con '+dichoPulso()+'!')}}
  if(f==='zumbido'){e.s1=(e.s1??1)-dt;if(e.s1<=0){e.s1=4;for(let i=0;i<4;i++)if(C.en.length<16)spawnEn(i%2?'zangano':'bug',e.x+(Math.random()-.5)*220,e.y+70);grito('guardianZ','¡La gema verde llama al Enjambre! ¡El pulso los deja quietos!')}}
  if(f==='reflejo'){e.s2=(e.s2??1)-dt;if(e.s2<=0){e.s2=7;for(const s of[-1,1])if(C.en.filter(o=>o.k==='copiaG'&&o.hp>0).length<4)spawnEn('copiaG',e.x+s*130,e.y+50);grito('copias','¡Copias de cristal del Guardián! ¡Se rompen con poco!')}}
  if(f==='eco'){e.s3=(e.s3??1)-dt;if(e.s3<=0){e.s3=2.4;ondaK(e.x,e.y+20,420,e.dano*.8,COL_FRAG.eco,120);sfx('escudo',e.x);grito('ecoG','¡Ondas del Eco! ¡Crúzalas con la embestida!')}}
  if(e.cd<=0){for(let i=-2;i<=2;i++)disparoEn(e.x,e.y+30,p.x,p.y,e.dano*.45,COL_FRAG[f],140,i*.17);e.cd=fa===2?2.4:2}
  return[0,0]},
 /* la copia de cristal: guarda la distancia y dispara en abanico */
 copiaG(e,dt,tg,dT,ang,vel){const E=e.E,p=C.pl;if(dT<E.dist-20)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
  if(e.cd<=0&&dT<E.dist+120){e.cd=E.cd;for(let i=-1;i<=1;i++)disparoEn(e.x,e.y-6,p.x,p.y,e.dano,COL_FRAG.reflejo,150,i*.2)}return[ang+Math.sin(C.t+e.wob)*.3,vel]}});
GANCHOS.push({
 actualiza(dt){const p=C.pl;if(!p)return;
  /* Hask no se sale de la sala al cargar */
  for(const e of C.en)if(e.k==='haskarm'&&e.hp>0){e.x=Math.max(30,Math.min(CW-30,e.x));e.y=Math.max(50,Math.min(CH-20,e.y))}
  /* los anillos del Guardián: se abren desde él, giran, y golpean y empujan si no pasas por el hueco */
  if(C.barridos){for(const b of C.barridos){b.r+=b.v*dt;b.huecos=b.huecos.map(h=>h+b.gira*dt);const d=Math.hypot(p.x-b.x,p.y-b.y)||1;
    if(!b.hit&&Math.abs(d-b.r)<8&&!(p.inv>0&&p.dash)){const a=Math.atan2(p.y-b.y,p.x-b.x),hueco=b.huecos.some(h=>Math.abs(((a-h)%6.283+9.425)%6.283-3.1416)<b.ancho/2);
     if(hueco)b.hit=1;else{b.hit=1;herirJugador(b.dmg,p.x,p.y);C.barridoGolpes=(C.barridoGolpes||0)+1;C.lanzado={vx:(p.x-b.x)/d*240,vy:(p.y-b.y)/d*240,t:.18}}}}
   C.barridos=C.barridos.filter(b=>b.r<Math.max(CW,CH)*1.2)}
  /* el pulso del Guardián: te frena y te roba la mitad de la carga de la llave */
  if(C.pulsosG){for(const o of C.pulsosG){o.r+=360*dt;const d=Math.hypot(p.x-o.x,p.y-o.y);if(!o.hit&&Math.abs(d-o.r)<10&&!(p.inv>0&&p.dash)){o.hit=1;p.lento=3;const q=pulso();q.c=Math.max(0,q.c-.5);herirJugador(o.dmg,p.x,p.y);C.frenadoG=(C.frenadoG||0)+1}}
   C.pulsosG=C.pulsosG.filter(o=>o.r<Math.max(CW,CH)*1.3)}},
 dibujaSuelo(g){for(const e of C.en)if(e.k==='haskarm'&&e.hp>0&&e.carga&&e.carga.f===0){const K=e.carga;g.save();g.globalAlpha=.35+.25*Math.sin(C.t*20);g.strokeStyle=HASKV;g.lineWidth=6;g.beginPath();g.moveTo(e.x,e.y);g.lineTo(e.x+Math.cos(K.a)*180,e.y+Math.sin(K.a)*180);g.stroke();g.restore()}},
 dibujaAire(g){const T=C.t;g.save();
  for(const e of C.en){if(e.hp<=0)continue;
   if(e.k==='haskarm'&&e.esc>0){g.globalAlpha=.45+.2*Math.sin(T*10);g.strokeStyle=KO;g.lineWidth=2;g.beginPath();g.arc(e.x,e.y-12,30,0,6.283);g.stroke();g.globalAlpha=.15;g.fillStyle=KL;g.fill()}
   if(e.k==='guardianF'&&e.cargaP>0){const k=1-e.cargaP/1.4;g.globalAlpha=.3+.5*k;for(const[c,dr]of[[COL_FRAG.zumbido,0],[COL_FRAG.reflejo,6],[COL_FRAG.eco,12]]){g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.arc(e.x,e.y,e.E.r+10+dr-k*14,0,6.283);g.stroke()}}
   if(e.k==='guardianP'&&e.frag){const my=e.y-62*1.3/2+10*1.3,ab=e.abierto>0;g.globalAlpha=ab?.8+.2*Math.sin(T*12):.35+.15*Math.sin(T*3);g.strokeStyle=ab?'#ffffff':COL_FRAG[e.frag];g.lineWidth=ab?2.4:1.4;g.beginPath();g.ellipse(e.x,my,14,11,0,0,6.283);g.stroke();
    if(ab){g.globalAlpha=.25;g.fillStyle='#ffffff';g.fill()}}}
  for(const b of C.barridos||[]){const sorted=[...b.huecos].map(h=>((h%6.283)+6.283)%6.283).sort((x,y)=>x-y),n=sorted.length;g.globalAlpha=.85;g.strokeStyle=KO;g.lineWidth=3;
   for(let i=0;i<n;i++){const a0=sorted[i]+b.ancho/2,a1=(i+1<n?sorted[i+1]:sorted[0]+6.283)-b.ancho/2;if(a1>a0){g.beginPath();g.arc(b.x,b.y,b.r,a0,a1);g.stroke()}}
   g.globalAlpha=.3;g.lineWidth=7;for(let i=0;i<n;i++){const a0=sorted[i]+b.ancho/2,a1=(i+1<n?sorted[i+1]:sorted[0]+6.283)-b.ancho/2;if(a1>a0){g.beginPath();g.arc(b.x,b.y,b.r,a0,a1);g.stroke()}}}
  for(const o of C.pulsosG||[]){g.globalAlpha=.7;for(const[c,dr]of[[COL_FRAG.zumbido,0],[COL_FRAG.reflejo,8],[COL_FRAG.eco,16]]){g.strokeStyle=c;g.lineWidth=2.4;g.beginPath();g.arc(o.x,o.y,Math.max(1,o.r-dr),0,6.283);g.stroke()}}
  g.restore()}});
/* ---------- los combates del Corazón ---------- */
Object.assign(CAMP_DATOS.arca.sectores[2],{jefe:'guardianF',
 elite:()=>({modo:'C',fondo:'corazon',oleadas:1,dur:999,en:{granaderoP:.3,tir:.3},jefe:'haskarm',vidaJefe:1.25,botin:'cr',titulo:'Hask, con armadura precursora',geiser:0}),
 combJefe:()=>({modo:'B',fondo:'nebulosa',oleadas:1,dur:999,en:{heraldom:.4},jefe:'guardianF',botin:'chatarra',titulo:'El Guardián del Arca'}),
 jefe2:()=>({modo:'C',fondo:'corazon',oleadas:1,dur:999,en:{bug:.2},jefe:'guardianP',botin:'mineral',titulo:'El Guardián, ante la puerta',geiser:0})});
/* al vencer a Hask, se retira (y la llave gana su carga) */
const tgCor=CAMP_DATOS.arca.sectores[2].trasGanar;CAMP_DATOS.arca.sectores[2].trasGanar=(n,r)=>{tgCor(n,r);if(n&&n.tipo==='elite')nota('Hask se retira, herido, arrastrando la armadura: «Esto no ha terminado, capitán».')};
/* ---------- escenas ---------- */
Object.assign(ESCENAS,{
 arc_lug3:[{q:'voz',t:'En la última sala antes de la puerta, una armadura de bronce se pone en pie. Dentro, tras un visor cian, la cara de Hask.'},
  {q:'almirante',t:'Te dije que nos veríamos en el Arca, capitán. Esta armadura la hicieron ellos. Me queda como un guante.'},{q:'cap',t:'¿Y quién te la dio, almirante?'},
  {q:'almirante',t:'Alguien que paga mejor que la Armada. Apártate de esa puerta.'}],
 arc_jefe3:[{q:'voz',t:'La última sala se abre a un vacío dorado. En el centro flota una esfera del tamaño de una luna, con tres anillos que giran a distinto ritmo.'},
  {q:'voz',t:'Un ojo se enciende en la esfera. La carta deja de cantar y escucha.'},{q:'cap',t:'Así que tú guardas la puerta. Todo el mundo a sus puestos.'}],
 arc_jefe3b:[{q:'voz',t:'La esfera se apaga y cae despacio. Al fondo, ante la puerta, algo se levanta: un coloso de obsidiana con una máscara de oro sin rasgos.'},
  {q:'voz',t:'En su pecho brillan tres gemas: verde, azul y cian. Las mismas que la carta.'},{q:'guardian',t:'…Tres. Siempre tres. Demuéstralo.'}]});
/* =====================================================================
   Fase 3, bloque C: el final ante la puerta
   arc_final (la puerta se abre) → la decisión, cruzar o sellar → la animación → arc_epilogo (el capitán y el
   Comprador) → la pantalla de victoria. Nunca se ve lo que hay al otro lado: solo luz blanca.
   ===================================================================== */
const arcoFin=id=>((LEG.arcos||{})[id]||{}).fin||0;
delete ESCENAS.arc_final;
Object.defineProperty(ESCENAS,'arc_final',{enumerable:true,configurable:true,get:()=>{const cap=P?P.cap.id:'varo',L=[];
 L.push({q:'voz',t:'El coloso se arrodilla. Las tres gemas de su pecho se apagan, y detrás de él la puerta empieza a abrirse.'},
  {q:'voz',t:'Por la rendija sale una luz blanca, sin forma y sin fondo. La carta deja de cantar.'});
 /* Varo ya estuvo aquí */
 if(cap==='varo')L.push({q:'voz',t:'Los glifos del marco se encienden todos a la vez al ver a Varo. De la luz sale una voz sin boca.'},{q:'guardian',t:'…Otra vez.'},{q:'cap',t:'Otra vez. Ya lo sé.'});
 /* Zhe recuperó la voz en el Velo */
 if(cap==='zhe'&&((LEG.arcos||{}).zhe||{}).voz)L.push({q:'cap',t:'La carta se ha callado. Por una vez, soy yo la que habla primero.'});
 /* el Velo acabó en el final frío: el Archivero no ayuda, pero tiene algo que decir */
 if(LEG.finales&&LEG.finales.velo==='frio')L.push({q:'archivero',t:'Rompiste lo que guardábamos para llegar hasta aquí. Ahora veremos qué haces tú con lo que guarda ella.'});
 L.push({q:'trip',t:'¿Y ahora qué, capitán?'});return L}});

/* los epílogos: uno por capitán y por lo que eligió en su arco (1 o 2), más uno genérico.
   Valen para los dos finales: con «cruzar» son la última entrada del diario antes de entrar; con «sellar», días después */
const EPILOGOS={
 varo:['La baliza decía «no otra vez». A lo mejor esta es la última. O a lo mejor es la primera que cuenta.',
  'Nunca escuché lo que me dejé dicho. Mejor así: esta vez lo he decidido yo, sin consejos de nadie. Ni siquiera míos.'],
 nera:['El mascarón de la Viuda Roja mira hacia la puerta. Os he traído hasta el final, chicos. Solo queda cobrarle la cuenta al Comprador.',
  'Ya no les debo nada a los muertos. Lo que haga a partir de hoy, lo hago por los vivos de esta nave.'],
 ilse:['La dueña de la Fortuna quería este cristal para cobrarse mi deuda. Que venga a buscarlo aquí. Hoy el precio lo pongo yo.',
  'Llevo toda la vida huyendo de una deuda. Hoy he llegado a un sitio adonde no llega ningún cobrador.'],
 marrow:['El implante que le puse a aquel almirante brillaba igual que esta puerta. Ahora sé de dónde salió. Y lo que costó.',
  'Para la Armada ya no existo. Un viejo cirujano sin expediente ante el final del mapa. No está mal para acabar.'],
 hessel:['El chip que me arranqué guardaba una ruta. Acababa aquí. El Comprador sabía dónde iba a terminar todo esto.',
  'El chip sigue dentro. Que mire. Que vea que he llegado antes que él.'],
 okoro:['Jugué la partida con mi aprendiz. Gane quien gane, la próxima mano la repartimos delante de esta puerta.',
  'Me levanté de aquella mesa con la mano ganadora. Saber cuándo plantarse es lo único que no le enseñé a nadie.'],
 zhe:['Rompí el eco que hablaba con mi voz. Lo que haya que decir aquí, lo digo yo.',
  'Llevo la esquirla junto al pecho. Suena bajito, como si ella también quisiera ver la puerta.'],
 vantor:['La Orden me paga un diezmo por mis tierras y la profecía dice que mi sangre cantará. Que espere. Primero, esta puerta.',
  'Interrumpí el rito en mis propias tierras. Si la sangre de Vantor tiene que cantar algo, que cante esto: no.']};
const EPILOGO_GEN='El capitán guarda silencio ante la puerta. Lo que vivió antes de la carta se queda, por ahora, sin contar.';
/* el texto del epílogo para un capitán: [quién habla, texto] */
function epilogoArca(cap){const f=arcoFin(cap),E=EPILOGOS[cap];if(!E||!f)return['voz',EPILOGO_GEN];
 /* Zhe escribe en su pizarra, salvo que haya recuperado la voz */
 if(cap==='zhe'&&!((LEG.arcos||{}).zhe||{}).voz)return['voz','Zhe escribe en su pizarra: «'+E[f-1]+'»'];return['cap',E[f-1]]}
Object.defineProperty(ESCENAS,'arc_epilogo',{enumerable:true,configurable:true,get:()=>{const f=P&&P.finalArca||'sellar',cap=P?P.cap.id:'varo',[q,t]=epilogoArca(cap),L=[];
 L.push(f==='cruzar'?{q:'voz',t:'La última entrada del diario de a bordo, escrita ante la puerta, antes de entrar en la luz:'}
  :{q:'voz',t:'La puerta se cierra con un sonido de campana. La carta se enfría en la mano del capitán y ya no canta. Diario de a bordo, días después:'});
 L.push({q,t});
 /* la última frase, igual en los dos finales: el Comprador insinúa que ya estuvo ante esa puerta */
 L.push({q:'voz',t:'El comunicador se enciende solo. En la pantalla, una silueta a contraluz y dos puntos de luz dorada.'},
  {q:'comprador',t:'Buen trabajo, capitán. Yo también estuve delante de esa puerta, hace mucho. Algún día te contaré qué elegí.'},
  {q:'voz',t:'El comunicador se apaga. Los dos puntos dorados tardan un momento en irse.'});return L}});
/* la pantalla de victoria, según la decisión */
Object.defineProperty(CAMP_DATOS.arca,'fin',{enumerable:true,configurable:true,get:()=>P&&P.finalArca==='cruzar'
 ?{t:'Cruzas la puerta',d:'Nadie sabrá nunca qué había al otro lado. Tú sí.'}
 :{t:'La puerta, sellada',d:'La carta ya no canta. Lo que hay detrás sigue esperando.'}});
CAMP_DATOS.arca.alGanar=()=>{LEG.finales=LEG.finales||{};LEG.finales.arca=P.finalArca||'sellar';
 /* un trofeo más por cada rival vencido en la partida (la victoria ya da los cinco de siempre) */
 const n=(P.rivalesArca||[]).length;if(n){ganaTrofeos(n,'arca');P.trofeosFin=(P.trofeosFin||0)+n}};
/* los rivales del Arca: al vencerlos (sin huir del combate) se apuntan para los trofeos del final */
const RIVALES_ARCA={insigniaH:'la nave insignia de Hask',ojorec2:'Ojo Rojo',cazadorJ:'el Cazador del Comprador',haskarm:'Hask con armadura'};
const _trasArca=tras;
tras=function(n,r){if(P&&P.campana==='arca'&&r&&r.victoria&&!r.huida&&r.cfg&&RIVALES_ARCA[r.cfg.jefe]){const L=P.rivalesArca=P.rivalesArca||[];
  if(!L.includes(r.cfg.jefe)){L.push(r.cfg.jefe);toast('Has vencido a '+RIVALES_ARCA[r.cfg.jefe]+': un trofeo del Arca más al final.')}}
 return _trasArca(n,r)};

/* la decisión: aparece tras la escena final, antes de la pantalla de victoria */
function decisionPuerta(fin){const elegir=f=>{P.finalArca=f;guardar();cerrarModales();const pe=f==='cruzar'?'e3':'e4';
  /* E3 o E4, con su epílogo (E5) detrás. Con los diálogos desactivados, la animación y el texto de siempre */
  if(OPC.dialogos!==false&&window.CINE&&CINE.PELIS&&CINE.PELIS[pe])cinematica(pe,fin);else cinematicaPuerta(f,cerrar=>charla('arc_epilogo',()=>{cerrar();fin()}))};
 modal(`<span class="tag" style="color:${KO}">LA PUERTA DEL ARCA</span><h3>La puerta está abierta</h3>
  <p class="dim">Detrás solo hay luz blanca. La carta calla, como si esperara a que decidas. Lo que elijas se queda para siempre en tu legado.</p>
  <span class="nota"><b class="au">Cruzar:</b> entras en la luz con tu nave y tu tripulación.<br><b class="au">Sellar:</b> cierras la puerta con la llave. La carta se apaga para siempre.</span>
  ${opciones([{t:'Cruzar la puerta'},{t:'Sellarla con la llave'}])}`,{op:v=>elegir(+v?'sellar':'cruzar')})}
CAMP_DATOS.arca.antesFin=decisionPuerta;

/* la animación: la puerta entre columnas de obsidiana. Al cruzar, la nave entra y todo se funde en blanco;
   al sellar, las hojas se cierran, las tres gemas de la carta se apagan una a una y todo se funde en negro.
   Al acabar se queda quieta en el último fotograma y llama a cb(cerrar) para el epílogo */
function cinematicaPuerta(tipo,cb){const[c,x]=cv2(W,H);c.className='cine-trans';JUEGO.appendChild(c);escena='transicion';
 const cruza=tipo==='cruzar',TOT=cruza?6:6.5,nave=spr.ship&&spr.ship[0],cx=W/2,py=H*.62,pw=78,ph=150;
 const polvo=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*H,v:4+Math.random()*10,s:Math.random()<.2?2:1}));
 let t0=performance.now(),salto=0,vivo=1,quieto=0,ult=0,sonido={};
 let ocultos=[];
 const quitar=()=>{if(!vivo)return;vivo=0;c.remove();removeEventListener('keydown',tecla);ocultos.forEach(e=>e.style.visibility='');UI.style.zIndex=''};
 /* el último fotograma se queda de fondo: la interfaz (sin la carta de debajo) pasa por encima para leer el epílogo */
 const acaba=()=>{if(quieto)return;quieto=1;ocultos=[...UI.children];ocultos.forEach(e=>e.style.visibility='hidden');UI.style.zIndex=41;c.style.cursor='default';c.removeEventListener('pointerdown',toque);removeEventListener('keydown',tecla);cb(quitar)};
 const toque=()=>{const t=(performance.now()-t0)/1000+salto;if(t<TOT-.6)salto+=TOT-.6-t};const tecla=e=>{if([' ','Enter','Escape'].includes(e.key)){e.preventDefault();toque()}};
 c.addEventListener('pointerdown',toque);addEventListener('keydown',tecla);
 const ease=k=>k<0?0:k>1?1:k*k*(3-2*k),una=(k,f)=>{if(!sonido[k]){sonido[k]=1;f()}};
 function paso(){if(!vivo)return;const t=Math.min(TOT,(performance.now()-t0)/1000+salto),dt=Math.min(.05,Math.max(0,t-ult));ult=t;
  try{x.fillStyle='#07060a';x.fillRect(0,0,W,H);
   /* la abertura: abierta del todo al empezar; al sellar se cierra entre 1 y 3,2 s */
   const ab=cruza?1:1-ease((t-1)/2.2),luz=cruza?ease((t-1.6)/2.6):0;
   /* el halo de la puerta */
   const rh=ph*(.7+ab*.6)+luz*W*1.4,gr=x.createRadialGradient(cx,py-ph*.45,4,cx,py-ph*.45,rh);gr.addColorStop(0,`rgba(255,255,255,${.55*ab+.45*luz})`);gr.addColorStop(.4,`rgba(255,240,200,${.18*ab+.5*luz})`);gr.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=gr;x.fillRect(0,0,W,H);
   for(const p of polvo){p.y-=p.v*dt;if(p.y<0)p.y+=H;x.globalAlpha=.25+.35*ab;x.fillStyle=KL;x.fillRect(p.x,p.y,p.s,p.s)}x.globalAlpha=1;
   /* columnas de obsidiana con glifos */
   for(const sx of[-1,1]){const X=cx+sx*(pw/2+26);x.fillStyle='#14121a';x.fillRect(X-14,py-ph-30,28,ph+60);x.fillStyle='#221e2a';x.fillRect(X-14,py-ph-30,4,ph+60);
    for(let i=0;i<7;i++){x.globalAlpha=.35+.5*ab*(.5+.5*Math.sin(t*3+i+sx));x.fillStyle=KO;x.fillRect(X-3,py-ph-14+i*22,6,2);x.fillRect(X-1,py-ph-18+i*22,2,8)}x.globalAlpha=1}
   /* el marco dorado y la luz dentro */
   x.fillStyle='#0c0b10';x.fillRect(cx-pw/2-8,py-ph-8,pw+16,ph+8);
   const aw=pw*ab;if(aw>.5){x.fillStyle='#ffffff';x.fillRect(cx-aw/2,py-ph,aw,ph);x.globalAlpha=.6;x.fillStyle='#fff6dc';x.fillRect(cx-aw/2-2,py-ph,2,ph);x.fillRect(cx+aw/2,py-ph,2,ph);x.globalAlpha=1}
   /* las hojas de la puerta: obsidiana con una veta de oro */
   for(const sx of[-1,1]){const hw=(pw-aw)/2;if(hw<.5)continue;const X0=sx<0?cx-pw/2:cx+aw/2;x.fillStyle='#17141d';x.fillRect(X0,py-ph,hw,ph);x.fillStyle=KO;x.fillRect(sx<0?X0+hw-2:X0,py-ph,2,ph)}
   x.strokeStyle=KO;x.lineWidth=2;x.strokeRect(cx-pw/2-8,py-ph-8,pw+16,ph+8);
   /* el suelo de losas doradas */
   x.fillStyle='#120f16';x.fillRect(0,py,W,H-py);x.globalAlpha=.25+.4*ab;x.fillStyle=KO;for(let i=-8;i<=8;i++){x.fillRect(cx+i*34-1,py+4,2,H-py)}x.globalAlpha=1;
   if(cruza){/* la nave avanza hacia la luz y se hace pequeña */
    una('zumbido',()=>sfx('nivel'));if(nave){const k=ease((t-.6)/3),s=.9-.75*k,X=cx,Y=H+30-(H+30-(py-ph*.5))*k;x.save();x.translate(X,Y);x.globalAlpha=1-ease((t-3.2)/.8);
     x.fillStyle='#7fd8ff';const fl=10+Math.random()*4;x.fillRect(-5*s,nave.height*s/2-2,3*s,fl*s);x.fillRect(2*s,nave.height*s/2-2,3*s,fl*s);x.drawImage(nave,-nave.width*s/2,-nave.height*s/2,nave.width*s,nave.height*s);x.restore();x.globalAlpha=1}
    if(t>3.4)una('luz',()=>sfx('escudo'));x.globalAlpha=ease((t-3.4)/1.6);x.fillStyle='#ffffff';x.fillRect(0,0,W,H);x.globalAlpha=1}
   else{/* las tres gemas de la carta se apagan una a una y todo se funde en negro */
    if(t>1)una('cierra',()=>sfx('alarma'));if(t>3.2)una('golpe',()=>{sfx('explosionG');});
    const gy=H*.08;[['zumbido',3.6],['reflejo',4.1],['eco',4.6]].forEach(([f,t1],i)=>{const on=1-ease((t-t1)/.4),X=cx+(i-1)*32;if(t>t1)una('g'+i,()=>sfx('click'));
     x.globalAlpha=.25+.75*on;x.fillStyle=on>.05?COL_FRAG[f]:'#3a3640';x.beginPath();x.moveTo(X,gy-8);x.lineTo(X+7,gy);x.lineTo(X,gy+8);x.lineTo(X-7,gy);x.closePath();x.fill();
     if(on>.05){x.globalAlpha=.3*on;x.beginPath();x.arc(X,gy,14,0,6.283);x.fill()}x.globalAlpha=1});
    x.globalAlpha=ease((t-5)/1.3);x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}
  }catch(e){console.error(e);quitar();cb(()=>{});return}
  if(t>=TOT)acaba();requestAnimationFrame(paso)}
 requestAnimationFrame(paso)}

/* =====================================================================
   La nave Arca precursora (boceto B2 de herramientas/arca/nave.html): obsidiana y oro, con la luz de la puerta entre
   sus dos puntas. Se compra tras ganar el Arca, con renombre y trofeos del Arca.
   Rasgo: lleva el pulso de la llave a cualquier campaña, más débil (se carga a la mitad de ritmo y sus efectos duran
   la mitad). Coste: no tiene hangar, así que no lleva cazas. Dentro del Arca, el pulso es el de siempre.
   ===================================================================== */
const anilloNA=(cx,cy,rx,ry,w,col,a0=0,a1=360)=>{const L=[],n=Math.max(8,Math.round((a1-a0)/15));for(let i=0;i<n;i++){const t0=(a0+(a1-a0)*i/n)*Math.PI/180,t1=(a0+(a1-a0)*(i+1)/n)*Math.PI/180;
 L.push(['l',cx+Math.cos(t0)*rx,cy+Math.sin(t0)*ry,cx+Math.cos(t1)*rx,cy+Math.sin(t1)*ry,w,col])}return L};
const gemaNA=(x,y,s,col,f=0)=>[['p',[x,y-s*1.3,x+s,y,x,y+s*1.3,x-s,y],'#0c0b10'],['p',[x,y-s,x+s*.75,y,x,y+s,x-s*.75,y],col,{glow:1}],['r',x-.5,y-s*.6,1,1,'#ffffff',{glow:1,t:f?.6:1}]];
const cruzNA=(x,y,c=KO,a=.9)=>[['r',x-.5,y-1.5,1,3,c,{t:a}],['r',x-1.5,y-.5,3,1,c,{t:a}]];
const NAVE_ARCA=(f=0)=>{const T=f?.8:1;return[
 /* la luz de la puerta: halo, cuerpo y núcleo blanco */
 ['r',21,6,18,45,'#fff4d0',{glow:1,t:T}],['r',24,10,12,39,'#fffaf0',{glow:1}],['r',27,13,6,34,'#ffffff',{glow:1}],
 /* alerones, detrás del casco */
 ['p',[7,50,0,64,1,72,9,64],'#221e28',{g:'m'}],['p',[53,50,60,64,59,72,51,64],'#18161c',{g:'m'}],
 /* el casco: dos puntas afiladas unidas por la popa */
 ['p',[17,2,21.5,6,22,50,38,50,38.5,6,43,2,54,28,56,44,54,62,48,78,40,86,20,86,12,78,6,62,4,44,6,28],'#1c1a22',{g:'c'}],
 ['p',[30,50,38,50,38.5,6,43,2,54,28,56,44,54,62,48,78,40,86,30,86],'#141218',{g:'c'}],
 /* facetas: la cara de fuera de cada punta, con luz de arriba a la izquierda */
 ['p',[17,2,6,28,9.5,29,18,7],'#3a3442'],['p',[43,2,54,28,50.5,29,42,7],'#2a2630'],
 ['p',[6,28,4,44,7.5,44,9.5,29],'#2a2630'],['p',[54,28,56,44,52.5,44,50.5,29],'#221e28'],
 /* la quilla: una placa más clara con el anillo y el Eco */
 ['p',[13,60,47,60,44,76,37,82,23,82,16,76],'#2a2630'],['p',[30,60,47,60,44,76,37,82,30,82],'#221e28'],
 ...anilloNA(30,70,11,4.6,1.2,'#a8842e',180,360),...gemaNA(30,70,3,COL_FRAG.eco,f),...anilloNA(30,70,11,4.6,1.2,KO,0,180),
 /* las toberas */
 ...[18.5,27.5,36.5].flatMap(x=>[['r',x,83,5,3.4,'#0c0b10'],['r',x,83,5,.8,'#a8842e'],['r',x+1.2,84.4,2.6,1.8,KL,{glow:1,t:T}]]),
 /* el umbral de la puerta, en oro, con un escalón */
 ['r',21.5,49.4,17,1.8,KO],['r',23,51.2,14,.9,'#a8842e'],
 /* la luz tiñe las caras interiores de las puntas */
 ['r',20.6,7,1,43,KL,{t:.75}],['r',38.4,7,1,43,KL,{t:.55}],
 /* las gemas en las puntas */
 ...gemaNA(17,12,2.4,COL_FRAG.zumbido,f),...gemaNA(43,12,2.4,COL_FRAG.reflejo,f),
 /* glifos, como los de las columnas de la puerta */
 ...[20,27,34].flatMap(y=>[...cruzNA(12.5,y),...cruzNA(47.5,y,'#a8842e',.85)]),
 ...DT([
  /* perfil: oro con luz a la izquierda, más apagado a la derecha */
  ['l',17,2,6,28,.6,KO,1],['l',6,28,4,44,.5,KO,.85],['l',4,44,6,62,.5,'#a8842e',.8],['l',6,62,12,78,.5,'#a8842e',.7],['l',12,78,20,86,.5,'#a8842e',.6],
  ['l',43,2,54,28,.5,'#a8842e',.85],['l',54,28,56,44,.5,'#a8842e',.7],['l',17,2,21.5,6,.5,KL,1],['l',43,2,38.5,6,.5,KL,.9],
  /* juntas de las placas */
  ['r',5,44,17,.5,KO,.8],['r',38,44,17,.5,'#a8842e',.75],['r',7,56,15.5,.5,'#a8842e',.7],['r',38.5,56,14.5,.5,'#a8842e',.6],
  ['l',22,50,13,60,.5,'#4a4452',.9],['l',38,50,47,60,.5,'#4a4452',.8],['r',13,60,34,.5,KO,.85],
  /* remaches */
  ...[[9,48],[51,48],[10,66],[50,66],[18,79],[42,79]].map(([x,y])=>['r',x-.5,y-.5,1,1,KO,.9])])]};

SHIPS.push({id:'arcap',n:'Arca',cls:'Puerta precursora',d:'Una nave de obsidiana y oro con la luz de la puerta entre sus dos puntas. Los precursores la dejaron para quien llevara la llave entera.',w:60,h:90,hull:'#1c1a22',
 st:{Casco:4,Bodega:2,Hangar:0,Velocidad:3,Armas:4},eng:[[21,86],[30,86],[39,86]],tur:[[12,46],[48,46]],nose:[30,8],hook:[30,80],
 rasgo:{v:'Lleva el pulso de la llave a cualquier campaña, más débil: se carga a la mitad de ritmo y sus efectos duran la mitad.',c:'No tiene hangar: no puede llevar cazas.'},precio:{ren:300,tro:15,camp:'arca',req:'arca'},P:()=>NAVE_ARCA(0)});
Object.assign(ESTILO_NAVE,{arcap:'precursor'});
Object.assign(VIS,{arcap:{aux:[[15,82],[45,82]],esc:[[17,40],[43,40],[30,57]],bl:[[8,32,6,60],[52,32,54,60]],pods:[[3,46],[57,46],[5,58],[55,58]],
 win:[[24,56,36,56]],ant:[[50,30]],med:[[10,64]],dock:[[50,64]],arm:[[10,52],[50,52]],franja:[[6,30,4,44],[54,30,56,44]]}});
Object.assign(ESCENAS,{nave_arcap:[{q:'voz',t:'La nave Arca despierta al acercar la carta. Entre sus dos puntas se enciende la luz blanca de la puerta.'},
 {q:'voz',t:'La llave sigue viva dentro de ella: en combate, el pulso se carga más despacio y dura menos, pero está ahí. Y no tiene hangar: los cazas se quedan en tierra.'}]});
/* el pulso débil: fuera del Arca, con esta nave */
const pulsoDebil=()=>!!(P&&P.campana!=='arca'&&naveEs('arcap'));

/* ---------- la nave cazadora del Comprador: un abordaje en los Anillos y en el Corazón ----------
   Un destino por sector. Su interior (la bodega de capturas) está en js/escenarios-campanas.js y sale siempre (escNuevo en escenarios.js). */
TIPOS.cazadora={n:'Nave cazadora del Comprador',t:'ABORDAJE',col:'#e0b84a',d:'Una nave negra y oro de los cazadores del Comprador. En su bodega guarda todo lo que ha cazado: si la abordas, es tuyo.'};
CAMP_DATOS.arca.combates.cazadora=s=>({modo:'A',fondo:'cubierta',interior:'cazadora',oleadas:3,dur:20,en:{cazadorC:1.4,garra:.5,vigia:.4},botin:'cr',mult:1.5,
 titulo:'Abordaje a la nave cazadora',salas:['bodega','pasillo','puente']});
ICONOS_EXTRA.push(()=>({cazadora:raster(34,26,[['e',17,22,15,3,'#0a0810'],['p',[3,8,22,6,32,13,22,20,3,18],'#18161c'],['p',[3,8,22,6,32,13,3,13],'#24222a'],
 ['p',[3,8,8,3,12,8],'#34303c'],['p',[3,18,8,23,12,18],'#34303c'],['l',5,13,30,13,.8,'#e0b84a'],['r',14,15,6,3,'#e0b84a'],['r',15,15.6,.8,1.8,'#18161c'],['r',17,15.6,.8,1.8,'#18161c'],
 ['e',24,11,1,1,'#ffd86a',{glow:1}],['e',27,11,1,1,'#ffd86a',{glow:1}],['r',0,11,3,4,'#e0b84a',{glow:1}]])}));
{const ponCazadora=(nodos,cols)=>{const L=nodos.filter(q=>cols.includes(q.col)&&['mercante','pecio','evento','tormenta','planeta'].includes(q.tipo));if(L.length)pick(L).tipo='cazadora'};
 const S2=CAMP_DATOS.arca.sectores.find(x=>x.n==='Los Anillos'),S3=CAMP_DATOS.arca.sectores.find(x=>x.n==='El Corazón del Arca');
 const d2=S2.destinos;S2.destinos=nodos=>{if(d2)d2(nodos);ponCazadora(nodos,[2,3,4,5])};
 /* en el Corazón, fuera de las columnas de las cerraduras */
 const m3=S3.mapaListo;S3.mapaListo=M=>{m3(M);ponCazadora(M.nodos,[1,3,4,6].filter(c=>!(M.cerrCols||[]).includes(c)))}}
