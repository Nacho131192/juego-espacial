/* La Sombra del Leviatán: animaciones del cambio de sector, la victoria y la derrota, a tinta (piezas en tinta-momentos.js)
   1) Caída del jefe (en el combate): cámara lenta, cadena de explosiones, destello, onda expansiva y rótulo.
   2) Carta de navegación: el sector conquistado recibe su sello, la ruta se traza hasta el siguiente y la vista se acerca.
   3) Salto hiperespacial: rayas de velocidad y llegada con el nombre del sector.
   Se pueden saltar tocando: el primer toque lleva a la llegada, el segundo termina. */

/* ---------- 1) caída del jefe ---------- */
/* los que la historia dice que no mueren (Ojo Rojo, Hask, Ámbar, Venn y el Cazador del Comprador) no estallan: escapan heridos.
   Las naves insignia de Hask no están: esas arden y él sale en su lanzadera, que el combate ya cuenta por su lado */
const HUYEN=['ojo','ojorec','ojorec2','haskarm','ambar','corbetavenn','vennarmadura','cazadorJ'];
function empezarCaida(e){const lug=!!e.E.lug;IMPACTO.da(lug?'baja':'jefe',Math.atan2(e.y-C.pl.y,e.x-C.pl.x),lug?1.4:1);C.caida={x:e.x,y:e.y,k:e.sk||e.k,t:0,dur:lug?1.6:2.6,lento:lug?.5:.9,sig:0,final:0,onda:0,lug,huye:HUYEN.includes(e.k)&&!lug,fuga:0,
  dir:e.x<CW/2?-1:1,
  nombre:e.E.n.split(',')[0],fem:['brasa','escarcha','centinela','reina'].includes(e.k)};C.finJefe=C.t+C.caida.dur+1.7}
/* devuelve el dt que usa el combate: más lento al principio de la caída */
function tiempoCaida(dt){const K=C.caida;if(!K)return dt;const d=K.t<K.lento?dt*.4:dt;K.t+=d;
 if(!K.final){K.sig-=d;C.shake=Math.max(C.shake,.08);
  if(K.sig<=0){K.sig=.11+Math.random()*.06;const s=spr[K.k]&&spr[K.k][0],w=s?s.width*.4:30,h=s?s.height*.4:30;boom(K.x+(Math.random()-.5)*w*2,K.y+(Math.random()-.5)*h*2,22+Math.random()*16);C.fx.push({x:K.x+(Math.random()-.5)*w*1.6,y:K.y+(Math.random()-.5)*h*1.6,vx:0,vy:0,life:.18,col:'#fff2c0',big:1});sfx('explosion',K.x)}
  if(K.t>=K.dur){K.final=1;if(K.huye){K.destello=.25;boom(K.x,K.y,40);C.shake=.3;sfx('salto',K.x)}else{K.destello=.7;boom(K.x,K.y,90);C.shake=.6;sfx('explosionG',K.x)}mostrarSello(K)}}
 else{K.onda+=d*320;if(K.destello>0)K.destello-=d;if(K.huye)K.fuga+=d}
 return d}
function dibujaCaida(g){const K=C.caida;if(!K)return;
 if(!K.final){const s=spr[K.k],fl=flash[K.k];if(s){const im=(C.t*14|0)%7===0&&fl&&!OPC.calma?fl[0]:s[0],jx=(Math.random()-.5)*4,jy=(Math.random()-.5)*4;g.drawImage(im,(K.x-im.width/2+jx)|0,(K.y-im.height/2+jy)|0)}}
 else if(K.huye){/* retrocede herido y escapa: humo, chispas y una estela que se pierde por el borde */
  const s=spr[K.k],u=K.fuga,v=u*u*520,X=K.x+K.dir*v*.5,Y=K.y-v;
  if(s&&Y>-s[0].height){const im=s[0];for(let i=1;i<=4;i++){g.globalAlpha=.16*(5-i)/4;g.drawImage(im,(X-K.dir*i*v*.035-im.width/2)|0,(Y+i*v*.07-im.height/2)|0)}g.globalAlpha=1;g.drawImage(im,(X-im.width/2+(Math.random()-.5)*2)|0,(Y-im.height/2)|0);
   for(let i=0;i<5;i++){g.fillStyle=i%2?'#ff9a3c':'#4a4e56';g.globalAlpha=.7;g.fillRect((X+(Math.random()-.5)*im.width*.6)|0,(Y+im.height*.2+Math.random()*im.height*.5)|0,2,2)}g.globalAlpha=1}
  if(K.destello>0){g.globalAlpha=fogonazo(Math.min(1,K.destello*1.4));g.fillStyle='#ffffff';g.fillRect(0,0,CW,CH);g.globalAlpha=1}}
 else{if(K.onda<CW){const w=Math.max(0,1-K.onda/CW);for(const[an,col]of[[11,'#050409'],[6,'#ffffff'],[2.4,'#ffd91a']]){g.strokeStyle=col;g.lineWidth=an*w;g.beginPath();g.ellipse(K.x,K.y,K.onda,K.onda*.7,0,0,6.283);g.stroke()}}
  if(K.destello>0){g.globalAlpha=fogonazo(Math.min(1,K.destello*1.4));g.fillStyle='#ffffff';g.fillRect(0,0,CW,CH);g.globalAlpha=1}}}
