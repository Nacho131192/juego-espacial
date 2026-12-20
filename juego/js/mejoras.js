/* La Sombra del Leviatán: las mejoras se ven en las naves
   Cada carguero tiene puntos de anclaje (coordenadas base, morro arriba) donde se montan las piezas:
   aux  propulsores auxiliares (motor 3)        esc  emisores del escudo (uno por nivel)
   bl   franjas de blindaje (segmentos)          pods módulos de carga (bodega 2 y 3)
   win  filas de ventanillas (camarotes 2 y 3)   ant  mástil de sensores (puente 2 y 3)
   med  módulo médico (enfermería)               dock anillo de acoplamiento (esclusa 2 y 3)
   arm  lanzamisiles (armería 2 y 3)             franja pintura de la tripulación (según el total de mejoras) */
const VIS={
 mula:{aux:[[13,74],[49,74]],esc:[[18,20],[46,20],[32,56]],bl:[[19.5,24,19.5,55],[44.5,24,44.5,55]],pods:[[14,30],[50,30],[14,46],[50,46]],
  win:[[21,19.5,43,19.5]],ant:[[42,3]],med:[[25,63]],dock:[[16,38]],arm:[[17,60],[47,60]],franja:[[21,23,43,23]]},
 ballena:{aux:[[8,82],[68,82]],esc:[[22,24],[54,24],[38,8]],bl:[[16.5,42,16.5,72],[59.5,42,59.5,72]],pods:[[64,30],[64,44],[12,26],[64,58]],
  win:[[19,26,27,26],[51,58,58,58]],ant:[[57,38]],med:[[22,72]],dock:[[60,36]],arm:[[24,18],[52,18]],franja:[[18,28,18,70],[58,28,58,38]]},
 cuervo:{aux:[[14,76],[54,76]],esc:[[24,28],[44,28],[34,40]],bl:[[24,26,22.5,64],[44,26,45.5,64]],pods:[[18,30],[50,30],[16,66],[52,66]],
  win:[[27,33,41,33]],ant:[[38,31]],med:[[28,59]],dock:[[34,46]],arm:[[11,34],[57,34]],franja:[[25,22,43,22]]},
 tortuga:{aux:[[20,68],[52,68]],esc:[[16,22],[56,22],[36,64]],bl:[[15.5,24,19,58],[56.5,24,53,58]],pods:[[10,36],[62,36],[12,54],[60,54]],
  win:[[18,34,29,34]],ant:[[24,24]],med:[[43,41]],dock:[[55,52]],arm:[[22,62],[50,62]],franja:[[25,59,47,59]]},
 garza:{aux:[[18,84],[32,84]],esc:[[26,30],[8,46],[44,46]],bl:[[20.5,40,20.5,72],[31.5,40,31.5,72]],pods:[[14,34],[38,34],[14,40],[38,40]],
  win:[[22.5,28,29.5,28]],ant:[[29,36]],med:[[26,77]],dock:[[33,56]],arm:[[8,40],[44,40]],franja:[[4,70,12,70],[40,70,48,70]]},
 morsa:{aux:[[12,82],[58,82]],esc:[[14,31],[56,31],[35,48]],bl:[[9,36,9,70],[61,36,61,70]],pods:[[3.4,34],[66.6,34],[3.4,72],[66.6,72]],
  win:[[28,47,42,47]],ant:[[46,31]],med:[[35,73]],dock:[[35,60]],arm:[[21,60],[49,60]],franja:[[13,48,30,48],[40,48,57,48]]},
 bandera:{aux:[[22,86],[42,86]],esc:[[26,20],[38,20],[32,62]],bl:[[21,22,20,70],[43,22,44,70]],pods:[[15,66],[49,66],[15,76],[49,76]],
  win:[[26,52,38,52]],ant:[[38,68]],med:[[32,32]],dock:[[32,58]],arm:[[26,30],[38,30]],franja:[[24,14,24,64],[40,14,40,64]]},
 samaritana:{aux:[[20,82],[40,82]],esc:[[22,18],[38,18],[30,66]],bl:[[16,30,16,58],[44,30,44,58]],pods:[[8,28],[52,28],[8,76],[52,76]],
  win:[[21,62,39,62]],ant:[[36,8]],med:[[22,30]],dock:[[30,72]],arm:[[9,40],[51,40]],franja:[[14,24,14,60],[46,24,46,60]]},
 sombra:{aux:[[14,80],[42,80]],esc:[[28,40],[18,56],[38,56]],bl:[[22,24,12,56],[34,24,44,56]],pods:[[6,50],[50,50],[9,38],[47,38]],
  win:[[24,44,32,44]],ant:[[28,32]],med:[[28,62]],dock:[[28,52]],arm:[[20,66],[36,66]],franja:[[24,10,15,50],[32,10,41,50]]},
 colmena:{aux:[[28,82],[48,82]],esc:[[16,52],[60,52],[38,76]],bl:[[7,32,7,78],[69,32,69,78]],pods:[[2.6,50],[73.4,50],[2.6,64],[73.4,64]],
  win:[[52,24,68,24]],ant:[[64,16]],med:[[16,72]],dock:[[60,72]],arm:[[16,62],[60,62]],franja:[[24,18,24,80],[52,18,52,80]]},
 remiendo:{aux:[[30,82],[56,80]],esc:[[23,18],[44,24],[30,58]],bl:[[13,30,13,72],[53,32,53,72]],pods:[[7,30],[60,30],[7,66],[60,66]],
  win:[[15,44,28,44]],ant:[[26,16]],med:[[44,62]],dock:[[44,38]],arm:[[30,68],[50,66]],franja:[[14,40,32,40],[36,58,52,58]]},
 almirante:{aux:[[23,82],[53,82]],esc:[[38,24],[20,58],[56,58]],bl:[[19,20,17,70],[57,20,59,70]],pods:[[12,30],[64,30],[13,58],[63,58]],
  win:[[33,52,43,52]],ant:[[44,36]],med:[[38,58]],dock:[[38,78]],arm:[[26,78],[50,78]],franja:[[22,74,30,86],[54,74,46,86]]},
 golondrina:{aux:[[20,70],[36,70]],esc:[[28,34],[6,68],[50,68]],bl:[[24,16,21,54],[32,16,35,54]],pods:[[18,32],[38,32],[17,42],[39,42]],
  win:[[26,28,30,28]],ant:[[28,46]],med:[[28,51]],dock:[[28,62]],arm:[[16,52],[40,52]],franja:[[22,44,6,68],[34,44,50,68]]},
 peregrina:{aux:[[16,80],[48,80]],esc:[[22,24],[42,24],[32,76]],bl:[[19,30,19,78],[45,30,45,78]],pods:[[13,30],[51,30],[13,74],[51,74]],
  win:[[21,60,43,60]],ant:[[44,28]],med:[[24,72]],dock:[[40,72]],arm:[[13,44],[51,44]],franja:[[21,29,43,29]]},
 fortuna:{aux:[[20,78],[46,78]],esc:[[33,20],[14,56],[52,56]],bl:[[9,32,9,56],[57,32,57,56]],pods:[[2.8,36],[63.2,36],[2.8,52],[63.2,52]],
  win:[[22,62,30,62],[36,62,44,62]],ant:[[22,24]],med:[[46,24]],dock:[[33,67]],arm:[[20,70],[46,70]],franja:[[9,28,9,60],[57,28,57,60]]}};
