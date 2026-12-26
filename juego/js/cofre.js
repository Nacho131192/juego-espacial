/* La Sombra del Leviatán: cofre de botín al terminar la partida (elige 1 de 3 premios; 4 desde el rango Corsario) */
const COFRES=[
 {n:'Cofre de madera',col:'#c8884a',cuerpo:['#8a5a30','#6a4020','#4a2a14'],banda:['#6a7280','#4a505c'],brillo:'#ffd9a0'},
 {n:'Cofre de hierro',col:'#9ab8d8',cuerpo:['#5f6c7c','#424d5c','#2e3642'],banda:['#8a97a6','#5a6472'],brillo:'#cfe8ff'},
 {n:'Cofre de oro',col:'#ffd34d',cuerpo:['#7a2a1e','#5a1a12','#3a0e0a'],banda:['#f0c040','#a8781e'],brillo:'#fff0b0'}];
/* sellos: ventajas que se gastan en la próxima partida y se acumulan */
const SELLOS={
 cr:{n:'Sello del tesorero',d:v=>`Empiezas la próxima partida con ${v} créditos más.`,v:[80,140,220]},
 repuestos:{n:'Sello del chatarrero',d:v=>`Empiezas la próxima partida con ${v} repuestos más.`,v:[36,60,96]},
 vida:{n:'Sello del cirujano',d:v=>`Tu capitán empieza la próxima partida con ${v} de vida máxima más.`,v:[4,6,10]},
 recluta:{n:'Sello del reclutador',d:v=>`La próxima partida se te une un tripulante de nivel ${v}.`,v:[2,3,4],min:1}};
const nivelCofre=(victoria,P)=>{let t=victoria?2:P.sector>=2?1:0;if(rangoAct()>=6||ventaja('botin'))t=Math.max(1,t);return t};
const hayCofre=(victoria,P)=>victoria||P.sector>=2||P.stats.combates>=3;

function premiosCofre(t){const op=[],baraja=a=>barajar(a);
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
 if(o.k==='leg')return retratoTripId(o.id,76);
 if(o.k==='plano')return big(icono(ARMAS[o.id].icono),48);
 if(o.k==='cosm'){const[t,id]=o.id.split(':');if(t==='u')return retratoCap(P&&P.cap?P.cap.id:'varo',72,id);
  const d=SHIPS.find(s=>s.id===(P&&P.nave?P.nave.id:'ballena'))||SHIPS[0],c=raster(...tamNave(d),shipP({canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},d,undefined,id)),k=Math.max(c.width,c.height);return big(c,k,k)}
 const[c,x]=cv2(24,24),col=o.k==='ren'?['#ffd34d','#a8781e','#fff0b0']:o.id==='repuestos'?['#9aa8b8','#3a4452','#e8f0f8']:o.id==='vida'?['#ff6d7a','#8a1a2a','#ffd0d4']:o.id==='recluta'?['#6cc8dc','#1f5a6a','#d8f4ff']:['#e0a040','#7a4a18','#ffe9a8'];
 x.fillStyle=col[1];x.beginPath();x.arc(12,12,10,0,7);x.fill();x.fillStyle=col[0];x.beginPath();x.arc(12,12,8,0,7);x.fill();x.fillStyle=col[1];x.beginPath();x.arc(12,12,5.5,0,7);x.fill();
 x.fillStyle=col[2];if(o.id==='cr'){x.fillRect(9,7,6,2);x.fillRect(8,9,2,2);x.fillRect(9,11,6,2);x.fillRect(14,13,2,2);x.fillRect(9,15,6,2);x.fillRect(11,5,2,14)}
 else if(o.id==='repuestos'){for(let i=0;i<8;i++){const a=i*Math.PI/4;x.fillRect(12+Math.cos(a)*5-1.2,12+Math.sin(a)*5-1.2,2.4,2.4)}x.beginPath();x.arc(12,12,4,0,7);x.fill();x.fillStyle=col[1];x.beginPath();x.arc(12,12,1.6,0,7);x.fill()}
 else if(o.k==='ren'){x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?2.2:5;x.lineTo(12+Math.cos(a)*r,12+Math.sin(a)*r)}x.fill()}
 else if(o.id==='vida'){x.fillRect(11,8,2,8);x.fillRect(8,11,8,2)}else if(o.id==='recluta'){x.beginPath();x.arc(12,10,2.2,0,7);x.fill();x.fillRect(9,13,6,3)}else{x.fillRect(10,8,4,8);x.fillRect(8,10,8,4)}
 x.fillStyle='#fff8';x.fillRect(7,6,3,1.4);return big(c,48)}
