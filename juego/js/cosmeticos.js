/* La Sombra del Leviatán: pinturas de nave, uniformes y sombreros de capitán (taquilla del legado) */
/* de: cómo se consigue. coste>0: se compra con renombre; si no, lo da un rango, un logro o el cofre */
const UNIFORMES={
 base:{n:'El de siempre',d:'Los colores propios de cada capitán.',coste:0},
 contramaestre:{n:'Chaquetón de contramaestre',d:'Lana azul marino, botones de latón.',coste:50,map:{'#a8323e':'#2a3a5a','#8f2a36':'#1e2a44','#2b3a7a':'#3a3030','#1a2350':'#2a2222'}},
 selva:{n:'Camuflaje de Verdemar',d:'Para abordajes en lunas selváticas.',coste:70,map:{'#a8323e':'#3a6a3a','#8f2a36':'#2a4a2a','#2b3a7a':'#5a4030','#1a2350':'#3a2a20'}},
 almirante:{n:'Gala de almirante',d:'Blanco impoluto. Robado, claro.',de:'Rango de capitán: Comodoro.',map:{'#a8323e':'#dfe4ee','#8f2a36':'#aab0c0','#2b3a7a':'#2a3a7a','#1a2350':'#1a2350'}},
 ojorojo:{n:'Librea de Ojo Rojo',d:'Negro y sangre, como su flota.',de:'Logro: vencer a Ojo Rojo.',map:{'#a8323e':'#1e1a22','#8f2a36':'#141016','#2b3a7a':'#8a1a24','#1a2350':'#5a1018'}},
 vacio:{n:'Manto del vacío',d:'Tejido que parece tragarse la luz.',de:'Cofre de botín de oro.',map:{'#a8323e':'#3a2a5a','#8f2a36':'#261a40','#2b3a7a':'#1a1a2a','#1a2350':'#10101a'}},
 leyenda:{n:'Casaca de leyenda',d:'Bordada en oro. Solo para los que lo han visto todo.',de:'Rango de capitán: Leyenda del vacío.',map:{'#a8323e':'#c8a040','#8f2a36':'#9a7820','#2b3a7a':'#2a2230','#1a2350':'#1a1420'}}
};
/* sombreros: se ponen en lugar de la gorra del capitán. P(f): sus piezas, en las coordenadas del dibujo base
   (capitanes-arte.js: la cabeza va de x 14.1 a 20.8 y empieza en y 3.3). No valen para los capitanes con tocado propio
   (Okoro, Zhe y Vantor) ni salen en las cinemáticas. Los tres primeros diseños son provisionales. */
