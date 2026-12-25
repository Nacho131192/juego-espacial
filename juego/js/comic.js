/* La Sombra del Leviatán: el lector de cómic. Las cinemáticas se leen: cada plano de las películas (cine-*.js) se pinta en su momento
   más expresivo, pasa por la tinta (entintaFondo) y ocupa una viñeta. Las viñetas salen de una en una, con sus bocadillos;
   cada página espera a que la pases. Sin voces: el texto lo dice todo.
   Tocar, espacio o Intro: siguiente viñeta o página. Flecha izquierda: página anterior. «Saltar» o Esc: se acaba.
   Lo llama el reproductor de cine-a1.js con las piezas de la película ya preparadas. */
const CMC_M=8,CMC_G=6;
/* plantillas de página: cada viñeta es un polígono en 640 × 360, con las calles en diagonal */
const CMC_T={
 1:[[[8,8,632,8,632,352,8,352]]],
 2:[[[8,8,632,8,632,164,8,196],[8,203,632,171,632,352,8,352]],[[8,8,372,8,300,352,8,352],[380,8,632,8,632,352,308,352]],[[8,8,322,8,250,352,8,352],[330,8,632,8,632,352,258,352]]],
 3:[[[8,8,632,8,632,168,8,192],[8,199,342,186.2,310,352,8,352],[349.6,185.9,632,175,632,352,317.6,352]],
    [[8,8,346,8,322,184,8,196],[353.6,8,632,8,632,172,329.6,183.7],[8,203,632,179,632,352,8,352]],
    [[8,8,330,8,270,352,8,352],[338,8,632,8,632,170,308,182],[306.8,189,632,177,632,352,278,352]]],
 4:[[[8,8,380,8,354,180,8,192],[387.6,8,632,8,632,170.4,361.6,179.7],[8,199,262,190.2,236,352,8,352],[269.8,189.9,632,177.4,632,352,243.8,352]],
    [[8,8,260,8,284,184,8,194],[267.4,8,632,8,632,170.6,291.6,183.7],[8,201,366,187.4,392,352,8,352],[373.4,187,632,177.6,632,352,399.4,352]]]};
/* onomatopeyas de los golpes que se ven */
const CMC_R={explosion:'¡Bum!',explosionG:'¡Bruuum!',golpeM:'¡Crac!',golpeB:'¡Pum!',canon:'¡Bang!',tajo:'¡Zas!',fx_cristal_rompe:'¡Cras!',fx_arpon_clava:'¡Tchac!',alarma:'¡Uuuh!'};
/* ajustes a mano. Clave: película y plano. t: segundo (o varios) que se pinta · f: [x, y] de 0 a 1, hacia dónde mira el encuadre · z: acercamiento ·
   b: 'a' arriba o 'b' abajo, dónde va el texto · rot: onomatopeya (0, ninguna) · tit: [título, línea pequeña] · losa: sin dibujo, solo la mancha de color · no: el plano no sale · sola: ocupa una página */
const CMC_AJ={
 'A1 P01':{losa:1,tit:['La huida de Puerto Garfio','Prólogo'],rot:0},
 'A2 P06':{sola:1},'A3 P10':{sola:1},'B1 P08':{sola:1},'C1 P07':{sola:1},'D1 P08':{sola:1},'E1 P08':{sola:1},'E3 P03':{sola:1},'E3 P04':{t:3},'E3 P05':{no:1},'F4 P01':{sola:1},'F4 P02':{sola:1},'E5 P03':{sola:1}};
const cmcId=(peli,p)=>{const m=p.n.match(/^([A-F]\d) (P\d+\w?)/);return m?m[1]+' '+m[2]:peli+' '+((p.n.match(/P\d+/)||[''])[0])};
/* los momentos de una película: un plano con varias frases separadas da varias viñetas */
function cmcMomentos(K){const M=[];for(const p of K.LISTA){const A=CMC_AJ[cmcId(K.peli,p)]||{};if(A.no)continue;const V=p.voces.filter(v=>!(v[3]&&v[3].sub===0)).map(v=>({t:v[1],q:v[2],x:K.textoDe(v[0])})).filter(v=>v.x),G=[];
  for(const v of V){const g=G[G.length-1];if(g&&g.length<2&&v.t-g[g.length-1].t<2.6)g.push(v);else G.push([v])}
  const T=A.t!=null?[].concat(A.t):null,n=Math.max(1,G.length,T?T.length:0);let ant=0;
  for(let i=0;i<n;i++){const g=G[i]||[],t=T&&T[i]!=null?T[i]:g.length?Math.min(p.dur-.1,g[g.length-1].t+.9):p.dur*.62;M.push({p,t,V:g,A,i,ini:ant,ult:i===n-1});ant=t}}
 return M}