const ARMADURA='#4c525c',ORO2='#d8b860';
/* puntos de los motores que echan llama en combate: los de serie y, con el motor de fusión, los auxiliares */
const motoresNave=(d,u)=>[...d.eng,...(u&&u.motor>=3&&VIS[d.id]?VIS[d.id].aux:[])];
/* total de mejoras compradas: decide cuánta pintura lleva la nave */
const totalMejoras=(u,s)=>(u.canon-1)+u.torretas+(u.motor-1)+u.escudo+u.blindaje+u.garfio+(s?Object.values(s).reduce((a,v)=>a+Math.max(0,v-1),0):0);
function piezasMejora(u,d,s){const V=VIS[d.id];if(!V)return[];s=s||{};const P=[],F=[];
 /* motor: anillos de tobera reforzados (2) y propulsores auxiliares con llama azul (3) */
 if(u.motor>=2)for(const[ex,ey]of d.eng){P.push(['r',ex-1.6,ey-5,5.2,2.4,GM4]);F.push(['r',ex-1.2,ey-4.6,4.4,.5,ENG,.9],['r',ex-1.6,ey-2.8,5.2,.5,GM2,.2])}
 if(u.motor>=3){for(const[x,y]of V.aux){P.push(['p',[x-2,y-7,x+2,y-7,x+2.6,y,x-1.6,y],GM3],['r',x-1.2,y-1.4,3,1.4,'#7fd8ff',{glow:1}]);F.push(['l',x-2,y-7,x-1.6,y,.5,'#b8bbc2',.85],['r',x-2,y-7,4,.5,GM4,.9])}
  for(const[ex,ey]of d.eng)P.push(['r',ex-.2,ey-1.6,2.4,1.2,'#7fd8ff',{glow:1}])}
 /* escudo: un emisor por nivel */
 for(let i=0;i<Math.min(3,u.escudo||0);i++){const[x,y]=V.esc[i];P.push(['e',x,y,2.6,2.6,GM3],['e',x,y,1.6,1.6,GM4],['e',x,y,.9,.9,'#6cc8dc',{glow:1}]);F.push(['e',x,y,2.2,2.2,'#6cc8dc',.35])}
 /* blindaje: franjas de placas remachadas (1) y ribete dorado (2) */
 if(u.blindaje>=1)for(const[x0,y0,x1,y1]of V.bl){P.push(['l',x0,y0,x1,y1,2.4,ARMADURA]);const n=Math.max(2,Math.round(Math.hypot(x1-x0,y1-y0)/4));
  for(let i=0;i<=n;i++){const k=i/n;F.push(['r',x0+(x1-x0)*k-.25,y0+(y1-y0)*k-.25,.5,.5,'#9aa0a8',.8])}F.push(['l',x0-.6,y0,x1-.6,y1,.5,'#7a808a',.7]);
  if(u.blindaje>=2)F.push(['l',x0+1,y0,x1+1,y1,.5,ORO2,1])}
 /* bodega: módulos de carga acoplados */
 const nPods=s.bodega>=3?4:s.bodega>=2?2:0,cxP=(V.pods[0][0]+V.pods[1][0])/2;for(let i=0;i<nPods;i++){const[x,y]=V.pods[i],lado=x<cxP?1:-1;
  /* brazo de enganche hacia el casco y contenedor del color de la nave */
  P.push(['r',lado>0?x+2.2:x-4.4,y-1,2.2,2,GM2],['r',x-2.6,y-4.5,5.2,9,i%2?'#4a4f58':'#555b64']);F.push(['r',x-2.6,y-4.5,5.2,.5,'#9aa0a8',.55],['r',x-2.6,y-1,5.2,.5,'#16181e',.25],['r',x-.5,y+2,1,1.2,'#c8a860',.8])}
 /* camarotes: filas de ventanillas encendidas */
 if(s.camarotes>=2)for(const[x0,y0,x1]of V.win){const n=Math.max(2,Math.floor((x1-x0)/1.8));for(let i=0;i<n;i++){const x=x0+i*(x1-x0)/n;F.push(['r',x,y0,.9,.8,'#ffd99a',1]);if(s.camarotes>=3)F.push(['r',x,y0+1.4,.9,.8,'#ffd99a',.85])}}
 /* puente: mástil de sensores (2) con plato grande (3) */
 if(s.puente>=2){const[x,y]=V.ant[0],h=s.puente>=3?9:6;P.push(['l',x,y,x,y-h,.7,GM4],['e',x,y-h,s.puente>=3?2.4:1.6,s.puente>=3?1.2:.9,GM4]);F.push(['r',x-.3,y-h-1.4,.6,.6,'#ff5a4a',1]);if(s.puente>=3)P.push(['l',x+2,y,x+2,y-5,.5,GM4])}
 /* enfermería: módulo blanco con cruz */
 if(s.enfermeria>=1){const[x,y]=V.med[0];P.push(['r',x-1.9,y-1.9,3.8,3.8,'#2a2e36']);F.push(['r',x-.4,y-1.4,.8,2.8,'#d8485e',1],['r',x-1.4,y-.4,2.8,.8,'#d8485e',1]);if(s.enfermeria>=2)F.push(['r',x+1.6,y-2.4,.6,.6,'#6aff9a',1])}
 /* esclusa: anillo de acoplamiento */
 if(s.esclusa>=2){const[x,y]=V.dock[0],r=s.esclusa>=3?3.4:2.6;P.push(['e',x,y,r,r,GM2],['e',x,y,r-1,r-1,'#16181e']);if(s.esclusa>=3)for(let i=0;i<8;i++){const a=i*Math.PI/4;F.push(['r',x+Math.cos(a)*(r-.4)-.25,y+Math.sin(a)*(r-.4)-.25,.5,.5,HAZ,.8])}}
 /* armería: lanzamisiles */
 if(s.armeria>=2)for(const[x,y]of V.arm){const n=s.armeria>=3?3:2;P.push(['r',x-n,y-3,n*2,6,GM2]);for(let i=0;i<n;i++)F.push(['r',x-n+.4+i*2,y-3,1.2,1.2,'#c8324e',1])}
 /* pintura: con 5 mejoras, franja de la tripulación; con 10, ribete dorado; con 15, luces de casco */
 const t=totalMejoras(u,s);if(t>=5)for(const[x0,y0,x1,y1]of V.franja){F.push(['l',x0,y0,x1,y1,1.1,'#8a2e2e',.75]);if(t>=10)F.push(['l',x0+.9,y0+.9,x1+.9,y1+.9,.5,ORO2,.9])}
 if(t>=15)for(const[x,y]of V.esc)F.push(['r',x-.3,y+3.2,.6,.6,'#ffd99a',1]);
 return[...P,...DT(F)]}

