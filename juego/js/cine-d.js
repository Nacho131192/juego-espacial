/* La Sombra del Leviatán: cinemáticas de «El corazón del Velo» · D1 «La llave rota», D2 «Lo que guardamos» (final cálido)
   y D3 «Lo que es tuyo» (final frío).
   Usan el motor de cine-base.js, el reproductor de cine-a1.js y el puente del carguero de cine-a2a3.js:
   cinematicaPeli('d1', cb), cinematicaPeli('d2', cb) y cinematicaPeli('d3', cb). Guion: docs/guion/04-velo.md.
   Colores de la campaña: azul hielo, violeta de cristal y niebla blanca. La luz de la carta es azul (el Reflejo).
   D1 cambia con la partida: sale un plano por cada fragmento que ya llevas. D2 tiene tres versiones del plano del primer
   portador: con Varo, con Zhe y con los demás; Varo y Zhe dicen una frase más si ya viste el capítulo 3 de su historia.
   En la página de pruebas se fuerzan con ?eco=1&zumbido=1&vis=3. */
(()=>{
const{FW,FH,cl,lerp,ease,azar,h2,ruido,fbm,rampa,q,Lam,figura,tinte,figTinte,sn,pisa}=CINE,{puente,comunes}=CINE.X;
const AZU='110,160,255',CIA='125,220,247',VIO='184,168,232';
const CAR={2:'v',4:'b',5:'f',1:'n',6:'n'};
const PENTA=[784,880,1047,1175,1319,1568,1760,2093];
const PALE={b:['#1c3c9a','#3c6ce0','#dce6ff'],v:['#1c7a3a','#3cc46a','#dcffe4'],f:['#2a7c8c','#6ac8d4','#f0ffff']};
const HUECO=[176,26,468,18,548,146,452,262,196,256,104,142];
const PAN_I=[62,56,160,176],PAN_D=[418,56,160,176];
/* encuadres del Archivo: [ox,oy,escala]. arc: el Archivero; cap y capI: el capitán bajo los anillos; panI y panD: una estantería; suelo: a ras de suelo */
const VIS={ancha:[0,0,1],arc:[160,34,2],cap:[160,109,2],capI:[102,109,2],panI:[-30,104,2],panD:[345,104,2],suelo:[150,109,2]};

/* ================= decorados ================= */
/* el Velo visto desde fuera: un muro de niebla que ocupa el horizonte. A la izquierda queda el vacío */
const muro=()=>{const L=new Lam(FW,FH),rp=rampa('#a4c0dc');
 L.rect(0,0,FW,FH,(X,Y,i,j)=>{const b=230+(fbm(X*.003+1,Y*.011)-.5)*240+(fbm(X*.03,Y*.03+2)-.5)*40,k=(X-b)/110;if(k<=0)return null;if(k<1&&!dith(i>>1,j>>1,k*k))return null;
  const v=fbm(X*.009,Y*.013+5),w=fbm(X*.03+3,Y*.04);return q(rp,.44+(v-.5)*.5+(w-.5)*.16+Math.min(.26,k*.05),i,j)});
 return{im:L.fin()}};
/* dentro de la niebla: agujas de cristal del tamaño de torres, que salen de arriba y de abajo. osc: de noche, con la niebla cerrada */
const bosque=(sd=1,osc=0)=>{const L=new Lam(FW,FH),rp=rampa(osc?'#56628a':'#9ab6d6'),rnd=azar(sd*13+5),P=[],DD=[],tips=[];
 const nie=(X,Y,i,j,ex=0)=>q(rp,.5+(fbm(X*.008+sd,Y*.012)-.5)*.44+(fbm(X*.035,Y*.04+sd)-.5)*.14-(Y/FH-.5)*.16+ex,i,j);
 L.rect(0,0,FW,FH,(X,Y,i,j)=>nie(X,Y,i,j));
 const TON=osc?[['#5a6694','#4c5884'],['#48569a','#3a4684'],['#3a48a0','#2c3880'],['#5a4aa8','#463a8a']]:[['#9db4d4','#8ea6c8'],['#7a94c8','#6680b4'],['#5a74c0','#4a5ea4'],['#8a80d0','#6e64b4']];
 const N=26;for(let n=0;n<N;n++){const d=n/N,x=16+rnd()*608,arr=rnd()<.4,h=40+d*120+rnd()*40,w=4+d*11+rnd()*3,yb=arr?-4:FH+4,s=arr?1:-1,yt=yb+s*h,[c1,c2]=TON[d<.34?0:d<.67?1:rnd()<.3?3:2];
  P.push(['p',[x-w,yb,x-w*.35,yb+s*h*.78,x,yt,x+w*.4,yb+s*h*.72,x+w,yb],c1],['p',[x,yb,x,yt,x+w*.4,yb+s*h*.72,x+w,yb],c2]);DD.push(['l',x-w*.35,yb+s*h*.78,x,yt,.5,'#e8fbff',.9]);tips.push([x,yt,d,arr])}
 L.piezas([...P,...DT(DD)]);
 /* jirones de niebla por delante de las agujas, más espesos arriba y abajo */
 L.zona(0,0,FW,FH,(X,Y,i,j)=>{const m=fbm(X*.012+sd*2,Y*.02+7)-.7+Math.abs(Y-FH/2)/FH*.7;return m>0&&dith(i>>1,j>>1,Math.min(1,m*3.4))?nie(X,Y,i,j,.06):null});
 if(osc)L.luz([[320,140,330,.6,[150,170,255]]],.4,{ap:1});
 return{im:L.fin(),tips}};
/* una cara de cristal enorme, a un palmo del ventanal. El hueco del centro se deja sin pintar: ahí va el reflejo */
const caraCristal=()=>{const L=new Lam(FW,FH),r1=rampa('#3a4a8a'),r2=rampa('#5a4a9a'),P=[];
 L.rect(0,0,FW,FH,(X,Y,i,j)=>{if(pip(X,Y,HUECO))return null;const a=Math.atan2(Y-140,X-326),s=Math.floor((a+3.1416)/6.2832*9),v=h2(s,3);return q(s%2?r1:r2,.3+v*.3+(fbm(X*.02,Y*.02)-.5)*.2-Math.hypot(X-326,Y-140)/1400,i,j)});
 for(let k=0;k<HUECO.length;k+=2){const x=HUECO[k],y=HUECO[k+1],x2=HUECO[(k+2)%12],y2=HUECO[(k+3)%12];P.push(['l',x,y,326+(x-326)*3,140+(y-140)*3,1.2,'#8aa4e0'],['l',x,y,x2,y2,2,'#c8e4ff'])}
 L.piezas(P);L.luz([[326,140,330,.7,[150,170,255]]],.4,{ap:1});return{im:L.fin()}};
/* el centro del Archivo: estanterías de cristal que suben hasta perderse y, en medio, el hueco del Archivero.
   roto: después del combate; el violeta ha ganado al azul y varias estanterías están reventadas */
const archivo=(roto,V=[0,0,1])=>{const[ox,oy,e]=V,L=new Lam(FW,FH),rC=rampa(roto?'#4a3a86':'#3a5a9a'),rF=rampa(roto?'#1c1634':'#16203c'),rN=rampa('#0a0c1c'),yS=228,cols=[],porC=[];
 for(let c=0;c<10;c++){const x=32+c*64;if(Math.abs(x-320)<70)continue;const o={x,alto:roto&&h2(c,9)>.45?60+h2(c,4)*110:0};cols.push(o);porC[c]=o}
 /* V=[ox,oy,e]: la misma sala vista más de cerca. Cada punto se calcula en las coordenadas del plano general, así que no es una ampliación */
 L.rect(0,0,FW,FH,(Xs,Ys,i,j)=>{const X=ox+Xs/e,Y=oy+Ys/e;if(Y>yS){const d=(Y-yS)/50;return q(rF,.44-d*.14+(fbm(X*.02,Y*.3)-.5)*.14+(Math.abs(((X+32)%64)-32)<22?.1*(1-d):0),i,j)}
  const c=Math.floor(X/64),u=X-(32+c*64),col=porC[c];
  if(!col||Math.abs(u)>22)return q(rN,.3+(fbm(X*.02,Y*.02)-.5)*.3,i,j);
  if(col.alto&&Y<yS-col.alto+(ruido(X*.3,c)-.5)*18)return q(rN,.3,i,j);
  const fy=Y%22,cu=Math.floor((u+22)/5.5),hh=h2(cu+c*31,Math.floor(Y/22));
  let t=.3+hh*.34-(yS-Y)/520;if(fy<1.6)t=.12;else if(fy<3)t+=.2;if(Math.abs(u)>20.4)t=.62;if(((u+22)%5.5)<.6)t-=.12;if(hh>.9)t+=.3;
  /* de cerca se ven los lomos: un glifo grabado en cada tablilla y el grano del cristal */
  if(e>1){const lu=(u+22)%5.5;if(fy>9&&fy<10.2&&lu>1.6&&lu<4.2)t+=.16;else if(fy>12.4&&fy<13.2&&lu>2.2&&lu<3.6&&hh>.4)t+=.12;t+=(ruido(X*2.3,Y*2.3)-.5)*.07}
  return q(rC,t,i,j)});
 L.sdeg(0,(0-oy)*e,FW,50*e,'arr',.9).sdeg(0,(yS-oy)*e,FW,8*e,'arr',.8);
 L.luz([[(320-ox)*e,(112-oy)*e,290*e,.85,[150,180,255]]],roto?.3:.38,{ap:1});return{im:L.fin(),cols,ySuelo:yS,suelo:242,c:[320,108]}};

/* ================= lo común a las tres películas ================= */
function comunesD(K){const{f,A,nec,fg,suma,halo,nota}=K;
 /* una nota de cristal: un tono limpio con su octava, de cola larga */
 const cri=(fr,at=0,vol=.05,dur=1.6)=>{nota(fr,at,dur,vol,'sine');nota(fr*2.01,at,dur*.6,vol*.4,'sine')};
 /* una esquirla (un fragmento). pal: b azul (Reflejo), v verde (Zumbido), f frío (Eco) */
 const esq=(x,y,rot,k=1,pal='b',al=1)=>{f.save();f.globalAlpha=al;f.translate(x,y);f.rotate(rot);f.scale(k,k);const C=PALE[pal];for(const[c,p]of[['#0f0e16',[0,-7,3.4,0,0,7,-2.4,0]],[C[1],[0,-6,2.4,0,0,6,-1.6,0]],[C[2],[0,-6,.5,0,0,6,-1.6,0]]]){f.fillStyle=c;f.beginPath();f.moveTo(p[0],p[1]);for(let i=2;i<8;i+=2)f.lineTo(p[i],p[i+1]);f.fill()}f.restore()};
 /* el Archivero: un núcleo de luz dentro de tres anillos de cristal grabados con glifos. Se pinta en cada cuadro para que los anillos giren.
    o: {alin: 0 girando … 1 parados y alineados, nuc: brillo del núcleo, rotos: [anillos partidos], abre: 0..1 el anillo de dentro se abre por abajo, al} */
 const AN=[[34,18,'#8ab8d0','#6a98b8',.5],[26,14,'#6ad0f0','#9aa8d8',-.7],[18,10,'#a8e0f4','#8ab8d0',1]];
 const arch=(cx,cy,sc,t,o={})=>{const al=o.alin||0,rot=o.rotos||[],nu=o.nuc??1;f.save();if(o.al!=null)f.globalAlpha=o.al;
  f.fillStyle='rgba(18,24,48,.6)';f.beginPath();f.ellipse(cx,cy,44*sc,38*sc,0,0,6.283);f.fill();
  AN.forEach(([r,n,c1,c2,v],i)=>{const g=lerp(t*v*.5,0,al)+i*.3*(1-al),br=rot.includes(i);
   if(!br){f.strokeStyle='#0f0e16';f.lineWidth=Math.max(1.6,sc*1.3);f.beginPath();f.ellipse(cx,cy,r*1.2*sc,r*sc,0,0,6.283);f.stroke();f.strokeStyle=c2;f.lineWidth=Math.max(1,sc*.7);f.beginPath();f.ellipse(cx,cy,r*1.2*sc,r*sc,0,0,6.283);f.stroke()}
   for(let k=0;k<n;k++){if(br&&h2(k,i+5)<.4)continue;const a=k/n*6.283+g;if(o.abre&&i===2&&Math.abs(((a-1.571)%6.283+9.4248)%6.283-3.1416)<o.abre*.95)continue;
    let x=cx+Math.cos(a)*r*1.2*sc,y=cy+Math.sin(a)*r*sc;if(br){x+=(h2(k,i)-.5)*30*sc+Math.sin(t*.6+k)*3;y+=(h2(k,i+2)-.3)*26*sc+Math.cos(t*.5+k)*3}
    const w=(i?3.8:4.4)*sc*.9,h=(i?4.8:5.6)*sc*.9;f.fillStyle='#0f0e16';f.fillRect(sn(x-w/2-.67),sn(y-h/2-.67),w+1.34,h+1.34);f.fillStyle=c1;f.fillRect(sn(x-w/2),sn(y-h/2),w,h);f.fillStyle='#e8fbff';f.fillRect(sn(x-w/2),sn(y-h/2),w,.67);
    if(k%3===0){f.fillStyle=br?'#4a5a8a':'#7ddcf7';f.fillRect(sn(x-sc*.25),sn(y-h*.25),sc*.5,h*.5)}}});
  for(let k=0;k<6;k++){const a=k/6*6.283+t*.4,x=cx+Math.cos(a)*11*sc,y=cy+Math.sin(a)*10*sc;f.fillStyle=k%2?'#a8e0f4':'#8ab8d0';f.beginPath();f.moveTo(x+Math.cos(a)*5*sc,y+Math.sin(a)*5*sc);f.lineTo(x+Math.cos(a+1.6)*1.8*sc,y+Math.sin(a+1.6)*1.8*sc);f.lineTo(x-Math.cos(a)*1.5*sc,y-Math.sin(a)*1.5*sc);f.lineTo(x+Math.cos(a-1.6)*1.8*sc,y+Math.sin(a-1.6)*1.8*sc);f.fill()}
  f.fillStyle='#5a6aa8';f.beginPath();f.ellipse(cx,cy,10*sc,9*sc,0,0,6.283);f.fill();
  f.fillStyle=`rgba(125,220,247,${nu})`;f.beginPath();f.ellipse(cx,cy,7*sc,6.4*sc,0,0,6.283);f.fill();f.fillStyle=`rgba(255,255,255,${nu})`;f.beginPath();f.ellipse(cx,cy,3.6*sc,3.2*sc,0,0,6.283);f.fill();
  f.restore();if(nu>0)suma(()=>halo(cx,cy,60*sc*(.6+.4*nu),`rgba(${CIA},${.5*nu*(o.al??1)})`))};
 /* siluetas de quienes llevaron la carta. v: la del primero (el contorno de Varo); p: la del otro */
 const sil=(quien,k)=>nec('sil'+quien+'@'+k,()=>[0,1].map(n=>figTinte(figura(SOB(quien==='v'?capArte2('varo',n,'base','base'):sinPieza(ENE_PIR(n),'arma')),FIG2[0],FIG2[1],k,FIG2[2]),'#070c26',.95)));
 /* una estantería encendida, como una ventana de luz. fn pinta dentro, recortado */
 const panel=([x,y,w,h],a,fn,col=AZU)=>{f.fillStyle='#060a1e';f.fillRect(x,y,w,h);suma(()=>{const g=f.createLinearGradient(0,y,0,y+h);g.addColorStop(0,`rgba(${col},${.16*a})`);g.addColorStop(1,`rgba(${col},${.5*a})`);f.fillStyle=g;f.fillRect(x,y,w,h)});
  /* es una estantería encendida: se le ven las baldas y los lomos */
  f.fillStyle='rgba(4,8,24,.4)';for(let yy=Math.ceil(y/22)*22;yy<y+h;yy+=22)f.fillRect(x,yy,w,1);f.fillStyle=`rgba(200,222,255,${.04+.06*a})`;for(let xx=x+2.67;xx<x+w;xx+=5.34)f.fillRect(xx,y,.67,h);
  f.save();f.beginPath();f.rect(x,y,w,h);f.clip();fn(x,y,w,h);f.restore();
  f.fillStyle='#0f0e16';f.fillRect(x-2.67,y-2.67,w+5.34,2.67);f.fillRect(x-2.67,y+h,w+5.34,2.67);f.fillRect(x-2.67,y,2.67,h);f.fillRect(x+w,y,2.67,h);
  f.fillStyle=`rgba(200,228,255,${.3+.6*a})`;f.fillRect(x-1.34,y-1.34,w+2.67,.67);f.fillRect(x-1.34,y+h+.67,w+2.67,.67);f.fillRect(x-1.34,y,.67,h);f.fillRect(x+w+.67,y,.67,h)};
 /* la proyección de la llave: la carta y tres fragmentos girando a su alrededor. rota: incompleta, tiembla y se apaga */
 const piezas=(cx,cy,t,R,a,rota)=>{for(let i=0;i<3;i++){const an=t*1.2+i*2.094,pa='bvf'[i],fl=rota?(h2((t*14)|0,i)>.34?1:.25):1,x=cx+Math.cos(an)*R+(rota?(h2((t*30)|0,i+3)-.5)*5:0),y=cy+Math.sin(an)*R*.6+(rota?(h2((t*30)|0,i+7)-.5)*5:0);
   if(a*fl<=0)continue;suma(()=>halo(x,y,20,`rgba(${[AZU,'125,255,154',CIA][i]},${.6*a*fl})`));esq(x,y,an*1.6,1.7,pa,a*fl)}};
 return{cri,esq,arch,sil,panel,piezas}}

/* ================= D1 · Apertura: la llave rota ================= */
function planosD1(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,opc}=K,{nave,tobera,tobArr,ventanal,dotacion,tinta,letras,cielo,medio}=comunes(K,'velo'),{cri,esq,sil}=comunesD(K),PL=[];
 const bg=()=>{CINE.cieloLugar('velo')},fr=(typeof LEG!=='undefined'&&LEG.fragmentos)||[],o=opc||{},llevo=[['eco',o.eco??fr.includes('eco')],['zumbido',o.zumbido??fr.includes('zumbido')]].filter(x=>x[1]).map(x=>x[0]);
 /* los cristales encendidos de un bosque: los que ya ha alcanzado la luz, en orden desde (ox,oy) */
 const orden=(d,ox,oy)=>d.ord||(d.ord=d.tips.map((p,i)=>i).sort((a,b)=>Math.hypot(d.tips[a][0]-ox,d.tips[a][1]-oy)-Math.hypot(d.tips[b][0]-ox,d.tips[b][1]-oy)));
 const camino=(d,n,t,ox,oy)=>{const O=orden(d,ox,oy);suma(()=>{let px=ox,py=oy;for(let k=0;k<Math.min(n,O.length);k++){const[x,y,dd]=d.tips[O[k]],b=.6+.4*Math.sin(t*2.4+k);f.strokeStyle=`rgba(${AZU},${.3*b})`;f.lineWidth=.67;f.beginPath();f.moveTo(px,py);f.lineTo(x,y);f.stroke();halo(x,y,10+dd*14,`rgba(${AZU},${.7*b})`);f.fillStyle='#e8f0ff';f.fillRect(sn(x-.67),sn(y-.67),1.34,1.34);px=x;py=y}})};

 /* P01 · la luz del Reflejo: no sale recta. Rebota en el ventanal, en una botella y en una hebilla, y llena el puente de puntos de luz */
 PL[0]={n:'D1 P01 · La luz del Reflejo',dur:7.4,musica:0,amb:'amb_puente',son:[[.4,'fx_fragmento',.6]],voz:[['d1_narr1',1.4,'voz',{d:5}]],ton:[[.5,()=>cri(784)],[1.3,()=>cri(1047)],[2.1,()=>cri(880)],[2.9,()=>cri(1319)],[4.1,()=>{for(let i=0;i<10;i++)cri(PENTA[i%8],i*.12,.03,1)}]],
  pre(){nec('puente',puente)},
  dib(t){const d=A.puente,cx=150,cy=152,PT=[[cx,cy],[446,74],[560,206],[262,231],[604,40]],la=.5+.5*Math.sin(t*5);
   f.fillStyle='#03050a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.3;f.drawImage(d.im,-40,-14);f.restore();f.fillStyle='#0a0e16';f.fillRect(0,238,FW,40);f.fillStyle='#1c2430';f.fillRect(0,238,FW,1.34);
   /* la botella y el cinturón con su hebilla, sobre la consola */
   f.fillStyle='#0f0e16';f.fillRect(552,197,16,41.4);f.fillRect(556,183,8,15);f.fillStyle='#2f6b3a';f.fillRect(553.34,198.34,13.34,39.67);f.fillRect(557.34,184.34,5.34,14);f.fillStyle='#7ab88a';f.fillRect(554.67,202,1.34,28);
   f.fillStyle='#0f0e16';f.fillRect(214,229,96,9);f.fillStyle='#4a3424';f.fillRect(215.34,230.34,93.34,6.34);f.fillStyle='#0f0e16';f.fillRect(254,226,16,12);f.fillStyle='#b8923a';f.fillRect(255.34,227.34,13.34,9.34);f.fillStyle='#4a3424';f.fillRect(258.67,230,6.67,4);
   suma(()=>{for(let s=0;s<4;s++){const e=cl((t-.5-s*.8)/.25);if(e<=0)break;const a=PT[s],b=PT[s+1],x=lerp(a[0],b[0],e),y=lerp(a[1],b[1],e);
     for(const[w,al]of[[4,.14],[1.6,.4],[.67,.95]]){f.strokeStyle=`rgba(${w<1?'220,232,255':AZU},${al})`;f.lineWidth=w;f.beginPath();f.moveTo(a[0],a[1]);f.lineTo(x,y);f.stroke()}
     if(e>=1&&s<3)halo(b[0],b[1],14+la*4,`rgba(${AZU},.8)`)}
    halo(cx,cy,110+la*20,`rgba(${AZU},.34)`);
    /* los puntos de luz: todos señalan al mismo sitio */
    const k=ease((t-3.9)/1.6);if(k>0)for(let i=0;i<34;i++){const x=40+h2(i,1)*560,y=20+h2(i,2)*210,a=Math.atan2(40-y,604-x),al=k*(.5+.5*Math.sin(t*3+i));if(al<=0)continue;f.fillStyle=`rgba(200,220,255,${al})`;f.fillRect(sn(x),sn(y),1,1);f.strokeStyle=`rgba(${AZU},${al*.5})`;f.lineWidth=.67;f.beginPath();f.moveTo(x,y);f.lineTo(x+Math.cos(a)*(8+k*10),y+Math.sin(a)*(8+k*10));f.stroke()}});
   gema(f,cx,cy,48,-.67+t*.03,{grietas:1,rojaOn:0,caras:CAR});
   luz(.5,[{x:cx,y:cy,r:210,col:`rgba(${AZU},.5)`,a:.36},{x:446,y:74,r:90,f:.5},{x:560,y:206,r:70,f:.6},{x:262,y:231,r:60,f:.6}])}};

 /* P02 · el Velo: un muro de niebla con relámpagos silenciosos por dentro. Tu nave, mínima, entra y la niebla se la traga */
 PL[1]={n:'D1 P02 · El Velo',dur:10,musica:1,voz:[['d1_narr2',3.4,'voz',{d:4.6}]],ton:[[.4,()=>{for(let i=0;i<7;i++)cri(PENTA[(i*5)%8]*2,i*1.3,.018,2.4)}]],
  pre(){nec('muro',muro);bg();nave(46)},
  dib(t){const nv=nave(46),e=ease(t/9),X=40+e*300,Y=150-e*8,s=lerp(1,.5,e),al=1-cl((X-250)/80);cielo(40+t*3,30);estrellas(t,.3);
   /* luces sin forma que se mueven dentro de la bruma, por detrás */
   f.drawImage(A.muro.im,0,0);
   suma(()=>{for(let i=0;i<5;i++){const x=340+h2(i,1)*260+Math.sin(t*.3+i*2)*30,y=40+h2(i,2)*200+Math.cos(t*.24+i)*18;halo(x,y,40+h2(i,3)*30,`rgba(${i%2?VIO:CIA},.2)`)}
    /* relámpagos */
    for(let i=0;i<4;i++){const ph=(t*.55+h2(i,9))%1,b=ph<.06?1:ph<.1?.4:ph<.13?.8:0;if(b)halo(380+h2(i,5)*230,50+h2(i,6)*180,70+h2(i,7)*50,`rgba(240,248,255,${.5*b})`)}});
   if(al>0){f.save();f.globalAlpha=al;tobera(X+1,Y+nv.height*s/2,nv.height*.5*s,t,.7*s);f.drawImage(nv,sn(X),sn(Y),nv.width*s,nv.height*s);f.restore()}
   luz(.1,[{x:460,y:140,r:400,f:.9}])}};

 /* P03 · dentro de la niebla: la luz de la carta sale por el ventanal, toca la primera aguja y se multiplica */
 PL[2]={n:'D1 P03 · Dentro de la niebla',dur:9.4,musica:1,ton:[[2,()=>{for(let i=0;i<22;i++)cri(PENTA[(i*3)%8],.2+i*.2,.03,1.4)}],[7,()=>{for(const n of[523,784,1047,1319])cri(n,0,.04,2.2)}]],
  pre(){nec('bos1',()=>bosque(1));nave(64,'arr')},
  dib(t){const d=A.bos1,nv=nave(64,'arr'),X=320,Y=206+Math.sin(t*.8)*2-t*1.4,ox=X,oy=Y+4,n=t<2?0:Math.round((t-2)/.2)+1;f.drawImage(d.im,0,0);
   camino(d,n,t,ox,oy);
   tobArr(X,Y+nv.height-2,nv.width*.5,t,.7);f.drawImage(nv,sn(X-nv.width/2),sn(Y));
   suma(()=>halo(ox,oy,26,`rgba(${AZU},.6)`));
   motas(t,'232,244,255',60,.6);luz(.12,[{x:320,y:150,r:420,f:.9}])}};

 /* P04 · los cristales hablan: en una cara de cristal se refleja el puente. Durante un segundo, el que lleva la carta es otro */
 PL[3]={n:'D1 P04 · Los cristales hablan',dur:11,musica:0,son:[[7.15,'fx_latido',.7]],voz:[['d1_cri1',2.6,'cri',{d:6.6}]],ton:[[2.4,()=>{for(const n of[196,294,392,587])nota(n,0,6.4,.03,'sine')}],[7.2,()=>cri(2093,0,.05,1)]],
  pre(){nec('puente',puente);nec('cara',caraCristal);fg('cap',2.2);nec('otroR',()=>figTinte(fg('pirN',2.2)[0],'#9a7af0',.62));nec('capEsp',()=>figTinte(fg('cap',4.4)[0],'#03040a',.94))},
  dib(t){const d=A.puente,otro=t>7.2&&t<8.3,C=otro?A.otroR:fg('cap',2.2)[0],la=.5+.5*Math.sin(t*3),gx=otro?310:342,gy=188;
   f.fillStyle='#04050c';f.fillRect(0,0,FW,FH);
   f.save();f.beginPath();for(let k=0;k<12;k+=2)k?f.lineTo(HUECO[k],HUECO[k+1]):f.moveTo(HUECO[k],HUECO[k+1]);f.closePath();f.clip();
   f.fillStyle='#060a1c';f.fillRect(0,0,FW,FH);f.save();if(otro){f.translate(652,0);f.scale(-1,1)}f.globalAlpha=.8;f.drawImage(d.im,326-FW*.31,140-FH*.31-12,FW*.62,FH*.62);f.restore();
   pisa(f,C,326,236,{so:0,fl:otro});
   suma(()=>halo(gx,gy,26+la*6,`rgba(${AZU},.7)`));gema(f,gx,gy,6,t*.5,{grietas:1,rojaOn:0,caras:CAR});
   f.fillStyle=`rgba(${otro?'150,110,230':AZU},${otro?.3:.2})`;f.fillRect(0,0,FW,FH);
   /* los brillos del cristal */
   suma(()=>{for(let i=0;i<3;i++){const x=120+i*150+Math.sin(t*.3+i)*20;f.fillStyle='rgba(220,235,255,.07)';f.beginPath();f.moveTo(x,10);f.lineTo(x+40,10);f.lineTo(x-50,270);f.lineTo(x-90,270);f.fill()}});
   f.restore();f.drawImage(A.cara.im,0,0);
   /* el capitán de verdad, de espaldas, en primer término */
   pisa(f,A.capEsp,112,338,{so:0});
   luz(.36,[{x:326,y:140,r:300,f:.9,col:`rgba(${AZU},.4)`,a:.24}])}};

 /* P05 · pesa, ¿verdad?: una vez por cada fragmento que ya llevas. Su cara se enciende sola */
 llevo.forEach((fgm,n)=>{const pa=fgm==='eco'?'f':'v',cara=fgm==='eco'?5:2,rgb=fgm==='eco'?CIA:'125,255,154';
  PL[4+n]={n:'D1 P05 · Pesa, ¿verdad? ('+fgm+')',dur:5.4,musica:0,son:[[.5,'fx_fragmento',.6]],voz:[['d1_cri_'+fgm,.7,'cri',{d:4.2}]],ton:[[.5,()=>cri(fgm==='eco'?392:659,0,.06,2.6)]],
   pre(){nec('puente',puente)},
   dib(t){const cx=320,cy=132,p=ease((t-.5)/.5)*(.6+.4*Math.sin(t*4));f.fillStyle='#04030a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.16;f.drawImage(A.puente.im,0,0);f.restore();
    suma(()=>{halo(cx,cy,120,`rgba(${AZU},.2)`);halo(cx+(pa==='f'?-30:30),cy,90+p*30,`rgba(${rgb},${.5*p})`);cono(cx,cy,pa==='f'?-2.72:-.42,.03,220,`rgba(${rgb},${.3*p})`)});
    gema(f,cx,cy,50,(pa==='f'?-2.02:-.72)+Math.sin(t*.8)*.06,{grietas:.6,rojaOn:0,caras:{0:'a',1:'n',2:'a',3:'a',4:'b',5:'a',6:'n',[cara]:pa}});
    luz(.5,[{x:cx,y:cy,r:230+p*30,col:`rgba(${rgb},.5)`,a:.3*p}])}}});

 /* P06 · la expedición: una corbeta científica de la Armada corta una aguja con un láser. El cristal grita. En su puente, Daro Venn toma notas */
 PL[6]={n:'D1 P06 · La expedición',dur:10,musica:2,mudo:[2.4,5.6],son:[[1.2,'laser'],[1.9,'laser'],[2.6,'laser'],[3.6,'laser'],[4.6,'laser'],[5.6,'click'],[2.4,'fx_cristal_rompe',.9],[5.7,'fx_consola',.5]],ton:[[2.4,()=>{nota(2794,0,3,.07,'sawtooth');nota(2811,0,3,.05,'sawtooth');nota(1397,.1,2.8,.04,'square')}]],
  pre(){const d=nec('bos2',()=>bosque(2));if(!d.diana){const c=d.tips.filter(p=>!p[3]&&p[2]>.5).sort((a,b)=>Math.abs(a[0]-330)-Math.abs(b[0]-330))[0]||[330,170];d.diana=[c[0],c[1]+34]}
   nec('corb',()=>CINE.curte(raster(Math.ceil(64*2.4),Math.ceil(60*2.4),SCN(CORBETAVENN(0),2.4)),{tipo:'chapa',pw:15,ph:8.5,s:4}));const p=nec('puente',puente);nec('puenteA',()=>tinte(p.im,'#dfe8f0',.42));nec('puenteAfg',()=>tinte(p.fg,'#dfe8f0',.42));nec('venn',()=>[0,1].map(n=>figura(SOB(PER_VENN(n,'nada')),CW2,CH2,p.k,FIG2[2])))},
  dib(t){if(t<5.6){const d=A.bos2,Cb=A.corb,[dx,dy]=d.diana,X=96+Math.sin(t*.5)*2,Y=14,nx=X+32*2.4,ny=Y+56*2.4,on=t>1.2,gr=t>2.4;f.drawImage(d.im,0,0);
     /* los focos, blancos y duros */
     suma(()=>{cono(nx,ny-20,Math.atan2(dy-ny,dx-nx),.5,460,'rgba(255,255,255,.1)');cono(nx,ny-20,Math.atan2(dy-ny,dx-nx),.24,460,'rgba(255,255,255,.12)')});
     f.drawImage(Cb,sn(X),sn(Y));
     if(on){suma(()=>{for(const[w,al]of[[5,.2],[2,.6],[.67,1]]){f.strokeStyle=`rgba(${w<1?'255,255,255':'255,90,80'},${al*(.7+.3*Math.sin(t*60))})`;f.lineWidth=w;f.beginPath();f.moveTo(nx,ny);f.lineTo(dx,dy);f.stroke()}halo(dx,dy,22+Math.sin(t*40)*5,'rgba(255,220,200,.9)')});
      for(let i=0;i<14;i++){const e=((t*2.2+h2(i,1))%1),a=h2(i,2)*6.283;f.fillStyle=i%2?'#fff0d0':'#e8fbff';f.fillRect(sn(dx+Math.cos(a)*e*30),sn(dy+Math.sin(a)*e*22+e*e*16),1.34,1.34)}}
     /* el grito del cristal */
     if(gr){sacudir(.09);suma(()=>{for(let i=0;i<4;i++){const e=((t-2.4)*.9+i/4)%1;for(const[w,al]of[[3,.2],[.67,.8]]){f.strokeStyle=`rgba(232,251,255,${al*(1-e)})`;f.lineWidth=w;f.beginPath();f.ellipse(dx,dy,10+e*230,(10+e*230)*.5,0,0,6.283);f.stroke()}}})}
     luz(.06,[{x:320,y:140,r:460,f:.9}]);f.fillStyle='rgba(255,255,255,.07)';f.fillRect(0,0,FW,FH)}
   else{/* el puente de la corbeta: luz plana, todo en su sitio */
    const d=A.puente,V=A.venn,u=t-5.6;ventanal(d,(x,y,w,h)=>{f.fillStyle='#b9cde0';f.fillRect(x,y,w,h);suma(()=>halo(x+w*.3,y+h*.6,90,'rgba(255,255,255,.6)'))});
    f.drawImage(A.puenteA,0,0);pisa(f,V[0],d.cap[0]+34,d.cap[1],{so:.3});
    /* la tablilla donde toma notas */
    /* (en la mano de atrás del dibujo nuevo: 27 px a la derecha de los pies y 34 por encima) */
    const tx=d.cap[0]+54,ty=d.cap[1]-41;f.fillStyle='#0f0e16';f.fillRect(tx,ty,12,9);f.fillStyle='#dfe8f0';f.fillRect(tx+1.34,ty+1.33,9.34,6.34);f.fillStyle='#5a6470';for(let i=0;i<Math.min(3,1+(u*1.2|0));i++)f.fillRect(tx+2.67,ty+2.66+i*1.67,4+h2(i,3)*3,.67);
    f.drawImage(A.puenteAfg,0,0);luz(.05,[{x:320,y:140,r:460,f:.9}])}}};

 /* P07 · el puente: el grito ha llegado hasta aquí. El capitán guarda la carta */
 PL[7]={n:'D1 P07 · El puente',dur:8.2,musica:1,amb:'amb_puente',son:[[0,'fx_cruje',.8],[1.9,'fx_gema_apaga',.5]],voz:[['d1_cap',2.6,'cap',{d:5}]],ton:[[0,()=>{nota(2794,0,1.6,.05,'sawtooth');nota(1397,0,1.4,.03,'square')}]],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);medio()},
  /* general mientras tiembla y guarda la carta; plano medio del capitán cuando habla */
  dib(t){const med=t>2.45,d=med?medio():A.puente,e=d.e,te=1-cl(t/1.6),gu=1-ease((t-1.8)/1),la=.5+.5*Math.sin(t*5),gx=d.cap[0]+24*e,gy=d.cap[1]+(-50+ease((t-1.8)/1)*16)*e;if(te>0)sacudir(.08*te);
   ventanal(d,(x,y,w,h)=>{f.fillStyle='#8aa6c4';f.fillRect(x,y,w,h);for(let i=0;i<6;i++){const X=x+((h2(i,1)*w+t*6*e*(1+h2(i,2)))%w),hh=(30+h2(i,3)*60)*e;f.fillStyle=i%2?'#6a84b8':'#7a94c8';f.beginPath();f.moveTo(X-8*e,y+h);f.lineTo(X,y+h-hh);f.lineTo(X+8*e,y+h);f.fill()}suma(()=>halo(x+w*.5,y+h*.4,160*e,'rgba(232,244,255,.34)'))});
   f.drawImage(d.im,0,0);dotacion(d,{sentado:te>.1?1.3:0});
   if(gu>0){suma(()=>{halo(gx,gy,(26+la*6)*gu*e,`rgba(${AZU},${.7*gu})`)});f.save();f.globalAlpha=gu;gema(f,gx,gy,6*e,t*.6,{grietas:1,rojaOn:0,caras:CAR});f.restore()}
   tinta('rgb(206,222,246)',.3);luz(.4,[{x:d.cap[0],y:d.cap[1]-102*e,r:340*e,f:.8},{x:gx,y:gy,r:110*gu*e,col:`rgba(${AZU},.5)`,a:.4*gu,f:0}])}};

 /* P08 · título: la nave sigue el camino de cristales encendidos, niebla adentro */
 PL[8]={n:'D1 P08 · Título',dur:8.4,musica:3,son:[[1.4,'fx_subida']],ton:[[.3,()=>{for(let i=0;i<14;i++)cri(PENTA[(i*3)%8],i*.5,.035,2)}],[3,()=>golpe(.3)]],
  pre(){nec('bos1',()=>bosque(1));nave(64,'arr')},
  dib(t){const d=A.bos1,nv=nave(64,'arr'),X=320,Y=214-t*5;f.drawImage(d.im,0,0);camino(d,26,t,X,Y+4);
   tobArr(X,Y+nv.height-2,nv.width*.5,t,.9);f.drawImage(nv,sn(X-nv.width/2),sn(Y));motas(t,'232,244,255',60,.6);
   luz(.2,[{x:320,y:150,r:420,f:.9}]);
   letras('EL CORAZÓN DEL VELO',FW/2,112,40,t,1.6,'#eaf6ff',.07);const a=ease((t-3.7)/.8);f.globalAlpha=a;f.textAlign='center';f.fillStyle='#1c2c5a';f.fillRect(FW/2-110,122,220,.67);f.font='8px Silkscreen';f.fillStyle='#eaf6ff';f.fillText('SECTOR I · LOS BANCOS DE NIEBLA',FW/2+.67,136.67);f.fillStyle='#16244a';f.fillText('SECTOR I · LOS BANCOS DE NIEBLA',FW/2,136);f.globalAlpha=1}};
 return PL}

