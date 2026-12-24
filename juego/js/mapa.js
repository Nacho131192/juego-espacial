/* La Sombra del Leviatán: generación y dibujo del mapa de sector */
function generarSector(s){
 const nodos=[],enl=[],COLS=8;
 const add=(col,y,tipo)=>{const n={id:nodos.length,col,x:26+col*57+(col>0&&col<COLS-1?(Math.random()-.5)*12:0),y,tipo,hecho:0,visto:0};nodos.push(n);return n};
 const ini=add(0,190,'estacion');ini.hecho=1;
 const tienda=3+rnd(2);
 for(let c=1;c<COLS-1;c++){const n=c===1?2:2+rnd(2);const ys=[...Array(n)].map((_,k)=>70+(k+.5)*(250/n)+(Math.random()-.5)*26);
  const rep=P?P.rep:{piratas:0,armada:0};
  const pesos={mercante:3,pecio:2.3,planeta:2,evento:2.6,base:c>=3?1.3:0,tormenta:1,negro:c>=2?.6:0,astillero:c>=2?.5:0,refugio:c>=2?.4+(rep.piratas>=0?.4:0):0,patrulla:s>=2||rep.armada<-10?.9:0,arena:c>=2?.5:0,faro:.45,contrab:c>=2?.5:0,nebciega:.55};
  ys.forEach((y,k)=>{let t=pesoAl(pesos);if(['negro','astillero','refugio','arena','faro','contrab','nebciega'].includes(t)&&nodos.some(q=>q.tipo===t))t='mercante';if(c===tienda&&k===0)t='estacion';if(c===COLS-2&&k===n-1)t='estacion';add(c,y,t)})}
 /* un lugarteniente por sector, en mitad del mapa */
 const cand=nodos.filter(q=>(q.col===4||q.col===5)&&q.tipo!=='estacion');if(cand.length)pick(cand).tipo='elite';
 const jefe=add(COLS-1,190,'jefe');
 const col=c=>nodos.filter(n=>n.col===c).sort((a,b)=>a.y-b.y);
 for(let c=0;c<COLS-1;c++){const A=col(c),B=col(c+1);
  A.forEach((a,i)=>{const j=A.length===1?null:Math.round(i*(B.length-1)/(A.length-1));if(j===null){B.forEach(b=>enl.push([a.id,b.id]));return}
   enl.push([a.id,B[j].id]);const k=j+(Math.random()<.5?1:-1);if(B[k]&&Math.random()<.45)enl.push([a.id,B[k].id])});
  B.forEach(b=>{if(!enl.some(([x,y])=>y===b.id)){const a=A.reduce((m,q)=>Math.abs(q.y-b.y)<Math.abs(m.y-b.y)?q:m);enl.push([a.id,b.id])}})}
 dosRutas(nodos,enl,COLS-1);
 /* atajos: saltan una columna a cambio de más combustible y riesgo */
 for(let i=0;i<1+rnd(2);i++){const c=1+rnd(4),a=pick(col(c)),b=pick(col(c+2));if(a&&b&&!enl.some(([x,y])=>x===a.id&&y===b.id))enl.push([a.id,b.id,1])}
 nodos.forEach(n=>{if(n.tipo==='evento')n.ev=null});
 /* la corriente (ruta del Leviatán): un camino de rutas del inicio al jefe a favor de la migración; saltar por ellas no gasta combustible */
 /* destinos especiales del sector (templos, manada…) */
 if(P&&secDe(s)&&secDe(s).destinos)secDe(s).destinos(nodos);
 if(P&&secDe(s)&&secDe(s).corriente){let cur=ini;while(cur.col<COLS-1){const sal=enl.filter(l=>l[0]===cur.id&&!l[2]);if(!sal.length)break;const l=pick(sal);l[3]=1;cur=nodos[l[1]]}}
 const M={s,nodos,enl,inicio:ini.id,jefe:jefe.id,lejano:CARTA.lejanoNuevo(P&&P.mapa&&P.mapa.lejano,s)};colocarCaido(M,s);colocarLeviatan(M,s);
 /* la campaña puede tocar el mapa ya hecho (rutas ocultas, cerradas…) */
 if(P&&secDe(s)&&secDe(s).mapaListo)secDe(s).mapaListo(M);ponCondiciones(nodos,s);return M}