/* cazas del jugador: nivel 2 con cañones en las puntas, nivel 3 con placas, galones y doble llama */
const FTV={avispa:{tips:[[2.5,16],[19.5,16]],cola:[11,15]},escarabajo:{tips:[[1.6,10],[20.4,10]],cola:[11,15]},tabano:{tips:[[1.5,9],[20.5,9]],cola:[11,13]},libelula:{tips:[[1.5,5],[20.5,5]],cola:[11,14]}};
function piezasCaza(t,nv){const V=FTV[t];if(!V||nv<2)return[];const P=[],F=[];
 for(const[x,y]of V.tips){P.push(['r',x-1,y-4.5,2,6,GM4],['r',x-.6,y-5.2,1.2,1,ENG,{glow:1}]);F.push(['l',x-1,y-4.5,x-1,y+1.5,.5,'#d4d8dc',.9],['r',x-1,y-1,2,.5,GM2,.2])}
 if(nv>=3){const[cx,cy]=V.cola;F.push(['l',cx-2.2,cy,cx,cy-1.6,.5,'#c8a860',1],['l',cx,cy-1.6,cx+2.2,cy,.5,'#c8a860',1],['l',cx-2.2,cy+1.2,cx,cy-.4,.5,'#c8a860',.9],['l',cx,cy-.4,cx+2.2,cy+1.2,.5,'#c8a860',.9]);
  for(const[x,y]of V.tips)F.push(['r',x-.25,y+1.6,.5,.5,'#6cc8dc',1])}
 return[...P,...DT(F)]}

