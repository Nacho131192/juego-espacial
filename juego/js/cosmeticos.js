/* La Sombra del Leviatán: pinturas de nave y uniformes de capitán (taquilla del legado) */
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
 const carta=(tipo,id,o,img)=>{const k=tipo+':'+id,t=cosmTiene(k),puesto=(tipo==='u'?uniformeAct():pinturaAct())===id;
  return`<div class="carta${puesto?' on':''}${t?'':' bloq'}">${img}<b class="au">${o.n}</b><span class="nota">${o.d}</span>${
   puesto?'<span class="tag vd">PUESTO</span>':t?`<button class="sec" data-a="poner" data-v="${k}">Ponérselo</button>`:o.coste?`<button data-a="cosm" data-v="${k}" ${LEG.renombre<o.coste?'disabled':''}>${o.coste} renombre</button>`:`<span class="tag">${o.de}</span>`}</div>`};
 return`<span class="nota">Lo que te pongas se verá en todas tus partidas. Lo que no está a la venta se gana con rangos, logros y cofres de botín.</span>
 <h3 style="margin:.6cqw 0">Uniformes</h3><div class="grid g4">${Object.entries(UNIFORMES).map(([id,o])=>carta('u',id,o,muestraCap(id))).join('')}</div>
 <h3 style="margin:.6cqw 0">Pinturas de nave</h3><div class="grid g4">${Object.entries(PINTURAS).map(([id,o])=>carta('p',id,o,muestraNave(id))).join('')}</div>`}
const accionesTaquilla=volver=>({
 cosm:k=>{const[t,id]=k.split(':'),o=(t==='u'?UNIFORMES:PINTURAS)[id];if(!o||!o.coste||cosmTiene(k)||LEG.renombre<o.coste)return;LEG.renombre-=o.coste;desbloquearCosm(k);if(t==='u')LEG.uniforme=id;else LEG.pintura=id;guardarLegado();sfx('compra');volver()},
 poner:k=>{const[t,id]=k.split(':');if(!cosmTiene(k))return;if(t==='u')LEG.uniforme=id;else LEG.pintura=id;guardarLegado();sfx('click');volver()}});
