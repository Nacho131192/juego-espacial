/* La Sombra del Leviatán: el guante que enseña a jugar con el dedo.
   Una mano hace el gesto encima del control (arrastrar la palanca, tocar la habilidad, elegir postura) y se va en cuanto lo hace el jugador.
   Sale solo en pantallas táctiles y sin mando:
   - en el prólogo, en el paso de moverse y en el del bruto;
   - en los consejos de combate que señalan un control (CONSJ.gesto, campana.js);
   - en los demás combates, hasta que se arrastra la palanca (LEG.dedo) y se usa la habilidad (LEG.toque) por primera vez. Con los consejos apagados, no.
   Va fuera de #juego, como las bandas, para poder pintarse encima de ellas. */
const GESTO=(()=>{
const N='#050409',Y='#ffd91a',O='#ff5a1f',MANO='M28 22a10 11 0 0 1 20 0L48 60q2-8 10-8 9 0 9 9 2-5 9-5 8 0 8 9 3-3 8-2 7 2 7 10L99 98q0 14-10 22L44 120q-8-8-14-18L11 85q-7-8 1-14 6-4 12 3l4 5Z';
/* la yema del índice está en (38,10): el dibujo se coloca para que caiga en el punto exacto */
const GUANTE=`<svg viewBox="-8 -4 132 160"><defs><pattern id="ge-tr" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3.5" cy="3.5" r="2.1" fill="#b9b2cc"/></pattern><clipPath id="ge-cl"><path d="${MANO}"/></clipPath></defs>
 <path d="M34 116l62 0 8 36-78 0Z" fill="${O}" stroke="${N}" stroke-width="7" stroke-linejoin="round"/><path d="M31 129l70 0 2 8-74 0Z" fill="${Y}"/><circle cx="90" cy="133" r="6.5" fill="${N}"/><circle cx="90" cy="133" r="3" fill="${Y}"/>
 <path d="${MANO}" fill="#fff" stroke="${N}" stroke-width="7" stroke-linejoin="round"/><g clip-path="url(#ge-cl)" fill="url(#ge-tr)"><path d="M70 50L110 50 110 130 40 130Q84 116 78 84Q74 66 70 50Z"/><path d="M41 14L48 14 48 62 41 62Z"/></g>
 <path d="M48 60l0 18M67 61l0 17M84 65l0 14M34 96q10 6 22 4" fill="none" stroke="${N}" stroke-width="4.4" stroke-linecap="round"/><path d="M33 17q4-4 8 0" fill="none" stroke="#b9b2cc" stroke-width="3" stroke-linecap="round"/></svg>`;
const D=document.createElement('div');D.id='gesto';D.style.display='none';D.setAttribute('aria-hidden','true');
D.innerHTML=`<div class="ge-pal"></div><div class="ge-pomo"></div><svg class="ge-fle" viewBox="-200 -200 400 400">${[0,90,180,270].map(g=>`<path d="M122 -20L150 0L122 20Z" transform="rotate(${g})"/>`).join('')}</svg><div class="ge-onda"></div><div class="ge-mano">${GUANTE}</div><span class="ge-cinta"></span>`;
document.body.appendChild(D);
const[pal,pomo,fle,onda,mano,cinta]=D.children,puntas=[...fle.children];
let k=null,t=0,a=0,S=null,tS=0,quieto=9,tHab=0;
const suave=v=>v<0?0:v>1?1:v*v*(3-2*v),ver=(e,v)=>{const d=v?'':'none';if(e.style.display!==d)e.style.display=d};
const caja=e=>{const r=e&&e.getClientRects().length?e.getBoundingClientRect():null;return r&&r.width?{x:r.left+r.width/2,y:r.top+r.height/2,r:Math.min(r.width,r.height)/2}:null};
/* dónde está ahora cada control: en la banda o dentro de la imagen */
function sitio(q){const J=JUEGO.getBoundingClientRect(),b=enBandas(),s=e=>document.querySelector(e);let L=null;
 if(q==='mov')L=[b?caja(s('.bn-palanca')):{x:J.left+J.width*(OPC.zurdo?.8:.2),y:J.top+J.height*.5,r:J.width*.065}];
 else if(q==='hab')L=[caja(s(b?'.bn-hab .rel':'#hhab .rel'))];
 else L=[...document.querySelectorAll(b?'.bn-post .bn-p':'#hpos button')].map(caja);
 return L.length&&L.every(Boolean)?{J,b,L,u:J.width/100}:null}
/* qué gesto toca enseñar en este momento, si toca alguno */
function cual(dt){quieto=JOY?0:quieto+dt;
 if(!TACTIL||PAD.on||escena!=='combate'||!C||!C.pl||UI.querySelector('.capa,#ficha-aviso')||GIRAR.classList.contains('on')||document.querySelector('.cine-trans,.pres-jefe'))return null;
 if(CONSJ)return CONSJ.gesto||null;
 if(C.estado!=='jugando'||C.muerte)return null;
 const pj=C.pj;
 if(pj){if(pj.fin||pj.intro>0)return null;if(pj.tramo==='j1'&&pj.paso===1)return quieto>.6?'mov':null;return pj.tramo==='j1'&&pj.paso===7&&pj.avB&&!C.habUsada?'hab':null}
 if(OPC.consejos===false)return null;
 if(!LEG.dedo)return C.t>2&&quieto>.6?'mov':null;
 /* la habilidad: cuando está llena y hay contra quién usarla. Cinco segundos y descansa diez, para no dar la lata */
 if(!LEG.toque&&C.t>5&&C.pl.hab<=0&&C.en.length){tHab+=dt;if(tHab<5)return'hab';if(tHab>15)tHab=0}
 return null}
const pon=(e,x,y,w)=>{e.style.transform=`translate(${x-w}px,${y-w}px)`;e.style.width=e.style.height=2*w+'px'};
function paso(dt){const q=cual(dt);
 if(q&&q!==k){k=q;t=0;tS=0}
 a=Math.max(0,Math.min(1,a+(q&&q===k?dt:-dt)/.18));if(!a){if(k){k=null;S=null}ver(D,0);return}
 t+=dt;if(q&&(tS-=dt)<=0){tS=.25;S=sitio(k)||S}if(!S){ver(D,0);return}
 ver(D,1);D.style.opacity=a;const{J,b,L,u}=S,g=11*u;let x,y,giro,esc=1,tx='';ver(pal,k==='mov');ver(pomo,k==='mov');ver(fle,k==='mov');
 const izq=L[0].x<J.left+J.width/2,s=k==='mov'&&!izq?-1:1;
 if(k==='mov'){const m=L[0],R=m.r,T=t%3.2,f=suave((T-.45)/.5),an=T<1.7?0:-suave((T-1.7)/.6)*1.9;/* a la derecha (zurdos), el gesto y la mano van del revés, para que quepan */x=m.x+s*Math.cos(an)*R*.95*f;y=m.y+Math.sin(an)*R*.95*f;esc=T>.3&&T<2.85?.92:1;giro=b?-8:-14;tx='Arrastra para moverte';
  pon(pal,m.x,m.y,R);pon(pomo,x,y,R*.44);/* las flechas, sin salirse de la pantalla si la banda es estrecha */pon(fle,m.x,m.y,Math.min(R*2,Math.min(m.x,innerWidth-m.x)/.79));const gr=((s<0?180-an*57.3:an*57.3)+360)%360;puntas.forEach((p,i)=>{const di=Math.abs(gr-i*90);p.setAttribute('fill',f>.4&&Math.min(di,360-di)<40?Y:'#fff')});ver(onda,0);
  mano.style.opacity=suave(T/.25)*(1-suave((T-2.9)/.3))}
 else{const V=k==='pos'?1.1:1.5,m=L[k==='pos'?(t/V|0)%L.length:0],T=t%V,le=T<.35?1-suave(T/.35):T>.5?suave((T-.5)/.4):0,o=(T-.35)/.7;x=m.x-m.r*.1-le*u*2.4;y=m.y+m.r*.15-le*u*2;esc=le<.1?.9:1;giro=izq?-8:b?-34:-30;if(k==='hab')tx='¡Toca!';
  const si=o>0&&o<1&&!OPC.calma;ver(onda,si);if(si){pon(onda,m.x,m.y,m.r*(1+o*.7));onda.style.opacity=1-o}mano.style.opacity=1}
 mano.style.width=g+'px';mano.style.transform=`translate(${x}px,${y}px) scale(${s*esc},${esc}) rotate(${giro}deg) translate(${-.348*g}px,${-.106*g}px)`;
 /* la cinta con lo que hay que hacer: dentro de la imagen, pegada al control */
 const conTx=tx&&!CONSJ;ver(cinta,conTx);if(conTx){if(cinta.textContent!==tx)cinta.textContent=tx;cinta.style.fontSize=Math.max(13,u*2.7)+'px';const m=L[0],w=cinta.offsetWidth,cx=k==='mov'?(b?(izq?J.left+1.2*u:J.right-1.2*u-w):m.x-w/2):(izq?Math.max(J.left+1.2*u,m.x+m.r+2*u):Math.min(J.right-1.2*u,m.x-m.r-1.5*u)-w),cy=k==='mov'?m.y-m.r*2.1-1.5*u:m.y-m.r-1.5*u;
  cinta.style.transform=`translate(${Math.max(J.left+u,Math.min(J.right-u-w,cx))}px,${Math.max(J.top+u,cy)}px)`}}
/* la primera vez que se usa la habilidad con el dedo, ya no hace falta enseñarla */
function usada(){if(TACTIL&&!PAD.on&&!LEG.toque){LEG.toque=1;guardarLegado()}}
return{paso,usada,get activo(){return a>0&&S?k:null},el:D,mano}})();