function darPremioCofre(o){
 if(o.k==='ren'){LEG.renombre+=o.v;LEG.total+=o.v}
 else if(o.k==='sello'){LEG.sellos=LEG.sellos||{};LEG.sellos[o.id]=o.id==='recluta'?Math.max(LEG.sellos[o.id]||0,o.v):(LEG.sellos[o.id]||0)+o.v}
 else if(o.k==='leg'){LEG.legend=LEG.legend||[];if(!LEG.legend.includes(o.id))LEG.legend.push(o.id)}
 else if(o.k==='plano'){LEG.planos=LEG.planos||[];if(!LEG.planos.includes(o.id))LEG.planos.push(o.id)}
 else if(o.k==='cosm'){desbloquearCosm(o.id);const[t,id]=o.id.split(':');LEG[COSM_C[t]]=id}
 comprobarRango();guardarLegado()}
/* los sellos se gastan al zarpar (lo llama aplicarLegado) */
function aplicarSellos(P){const S=LEG.sellos;if(!S)return;
 if(S.cr)P.rec.cr+=S.cr;if(S.repuestos)P.rec.repuestos+=S.repuestos;if(S.vida){P.cap.vidaMax+=S.vida;P.cap.vida=P.cap.vidaMax}
 if(S.recluta&&P.reto!=='solitario'){const c=nuevoTrip(P);c.nv=S.recluta;c.moral=90}
 LEG.sellos={};guardarLegado()}
const textoSellos=()=>{const S=LEG.sellos||{};return Object.keys(S).filter(k=>S[k]&&SELLOS[k]).map(k=>SELLOS[k].d(S[k])).join(' ')};