const vecinos=id=>P.mapa.enl.filter(l=>l[0]===id&&rutaOk(l)).map(([,b])=>b);
const esAtajo=(a,b)=>P.mapa.enl.some(([x,y,t])=>x===a&&y===b&&t);
const esCorriente=(a,b)=>P.mapa.enl.some(([x,y,,c])=>x===a&&y===b&&c);

/* iconos de nodo (se generan una vez por sector) */
let ICONOS_MAPA=null,FONDO_MAPA={};
/* iconos de destino de cada campaña y marcas que se dibujan encima de un destino (infestado, niebla…) */
const ICONOS_EXTRA=[],MARCAS_MAPA={};
/* destino oculto por la niebla: se ve que hay algo, no qué es */
const iconoOculto=()=>raster(22,22,[['e',11,11,9,9,'#2a3040'],['e',11,11,7,7,'#3a4258'],['r',9.6,5,2.8,8,'#8a96b0'],['r',9.6,14.6,2.8,2.6,'#8a96b0']]);
function iconosMapa(){const sec=secDe(P.sector),k=(P.campana||CAMPANA)+P.sector;if(ICONOS_MAPA&&ICONOS_MAPA.k===k)return ICONOS_MAPA;
 const merc=SC(RE(shipP({canon:1,torretas:0,blindaje:0,garfio:0},SHIPS[0],undefined,null),{'#74777f':'#8a7a5a','#7a6548':'#8a6a3a','#4e6163':'#6a5a40','#6c3b33':'#7a5a3a'}),.42/ESC_NAVE);
 const pec=[...SC(greyP(shipP({canon:1,torretas:0,blindaje:0,garfio:0},SHIPS[1],undefined,null)),.36/ESC_NAVE),['e',14,20,2,2,'#ff9a3c',{glow:1}]];
 const jefeP={ojo:()=>raster(34,40,T(SC(ENE_OJO(0),.44),.3,4.8)),reina:()=>raster(48,36,SC(T(REINA2(0),0,3),.58)),acorazado:()=>raster(64,42,SC(ACORAZADO(),.5))};
 ICONOS_MAPA={k,estacion:rICN(ICN.estacion),mercante:raster(28,44,merc),pecio:raster(28,40,pec),caido:raster(28,40,[...pec.slice(0,-1),['e',14,20,2.4,2.4,'#6cc8dc',{glow:1}]]),planeta:planet(13,sec.pc),base:rICN(ICN.base),evento:rICN(ICN.evento),jefe:(jefeP[sec.jefe]||JEFE_ICONO[sec.jefe]||(()=>big(spr[sec.jefe][0],48,40)))(),
  tormenta:rICN(ICN.tormenta),negro:rICN(ICN.negro),astillero:rICN(ICN.astillero),refugio:rICN(ICN.refugio),elite:rICN(ICN.elite),patrulla:raster(30,28,SC(CAZA_A(),.8))};
 for(const k of DESTINOS_NUEVOS)ICONOS_MAPA[k]=rICN(ICN[k]);
 Object.assign(ICONOS_MAPA,ICONOS_LEV());for(const f of ICONOS_EXTRA)Object.assign(ICONOS_MAPA,f());
 /* el Cinturón de Kessa ya tiene sus destinos redibujados (carta.js); el jefe y el lugarteniente se ven como su lugar, no como su figura */
 if(sec.n==='Cinturón de Kessa')Object.assign(ICONOS_MAPA,CARTA.iconosKessa());
 /* las campañas Leviatán, Enjambre, Velo y Arca, igual: destinos redibujados y lugares del jefe y del lugarteniente */
 const camp=CARTA.iconosCampana(P.campana||CAMPANA,P.sector);if(camp)Object.assign(ICONOS_MAPA,camp);
 return ICONOS_MAPA}
