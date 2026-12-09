/* Capitán del vacío: generación y dibujo del mapa de sector */
function generarSector(s){
 const nodos=[],enl=[],COLS=8;
 const add=(col,y,tipo)=>{const n={id:nodos.length,col,x:28+col*60+(col>0&&col<COLS-1?(Math.random()-.5)*12:0),y,tipo,hecho:0,visto:0};nodos.push(n);return n};
 const ini=add(0,190,'estacion');ini.hecho=1;
 const tienda=3+rnd(2);
 for(let c=1;c<COLS-1;c++){const n=c===1?2:2+rnd(2);const ys=[...Array(n)].map((_,k)=>70+(k+.5)*(250/n)+(Math.random()-.5)*26);
  const pesos={mercante:3,pecio:2.5,planeta:2,evento:2.6,base:c>=3?1.3:0};
  ys.forEach((y,k)=>{let t=pesoAl(pesos);if(c===tienda&&k===0)t='estacion';if(c===COLS-2&&k===n-1)t='estacion';add(c,y,t)})}
 const jefe=add(COLS-1,190,'jefe');
 const col=c=>nodos.filter(n=>n.col===c).sort((a,b)=>a.y-b.y);
 for(let c=0;c<COLS-1;c++){const A=col(c),B=col(c+1);
  A.forEach((a,i)=>{const j=A.length===1?null:Math.round(i*(B.length-1)/(A.length-1));if(j===null){B.forEach(b=>enl.push([a.id,b.id]));return}
   enl.push([a.id,B[j].id]);const k=j+(Math.random()<.5?1:-1);if(B[k]&&Math.random()<.45)enl.push([a.id,B[k].id])});
  B.forEach(b=>{if(!enl.some(([x,y])=>y===b.id)){const a=A.reduce((m,q)=>Math.abs(q.y-b.y)<Math.abs(m.y-b.y)?q:m);enl.push([a.id,b.id])}})}
 nodos.forEach(n=>{if(n.tipo==='evento')n.ev=null});
 return{s,nodos,enl,inicio:ini.id,jefe:jefe.id}}

const vecinos=id=>P.mapa.enl.filter(([a])=>a===id).map(([,b])=>b);

/* iconos de nodo (se generan una vez por sector) */
let ICONOS_MAPA=null,FONDO_MAPA={};
function iconosMapa(){const sec=SECTORES[P.sector-1],k=P.sector;if(ICONOS_MAPA&&ICONOS_MAPA.k===k)return ICONOS_MAPA;
 const merc=SC(RE(shipP({canon:1,torretas:0,blindaje:0,garfio:0},SHIPS[0]),{'#c8cfe6':'#e8c070','#6a7aa8':'#8a6a3a','#d8783a':'#a87a48','#2a9a8a':'#7a6a4a','#c8324e':'#8a5a3a'}),.42);
 const pec=[...SC(greyP(shipP({canon:1,torretas:0,blindaje:0,garfio:0},SHIPS[1])),.36),['e',14,20,2,2,'#ff9a3c',{glow:1}]];
 const jefeP={ojo:()=>raster(34,40,SC(OJO(0),.55)),reina:()=>raster(48,36,SC(T(REINA(0),0,3),.58)),acorazado:()=>raster(64,42,SC(ACORAZADO(),.5))};
 ICONOS_MAPA={k,estacion:raster(...ICN.estacion),mercante:raster(28,44,merc),pecio:raster(28,40,pec),planeta:planet(13,sec.pc),base:raster(...ICN.base),evento:raster(...ICN.evento),jefe:jefeP[sec.jefe]()};
 return ICONOS_MAPA}
function fondoMapa(){const k=P.sector;if(!FONDO_MAPA[k])FONDO_MAPA[k]=hueRot(bgB(W,H,false),[0,0,70,-60][k]);return FONDO_MAPA[k]}

