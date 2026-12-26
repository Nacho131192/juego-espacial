/* La Sombra del Leviatán: enemigos nuevos
   Francotirador y granadero (abordajes), bombardero y dron reparador (espacio), escupidor y excavador (planetas).
   Cada uno obliga a moverse de una forma distinta: salir de una línea, salir de un círculo, rodear minas,
   elegir a quién disparar primero, no quedarse en el ácido o esquivar lo que sale del suelo. */

/* comportamiento: recibe el enemigo y devuelve [ángulo, velocidad] del movimiento de este fotograma */
const IA_NUEVAS={
 /* francotirador: se aleja, apunta 1 s con un láser visible (se ve la línea) y dispara una bala muy rápida */
 franco(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;
  if(e.st===1){e.tt-=dt;if(e.tt>.3)e.mira=Math.atan2(p.y-e.y,p.x-e.x);e.face=Math.cos(e.mira)>0?1:-1;
   if(e.tt<=0){e.st=0;e.cd=E.cd*(.8+Math.random()*.4);const a=e.mira,bx=e.x+Math.cos(a)*16,by=e.y-4+Math.sin(a)*16;
    disparoEn(bx,by,bx+Math.cos(a)*10,by+Math.sin(a)*10,e.dano,'#ff4d6d',470,0,{sz:2});sfx('enRayo',e.x)}return[ang,0]}
  if(dT<E.dist)ang+=Math.PI;else if(dT<E.dist+40)vel*=.15;
  if(e.cd<=0&&dT<E.dist+170){e.st=1;e.tt=1.05;e.mira=Math.atan2(p.y-e.y,p.x-e.x);sfx('avMira',e.x)}return[ang,vel]},
 /* granadero: mantiene la distancia y lanza granadas en arco; antes de que caigan se ve el círculo de aviso */
 granadero(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;if(dT<E.dist-30)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
  if(e.cd<=0&&dT<E.dist+100){e.cd=E.cd*(.85+Math.random()*.3);lanzarArco(e.x+e.face*10,e.y-6,p.x+(Math.random()-.5)*16,p.y+(Math.random()-.5)*12,'granada',e.dano);sfx('enLanza',e.x)}
  return[ang,vel]},
 /* escupidor: igual, pero el ácido deja un charco que quema unos segundos */
 escupidor(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;if(dT<E.dist-30)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
  if(e.cd<=0&&dT<E.dist+90){e.cd=E.cd*(.85+Math.random()*.3);lanzarArco(e.x,e.y-8,p.x+(Math.random()-.5)*14,p.y+(Math.random()-.5)*10,'acido',e.dano);sfx('enAcido',e.x)}
  return[ang,vel]},
 /* bombardero: cruza la pantalla en pasadas rectas dejando minas por detrás */
 bombardero(e,dt,tg,dT,ang,vel){const E=e.E;if(e.da===undefined)e.da=Math.atan2(CH/2-e.y+(Math.random()-.5)*140,CW/2-e.x);
  if(e.x<-60||e.x>CW+60||e.y<-60||e.y>CH+60)e.da=Math.atan2(CH/2-e.y+(Math.random()-.5)*160,CW/2-e.x+(Math.random()-.5)*200);
  if(e.cd<=0&&e.x>20&&e.x<CW-20&&e.y>20&&e.y<CH-20){spawnEn('mina',e.x-Math.cos(e.da)*28,e.y-Math.sin(e.da)*28);e.cd=E.cd;sfx('minaPon',e.x)}
  return[e.da,vel]},
 /* dron reparador: no ataca; busca la nave más dañada y la repara con un rayo verde. Huye si te acercas */
 reparador(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E,vale=o=>o!==e&&o.hp>0&&o.E.nave&&o.k!=='mina'&&o.k!=='reparador';
  let obj=null,peor=1;for(const o of C.en)if(vale(o)&&o.hp/o.max<peor){peor=o.hp/o.max;obj=o}
  if(!obj)obj=near(e.x,e.y,C.en,1e9,vale);
  const dp=Math.hypot(p.x-e.x,p.y-e.y);
  if(dp<110)ang=Math.atan2(e.y-p.y,e.x-p.x);else if(obj){ang=Math.atan2(obj.y-e.y,obj.x-e.x);if(Math.hypot(obj.x-e.x,obj.y-e.y)<E.dist)vel*=.15}else vel*=.3;
  if(e.cd<=0&&obj&&obj.hp<obj.max&&Math.hypot(obj.x-e.x,obj.y-e.y)<E.dist+40){e.cd=E.cd;const c=Math.round((5+C.cfg.sector*3)*(obj.E.jefe?.5:1));
   obj.hp=Math.min(obj.max,obj.hp+c);C.rayos.push({pts:[[e.x,e.y],[obj.x,obj.y]],life:.35,col:'#5cff9a'});C.nums.push({x:obj.x,y:obj.y-18,v:c,life:.6,col:'#9fffb0'});sfx('cura',e.x)}
  return[ang,vel]},
 /* excavador: bajo tierra es invulnerable (solo se ve el montículo); te sigue, avisa y sale debajo de ti */
 excavador(e,dt,tg,dT,ang,vel){const p=C.pl;if(!e.exIni){e.exIni=1;enterrar(e)}
  if(e.st===0){const d=Math.hypot(p.x-e.x,p.y-e.y);ang=Math.atan2(p.y-e.y,p.x-e.x);vel*=1.2;if(d<20&&e.t>1.2){e.st=1;e.tt=.7;sfx('excava',e.x)}return[ang,vel]}
  if(e.st===1){e.tt-=dt;e.fl=(e.t*16|0)%2?.05:0;if(e.tt<=0){e.st=2;e.tt=3.6;e.bajo=0;e.sk=null;boom(e.x,e.y,14);sfx('emerge',e.x);
    if(Math.hypot(p.x-e.x,p.y-e.y)<26)herirJugador(e.dano*1.5,e.x,e.y);for(const a of C.al)if(!a.ko&&Math.hypot(a.x-e.x,a.y-e.y)<26)herirAliado(a,e.dano)}return[ang,0]}
  e.tt-=dt;if(e.tt<=0){enterrar(e);sfx('excava',e.x)}return[ang,vel*.7]}};