/* el fondo del mapa usa el mismo espacio sobrio que los combates de su sector */
function fondoMapa(){const s=P.sector,lj=P.mapa.lejano||'',k=estiloSector(s)+'|'+s+'|'+lj;
 if(!FONDO_MAPA[k]){const base=escenaEspacio(estiloSector(s),'mapa',s);if(!lj)FONDO_MAPA[k]=base;else{const[c,x]=cv2(W,H);x.drawImage(base,0,0);CARTA.pintaLejano(x,lj);FONDO_MAPA[k]=c}}return FONDO_MAPA[k]}

let mapaSel=null,mapaHover=null;
/* posición en pantalla de un destino: la carta se encoge un poco para caber dentro del monitor de la consola */
const mapaPos=n=>[32+n.x*.86,27+n.y*.86];
/* lo que ves desde donde estás: los destinos a tantos saltos como el nivel del motor (1 a 3) */
const saltosVista=()=>Math.max(1,Math.min(3,P.nave.up.motor||1));
function enVista(){const v=new Set([P.nodo]);let fr=[P.nodo];for(let i=0;i<saltosVista();i++){fr=fr.flatMap(vecinos);fr.forEach(x=>v.add(x))}return v}
/* lo que conoces: lo que ves ahora, lo que viste antes y lo visitado. Del jefe, hasta tenerlo a la vista, solo se ve su resplandor */
const conocido=n=>n.conocido||n.visto||n.hecho;
let CAPA_DESC={M:null,k:'',c:null};
function capaDesconocido(M,I){const ns=M.nodos.filter(n=>!conocido(n)&&n.tipo!=='jefe'),k=I.k+'|'+ns.map(n=>M.nodos.indexOf(n)+n.tipo).join(',');
 if(CAPA_DESC.M===M&&CAPA_DESC.k===k)return CAPA_DESC.c;
 const[c,x]=cv2(W,H);x.filter='blur(5px) grayscale(1) brightness(.75)';x.globalAlpha=.5;
 for(const n of ns){const s=I[n.tipo]||I.evento,[px,py]=mapaPos(n);x.drawImage(s,px-s.width/2|0,py-s.height/2|0)}
 CAPA_DESC={M,k,c};return c}