/* reparte los momentos en páginas de tres o cuatro viñetas; las que van solas, solas */
function cmcPaginas(M){const P=[];let r=[];const vacia=()=>{let n=r.length;if(!n)return;let k=0;while(n>0){const q=n<=4&&n!==0?n:n===5?3:n===6?3:n===9?3:4;P.push(r.slice(k,k+q));k+=q;n-=q}r=[]};for(const m of M){if(m.A.sola){vacia();P.push([m])}else r.push(m)}vacia();
 return P.map((v,i)=>{const T=CMC_T[v.length];return v.map((m,k)=>({...m,pol:T[(i*7+(i>>1))%T.length][k]}))})}
/* debajo de la página queda una tira para «Saltar», las marcas de página y «Pasa la página» */
for(const k in CMC_T)for(const T of CMC_T[k])for(const p of T)for(let i=1;i<p.length;i+=2)p[i]=+(8+(p[i]-8)*328/344).toFixed(1);
const cmcCaja=p=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<p.length;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);b=Math.min(b,p[i+1]);d=Math.max(d,p[i+1])}return[a,b,c-a,d-b]};
/* dónde está lo que importa de un fotograma: bordes y luz, en una rejilla pequeña */
let CMC_E=null;function cmcFoco(F,FW,FH,w,h,z,f){const N=128,Q=Math.round(N*FH/FW);if(!CMC_E){CMC_E=document.createElement('canvas');CMC_E.width=N;CMC_E.height=Q}const g=CMC_E.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';_di.call(g,F,0,0,F.width*(F._r||1),F.height*(F._r||1),0,0,N,Q);
 const d=g.getImageData(0,0,N,Q).data,L=new Float32Array(N*Q);for(let i=0;i<N*Q;i++)L[i]=(d[i*4]*.34+d[i*4+1]*.5+d[i*4+2]*.24)/255;const E=new Float32Array((N+1)*(Q+1));
 for(let j=0;j<Q;j++){let s=0;for(let i=0;i<N;i++){const n=j*N+i,e=i&&j&&i<N-1&&j<Q-1?Math.min(.5,Math.abs(L[n+1]-L[n-1])+Math.abs(L[n+N]-L[n-N])):0;s+=e+L[n]*.12;E[(j+1)*(N+1)+i+1]=E[j*(N+1)+i+1]+s}}
 const S=(a,b,c,e)=>E[e*(N+1)+c]-E[b*(N+1)+c]-E[e*(N+1)+a]+E[b*(N+1)+a],esc=Math.max(w/FW,h/FH)*(z||1),vw=w/esc,vh=h/esc,cw=Math.min(N,Math.round(vw/FW*N)),ch=Math.min(Q,Math.round(vh/FH*Q));let mx=0,my=0;
 if(f){mx=limT(f[0]*FW-vw/2,0,FW-vw);my=limT(f[1]*FH-vh/2,0,FH-vh)}else{let m=-1;for(let y=0;y<=Q-ch;y+=2)for(let x=0;x<=N-cw;x+=2){const c=1-.35*Math.abs((x+cw/2)/N-.5)-.25*Math.abs((y+ch/2)/Q-.5),v=S(x,y,x+cw,y+ch)*c;if(v>m){m=v;mx=x/N*FW;my=y/Q*FH}}mx=Math.min(mx,FW-vw);my=Math.min(my,FH-vh)}
 /* ¿queda más hueco arriba o abajo? ahí va el texto */
 const x0=Math.round(mx/FW*N),y0=Math.round(my/FH*Q),t=Math.max(2,Math.round(ch*.3)),arr=S(x0,y0,Math.min(N,x0+cw),y0+t),aba=S(x0,Math.max(0,y0+ch-t),Math.min(N,x0+cw),Math.min(Q,y0+ch));return{x:mx,y:my,vw,vh,arriba:arr<=aba*1.25}}