function enterrar(e){e.st=0;e.bajo=1;e.sk='monticulo';e.t=0}

/* =====================================================================================
   Avisos gritados: cada mecánica o enemigo nuevo se explica jugando, con un bocadillo
   como si alguien de la tripulación gritara. Sale una vez por combate y solo las primeras
   partidas (GRITO_VECES por aviso, guardado en el legado).
   ===================================================================================== */
const GRITO_VECES=3;
/* avisos gritados. La primera vez que se ve algo nuevo sale una ficha que detiene el combate hasta que se pulsa (fichaAviso);
   las siguientes, solo el bocadillo. Los bocadillos hacen cola, duran según lo largo que sea el texto y se parten en líneas */
const SOLO_BOCADILLO=['cuota','ordenMal','coroMal','criaMuerta','puerta','cerrRmedio','vennLlama','patrulla','archGuard','archEcos'];
/* gritos cuyo enemigo tiene otro nombre en la bitácora */
const GRITO_EN={sello:'selloP',minas:'minador',peces:'pez',colmenaFlot:'colmenaflot',saco:'sacoesp',langostas:'langosta',crias:'cria'};
const durGrito=tx=>Math.max(3.5,Math.min(7,2+tx.length*.07));
function grito(k,txt){if(!C||!C.pl||C.cfg.guion||C.guia)return;C.gritosVistos=C.gritosVistos||{};if(C.gritosVistos[k])return;C.gritosVistos[k]=1;
 LEG.gritos=LEG.gritos||{};LEG.fichas=LEG.fichas||{};const q=C.ship?null:C.al.find(a=>!a.ko),quien=q?q.c.n:(C.ship?'Puente':'Tripulación');
 if(!LEG.fichas[k]&&!SOLO_BOCADILLO.includes(k)){C.fichas=C.fichas||[];C.fichas.push({k,txt,quien});LEG.gritos[k]=(LEG.gritos[k]||0)+1;guardarLegado();return}
 if((LEG.gritos[k]||0)>=GRITO_VECES)return;LEG.gritos[k]=(LEG.gritos[k]||0)+1;guardarLegado();
 C.colaGritos=C.colaGritos||[];C.colaGritos.push({k,txt,q,quien});if(!C.grito)sigGrito()}