function dibujaMapa(g,t){const M=P.mapa,I=iconosMapa(),cur=M.nodos[P.nodo],vec=vecinos(P.nodo),[cx,cy]=mapaPos(cur),vista=enVista();
 for(const id of vista)M.nodos[id].conocido=1;
 g.drawImage(fondoMapa(),0,0);
 /* lo desconocido: borroso y sin color, debajo de la nebulosa. El desenfoque es caro sin tarjeta gráfica (unos 300 ms por
    fotograma en un navegador sin aceleración), así que la capa se pinta una vez y solo se rehace cuando cambia lo desconocido */
 g.drawImage(capaDesconocido(M,I),0,0);
 /* rutas: solo las que salen de donde estás y las que ya has recorrido */
 for(const l of M.enl){const[a,b,at,co]=l;const A=M.nodos[a],B=M.nodos[b],on=a===P.nodo,hecho=A.hecho&&B.visto;if(!on&&!hecho&&!(co&&conocido(A)&&conocido(B)))continue;
  if(!rutaOk(l)){ganchoSec('dibujaRuta',g,l,t);continue}const[ax,ay]=mapaPos(A),[bx,by]=mapaPos(B),n=Math.hypot(bx-ax,by-ay)/4|0,sel=on&&b===mapaSel;
  const col=sel?'#ffe0a0':co?(on?'#9ff0ff':'#3a9ab8'):on?(at?'#c08aff':'#ffb547'):at?'#4a3a6a':'#6a7380',w=on||co?1.6:1.2;
  /* la corriente brilla en azul (y las rutas de cristal del Velo, en violeta) */
  const cri=l[4]&&l[4].cristal;if(co||cri){g.save();g.globalAlpha=.18+.08*Math.sin(t*2+a);g.strokeStyle=cri?'#c79bff':'#7fe3ff';g.lineWidth=4;g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.stroke();g.restore()}
  for(let i=1;i<n;i++){if(on?((i+(t*6|0))%3===0):i%2)continue;g.fillStyle=col;g.fillRect(ax+(bx-ax)*i/n-w/2,ay+(by-ay)*i/n-w/2+(at?Math.sin(i*.9)*1.5:0),w,w)}}
 /* lo que se intuye: las rutas de la columna siguiente y si más allá hay combate, tienda o suceso (js/condiciones.js) */
 dibujaRutasPista(g);dibujaPistas(g,t);
 /* destinos conocidos */
 g.save();g.textAlign='center';g.font='5px Silkscreen';
 for(const n of M.nodos){if(!conocido(n))continue;const mk=n.id===P.nodo?null:ganchoSec('marcaNodo',n),s=mk&&mk.oculto?(I.oculto||(I.oculto=iconoOculto())):I[n.tipo],alc=vec.includes(n.id),[x,y]=mapaPos(n),r=Math.max(s.width,s.height)/2+5,lejos=!vista.has(n.id);
  g.globalAlpha=n.hecho&&n.id!==P.nodo||mk&&mk.gris?.4:lejos?.6:1;
  g.drawImage(s,x-s.width/2|0,y-s.height/2|0);g.globalAlpha=1;
  if(mk&&mk.icono&&MARCAS_MAPA[mk.icono])MARCAS_MAPA[mk.icono](g,x,y,r,t);
  if(!(mk&&mk.oculto))dibujaCond(g,n,x,y,r-4,t);
  if(n.hecho&&n.id!==P.nodo){g.fillStyle='#7ee0a0';g.fillRect(x+10,y+10,3,3)}
  if(n.objetivo&&!n.hecho){const fx=x+6,fy=y-s.height/2-10+Math.sin(t*3)*1.5;g.fillStyle=OUT;g.fillRect(fx-1,fy-1,3,14);g.fillRect(fx+1,fy-1,10,8);g.fillStyle='#c8a858';g.fillRect(fx,fy,1,12);g.fillStyle='#ffd34d';g.fillRect(fx+1,fy,9,6);g.fillStyle='#1a1020';g.fillRect(fx+4,fy+2,3,2)}
  const grande=n.tipo==='jefe'||n.tipo==='elite';
  if(grande){g.strokeStyle='rgba(255,100,100,.7)';g.shadowColor='#ff5050';g.shadowBlur=6+3*Math.sin(t*3);g.lineWidth=.8;g.beginPath();g.arc(x,y,r,0,6.283);g.stroke();g.shadowBlur=0}
  if(n.id===P.nodo){g.strokeStyle='#8a93a0';g.lineWidth=.6;g.beginPath();g.arc(x,y,r,0,6.283);g.stroke()}
  if(alc){const s2=n.id===mapaSel,h=n.id===mapaHover,pul=.75+Math.sin(t*4)*.25;g.strokeStyle=s2?'#ffe0a0':h?'#ffffff':'#ffb547';g.lineWidth=s2?1.4:.8;g.shadowColor='#ffb547';g.shadowBlur=s2?12:6*pul;g.globalAlpha=s2?1:.6+.4*pul;
   g.beginPath();g.arc(x,y,r+(s2?1:0),0,6.283);g.stroke();g.shadowBlur=0;g.globalAlpha=1}
  if(alc||grande){const nom=mk&&mk.oculto?'¿?':nombreDestino(n);g.fillStyle='#000a';g.fillText(nom,x+.5,y+r+7.5);g.fillStyle=alc?(n.id===mapaSel?'#ffe0a0':'#ffb547'):'#ff7a6a';g.fillText(nom,x,y+r+7)}}
 g.restore();
 /* la niebla por encima: deja ver alrededor de la nave, de lo que conoces y del camino recorrido */
 const rr=vec.reduce((m,i)=>{const[x,y]=mapaPos(M.nodos[i]);return Math.max(m,Math.hypot(x-cx,y-cy))},40)+18,hue=[[cx,cy,rr+16,1]],cl=[P.nodo];
 for(const n of M.nodos)if(conocido(n)){const[x,y]=mapaPos(n);hue.push([x,y,n.tipo==='jefe'?50:34,vista.has(n.id)?1:.7]);cl.push(n.id)}
 for(const n of pistasMapa()){const[x,y]=mapaPos(n);hue.push([x,y,26,.8]);cl.push('p'+n.id)}
 for(const l of M.enl)if(vec.includes(l[0])&&rutaOk(l)){const[ax,ay]=mapaPos(M.nodos[l[0]]),[bx,by]=mapaPos(M.nodos[l[1]]);for(let k=1;k<6;k++)hue.push([ax+(bx-ax)*k/6,ay+(by-ay)*k/6,13,.6])}
 for(const[a,b]of M.enl){const A=M.nodos[a],B=M.nodos[b];if(!(A.hecho&&B.visto))continue;const[ax,ay]=mapaPos(A),[bx,by]=mapaPos(B);for(let k=0;k<=4;k++)hue.push([ax+(bx-ax)*k/4,ay+(by-ay)*k/4,20,.6])}
 g.save();g.imageSmoothingEnabled=true;g.drawImage(CARTA.niebla(hue,cl.join(',')+'|'+rr),0,0);g.restore();
 /* el jefe sin descubrir: un resplandor rojo al fondo, sin icono ni camino */
 const J=M.nodos[M.jefe];if(J&&!conocido(J)){const[jx,jy]=mapaPos(J),pul=.6+.25*Math.sin(t*1.6),gr=g.createRadialGradient(jx,jy,2,jx,jy,56);gr.addColorStop(0,`rgba(255,60,50,${.55*pul})`);gr.addColorStop(1,'rgba(255,40,40,0)');
  g.save();g.fillStyle=gr;g.fillRect(jx-58,jy-58,116,116);g.font='5px Silkscreen';g.textAlign='center';g.fillStyle='rgba(255,120,110,.85)';g.fillText(secDe(P.sector).n==='Cinturón de Kessa'?'¿OJO ROJO?':'¿JEFE DEL SECTOR?',jx,jy+34);g.restore()}
 /* alcance del motor */
 if(vec.length){g.save();g.strokeStyle='rgba(255,181,71,.35)';g.lineWidth=.6;g.setLineDash([3,3]);g.beginPath();g.arc(cx,cy,rr,0,6.283);g.stroke();g.setLineDash([]);
  const sv=saltosVista();g.font='5px Silkscreen';g.textAlign='center';g.fillStyle='rgba(255,181,71,.8)';g.fillText(`VISTA DEL MOTOR · ${sv} ${sv===1?'SALTO':'SALTOS'}`,Math.max(cx,70),Math.min(cy+rr+7,300));g.restore()}
 /* nuestra nave, de lado: mirando a la derecha */
 const me=spr.ship[0],q=.5/ESC_NAVE,mw=me.width*q,mh=me.height*q,my=cy-mw/2-(cur.tipo==='jefe'||cur.tipo==='elite'?26:20)|0;g.save();g.translate(cx|0,my);g.rotate(Math.PI/2);g.drawImage(me,-mw/2,-mh/2,mw,mh);g.restore();
 /* lo que cada campaña quiera añadir a la carta (la resonancia del Velo…) */
 ganchoSec('dibujaMapaExtra',g,t)}
