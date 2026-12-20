/* La Sombra del Leviatán: cofre de botín al terminar la partida (elige 1 de 3 premios; 4 desde el rango Corsario) */
const COFRES=[
 {n:'Cofre de madera',col:'#c8884a',cuerpo:['#8a5a30','#6a4020','#4a2a14'],banda:['#6a7280','#4a505c'],brillo:'#ffd9a0'},
 {n:'Cofre de hierro',col:'#9ab8d8',cuerpo:['#5f6c7c','#424d5c','#2e3642'],banda:['#8a97a6','#5a6472'],brillo:'#cfe8ff'},
 {n:'Cofre de oro',col:'#ffd34d',cuerpo:['#7a2a1e','#5a1a12','#3a0e0a'],banda:['#f0c040','#a8781e'],brillo:'#fff0b0'}];
/* sellos: ventajas que se gastan en la próxima partida y se acumulan */
const SELLOS={
 cr:{n:'Sello del tesorero',d:v=>`Empiezas la próxima partida con ${v} créditos más.`,v:[80,140,220]},
 piezas:{n:'Sello del chatarrero',d:v=>`Empiezas la próxima partida con ${v} piezas más.`,v:[12,20,32]},
 vida:{n:'Sello del cirujano',d:v=>`Tu capitán empieza la próxima partida con ${v} de vida máxima más.`,v:[4,6,10]},
 recluta:{n:'Sello del reclutador',d:v=>`La próxima partida se te une un tripulante de nivel ${v}.`,v:[2,3,4],min:1}};
const nivelCofre=(victoria,P)=>{let t=victoria?2:P.sector>=2?1:0;if(rangoAct()>=6||ventaja('botin'))t=Math.max(1,t);return t};
const hayCofre=(victoria,P)=>victoria||P.sector>=2||P.stats.combates>=3;

function premiosCofre(t){const op=[],baraja=a=>a.sort(()=>Math.random()-.5);
 /* hueco raro: algo de la taquilla que no tengas o el plano de un arma de la reserva */
 const raros=[];
 if(t>=1&&!cosmTiene('p:vacio'))raros.push({k:'cosm',id:'p:vacio'},{k:'cosm',id:'p:vacio'});
 if(t>=2&&!cosmTiene('u:vacio'))raros.push({k:'cosm',id:'u:vacio'},{k:'cosm',id:'u:vacio'});
 if(t>=1)for(const[id,o]of[...Object.entries(UNIFORMES).map(([i,o])=>['u:'+i,o]),...Object.entries(PINTURAS).map(([i,o])=>['p:'+i,o])])if(o.coste&&!cosmTiene(id))raros.push({k:'cosm',id});
 if(t>=1)for(const k of Object.keys(ARMAS))if(ARMAS[k].res&&LEG.total<ARMAS[k].res&&!(LEG.planos||[]).includes(k))raros.push({k:'plano',id:k},{k:'plano',id:k});
 /* legendarios: alguno en los de hierro, bastante más a menudo en los de oro */
 for(const id of LEGENDARIOS)if(!legTiene(id)){if(t===1&&Math.random()<.35)raros.push({k:'leg',id});if(t===2)raros.push({k:'leg',id},{k:'leg',id},{k:'leg',id})}
 const r=baraja(raros)[0];if(r)op.push(r);
 const comunes=baraja([{k:'ren',v:[30,60,110][t]},...Object.keys(SELLOS).filter(s=>t>=(SELLOS[s].min||0)).map(s=>({k:'sello',id:s,v:SELLOS[s].v[t]}))]);
 const n=rangoAct()>=3?4:3;for(const c of comunes){if(op.length>=n)break;if(!op.some(o=>o.k===c.k&&o.id===c.id))op.push(c)}
 return baraja(op)}
function textoPremio(o){
 if(o.k==='ren')return[`${o.v} de renombre`,'Para gastar en el legado.'];
 if(o.k==='sello')return[SELLOS[o.id].n,SELLOS[o.id].d(o.v)];
 if(o.k==='leg'){const T2=TRIPS[o.id];return['Legendario: '+T2.n,ROLES[T2.rol].n+'. '+T2.d+' Se queda en tu legado: embárcalo en los preparativos.']}
 if(o.k==='plano')return['Planos: '+ARMAS[o.id].n,'El arma aparece en las tiendas desde ya, sin esperar al renombre.'];
 const[t,id]=o.id.split(':'),c=(t==='u'?UNIFORMES:PINTURAS)[id];return[c.n,(t==='u'?'Uniforme. ':'Pintura de nave. ')+c.d]}