/* el bocadillo se pinta en el lienzo: en un móvil su letra bajaría de 7 px. Se agranda hasta los 11 px, sin pasar de 1,6 veces */
const escalaGrito=()=>Math.max(OPC.grande?1.3:1,Math.min(1.6,11/(8*ZM*JUEGO.clientWidth/W)));
function sigGrito(){const G=(C.colaGritos||[]).shift();if(!G){C.grito=null;return}const d=durGrito(G.txt);C.grito={...G,t:d,d,lento:1,s:escalaGrito()};sfx('aviso')}
/* cámara lenta suave durante el primer segundo de cada bocadillo */
function tiempoGrito(dt){const G=C.grito;if(!G||!(G.lento>0))return dt;G.lento-=dt;return dt*.6}
function partirTexto(g,tx,ancho){const pal=tx.split(' '),lin=[];let l='';for(const w of pal){const t=l?l+' '+w:w;if(l&&g.measureText(t).width>ancho){lin.push(l);l=w}else l=t}if(l)lin.push(l);return lin}
function dibujaGrito(g){const G=C.grito;if(!G)return;const o=G.q&&!G.q.ko?G.q:C.pl;
 g.save();g.globalCompositeOperation='source-over';g.font='9.6px "Jersey 10"';const lin=partirTexto(g,G.txt,190),tw=Math.max(...lin.map(l=>g.measureText(l).width));
 /* bocadillo de cómic: óvalo ancho con tinta y pico hacia quien habla; el nombre, en una losa de su color. Con «Texto grande» crece entero */
 const S=(G.s||1)/Math.min(1,ZM),oy=o.y-20,w=Math.max(70,tw+20),h=9+lin.length*9.6,/* el reloj, la oleada y el rótulo mandan arriba, en el centro: el bocadillo baja o se aparta a un lado */mz=(C.ban>0?112:84)/ZM,my=(C.ban>0?108:80)/ZM,x0=Math.max(o.x+(6-o.x)/S,Math.min(o.x+(CW-6-o.x)/S-w,o.x-w/2)),choca=o.x+(x0-o.x)*S<CW/2+mz&&o.x+(x0+w-o.x)*S>CW/2-mz&&oy+(o.y-56-h-oy)*S<my,cabe=o.y-24-h*S>my,x=choca&&!cabe?o.x<CW/2?o.x+(CW/2-mz-o.x)/S-w:o.x+(CW/2+mz-o.x)/S:x0,y=Math.max(oy+((choca&&cabe?my:12)-oy)/S,o.y-56-h),k=Math.min(1,G.t/.12),a=Math.min(1,(G.d-G.t)/.15);
 if(S!==1){g.translate(o.x,oy);g.scale(S,S);g.translate(-o.x,-oy)}
 const cx=Math.max(x+14,Math.min(x+w-14,o.x)),z=.7+.3*suavT(k)+Math.sin(Math.min(1,k)*3.14)*.08;g.globalAlpha=a;g.translate(cx,y+h);g.scale(z,z);g.translate(-cx,-y-h);
 const tx=Math.max(cx-26,Math.min(cx+26,o.x)),glo=m=>{g.beginPath();g.roundRect(x-m,y-m,w+m*2,h+m*2,8+m);g.fill();g.beginPath();g.moveTo(cx-5-m,y+h-1);g.lineTo(cx+5+m,y+h-1);g.lineTo(tx+m*.3,Math.max(y+h+4,Math.min(o.y-24,y+h+13))+m*1.6);g.fill()};
 g.fillStyle=TINTA_N;glo(1.7);g.fillStyle='#ffffff';glo(0);
 g.textAlign='left';g.textBaseline='alphabetic';g.font='9px "Jersey 10"';const n=G.quien,nw=g.measureText(n).width+10,nx=x+7,ny=y-7;g.fillStyle=TINTA_N;g.beginPath();g.moveTo(nx+1,ny-1.6);g.lineTo(nx+nw+3.4,ny-1.6);g.lineTo(nx+nw,ny+10.6);g.lineTo(nx-2.4,ny+10.6);g.fill();g.fillStyle='#ffd91a';g.beginPath();g.moveTo(nx+1.8,ny);g.lineTo(nx+nw+1,ny);g.lineTo(nx+nw-1.4,ny+9);g.lineTo(nx-.6,ny+9);g.fill();g.fillStyle='#000';g.fillText(n,nx+5,ny+7.2);
 g.font='9.6px "Jersey 10"';lin.forEach((l,i)=>g.fillText(l,x+(w-g.measureText(l).width)/2,y+11.4+i*9.6));g.restore()}