/* sello que cae de golpe sobre la pantalla */
function mostrarSello(K){const hud=UI.querySelector('.hud');if(!hud)return;const d=document.createElement('div');d.className='sello'+(K.lug?' peq':'');
 d.innerHTML=`<b>¡${K.nombre} ${K.huye?'huye':K.fem?'derrotada':'derrotado'}!</b><span>${K.lug?'Élite abatida':'Sector '+C.cfg.sector+' superado'}</span>`;hud.appendChild(d)}

/* ---------- 2 y 3) carta de navegación y salto hiperespacial ---------- */
const ROMANOS=['','I','II','III','IV','V','VI'];
/* sitio de cada sector en la carta de navegación: con tres, los de siempre; con más, en zigzag de izquierda a derecha */
const posCarta=n=>n===3?[[124,250],[326,196],[520,250]]:Array.from({length:n},(_,i)=>[104+i*432/(n-1),i%2?188:258]);
/* cierra una animación a pantalla completa y atiende a los toques: el primero lleva a tCorte, el segundo termina */
function paginaT(TOT,tCorte,dib,cb){const[c,x]=cv2(W,H);c.className='cine-trans';JUEGO.appendChild(c);escena='transicion';let t0=performance.now(),salto=0,vivo=1,ult=0;
 const cerrar=()=>{if(!vivo)return;vivo=0;c.remove();removeEventListener('keydown',tecla);cb()},toque=()=>{const t=(performance.now()-t0)/1000+salto;if(t<tCorte)salto+=tCorte-t;else cerrar()},tecla=e=>{if([' ','Enter','Escape'].includes(e.key)){e.preventDefault();toque()}};
 c.addEventListener('pointerdown',toque);addEventListener('keydown',tecla);
 const paso=()=>{if(!vivo)return;const t=(performance.now()-t0)/1000+salto,dt=Math.min(.05,Math.max(0,t-ult));ult=t;try{x.setTransform(R,0,0,R,0,0);x.globalAlpha=1;dib(x,t,dt)}catch(e){console.error(e);cerrar();return}if(t>=TOT){cerrar();return}requestAnimationFrame(paso)};requestAnimationFrame(paso)}