function imgPremio(o){
 if(o.k==='leg')return big(raster(31,35,artTrip(o.id,0)),76);
 if(o.k==='plano')return big(icono(ARMAS[o.id].icono),48);
 if(o.k==='cosm'){const[t,id]=o.id.split(':');if(t==='u')return retratoCap(P&&P.cap?P.cap.id:'varo',72,id);
  const d=SHIPS.find(s=>s.id===(P&&P.nave?P.nave.id:'ballena'))||SHIPS[0],c=raster(...tamNave(d),shipP({canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},d,undefined,id)),k=Math.max(c.width,c.height);return big(c,k,k)}
 const[c,x]=cv2(24,24),col=o.k==='ren'?['#ffd34d','#a8781e','#fff0b0']:o.id==='piezas'?['#9aa8b8','#3a4452','#e8f0f8']:o.id==='vida'?['#ff6d7a','#8a1a2a','#ffd0d4']:o.id==='recluta'?['#6cc8dc','#1f5a6a','#d8f4ff']:['#e0a040','#7a4a18','#ffe9a8'];
 x.fillStyle=col[1];x.beginPath();x.arc(12,12,10,0,7);x.fill();x.fillStyle=col[0];x.beginPath();x.arc(12,12,8,0,7);x.fill();x.fillStyle=col[1];x.beginPath();x.arc(12,12,5.5,0,7);x.fill();
 x.fillStyle=col[2];if(o.id==='cr'){x.fillRect(9,7,6,2);x.fillRect(8,9,2,2);x.fillRect(9,11,6,2);x.fillRect(14,13,2,2);x.fillRect(9,15,6,2);x.fillRect(11,5,2,14)}
 else if(o.id==='piezas'){for(let i=0;i<8;i++){const a=i*Math.PI/4;x.fillRect(12+Math.cos(a)*5-1.2,12+Math.sin(a)*5-1.2,2.4,2.4)}x.beginPath();x.arc(12,12,4,0,7);x.fill();x.fillStyle=col[1];x.beginPath();x.arc(12,12,1.6,0,7);x.fill()}
 else if(o.k==='ren'){x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?2.2:5;x.lineTo(12+Math.cos(a)*r,12+Math.sin(a)*r)}x.fill()}
 else if(o.id==='vida'){x.fillRect(11,8,2,8);x.fillRect(8,11,8,2)}else if(o.id==='recluta'){x.beginPath();x.arc(12,10,2.2,0,7);x.fill();x.fillRect(9,13,6,3)}else{x.fillRect(10,8,4,8);x.fillRect(8,10,8,4)}
 x.fillStyle='#fff8';x.fillRect(7,6,3,1.4);return big(c,48)}
function darPremioCofre(o){
 if(o.k==='ren'){LEG.renombre+=o.v;LEG.total+=o.v}
 else if(o.k==='sello'){LEG.sellos=LEG.sellos||{};LEG.sellos[o.id]=o.id==='recluta'?Math.max(LEG.sellos[o.id]||0,o.v):(LEG.sellos[o.id]||0)+o.v}
 else if(o.k==='leg'){LEG.legend=LEG.legend||[];if(!LEG.legend.includes(o.id))LEG.legend.push(o.id)}
 else if(o.k==='plano'){LEG.planos=LEG.planos||[];if(!LEG.planos.includes(o.id))LEG.planos.push(o.id)}
 else if(o.k==='cosm'){desbloquearCosm(o.id);const[t,id]=o.id.split(':');if(t==='u')LEG.uniforme=id;else LEG.pintura=id}
 comprobarRango();guardarLegado()}
/* los sellos se gastan al zarpar (lo llama aplicarLegado) */
function aplicarSellos(P){const S=LEG.sellos;if(!S)return;
 if(S.cr)P.rec.cr+=S.cr;if(S.piezas)P.rec.piezas+=S.piezas;if(S.vida){P.cap.vidaMax+=S.vida;P.cap.vida=P.cap.vidaMax}
 if(S.recluta&&P.reto!=='solitario'){const c=nuevoTrip(P);c.nv=S.recluta;c.moral=90}
 LEG.sellos={};guardarLegado()}
