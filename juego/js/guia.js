/* La Sombra del Leviatán: la guía paso a paso.
   La primera vez que se llega a algo (la carta, una estación, la nave, un combate…) se explica haciéndolo: se oscurece lo demás, una cinta dice qué
   hacer y el paso no se da por bueno hasta que se hace. Lo que solo hay que leer lleva un botón «Sigue».
   - La carta, la estación y la nave se enseñan a todo el mundo: el prólogo no las cuenta.
   - Los combates, solo a quien se saltó el prólogo (LEG.huida); a los demás, lo poco que allí no sale (las bajas de la oleada, las posturas…).
   - En combate, mientras dura la guía, la oleada espera (frena): solo salen los enemigos que pone ella.
   Cada una sale una vez (LEG.consejos), se puede saltar y se apaga en Opciones («Consejos del tutorial»). Las lanza consejos(), en campana.js.
   Un paso es {n: nombre corto, t: título, s: texto, d: lo que señala, fin: cuándo está hecho} o, si solo se lee, {…, b: rótulo del botón}. Además:
   ini: lo que prepara · velo: cuánto oscurece · quieto: para el combate mientras se lee · teclas: pinta las de moverse · gesto: el del guante · si: solo si se cumple. */
const GUIA=(()=>{
const D=document.createElement('div');D.id='guia';D.style.display='none';
D.innerHTML=`<svg class="gu-dib" aria-hidden="true"><defs><mask id="gu-m"><rect width="100%" height="100%" fill="#fff"/><g></g></mask></defs><rect class="gu-osc" width="100%" height="100%" mask="url(#gu-m)"/><g class="gu-aros"></g><g class="gu-fle"><path/><path/><path/></g></svg>
 <div class="gu-teclas" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
 <div class="gu-cinta" role="status" aria-live="polite"><b></b><span></span><button data-g="ok"></button></div>
 <div class="gu-pasos"><ol></ol><button data-g="no">Saltar la explicación</button></div>`;
const JG=document.getElementById('juego');JG.append(D);
const GI=document.getElementById('girar'),$g=q=>D.querySelector(q),huecos=$g('mask g'),osc=$g('.gu-osc'),aros=$g('.gu-aros'),fle=$g('.gu-fle'),cinta=$g('.gu-cinta'),pasos=$g('.gu-pasos'),lista=$g('ol'),teclas=$g('.gu-teclas'),bot=$g('[data-g=ok]');
let G=null,geo='',H=[];
const val=v=>typeof v==='function'?v():v,enPelea=()=>escena==='combate'&&!!C;

/* ---------- dónde está lo que se señala, en píxeles de la imagen ---------- */
function sitio(d,J){const k=J.width/W;if(!d)return null;if(typeof d==='object')return d.w?{x:d.x*k,y:d.y*k,w:d.w*k,h:d.h*k}:{cx:d.x*k,cy:d.y*k,r:d.r*k};
 let e=[...UI.querySelectorAll(d)].find(q=>q.getClientRects().length),banda=null;if(!e&&EN_BANDA[d]){e=document.querySelector(EN_BANDA[d]);if(e&&e.getClientRects().length)banda=e;else e=null}
 if(!e)return null;const b=e.getBoundingClientRect();if(banda)return{x:b.left-J.left,y:b.top-J.top,w:b.width,h:b.height,e,banda};
 /* si se sale de la imagen, el aro se queda en el borde */const g=J.width*.012,x=Math.max(g,b.left-J.left),y=Math.max(g,b.top-J.top);return{x,y,w:Math.min(J.width-g,b.right-J.left)-x,h:Math.min(J.height-g,b.bottom-J.top)-y,e,banda}}
const caja=h=>h.r?{x:h.cx-h.r,y:h.cy-h.r,w:2*h.r,h:2*h.r}:h;

/* ---------- pintar un paso ---------- */
function escribe(){const s=G.L[G.i],n=G.L.length;$g('.gu-cinta b').textContent=val(s.t);$g('.gu-cinta span').textContent=val(s.s)||'';
 const b=val(s.b);bot.style.display=b?'':'none';if(b)bot.textContent=b;
 lista.innerHTML=n>1?G.L.map((q,i)=>`<li class="${i<G.i?'ya':i===G.i?'on':''}"><i>${i<G.i?'✓':i+1}</i><span>${q.n}</span></li>`).join(''):'';
 pasos.classList.toggle('solo',n<2);D.classList.toggle('alto',!!G.alto);cinta.style.maxWidth=s.an?s.an+'cqw':'';D.classList.toggle('pelea',enPelea());D.classList.toggle('conjefe',G.id==='jefe');cinta.classList.toggle('lee',!!b);geo='';cinta.style.visibility='hidden';
 if(b)setTimeout(()=>G&&bot.focus({preventScroll:true}),30)}
function coloca(){const s=G.L[G.i],J=JUEGO.getBoundingClientRect(),u=J.width/100,m=.7*u,L=(Array.isArray(val(s.d))?val(s.d):[val(s.d)]).map(d=>sitio(d,J)).filter(Boolean),eb=L.find(h=>h.banda),pelea=enPelea();
 /* con los controles en los lados, el botón está fuera de la imagen: se marca allí */
 document.querySelectorAll('.senalado').forEach(e=>{if(!eb||e!==eb.banda)e.classList.remove('senalado')});if(eb)eb.banda.classList.add('senalado');document.body.classList.toggle('senala',!!eb);
 H=L.filter(h=>!h.banda);const g=[J.width|0,J.height|0,G.i,...H.flatMap(h=>h.r?[h.cx|0,h.cy|0,h.r|0]:[h.x|0,h.y|0,h.w|0,h.h|0]),eb?1:0].join();if(g===geo)return;geo=g;
 const v=s.velo??(pelea&&!s.quieto?0:.76);osc.style.opacity=v;
 huecos.innerHTML=H.map(h=>h.r?`<circle cx="${h.cx}" cy="${h.cy}" r="${h.r}"/>`:`<rect x="${h.x-m}" y="${h.y-m}" width="${h.w+2*m}" height="${h.h+2*m}"/>`).join('');
 const forma=(h,q)=>h.r?`<circle cx="${h.cx}" cy="${h.cy}" r="${h.r}" ${q}/>`:`<rect x="${h.x-m}" y="${h.y-m}" width="${h.w+2*m}" height="${h.h+2*m}" ${q}/>`;
 aros.innerHTML=s.sinAro?'':H.map(h=>forma(h,`class="a0" stroke-width="${.95*u}"`)+forma(h,`class="a1" stroke-width="${.42*u}"`)).join('');
 /* en combate, la tira va en el hueco que dejan los aliados y la habilidad */
 pasos.style.left='';if(pelea&&G.id!=='jefe'){let a=u,z=J.width-u;for(const q of['hgrupo','hhab']){const e=document.getElementById(q);if(!e||!e.getClientRects().length||!e.childElementCount)continue;const r=e.getBoundingClientRect(),l=r.left-J.left,d=r.right-J.left;if(l+d<J.width)a=Math.max(a,d+u);else z=Math.min(z,l-u)}
  /* si no cabe, fuera los pasos que quedan y, si hace falta, los hechos */pasos.classList.remove('corta','corta2');for(const k of['corta','corta2'])if(pasos.offsetWidth>z-a)pasos.classList.add(k);const w=pasos.offsetWidth;
  pasos.style.left=Math.max(a,Math.min(z-w,(J.width-w)/2))+w/2+'px'}
 /* la cinta: al lado de lo señalado, donde quepa sin taparlo ni pisar los pasos. En combate, arriba, debajo del marcador */
 const cw=cinta.offsetWidth,ch=cinta.offsetHeight,sube=G.alto?pasos.offsetHeight:0,abajo=G.alto?J.height:pasos.offsetTop,cajas=H.map(caja),b0=cajas[cajas.length-1],lib=(x,y)=>x>=u&&y>=sube+u&&x+cw<=J.width-u&&y+ch<=(pelea?J.height:abajo)-u&&!cajas.some(q=>x<q.x+q.w+m&&x+cw>q.x-m&&y<q.y+q.h+m&&y+ch>q.y-m);
 const lim=(q,a,b)=>Math.max(a,Math.min(b,q));let p=null;
 if(eb){const r=eb,h=(r.x<0?9:1.5)*u;/* a la izquierda, el guante entra en la imagen */p=[r.x<0?h:J.width-cw-h,lim(r.y+r.h/2-ch/2,12*u,J.height-ch-9*u)]}
 else if(b0&&!s.arriba){const cx=b0.x+b0.w/2,cy=b0.y+b0.h/2,sep=(b0.w>30*u||pelea?1.6:5.5)*u,X=lim(cx-cw/2,u,J.width-cw-u),Y=lim(cy-ch/2,sube+u,abajo-ch-u),der=[b0.x+b0.w+sep,lim(cy-ch-1*u,sube+u,abajo-ch-u)],izq=[b0.x-cw-sep,lim(cy-ch-1*u,sube+u,abajo-ch-u)];
  for(const q of[...(cx<J.width/2?[der,izq]:[izq,der]),[X,b0.y+b0.h+sep],[X,b0.y-ch-sep],[b0.x+b0.w+1.4*u,Y],[b0.x-cw-1.4*u,Y],[X,b0.y+b0.h+1.4*u],[X,b0.y-ch-1.4*u]])if(lib(...q)){p=q;break}}
 /* arriba en el centro; si ahí estorba a las teclas de moverse, abajo. Se decide una vez por paso, para que no salte */
 if(!p){if(s.teclas&&G.aba===undefined){const y=(C.pl.y*ZM-(C.ship?69:62))*J.width/W;G.aba=y<11.4*u+ch}p=[/* sin bandas, el guante hace el gesto dentro de la imagen: la cinta se aparta */s.gesto==='mov'&&CONSJ&&CONSJ.gesto&&!enBandas()?OPC.zurdo?1.4*u:J.width-cw-1.4*u:(J.width-cw)/2,pelea?s.teclas&&G.aba?J.height-ch-7*u:11.4*u:(sube+abajo-ch)/2]}
 cinta.style.transform=`translate(${p[0]}px,${p[1]}px)`;cinta.style.visibility='';
 /* la flecha, de la cinta a lo señalado, si hay sitio */
 const F=[...fle.children];let hay=0;if(b0&&!s.arriba&&!s.sinAro){const cx=b0.x+b0.w/2,cy=b0.y+b0.h/2,sx=lim(cx,p[0]+1.5*u,p[0]+cw-1.5*u),sy=lim(cy,p[1],p[1]+ch),dx=cx-sx,dy=cy-sy,d=Math.hypot(dx,dy)||1,h=H[H.length-1],
   /* hasta el borde del hueco */bor=h.r?h.r+m*.4:Math.min((b0.w/2+m)/Math.max(1e-6,Math.abs(dx/d)),(b0.h/2+m)/Math.max(1e-6,Math.abs(dy/d)))+m*.6,l=d-bor;
  if(l>2.6*u){hay=1;const ex=sx+dx/d*l,ey=sy+dy/d*l,qx=(sx+ex)/2-dy/d*l*.22,qy=(sy+ey)/2+dx/d*l*.22,a=Math.atan2(ey-qy,ex-qx),t=1.9*u,P=(q,r)=>`${ex+Math.cos(a+q)*r} ${ey+Math.sin(a+q)*r}`,bx=ex-Math.cos(a)*t*.8,by=ey-Math.sin(a)*t*.8,lin=`M${sx} ${sy}Q${qx} ${qy} ${bx} ${by}`,pun=`M${ex} ${ey}L${P(2.62,t*1.25)}L${P(-2.62,t*1.25)}Z`;
   F[0].setAttribute('d',lin+pun);F[0].setAttribute('stroke-width',1.5*u);F[1].setAttribute('d',lin);F[1].setAttribute('stroke-width',.7*u);F[2].setAttribute('d',pun)}}
 fle.style.display=hay?'':'none'}
/* las teclas de moverse, alrededor de quien juega */
function pintaTeclas(){const s=G.L[G.i],ver=s.teclas&&!TACTIL&&!PAD.on;teclas.style.display=ver?'':'none';if(!ver)return;const k=JUEGO.clientWidth/W,x=C.pl.x*ZM*k,y=(C.pl.y*ZM-(C.ship?0:8))*k,r=(C.ship?57:46)*k;
 [['arr',0,-1],['izq',-1,0],['aba',0,1],['der',1,0]].forEach(([a,dx,dy],i)=>{const e=teclas.children[i],n=nomTecla(teclaDe(a));if(e.textContent!==n)e.textContent=n;e.style.transform=`translate(${x+dx*r}px,${y+dy*r}px) translate(-50%,-50%)`})}

/* ---------- el recorrido ---------- */
const fuera=()=>{D.style.display='none';document.body.classList.remove('guiando');document.querySelectorAll('.senalado').forEach(e=>e.classList.remove('senalado'));document.body.classList.remove('senala')};
function acaba(){if(!G)return;const g=G;G=null;fuera();if(CONSJ&&CONSJ.guia)CONSJ=null;if(C&&C.guia){C.guia=null;if(C.estado==='tutorial')C.estado='jugando';C.spawn=Math.min(C.spawn,.6)}g.alFin&&g.alFin()}
/* se cambia de pantalla a mitad: si era justo lo que pedía el último paso, está hecha; si no, volverá a salir */
function corta(){if(!G)return;const s=G.L[G.i],hecho=G.i===G.L.length-1&&s.fin&&s.fin();if(!hecho)LEG.consejos=(LEG.consejos||[]).filter(x=>!G.ids.includes(x));acaba()}
function salta(){sfx('cierra');acaba();if(!LEG.saltaGuia){LEG.saltaGuia=1;toast('Las explicaciones se apagan en Opciones.')}guardarLegado()}
function avanza(){sfx('nota');if(++G.i>=G.L.length){acaba();return}G.ini=0;paso(0)}
function paso(dt){if(!G)return;if(!P||escena!==G.esc){corta();return}
 const tapa=UI.querySelector('.capa,#ficha-aviso')||document.querySelector('.cine-trans,.pres-jefe')||GI&&GI.classList.contains('on');if(tapa){fuera();if(CONSJ)CONSJ.gesto=null;const q=G.L[G.i];/* lo que pedía ya está hecho y ha abierto una ventana (al saltar, lo que hay allí) */if(G.ini&&q.fin&&q.fin())avanza();return}
 D.style.display='';document.body.classList.toggle('guiando',enPelea());let s=G.L[G.i];
 if(!G.ini){G.ini=1;G.t=0;G.r=performance.now();s.ini&&s.ini();escribe()}G.t+=dt;if(C&&C.guia&&C.estado==='jugando')C.tGuia=(C.tGuia||0)+dt;
 if(C&&C.guia){if(s.quieto&&C.estado==='jugando')C.estado='tutorial';else if(!s.quieto&&C.estado==='tutorial')C.estado='jugando'}
 if(CONSJ)CONSJ.gesto=TACTIL&&!PAD.on&&s.gesto||null;
 if(s.vuelve&&s.vuelve()){G.i=Math.max(0,G.i-1);while(G.i&&!G.L[G.i].fin)G.i--;G.ini=0;return}
 if(s.fin&&G.t>.2&&s.fin()){avanza();return}
 coloca();pintaTeclas()}
/* una tecla que ya se venía apretando (la de la habilidad, p. ej.) no pasa el paso siguiente */
let mant=0;addEventListener('keydown',e=>{mant=e.repeat},true);
D.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!G||!e.detail&&mant)return;if(b&&b.dataset.g==='no'){salta();return}/* vale tocar en cualquier punto de la cinta */if(G.L[G.i].b&&(b||e.target.closest('.gu-cinta'))&&/* contra el doble toque; con el reloj de verdad, que en un equipo lento los cuadros van más despacio */performance.now()-G.r>250){avanza()}});
/* fuera del combate, solo se puede tocar lo que se señala: lo demás da un aviso */
const deja=e=>{if(!G||D.style.display==='none'||enPelea()||D.contains(e.target))return true;const s=G.L[G.i];if(s.b)return false;const J=JUEGO.getBoundingClientRect();
 return H.some(h=>{if(h.e&&h.e.contains(e.target))return true;const x=e.clientX-J.left,y=e.clientY-J.top;return h.r?Math.hypot(x-h.cx,y-h.cy)<h.r*1.15:!h.e&&x>h.x&&x<h.x+h.w&&y>h.y&&y<h.y+h.h})};