const estrellasT=(x,n,s,t=0,v=0)=>{const r=rngE(s);for(let i=0;i<n;i++){const z=r(),X=((r()*W-t*v*(.3+z))%W+W)%W,Y=r()*H;x.fillStyle=z>.75?'#ffffff':'#6a6284';const q=z>.9?1.8:z>.6?1.2:.8;x.fillRect(X,Y,q,q)}};
/* mancha que tapa la pantalla en diagonal, para pasar de una viñeta a otra (k de 0 a 1) */
const tapaT=(x,k,col='#050409')=>{if(k<=0)return;const b=k*(W+160);figT(x,[-10,-10,b,-10,b-150,H+10,-10,H+10]);x.fillStyle=col;x.fill()};
function transicionSector(de,a,cb){const S=sectoresDe(),pos=posCarta(S.length),T_C=3.3,T_H=1.9,T_L=2.7,camp=campTinta(),A=acentoDe(camp),fondoN=fondoMapa(),nom=S[a-1].n,sonido={},una=(k,f)=>{if(!sonido[k]){sonido[k]=1;f()}},esferas=S.map(s=>planet(15,s.pc));
 const[x0,y0]=pos[de-1],[x1,y1]=pos[a-1];
 function carta(x,t){const z=1+suavT((t-2.4)/.9)*3.4,cam=suavT((t-2.4)/.9);x.fillStyle='#050409';x.fillRect(0,0,W,H);x.save();x.translate(W/2,H/2);x.scale(z,z);x.translate(-(W/2+(x1-W/2)*cam),-(H/2+(y1-H/2)*cam));
  brochazoT(x,310,236,330,62,-.12,A[2],a*7+3);brochazoT(x,340,222,230,24,-.12,A[1],a*7+5);estrellasT(x,110,7);
  /* lo propio de cada campaña: leviatanes en la corriente, la marea que avanza, la niebla que tapa el destino, los anillos del Arca */
  if(camp==='leviatan')for(let i=0;i<3;i++){const u=(t*.07+i*.34)%1;ballenaT(x,-60+u*760,204+i*30-Math.sin(u*6)*10,.17+.05*i,'#050409',A[0],-.12)}
  if(camp==='enjambre')for(const[col,r]of[['#050409',3],[A[1],0]]){x.fillStyle=col;for(let i=0;i<40;i++){const av=entraT(t/3)*74+((i*31)%46);x.beginPath();x.arc(W-av+40,i/40*H,17+((i*13)%11)+r,0,6.283);x.fill()}}
  if(camp==='arca')for(const p of pos)for(let r=0;r<2;r++){x.strokeStyle=A[0];x.lineWidth=1.4;x.setLineDash([4,5]);x.lineDashOffset=t*(r?-9:7);x.beginPath();x.ellipse(p[0],p[1],36+r*9,13+r*5,r?.5:-.4,0,6.283);x.stroke();x.setLineDash([])}
  for(let i=0;i<S.length-1;i++){const[ax,ay]=pos[i],[bx,by]=pos[i+1];if(i+1<de)rutaT(x,ax,ay,bx,by,{an:2.4,col:'#6a6284',m0:25,m1:25});else if(i+1===de){rutaT(x,ax,ay,bx,by,{an:1.6,col:'#4a4260',guion:[2,4],m0:25,m1:25});const k=suavT((t-.95)/1);if(k>.05)rutaT(x,ax,ay,ax+(bx-ax)*k,ay+(by-ay)*k,{an:4,col:'#ffd91a',m0:25,m1:25*k})}else rutaT(x,ax,ay,bx,by,{an:1.6,col:'#4a4260',guion:[2,4],m0:25,m1:25})}
  S.forEach((s,i)=>{const[X,Y]=pos[i],e=esferas[i],des=i+1===a,q=filoT(e,'#050409',3);if(des)pinchosT(x,X,Y,27,16,8,'#ffd91a',t*.4);x.fillStyle='#050409';x.beginPath();x.arc(X,Y,26,0,6.284);x.fill();x.strokeStyle=des?'#ffd91a':i+1<=de?A[0]:'#6a6284';x.lineWidth=des?4:2.4;x.beginPath();x.arc(X,Y,23,0,6.284);x.stroke();x.drawImage(q,X-q.width/2,Y-q.height/2);
   letraT(x,'Sector '+ROMANOS[i+1],X,Y+40,10,'#b3acc6');letraT(x,s.n,X,Y+53,14,i+1<=a?'#ffffff':'#857d9c');
   const ks=i+1<de?1:i+1===de?entraT((t-.35)/.16):0;if(ks>0){const sc=1+(1-ks)*2.4;x.save();x.translate(X,Y+2);x.rotate(-.22);x.scale(sc,sc);x.globalAlpha=ks;x.fillStyle='#050409';figT(x,[-34,-11,38,-11,33,11,-39,11]);x.fill();x.fillStyle=A[0];figT(x,[-31,-8.6,34,-8.6,30,8.6,-35,8.6]);x.fill();x.font='17px "Jersey 10"';x.textAlign='center';x.fillStyle='#ffffff';x.fillText('Vencido',0,5.6);x.restore()}});
  if(t>.35)una('sello',()=>sfx('sello'));
  /* la nave recorre la ruta nueva */const kn=suavT((t-1.15)/1.1);if(t>1)naveT(x,x0+(x1-x0)*kn,y0+(y1-y0)*kn,.3,t,{giro:Math.atan2(y1-y0,x1-x0),llama:kn>0&&kn<1?16:5});
  x.restore();if(t<2.7){const o=1-suavT((t-2.4)/.3);x.save();x.globalAlpha=o;x.translate(-(1-entraT(t/.25))*320,0);losaT(x,[-10,-10,330,-10,270,72,-10,92],A);tituloT(x,'Rumbo al sector '+ROMANOS[a],20,56,40);x.restore()}
  tapaT(x,(t-T_C+.3)/.3)}
 function hiper(x,u){const p=OPC.calma?0:u*14|0,vx=470,vy=170;x.fillStyle='#050409';x.fillRect(0,0,W,H);const q=entraT(u/.5);x.fillStyle=A[2];x.beginPath();x.arc(vx,vy,90*q+u*40,0,6.284);x.fill();x.fillStyle=A[1];x.beginPath();x.arc(vx,vy,46*q+u*22,0,6.284);x.fill();x.fillStyle='#ffffff';x.beginPath();x.arc(vx,vy,12*q+u*9,0,6.284);x.fill();
  rayasT(x,vx,vy,60,70-u*20,760,A[1],3+p,0,1.3);rayasT(x,vx,vy,46,110-u*30,760,'#ffffff',90+p,0,.9);rayasT(x,vx,vy,14,130,760,A[0],40+p,0,2.2);
  const m=OPC.calma?0:1.6;naveT(x,40+entraT(u/.5)*170+saleT((u-1.35)/.5)*340,236+Math.sin(u*50)*m-saleT((u-1.35)/.5)*70,1.75-saleT((u-1.35)/.5)*1.3,u,{giro:-.2,llama:120});
  tapaT(x,1-u/.22);if(u>T_H-.16){x.globalAlpha=fogonazo((u-T_H+.16)/.16);x.fillStyle='#ffffff';x.fillRect(0,0,W,H);x.globalAlpha=1}}
 const[tm,L]=(()=>{const[,g]=cv2(8,8);return encajaT(g,nom,350,76,3)})();
 function llegada(x,v){x.drawImage(fondoN,0,0,W,H);x.fillStyle='#05040966';x.fillRect(0,0,W,H);naveT(x,430+entraT(v/1.1)*120,250-entraT(v/1.1)*22,.95,v,{giro:-.16,llama:26+40*(1-entraT(v/1.1))});
  const k=entraT((v-.12)/.28);x.save();x.translate(-(1-k)*480,0);const al=L.length*tm*.74;losaT(x,[-10,64,450,64,392-al*.1,98+al+16,-10,98+al+42],A);x.fillStyle='#050409';x.font='17px "Jersey 10"';x.textAlign='left';x.fillText('Sector '+ROMANOS[a],24,86);L.forEach((l,i)=>tituloT(x,l,22,92+tm*.66+i*tm*.74,tm,{giro:-.045}));x.restore();
  if(v>.6){const k2=entraT((v-.6)/.3),D=lineasT(x,S[a-1].d,14,330),y=98+al+50;x.save();x.globalAlpha=k2;D.forEach((l,i)=>letraT(x,l,24,y+14+i*16,14,'#ffffff','left'));x.restore()}
  if(v<.2){x.globalAlpha=fogonazo(1-v/.2);x.fillStyle='#ffffff';x.fillRect(0,0,W,H);x.globalAlpha=1}tapaT(x,(v-T_L+.25)/.25)}
 paginaT(T_C+T_H+T_L,T_C+T_H,(x,t)=>{if(t<T_C)carta(x,t);else if(t<T_C+T_H){una('salto',()=>sfx('salto'));hiper(x,t-T_C)}else{una('nivel',()=>sfx('llegada'));llegada(x,t-T_C-T_H)}},cb)}