/* ficha de algo nuevo: congela el combate y espera a que se pulse «Entendido». Si llegan varias a la vez, salen seguidas */
let FICHA=null;
function hayFicha(){return !!FICHA}
function fichaAviso(){if(FICHA||!C||C.estado!=='jugando'||C.muerte||C.ban>0||!(C.fichas&&C.fichas.length))return;
 if(typeof CONSJ!=='undefined'&&CONSJ||UI.querySelector('.capa'))return;
 const lista=C.fichas.splice(0),Cf=C;C.estado='aviso';const esc0=alEsc;let i=0,listo=0,tm=0;
 const capa=document.createElement('div');capa.id='ficha-aviso';const caja=document.createElement('div');caja.className='panel';capa.append(caja);UI.append(capa);
 const cerrar=()=>{clearTimeout(tm);removeEventListener('keydown',tecla,true);capa.remove();FICHA=null;alEsc=esc0;if(C===Cf&&C.estado==='aviso')C.estado='jugando';HABPED=0;for(const t in TECLAS)if(t===' '||t==='enter')TECLAS[t]=0};
 const sigue=()=>{if(!listo)return;sfx('click');if(++i>=lista.length)cerrar();else pon()};
 const tecla=e=>{const k=e.key.toLowerCase();if(k==='enter'||k===' '){e.preventDefault();e.stopPropagation();if(!e.repeat)sigue()}};
 const pon=()=>{const F=lista[i],ke=GRITO_EN[F.k]||F.k,en=typeof ENOM!=='undefined'&&ENOM[ke],s=en&&spr[ke]&&spr[ke][0],E=typeof ENEM!=='undefined'&&ENEM[ke];
  const tipo=en?(E&&E.jefe?(E.lug?'LUGARTENIENTE':'JEFE'):'NUEVO ENEMIGO'):'¡ATENCIÓN!';LEG.fichas[F.k]=1;guardarLegado();
  caja.innerHTML=`<div class="fa-cab"><span class="tag au">${tipo}</span>${lista.length>1?`<span class="tag">${i+1} / ${lista.length}</span>`:''}</div>
   <div class="fa-lam">${s?im(filoT(s,'#ffffff',3),17):'<em>¡!</em>'}</div>${en?`<div class="fa-en"><b>${en[0]}</b><span class="nota">${en[1]}</span></div>`:''}
   <p class="fa-grito"><span class="fa-quien">${F.quien}</span>${F.txt}</p>
   <div class="fila"><button data-k="ok" disabled>${i<lista.length-1?'Siguiente':'¡Entendido!'}</button></div>`;
  ponerImgs(caja);IMGS=[];sfx('ficha');listo=0;const b=caja.querySelector('[data-k=ok]');
  /* medio segundo sin poder cerrarla, para que no se salte sin querer mientras se dispara o se esquiva */
  clearTimeout(tm);tm=setTimeout(()=>{listo=1;b.disabled=false;b.focus()},600)};
 caja.addEventListener('click',e=>{if(e.target.closest('[data-k=ok]'))sigue()});
 addEventListener('keydown',tecla,true);FICHA={cerrar};alEsc=sigue;pon()}

