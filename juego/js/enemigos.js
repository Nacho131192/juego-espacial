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
    disparoEn(bx,by,bx+Math.cos(a)*10,by+Math.sin(a)*10,e.dano,'#ff4d6d',470,0,{sz:2});sfx('rifle',e.x)}return[ang,0]}
  if(dT<E.dist)ang+=Math.PI;else if(dT<E.dist+40)vel*=.15;
  if(e.cd<=0&&dT<E.dist+170){e.st=1;e.tt=1.05;e.mira=Math.atan2(p.y-e.y,p.x-e.x);sfx('apunta',e.x)}return[ang,vel]},
 /* granadero: mantiene la distancia y lanza granadas en arco; antes de que caigan se ve el círculo de aviso */
 granadero(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;if(dT<E.dist-30)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
  if(e.cd<=0&&dT<E.dist+100){e.cd=E.cd*(.85+Math.random()*.3);lanzarArco(e.x+e.face*10,e.y-6,p.x+(Math.random()-.5)*16,p.y+(Math.random()-.5)*12,'granada',e.dano);sfx('lanzar',e.x)}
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
function grito(k,txt){if(!C||!C.pl||C.cfg.guion)return;C.gritosVistos=C.gritosVistos||{};if(C.gritosVistos[k])return;C.gritosVistos[k]=1;
 LEG.gritos=LEG.gritos||{};if((LEG.gritos[k]||0)>=GRITO_VECES)return;LEG.gritos[k]=(LEG.gritos[k]||0)+1;guardarLegado();
 const q=C.ship?null:C.al.find(a=>!a.ko);C.grito={k,txt,t:3.4,q,quien:q?q.c.n:(C.ship?'Puente':'Tripulación')};sfx('alarma')}
function dibujaGrito(g){const G=C.grito;if(!G)return;const o=G.q&&!G.q.ko?G.q:C.pl;
 g.save();g.globalCompositeOperation='source-over';g.font='8px "Jersey 10"';const tx=G.txt,w=Math.min(250,g.measureText(tx).width+12),h=22,x=Math.max(6,Math.min(CW-w-6,o.x-w/2)),y=Math.max(6,o.y-62),a=Math.min(1,G.t/.3);
 g.globalAlpha=a;g.fillStyle=OUT;g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle='#f0ead8';g.fillRect(x,y,w,h);
 const cx=Math.max(x+6,Math.min(x+w-6,o.x));g.beginPath();g.moveTo(cx-4,y+h);g.lineTo(cx+4,y+h);g.lineTo(o.x,Math.min(o.y-20,y+h+8));g.fill();
 g.fillStyle='#a83a2a';g.font='6px Silkscreen';g.textAlign='left';g.fillText(G.quien.toUpperCase(),x+5,y+8);g.fillStyle='#1a1020';g.font='8px "Jersey 10"';g.fillText(tx,x+5,y+18,w-10);g.restore()}

/* avisos de lo que ya había antes de la ruta del Leviatán: enemigos que hacen algo más que daño, peligros de las salas y jefes.
   Se miran en cada fotograma; grito() se encarga de que cada uno salga una sola vez por combate */
function avisosCombate(dt){if(C.grito){C.grito.t-=dt;if(C.grito.t<=0)C.grito=null}const p=C.pl;if(!p)return;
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

/* proyectiles en arco (granadas y ácido) y charcos de ácido */
function lanzarArco(x,y,tx,ty,tipo,dmg){tx=Math.max(14,Math.min(CW-14,tx));ty=Math.max(30,Math.min(CH-14,ty));C.arcos.push({x0:x,y0:y,tx,ty,t:0,dur:tipo==='granada'?1.15:.9,tipo,dmg,r:tipo==='granada'?30:20})}
function actualizaNuevos(dt){const p=C.pl;
 for(const a of C.arcos){a.t+=dt;if(a.t<a.dur)continue;a.fin=1;
  if(a.tipo==='granada'){boom(a.tx,a.ty,22);sfx('explosion',a.tx);if(OPC.sacudida)C.shake=Math.max(C.shake,.12);
   if(Math.hypot(p.x-a.tx,(p.y-a.ty)*1.3)<a.r)herirJugador(a.dmg,a.tx,a.ty);for(const al of C.al)if(!al.ko&&Math.hypot(al.x-a.tx,al.y-a.ty)<a.r)herirAliado(al,a.dmg)}
  else{C.charcos.push({x:a.tx,y:a.ty,r:a.r,t:3.4,dmg:Math.max(1,a.dmg*.6)});for(let i=0;i<8;i++){const g=Math.random()*6.28;C.fx.push({x:a.tx,y:a.ty,vx:Math.cos(g)*40,vy:Math.sin(g)*24-10,life:.3,col:'#9fff6a'})}}}
 C.arcos=C.arcos.filter(a=>!a.fin);
 for(const c of C.charcos){c.t-=dt;if(Math.hypot((p.x-c.x)/c.r,(p.y-c.y)/(c.r*.6))<1)herirJugador(c.dmg,p.x,p.y)}
 C.charcos=C.charcos.filter(c=>c.t>0);actualizaLev(dt);ganchosCombate('actualiza',dt);avisosCombate(dt)}

/* dibujo: lo que va en el suelo (charcos y avisos) y lo que va en el aire (proyectiles y líneas de mira) */
function dibujaSueloNuevos(g){const T=C.t;dibujaSueloLev(g);ganchosCombate('dibujaSuelo',g);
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
 dibujaGrito(g)}