/* ---------- interior de la nave: cada sala cambia con su nivel (vista cenital, 44x30, proa a la derecha) ---------- */
const SUELO='#20242c',SUELO2='#272c36',MANTA=['#6c4a3a','#4e6163','#6a5a40','#5a4a6a'];
function salaArte(k,lv){const P=[],F=[];
 if(k==='camarotes'){const n=[0,3,5,7][lv]||0,sl=[[3,4],[13,4],[23,4],[3,12],[13,12],[23,12],[3,20],[13,20],[23,20]];
  for(let i=0;i<n;i++){const[x,y]=sl[i];P.push(['r',x,y,9,5.4,GM2],['r',x+.6,y+.6,7.8,4.2,MANTA[i%4]],['r',x+.6,y+.6,2.2,4.2,'#cfc8b8']);if(i%2===0)P.push(['e',x+1.8,y+2.7,1.1,1.1,'#c8906a']);F.push(['l',x+3.4,y+.8,x+3.4,y+4.6,.5,'#1e1a18',.2])}
  P.push(['r',35,3,6,24,GM2]);F.push(...[0,1,2].map(i=>['r',35.5,4+i*8,5,.5,'#16181e',.15]),...[0,1,2].map(i=>['r',39,7+i*8,.8,.8,ENG,.9]))}
 else if(k==='armeria'){const n=1+lv;P.push(['r',3,3,38,6,GM3],['r',4,20,9,7,'#4c5240'],['r',14,22,7,5,'#4c5240']);
  for(let i=0;i<n;i++){const x=5+i*9;P.push(['r',x,4.4,7.4,1.8,GM4],['r',x+1.2,6.2,1.4,2.2,'#3e2c22'],['r',x+5.8,4.8,1.6,1,i%2?'#6cc8dc':ENG,{glow:1}])}
  F.push(['l',4,23,12,23,.5,HAZ,.7],['l',15,24,20,24,.5,HAZ,.7],['r',4,20,9,.5,'#6a7058',.85]);
  if(lv>=3){P.push(['r',25,17,15,9,GM1]);F.push(['r',27,19,4,1,GM4,.9],['r',32,20,5,.8,'#a83a2e',.8],['r',27,22,10,.5,'#16181e',.15])}}
 else if(k==='bodega'){const n=[0,2,5,8][lv]||0,sl=[[4,20],[11,20],[18,20],[4,13],[11,13],[25,20],[4,6],[32,20]];
  for(let i=0;i<n;i++){const[x,y]=sl[i];P.push(['r',x,y,6.4,6.4,CC[i%3]]);F.push(['l',x+.4,y+.4,x+6,y+6,.5,'#1e1a18',.15],['l',x+6,y+.4,x+.4,y+6,.5,'#1e1a18',.15],['r',x,y,6.4,.5,'#b8b2a6',.6])}
  if(lv>=3){P.push(['r',2,2,40,1.8,GM3],['l',30,3.8,30,9,.5,GM4],['r',28.8,9,2.4,1.6,HAZ]);F.push(['r',2,2,40,.5,GM4,.85])}
  F.push(['r',38,4,3,22,HAZ,.25])}
 else if(k==='enfermeria'){if(!lv){F.push(['l',4,4,40,26,.8,HAZ,.5],['l',40,4,4,26,.8,HAZ,.5],['r',3,3,38,.6,HAZ,.6],['r',3,26.4,38,.6,HAZ,.6])}
  else{const cama=(x,y)=>{P.push(['r',x,y,15,7,GM2],['r',x+.6,y+.6,13.8,5.8,'#cfc8b8'],['r',x+.6,y+.6,3,5.8,'#e8e4da'],['r',x+16,y,4,3.6,GM3],['r',x+16.6,y+.6,2.8,2,'#5cd48a',{glow:1}]);F.push(['r',x+7,y+2.6,3,.6,'#c8324e',.9],['r',x+8.2,y+1.4,.6,3,'#c8324e',.9])};
   cama(4,4);if(lv>=2){cama(4,18);P.push(['e',34,15,5.4,7,GM3],['e',34,15,3.6,5,'#16181e'],['e',34,15,1.4,3,'#6cc8dc',{glow:1}])}}}
 else if(k==='esclusa'){P.push(['e',36,15,6.4,6.4,GM2],['e',36,15,4.6,4.6,'#16181e']);F.push(...Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return['r',36+Math.cos(a)*5.5-.3,15+Math.sin(a)*5.5-.3,.6,.6,HAZ,.85]}),['l',33,15,39,15,.5,GM4,.5],['l',36,12,36,18,.5,GM4,.5]);
  if(lv>=2){P.push(['r',23,6,3,18,GM3]);F.push(...[0,1,2,3,4].map(i=>['l',27,8+i*3.6,30,6+i*3.6,.6,HAZ,.6]),['r',23.6,14,1.8,1.4,'#ff5a4a',1])}
  if(lv>=3)for(const x of[5,13]){P.push(['e',x+2.5,9,2.4,2.4,'#b8a888'],['e',x+2.5,9,1.5,1.4,GLASS],['r',x,11,5,10,'#b8a888'],['r',x-1,12,1.4,6,'#a89878'],['r',x+4.6,12,1.4,6,'#a89878']);F.push(['r',x+1,14,3,1,HAZ,.7],['r',x+2,8.4,.8,.6,'#9fd8e0',1])}}
 else if(k==='puente'){P.push(['p',[33,4,41,8,41,22,33,26],GM2],['r',38,9,1.6,12,'#6cc8dc',{glow:1}],['e',26,15,3,3,'#6c3b33'],['r',23,13,2,4,'#4a2a24']);F.push(['l',33,4,33,26,.5,GM4,.8],...[0,1,2].map(i=>['r',35,10+i*4,2,.6,ENG,.9]));
  if(lv>=2){P.push(['r',12,3,12,4,GM2],['r',12,23,12,4,GM2],['r',13.5,3.8,9,1.6,'#6cc8dc',{glow:1}],['r',13.5,23.8,9,1.6,'#5cd48a',{glow:1}])}
  if(lv>=3){P.push(['e',13,15,6,4.4,'#16181e'],['e',13,15,4,2.8,'#1a3a4a']);F.push(['l',9,15,17,15,.5,'#6cc8dc',.9],['l',13,12,13,18,.5,'#6cc8dc',.9],['e',15,14,1,1,'#ff5a4a',1],['e',11,16.4,.8,.8,'#c8a860',1])}}
 else if(k==='maquinas'){P.push(['e',14,15,7,7,GM3],['e',14,15,4.6,4.6,'#2a2c32'],['e',14,15,2.2,2.2,ENG,{glow:1}],['r',26,5,14,6,GM2],['r',26,19,14,6,GM2]);
  F.push(...[0,1,2,3].map(i=>['r',27+i*3.4,6,2,4,'#16181e',.15]),...[0,1,2,3].map(i=>['r',27+i*3.4,20,2,4,'#16181e',.15]),['l',21,15,26,8,.6,GM4,.7],['l',21,15,26,22,.6,GM4,.7],['l',3,3,3,27,.6,HAZ,.5])}
 return[...P,...DT(F)]}