/* avisos de lo que ya había antes de la ruta del Leviatán: enemigos que hacen algo más que daño, peligros de las salas y jefes.
   Se miran en cada fotograma; grito() se encarga de que cada uno salga una sola vez por combate */
function avisosCombate(dt){if(C.grito){C.grito.t-=dt;if(C.grito.t<=0)sigGrito()}const p=C.pl;if(!p)return;
 const cerca=(e,d)=>Math.hypot(e.x-p.x,e.y-p.y)<d;
 for(const e of C.en){if(e.hp<=0||e.bajo&&e.k!=='excavador')continue;
  switch(e.k){
   case'escudero':if(cerca(e,220))grito('escudero','¡Lleva escudo! ¡Rodéalo o usa explosivos!');break;
   case'kami':if(e.st===1)grito('kami','¡Un kamikaze! ¡Cuando parpadea, apártate!');break;
   case'cura':if(cerca(e,320))grito('cura','¡Un curandero! ¡Cura a los demás: a por él primero!');break;
   case'nodriza':if(cerca(e,260))grito('nodriza','¡Una nodriza! Al morir suelta larvas: ¡no te quedes encima!');break;
   case'minador':if(C.en.some(o=>o.k==='mina'))grito('minas','¡Está sembrando minas! ¡No las toques!');break;
   case'bombardero':if(C.en.some(o=>o.k==='mina'))grito('bombardero','¡Ese bombardero deja minas detrás! ¡No cruces su estela!');break;
   case'franco':if(e.st===1)grito('franco','¡Francotirador! ¡Sal de la línea roja antes de que dispare!');break;
   case'reparador':if(cerca(e,400))grito('reparador','¡Un dron reparador! ¡Arregla las naves: derríbalo primero!');break;
   case'excavador':if(e.st===1)grito('excavador','¡Algo excava bajo tus pies! ¡Sal del círculo!');break;
   case'brasa':if(e.tel!==undefined)grito('brasa','¡Madre Brasa va a embestir! ¡Sal de la línea roja!');break;
   case'centinela':if(e.las&&e.las.f===1)grito('centinela','¡Va a disparar el láser! ¡Sal de la línea!');break;
   case'escarcha':if(p.lento>0)grito('escarcha','¡Su hielo nos congela y nos frena! ¡Esquiva los cristales!');break;
   case'ojo':if(e.t%5<.6&&e.t>1)grito('ojo','¡Ojo Rojo se lanza a por ti! ¡No te quedes delante!');break;
   case'reina':if(e.t%5.5<.3&&e.t>1)grito('reina','¡La Reina llama a sus crías! ¡Que no te rodeen!');break}}
 if(C.arcos.some(a=>a.tipo==='granada'))grito('granada','¡Granada! ¡Sal del círculo rojo!');
 if(C.charcos.length)grito('acido','¡Ácido! ¡No pises los charcos verdes!');
 if(C.brecha)grito('brecha','¡Brecha en el casco! ¡Aléjate o te succiona!');
 if(C.vapor&&C.vapor.t<2.2)grito('vapor','¡Fuga de vapor! ¡Apártate de la nube blanca!');
 if(C.gey)grito('geiser','¡El suelo va a reventar! ¡Apártate del brillo!');
 if(C.obj&&!C.obj.done&&C.inter<=0)grito('consola','¡Esa consola! ¡Quédate a su lado para hackearla!');
 if(C.puerta)grito('puerta','¡Sala limpia! ¡A la puerta del fondo!');
 if(C.cfg.blanco&&C.t>1.5)grito('blanco','¡Ese grande es el objetivo del contrato! ¡A por él!');
 if(C.rocks.length&&C.t>4)grito('rocas','¡Rocas a la deriva! Si las rompes a tiros, sueltan chatarra.')}