let mapaSel=null,mapaHover=null;
function dibujaMapa(g,t){const M=P.mapa,I=iconosMapa(),cur=M.nodos[P.nodo],vec=vecinos(P.nodo);
 g.drawImage(fondoMapa(),0,0);
 for(const[a,b]of M.enl){const A=M.nodos[a],B=M.nodos[b],n=Math.hypot(B.x-A.x,B.y-A.y)/5|0,on=a===P.nodo,sel=on&&b===mapaSel,hecho=A.hecho&&B.visto;
  for(let i=1;i<n;i+=2){g.fillStyle=sel?((i+(t*8|0))%4<2?'#ffd34d':'#7a5a20'):on?'#6a7ab8':hecho?'#5a6488':'#2a3260';g.fillRect(A.x+(B.x-A.x)*i/n-1,A.y+(B.y-A.y)*i/n-1,2,2)}}
 for(const n of M.nodos){const s=I[n.tipo],alc=vec.includes(n.id);
  if(n.hecho&&n.id!==P.nodo){g.globalAlpha=.45}
  g.drawImage(s,n.x-s.width/2|0,n.y-s.height/2|0);g.globalAlpha=1;
  if(n.hecho&&n.id!==P.nodo){g.fillStyle='#5cff9a';g.fillRect(n.x+8,n.y+8,4,4);g.fillStyle=OUT;g.fillRect(n.x+9,n.y+9,2,2)}
  if(alc){const r=Math.max(s.width,s.height)/2+6+Math.sin(t*4)*1.5,col=n.id===mapaSel?'#ffd34d':n.id===mapaHover?'#ffffff':'#5ce1ff';g.fillStyle=col;for(let a=0;a<40;a+=2){const an=a/40*6.28+t*.8;g.fillRect(n.x+Math.cos(an)*r-1,n.y+Math.sin(an)*r-1,2,2)}}}
 const me=spr.ship[0],q=.5;g.drawImage(me,cur.x-me.width*q/2|0,cur.y-me.height*q-12|0,me.width*q,me.height*q);
 g.fillStyle='#0000000e';if(OPC.escaneo)for(let j=0;j<H;j+=2)g.fillRect(0,j,W,1)}
function nodoEn(x,y){const M=P.mapa;let b=null,bd=24;for(const n of M.nodos){const d=Math.hypot(n.x-x,n.y-y);if(d<bd){bd=d;b=n}}return b}

/* coste y efectos de un salto */
function costeSalto(){const n=P.trip.length+1;return{combustible:1,raciones:Math.ceil(n/2),sueldos:P.trip.reduce((a,c)=>a+c.sueldo,0)}}
function avancePersecucion(){const d=SHIPS.find(s=>s.id===P.nave.id);let v=16-d.st.Velocidad*1.6-P.nave.up.motor*1.2;v*=[1,1,.75,.5][P.nave.salas.puente];if(P.nave.up.garfio)v*=.85;if(P.trip.some(c=>c.rama==='navegante'))v*=.75;if(P.rep.piratas>30)v*=.6;return Math.max(3,Math.round(v))}
function saltar(id){const c=costeSalto(),msgs=[];
 if(P.rec.combustible>=1)P.rec.combustible--;else{const d=Math.round(cascoMax(P)*.15);P.nave.casco=Math.max(1,P.nave.casco-d);moral(P,-10);msgs.push('Sin combustible: avanzas a la deriva. −'+d+' casco y −moral.')}
 if(P.rec.raciones>=c.raciones)P.rec.raciones-=c.raciones;else{P.rec.raciones=0;moral(P,-15);P.cap.vida=Math.max(1,P.cap.vida-4);msgs.push('No hay raciones para todos: −moral y −4 vida.')}
 if(c.sueldos){if(P.rec.cr>=c.sueldos)P.rec.cr-=c.sueldos;else{P.rec.cr=0;moral(P,-10);msgs.push('No puedes pagar los sueldos: −moral.')}}
 if(CAPITANES[P.cap.id].bonus.curaSalto)P.trip.forEach(x=>{if(x.herida&&Math.random()<.3){x.herida=0;msgs.push('Doc Marrow cura la herida de '+x.n+'.')}});
 if(P.trip.some(x=>x.rol==='mecanico'&&!x.herida))P.nave.casco=Math.min(cascoMax(P),P.nave.casco+3);
 for(const x of[...P.trip])if(x.moral<20&&Math.random()<.35){P.trip=P.trip.filter(y=>y!==x);msgs.push(x.n+' deserta en una cápsula de escape.')}
 P.amenaza+=avancePersecucion();P.stats.saltos++;
 P.nodo=id;const n=P.mapa.nodos[id];n.visto=1;
 let emb=false;if(P.amenaza>=100){P.amenaza=35;emb=true;msgs.push('¡La banda de Ojo Rojo te ha alcanzado!')}
 if(P.rep.armada<-40&&Math.random()<.2&&!emb){emb=true;msgs.push('Una patrulla de la Armada te intercepta.')}
 P.pendiente={nodo:id,emboscada:emb};guardar();return msgs}