for(const ev of['pointerdown','click'])addEventListener(ev,e=>{if(deja(e))return;e.stopImmediatePropagation();e.preventDefault();if(ev==='pointerdown'){cinta.classList.remove('ojo');void cinta.offsetWidth;cinta.classList.add('ojo')}},true);

/* ---------- lo que hace falta para las de combate ---------- */
/* el enemigo más flojo de los que pide este combate */
const flojo=()=>{const K=Object.keys(C.cfg.en||{}).filter(k=>ENEM[k]&&!ENEM[k].fija&&ENEM[k].vida>3),m=K.filter(k=>ENEM[k].ia==='melee');return(m.length?m:K).sort((a,b)=>ENEM[a].vida-ENEM[b].vida)[0]||(C.ship?'caza':'pir')};
function saca(n,r){const k=flojo(),a0=Math.random()*6.28;for(let i=0;i<n;i++){let x=0,y=0;for(let j=0;j<12;j++){const a=a0+(i+j*.37)*6.283/n;x=Math.max(40,Math.min(CW-40,C.pl.x+Math.cos(a)*r));y=Math.max(130/ZM,Math.min(CH-44,C.pl.y+Math.sin(a)*r));if(Math.hypot(x-C.pl.x,y-C.pl.y)>r*.7&&!(C.sol||[]).some(q=>Math.abs(q.x-x)<q.w/2+18&&Math.abs(q.y-y)<q.h/2+18))break}
  const e=spawnEn(k,x,y);e.dano=Math.min(e.dano,1);e.sp*=.8;evT('baja',{x,y,r:16,v:i,col:'#ffffff'})}}