/* ---------- victoria final: el Acorazado partido en dos, estallidos y el rótulo ---------- */
function cinematicaVictoria(cb){const A=acentoDe(),ac=granT('acorazado',360,230),fl=ac&&filoT(ac,'#ffffff',3),COL=Object.values(ACENTOS).map(q=>q[0]),sonido={},una=(k,f)=>{if(!sonido[k]){sonido[k]=1;f()}},EXP=Array.from({length:16},(_,i)=>({t:.05+i*.24,x:(h2r(i,3)-.5)*220,y:(h2r(i,7)-.5)*150,r:16+h2r(i,9)*30}));
 const T_R=3.7,F=Array.from({length:18},(_,i)=>({t:T_R+.5+i*.2,x:40+h2r(i,21)*560,y:30+h2r(i,33)*190,r:22+h2r(i,5)*26,c:COL[i%COL.length]}));
 paginaT(7.6,T_R+.2,(x,t)=>{x.fillStyle='#050409';x.fillRect(0,0,W,H);
  if(t<T_R){brochazoT(x,330,200,360,96,-.3,A[2],5);brochazoT(x,350,180,250,42,-.3,A[1],8);estrellasT(x,120,3,t,5);una('boom',()=>sfx('explosionG'));const k=suavT(t/3.4),cx=390,cy=150,mv=OPC.calma?0:Math.max(0,1-t)*4;rayasT(x,cx,cy,50,60+t*60,700,A[0],4);
   if(fl){const hw=fl.width/2;for(const[l,s]of[[0,-1],[1,1]]){x.save();x.translate(cx+s*(hw/2+k*64)+Math.sin(t*80)*mv,cy+s*k*22);x.rotate(s*k*.32);x.drawImage(fl,l*hw,0,hw,fl.height,-hw/2,-fl.height/2,hw,fl.height);x.restore()}}
   for(const e of EXP){const d=t-e.t;if(d<0||d>1)continue;const v=(e.x|0)&1,f=Math.min(EX_N-1,d*EX_N|0),q=explosionT(Math.round(e.r),v,f);x.drawImage(q,cx+e.x-q.width/2,cy+e.y-q.height/2);if(d<.06)una('e'+e.t,()=>sfx('explosion'))}
   naveT(x,-60+t*88,292+Math.sin(t*1.6)*4,1.05,t,{llama:40});tapaT(x,(t-T_R+.25)/.25)}
  else{const u=t-T_R,p=OPC.calma?0:u*9|0;una('fan',()=>sfx('victoriaJ'));losaT(x,[-10,-10,W+10,-10,W+10,H+10,-10,H+10],A);rayasT(x,W/2,170,64,150,560,'#050409',12+p,0,1.6);rayasT(x,W/2,170,40,190,560,'#ffffff',60+p);
   for(const f of F){const d=u+T_R-f.t;if(d<0||d>.7)continue;const q=entraT(d/.2)*(1-saleT((d-.4)/.3)),s=estrellaT(f.r,11,f.c,f.x&3);if(d<.05)una('f'+f.t,()=>sfx('estrella'));if(q>.03)x.drawImage(s,f.x-s.width*q/2,f.y-s.height*q/2,s.width*q,s.height*q)}
   const z=1.9-.9*entraT(u/.18);tituloT(x,'¡Victoria!',W/2,212,132,{ali:'center',e:z,giro:-.07,borde:13});
   if(u>.6){const k=entraT((u-.6)/.25);figT(x,[-10,262,W*k+10,246,W*k-4,286,-10,300]);x.fillStyle='#050409';x.fill();if(k>.9){x.save();x.translate(W/2,281);x.rotate(-.025);x.font='21px "Jersey 10"';x.textAlign='center';x.fillStyle='#ffffff';x.fillText('El Almirante ha caído. Los tres sectores son tuyos.',0,0);x.restore()}}
   tapaT(x,1-u/.25);tapaT(x,(t-7.35)/.25)}},cb)}

