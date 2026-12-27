/* La Sombra del Leviatán: el lector de cómic. Las cinemáticas se leen: cada viñeta es un momento de las películas (cine-*.js), encuadrado
   y pasado a tinta. Qué momento, qué encuadre, qué frase y quién la dice está escrito a mano en comic-guion.js.
   Las viñetas salen de una en una, con sus bocadillos, y cada página espera a que la pases. Sin voces: el texto lo dice todo.
   Tocar, espacio o Intro: siguiente viñeta o página. Flecha izquierda: página anterior. «Saltar» o Esc: se acaba.
   Lo llama el reproductor de cine-a1.js con las piezas de la película ya preparadas (K). */
const CMC_X0=8,CMC_X1=632,CMC_Y0=8,CMC_Y1=336,CMC_G=6;/* debajo de la página queda una tira para «Saltar» y las marcas */
/* rejillas por número de viñetas, para cuando la partida quita o añade alguna. [alto, [anchos]] por fila */
const CMC_REJ={1:[[1,[1]]],2:[[1,[1,1]]],3:[[1,[1]],[1,[1,1]]],4:[[1,[4,5]],[1,[5,4]]],5:[[1,[1,1]],[1,[1,1,1]]]};
/* de una rejilla a los polígonos, con las calles en diagonal */
function cmcRejilla(G,n){const P=[],suma=L=>L.reduce((a,b)=>a+b,0),ta=suma(G.map(f=>f[0])),AL=CMC_Y1-CMC_Y0,AN=CMC_X1-CMC_X0;let y=CMC_Y0,ya=[CMC_Y0,CMC_Y0];
 G.forEach(([al,W2],i)=>{y+=AL*al/ta;const fin=i===G.length-1,s=(n+i)%2?9:-9,yb=fin?[CMC_Y1,CMC_Y1]:[y+s-CMC_G/2,y-s-CMC_G/2],en=(q,X)=>q[0]+(q[1]-q[0])*(X-CMC_X0)/AN,ta2=suma(W2),in0=G.length===1?24:11;let x=CMC_X0,xa=[CMC_X0,CMC_X0];
  W2.forEach((w,j)=>{x+=AN*w/ta2;const ult=j===W2.length-1,c=(n+i+j)%2?in0:-in0,xb=ult?[CMC_X1,CMC_X1]:[x+c-CMC_G/2,x-c-CMC_G/2];P.push([xa[0],en(ya,xa[0]),xb[0],en(ya,xb[0]),xb[1],en(yb,xb[1]),xa[1],en(yb,xa[1])]);xa=[xb[0]+CMC_G,xb[1]+CMC_G]});ya=[yb[0]+CMC_G,yb[1]+CMC_G]});return P}