/* «LA RUTA DEL LEVIATÁN» → «La ruta del Leviatán» */
const CMC_NP=/\b(leviatán|enjambre|velo|arca|almirante|carta del vacío|ecos|i{1,3}|iv|comprador|frontera|colonias caídas|bancos de niebla|antesala)\b/gi;
const cmcFrase=t=>t===t.toUpperCase()?t.split(' · ').map(q=>aFrase(q.trim()).replace(CMC_NP,m=>/^(i{1,3}|iv)$/i.test(m)?m.toUpperCase():/^carta/i.test(m)?'Carta del Vacío':m[0].toUpperCase()+m.slice(1).toLowerCase())).join(' · '):t;
/* pinta una viñeta: el plano en su momento, encuadrado y a tinta */
async function cmcVineta(K,v){const p=v.p;if(!p._pre){p._pre=1;try{p.pre&&await p.pre()}catch(e){console.error('recursos',p.n,e)}}
 const{F,f,FW,FH}=K;f.setTransform(R,0,0,R,0,0);f.globalAlpha=1;f.globalCompositeOperation='source-over';f.filter='none';f.save();K.alarma.on=0;K.callado(1);
 /* los rótulos que la película escribe letra a letra se recogen aparte y salen después como título de cómic */
 const TX=[],ft=f.fillText;f.fillText=(t,x,y)=>{TX.push([String(t),x,y,parseFloat((f.font.match(/([\d.]+)px/)||[0,8])[1]),f.globalAlpha])};const dib=()=>{try{p.dib(v.t)}catch(e){console.error(p.n,e)}};dib();delete f.fillText;const gr=TX.filter((q,i)=>q[3]>=20&&!TX.some((o,j)=>j<i&&o[0]===q[0]&&o[3]===q[3]&&Math.abs(o[1]-q[1])<5&&Math.abs(o[2]-q[2])<5));if(TX.length&&!gr.length){f.setTransform(R,0,0,R,0,0);f.globalAlpha=1;dib()}
 if(gr.length&&!v.A.tit){const F2=new Map();for(const q of gr){const k=Math.round(q[2]/8);F2.set(k,[...(F2.get(k)||[]),q])}const lin=[...F2.entries()].sort((a,b)=>a[0]-b[0]).map(([,l])=>l.sort((a,b)=>a[1]-b[1]).map(q=>q[0]).join('').trim().replace(/ +/g,' ')),junta=t=>/^(\S {1,3})+\S$/.test(t)?t.replace(/ {2,}/g,'_').replace(/ /g,'').replace(/_/g,' '):t,peq=[...new Set(TX.filter(q=>q[3]<20).map(q=>junta(q[0])))];v.tit=[cmcFrase(lin.join(' ')),peq.map(cmcFrase).join('. ').replace(/\.\./g,'.')]}else if(v.A.tit)v.tit=v.A.tit;
 K.callado(0);f.restore();v.alarma=K.alarma.on;K.alarma.on=0;
 const[bx,by,bw,bh]=cmcCaja(v.pol),A=v.A,E=cmcFoco(F,FW,FH,bw,bh,A.z||1.06,Array.isArray(A.f&&A.f[0])?A.f[v.i]:A.f),Wp=Math.ceil(bw*R),Hp=Math.ceil(bh*R),s=document.createElement('canvas');s.width=Wp;s.height=Hp;const g=s.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';const r=F._r||R;_di.call(g,F,E.x*r,E.y*r,E.vw*r,E.vh*r,0,0,Wp,Hp);
 if(A.losa)v.im=null;else v.im=entintaFondo(s,{g:1.2,b:.1,s:1.35,neg:.12,medio:A.m||.33,bor:2,linea:1,fino:1});v.caja=[bx,by,bw,bh];v.arriba=A.b?A.b==='a':E.arriba;
 const son=(p.son||[]).filter(q=>q[0]>=v.ini-.01&&(v.ult||q[0]<=v.t+.4));v.son=son;v.ton=(p.ton||[]).filter(q=>q[0]>=v.ini-.01&&(v.ult||q[0]<=v.t+.4));const o=son.find(q=>CMC_R[q[1]]&&Math.abs(q[0]-v.t)<1.3);v.rot=A.rot!=null?A.rot:v.tit?'':o?CMC_R[o[1]]:v.alarma&&!v.V.length?CMC_R.alarma:'';v.lista=1}