const SOMBREROS={
 base:{n:'El de siempre',d:'La gorra o el tocado propio de cada capitán.',coste:0},
 tricornio:{n:'Tricornio de corsario',d:'Tres picos y ribete dorado.',coste:60,P:f=>[
  ['p',[13.6,4.6,21.4,4.6,20.6,1.7,17.5,.6,14.4,1.7],'#3a2a26',{m:'cuero',g:'tri',s:1}],
  ['p',[12,4.9,16.2,3.3,23.8,4.5,22.9,6,13,6],'#2a1e1c',{m:'cuero',g:'triAla',s:1}],
  pxl(12.6,5.6,22.8,5.5,'#f2c14e',.8),pxl(13,5,16.2,3.6,'#f2c14e',.8),pxl(16.4,3.6,23.2,4.6,'#f2c14e',.6),pxl(14.8,1.9,17.4,1,'#3a2a26',1),pxr(18.34,2.34,.66,.66,'#f2c14e',1)]},
 panuelo:{n:'Pañuelo de abordaje',d:'Rojo, anudado a un lado.',coste:40,P:f=>[
  ['p',[14,5.6,14.5,3.5,17.4,2.8,20.3,3.5,20.9,5.7,17.4,5.1],'#b02a3a',{m:'tela',g:'pan',s:.8}],
  ['p',[13,4.8,14.5,4.5,14.3,6.3],'#b02a3a',{g:'nudo'}],['l',13.6,5.8,12.7,8.6+f*.4,.9,'#b02a3a',{g:'cola'}],
  pxl(14.2,5.3,20.7,5.4,'#b02a3a',.05),pxl(14.9,3.7,17.3,3.1,'#b02a3a',1),pxr(16,4,.33,.33,'#f4f0e8',1),pxr(18,3.67,.33,.33,'#f4f0e8',1),pxr(19.34,4.67,.33,.33,'#f4f0e8',1)]},
 gorro:{n:'Gorro de guardia',d:'Lana gruesa para las guardias frías.',coste:40,P:f=>[
  ['p',[14,5.6,14.4,3.1,17.4,1.9,20.4,3.1,20.9,5.6],'#3a5a6a',{m:'tela',g:'gor',s:.8}],
  ['r',13.9,4.5,7.1,1.4,'#2a4450',{m:'tela',g:'gorV',rr:.4,s:.8}],
  ...[0,1,2,3,4].map(i=>pxl(14.8+i*1.3,4.6,14.8+i*1.3,5.8,'#2a4450',.05)),pxl(15,3,17.3,2.2,'#3a5a6a',1),pxr(17,1.5,.8,.6,'#3a5a6a',1)]}
};
const PINTURAS={
 base:{n:'Casco de fábrica',d:'La pintura con la que salió del astillero.',coste:0},
 herrumbre:{n:'Herrumbre',d:'Óxido honrado de mil saltos.',coste:40,c:['#5a2e1c','#8a4a2a','#b06a3a']},
 hielo:{n:'Escarcha',d:'Azul pálido de las rutas heladas.',coste:60,c:['#4a6a84','#8aa8c0','#c8dcea']},
 selva:{n:'Verdemar',d:'Verde apagado, difícil de ver entre asteroides.',coste:60,c:['#2a3a22','#4a6a3a','#7a9a5a']},
 sangreoro:{n:'Sangre y oro',d:'Los colores de la vieja Hermandad.',de:'Rango de capitán: Corsario.',c:['#5a141c','#9a2a34','#d0a848']},
 calavera:{n:'Calavera',d:'Hueso y hollín. Que sepan quién llega.',de:'Logro: 100 combates ganados.',c:['#1e1c1c','#5a5450','#d8d0c0']},
 vacio:{n:'Vacío profundo',d:'Violeta casi negro.',de:'Cofre de botín de hierro u oro.',c:['#1e1830','#3a2c54','#5a4a7a']},
 victoriosa:{n:'La victoriosa',d:'Marfil y oro para quien venció al final.',de:'Logro: ganar una partida.',c:['#8a6a2a','#c8b070','#f0ecdf']}
};
const cosmTiene=id=>id.endsWith(':base')||(LEG.cosm||[]).includes(id);
const uniformeAct=()=>UNIFORMES[LEG.uniforme]&&cosmTiene('u:'+LEG.uniforme)?LEG.uniforme:'base';
const pinturaAct=()=>PINTURAS[LEG.pintura]&&cosmTiene('p:'+LEG.pintura)?LEG.pintura:'base';
const sombreroAct=()=>SOMBREROS[LEG.sombrero]&&cosmTiene('s:'+LEG.sombrero)?LEG.sombrero:'base';
/* tablas y campo del legado de cada tipo de cosmético: u uniforme, p pintura, s sombrero */
const COSM_T={u:UNIFORMES,p:PINTURAS,s:SOMBREROS},COSM_C={u:'uniforme',p:'pintura',s:'sombrero'},cosmAct=t=>({u:uniformeAct,p:pinturaAct,s:sombreroAct})[t]();
/* mapa de colores del capitán con el uniforme puesto (el pelo no cambia) */
const mapaCap=(id,uni)=>{const u=UNIFORMES[uni||uniformeAct()];return{...CAPITANES[id].map,...(u&&u.map||{})}};
const desbloquearCosm=id=>{LEG.cosm=LEG.cosm||[];if(LEG.cosm.includes(id))return false;LEG.cosm.push(id);return true};

/* pintura: los colores del casco (los de más superficie) se reparten por luminosidad entre los 3 tonos */
const _cascos={};
const lumHex=h=>{const n=parseInt(h.slice(1),16);return(.3*(n>>16)+.59*(n>>8&255)+.11*(n&255))/255};
const mezcla=(a,b,t)=>{const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=s=>Math.round((A>>s&255)*(1-t)+(B>>s&255)*t);return'#'+((1<<24)+(f(16)<<16)+(f(8)<<8)+f(0)).toString(16).slice(1)};
function coloresCasco(d){if(_cascos[d.id])return _cascos[d.id];const A={};let tot=0;
 for(const q of d.P()){const o=q[q.length-1];if(o&&typeof o==='object'&&o.glow)continue;let a=0,c;
  if(q[0]==='r'){a=q[3]*q[4];c=q[5]}else if(q[0]==='e'){a=Math.PI*q[3]*q[4];c=q[5]}
  else if(q[0]==='p'){const s=q[1];for(let i=0;i<s.length;i+=2){const j=(i+2)%s.length;a+=s[i]*s[j+1]-s[j]*s[i+1]}a=Math.abs(a)/2;c=q[2]}else continue;
  if(typeof c!=='string'||c[0]!=='#'||c.length!==7||c===ENG)continue;A[c]=(A[c]||0)+a;tot+=a}
 return _cascos[d.id]=Object.entries(A).filter(([c,a])=>a>tot*.025&&lumHex(c)>.1).sort((x,y)=>y[1]-x[1]).slice(0,7).map(e=>e[0])}