const cmcId=(peli,p)=>{const m=p.n.match(/^([A-F]\d) (P\d+\w?)/);return m?m[1]+' '+m[2]:peli+' '+((p.n.match(/P\d+/)||[''])[0])};
/* una frase larga se puede repartir entre viñetas: se corta en punto, interrogación, exclamación o puntos suspensivos seguidos de mayúscula */
const cmcFrases=t=>t.split(/(?<=[.!?…»”])\s+(?=[A-ZÁÉÍÓÚÑ¿¡«“])/);
/* Zhe no habla hasta que recupera la voz en el Velo: mientras, lo suyo va escrito en su pizarra */
const cmcMuda=K=>K.cap==='zhe'&&!(K.opc&&K.opc.voz)&&!((typeof LEG!=='undefined'&&LEG.arcos||{}).zhe||{}).voz;
/* reparte la película en páginas según su guion. Lo que el guion no nombra y lleva texto entra detrás de lo suyo: nada se queda sin contar */
function cmcPaginas(K){const POR=new Map(),ID=new Map();for(const p of K.LISTA){let k=cmcId(K.peli,p);while(POR.has(k))k+='+';/* dos planos con el mismo número (variantes de la partida): el segundo lleva un + */POR.set(k,p);ID.set(p,k)}
 const TXT=new Map([...POR].map(([k,p])=>[k,p.voces.filter(v=>!(v[3]&&v[3].sub===0)).map(v=>({q:v[2],F:cmcFrases(K.textoDe(v[0])||''),t:v[1]})).filter(l=>l.F[0])])),HECHO=new Set(CMC_OMITE),PG=[],muda=cmcMuda(K),HABLA=/^(D2 P04|E2 P03|E5)/;
 const pid=q=>/^[A-F]\d /.test(q)?q:K.peli.slice(0,2)+' '+q,tiene=t=>K.LISTA.some(p=>p.n.includes(t));
 /* '0' toda la frase · '0:1' solo la segunda oración · '0:1-2' de la segunda a la tercera · 'P04.0:1' de otro plano */
 const linea=(q,propio)=>{const m=String(q).match(/^(?:(.+)\.)?(\d+)(?::(\d+)(?:-(\d+))?)?$/),k=m[1]?pid(m[1]):propio,l=(TXT.get(k)||[])[+m[2]];if(!l)return null;const a=m[3]!=null?+m[3]:0,b=m[3]!=null?+(m[4]??m[3]):l.F.length-1;for(let i=a;i<=b;i++)HECHO.add(k+'.'+m[2]+'.'+i);const x=l.F.slice(a,b+1).join(' ');return x?{q:l.q,x,tiza:muda&&l.q==='cap'&&!HABLA.test(k)}:null};
 const nueva=(A,p,k)=>{const V=[];for(const t of[].concat(A.tx||[]))V.push({q:'voz',x:t,anade:1});for(const q of A.v||[]){const l=linea(q,k);if(l)V.push(l)}
  /* el diario de Zhe sin voz no es una frase de la película: está escrito en la pizarra */
  if(A.papel&&!V.length&&typeof EPILOGOS!=='undefined'){const n=(K.opc&&K.opc.fin)??(((LEG.arcos||{})[K.cap]||{}).fin||0),x=(EPILOGOS[K.cap]||[])[n-1];if(x)V.push({q:'cap',x})}return{p,t:A.t??p.dur*.62,A,V,k}};
 const G=CMC_GUION[K.peli]||[];for(const[g,...L]of typeof G==='function'?G(tiene):G){const U=L.filter(A=>POR.has(pid(A.p))&&!(A.pluma&&muda)).map(A=>nueva(A,POR.get(pid(A.p)),pid(A.p))).filter(v=>!v.A.v||v.V.length);if(U.length)PG.push({U,g:Array.isArray(g)?(U.length===L.length?g:null):g[U.length]})}
 K.LISTA.forEach((p,ix)=>{const k=ID.get(p),falta=[];(TXT.get(k)||[]).forEach((l,i)=>{const F=l.F.filter((_,j)=>!HECHO.has(k+'.'+i+'.'+j));if(F.length)falta.push({q:l.q,x:F.join(' '),t:l.t})});if(!falta.length)return;const ya=PG.flatMap(q=>q.U).filter(v=>v.k===k);if(ya.length){ya[ya.length-1].V.push(...falta);return}
  const ant=K.LISTA.slice(0,ix).map(q=>ID.get(q));let d=-1;PG.forEach((q,i)=>{if(q.U.some(v=>ant.includes(v.k)))d=i});PG.splice(d+1,0,{U:falta.map(l=>({p,t:Math.min(p.dur-.1,l.t+.9),A:{},V:[l],k})),g:null})});
 const ANT={},CUAL={};return PG.map(({U,g},i)=>{const T=cmcRejilla(g||CMC_REJ[Math.min(5,U.length)],i);return U.map((v,j)=>{const a=ANT[v.k]||0;ANT[v.k]=v.t;const otro=PG.flatMap(q=>q.U).filter(q=>q.k===v.k);const n0=CUAL[v.k]=(CUAL[v.k]??-1)+1;/* qué número hace entre las viñetas de su plano: con eso la busca la partitura */return{...v,n0,pol:T[j],ini:Math.min(a,v.t),ult:otro[otro.length-1]===v}})})}
