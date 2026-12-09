/* Capitán del vacío: arranque, bucle principal y entrada */
const LZ=document.getElementById('lienzo');LZ.width=W;LZ.height=H;const G=hiCanvas(LZ);
const TECLAS={};let PUNT=null;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.key.toLowerCase();TECLAS[k]=1;
 if(k==='escape'){e.preventDefault();const capas=UI.querySelectorAll('.capa');if(escena==='combate'&&C&&C.estado==='pausa'&&ACC.seguir){ACC.seguir();return}if(alEsc)alEsc();else if(capas.length&&escena!=='resultado')capas[capas.length-1].remove()}
 if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)&&escena==='combate')e.preventDefault()});
addEventListener('keyup',e=>{TECLAS[e.key.toLowerCase()]=0});
addEventListener('blur',()=>{for(const k in TECLAS)TECLAS[k]=0;PUNT=null;if(escena==='combate'&&C&&C.estado==='jugando')pausaCombate()});
const aLienzo=e=>{const r=LZ.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
LZ.addEventListener('pointerdown',e=>{audio();const[x,y]=aLienzo(e);if(escena==='combate'){PUNT=[x,y];LZ.setPointerCapture(e.pointerId)}else if(escena==='mapa'&&!UI.querySelector('.capa'))mapaClick(x,y)});
LZ.addEventListener('pointermove',e=>{const[x,y]=aLienzo(e);if(PUNT)PUNT=[x,y];if(escena==='mapa'&&P){const n=nodoEn(x,y),h=n&&vecinos(P.nodo).includes(n.id)?n.id:null;if(h!==mapaHover){mapaHover=h;LZ.style.cursor=h!=null?'pointer':''}}});
const soltarP=()=>{PUNT=null};LZ.addEventListener('pointerup',soltarP);LZ.addEventListener('pointercancel',soltarP);
document.addEventListener('pointerdown',()=>audio(),{once:true});
function entradaMov(){let x=(TECLAS.d||TECLAS.arrowright?1:0)-(TECLAS.a||TECLAS.arrowleft?1:0),y=(TECLAS.s||TECLAS.arrowdown?1:0)-(TECLAS.w||TECLAS.arrowup?1:0);
 if(!x&&!y&&PUNT&&C){const dx=PUNT[0]-C.pl.x,dy=PUNT[1]-C.pl.y,d=Math.hypot(dx,dy);if(d>6){x=dx/d;y=dy/d}}return[x,y]}

/* fondo animado del título: nebulosa, estrellas y un carguero que cruza */
let tituloNave=null;
function dibujaTitulo(g,t){g.drawImage(fondo('nebulosa'),0,0);
 for(const s of STARS){const x=((s.x-t*6*s.z)%W+W)%W;g.fillStyle=s.z===3?'#fff':s.z===2?'#9aa3d4':'#4a5080';g.fillRect(x,s.y,s.z===3?1:.5,s.z===3?1:.5)}
 if(!tituloNave){const d=SHIPS[2];tituloNave=raster(d.w,d.h+20,shipP({canon:2,torretas:1,motor:2,escudo:0,blindaje:1,garfio:1},d))}
 const s=tituloNave,x=430+Math.sin(t*.4)*14,y=150+Math.sin(t*.7)*6;g.save();g.translate(x,y);g.rotate(Math.PI/2);g.drawImage(s,-s.width,-s.height,s.width*2,s.height*2);g.restore();
 for(let i=0;i<3;i++){g.fillStyle=['#ff9a3c','#ffd34d','#fff3a0'][i];g.fillRect(Math.round(x-s.height*.62-10-((t*30+i*7)%16)),Math.round(y-5+i*2),5,2)}
 g.fillStyle='#0000000e';if(OPC.escaneo)for(let j=0;j<H;j+=2)g.fillRect(0,j,W,1)}

let tPrev=performance.now(),tGlob=0,hudAcc=0;
function bucle(ahora){const dt=Math.min(.05,(ahora-tPrev)/1000);tPrev=ahora;tGlob+=dt;
 try{
  if(escena==='combate'&&C){if(C.estado==='jugando'||C.estado==='fin')pasoCombate(dt);if(C){dibujaCombate(G);hudAcc+=dt;if(hudAcc>.08){hudAcc=0;hudCombate(false)}}}
  else if((escena==='mapa'||escena==='estacion'||escena==='nave'||escena==='resultado')&&P&&P.mapa)dibujaMapa(G,tGlob);
  else dibujaTitulo(G,tGlob);
 }catch(e){console.error(e)}
 requestAnimationFrame(bucle)}

function arrancar(){crearProps();registrarBase();
 const ok=()=>{document.getElementById('carga')?.remove();irTitulo();requestAnimationFrame(bucle)};
 (document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(ok)}
arrancar();