/* ================= D2 y D3 · los dos finales. frio: el Archivo roto ================= */
function planosFinal(K,frio){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,pasos,gema,motivo,golpe,nota,sacudir,cap,opc}=K,{nave,tobera,tinta,cielo}=comunes(K,'velo'),{cri,esq,arch,sil,panel,piezas}=comunesD(K),PL=[];
 const bg=()=>{CINE.cieloLugar('velo')},o=opc||{},frL=(typeof LEG!=='undefined'&&LEG.fragmentos)||[],nF=[o.eco??frL.includes('eco'),o.zumbido??frL.includes('zumbido')].filter(Boolean).length,
  vis=o.vis??(((typeof LEG!=='undefined'&&LEG.arcos||{})[cap]||{}).vis||0),dec=(v='ancha')=>nec('archivo'+(frio?1:0)+v,()=>archivo(frio,VIS[v])),ROT=frio?[0,1]:[],G0=[1,.6,.3][nF],G1=[.6,.3,0][nF],CAR0={...CAR,4:'a'};
 /* VISTAS. `mundo` pinta el decorado de una vista y deja el lienzo en las coordenadas del plano general, para dibujar lo mismo más de cerca.
    Los personajes se rasterizan a la escala de la vista (pz), nunca se amplían. Con e=2, todo lo que estaba ajustado al punto lo sigue estando. */
 let E=1;
 const mundo=(v,fn)=>{const[ox,oy,e]=VIS[v];f.drawImage(dec(v).im,0,0);E=e;f.save();f.scale(e,e);f.translate(-ox,-oy);try{fn(dec())}finally{f.restore();E=1}};
 const luzV=(v,amb,lamps)=>{const[ox,oy,e]=VIS[v];luz(amb,lamps.map(l=>({...l,x:(l.x-ox)*e,y:(l.y-oy)*e,r:l.r*e})))};
 const pz=(F2,x,y,o={})=>{if(E===1)return pisa(f,F2,x,y,o);f.save();f.scale(1/E,1/E);pisa(f,F2,x*E,y*E,{...o,dy:(o.dy||0)*E,rec:o.rec!=null?o.rec*E:o.rec});f.restore()};
 const kC=1.5,capF=()=>fg('cap',kC*E),silE=q2=>sil(q2,2*E),pre2=(...vs)=>{for(const v of vs)dec(v);fg('cap',kC*2);sil('v',4);sil('p',4)};
 /* la cascada de luz por las estanterías, de abajo arriba (k: 0..1) */
 const cascada=(d,k,fu=1)=>{if(k>0)suma(()=>{for(const c of d.cols){if(frio&&c.alto)continue;const h=d.ySuelo*k;f.fillStyle=`rgba(${AZU},${.15*fu})`;f.fillRect(c.x-22,d.ySuelo-h,44,h);f.fillStyle=`rgba(210,228,255,${.5*fu*(1-k)})`;f.fillRect(c.x-22,d.ySuelo-h,44,1.34)}})};
 /* esquirlas sueltas, girando despacio en el aire (el Archivo roto) */
 const restos=t=>{for(let i=0;i<34;i++){const x=40+h2(i,1)*560+Math.sin(t*.3+i)*6,y=24+h2(i,2)*190+Math.cos(t*.26+i*2)*5;esq(x,y,t*(.3+h2(i,3)*.5)+i,.5+h2(i,4)*.8,'b',.8)}};

 /* P01 · los anillos se paran (cálido) / el Archivo roto (frío) */
 PL[0]=frio?{n:'D3 P01 · El Archivo roto',dur:9.2,musica:0,mudo:[0,10],voz:[['d3_arc1',1.8,'arch',{d:6}]],ton:[[.3,()=>{for(let i=0;i<16;i++)cri(1568+h2(i,1)*1800,i*.55+h2(i,2)*.3,.025,.5)}]],
   pre(){dec();capF();pre2('arc','capI')},
   /* general, el Archivero roto de cerca mientras habla, y el capitán pequeño debajo de lo que queda */
   dib(t){const v=t<1.8?'ancha':t<6?'arc':'capI',nu=.34+.3*Math.max(0,Math.sin(t*7))*(Math.sin(t*2.3)>0?1:.2);
    mundo(v,d=>{const[cx,cy]=d.c;arch(cx,cy,2.3,t,{rotos:ROT,nuc:nu});restos(t);pz(capF()[0],cx-96,d.suelo,{so:.5});tinta('rgb(190,170,230)',.3)});
    luzV(v,.5,[{x:320,y:108,r:230,col:`rgba(${VIO},.4)`,a:.24*nu,f:.8},{x:224,y:222,r:90,f:.5}])}}
  :{n:'D2 P01 · Los anillos se paran',dur:8.4,musica:0,son:[[.6,'fx_anillos_paran',.9]],voz:[['d2_arc1',2.2,'arch',{d:5.6}]],ton:[[.2,()=>{for(let i=0;i<8;i++)cri(PENTA[(i*3)%8]/2,i*.3*(1+i*.12),.04,1.2)}],[3,()=>{cri(523,0,.06,3);cri(784,.1,.05,3)}]],
   pre(){dec();capF();pre2('arc','cap')},
   /* general, los anillos parándose de cerca, y el capitán mirando hacia arriba */
   dib(t){const v=t<1.6?'ancha':t<5.4?'arc':'cap',al=ease((t-.6)/2.4);
    mundo(v,d=>{const[cx,cy]=d.c;arch(cx,cy,2.3,t+2,{alin:al,nuc:.6+.4*al});pz(capF()[0],cx,d.suelo,{so:.5});motas(t,'190,210,255',50,.5)});
    luzV(v,.4,[{x:320,y:108,r:260+al*60,col:`rgba(${CIA},.4)`,a:.3,f:.9},{x:320,y:222,r:90,f:.6}])}};

 /* P02 · la llave: las piezas de luz encajan, se ve una puerta un instante y la llave se parte otra vez. En el frío no llegan a encajar */
 PL[1]=frio?{n:'D3 P02 · La llave',dur:10,musica:0,mudo:[0,11],son:[[7.4,'fx_gema_apaga',.6]],voz:[['d_arc2',.8,'arch',{d:8.6}]],ton:[[1.5,()=>{for(let i=0;i<5;i++)cri(PENTA[i]/2,i*.9,.03,.7)}]],
   pre(){dec();capF();pre2('arc')},
   /* general; de cerca, las piezas que no llegan a encajar */
   dib(t){const v=t<4?'ancha':'arc',a=ease((t-1.5)/1)*(1-ease((t-7.4)/1.5)),R=lerp(84,44,ease((t-4)/3));
    mundo(v,d=>{const[cx,cy]=d.c;arch(cx,cy,2.3,t,{rotos:ROT,nuc:.3+.2*Math.sin(t*9),al:.6});restos(t);pz(capF()[0],cx-96,d.suelo,{so:.5});
     cascada(d,cl((t-1)/3)*.4,.5*a);piezas(cx,cy,t,R,a,1);suma(()=>halo(cx,cy,30,`rgba(${AZU},${.4*a})`));f.save();f.globalAlpha=.5+.5*a;gema(f,cx,cy,12,t*.4,{grietas:G0,rojaOn:0,caras:CAR0});f.restore();
     tinta('rgb(190,170,230)',.3)});
    luzV(v,.52,[{x:320,y:108,r:200,f:.8},{x:224,y:222,r:90,f:.5}])}}
  :{n:'D2 P02 · La llave',dur:14,musica:1,son:[[8.5,'fx_llave'],[9.3,'fx_luz_blanca',.6],[11,'fx_cristal_rompe']],voz:[['d_arc2',1.6,'arch',{d:9.4}]],ton:[[2,()=>{for(let i=0;i<12;i++)cri(PENTA[i%8]/2,i*.2,.03,1.2)}],[4.4,()=>{nota(98,0,3,.07,'sawtooth');cri(1568,1.2,.05,2);nota(98,2.4,3,.08,'sine')}],[8.8,()=>motivo(.1)],[11,()=>golpe(.3)]],
   pre(){dec();capF();pre2('arc','cap')},
   /* el capitán suelta la carta (de cerca), general para la cascada y las piezas, la llave de cerca, y general cuando se parte */
   dib(t){const v=t<2.6?'cap':t<8.4?'ancha':t<11?'arc':'ancha',sube=ease((t-.4)/2.2),a=ease((t-4.2)/1),jn=ease((t-7)/1.8),ll=ease((t-8.6)/.5)*(1-cl((t-11)/.15)),pu=ease((t-9.3)/.5)*(1-ease((t-10.5)/.5)),e=t-11;
    mundo(v,d=>{const[cx,cy]=d.c,gx=cx+lerp(10,0,sube),gy=lerp(d.suelo-34,cy,sube);
     arch(cx,cy,2.3,t*.3,{alin:1,nuc:.5,al:.55});cascada(d,ease((t-2)/2.6));pz(capF()[0],cx,d.suelo,{so:.5});
     /* la puerta: un contorno alto y estrecho, de luz blanca, detrás de la llave */
     if(pu>0)suma(()=>{for(const[w,al]of[[8,.12],[3,.3],[1,.9]]){f.strokeStyle=`rgba(255,255,255,${al*pu})`;f.lineWidth=w;f.strokeRect(cx-34,12,68,216)}f.fillStyle=`rgba(255,255,255,${.1*pu})`;f.fillRect(cx-34,12,68,216)});
     if(e<0)piezas(cx,cy,t,lerp(84,0,jn),a,0);
     else for(let i=0;i<3;i++){const an=-2.2+i*1.7,x=cx+Math.cos(an)*e*300,y=cy+Math.sin(an)*e*190;suma(()=>{f.strokeStyle=`rgba(${[AZU,'125,255,154',CIA][i]},${.7*(1-cl(e/1.2))})`;f.lineWidth=1.34;f.beginPath();f.moveTo(cx,cy);f.lineTo(x,y);f.stroke()});esq(x,y,e*9,1.7,'bvf'[i])}
     /* la llave entera, hecha de luz */
     if(ll>0)suma(()=>{halo(cx,cy+10,90,`rgba(255,226,150,${.5*ll})`);f.fillStyle=`rgba(255,240,190,${.9*ll})`;f.fillRect(cx-2.67,cy+12,5.34,66);f.fillRect(cx+2.67,cy+56,12,5.34);f.fillRect(cx+2.67,cy+68,8,5.34);f.strokeStyle=`rgba(255,240,190,${.9*ll})`;f.lineWidth=4;f.beginPath();f.arc(cx,cy,17,0,6.283);f.stroke()});
     suma(()=>halo(gx,gy,30+a*20,`rgba(${AZU},.5)`));gema(f,gx,gy,lerp(6,12,sube),t*.5,{grietas:ll>0?0:G0,rojaOn:0,caras:ll>.5?{0:'o',1:'o',2:'o',3:'o',4:'o',5:'o',6:'o'}:CAR0});
     const fl=e>0?1-ease(e/.8):0;if(fl>0){f.fillStyle=`rgba(235,244,255,${fl*.8})`;f.fillRect(0,0,FW,FH)}
     motas(t,'190,210,255',50,.5)});
    luzV(v,.46,[{x:320,y:108,r:250,col:`rgba(${AZU},.4)`,a:.3,f:.9},{x:320,y:222,r:90,f:.6}])}};

 /* P03 · los que la llevaron: dos estanterías se encienden, con una silueta en cada una.
    Cálido: la de la izquierda llega a una puerta de luz, cae, se deshace… y vuelve a formarse al principio. La de la derecha respira, de espaldas */
 const camina=(x,y,w,h,t)=>{const S=silE('v'),yb=y+h-10,x0=x+26,x1=x+w-34;
  /* la puerta de luz, al final del camino */
  suma(()=>{f.fillStyle='rgba(255,255,255,.5)';f.fillRect(x+w-22,yb-58,13,58);halo(x+w-16,yb-30,36,'rgba(255,255,255,.5)')});
  if(t<5)pz(S[paso(t,5)],lerp(x0,x1,cl((t-1)/4)),yb,{so:0});
  else if(t<6.5)pz(S[0],x1,yb,{so:0,dy:ease((t-5)/1.2)*24,rec:yb+1});
  else if(t<10){const u=t-6.5,va=u<1.5,k=va?cl(u/1.5):cl((u-1.5)/2),X=va?x1:x0;/* se deshace en polvo de luz; el polvo vuelve al principio y forma la misma silueta */
   pz(S[0],X,yb,{so:0,dy:va?24:0,rec:yb+1,al:va?1-k:k});
   suma(()=>{for(let i=0;i<46;i++){const px=va?x1+(h2(i,1)-.5)*20*(1+k*2):lerp(x1+(h2(i,1)-.5)*60,x0+(h2(i,3)-.5)*14,k),py=va?yb-30-h2(i,2)*30-k*40*h2(i,4):lerp(yb-70-h2(i,2)*60,yb-h2(i,5)*66,k);f.fillStyle=`rgba(200,225,255,${va?k:1-k*.8})`;f.fillRect(sn(px),sn(py),1,1)}})}
  else pz(S[0],x0,yb,{so:0,fl:Math.floor((t-10)/.9)%2});
  gemita(lerp(x0,x1,t<5?cl((t-1)/4):t<10?1:0)+8,yb-34,t<6.5||t>=9.6)};
 const gemita=(x,y,on)=>{if(on)suma(()=>halo(x,y,8,`rgba(${AZU},.8)`))};
 const quieta=(P,quien,t,o={})=>{const[x,y,w,h]=P,S=silE(quien),yb=y+h-10;pz(S[0],x+w/2,yb+Math.sin(t*1.6)*.5,{so:0,fl:o.fl});gemita(x+w/2+(o.fl?-8:8),yb-34,1)};
 PL[2]=frio?{n:'D3 P03 · Dos siluetas',dur:8.2,musica:0,mudo:[0,9],son:[[.6,'fx_holo_on',.6],[5.8,'fx_holo_off',.6]],voz:[['d3_narr1',1,'voz',{d:5.4}]],ton:[[.6,()=>cri(880,0,.04,2)],[5.8,()=>cri(440,0,.04,2)]],
   pre(){dec();capF();sil('v',2);sil('p',2)},
   dib(t){const d=dec(),a=ease((t-.6)/1)*(1-ease((t-5.8)/1))*(.4+.2*(h2((t*9)|0,1)>.3?1:0));f.drawImage(d.im,0,0);restos(t);
    panel(PAN_I,a,()=>{f.globalAlpha=cl(a*2.4);quieta(PAN_I,'v',0)},VIO);panel(PAN_D,a,()=>{f.globalAlpha=cl(a*2.4);quieta(PAN_D,'p',0,{fl:1})},VIO);
    pisa(f,capF()[0],320,d.suelo,{so:.5});tinta('rgb(190,170,230)',.3);luz(.5,[{x:320,y:140,r:300,f:.8}])}}
  :{n:'D2 P03 · Los que la llevaron',dur:14.2,musica:1,son:[[.4,'fx_holo_on',.6]],voz:[['d2_arc3',1.4,'arch',{d:11}]],ton:[[.6,()=>cri(880,0,.04,2)],[5,()=>nota(110,0,1.6,.08,'sine')],[6.5,()=>{for(let i=0;i<12;i++)cri(2093-i*110,i*.1,.02,.5)}],[8.2,()=>{for(let i=0;i<12;i++)cri(880+i*110,i*.14,.02,.5)}]],
   pre(){dec();capF();sil('v',2);sil('p',2);pre2('panI','panD')},
   /* general cuando se encienden; después, cada estantería de cerca: el que camina hasta la puerta, y el que espera de espaldas */
   dib(t){const v=t<1.8?'ancha':t<10?'panI':'panD',a=ease((t-.4)/1);
    mundo(v,d=>{panel(PAN_I,a,(x,y,w,h)=>camina(x,y,w,h,t));panel(PAN_D,a,()=>quieta(PAN_D,'p',t,{fl:1}));pz(capF()[0],320,d.suelo,{so:.5});motas(t,'190,210,255',40,.5)});
    luzV(v,.44,[{x:142,y:144,r:150,f:.9},{x:498,y:144,r:150,f:.9},{x:320,y:222,r:100,f:.6}])}};

 if(frio){
  /* D3 P04 · el fragmento: el último anillo se abre y suelta la esquirla, que cae al suelo sin flotar. El capitán la recoge */
  PL[3]={n:'D3 P04 · El fragmento',dur:9.2,musica:0,mudo:[0,10],voz:[['d3_narr2',4.6,'voz',{d:6.6}]],son:[[1.75,'golpeMetal'],[1.75,'fx_cristal',.6],[4.6,'fx_fragmento',.7]],ton:[[5,()=>{for(const[n,a]of[[659,0],[784,.3],[988,.6]])cri(n,a,.06,1.6)}]],
   pre(){dec();capF();pre2('suelo')},
   /* general mientras cae; a ras de suelo cuando el capitán va a por ella y la recoge */
   dib(t){const v=t<2.2?'ancha':'suelo',cx=320,cy=108,su=242,ab=ease((t-.3)/.8),ca=cl((t-1.1)/.65),ex=cx+18,yS=su-3,ey=lerp(cy+34,yS,ca*ca),X=t<2.2?cx-96:lerp(cx-96,ex-12,ease((t-2.2)/1.4)),ag=ease((t-3.6)/.5)*(1-ease((t-4.3)/.5)),cog=t>4.2,fu=ease((t-4.6)/.4),gx=X+10,gy=su-34;
    mundo(v,d=>{const C=capF();arch(cx,cy,2.3,t,{rotos:ROT,nuc:.3*(1-ease((t-2)/3)),abre:ab});restos(t);
     if(!cog){suma(()=>halo(ex,ey,14,`rgba(${AZU},.7)`));esq(ex,ey,ca<1?t*8:.9,1.5,'b');if(t>1.75&&t<2.2)for(let i=0;i<8;i++){const e=(t-1.75)/.45;f.fillStyle='#e8fbff';f.fillRect(sn(ex+Math.cos(i*.8)*e*18),sn(yS-Math.abs(Math.sin(i*.8))*e*12+e*e*8),1,1)}}
     pz(C[t>2.2&&t<3.6?paso(t,6):0],X,su,{so:.5,dy:ag*10});
     if(cog){suma(()=>halo(gx,gy,18+fu*16,`rgba(${AZU},${.6+.3*fu})`));gema(f,gx,gy,6,t*.5,{grietas:lerp(G0,G1,fu),rojaOn:0,caras:fu>.5?CAR:CAR0})}
     tinta('rgb(190,170,230)',.3)});
    luzV(v,.52,[{x:cx,y:cy,r:200,f:.7*(1-ease((t-2)/3))},{x:X,y:su-24,r:100+fu*40,f:.7,col:`rgba(${AZU},.4)`,a:cog?.3:0}])}};
  /* D3 P05 · las luces se apagan detrás del capitán. Fuera, la niebla no se aparta y se cierra detrás de la nave */
  PL[4]={n:'D3 P05 · Las luces se apagan',dur:12.4,musica:0,mudo:[0,13],son:[[4.6,'fx_gema_apaga',.8]],
   pre(){dec();capF();nec('bos3',()=>bosque(3,1));nave(50)},
   dib(t){if(t<7.4){const d=dec(),[cx,cy]=d.c,X=lerp(cx-70,FW+30,ease(t/6.6)),nu=.3*(1-ease((t-4.6)/1.6));f.drawImage(d.im,0,0);arch(cx,cy,2.3,t,{rotos:ROT,nuc:nu,abre:1});restos(t);
     pisa(f,capF()[paso(t,5)],X,d.suelo,{so:.5});pasos(t,.42,.5);
     /* la oscuridad lo sigue */
     const g=f.createLinearGradient(X-200,0,X-40,0);g.addColorStop(0,'rgba(2,2,8,.94)');g.addColorStop(1,'rgba(2,2,8,0)');f.fillStyle='rgba(2,2,8,.94)';f.fillRect(0,0,Math.max(0,X-200),FH);f.fillStyle=g;f.fillRect(X-200,0,160,FH);
     if(nu>0&&X>cx+140)suma(()=>halo(cx,cy,40,`rgba(${CIA},${nu})`));
     luz(.5,[{x:X,y:d.suelo-30,r:150,f:.8}]);const ng=ease((t-6.6)/.7);if(ng>0){f.fillStyle=`rgba(0,0,0,${ng})`;f.fillRect(0,0,FW,FH)}}
    else{const d=A.bos3,nv=nave(50),u=t-7.4,X=150+u*30,Y=140+Math.sin(u)*2;f.drawImage(d.im,0,0);
     tobera(X+1,Y+nv.height/2,nv.height*.5,t,.6);f.drawImage(nv,sn(X),sn(Y));
     /* la niebla se cierra detrás */
     for(let i=0;i<16;i++){const bx=X-20-i*26-h2(i,1)*14+Math.sin(u+i)*3,by=Y+nv.height/2+(h2(i,2)-.5)*70,r=30+h2(i,3)*36,g2=f.createRadialGradient(bx,by,0,bx,by,r),al=cl(u/1.4+i*.06-.1)*.9;g2.addColorStop(0,`rgba(78,88,128,${al})`);g2.addColorStop(1,'rgba(78,88,128,0)');f.fillStyle=g2;f.fillRect(bx-r,by-r,r*2,r*2)}
     luz(.4,[{x:X+40,y:Y+10,r:170,f:.8}]);const en=1-ease(u/.6),ng=ease((u-3.9)/1);for(const a of[en,ng])if(a>0){f.fillStyle=`rgba(0,0,0,${a})`;f.fillRect(0,0,FW,FH)}}}};
  return PL}

 /* D2 P04 · el primero: tres versiones */
 if(cap==='varo')PL[3]={n:'D2 P04 · El primero (Varo)',dur:vis>=3?16.4:13.6,musica:0,mudo:[0,20],voz:[['d2_narrV',.8,'voz',{d:4.8}],['d2_varo1',6.4,'cap',{d:4}],...(vis>=3?[['d2_varo2',11.4,'cap',{d:4.4}]]:[])],son:[[1.6,'fx_holo_on',.5],[5.4,'fx_latido',.6]],ton:[[5.6,()=>cri(1319,0,.05,3)]],
   pre(){dec();nec('capG',()=>fg('cap',5));nec('capR',()=>figTinte(fg('cap',5)[0],'#9fc4ff',.34))},
   dib(t){const d=dec(),C=A.capG[0],ac=ease((t-5)/2.4),gi=ease((t-1.6)/1.2);f.fillStyle='#04050c';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.4;f.drawImage(d.im,0,0);f.restore();
    /* el cristal, con el reflejo: la misma cara y la misma cicatriz */
    const cic=(x0,s2,col)=>{f.strokeStyle='#0f0e16';f.lineWidth=2.67;f.beginPath();f.moveTo(x0+s2*84,196);f.lineTo(x0+s2*90,211);f.stroke();f.strokeStyle=col;f.lineWidth=1.34;f.beginPath();f.moveTo(x0+s2*84,196);f.lineTo(x0+s2*90,211);f.stroke()};
    panel([372,10,230,268],.5+.5*gi,()=>{f.globalAlpha=.3+.6*gi;pisa(f,A.capR,470-ac*8,330,{so:0,fl:1});cic(470-ac*8+C.ax,-1,'#ffd0d8')});
    pisa(f,C,196+ac*8,330,{so:0});cic(196+ac*8-C.ax,1,'#e88a8a');
    /* donde se encuentran las dos manos */
    if(ac>0)suma(()=>halo(366,184,20+ac*20,`rgba(${AZU},${.7*ac})`));
    luz(.4,[{x:487,y:130,r:230,f:.9,col:`rgba(${AZU},.4)`,a:.26},{x:210,y:150,r:190,f:.8}])}};
 else if(cap==='zhe')PL[3]={n:'D2 P04 · El primero (Zhe)',dur:vis>=3?16.6:13.8,musica:0,mudo:[0,20],voz:[['d2_narrZ',.8,'voz',{d:4.8}],['d2_zhe1',8.6,'cap',{d:4}],...(vis>=3?[['d2_zhe2',13,'cap',{d:3.2}]]:[])],son:[[6.6,'fx_fragmento',.5],[7.9,'golpeMetal']],ton:[[.4,()=>{for(let i=0;i<10;i++)nota(440+i*22,i*.6,.9,.02+i*.004,'sine')}],[6.6,()=>cri(880,0,.06,2.4)]],
   pre(){dec();fg('cap',2.2);nec('capG',()=>fg('cap',5))},
   dib(t){const d=dec(),Z=[430,d.suelo],gar=[Z[0]+2,Z[1]-52],cerca=t>8.2,u=ease(t/5),N=60;
    if(!cerca){f.drawImage(d.im,0,0);arch(320,d.c[1],2.3,t*.3,{alin:1,nuc:.8,al:.7});pisa(f,fg('cap',2.2)[0],Z[0],Z[1],{so:.5,fl:1});
     /* el hilo de luz: viene del fondo, serpentea, rodea a Zhe y entra por su garganta */
     const pt=k=>{if(k<.7){const v=k/.7;return[lerp(-10,Z[0]-40,v),lerp(40,gar[1]-10,v)+Math.sin(v*14)*24*(1-v*.5)]}const v=(k-.7)/.3,an=3.4+v*6.283;return[Z[0]+Math.cos(an)*lerp(40,3,v),gar[1]-10*(1-v)+Math.sin(an)*lerp(16,2,v)]},k1=cl(t/6.6),k0=Math.max(0,k1-.5-ease((t-6.6)/.8)*.5);
     suma(()=>{for(const[w,al]of[[4,.14],[1.6,.4],[.67,.95]]){f.strokeStyle=`rgba(${w<1?'225,236,255':AZU},${al})`;f.lineWidth=w;f.beginPath();for(let i=0;i<=N;i++){const[x,y]=pt(lerp(k0,k1,i/N));i?f.lineTo(x,y):f.moveTo(x,y)}f.stroke()}const[hx,hy]=pt(k1);if(t<7.4)halo(hx,hy,12,`rgba(${AZU},.9)`);
      const en=ease((t-6.6)/.6)*(1-ease((t-7.4)/.8));if(en>0)halo(gar[0],gar[1],30*en,`rgba(${AZU},.9)`)});
     /* la pizarra: cuelga del cuello, se le cae de las manos y se rompe */
     const ca=cl((t-7.4)/.5),py=lerp(Z[1]-36,Z[1]-3,ca*ca);if(ca<1){f.fillStyle='#0f0e16';f.fillRect(sn(Z[0]-9),sn(py-1),14,10);f.fillStyle='#3a4048';f.fillRect(sn(Z[0]-8),sn(py),12,8);f.fillStyle='#dfe4f3';f.fillRect(sn(Z[0]-6),sn(py+2),6,.67);f.fillRect(sn(Z[0]-6),sn(py+4),4,.67)}
     else for(const[dx,w]of[[-14,6],[-5,5],[3,7]]){f.fillStyle='#0f0e16';f.fillRect(Z[0]+dx-.67,Z[1]-4.67,w+1.34,4.67);f.fillStyle='#3a4048';f.fillRect(Z[0]+dx,Z[1]-4,w,3.34)}
     motas(t,'190,210,255',40,.5);luz(.44,[{x:Z[0],y:Z[1]-40,r:150,f:.8},{x:320,y:d.c[1],r:200,f:.8}])}
    else{/* primer plano: se lleva la mano al cuello y habla */
     f.fillStyle='#04050c';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.4;f.drawImage(d.im,0,0);f.restore();pisa(f,A.capG[0],320,340,{so:0});
     const p=.5+.5*Math.sin(t*6);suma(()=>halo(322,228,26+p*10,`rgba(${AZU},${.5+.3*p})`));luz(.4,[{x:320,y:150,r:230,f:.85,col:`rgba(${AZU},.4)`,a:.2}])}}};
 else PL[3]={n:'D2 P04 · El primero',dur:5.2,musica:0,son:[[.6,'fx_holo_off',.5]],ton:[[.6,()=>cri(440,0,.04,3)]],
   pre(){dec();capF();sil('v',2);sil('p',2)},
   dib(t){const d=dec(),a=1-ease((t-.6)/2.4)*.8;f.drawImage(d.im,0,0);panel(PAN_I,a,()=>quieta(PAN_I,'v',t));panel(PAN_D,a,()=>quieta(PAN_D,'p',t,{fl:1}));
    pisa(f,capF()[0],320,d.suelo,{so:.5,fl:Math.floor(t/1.7)%2});luz(.44+.1*(1-a),[{x:142,y:144,r:150,f:.9*a},{x:498,y:144,r:150,f:.9*a},{x:320,y:d.suelo-20,r:100,f:.6}])}};

 /* D2 P05 · el fragmento del Reflejo: un anillo se abre, la esquirla baja flotando hasta la carta y se funden */
 PL[4]={n:'D2 P05 · El fragmento del Reflejo',dur:10,musica:2,son:[[4.4,'fx_fragmento',.9],[4.4,'fx_luz_blanca',.5]],voz:[['d2_narr1',5,'voz',{d:3.6}]],ton:[[.3,()=>cri(1047,0,.05,2.6)],[4.4,()=>{for(const[n,a]of[[659,0],[784,.3],[988,.6],[1319,.9]])cri(n,a,.06,2)}]],
  pre(){dec()},
  dib(t){const d=dec(),cx=350,cy=140,k=ease((t-.6)/3.8),hecho=t>4.4,fl=ease((t-4.4)/.25)*(1-ease((t-4.7)/1.8)),ex=cx+Math.sin(t*1.6)*10*(1-k),ey=lerp(-6,cy-58,k),la=.5+.5*Math.sin(t*(hecho?2:5)),bar=cl((t-4.4)/1.6);
   f.fillStyle='#04050c';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.34;f.drawImage(d.im,0,0);f.restore();arch(cx,-10,1.8,t*.3,{alin:1,nuc:.7,abre:ease(t/1),al:.8});
   /* el destello recorre todas las estanterías */
   if(hecho&&bar<1)suma(()=>{for(const c of d.cols){const dd=Math.abs(c.x-cx)/320,a=cl(1-Math.abs(bar-dd)*4);if(a>0){f.fillStyle=`rgba(${AZU},${.4*a})`;f.fillRect(c.x-22,0,44,d.ySuelo)}}});
   suma(()=>halo(cx,cy,130+la*16,`rgba(${AZU},${hecho?.42:.14+.1*k})`));
   gema(f,cx,cy,50,-1.4+t*.02,{grietas:hecho?lerp(G0,G1,ease((t-4.4)/1.6)):G0,rojaOn:0,caras:hecho?CAR:CAR0});
   if(!hecho){suma(()=>halo(ex,ey,28,`rgba(170,200,255,.8)`));esq(ex,ey,Math.sin(t*1.2)*.5,2.4,'b')}
   if(fl>0){f.fillStyle=`rgba(220,232,255,${fl*.92})`;f.fillRect(0,0,FW,FH)}
   luz(.5,[{x:cx,y:cy,r:220+la*20+(hecho?90:0),col:`rgba(${AZU},.5)`,a:.4},{x:ex,y:ey,r:hecho?0:80,f:.8}])}};

 /* D2 P06 · alguien más lo sabe: el capitán se va. A su espalda, la silueta que estaba de espaldas gira la cabeza */
 PL[5]={n:'D2 P06 · Alguien más lo sabe',dur:9.2,musica:0,mudo:[0,10],son:[[5.6,'fx_latido',.7]],voz:[['d2_narr2',2.2,'voz',{d:4.6}]],ton:[[5.6,()=>cri(1568,0,.07,3.4)]],
  pre(){dec();capF();sil('p',2)},
  dib(t){const d=dec(),cam=ease(t/5)*70,X=lerp(300,-40,ease(t/4.6))-cam,gira=t>5.6&&t<7.6,a=1-ease((t-7.4)/1),PN=[PAN_D[0]-cam,PAN_D[1],PAN_D[2],PAN_D[3]];f.drawImage(d.im,sn(-cam),0);f.drawImage(d.im,sn(FW-cam),0);
   panel(PN,a,()=>{f.globalAlpha=cl(a*2);quieta(PN,'p',t,{fl:!gira})});
   pisa(f,capF()[paso(t,5)],X,d.suelo,{so:.5,fl:1});if(t<4.4)pasos(t,.42,.4);
   luz(.5+.14*(1-a),[{x:PN[0]+80,y:144,r:160,f:.9*a},{x:X,y:d.suelo-24,r:90,f:.6}])}};

 /* D2 P07 · la niebla se abre: deja un pasillo limpio hasta las estrellas. Las agujas se encienden a su paso, como una guardia de honor */
 PL[6]={n:'D2 P07 · La niebla se abre',dur:10,musica:3,amb:'amb_velo',son:[[3.4,'fx_subida',.6]],ton:[[.4,()=>{for(let i=0;i<16;i++)cri(PENTA[(i*3)%8],i*.5,.04,2.2)}],[5,()=>{for(const n of[523,659,784,1047])cri(n,0,.05,4)}]],
  pre(){nec('bos1',()=>bosque(1));bg();nave(56)},
  dib(t){const d=A.bos1,nv=nave(56),X=40+ease(t/9.4)*440,Y=140+Math.sin(t)*2,cyN=Y+nv.height/2,k=ease(t/5),ng=ease((t-9)/.9);cielo(80+t*5,30);estrellas(t,1);
   /* la niebla, menos el pasillo que se abre delante de la nave */
   const NB=18,bor=(i,s2)=>{const u=i/NB,x=lerp(X-30,FW+4,u);return[x,cyN+s2*(u*(20+110*k)+Math.sin(u*9+t*.5+s2)*7*u+Math.sin(u*23+s2*2)*4*u)]};
   f.save();f.beginPath();f.rect(0,0,FW,FH);f.moveTo(X-30,cyN);for(let i=1;i<=NB;i++)f.lineTo(...bor(i,-1));for(let i=NB;i>=1;i--)f.lineTo(...bor(i,1));f.closePath();f.clip('evenodd');f.drawImage(d.im,0,0);f.restore();
   for(const s2 of[-1,1])for(let i=1;i<=NB;i++){const[bx,by]=bor(i,s2),r=14+h2(i,s2+3)*18,g2=f.createRadialGradient(bx,by,0,bx,by,r);g2.addColorStop(0,'rgba(176,200,228,.55)');g2.addColorStop(1,'rgba(176,200,228,0)');f.fillStyle=g2;f.fillRect(bx-r,by-r,r*2,r*2)}
   suma(()=>{for(const[x,y,dd]of d.tips){if(x>X+90)continue;const b=cl((X+90-x)/60)*(.6+.4*Math.sin(t*2.4+x));halo(x,y,12+dd*16,`rgba(${AZU},${.8*b})`);f.fillStyle='#e8f0ff';f.fillRect(sn(x-.67),sn(y-.67),1.34,1.34)}});
   tobera(X+2,cyN,nv.height*.5,t,1.1);f.drawImage(nv,sn(X),sn(Y));motas(t,'232,244,255',50,.5);
   luz(.14,[{x:320,y:140,r:460,f:.9}]);if(ng>0){f.fillStyle=`rgba(0,0,0,${ng})`;f.fillRect(0,0,FW,FH)}}};
 return PL}