/* cada cuadro del combate: nadie más entra, el reloj no corre y no se puede perder */
function frena(){const q=C.guia,p=C.pl;C.spawn=Math.max(C.spawn,.5);C.timer=q.timer;C.haz=0;C.ban=0;if(C.cuota>0)C.bajasOla=Math.min(C.bajasOla,C.cuota-1);p.hp=Math.max(p.hp,p.max*.6);p.hab=q.hab?Math.min(p.hab,0):Math.max(p.hab,.4)}
const yo=r=>()=>({x:C.pl.x*ZM,y:C.pl.y*ZM-(C.ship?0:10),r});
const anda=(d0=0)=>{let x=0,y=0;return{ini(){d0=0;x=C.pl.x;y=C.pl.y},fin(){const p=C.pl,d=Math.hypot(p.x-x,p.y-y);if(d<40)d0+=d;x=p.x;y=p.y;return d0>(C.ship?90:60)}}};
const mueve=()=>PAD.on?'Con la palanca del mando.':TACTIL?(enBandas()?`Arrastra el círculo de la ${OPC.zurdo?'derecha':'izquierda'}, o el dedo por la imagen.`:'Apoya el dedo en la imagen y arrástralo hacia donde quieras ir.'):'Con esas teclas, con las flechas o con el ratón pulsado.';
const usaHab=()=>TACTIL?'Toca el botón amarillo.':'Pulsa '+dichoCtl('hab')+(PAD.on?'.':' o toca el botón amarillo.');
let k0=0,b0=0,post0='';const botin=()=>Object.values(C.botin).reduce((a,b)=>a+b,0);
const PELEA={
 mueve:{n:'Muévete',t:'Muévete',s:()=>mueve()+' No hay prisa: nadie ataca todavía.',d:yo(92),sinAro:1,arriba:1,velo:.62,teclas:1,gesto:'mov',...anda()},
 ataca:{n:'Ataca',t:'Tus armas disparan solas',s:'Atacan al que tengas más cerca. Tú acércate y no te quedes quieto.',arriba:1,ini(){k0=C.kills;saca(2,130)},fin:()=>C.kills>k0},
 botin:{n:'Coge el botín',t:'Recoge lo que sueltan',s:()=>'Pasa por encima. '+({cr:'Son créditos: el dinero para comprar y pagar a tu gente.',repuestos:'Son repuestos: con ellos mejoras la nave y los cazas.',cristal:'Son cristales y valen créditos. Si ganas, te llevas además un artefacto.'}[C.cfg.botin]||'')+' También dan experiencia: al subir de nivel eliges una carta.',arriba:1,d:()=>C.dr.slice(-3).map(q=>({x:q.x*ZM,y:q.y*ZM,r:13})),
  ini(){b0=botin();const a0=Math.atan2(CH/2-C.pl.y,CW/2-C.pl.x);for(let i=0;i<3;i++){const a=a0+(i-1)*.5;C.dr.push({x:Math.max(40,Math.min(CW-40,C.pl.x+Math.cos(a)*120)),y:/* por debajo de la cinta */Math.max(168/ZM,Math.min(CH-50,C.pl.y+Math.sin(a)*105)),tipo:C.cfg.botin||'cr',v:2})}},fin:()=>botin()>b0||!C.dr.length},
 hab:{n:'Usa la habilidad',t:()=>`Usa «${HAB[C.pl.habK].n}»`,s:()=>'Es tu habilidad especial. '+usaHab(),d:'#hhab',gesto:'hab',ini(){C.guia.hab=1;C.habUsada=0;if(C.en.filter(e=>e.hp>0).length<3)saca(3,C.ship?120:82)},fin:()=>!!C.habUsada},
 cuota:{n:'Gana la oleada',t:()=>`Vence a ${C.cuota} para acabar`,s:'Arriba ves cuántos llevas y el tiempo. Si llegas a esa cifra antes, cobras un premio.',d:'.hud .tc',quieto:1,b:'¡A luchar!',si:()=>C.cuota>0},
 grietas:{n:'Las grietas',t:'Cuidado con las grietas',s:'Cuando brillan y tiemblan, revientan. Hacen daño a los enemigos y a ti también.',d:()=>CRACKS.map(([x,y])=>({x,y,r:26})),quieto:1,b:'Entendido',si:()=>!!C.cfg.geiser},
 cazas:{n:'Tus cazas',t:'Tus cazas luchan contigo',s:'Si los derriban, repáralos con repuestos en el hangar de tu nave.',d:'#hgrupo',quieto:1,b:'Sigue',si:()=>C.ft.length>0},
 postura:{n:'Cambia de postura',t:'Cambia de postura',s:()=>'Fuego dispara más, Defensa carga el escudo y Huida corre. '+(TACTIL?'Toca otra.':`Pulsa ${dichoCtl('post')}${PAD.on?'':' o toca otra'}.`),d:'#hpos',gesto:'pos',ini(){post0=posturaK()},fin:()=>posturaK()!==post0,si:()=>conPosturas()},
 jefe:{n:'Su vida',t:'Este aguanta mucho',s:'Abajo ves la vida que le queda. No tengas prisa.',d:'#hjefe',quieto:1,b:'Sigue'},
 avisa:{n:'Sus avisos',t:'Antes de pegar fuerte, avisa',s:'Una línea, un círculo en el suelo o un destello: sal de ahí y ataca después.',d:()=>({x:C.jefe.x*ZM,y:C.jefe.y*ZM,r:Math.min(70,C.jefe.E.r*ZM+18)}),quieto:1,b:'¡A por él!'}};