/* regla: ningún jefe se gana quieto. Si llevas un rato en el mismo sitio, te fija y cae un golpe donde estás (se avisa con un círculo) */
function miraJefe(dt){const p=C.pl,J=C.jefe,R=C.ship?46:30;C.miras=C.miras||[];
 if(J&&J.hp>0&&!J.entra&&!C.cfg.sinMira&&!window.__sinMira/* solo para las pruebas, que dejan quieto al capitán */){/* cuenta lo que te mueves tú: que te arrastre un arpón o te empujen no vale */const q=C.quieto||(C.quieto={x:0,y:0,t:0});if(p.mv){q.x+=p.vx*75*dt;q.y+=p.vy*75*dt}if(Math.hypot(q.x,q.y)>R*.8){q.x=q.y=0;q.t=0;q.n=0}else if((q.t+=dt)>2.6){q.t=.9;/* cada golpe seguido pega más */C.miras.push({x:p.x,y:p.y,t:1.05,r:R,k:.24+.14*(q.n||0)});q.n=(q.n||0)+1;sfx('avZona',p.x);grito('mira','¡Te ha fijado! ¡No te quedes quieto: sal del círculo!')}}
 for(const m of C.miras){m.t-=dt;if(m.t<=0){boom(m.x,m.y,26);sfx('explosion',m.x);if(OPC.sacudida)C.shake=Math.max(C.shake,.2);if(Math.hypot(p.x-m.x,p.y-m.y)<m.r)herirJugador(Math.max(5,p.max*m.k)+(C.ship?0:C.cs.armadura),m.x,m.y)}}C.miras=C.miras.filter(m=>m.t>0)}
function dibujaMiras(g){for(const m of C.miras||[]){const k=1-m.t/1.05,b=(C.t*14|0)%2;g.globalAlpha=.16+.2*k;g.fillStyle='#ff2f55';g.beginPath();g.ellipse(m.x,m.y,m.r*k,m.r*.8*k,0,0,6.283);g.fill();g.globalAlpha=1;g.strokeStyle=b?'#ff2f55':'#ff9aac';g.lineWidth=1.4;g.beginPath();g.ellipse(m.x,m.y,m.r,m.r*.8,0,0,6.283);g.stroke();
  g.fillStyle=g.strokeStyle;const d=m.r*(1.35-.35*k);for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]])g.fillRect(m.x+a*d-(a?4:.75),m.y+c*d*.8-(c?4:.75),a?8:1.5,c?8:1.5)}}

/* proyectiles en arco (granadas y ácido) y charcos de ácido */
function lanzarArco(x,y,tx,ty,tipo,dmg){tiroEnT(x,y);tx=Math.max(14,Math.min(CW-14,tx));ty=Math.max(30,Math.min(CH-14,ty));C.arcos.push({x0:x,y0:y,tx,ty,t:0,dur:tipo==='granada'?1.15:.9,tipo,dmg,r:tipo==='granada'?30:20})}
function actualizaNuevos(dt){const p=C.pl;
 for(const a of C.arcos){a.t+=dt;if(a.t<a.dur)continue;a.fin=1;
  if(a.tipo==='granada'){boom(a.tx,a.ty,22);sfx('explosion',a.tx);if(OPC.sacudida)C.shake=Math.max(C.shake,.12);
   if(Math.hypot(p.x-a.tx,(p.y-a.ty)*1.3)<a.r)herirJugador(a.dmg,a.tx,a.ty);for(const al of C.al)if(!al.ko&&Math.hypot(al.x-a.tx,al.y-a.ty)<a.r)herirAliado(al,a.dmg)}
  else{C.charcos.push({x:a.tx,y:a.ty,r:a.r,t:3.4,dmg:Math.max(1,a.dmg*.6)});for(let i=0;i<8;i++){const g=Math.random()*6.28;C.fx.push({x:a.tx,y:a.ty,vx:Math.cos(g)*40,vy:Math.sin(g)*24-10,life:.3,col:'#9fff6a'})}}}
 C.arcos=C.arcos.filter(a=>!a.fin);
 for(const c of C.charcos){c.t-=dt;if(Math.hypot((p.x-c.x)/c.r,(p.y-c.y)/(c.r*.6))<1)herirJugador(c.dmg,p.x,p.y)}
 C.charcos=C.charcos.filter(c=>c.t>0);actualizaLev(dt);ganchosCombate('actualiza',dt);miraJefe(dt);avisosCombate(dt)}