function mapaPintura(d,pin){const p=PINTURAS[pin];if(!p||!p.c)return null;const cs=coloresCasco(d),L=cs.map(lumHex),lo=Math.min(...L),hi=Math.max(...L),M={};
 cs.forEach((c,i)=>{const t=hi>lo?(L[i]-lo)/(hi-lo):.5;M[c]=t<.5?mezcla(p.c[0],p.c[1],t*2):mezcla(p.c[1],p.c[2],(t-.5)*2)});return M}
/* prims del casco del jugador con su pintura (los que no son del jugador no pasan por aquí) */
const pintarCasco=(P,d,pin)=>{const M=mapaPintura(d,pin===undefined?pinturaAct():pin);return M?RE(P,M):P};

/* taquilla del legado: va al final de la pestaña «Desbloqueos y taquilla» */
function htmlTaquilla(){
 const muestraCap=u=>{const id=P&&P.cap?P.cap.id:'varo';return im(retratoCap(id,72,u),6.4)};
 const muestraNave=p=>{const d=SHIPS.find(s=>s.id===(P&&P.nave?P.nave.id:'ballena'))||SHIPS[0],c=raster(...tamNave(d),shipP({canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},d,undefined,p)),k=Math.max(c.width,c.height)*2;return im(big(c,k,k),6.4)};
  /* cada sombrero se enseña suelto y en grande; el «de siempre» es la gorra del capitán de la partida (o la de Varo, si lleva tocado propio) */
 const capS=P&&P.cap&&puedeSombrero(P.cap.id)?P.cap.id:'varo',muestraSomb=s=>{const A=arteSombrero(s,capS),[x0,y0,x1,y1]=cajaPiezas(A);return im(big(raster(Math.ceil(x1-x0),Math.ceil(y1-y0),SOB(T(A,-x0,-y0))),72),6.4)};
 const carta=(tipo,id,o,img)=>{const k=tipo+':'+id,t=cosmTiene(k),puesto=cosmAct(tipo)===id;
  return`<div class="carta${puesto?' on':''}${t?'':' bloq'}">${img}<b class="au">${o.n}</b><span class="nota">${o.d}</span>${
   puesto?'<span class="tag vd">PUESTO</span>':t?`<button class="sec" data-a="poner" data-v="${k}">Ponérselo</button>`:o.coste?`<button data-a="cosm" data-v="${k}" ${LEG.renombre<o.coste?'disabled':''}>${o.coste} renombre</button>`:`<span class="tag">${o.de}</span>`}</div>`};
 return`<span class="nota">Lo que te pongas se verá en todas tus partidas. Lo que no está a la venta se gana con rangos, logros y cofres de botín.</span>
 <h3 style="margin:.6cqw 0">Uniformes</h3><div class="grid g4">${Object.entries(UNIFORMES).map(([id,o])=>carta('u',id,o,muestraCap(id))).join('')}</div>
 <h3 style="margin:.6cqw 0">Sombreros</h3><span class="nota">Sustituyen a la gorra del capitán. Okoro, Zhe y Vantor llevan su propio tocado y no lo cambian.</span><div class="grid g4">${Object.entries(SOMBREROS).map(([id,o])=>carta('s',id,o,muestraSomb(id))).join('')}</div>
 <h3 style="margin:.6cqw 0">Pinturas de nave</h3><div class="grid g4">${Object.entries(PINTURAS).map(([id,o])=>carta('p',id,o,muestraNave(id))).join('')}</div>`}
const accionesTaquilla=volver=>({
 cosm:k=>{const[t,id]=k.split(':'),o=(COSM_T[t]||{})[id];if(!o||!o.coste||cosmTiene(k)||LEG.renombre<o.coste)return;LEG.renombre-=o.coste;desbloquearCosm(k);LEG[COSM_C[t]]=id;guardarLegado();alCambiarCosm(t);sfx('compra');volver()},
 poner:k=>{const[t,id]=k.split(':');if(!COSM_T[t]||!cosmTiene(k))return;LEG[COSM_C[t]]=id;guardarLegado();alCambiarCosm(t);sfx('click');volver()}});
/* con una partida en marcha, el capitán se vuelve a pintar con lo que lleve puesto */
function alCambiarCosm(t){if(t!=='p'&&P&&P.cap&&spr.cap)registrarCap(P.cap.id)}