/* ---------- derrota ----------
   En el combate: cámara lenta, el color se apaga, el capitán se desploma (o la nave estalla) y aparece el aviso.
   Después: la nave a la deriva, con las luces apagándose una a una y la baliza de emergencia cada vez más lenta. */
function empezarMuerte(){if(C.muerte)return;const p=C.pl;C.muerte={r:0,x:p.x,y:p.y,ship:!!C.ship,ang:p.ang??-Math.PI/2,face:p.face||1,sig:0,aviso:0,fin:0};p.inv=99;C.eb=[];sfx('derrota');IMPACTO.da('caido',C.muerte.ang)}
function tiempoMuerte(dt){const M=C.muerte;if(!M)return dt;M.r+=dt;const d=dt*(M.r<1.8?.3:.55);
 if(M.ship&&M.r<1.7){M.sig-=dt;if(M.sig<=0){M.sig=.14;const s=spr.ship[0];boom(M.x+(Math.random()-.5)*s.width*.7,M.y+(Math.random()-.5)*s.height*.7,16);sfx('explosion',M.x)}}
 if(M.ship&&M.r>=1.7&&!M.estallo){M.estallo=1;boom(M.x,M.y,90);C.shake=.6;sfx('explosionG',M.x)}
 if(M.r>1.3&&!M.aviso){M.aviso=1;const hud=UI.querySelector('.hud');if(hud){const e=document.createElement('div');e.className='sello gris';e.innerHTML=`<b>${M.ship?'Nave destruida':'Has caído'}</b><span>Fin de la travesía</span>`;hud.appendChild(e)}}
 if(M.r>=3.2&&!M.fin){M.fin=1;terminar(false)}return d}