const textoSellos=()=>{const S=LEG.sellos||{};return Object.keys(S).filter(k=>S[k]&&SELLOS[k]).map(k=>SELLOS[k].d(S[k])).join(' ')};

/* ---------- la animación ---------- */
function abrirCofre(t,cb){const K=COFRES[t],op=premiosCofre(t);if(!op.length){cb();return}
 UI.innerHTML='';const cap=document.createElement('div');cap.className='capa cofre-capa';
 cap.innerHTML=`<div class="cofre-escena"><span class="tag cofre-titulo" style="color:${K.col}">${K.n.toUpperCase()}</span><div class="cofre-lienzo"></div><div class="cofre-premios"></div><span class="nota cofre-pista">Toca para abrirlo</span></div>`;UI.appendChild(cap);
 const VW=170,VH=92,[cv,g]=cv2(VW,VH);cap.querySelector('.cofre-lienzo').appendChild(cv);
 const ini=performance.now(),parts=[];let t0=ini,fase=0,abierto=0,vivo=1,golpeado=0;
 const A=2.1;/* segundo en que se abre la tapa */
 const saltar=()=>{if(abierto)return;t0=performance.now()-A*1000};cap.addEventListener('pointerdown',saltar);
 const px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 function cofre(cx,by,tapa,brillo){const[c1,c2,c3]=K.cuerpo,[b1,b2]=K.banda,w=56,h=30,x=cx-w/2,y=by-h;
  /* sombra y cuerpo */
  g.fillStyle='#0008';g.beginPath();g.ellipse(cx,by+2,w*.6,4,0,0,7);g.fill();
  px(x,y,w,h,c2);for(let i=0;i<4;i++)px(x,y+i*7.5,w,1,c3);px(x,y,w,2,c1);px(x,y+h-3,w,3,c3);
  for(const bx of[x+6,x+w-12])px(bx,y,6,h,b2),px(bx,y,2,h,b1);px(x,y,2,h,c3);px(x+w-2,y,2,h,c3);
  /* tapa en tres fotogramas: cerrada, entreabierta y abierta hacia atrás */
  const fr=tapa<=0?0:tapa<.5?1:2,lh=13;
  if(fr>0){const gr=g.createLinearGradient(0,y-5,0,y+3);gr.addColorStop(0,K.brillo);gr.addColorStop(1,c3);g.fillStyle=gr;g.fillRect(x+2,y-4,w-4,7)}
  if(fr===0){px(x-1,y-lh,w+2,lh,c1);px(x-1,y-lh,w+2,2,'#ffffff22');px(x-1,y-lh+4,w+2,1,c2);px(x-1,y-2,w+2,2,c3);
   for(const bx of[x+6,x+w-12])px(bx,y-lh,6,lh,b1),px(bx+4,y-lh,2,lh,b2);px(cx-4,y-5,8,8,b1);px(cx-2,y-3,4,4,c3);px(cx-1,y-2,2,3,'#000')}
  else if(fr===1){const ly=y-7;px(x-1,ly-6,w+2,6,c1);px(x-1,ly-6,w+2,1,'#ffffff22');px(x-1,ly-1,w+2,1,c3);for(const bx of[x+6,x+w-12])px(bx,ly-6,6,6,b1);px(cx-4,ly-3,8,5,b1)}
  else{/* abierta: se ve la cara de dentro de la tapa, inclinada hacia atrás (trapecio) */const ly=y-4,top=ly-lh-3,tr=(a,b2_,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(a[2],a[3]);g.lineTo(a[4],a[5]);g.lineTo(a[6],a[7]);g.fill()};
   tr([x+5,top,x+w-5,top,x+w+1,ly,x-1,ly],0,c3);tr([x+8,top+2,x+w-8,top+2,x+w-3,ly-2,x+3,ly-2],0,c2);
   for(const f of[.2,.8]){const bx=x+w*f;tr([bx-2+(f<.5?2:-2),top,bx+2+(f<.5?2:-2),top,bx+3,ly,bx-3,ly],0,b2)}
   px(x-1,ly-1,w+2,2,c1);px(x+5,top,w-10,1,b2)}
  if(t===2&&!tapa){g.fillStyle='#5cff9a';g.fillRect(cx-1,y-11,2,2)}
  if(brillo>0){g.globalAlpha=brillo;px(x+4+((performance.now()/9)%w),y+2,2,h-4,'#fff');g.globalAlpha=1}}
 function rayos(cx,cy,k){g.save();g.translate(cx,cy);g.rotate(performance.now()/2600);g.globalCompositeOperation='lighter';
  for(let i=0;i<14;i++){g.rotate(Math.PI*2/14);g.fillStyle=K.brillo;g.globalAlpha=.08*k*(i%2?1:.6);g.beginPath();g.moveTo(0,0);g.lineTo(-7,-150);g.lineTo(7,-150);g.fill()}
  const rg=g.createRadialGradient(0,0,0,0,0,46);rg.addColorStop(0,K.brillo);rg.addColorStop(1,'transparent');g.globalAlpha=.55*k;g.fillStyle=rg;g.fillRect(-46,-46,92,92);g.restore()}
 function mostrarPremios(){const caja=cap.querySelector('.cofre-premios');cap.querySelector('.cofre-pista').textContent='Elige un premio';IMGS=[];
  caja.innerHTML=op.map((o,i)=>{const[n,d]=textoPremio(o);return`<button class="cofre-premio${o.k==='cosm'||o.k==='plano'?' raro':''}${o.k==='leg'?' raro leg':''}" data-i="${i}" style="animation-delay:${i*.18}s">${im(imgPremio(o),4.8)}<b>${n}</b><span class="nota">${d}</span></button>`}).join('');ponerImgs(caja);
  caja.querySelectorAll('.cofre-premio').forEach(b=>b.addEventListener('click',()=>{if(!vivo)return;vivo=0;const o=op[+b.dataset.i];darPremioCofre(o);sfx('compra');
   b.classList.add('elegido');caja.querySelectorAll('.cofre-premio').forEach(x=>{if(x!==b)x.classList.add('fuera')});setTimeout(()=>{cap.remove();cb(o)},900)}))}
 function cuadro(){if(!cap.isConnected)return;const s=(performance.now()-t0)/1000;g.clearRect(0,0,VW,VH);
  const cx=VW/2,suelo=VH-22;
  /* caída con rebote */
  let by=suelo;if(s<.55){const k=s/.55;by=-20+(suelo+20)*k*k}else if(s<.85){const k=(s-.55)/.3;by=suelo-Math.sin(k*Math.PI)*8}
  if(s>=.55&&!golpeado){golpeado=1;sfx('golpeMetal');for(let i=0;i<10;i++)parts.push({x:cx+(Math.random()-.5)*60,y:suelo,vx:(Math.random()-.5)*40,vy:-Math.random()*30,v:.6,c:'#8a8070',s:1.5})}
  /* sacudidas antes de abrirse */
  let dx=0;if(s>1&&s<A){const k=(s-1)/(A-1);dx=Math.sin(s*60)*k*2.2;if(Math.random()<.06*k)sfx('tic')}
  const tapa=s<A?0:Math.min(1,(s-A)/.35);
  if(tapa>0&&fase<1){fase=1;sfx('artefacto');for(let i=0;i<46;i++){const a=-Math.PI/2+(Math.random()-.5)*2.2,v=40+Math.random()*90;parts.push({x:cx,y:suelo-30,vx:Math.cos(a)*v,vy:Math.sin(a)*v,v:1.4+Math.random(),c:Math.random()<.6?K.col:K.brillo,s:Math.random()<.3?2.5:1.5,mon:Math.random()<.4})}}
  if(tapa>0)rayos(cx,suelo-32,Math.min(1,tapa*1.5));
  cofre(cx+dx,by,tapa,s>1&&s<A?(s-1)/(A-1)*.5:0);
  for(const p of parts){p.vy+=90/60;p.x+=p.vx/60;p.y+=p.vy/60;p.v-=1/60;if(p.y>suelo+2){p.y=suelo+2;p.vy*=-.35;p.vx*=.7}
   if(p.v>0){g.globalAlpha=Math.min(1,p.v);if(p.mon){px(p.x-1.5,p.y-1.5,3,3,'#a8781e');px(p.x-1,p.y-1.5,2,2,'#ffd34d')}else px(p.x,p.y,p.s,p.s,p.c);g.globalAlpha=1}}
  if(tapa>=1&&!abierto){abierto=1;mostrarPremios()}
  requestAnimationFrame(cuadro)}
 requestAnimationFrame(cuadro)}