const cmcCaja=p=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<p.length;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);b=Math.min(b,p[i+1]);d=Math.max(d,p[i+1])}return[a,b,c-a,d-b]};
/* el trozo que mira la viñeta: centro f (de 0 a 1) y acercamiento z */
function cmcEncuadre(FW,FH,w,h,A){const esc=Math.max(w/FW,h/FH)*(A.z||1.02),vw=w/esc,vh=h/esc,f=A.f||[.5,.5];return{x:limT(f[0]*FW-vw/2,0,FW-vw),y:limT(f[1]*FH-vh/2,0,FH-vh),vw,vh}}
/* «LA RUTA DEL LEVIATÁN» → «La ruta del Leviatán» */
const CMC_NP=/\b(leviatán|enjambre|velo|arca|almirante|anciano|archivo|carta del vacío|ecos|i{1,3}|iv|comprador|frontera|colonias caídas|bancos de niebla|antesala)\b/gi;
const cmcFrase=t=>t===t.toUpperCase()?t.split(' · ').map(q=>aFrase(q.trim()).replace(CMC_NP,m=>/^(i{1,3}|iv)$/i.test(m)?m.toUpperCase():/^carta/i.test(m)?'Carta del Vacío':m[0].toUpperCase()+m.slice(1).toLowerCase())).join(' · '):t;
/* la página del diario (o la pizarra de Zhe), dibujada para escribir encima */
function cmcPapel(w,h,tiza){const[c,g]=cv2(w,h),q=(a,b,l,al,col)=>{g.fillStyle=col;g.fillRect(a,b,l,al)};q(0,0,w,h,tiza?'#4a3020':'#5a3c26');for(let i=0;i<46;i++)q(h2r(i,3)*w,h2r(i,7)*h,20+h2r(i,9)*70,1,tiza?'#5f4029':'#6d4a2f');
 const x=w*.09,y=h*.07,an=w*.82,al=h*.86;q(x+5,y+6,an,al,'#0009');q(x-2,y-2,an+4,al+4,'#050409');if(tiza){q(x,y,an,al,'#8a5c38');q(x+7,y+7,an-14,al-14,'#050409');q(x+9,y+9,an-18,al-18,'#1d2a2a');for(let i=0;i<26;i++){g.globalAlpha=.05;q(x+12+h2r(i,1)*(an-90),y+12+h2r(i,2)*(al-30),60,2,'#fff')}g.globalAlpha=1;return c}
 q(x,y,an,al,'#f1e7c9');for(let j=0;j<al;j+=2)for(let i=0;i<16;i+=2)if(punto(i*2,j*2)<.5-i/34)q(x+i,y+j,2,2,'#cdbd92');for(let i=0;y+34+i*15<y+al-8;i++)q(x+20,y+34+i*15,an-34,.67,'#c9b98f');q(x+17,y,.9,al,'#d8552e88');letraT&&(g.font='11px "Jersey 10"',g.fillStyle='#8a7858',g.fillText('Diario de a bordo',x+24,y+20));return c}