/* el capitán cae de espaldas, soltando el arma (poses.js), y tarda lo que dura la cámara lenta. La sombra va bajo los demás; el cuerpo, por encima */
const capCaido=(g,capa)=>{const M=C.muerte,F=spr.cap&&figuraT('cap');return!!(F&&F.hum&&dibujaCaidoT(g,{x:M.x,y:M.y,vx:-M.face*9},Math.min(.94,M.r*.62),F,capa))};
function dibujaMuerte(g){const M=C.muerte;if(!M)return;
 /* llega aquí con la mezcla de luces puesta: un cuerpo se dibuja con la normal */g.globalCompositeOperation='source-over';
 /* el capitán se desploma; la nave tiembla hasta estallar */
 if(!M.ship){const s=spr.cap&&spr.cap[0];if(!capCaido(g,2)&&s){const caida=Math.min(1,M.r/.7),a=caida*Math.PI/2*M.face,rebote=caida>=1?0:Math.sin(caida*Math.PI)*3;
   g.save();g.translate(M.x,M.y+s.height/2-rebote);g.rotate(a);g.drawImage(s,-s.width/2,-s.height,s.width,s.height);g.restore()}}
 else if(M.r<1.7){const s=spr.ship[0];g.save();g.translate(M.x+(Math.random()-.5)*3,M.y+(Math.random()-.5)*3);g.rotate(M.ang+Math.PI/2);g.drawImage(s,-s.width/2,-s.height/2);g.restore()}
 /* la tinta se cierra sobre el caído */
 const r=M.r<2.2?430-suavT(M.r/1.7)*(M.ship&&M.r<1.7?250:352):78*(1-suavT((M.r-2.3)/.6));irisT(g,M.x,M.y,M.r>3?0:Math.max(0,r),CW,CH)}