/* ================= registro ================= */
const TEX=()=>({d1_narr1:'Al cruzar la Frontera, una de las luces de la carta se volvió reflejo.',d1_narr2:'Apunta al corazón del Velo, donde los cristales hablan.',
 d1_cri1:'Llega la llave rota. La conocemos. La hemos visto antes, en otras manos.',d1_cri_eco:'Trae el Eco de los leviatanes. Una luz más. Pesa, ¿verdad?',d1_cri_zumbido:'Trae el Zumbido del Enjambre. Una luz más. Pesa, ¿verdad?',
 d1_cap:'Entonces que nos examinen. Y rápido: la Armada también ha visto la luz.',
 d2_arc1:'Has escuchado, has recordado y has dicho la verdad. Te diremos lo que guardamos.',
 d_arc2:'Esa carta no es un mapa. Es un pedazo de una llave: la llave del Arca. La hicieron los que vinieron antes de todos, y la partieron para que nadie abriera la puerta solo.',
 d2_arc3:'No eres el primero que la lleva. Uno llegó a la puerta y falló, y empezó de nuevo sin recordar nada. Otro la llevó después, sigue vivo y aún la busca.',
 d2_narrV:'El cristal enseña al primero. Tiene la cara de Varo y su cicatriz.',d2_varo1:'…Entonces la baliza decía la verdad. No otra vez.',d2_varo2:'La marca de la carta y la de mi mano. Siempre fueron la misma.',
 d2_narrZ:'Del fondo del Archivo sale una voz de mujer y vuelve a su dueña.',d2_zhe1:'…¿Me oís? Es mi voz. Me la han devuelto.',d2_zhe2:'Hablaba sin mí. Ahora habla conmigo.',
 d2_narr1:'El fragmento del Reflejo se funde con la carta.',d2_narr2:'Ya sabes qué llevas. Y que alguien más lo sabe.',
 d3_arc1:'Has roto lo que guardábamos. Aun así, te diremos lo que es tuyo.',d3_narr1:'El Archivo enseña dos siluetas que llevaron la carta antes que tú. No dice quiénes eran.',
 d3_narr2:'El fragmento del Reflejo se funde con la carta. Ya sabes qué llevas. Y que alguien más lo sabe.'});
const QU={cri:['Los cristales del Velo','#7ddcf7'],arch:['El Archivero','#b8a8e8']};
/* enganche en el juego: la apertura y, según cómo acabe el examen del Archivero, el final cálido o el frío */
if(typeof CAMP_DATOS!=='undefined'&&CAMP_DATOS.velo){CAMP_DATOS.velo.cineInicio='d1';Object.defineProperty(CAMP_DATOS.velo,'cineFinal',{enumerable:true,configurable:true,get:()=>typeof P!=='undefined'&&P&&P.finalVelo==='calido'?'d2':'d3'})}
Object.assign(CINE.PELIS,{d1:K=>({planos:planosD1(K),textos:TEX(),quien:QU,amb:null,ambC:'amb_velo'}),d2:K=>({planos:planosFinal(K,0),textos:TEX(),quien:QU,amb:null,ambC:'amb_archivo'}),d3:K=>({planos:planosFinal(K,1),textos:TEX(),quien:QU,amb:null,ambC:'amb_archivo'})});
})();