/* dibujo: lo que va en el suelo (charcos y avisos) y lo que va en el aire (proyectiles y líneas de mira) */
function dibujaSueloNuevos(g){const T=C.t;dibujaMiras(g);dibujaSueloLev(g);ganchosCombate('dibujaSuelo',g);
 for(const c of C.charcos){const a=Math.min(1,c.t/.6);g.globalAlpha=.45*a;g.fillStyle='#3a8a2a';g.beginPath();g.ellipse(c.x,c.y,c.r,c.r*.6,0,0,6.283);g.fill();
  g.globalAlpha=.7*a;g.fillStyle='#9fff6a';for(let i=0;i<5;i++){const k=i*1.7+T*2;g.fillRect(c.x+Math.cos(k)*c.r*.55,c.y+Math.sin(k*1.3)*c.r*.3,1.5,1.5)}g.globalAlpha=1}
 for(const a of C.arcos){const k=a.t/a.dur,b=(T*8|0)%2;g.strokeStyle=a.tipo==='granada'?(b?'#ff4d6d':'#ff9a3c'):'#9fff6a';g.lineWidth=1;g.globalAlpha=.35+.45*k;
  g.beginPath();g.ellipse(a.tx,a.ty,a.r,a.r*.75,0,0,6.283);g.stroke();g.globalAlpha=.18+.2*k;g.fillStyle=g.strokeStyle;g.beginPath();g.ellipse(a.tx,a.ty,a.r*k,a.r*.75*k,0,0,6.283);g.fill();g.globalAlpha=1}
 for(const e of C.en)if(e.k==='excavador'&&e.st===1){g.strokeStyle=(T*10|0)%2?'#ff9a3c':'#ffd34d';g.lineWidth=1;g.beginPath();g.ellipse(e.x,e.y,26,19,0,0,6.283);g.stroke()}}
function dibujaAireNuevos(g){const T=C.t;dibujaAireLev(g);
 for(const a of C.arcos){const k=Math.min(1,a.t/a.dur),x=a.x0+(a.tx-a.x0)*k,y=a.y0+(a.ty-a.y0)*k-Math.sin(Math.PI*k)*(a.tipo==='granada'?46:34);
  g.globalAlpha=.3;g.fillStyle='#000';g.beginPath();g.ellipse(a.x0+(a.tx-a.x0)*k,a.y0+(a.ty-a.y0)*k+4,3,1.4,0,0,6.283);g.fill();g.globalAlpha=1;
  if(a.tipo==='granada'){g.fillStyle=OUT;g.fillRect(x-2.5,y-2.5,5,5);g.fillStyle='#4a5a3a';g.fillRect(x-2,y-2,4,4);g.fillStyle=(T*12|0)%2?'#ffcf5a':'#ff7a3a';g.fillRect(x-.5,y-3.5,1.5,1.5)}
  else{g.fillStyle='#3a8a2a';g.beginPath();g.arc(x,y,3,0,6.283);g.fill();g.fillStyle='#c8ff9a';g.fillRect(x-1.2,y-1.2,1.5,1.5)}}
 /* línea de mira del francotirador: tenue mientras apunta, intensa en el último instante */
 for(const e of C.en)if(e.k==='franco'&&e.st===1&&e.hp>0){const fij=e.tt<=.3,x0=e.x+Math.cos(e.mira)*16,y0=e.y-4+Math.sin(e.mira)*16;
  g.globalAlpha=fij?.85:.3+.15*Math.sin(T*20);g.strokeStyle='#ff4d6d';g.lineWidth=fij?1.2:.6;g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+Math.cos(e.mira)*520,y0+Math.sin(e.mira)*520);g.stroke();g.globalAlpha=1}
 ganchosCombate('dibujaAire',g);
 /* el aviso gritado va encima de todo */
}