/* ---------- las guías ---------- */
const nodoXY=n=>{const[x,y]=mapaPos(n);return{x,y,r:27}},nuevo=()=>!LEG.huida;
/* quien ya había jugado antes de que existiera la guía no necesita que le expliquen un planeta (salvo que pida repetir el tutorial, en Opciones) */
const novato=()=>nuevo()&&((LEG.rec.combates||0)<4||LEG.repite);
const QUE_DA='Un abordaje da créditos; un duelo de naves, repuestos, y un planeta, un artefacto.';
const RECURSOS_G={n:'Lo que llevas',t:'Esto es lo que llevas',s:()=>'Créditos, repuestos para la nave, artefactos para las armas y combustible para saltar. '+(TACTIL?'Toca':'Pulsa')+' la barra cuando quieras y te dice para qué sirve cada cosa.',d:'.rec-lista',b:'Sigue'};
const ARTEFACTOS_G={n:'Artefactos',t:'Gasta aquí los artefactos',s:'Suben de rango el arma que tú elijas. También puedes vender lo que te sobre.',d:'.tabs [data-v=ven]',b:'Sigue'};
/* al ver una guía se dan por vistas las que cuentan lo mismo */
const TAMBIEN={mapa:['recursos'],estacion:['artefactos']};
const GUIAS={
 mapa:()=>{const n0=P.nodo;return[
  {n:'Tu meta',t:'Tu meta está al fondo',s:()=>`El jefe del sector. Cruza la carta salto a salto, hazte más fuerte por el camino y véncelo.`,d:()=>nodoXY(P.mapa.nodos[P.mapa.jefe]),b:'Sigue'},
  RECURSOS_G,
  {n:'Elige destino',t:'Toca uno de estos destinos',s:'Los círculos blancos están a un salto. '+QUE_DA,d:()=>vecinos(P.nodo).map(i=>nodoXY(P.mapa.nodos[i])),fin:()=>mapaSel!=null},
  {n:'Lo que cuesta',t:'Esto gasta el salto',s:'Combustible y el sueldo de tu gente, con la comida. Si se acaban, lo pagan la nave y la moral.',d:'.lado-mapa .costes',b:'Sigue',ini(){const e=UI.querySelector('.lado-mapa .costes');e&&e.scrollIntoView({block:'nearest'})},vuelve:()=>mapaSel==null},
  {n:'Te persiguen',t:()=>pers().barra,s:'Cada salto sube esta cifra. Si llega al 100 %, te embosca.',d:'#persec',b:'Sigue'},
  {n:'Salta',t:'¡Salta!',s:'Allí habrá combate, tienda o suceso, según lo que hayas elegido.',d:'[data-a=saltar]',fin:()=>!P||P.nodo!==n0,vuelve:()=>mapaSel==null}]},
 botonNave:()=>[{n:'Tu nave',t:'Mejora tu nave',s:'Con lo que vas ganando. El número dice cuántas cosas puedes hacer ya.',d:'#btn-nave',fin:()=>escena==='nave'}],
 nave2:()=>{const p0=selPieza;return[
  {n:'Pestañas',t:'Todo lo tuyo está aquí',s:'La nave, los cazas del hangar, tu tripulación y las armas del capitán.',d:'.tabs',b:'Sigue'},
  {n:'Elige una sala',t:'Toca otra sala',s:'O una pieza de las de abajo. La flecha marca las que ya puedes pagar.',an:23,d:()=>['.nv-exts','.nv-plano'],fin:()=>selPieza!==p0},
  {n:'Mejórala',t:'Aquí se mejora',s:'Cuesta créditos y repuestos, que salen de los duelos de naves. Si el botón está apagado, aún no te llega.',d:'.nv-det',b:'Entendido'}]},
 estacion:()=>[
  {n:'La estación',t:'Aquí estás a salvo',s:'Compra armas y objetos, repara, contrata gente y mejora tus armas. Cada pestaña es una cosa.',d:'.tabs',b:'Sigue'},
  {n:'Suministros',t:'Abre los suministros',s:'Aquí se compra combustible, se arregla el casco y se cura al capitán.',d:'.tabs [data-v=sum]',fin:()=>tabEst==='sum'},
  {n:'Contratos',t:'Los contratos pagan bien',s:'El objetivo aparece en la carta con una bandera.',d:'.tabs [data-v=ctr]',b:'Sigue'},
  ARTEFACTOS_G,
  {n:'Zarpar',t:'Cuando acabes, zarpa',s:'Vuelves a la carta y eliges el siguiente salto.',d:'[data-a=zarpar]',b:'Entendido'}],
 /* quien ya conocía la carta y la estación cuando había siete recursos: solo lo que ha cambiado */
 recursos:()=>[{...RECURSOS_G,t:'Ahora hay cuatro recursos',s:P.recNuevos?'Chatarra y piezas son ahora repuestos. El mineral y las raciones se han cambiado por créditos.':RECURSOS_G.s},{n:'De dónde salen',t:'Cada combate da una cosa',s:QUE_DA,d:()=>vecinos(P.nodo).map(i=>nodoXY(P.mapa.nodos[i])),b:'Entendido'}],
 artefactos:()=>[{...ARTEFACTOS_G,b:'Entendido'}],
 combate:()=>[...(nuevo()?[PELEA.mueve,PELEA.ataca,PELEA.botin,PELEA.hab]:[]),PELEA.cuota],
 planeta:()=>[...(LEG.consejos.includes('combate')?[]:nuevo()?[PELEA.mueve,PELEA.ataca,PELEA.botin,PELEA.hab]:[]),...(novato()?[PELEA.grietas]:[]),...(LEG.consejos.includes('combate')?[]:[PELEA.cuota])],
 duelo:()=>[...(nuevo()?[...(LEG.consejos.includes('combate')?[]:[PELEA.mueve]),{...PELEA.ataca,t:'Tus cañones disparan solos',s:'Mantén a los enemigos a tiro y no te quedes quieto.'}]:[]),PELEA.postura,PELEA.hab,PELEA.cazas,...(LEG.consejos.includes('combate')?[]:[PELEA.cuota])],
 jefe:()=>novato()?[PELEA.jefe,PELEA.avisa]:[]};