/* después: la nave a la deriva, apagada, y quien te perseguía, que llega */
function cinematicaDerrota(cb){const A=acentoDe(),camp=campTinta(),T_ALC=3.6,luces=Array.from({length:7},(_,i)=>({x:(h2r(i,4)-.5)*26,y:(h2r(i,8)-.5)*58,t:.7+i*.42})),nave=spr.ship&&spr.ship[0];
 paginaT(8.6,T_ALC+1,(x,t,dt)=>{x.fillStyle='#050409';x.fillRect(0,0,W,H);const u=t-T_ALC,k=suavT(u/1.6),X=330+Math.min(t,7)*5,Y=134-Math.min(t,7)*2,z=1.7-suavT(t/6)*.6,a=.5+t*.07;
  brochazoT(x,330,150,340,74,-.2,'#17131f',6);brochazoT(x,300,140,220,26,-.2,'#2b2438',9);estrellasT(x,120,11,t,4);
  /* quien te alcanza: cada campaña tiene el suyo. Primero, su sombra */
  if(u>0){x.save();if(camp==='leviatan'){const bx=W+230-k*250,by=Y+34;x.save();x.translate(bx,by);x.scale(-1,1);for(const[col,o]of[['#ffffff',3],['#050409',0],[A[1],-3]]){figT(x,[-150-o,-8,-96,-26-o,60,-30-o,140+o,-10,128,16+o,-90,24+o]);x.fillStyle=col;x.fill()}x.fillStyle='#050409';for(let i=0;i<9;i++)x.fillRect(-88+i*20,-24,4,42);x.fillStyle='#ffd91a';x.fillRect(110,-8,10,7);x.restore();if(u>1.2){const e=entraT((u-1.2)/.2);rutaT(x,bx-126,by-4,bx-126+(X+8-bx+126)*e,by-4+(Y-by+4)*e,{an:2,col:'#ffffff',m0:0,m1:0})}}
   else if(camp==='enjambre')for(const[col,o]of[['#ffffff',3.4],['#050409',1.6],[A[1],-.6]]){x.fillStyle=col;for(let i=0;i<54;i++){const an=i*2.4,r=(1-k)*330+56+((i*37)%46);x.beginPath();x.arc(X+Math.cos(an)*r,Y+Math.sin(an)*r*.7,15+((i*13)%13)+o,0,6.284);x.fill()}}
   else if(camp==='velo'){const ox=W+20,oy=-20,an=Math.atan2(Y-oy,X-ox),ab=.17*k;x.fillStyle=A[1];x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+Math.cos(an-ab)*900,oy+Math.sin(an-ab)*900);x.lineTo(ox+Math.cos(an+ab)*900,oy+Math.sin(an+ab)*900);x.fill();x.fillStyle='#ffffff';x.beginPath();x.ellipse(X,Y,62*k,46*k,0,0,6.284);x.fill()}
   else if(camp==='arca'){const q=suavT((u-.7)/.6);if(q>0)for(const d of[-34,34]){x.fillStyle=A[0];x.beginPath();x.ellipse(W*.8+d,Y-56,17,17*q*.62,d>0?.34:-.34,0,6.284);x.fill();x.fillStyle='#ffffff';x.beginPath();x.ellipse(W*.8+d,Y-56,6,8*q*.7,0,0,6.284);x.fill()}}
   else[[-210,-90,.6],[250,-70,2.5],[120,150,4]].forEach(([dx,dy],i)=>{const cx=X+dx*(2-k),cy=Y+dy*(1.8-k*.8),a2=Math.atan2(Y-cy,X-cx);x.fillStyle=A[1];x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a2-.16)*210,cy+Math.sin(a2-.16)*210);x.lineTo(cx+Math.cos(a2+.16)*210,cy+Math.sin(a2+.16)*210);x.fill();x.save();x.translate(cx,cy);x.rotate(a2);for(const[col,o]of[['#ffffff',4],['#050409',2],[A[0],0]]){figT(x,[24+o*1.6,0,-18-o,-19-o*1.2,-10,0,-18-o,19+o*1.2]);x.fillStyle=col;x.fill()}x.fillStyle='#ffd91a';x.fillRect(6,-2.4,7,4.8);x.restore();if(!i&&u>1.2){const e=entraT((u-1.2)/.2);rutaT(x,cx,cy,cx+(X-6-cx)*e,cy+(Y-cy)*e,{an:2,col:'#ffffff',m0:20,m1:0})}});x.restore()}
  /* la nave, en silueta, con las ventanillas que se apagan */
  if(nave){naveT(x,X,Y,z,t,{giro:a-1.57,sil:'#1b1626',filo:u>0&&camp==='velo'?'#050409':'#ffffff'});x.save();x.translate(X,Y);x.rotate(a);x.scale(z,z);for(const l of luces)if(t<l.t||t<l.t+.22&&(t*20|0)%2&&!OPC.calma){x.fillStyle='#ffd91a';x.fillRect(l.x-1.1,l.y-.9,2.2,1.8)}x.restore();
   /* humo: bocanadas de tinta que se quedan atrás */for(let i=0;i<9;i++){const c=(t*.42+i/9)%1,px=X-20-c*150,py=Y+8+Math.sin(i*2.1)*20*c-c*26,r=4+c*15;for(const[col,o]of[['#050409',2],['#2b2438',0]]){x.fillStyle=col;x.beginPath();x.arc(px,py,Math.max(0,(r+o)*(1-saleT((c-.6)/.4))),0,6.284);x.fill()}}}
  if(t>1.1){const e=entraT((t-1.1)/.25);x.save();x.translate(-(1-e)*W,0);losaT(x,[-10,250,W+10,216,W+10,318,-10,334],A);tituloT(x,'Tu viaje acaba aquí',W/2,302,70,{ali:'center',giro:-.035});x.restore()}
  if(u>.5){x.globalAlpha=entraT((u-.5)/.4);letraT(x,'Pero tu nombre sigue corriendo de boca en boca.',W/2,347,14,'#ffffff');x.globalAlpha=1}
  tapaT(x,1-t/.3);tapaT(x,(t-8.35)/.25)},cb)}