/* el reproductor. K: piezas de la película · devuelve los nombres de los planos */
function leeComic(K){const{c,x,JU}=K,PG=cmcPaginas(cmcMomentos(K)),capa=document.createElement('div');capa.className='cmc';JU.appendChild(capa);
 let pag=0,vin=-1,vivo=1,anim=null,espera=0,tm=0,fase='carga',raf=0;const base=document.createElement('canvas');base.width=W*R;base.height=H*R;const b=base.getContext('2d');b.setTransform(R,0,0,R,0,0);
 const pie=document.createElement('div');pie.className='cmc-pie';capa.appendChild(pie);const zona=document.createElement('div');zona.className='cmc-txt';capa.appendChild(zona);
 const mar=document.createElement('div');mar.className='cmc-mar';capa.appendChild(mar);const marcas=()=>{mar.innerHTML=PG.map((_,i)=>`<i${i<=pag?' class="on"':''}></i>`).join('')};
 const fin=salt=>{if(!vivo)return;vivo=0;clearTimeout(tm);cancelAnimationFrame(raf);removeEventListener('keydown',tecla,true);capa.remove();K.cerrar(salt===true)};
 /* se preparan en orden, una cada vez, sin parar la página */
 const cola=PG.flat();let hechas=0;(async()=>{for(const v of cola){if(!vivo)return;try{await cmcVineta(K,v)}catch(e){console.error('viñeta',v.p.n,e);v.lista=1}hechas++;if(fase==='carga')intenta();await new Promise(r=>setTimeout(r,anim?90:12))}window.CMC_LISTO=1})();
 const cartel=()=>{x.setTransform(R,0,0,R,0,0);x.fillStyle='#050409';x.fillRect(0,0,W,H);const n=PG[pag]?PG[pag].filter(v=>v.lista).length:0,m=PG[pag]?PG[pag].length:1;for(let i=0;i<m;i++){figT(x,[W/2-m*11+i*22+5,H/2-7,W/2-m*11+i*22+20,H/2-7,W/2-m*11+i*22+15,H/2+7,W/2-m*11+i*22,H/2+7]);x.fillStyle=i<n?acentoDe()[0]:'#2b2438';x.fill()}};
 const intenta=()=>{if(PG[pag].every(v=>v.lista)){fase='lee';marcas();b.fillStyle='#050409';b.fillRect(0,0,W,H);zona.innerHTML='';vin=-1;sigue()}else cartel()};
 const dibV=(g,v,k)=>{const[bx,by,bw,bh]=v.caja;g.save();figT(g,v.pol);g.clip();if(v.A.losa){losaT(g,v.pol,acentoDe());rayasT(g,bx+bw*.5,by+bh*.5,40,Math.min(bw,bh)*.62,Math.max(bw,bh),acentoDe()[1],7,0,1.4)}if(v.im){const z=1+(1-k)*.12;g.drawImage(v.im,0,0,v.im.width,v.im.height,bx-(z-1)*bw/2,by-(z-1)*bh/2,bw*z,bh*z)}g.restore()};
 const rotulo=(g,v,k)=>{if(v.tit&&k>0){const[bx,by,bw,bh]=v.caja,[tam,L]=encajaT(g,v.tit[0],bw*.86,Math.min(104,bh*.5),3),al=tam*.74,cy=by+bh*(v.V.length||bh<300?.56:.6)-(L.length-1)*al/2+tam*.2,e=k<1?1.6-.6*k:1;g.save();g.globalAlpha=Math.min(1,k*3);L.forEach((l,i)=>tituloT(g,l,bx+bw/2,cy+i*al,tam,{ali:'center',giro:-.05,e,borde:tam*.12,som:v.A.losa?'#050409':acentoDe()[0]}));if(v.tit[1]){const t2=Math.max(11,Math.min(17,tam*.26)),D=lineasT(g,v.tit[1],t2,bw*.86),y=v.A.losa?cy-tam*.86:cy+(L.length-1)*al+tam*.36+t2*.5;D.forEach((l,i)=>letraT(g,l,bx+bw/2,y+i*t2*1.1,t2,'#ffffff'))}g.restore()}if(!v.rot)return;const[bx,by,bw,bh]=v.caja,s=rotuloT(v.rot,Math.round(Math.min(64,bw*.17,bh*.42))),e=k<1?1.7-.7*k:1,X=bx+bw*(v.arriba?.68:.7),Y=by+bh*(v.arriba&&v.V.length?.74:.3);g.save();g.translate(X,Y);g.rotate(-.13);g.globalAlpha=k;g.drawImage(s,-s.width*e/2,-s.height*e/2,s.width*e,s.height*e);g.restore()};
 const texto=v=>{const[bx,by,bw,bh]=v.caja,dos=v.V.length>1;v.V.forEach((l,i)=>{const narra=l.q==='voz'||!l.q,q=K.QUIEN[l.q]||['',''],d=document.createElement('div'),arr=dos?i===0:v.arriba,der=dos?i===1:!narra&&(PG[pag].indexOf(v)%2===1),in0=v.pol,N=in0.length,izq=arr?in0[0]:in0[N-2],drc=arr?in0[2]:in0[4],yb=arr?in0[der?3:1]:in0[der?5:N-1];d.className='cmc-b'+(narra?' narra':' globo')+(arr?' arr':' aba')+(der?' der':' izq');
   const px=X=>X/W*100+'%',py=Y=>Y/H*100+'%';if(der)d.style.right=px(W-drc+9);else d.style.left=px(izq+9);if(arr)d.style.top=py(yb+(narra?7:q[0]?16:9));else d.style.bottom=py(H-yb+(narra?7:11));d.style.maxWidth=px(Math.min(narra?290:270,(drc-izq)*(dos?.72:.86)));
   if(!narra&&q[0]){const n=document.createElement('span');n.className='nom';n.textContent=q[0].split(' · ')[0];d.appendChild(n)}const t=document.createElement('p');t.textContent=l.x;d.appendChild(t);d.style.animationDelay=.1+i*.5+'s';zona.appendChild(d)})};
 const pinta=()=>{raf=0;if(!vivo)return;const t=performance.now();x.setTransform(R,0,0,R,0,0);if(anim){const k=limT((t-anim.t0)/anim.d);if(anim.vuelve){/* la página se va con una mancha de tinta */_di.call(x,base,0,0,base.width,base.height,0,0,W,H);tapaT(x,k);if(k>=1){anim=null;pag++;if(pag>=PG.length){fin();return}fase='carga';intenta()}else raf=requestAnimationFrame(pinta);return}
   const e=OPC.calma?1:entraT(k);_di.call(x,base,0,0,base.width,base.height,0,0,W,H);x.save();x.globalAlpha=Math.min(1,k*4);x.translate((1-e)*anim.dx,(1-e)*anim.dy);dibV(x,anim.v,e);rotulo(x,anim.v,limT((k-.3)/.5));x.restore();if(k>=1){dibV(b,anim.v,1);rotulo(b,anim.v,1);anim=null;_di.call(x,base,0,0,base.width,base.height,0,0,W,H)}else raf=requestAnimationFrame(pinta)}};
 const largo=v=>v.V.length?900+v.V.reduce((a,l)=>a+l.x.length*46,0):1500;
 const sigue=()=>{clearTimeout(tm);if(!vivo||fase!=='lee')return;const P=PG[pag];if(vin+1<P.length){vin++;const v=P[vin];anim={v,t0:performance.now(),d:OPC.calma?120:260,dx:vin%2?46:-46,dy:vin%3?14:-14};K.suena(v);texto(v);pie.className='cmc-pie';if(!raf)raf=requestAnimationFrame(pinta);if(vin+1<P.length)tm=setTimeout(sigue,largo(v));else tm=setTimeout(()=>{pie.textContent=pag+1<PG.length?'Pasa la página':'Seguir';pie.className='cmc-pie on'},Math.min(1400,largo(v)*.5))}
  else{fase='pasa';pie.className='cmc-pie';marcas();zona.innerHTML='';sfx('click');anim={vuelve:1,t0:performance.now(),d:OPC.calma?120:240};if(!raf)raf=requestAnimationFrame(pinta)}};
 const atras=()=>{if(fase!=='lee'||!pag&&vin<=0)return;clearTimeout(tm);anim=null;if(vin<=0||pag&&vin===PG[pag].length-1)pag=Math.max(0,pag-1);intenta()};
 const tecla=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();fin(true)}else if([' ','Enter','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();if(!e.repeat)sigue()}else if(e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();atras()}};
 c.addEventListener('pointerdown',sigue);capa.addEventListener('pointerdown',e=>{e.preventDefault();sigue()});addEventListener('keydown',tecla,true);cartel();
 /* para las comprobaciones: cuántas páginas hay, e ir a una con todas sus viñetas puestas */
 window.CMC={PG,fin,get pag(){return pag},pon:async n=>{clearTimeout(tm);pag=n;marcas();fase='x';anim=null;for(const v of PG[n])while(!v.lista)await new Promise(r=>setTimeout(r,30));b.fillStyle='#050409';b.fillRect(0,0,W,H);zona.innerHTML='';for(const v of PG[n]){dibV(b,v,1);rotulo(b,v,1);texto(v)}x.setTransform(R,0,0,R,0,0);_di.call(x,base,0,0,base.width,base.height,0,0,W,H);fase='lee';vin=PG[n].length-1}};
 return K.LISTA.map(p=>p.n)}