/* cuál toca en este combate, si toca alguna. Los planetas cuentan también como combate a pie */
function deCombate(cfg){if(OPC.consejos===false||!P||!cfg||cfg.guion)return null;const V=LEG.consejos=LEG.consejos||[];
 if(cfg.jefe)return!V.includes('jefe')&&novato()?'jefe':null;if(cfg.modo==='B')return V.includes('duelo')?null:'duelo';
 if(cfg.modo==='C'&&(!V.includes('combate')||novato()&&cfg.geiser&&!V.includes('planeta')))return'planeta';return V.includes('combate')?null:'combate'}
/* pone una en marcha. Devuelve false si no hay nada que contar */
function empieza(id){if(G||!GUIAS[id])return false;const V=LEG.consejos=LEG.consejos||[];const ids=(id==='planeta'?['planeta','combate']:[id,...(TAMBIEN[id]||[])]).filter(x=>!V.includes(x));
 const L=GUIAS[id]().filter(s=>!s.si||s.si());V.push(...ids);guardarLegado();if(!L.length)return false;
 const pelea=enPelea();if(pelea){C.guia={timer:C.timer,hab:0};C.ban=0}
 G={id,ids,L,i:0,ini:0,t:0,esc:escena,/* en estas pantallas lo de abajo hace falta: la tira de pasos va arriba */alto:id==='nave2'||id==='estacion'};CONSJ={fin:corta,esc:escena,id,guia:1,gesto:null};paso(0);return true}