/* pinta una viñeta: el plano en su momento, encuadrado y a tinta */
async function cmcVineta(K,v){const p=v.p,A=v.A;if(!p._pre){p._pre=1;try{p.pre&&await p.pre()}catch(e){console.error('recursos',p.n,e)}}
 const{F,f,FW,FH}=K;f.setTransform(R,0,0,R,0,0);f.globalAlpha=1;f.globalCompositeOperation='source-over';f.filter='none';f.save();K.alarma.on=0;K.callado(1);
 /* los rótulos que la película escribe letra a letra se recogen aparte y salen después como título de cómic */
 const TX=[],ft=f.fillText;f.fillText=(t,x,y)=>{TX.push([String(t),x,y,parseFloat((f.font.match(/([\d.]+)px/)||[0,8])[1]),f.globalAlpha])};const dib=()=>{try{p.dib(v.t)}catch(e){console.error(p.n,e)}};dib();delete f.fillText;const gr=TX.filter((q,i)=>q[3]>=20&&!TX.some((o,j)=>j<i&&o[0]===q[0]&&o[3]===q[3]&&Math.abs(o[1]-q[1])<5&&Math.abs(o[2]-q[2])<5));if(TX.length&&!gr.length&&!A.tit){f.setTransform(R,0,0,R,0,0);f.globalAlpha=1;dib()}
 if(A.tit)v.tit=A.tit;else if(gr.length&&A.tit!==0){const F2=new Map();for(const q of gr){const k=Math.round(q[2]/8);F2.set(k,[...(F2.get(k)||[]),q])}const lin=[...F2.entries()].sort((a,b)=>a[0]-b[0]).map(([,l])=>l.sort((a,b)=>a[1]-b[1]).map(q=>q[0]).join('').trim().replace(/ +/g,' ')),junta=t=>/^(\S {1,3})+\S$/.test(t)?t.replace(/ {2,}/g,'_').replace(/ /g,'').replace(/_/g,' '):t,peq=[...new Set(TX.filter(q=>q[3]<20).map(q=>junta(q[0])))];v.tit=[cmcFrase(lin.join(' ')),peq.map(cmcFrase).join('\n')]}
 K.callado(0);f.restore();K.alarma.on=0;
 const[bx,by,bw,bh]=cmcCaja(v.pol),E=v.E=cmcEncuadre(FW,FH,bw,bh,A);v.caja=[bx,by,bw,bh];
 if(A.papel)v.im=cmcPapel(bw,bh,cmcMuda(K));
 else if(!A.losa){const s=document.createElement('canvas');s.width=Math.ceil(bw*R);s.height=Math.ceil(bh*R);const g=s.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';const r=F._r||R;_di.call(g,F,E.x*r,E.y*r,E.vw*r,E.vh*r,0,0,s.width,s.height);v.im=entintaVineta(s,{neg:A.n??.15,luz:A.luz,sat:A.sat,bor:1.2,b:A.li||20})}
 const suyo=q=>q[0]>=v.ini-.01&&(v.ult||q[0]<=v.t+.4);v.son=(p.son||[]).filter(suyo);v.ton=(p.ton||[]).filter(suyo);if(A.oye){const o=K.LISTA.find(q=>q.n.includes(A.oye));if(o){v.son=[...(o.son||[]),...v.son];v.ton=[...(o.ton||[]),...v.ton]}}v.lista=1}
/* el reproductor. K: piezas de la película · devuelve los nombres de los planos */
let CALLADO_CMC=0;/* las comprobaciones automáticas lo ponen a 1 */
function leeComic(K){window.CMC_LISTO=0;const{c,x,JU}=K,PG=cmcPaginas(K),capa=document.createElement('div');capa.className='cmc';JU.appendChild(capa);
 let pag=0,vin=-1,vivo=1,anim=null,tm=0,fase='carga',raf=0,puestos=[];const base=document.createElement('canvas');base.width=W*R;base.height=H*R;const b=base.getContext('2d');b.setTransform(R,0,0,R,0,0);
 const pie=document.createElement('div');pie.className='cmc-pie';capa.appendChild(pie);const zona=document.createElement('div');zona.className='cmc-txt';capa.appendChild(zona);
 const mar=document.createElement('div');mar.className='cmc-mar';capa.appendChild(mar);const marcas=()=>{mar.innerHTML=PG.map((_,i)=>`<i${i<=pag?' class="on"':''}></i>`).join('')};
 const fin=salt=>{if(!vivo)return;vivo=0;clearTimeout(tm);cancelAnimationFrame(raf);removeEventListener('keydown',tecla,true);removeEventListener('resize',coloca);capa.remove();K.cerrar(salt===true)};
 /* se preparan en orden, una cada vez, sin parar la página */
 const cola=PG.flat();(async()=>{for(const v of cola){if(!vivo)return;try{await cmcVineta(K,v)}catch(e){console.error('viñeta',v.p.n,e);v.lista=1}if(fase==='carga')intenta();await new Promise(r=>setTimeout(r,anim?90:12))}window.CMC_LISTO=1})();
 const cartel=()=>{x.setTransform(R,0,0,R,0,0);x.fillStyle='#050409';x.fillRect(0,0,W,H);const n=PG[pag]?PG[pag].filter(v=>v.lista).length:0,m=PG[pag]?PG[pag].length:1;for(let i=0;i<m;i++){figT(x,[W/2-m*11+i*22+5,H/2-7,W/2-m*11+i*22+20,H/2-7,W/2-m*11+i*22+15,H/2+7,W/2-m*11+i*22,H/2+7]);x.fillStyle=i<n?acentoDe()[0]:'#2b2438';x.fill()}};
 const limpia=()=>{zona.innerHTML='<svg class="cmc-col" viewBox="0 0 640 360" preserveAspectRatio="none" aria-hidden="true"></svg>';puestos=[]};
 const intenta=()=>{if(PG[pag].every(v=>v.lista)){fase='lee';marcas();b.fillStyle='#050409';b.fillRect(0,0,W,H);limpia();vin=-1;sigue()}else cartel()};
 const dibV=(g,v,k)=>{const[bx,by,bw,bh]=v.caja;g.save();figT(g,v.pol);g.clip();if(v.A.losa){losaT(g,v.pol,acentoDe());rayasT(g,bx+bw*.5,by+bh*.5,40,Math.min(bw,bh)*.62,Math.max(bw,bh),acentoDe()[1],7,0,1.4)}if(v.im){const z=1+(1-k)*.12;g.drawImage(v.im,0,0,v.im.width,v.im.height,bx-(z-1)*bw/2,by-(z-1)*bh/2,bw*z,bh*z)}g.restore();/* un filo: sin él, las viñetas oscuras se pierden en el negro de la página */figT(g,v.pol);g.strokeStyle='#5d5478';g.lineWidth=1;g.stroke()};
 /* de un punto de la película (0 a 1) a la página */
 const aPag=(v,q)=>{const[bx,by,bw,bh]=v.caja,E=v.E;return[bx+(q[0]*K.FW-E.x)/E.vw*bw,by+(q[1]*K.FH-E.y)/E.vh*bh]};
 const rotulo=(g,v,k)=>{const[bx,by,bw,bh]=v.caja;if(v.tit&&k>0){const tp=v.A.tp||[.5,.38],an=v.A.ta||.86,[tam,L]=encajaT(g,v.tit[0],bw*an,v.A.th||Math.min(104,bh*(v.A.losa?.42:.5)),3),al=tam*.74,cy=by+bh*tp[1]-(L.length-1)*al/2+tam*.2,X=bx+bw*tp[0],e=k<1?1.6-.6*k:1;g.save();g.globalAlpha=Math.min(1,k*3);L.forEach((l,i)=>tituloT(g,l,X,cy+i*al,tam,{ali:'center',giro:-.05,e,borde:tam*.12,som:v.A.losa?'#050409':acentoDe()[0]}));if(v.tit[1]){const t2=Math.max(11,Math.min(17,tam*.26)),D=v.tit[1].split('\n').flatMap(q=>lineasT(g,q,t2,bw*an)),y=v.A.losa?cy-tam*.86:cy+(L.length-1)*al+tam*.36+t2*.5;D.forEach((l,i)=>letraT(g,l,X,y+i*t2*1.1,t2,'#ffffff'))}g.restore()}
  if(!v.A.rot)return;const[t,rx,ry,rz]=v.A.rot,s=rotuloT(t,Math.round(Math.min(64,bw*.17,bh*.36)*(rz||1))),e=k<1?1.7-.7*k:1;g.save();g.translate(bx+bw*rx,by+bh*ry);g.rotate(-.13);g.globalAlpha=k;g.drawImage(s,-s.width*e/2,-s.height*e/2,s.width*e,s.height*e);g.restore()};
 /* los textos de una viñeta: cartela del narrador, bocadillo (sale de la boca de quien habla) y nombre de quien aparece por primera vez */
 const texto=v=>{const A=v.A,M=A.m?(Array.isArray(A.m[0])?A.m:[A.m]):[];let hab=0;const pon=(cl,l,ret)=>{const d=document.createElement('div');d.className='cmc-b '+cl;if(l.nom){const n=document.createElement('span');n.className='nom';n.textContent=l.nom;d.appendChild(n)}const t=document.createElement('p');t.textContent=l.x;d.appendChild(t);d.style.animationDelay=ret+'s';zona.appendChild(d);puestos.push({d,v,...l,ret,cl})};
  v.V.forEach((l,i)=>{const narra=l.q==='voz'||!l.q,q=K.QUIEN[l.q]||['',''],diario=A.papel&&!narra,hb=!narra&&!diario,ant=puestos.filter(o=>o.cl!=='et').pop(),mismo=ant&&ant.q===l.q&&ant.v!==v;pon(diario?'diario'+(cmcMuda(K)?' tiza':''):narra?'narra':'globo'+(l.tiza?' tiza':''),{q:l.q,x:l.x,/* si sigue hablando el mismo de la viñeta anterior, no se repite su nombre */nom:hb&&!mismo?q[0].split(' · ')[0]:'',m:hb?M[hab++]||null:null,b:[].concat(A.b||[])[i],lado:[].concat(A.l||[])[i]},.1+i*.45)});
  (A.et||[]).forEach(e=>{const d=document.createElement('div');d.className='cmc-et';d.textContent=e[0];d.style.animationDelay='.25s';zona.appendChild(d);puestos.push({d,v,et:e,cl:'et'})});coloca()};
 /* cada texto se oye al aparecer: cartela del narrador, bocadillo, o bocadillo de grito */
 const suenaTexto=v=>{for(const q of puestos)if(q.v===v&&q.cl!=='et')setTimeout(()=>{if(vivo&&!CALLADO_CMC)sfx(q.cl.startsWith('globo')?/^¡|!$/.test(q.x||'')?'bocadilloGrito':'bocadillo':'cartela')},q.ret*1000)};
 const cruce=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
 /* mide cada texto y le busca el mejor sitio de su viñeta: sin salirse, sin tapar la cara de quien habla ni lo que importa (ev), sin pisar a otro
    y en orden de lectura. Se rehace al cambiar el tamaño de la ventana */
 const coloca=()=>{const kz=640/(zona.clientWidth||640),svg=zona.querySelector('svg');let col='';const OC=new Map();
  for(const q of[...puestos].sort((a,b)=>(a.cl==='et')-(b.cl==='et'))){const v=q.v,A=v.A,P=v.pol,xi=Math.max(P[0],P[6])+6,xd=Math.min(P[2],P[4])-6,yi=Math.max(P[1],P[3])+6,yd=Math.min(P[5],P[7])-6,d=q.d,an=xd-xi,oc=OC.get(v)||[];OC.set(v,oc);
   if(q.cl==='et'){const[X,Y]=aPag(v,q.et.slice(1)),w=d.offsetWidth*kz,h=d.offsetHeight*kz;d.style.left=limT(X-w/2,xi,xd-w)/6.4+'%';d.style.top=limT(Y-h/2,yi,yd-h)/3.6+'%';continue}
   const papel=q.cl.startsWith('diario');if(papel){const[bx,by,bw,bh]=v.caja;d.style.left=(bx+bw*.17)/6.4+'%';d.style.top=(by+bh*.2)/3.6+'%';d.style.width=bw*.68/6.4+'%';continue}
   const tope=Math.min(A.an||(q.cl==='narra'?300:262),an);d.style.maxWidth=tope/6.4+'%';let w=d.offsetWidth*kz;const h=d.offsetHeight*kz,no=q.nom?8:0,esc=K.FW*v.caja[2]/v.E.vw,ci=o=>{const c=aPag(v,o),r=(o[2]||.03)*esc;return[c[0]-r,c[1]-r*1.35,c[0]+r,c[1]+r*.75]};w=Math.min(w,an);
   const Mq=q.m?aPag(v,q.m):null,rc=Mq?(q.m[2]||.03)*esc:0,cara=Mq?[Mq[0]-rc,Mq[1]-rc*1.9,Mq[0]+rc,Mq[1]+rc*.55]:null,cuerpo=Mq?[Mq[0]-rc*1.2,Mq[1]+rc*.5,Mq[0]+rc*1.2,yd]:null,EV=(A.ev||[]).map(ci),ro=A.rot?[v.caja[0]+v.caja[2]*(A.rot[1]-.16),v.caja[1]+v.caja[3]*(A.rot[2]-.15),v.caja[0]+v.caja[2]*(A.rot[1]+.16),v.caja[1]+v.caja[3]*(A.rot[2]+.15)]:null;
   const XS=q.lado==='i'?[xi]:q.lado==='d'?[xd-w]:q.lado==='c'?[(xi+xd-w)/2]:[xi,xd-w,(xi+xd-w)/2,...(Mq?[.15,.35,.5,.65,.85].map(f=>Mq[0]-w*f):[]),...(Mq?[Mq[0]+rc+7,Mq[0]-rc-7-w]:[])],ya=yi+no,yb=Math.max(ya,yd-h),YS=q.b==='a'?[ya]:q.b==='b'?[yb]:[ya,yb,...oc.map(o=>o[3]+no+4)];let me=null;
   for(const y0 of YS)for(const x0 of XS){const X=limT(x0,xi,Math.max(xi,xd-w)),y=limT(y0,ya,yb),c=[X,y-no,X+w,y+h],ar=w*(h+no);let p=0;for(const o of oc)p+=cruce([c[0]-3,c[1]-3,c[2]+3,c[3]+3],o)/ar*4000+(c[1]<o[1]-2||c[1]<o[3]-4&&c[0]<o[0]?160:0);
    if(cara)p+=cruce(c,cara)/ar*1600+cruce(c,cuerpo)/ar*150+Math.hypot(limT(Mq[0],c[0],c[2])-Mq[0],limT(Mq[1],c[1],c[3])-Mq[1])*.55;for(const e of EV)p+=cruce(c,e)/ar*900;if(ro)p+=cruce(c,ro)/ar*700;p+=(y>ya+2?Mq?42:10:0)+(X-xi)*(Mq?.01:.035);if(!me||p<me[0]-.01)me=[p,X,y]}
   const[,X,y]=me;oc.push([X,y-no,X+w,y+h]);d.style.left=X/6.4+'%';d.style.top=y/3.6+'%';
   if(Mq){/* el pico sale por el lado que mira a la boca, corto, y se queda antes de llegar a la cara */const enc=Mq[1]>y+h-1,deb=Mq[1]<y+1,n1=v=>v.toFixed(1),tz=q.cl.includes('tiza');let a,b2,tx,ty;
    if(enc||deb){const s=enc?1:-1,X2=limT(Mq[0]+(Mq[0]<X+w/2?7:-7),X+13,X+w-13),Y2=enc?y+h-2.6:y+2.6,dy=Math.abs(Mq[1]-Y2)||1,L=limT(dy-(enc?rc*1.7:rc*.7),12,27);a=[X2-5.5,Y2];b2=[X2+5.5,Y2];/* si el pico sale por donde va el nombre, el nombre se cambia de lado */d.classList.toggle('nd',!!(deb&&no&&X2-8<X+8+d.firstChild.offsetWidth*kz));ty=Y2+s*L;tx=X2+limT((Mq[0]-X2)*L/dy,-15,15)}
    else{const s=Mq[0]>X+w/2?1:-1,X2=s>0?X+w-2.6:X+2.6,Y2=limT(Mq[1],y+9,y+h-9),dx=Math.abs(Mq[0]-X2)||1,L=limT(dx-rc,12,27);a=[X2,Y2-5];b2=[X2,Y2+5];tx=X2+s*L;ty=Y2+limT((Mq[1]-Y2)*L/dx,-10,10)}
    col+=`<g style="animation-delay:${q.ret}s"><path d="M${n1(a[0])} ${n1(a[1])}L${n1(tx)} ${n1(ty)}L${n1(b2[0])} ${n1(b2[1])}" fill="${tz?'#1d2a2a':'#fff'}" stroke="#000" stroke-width="1.8" stroke-linejoin="round"/></g>`}}
  if(svg)svg.innerHTML=col};
 addEventListener('resize',coloca);
 const pinta=()=>{raf=0;if(!vivo)return;const t=performance.now();x.setTransform(R,0,0,R,0,0);if(anim){const k=limT((t-anim.t0)/anim.d);if(anim.vuelve){/* la página se va con una mancha de tinta */_di.call(x,base,0,0,base.width,base.height,0,0,W,H);tapaT(x,k);if(k>=1){anim=null;pag++;if(pag>=PG.length){fin();return}fase='carga';intenta()}else raf=requestAnimationFrame(pinta);return}
   const e=OPC.calma?1:entraT(k);_di.call(x,base,0,0,base.width,base.height,0,0,W,H);x.save();x.globalAlpha=Math.min(1,k*4);x.translate((1-e)*anim.dx,(1-e)*anim.dy);dibV(x,anim.v,e);rotulo(x,anim.v,limT((k-.3)/.5));x.restore();if(k>=1){dibV(b,anim.v,1);rotulo(b,anim.v,1);anim=null;_di.call(x,base,0,0,base.width,base.height,0,0,W,H)}else raf=requestAnimationFrame(pinta)}};
 /* lo que tarda en salir la siguiente: lo que se tarda en leer esta */
 const largo=v=>{const q=partituraDe(v),L=largoTx(v);return q&&q.dura?Math.max(L,q.dura):L};
 const largoTx=v=>v.V.length?800+v.V.reduce((a,l)=>a+l.x.length*44,0):1400;
 const sigue=()=>{clearTimeout(tm);if(!vivo||fase!=='lee')return;const P=PG[pag];if(vin+1<P.length){vin++;const v=P[vin];anim={v,t0:performance.now(),d:OPC.calma?120:260,dx:vin%2?46:-46,dy:vin%3?14:-14};sfx('vineta');if(v.tit)setTimeout(()=>vivo&&sfx('trazo'),90);if(v.A.rot)setTimeout(()=>vivo&&sfx('salpica'),120);K.suena(v);texto(v);suenaTexto(v);pie.className='cmc-pie';if(!raf)raf=requestAnimationFrame(pinta);if(vin+1<P.length)tm=setTimeout(sigue,largo(v));else tm=setTimeout(()=>{pie.textContent=pag+1<PG.length?'Pasa la página':'Seguir';pie.className='cmc-pie on'},Math.min(1400,largo(v)*.5))}
  else{fase='pasa';pie.className='cmc-pie';marcas();limpia();sfx('pagina');anim={vuelve:1,t0:performance.now(),d:OPC.calma?120:240};if(!raf)raf=requestAnimationFrame(pinta)}};
 const atras=()=>{if(fase!=='lee'||!pag&&vin<=0)return;clearTimeout(tm);anim=null;if(vin<=0||pag&&vin===PG[pag].length-1)pag=Math.max(0,pag-1);intenta()};
 const tecla=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();fin(true)}else if([' ','Enter','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();if(!e.repeat)sigue()}else if(e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();atras()}};
 c.addEventListener('pointerdown',sigue);capa.addEventListener('pointerdown',e=>{e.preventDefault();sigue()});addEventListener('keydown',tecla,true);cartel();
 /* para las comprobaciones: cuántas páginas hay, e ir a una con todas sus viñetas puestas */
 window.CMC={PG,K,fin,get pag(){return pag},get puestos(){return puestos},pon:async n=>{clearTimeout(tm);pag=n;marcas();fase='x';anim=null;for(const v of PG[n])while(!v.lista)await new Promise(r=>setTimeout(r,30));b.fillStyle='#050409';b.fillRect(0,0,W,H);limpia();for(const v of PG[n]){dibV(b,v,1);rotulo(b,v,1);texto(v)}x.setTransform(R,0,0,R,0,0);_di.call(x,base,0,0,base.width,base.height,0,0,W,H);fase='lee';vin=PG[n].length-1}};
 return K.LISTA.map(p=>p.n)}
