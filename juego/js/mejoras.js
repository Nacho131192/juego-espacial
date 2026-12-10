/* Capitán del vacío: las mejoras se ven en las naves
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
  win:[[18,34,29,34]],ant:[[24,24]],med:[[43,41]],dock:[[55,52]],arm:[[22,62],[50,62]],franja:[[17,22,20,58]]},
 garza:{aux:[[18,84],[32,84]],esc:[[26,30],[8,46],[44,46]],bl:[[20.5,40,20.5,72],[31.5,40,31.5,72]],pods:[[14,34],[38,34],[14,40],[38,40]],
  win:[[22.5,28,29.5,28]],ant:[[29,36]],med:[[26,77]],dock:[[33,56]],arm:[[8,40],[44,40]],franja:[[4,70,12,70],[40,70,48,70]]}};
const ARMADURA='#8a7a5a',ORO2='#d8b860';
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
  for(let i=0;i<=n;i++){const k=i/n;F.push(['r',x0+(x1-x0)*k-.25,y0+(y1-y0)*k-.25,.5,.5,'#c8b890',.9])}F.push(['l',x0-.6,y0,x1-.6,y1,.5,'#b8a880',.8]);
  if(u.blindaje>=2)F.push(['l',x0+1,y0,x1+1,y1,.5,ORO2,1])}
 /* bodega: módulos de carga acoplados */
 const nPods=s.bodega>=3?4:s.bodega>=2?2:0;for(let i=0;i<nPods;i++){const[x,y]=V.pods[i];P.push(['r',x-2.6,y-4.5,5.2,9,CC[i%3]]);F.push(['r',x-2.6,y-4.5,5.2,.5,'#b8b2a6',.6],['r',x-2.6,y-1,5.2,.5,'#1e1a18',.12],['r',x-.5,y+2,1,1.2,'#c8a860',.8])}
 /* camarotes: filas de ventanillas encendidas */
 if(s.camarotes>=2)for(const[x0,y0,x1]of V.win){const n=Math.max(2,Math.floor((x1-x0)/1.8));for(let i=0;i<n;i++){const x=x0+i*(x1-x0)/n;F.push(['r',x,y0,.9,.8,'#ffd99a',1]);if(s.camarotes>=3)F.push(['r',x,y0+1.4,.9,.8,'#ffd99a',.85])}}
 /* puente: mástil de sensores (2) con plato grande (3) */
 if(s.puente>=2){const[x,y]=V.ant[0],h=s.puente>=3?9:6;P.push(['l',x,y,x,y-h,.7,GM4],['e',x,y-h,s.puente>=3?2.4:1.6,s.puente>=3?1.2:.9,GM4]);F.push(['r',x-.3,y-h-1.4,.6,.6,'#ff5a4a',1]);if(s.puente>=3)P.push(['l',x+2,y,x+2,y-5,.5,GM4])}
 /* enfermería: módulo blanco con cruz */
 if(s.enfermeria>=1){const[x,y]=V.med[0];P.push(['r',x-2.6,y-2.6,5.2,5.2,'#cfc8b8']);F.push(['r',x-.5,y-1.8,1,3.6,'#c8324e',1],['r',x-1.8,y-.5,3.6,1,'#c8324e',1]);if(s.enfermeria>=2)F.push(['r',x+1.6,y-2.4,.6,.6,'#6aff9a',1])}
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