/* ---------- la animación ---------- */
function abrirCofre(t,cb){const K=COFRES[t],op=premiosCofre(t);if(!op.length){cb();return}
 UI.innerHTML='';const cap=document.createElement('div');cap.className='capa cofre-capa';
 cap.innerHTML=`<div class="cofre-escena"><h2 class="jt cofre-titulo">${K.n}</h2><div class="cofre-lienzo"></div><div class="cofre-premios"></div><span class="nota cofre-pista">Toca para abrirlo</span></div>`;UI.appendChild(cap);
 const VW=294,VH=166,[cv,g]=cv2(VW,VH);cap.querySelector('.cofre-lienzo').appendChild(cv);
 const ini=performance.now(),parts=[];let t0=ini,fase=0,abierto=0,vivo=1,golpeado=0;
 const A=2.1;/* segundo en que se abre la tapa */
 const saltar=()=>{if(abierto)return;t0=performance.now()-A*1000};cap.addEventListener('pointerdown',saltar);
 const A2=acentoDe();
 /* el cofre, a tinta: tres tonos planos, contorno gordo y herrajes. tapa: 0 cerrado, 0,5 entreabierto, 1 abierto hacia atrás */
 const forma=(p,c,an=2.6)=>{figT(g,p);g.fillStyle=c;g.fill();g.lineWidth=an;g.strokeStyle='#050409';g.lineJoin='round';g.stroke()};
 function cofre(cx,by,tapa,brillo){const[c1,c2,c3]=K.cuerpo.map(vivoC),[b1,b2]=K.banda.map(vivoC),w=62,h=30,x=cx-w/2,y=by-h,ab=limT(tapa);
  g.fillStyle='#050409';g.beginPath();g.ellipse(cx,by+3,w*.62,4.6,0,0,7);g.fill();
  /* tapa: al abrirse se ve por dentro */
  if(ab<=0){forma([x-2,y,x-2,y-9,x+5,y-17,x+w-5,y-17,x+w+2,y-9,x+w+2,y],c1);g.fillStyle=c2;g.fillRect(x-.6,y-5,w+1.2,4);g.fillStyle='#ffffff';g.fillRect(x+9,y-15.4,w-26,1.6)}
  else{const up=6+ab*17;g.fillStyle=K.brillo;g.fillRect(x,y-up+4,w,up);forma([x-1,y-up+3,x+6,y-up-13*ab-4,x+w-6,y-up-13*ab-4,x+w+1,y-up+3],c3);g.fillStyle=c2;figT(g,[x+5,y-up+.6,x+9.6,y-up-10*ab-3,x+w-9.6,y-up-10*ab-3,x+w-5,y-up+.6]);g.fill();
   /* el botín asoma */for(let i=0;i<11;i++){const q=x+7+i*4.8,z=y-1-Math.abs(Math.sin(i*2.2))*5*ab;g.fillStyle='#050409';g.beginPath();g.arc(q,z,3.9,0,7);g.fill();g.fillStyle=i%3?'#ffd91a':'#fff3a8';g.beginPath();g.arc(q,z,2.7,0,7);g.fill()}}
  forma([x,y,x+w,y,x+w-1.5,by,x+1.5,by],c2);g.fillStyle=c1;g.fillRect(x+1.4,y+1.4,w-2.8,5);g.fillStyle=c3;g.fillRect(x+2.4,by-7,w-4.8,5.6);g.strokeStyle='#050409';g.lineWidth=1;for(const q of[9.6,18.6]){g.beginPath();g.moveTo(x+1,y+q);g.lineTo(x+w-1,y+q);g.stroke()}
  for(const bx of[x+7,x+w-14]){forma([bx,y,bx+7,y,bx+7,by,bx,by],b1,2);g.fillStyle=b2;g.fillRect(bx+4.4,y+1,1.8,h-2);if(ab<=0)forma([bx,y-16.6,bx+7,y-16.6,bx+7,y,bx,y],b1,2)}
  forma([cx-6,y-6,cx+6,y-6,cx+6,y+7,cx-6,y+7],b1,2);g.fillStyle='#050409';g.beginPath();g.arc(cx,y-1,2,0,7);g.fill();g.fillRect(cx-.9,y-1,1.8,5);
  if(brillo>0){g.globalAlpha=brillo;g.fillStyle='#ffffff';figT(g,[x+((performance.now()/9)%w),y+1,x+4+((performance.now()/9)%w),y+1,x+((performance.now()/9)%w),by-1,x-4+((performance.now()/9)%w),by-1]);g.fill();g.globalAlpha=1}}
 function rayos(cx,cy,k){const p=OPC.calma?0:performance.now()/90|0;rayasT(g,cx,cy,34,40,250*k,A2[0],3+p%7,0,2.2);rayasT(g,cx,cy,20,50,250*k,'#ffffff',30+p%5,0,1)}
 function mostrarPremios(){const caja=cap.querySelector('.cofre-premios');cap.querySelector('.cofre-pista').textContent='Elige un premio';IMGS=[];
  caja.innerHTML=op.map((o,i)=>{const[n,d]=textoPremio(o);return`<button class="cofre-premio${o.k==='cosm'||o.k==='plano'?' raro':''}${o.k==='leg'?' raro leg':''}" data-i="${i}" style="animation-delay:${i*.18}s"><span class="cp-ico">${im(copiaT(filoT(imgPremio(o),'#ffffff',3)))}</span><b>${n}</b><span class="nota">${d}</span></button>`}).join('');ponerImgs(caja);
  caja.querySelectorAll('.cofre-premio').forEach(b=>b.addEventListener('click',()=>{if(!vivo)return;vivo=0;const o=op[+b.dataset.i];darPremioCofre(o);sfx('cartaElige');
   b.classList.add('elegido');caja.querySelectorAll('.cofre-premio').forEach(x=>{if(x!==b)x.classList.add('fuera')});setTimeout(()=>{cap.remove();cb(o)},900)}))}
 function cuadro(){if(!cap.isConnected)return;const s=(performance.now()-t0)/1000;g.clearRect(0,0,VW,VH);
  const cx=VW/2,suelo=98;
  /* caída con rebote */
  let by=suelo;if(s<.55){const k=s/.55;by=-20+(suelo+20)*k*k}else if(s<.85){const k=(s-.55)/.3;by=suelo-Math.sin(k*Math.PI)*8}
  if(s>=.55&&!golpeado){golpeado=1;sfx('cofreGolpe');for(let i=0;i<10;i++)parts.push({x:cx+(Math.random()-.5)*60,y:suelo,vx:(Math.random()-.5)*40,vy:-Math.random()*30,v:.6,c:'#8a8070',s:1.5})}
  /* sacudidas antes de abrirse */
  let dx=0;if(s>1&&s<A){const k=(s-1)/(A-1);dx=Math.sin(s*60)*k*2.2;if(Math.random()<.06*k)sfx('tic')}
  const tapa=s<A?0:Math.min(1,(s-A)/.35);
  if(tapa>0&&fase<1){fase=1;sfx('cofreAbre');for(let i=0;i<46;i++){const a=-Math.PI/2+(Math.random()-.5)*2.2,v=40+Math.random()*90;parts.push({x:cx,y:suelo-30,vx:Math.cos(a)*v,vy:Math.sin(a)*v,v:1.4+Math.random(),c:Math.random()<.6?K.col:K.brillo,s:Math.random()<.3?2.5:1.5,mon:Math.random()<.4})}}
  if(tapa>0)rayos(cx,suelo-32,Math.min(1,tapa*1.5));
  cofre(cx+dx,by,tapa,s>1&&s<A?(s-1)/(A-1)*.5:0);
  for(const p of parts){p.vy+=90/60;p.x+=p.vx/60;p.y+=p.vy/60;p.v-=1/60;if(p.y>suelo+2){p.y=suelo+2;p.vy*=-.35;p.vx*=.7}
   if(p.v>0){g.globalAlpha=Math.min(1,p.v);g.fillStyle='#050409';g.beginPath();g.arc(p.x,p.y,p.mon?3.3:p.s+.9,0,7);g.fill();g.fillStyle=p.mon?'#ffd91a':p.c;g.beginPath();g.arc(p.x,p.y,p.mon?2.2:p.s,0,7);g.fill();g.globalAlpha=1}}
  if(tapa>=1&&!abierto){abierto=1;mostrarPremios()}
  requestAnimationFrame(cuadro)}
 requestAnimationFrame(cuadro)}