/* una sala con su suelo y su marco */
function salaCaja(k,lv){return[['r',0,0,44,30,SUELO,{g:'s'}],...[0,1,2,3,4].map(i=>['r',0,i*6,44,.5,SUELO2,{n:1,t:.5}]),...salaArte(k,lv)]}
const NOMSALA={puente:'PUENTE',camarotes:'CAMAROTES',armeria:'ARMERÍA',enfermeria:'ENFERMERÍA',maquinas:'MÁQUINAS',bodega:'BODEGA',esclusa:'ESCLUSA'};
/* plano de la nave: casco con el color de cada carguero, pasillo central y siete compartimentos */
const PLANO_SITIOS={camarotes:[14,14],armeria:[62,14],enfermeria:[110,14],maquinas:[14,64],bodega:[62,64],esclusa:[110,64],puente:[158,39]};
function planoNave(id,salas){const d=SHIPS.find(s=>s.id===id),H=d.hull,s={...salas,maquinas:1},P=[
 ['p',[8,6,168,6,206,54,168,102,8,102,2,54],H,{g:'h'}],['p',[11,10,166,10,201,54,166,98,11,98,6,54],'#14161c',{g:'i'}],
 ['r',12,46,146,16,'#2a2e38',{g:'c'}],['r',156,46,8,16,'#2a2e38',{g:'c'}],
 ...Object.entries(PLANO_SITIOS).flatMap(([k,[x,y]])=>T(salaCaja(k,s[k]||0),x,y).map(p=>{const q=[...p],o=q[q.length-1];if(o&&typeof o==='object'&&!Array.isArray(o)&&o.g==='s')q[q.length-1]={...o,g:'s'+k};return q})),
 ...DT([['l',12,54,158,54,.6,HAZ,.5],...[0,1,2,3,4,5,6,7,8,9].map(i=>['r',16+i*14,47.4,1,.6,ENG,.9]),['l',8,6,2,54,.5,'#b8bbc2',.85],['l',8,6,168,6,.5,'#b8bbc2',.85],['l',168,6,206,54,.5,'#9da0a8',.7],
  ...[0,1,2,3,4,5,6,7,8,9,10].map(i=>['r',12+i*14,3.6,.8,.8,GM4,.9]),...[0,1,2,3,4,5,6,7,8,9,10].map(i=>['r',12+i*14,103.6,.8,.8,GM4,.9])])];
 const c=raster(210,110,P),x=c.getContext('2d'),r=c._r||1;x.setTransform(1,0,0,1,0,0);x.font=`${4.4*r}px Silkscreen, monospace`;x.textBaseline='top';
 for(const[k,[sx,sy]]of Object.entries(PLANO_SITIOS)){const tx=(sx+1+1)*r,ty=(sy+1+(sy<40?31:sy>60?-6:-6.5))*r;x.fillStyle='#05070acc';x.fillRect(tx-1,ty-1,x.measureText(NOMSALA[k]).width+3,5.4*r);x.fillStyle=k==='maquinas'?'#7a8794':'#c8d2dc';x.fillText(NOMSALA[k],tx,ty)}
 return c}
const miniSala=(k,lv)=>raster(44,30,salaCaja(k,lv));

/* tu propia cubierta como escenario de «Defiende tu nave»: las salas mejoradas se ven en las paredes */
function fondoPropia(){const c=escenaCubierta('propia',null,C?C.semilla||0:0),x=c.getContext('2d'),s={...(P?P.nave.salas:{}),maquinas:1},E=1.5;
 /* repartidas para no tapar las puertas ni los marcadores de la pantalla */
 const sitio=[['puente',190,20],['camarotes',380,20],['armeria',22,80],['enfermeria',22,235],['bodega',552,80],['esclusa',190,295],['maquinas',380,295]];
 for(const[k,X,Y]of sitio){const m=miniSala(k,s[k]||0);x.fillStyle='#05070a';x.fillRect(X-2,Y-1,44*E+4,30*E+3);x.drawImage(m,X,Y,m.width*E,m.height*E)}
 return c}