/* nombre de un destino en la carta: en Kessa, el jefe y el lugarteniente se nombran por su lugar */
function nombreDestino(n){const sec=secDe(P.sector);if(sec.n==='Cinturón de Kessa'){if(n.tipo==='jefe')return'EL OJO ROJO';if(n.tipo==='elite')return'LA FORJA'}return n.tipo==='planeta'?'PLANETA':TIPOS[n.tipo].n.toUpperCase()}
function nodoEn(x,y){const M=P.mapa;let b=null,bd=24;for(const n of M.nodos){if(!conocido(n))continue;const[nx,ny]=mapaPos(n),d=Math.hypot(nx-x,ny-y);if(d<bd){bd=d;b=n}}return b}

/* coste y efectos de un salto */
/* rasgos de nave: el Almirante gasta el doble; la Golondrina cruza las tormentas sin gastar de más; Bandera Negra paga más sueldos y la Peregrina la mitad */
function costeSalto(dest){const n=P.trip.length+1,atajo=dest!=null&&esAtajo(P.nodo,dest),id=P.nave.id,ks=id==='bandera'?1.25:id==='peregrina'?.5:1;
 const corriente=dest!=null&&esCorriente(P.nodo,dest);
 return{combustible:corriente||naveEs('ballenavacio')?0:(id==='almirante'?2:1)+(atajo&&id!=='golondrina'?1:0),atajo,corriente,raciones:Math.ceil(n/2),sueldos:CAPITANES[P.cap.id].bonus.mecenas?0:Math.round(P.trip.reduce((a,c)=>a+c.sueldo,0)*ks)}}