/* en combate se decide antes de empezar, para que la primera oleada espere y no haya objetivos de por medio */
{const o=iniciarCombate;iniciarCombate=function(cfg,...a){const id=deCombate(cfg);if(id&&id!=='jefe'){cfg.sinObj=1;cfg.obj=0}const r=o(cfg,...a);if(id&&C&&C.cfg===cfg){C.guiaId=id;if(id!=='jefe')C.guia={timer:C.timer,hab:0};
  /* las teclas de moverse se pintan alrededor: si se empieza pegado al borde de abajo, un poco más arriba, donde no haya nada */
  if(nuevo()&&id!=='jefe'){const p=C.pl,y=(C.ship?256:272)/ZM,d=p.y-y;if(d>0&&!(C.sol||[]).some(q=>Math.abs(q.x-p.x)<q.w/2+16&&Math.abs(q.y-y)<q.h/2+16)){p.y=y;for(const a of C.al)a.y-=d}}}return r}}
/* cuando se puede empezar: sin ventanas por encima y, con un jefe, ya en su sitio */
function enCombate(){const c=C;if(!c||!c.guiaId)return;const va=n=>{if(C!==c||escena!=='combate'||n<0){if(C===c)c.guia=null;return}
  if(UI.querySelector('.capa,#ficha-aviso')||PRES_J||document.querySelector('.cine-trans,.pres-jefe')||c.estado!=='jugando'||CONSJ||c.guiaId==='jefe'&&(!c.jefe||c.jefe.y*ZM<44||c.t<1.6)){setTimeout(()=>va(n-1),250);return}
  const id=c.guiaId;c.guiaId=null;if(!empieza(id))c.guia=null};va(480)}
return{empieza,paso,frena,acaba,corta,avanza,enCombate,tiene:id=>!!GUIAS[id],guion:id=>GUIAS[id](),get activa(){return G?G.id:null},get paso_(){return G?G.i:-1},get pasos(){return G?G.L.map(s=>s.n):[]},get lee(){return!!G&&!!G.L[G.i].b},el:D,cinta}})();