/* daño de las tormentas: la Golondrina, tan ligera, recibe el doble */
const danoTormenta=()=>naveEs('golondrina')?2:1;
function avancePersecucion(){let v=16-stNave(P).Velocidad*1.6-P.nave.up.motor*1.2;v*=[1,1,.75,.5][P.nave.salas.puente];if(P.nave.up.garfio)v*=.85;if(P.trip.some(c=>c.rama==='navegante'))v*=.75;if(P.rep.piratas>30)v*=.6;if(ventaja('fama'))v*=.85;v*=marcaPersecucion();if(naveEs('morsa'))v*=1.15;if(naveEs('sombra'))v*=.5;return Math.max(3,Math.round(v))}
function saltar(id){const c=costeSalto(id),msgs=[];
 if(c.atajo&&Math.random()<.3){const d=Math.round(cascoMax(P)*.08*danoTormenta());P.nave.casco=Math.max(1,P.nave.casco-d);msgs.push('La ruta por la tormenta castiga el casco: −'+d+'.')}
 for(let i=1;i<c.combustible;i++)if(P.rec.combustible>=1)P.rec.combustible--;
 if(c.corriente||!c.combustible){}else if(P.rec.combustible>=1)P.rec.combustible--;else{const d=Math.round(cascoMax(P)*.15);P.nave.casco=Math.max(1,P.nave.casco-d);moral(P,-10);msgs.push('Sin combustible: avanzas a la deriva. −'+d+' casco y −moral.')}
 if(P.rec.raciones>=c.raciones)P.rec.raciones-=c.raciones;else{P.rec.raciones=0;moral(P,-15);P.cap.vida=Math.max(1,P.cap.vida-4);msgs.push('No hay raciones para todos: −moral y −4 vida.')}
 if(c.sueldos){if(P.rec.cr>=c.sueldos)P.rec.cr-=c.sueldos;else{P.rec.cr=0;moral(P,-10);msgs.push('No puedes pagar los sueldos: −moral.')}}
 if(CAPITANES[P.cap.id].bonus.curaSalto)P.trip.forEach(x=>{if(x.herida&&Math.random()<.3){x.herida=0;msgs.push('Doc Marrow cura la herida de '+x.n+'.')}});
 if(naveEs('samaritana'))P.trip.forEach(x=>{if(x.herida){x.herida=0;msgs.push('El quirófano de la Samaritana cura a '+x.n+'.')}});
 if(P.trip.some(x=>x.rol==='mecanico'&&!x.herida))P.nave.casco=Math.min(cascoMax(P),P.nave.casco+3);
 /* la Semilla del Enjambre: casco vivo que se cura al saltar */
 if(naveEs('semilla'))P.nave.casco=Math.min(cascoMax(P),P.nave.casco+2);
 if(!naveEs('peregrina'))for(const x of[...P.trip])if(x.moral<20&&Math.random()<.35){P.trip=P.trip.filter(y=>y!==x);msgs.push(x.n+' deserta en una cápsula de escape.')}
 P.amenaza+=avancePersecucion();P.stats.saltos++;
 P.nodo=id;const n=P.mapa.nodos[id];n.visto=1;moverManada();ganchoSec('trasSalto',msgs,n);
 let emb=false;if(P.amenaza>=100){P.amenaza=35;emb=true;msgs.push(pers().alcanza)}
 if((P.contratos||[]).some(k=>k.tipo==='escolta')&&Math.random()<.18&&!emb){emb=true;msgs.push('Piratas atraídos por el carguero que escoltas.')}
 if(P.rep.armada<-40&&Math.random()<.2&&!emb){emb=true;msgs.push('Una patrulla de la Armada te intercepta.')}
 P.pendiente={nodo:id,emboscada:emb};guardar();return msgs}
