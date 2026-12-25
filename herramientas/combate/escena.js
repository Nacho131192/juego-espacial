/* Laboratorio de estilos de combate · la escena.
   El combate es el del juego (pasoCombate, con el piloto automático). Aquí solo cambia cómo se pinta, y por piezas:
   suelo, personajes, disparos, luz y marcador. Cada pieza puede ir en 0 (como está), A, B o C. */
const PIEZAS=['suelo','pers','fx','luz','hud'],MIX={suelo:'A',pers:'A',fx:'A',luz:'A',hud:'A'};
const FONDO_0='pla|rojo|0|2',DURA=60;
const EV=[],CALCOS=[],MUERTOS=[];let SUELOS={},SOLC=new Map(),semSim=1;

/* ---------- el combate de prueba: siempre el mismo ---------- */
const ENTRADAS=[[-14,205],[W+14,232],[150,46],[470,52],[W+14,120],[-14,130],[330,44]];
let rSim=rngE(7),nEnt=0;const azar0=Math.random;
/* azar con semilla y esperas en tiempo del combate (el juego usa setTimeout para ráfagas y estallidos en cadena): así sale siempre igual,
   se cambie de estilo, se pause o vaya a cámara lenta */
let ESPERAS=[];
function conAzar(f){const m=Math.random,s=window.setTimeout;Math.random=rSim;window.setTimeout=(fn,ms=0)=>{ESPERAS.push([(C?C.t:0)+ms/1000,fn]);return 0};try{return f()}finally{Math.random=m;window.setTimeout=s}}
function montaEscena(){rSim=rngE(4242);nEnt=0;EV.length=CALCOS.length=MUERTOS.length=ESPERAS.length=0;SOLC.clear();
 OPC.consejos=false;OPC.dialogos=false;OPC.sacudida=true;OPC.numeros=true;OPC.sonido=0;OPC.musica=0;LEG.prologo=1;LEG.fichas=new Proxy({},{get:()=>1});LEG.gritos=new Proxy({},{get:()=>9});window.__objetivo='no';window.__auto=true;window.__sinMira=1;
 conAzar(()=>{nuevaPartida('varo','mula',{campana:'ojorojo'});P.subidaIni=0;P.nave.salas.armeria=3;P.nave.salas.esclusa=3;P.trip=[];for(const id of['gorm','vex','sira'])nuevoTrip(P,id);prepararPartida();
  P.cap.armas=[{id:'pistola',t:3,r:'cargado'},{id:'granada',t:2},{id:'arco',t:1}];P.cap.nivel=6;
  const cfg={...combateDe('planeta',1),cuota:99,dur:999,geiser:0,mision:null,mas:2.1,en:{pir:5,tir:2.4,bug:2.2,granadero:.7,bruto:.7}};
  iniciarCombate(cfg,()=>{});C.topeXp=1;C.sol=C.sol.filter(s=>Math.abs(s.y-yCam(s.x))>s.h/2+9);C.botin={cr:128,chatarra:46,piezas:12,mineral:8,artefactos:0};C.cuotaVista=15});
 escena='lab';hudT=0}
/* lo que el juego hace, además de contarlo a los pintores */
const G0={disparo,explosion,golpe,boom,spawnEn};spawnEn=function(...a){const e=G0.spawnEn(...a);e.hp*=2.4;e.max*=2.4;return e};let enExpl=0;
disparo=function(x,y,tx,ty,o){G0.disparo(x,y,tx,ty,o);if(o.llama)return;let q=null,m=24;for(const e of[C.pl,...C.al]){const d=Math.hypot(e.x-x,e.y-y);if(d<m){m=d;q=e}}if(q){if(C.t-q._at<.05)return;/* los perdigones son un solo fogonazo */q._at=C.t}EV.push({k:'tiro',x,y,a:Math.atan2(ty-y,tx-x),col:o.col,t:C.t,q})};
explosion=function(x,y,r,...z){EV.push({k:'expl',x,y,r,t:C.t,v:EV.length&3});CALCOS.push({x,y,r:r*.62,v:EV.length*7%5,t:C.t});if(CALCOS.length>26)CALCOS.shift();enExpl=1;try{G0.explosion(x,y,r,...z)}finally{enExpl=0}};
boom=function(x,y,n=18){G0.boom(x,y,n);if(!enExpl)EV.push({k:n>=10?'expl':'chispa',x,y,r:14,t:C.t,v:1})};
golpe=function(e,d,col,crit,f){const v=e.hp;G0.golpe(e,d,col,crit,f);if(e.hp<v&&!(C.t-e._g<.07)){e._g=C.t;EV.push({k:'golpe',x:e.x,y:e.y-4,t:C.t,col:col||'#fff',crit,v:(e.x*7+e.y|0)&7})}};
puntoSpawn=function(){const[x,y]=ENTRADAS[nEnt++%ENTRADAS.length];return[x+(Math.random()-.5)*18,y+(Math.random()-.5)*12]};
claveEscenario=()=>FONDO_0;grito=()=>{};banner=()=>{};dibujaTitulo=()=>{};abrirSubidaNivel=()=>{C.nivPend=0};
function paso(dt){if(!C||C.t>DURA)montaEscena();const antes=C.en.map(e=>[e,e.hp]);
 conAzar(()=>{C.estado='jugando';C.nivPend=0;C.timer=Math.max(3,20-C.t%20);for(let i=0;i<ESPERAS.length;)if(ESPERAS[i][0]<=C.t)ESPERAS.splice(i,1)[0][1]();else i++;pasoCombate(dt)});C.pl.hp=Math.max(C.pl.hp,C.pl.max*.46);if(C.t%7<dt)C.pl.hp=Math.min(C.pl.max,C.pl.hp+4);for(const a of C.al){a.ko=0;a.hp=Math.max(a.hp,a.max*.35)}
 for(const[e]of antes)if(e.hp<=0&&!e._m){e._m=1;MUERTOS.push({k:e.sk||e.k,x:e.x,y:e.y,face:e.face||1,t:C.t,vx:lim((e.x-C.pl.x)/3,-26,26),v:(e.x|0)%3,hum:!!arteDe(e.k)})}
 while(EV.length&&C.t-EV[0].t>1.2)EV.shift();while(MUERTOS.length&&C.t-MUERTOS[0].t>2.6)MUERTOS.shift()}

/* ---------- pintores ---------- */
const edad=e=>C.t-e.t;
function pinta(g,m){if(PIEZAS.slice(0,4).every(k=>m[k]==='0')){dibujaCombate(g);return}
 const p=C.pl,T=C.t,B=m.luz==='B',luces=[];g.save();g.setTransform(R,0,0,R,0,0);g.imageSmoothingEnabled=false;
 if(C.shake>0){const s=m.fx==='C'?6:m.fx==='B'?4:2.4;g.translate(Math.round((azar0()-.5)*s*3)/3,Math.round((azar0()-.5)*s*3)/3)}
 /* 1 · suelo */
 const S=m.suelo==='0'?null:SUELOS[m.suelo];g.drawImage(S?S.c:fondo(FONDO_0),0,0);if(S)for(const[x,y,r,c]of S.luces)luces.push([x,y,r*(1+.06*Math.sin(T*5+x)),c,.8]);
 /* 2 · marcas de las explosiones */
 if(m.fx!=='0')for(const c of CALCOS){const a=lim((26-edad(c))/6)*lim(edad(c)/.2);g.globalAlpha=a*(m.fx==='C'?.85:.55);g.drawImage(calco(m.fx,c.r,c.v),c.x-c.r*1.3,c.y-c.r*.9);g.globalAlpha=1}
 dibujaSueloNuevos(g);dibujaBrasas(g);
 /* 3 · el aro del capitán y la marca de los suyos: quién es quién se lee en el suelo */
 if(m.pers!=='0')for(const a of C.al)if(!a.ko)marcaAliado(g,m.pers,a);if(!B)aro(g,m.pers,p,T);dibujaBotin(g);
 /* 4 · sombras, sólidos y figuras, de atrás hacia delante */
 const vivos=[...C.en.filter(e=>e.hp>0).map(e=>({o:e,k:e.sk||e.k,mv:1})),...C.al.filter(a=>!a.ko).map(a=>({o:a,k:a.k,mv:1})),{o:p,k:'cap',mv:p.mv,cap:1}],foco=[];
 for(const e of EV)if(e.k==='expl'&&edad(e)<.5)foco.push([e.x,e.y,(1-edad(e)/.5)*2.2]);else if(e.k==='tiro'&&edad(e)<.07)foco.push([e.x,e.y,.8]);
 const orden=[...C.sol.map(s=>({s,y:s.y+s.h/2-8})),...MUERTOS.map(q=>({q,y:q.y-6})),...vivos.map(v=>({v,y:v.o.y}))].sort((a,b)=>a.y-b.y),filas=[];
 for(const u of orden){if(u.s)solido(g,m,u.s,foco);else if(u.q)caido(g,m.pers,u.q);else figuraEn(g,m,u.v,T,foco,filas)}
 /* 5 · luz: se multiplica sobre todo lo anterior; lo que brilla se pinta después */
 if(m.luz!=='0'&&m.luz!=='C'){const an=B?1:.8;luces.push([p.x,p.y-4,B?150:150,B?'#ffd2a4':'#fff2dc',B?.78:.35]);for(const a of C.al)luces.push([a.x,a.y,B?52:60,'#c8b8b0',.4]);
  for(const b of C.bl)luces.push([b.x,b.y,B?42:30,b.col,.75*an]);for(const b of C.eb)luces.push([b.x,b.y,B?30:20,'#ff4060',.7*an]);for(const b of C.brasas||[])luces.push([b.x,b.y,b.r*3.2,'#ff7a2a',.7*an*lim(b.t)]);
  for(const e of EV){const d=edad(e);if(e.k==='expl'&&d<.6)luces.push([e.x,e.y,e.r*(B?5.4:3.6),'#ff9a4a',1.25*(1-d/.6)*an]);if(e.k==='tiro'&&d<.08)luces.push([e.x,e.y,B?100:60,'#ffc070',(1-d/.08)*an])}
  for(const r of C.rayos)for(const[x,y]of r.pts)luces.push([x,y,B?78:48,r.col,.9*an]);for(const s of C.sol)if(s.mecha>0)luces.push([s.x,s.y,60,'#ffb060',.8]);
  const L=mapaLuz(B?'#554f7c':'#c9bfd2',luces,B);g.globalCompositeOperation='multiply';g.drawImage(L,0,0);g.globalCompositeOperation='source-over';
  /* filos: cada figura recorta su silueta con la luz más fuerte que tenga cerca */
  if(B)for(const f of filas)filoLuz(g,f,luces)}
 /* 6 · lo que vuela y lo que brilla */
 if(B)aro(g,m.pers,p,T);vuela(g,m.fx,T,B);if(m.pers!=='0')flecha(g,m.pers,p,T);
 /* 7 · números */
 if(m.fx==='0')for(const n of C.nums)num(g,n.v,n.x|0,n.y|0,n.col);else for(const n of C.nums){const c=numero(m.fx,n.v,n.col,n.col==='#ffd34d'),q=lim((.55-n.life)/.1),z=m.fx==='C'?1.5-.5*suav(q):1;g.globalAlpha=lim(n.life/.18);if(m.fx==='B'){g.globalCompositeOperation='lighter';g.globalAlpha*=.5;g.drawImage(halo(n.col[0]==='#'&&n.col.length===7?n.col:'#ffffff',14),n.x-14,n.y-14);g.globalCompositeOperation='source-over';g.globalAlpha=lim(n.life/.18)}g.drawImage(c,n.x-c.width*z/2,n.y-c.height*z/2,c.width*z,c.height*z);g.globalAlpha=1}
 /* 8 · el cómic, además, oscurece las esquinas con trama de puntos */
 if(m.luz==='C')g.drawImage(vinetaC(),0,0);
 g.restore()}

/* marca de quemado en el suelo */
const CALC={};function calco(est,r,v){const id=est+(r|0)+v;if(CALC[id])return CALC[id];const w=r*2.6,h=r*1.8,[c,x]=lienzoR(w,h,R),L=Math.ceil(w*R),A=Math.ceil(h*R),im=x.createImageData(L,A),d=im.data,K=hex(est==='C'?'#1a0a12':'#0e0808');
 for(let j=0;j<A;j++)for(let i=0;i<L;i++){const X=(i/L-.5)*2,Y=(j/A-.5)*2,an=Math.atan2(Y,X),q=Math.hypot(X,Y)+(ruidoR(an*2.6+v*3+20,v)-.5)*.55+(ruidoR(i*.12,j*.12+v)-.5)*.25;const t=(1-q)*1.7;if(t<=0)continue;const u=est==='C'?punto(i,j):(BY[((j>>1&3)<<2)|(i>>1&3)]+.5)/16;if(t>u){const a=(j*L+i)*4;d[a]=K[0];d[a+1]=K[1];d[a+2]=K[2];d[a+3]=255}}
 x.putImageData(im,0,0);return CALC[id]=c}
let VIN=null;function vinetaC(){if(VIN)return VIN;const[c,x]=cv2(W,H),im=x.createImageData(AW,AH),d=im.data;for(let j=0;j<AH;j++)for(let i=0;i<AW;i++){const q=Math.hypot((i/AW-.5)*2,(j/AH-.5)*2);const t=(q-.98)*1.5;if(t>0&&t>punto(i,j)){const a=(j*AW+i)*4;d[a]=16;d[a+1]=6;d[a+2]=20;d[a+3]=235}}x.putImageData(im,0,0);return VIN=c}

/* ---------- personajes ---------- */
const PIES=19;
function aro(g,est,p,T){if(est==='0')return;const Y=p.y+PIES-1;
 if(est==='A'){for(let i=0;i<30;i++){if((i+(T*5|0))%5===0)continue;const a=i/30*6.283;const x=Math.round((p.x+Math.cos(a)*17)*3)/3,y=Math.round((Y+Math.sin(a)*6.8)*3)/3;g.fillStyle='#1a0e0a';g.fillRect(x-1,y-.34,2.67,1.67);g.fillStyle=i%5===2?'#fff0c0':'#ffb94a';g.fillRect(x-.67,y-.67,2,1.34)}g.globalAlpha=1}
 else if(est==='B'){g.globalCompositeOperation='lighter';g.globalAlpha=.55+.15*Math.sin(T*4);g.drawImage(halo('#ffb347',30),p.x-30,Y-24,60,48);g.globalAlpha=.9;g.strokeStyle='#ffcf7a';g.lineWidth=.9;g.beginPath();g.ellipse(p.x,Y,17,6.6,0,0,6.283);g.stroke();g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 else{for(const[w,c]of[[4.4,'#0a0810'],[2.2,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(p.x,Y,18,7,0,0,6.283);g.stroke()}}}
function sombra(g,est,f,x,y,w,foco){const Y=y;
 if(est==='A'){g.drawImage(sombraA(w),x-w*.75-2,Y-w*.24)}
 else if(est==='B'){/* larga, en contra de la luz que manda en ese momento */let sx=.42,sy=.2,F=0;for(const[a,b,v]of foco){const d=Math.hypot(x-a,(Y-b)*1.4)||1,q=v/(1+d/60);if(q>F&&d>8){F=q;const L=.75;sx=(x-a)/d*L;sy=(Y-b)*1.4/d*L*.7}}if(Math.abs(sy)<.13)sy=sy<0?-.13:.13;
  const s=tenido(f,'#05030c');g.save();g.globalAlpha=.42+Math.min(.25,F*.2);g.translate(x,Y);g.transform(1,0,-sx,-sy,0,0);g.drawImage(s,-s.width/2,-s.height+2.5);g.restore();g.globalAlpha=1}
 else{g.fillStyle='#1a0a12';g.globalAlpha=.8;g.beginPath();g.ellipse(x+2.5,Y,w*.62,w*.22,0,0,6.283);g.fill();g.globalAlpha=1}}
const SOMA={};function marcaAliado(g,est,a){const Y=a.y+PIES-1,k=ROLES[a.rol].col;if(est==='B'){g.globalCompositeOperation='lighter';g.globalAlpha=.4;g.drawImage(halo(k,18),a.x-18,Y-13,36,26);g.globalAlpha=1;g.globalCompositeOperation='source-over';return}
 for(const[w,c]of est==='C'?[[4,'#0a0810'],[2,k]]:[[1.34,k]]){g.globalAlpha=est==='C'?1:.7;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(a.x,Y,est==='C'?14:12,est==='C'?5.4:4.6,0,.35,2.79);g.stroke()}g.globalAlpha=1}
/* la flecha sobre el capitán: se ve aunque los suyos lo tapen */
function flecha(g,est,p,T){const y=p.y-30-(est==='C'?3:0)+Math.round(Math.sin(T*5)*2)/1.5,e=est==='C'?1.7:1,tri=(m,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(p.x-(4+m)*e,y-(2.4+m*.7)*e);g.lineTo(p.x+(4+m)*e,y-(2.4+m*.7)*e);g.lineTo(p.x,y+(2.6+m)*e);g.fill()};if(est==='B'){g.globalCompositeOperation='lighter';g.globalAlpha=.6;g.drawImage(halo('#ffb347',12),p.x-12,y-12);g.globalAlpha=1;g.globalCompositeOperation='source-over'}tri(1.2,'#0a0810');tri(0,est==='C'?'#ffffff':'#ffc25a')}
function sombraA(w){w=Math.round(w);if(SOMA[w])return SOMA[w];const a=w*1.5,b=w*.52,[c,x]=lienzoR(a,b,R),L=Math.ceil(a*R),A=Math.ceil(b*R),im=x.createImageData(L,A),d=im.data;for(let j=0;j<A;j++)for(let i=0;i<L;i++){const q=Math.hypot((i/L-.5)*2,(j/A-.5)*2),t=(1-q)*2.1;if(t>(BY[((j>>1&3)<<2)|(i>>1&3)]+.5)/16){const n=(j*L+i)*4;d[n]=12;d[n+1]=6;d[n+2]=12;d[n+3]=135}}x.putImageData(im,0,0);return SOMA[w]=c}
function figuraEn(g,m,v,T,foco,filas){const o=v.o,est=m.pers,hum=!!arteDe(v.k),mov=v.mv,at=T-(o._at??-9),gp=T-(o._g??-9);
 if(est==='0'){const s=(o.fl>0?flash:spr)[v.k][mov?((T*7+o.x*.05|0)&1):0],X=o.x-s.width/2|0,Y=o.y-s.height/2|0;g.fillStyle='#0008';g.fillRect(X+5,(o.y+s.height/2|0)-2,s.width-10,3);g.save();if(o.face<0&&hum){g.translate(X+s.width,Y);g.scale(-1,1);g.drawImage(s,0,0)}else g.drawImage(s,X,Y);g.restore();barraVida(g,est,o,v,s,Y);return}
 const F=figuraL(v.k,est),i=((T*10.5+(o.x*.013)*6.28)%6+6)%6|0,c=at<.12&&F.hum?F.ataque:mov?F.paso[i]:F.quieto,b=at<.12&&F.hum?F.base.ataque:mov?F.base.paso[i]:F.base.quieto,w=b.width,h=b.height,pies=o.y+h/2-2,dir=o.face<0&&hum?-1:1;
 sombra(g,est,b,o.x,pies,w*(hum?.72:.86),foco);
 /* gesto: se inclina al correr, acusa el golpe y, en el cómic, se estira y se aplasta */
 const com=est==='C',inc=(mov&&hum?.05*dir*(com?1.7:1):0)+(gp<.16?(1-gp/.16)*.2*-dir*(com?1.5:1):0),q=gp<.16?1-gp/.16:0,sy=1+(com?(mov?Math.cos(i/6*12.566)*.045:0)-q*.14:-q*.05),sx=com?1/sy:1+q*.03,ry=!hum&&mov?-Math.abs(Math.sin(T*13+o.x*.1))*1.6:0;
 g.save();g.translate(o.x,pies+ry);if(dir<0)g.scale(-1,1);g.rotate(inc*dir);g.scale(sx,sy);const X=-w/2-F.m,Y=-h+2-F.m;
 g.drawImage(c,X,Y);
 if(est==='A'&&v.cap){const[l,r]=filosDe(F,b);g.globalAlpha=.75;g.drawImage(tenido(l,'#ffe2a0'),X,Y);g.globalAlpha=.4;g.drawImage(tenido(r,'#ffe2a0'),X,Y);g.globalAlpha=1}
 if(o.fl>0||gp<.05){g.globalAlpha=com?.95:.6;g.drawImage(tenido(c,com?'#ffffff':'#fff0d8'),X,Y);g.globalAlpha=1}
 g.restore();filas.push({F,b,x:o.x,y:pies+ry,dir,inc,sx,sy,X,Y,cap:v.cap});
 barraVida(g,est,o,v,b,pies-h+2)}
function barraVida(g,est,o,v,s,Y){if(v.cap||!o.max||o.hp>=o.max)return;const amigo=!!o.c,k=lim(o.hp/o.max),w=est==='C'?22:18,x=o.x-w/2,y=Y-5;g.fillStyle='#0a0810';g.fillRect(x-(est==='C'?1.4:.7),y-(est==='C'?1.4:.7),w+(est==='C'?2.8:1.4),(est==='C'?3:2)+(est==='C'?2.8:1.4));g.fillStyle=amigo?'#5cff9a':est==='B'?'#ff5a3c':est==='C'?'#ff4a2e':'#d8763a';g.fillRect(x,y,w*k,est==='C'?3:2)}
function filoLuz(g,f,luces){let bx=0,F=0,col='#ffcf9e';for(const[x,y,r,c,a]of luces){const d=Math.hypot(f.x-x,(f.y-16-y)*1.2);if(d<4||d>r)continue;const q=(1-d/r)*a;if(q>F){F=q;bx=x-f.x;col=c}}if(F<.2&&!f.cap){F=.34;col='#8a92e0';bx=-1}/* lejos de toda luz, un filo frío: que nadie se pierda en lo oscuro */if(f.cap&&F<.55){F=.55;col='#ffcf9e';bx=-1}
 const[l,r]=filosDe(f.F,f.b),s=(bx<0)===(f.dir>0)?l:r;g.save();g.translate(f.x,f.y);if(f.dir<0)g.scale(-1,1);g.rotate(f.inc*f.dir);g.scale(f.sx,f.sy);g.globalAlpha=lim(F*1.3,0,.95);g.drawImage(tenido(s,col),f.X,f.Y);g.restore();g.globalAlpha=1}
/* los caídos: vuelan un poco, ruedan, se quedan en el suelo y se deshacen (en el cómic, revientan en una nube) */
function caido(g,est,q){if(est==='0')return;const t=C.t-q.t,com=est==='C',F=figuraL(q.k,est),b=F.quieto,h=b.height-F.m*2,dir=q.vx<0?-1:1;
 if(com&&t>.62)return;if(t>2.4)return;const k=lim(t/.42),sal=Math.sin(Math.min(1,k)*3.1416)*(com?22:13)+(k>=1?Math.max(0,Math.sin(lim((t-.42)/.2)*3.1416))*3.4:0),x=q.x+q.vx*suav(k),y=q.y+h/2-2,a=q.hum?dir*1.5708*suav(k)*(com?1.6:1):dir*3.1416*suav(k);
 if(!com){g.fillStyle='#0008';g.beginPath();g.ellipse(x,y+1,h*.36,3,0,0,6.283);g.fill()}
 g.save();g.globalAlpha=t>1.7?lim((2.4-t)/.7):1;g.translate(x,y-sal-(q.hum?suav(k)*h*.12:h*.3));g.rotate(a);const z=com&&t>.42?1-(t-.42)/.2:1;g.scale(z,z);g.drawImage(t<.07?tenido(b,'#ffffff'):b,-b.width/2,q.hum?-h+4-F.m+suav(k)*h*.45:-b.height*.7+2);g.restore();g.globalAlpha=1}
/* rocas y bidones */
function solido(g,m,s,foco){if(!s.spr)return;const est=m.pers;if(est==='0'){dibujaSolido(g,s);return}const X=s.x-s.w/2,Y=s.y-s.h/2-s.z,b=s.y+s.h/2;let c=s.spr;
 if(est==='C'){let q=SOLC.get(s.spr);if(!q){q=contorno(vivo(s.spr),[['#0a0810',4]]);SOLC.set(s.spr,q)}c=q}
 if(est==='A')g.drawImage(sombraA(s.w*1.15),s.x-s.w*.86+3,b-s.w*.32);else if(est==='B')sombra(g,'B',s.spr,s.x,b,s.w,foco);else{g.fillStyle='#1a0a12';g.globalAlpha=.8;g.beginPath();g.ellipse(s.x+4,b-1,s.w*.6,s.w*.2+3,0,0,6.283);g.fill();g.globalAlpha=1}
 const te=s.mecha>0?(azar0()-.5)*1.6:0,mg=est==='C'?3:0;g.drawImage(c,X+te-mg,Y-mg);if(s.mecha>0&&(C.t*22|0)%2){g.globalAlpha=.6;g.drawImage(tenido(c,'#fff0c0'),X+te-mg,Y-mg);g.globalAlpha=1}}

/* ---------- disparos y explosiones ---------- */
function vuela(g,est,T,noche){
 if(est==='0'){for(const r of C.rayos)for(const[w,c]of[[3,r.col],[1,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();r.pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}
  dibujaBalasProp(g);for(const f of C.fx){if(f.ring)continue;const col=f.ramp?FXR[Math.min(5,Math.max(0,f.life*8|0))]:f.col,s=f.big?4:f.life>.4?3:2;g.fillStyle=col;g.fillRect(f.x-s/2,f.y-s/2,s,s)}dibujaBalasEn(g);dibujaAireNuevos(g);return}
 const B=est==='B',com=est==='C',suma=f=>{g.globalCompositeOperation='lighter';f();g.globalCompositeOperation='source-over';g.globalAlpha=1};
 dibujaAireNuevos(g);
 /* partículas sueltas del juego, menos las de explosión, que aquí van dibujadas */
 for(const f of C.fx){if(f.ring||f.ramp||f.life<.07&&f.big)continue;const s=com?2:1.34;g.fillStyle=f.col;g.globalAlpha=lim(f.life/.2);g.fillRect(Math.round(f.x*3)/3-s/2,Math.round(f.y*3)/3-s/2,s,s)}g.globalAlpha=1;
 /* explosiones */
 for(const e of EV){const d=edad(e);if(d<0)continue;
  if(e.k==='expl'||e.k==='chispa'){const du=e.k==='chispa'?.34:e.r>=28?.78:.55;if(d>du)continue;const X=explosionF(est,e.r*(com?1.12:1),e.v&1),i=Math.min(11,d/du*12|0);
   if(com&&d<.09&&e.k==='expl'){const s=estrella(Math.round(e.r*1.4),9,'#ffe35a','#0a0810');g.drawImage(s,e.x-s.width/2,e.y-s.height/2);continue}
   g.drawImage(X.F[i],e.x-X.D/2,e.y-X.D/2-2);
   if(B)suma(()=>{const q=1-d/du;g.globalAlpha=.85*q;const r=Math.round(e.r*2.2/8)*8;g.drawImage(halo('#ff7a2a',Math.max(16,r)),e.x-Math.max(16,r),e.y-Math.max(16,r));const o=lim(d/.24);if(o<1&&e.k==='expl'){g.globalAlpha=(1-o)*.9;g.strokeStyle='#ffd9a0';g.lineWidth=2.4*(1-o)+.5;g.beginPath();g.ellipse(e.x,e.y,e.r*(.5+o*1.5),e.r*(.5+o*1.5)*.72,0,0,6.283);g.stroke()}});
   if(!com&&e.k==='expl'){/* pavesas */for(let k=0;k<(B?14:9);k++){const a=k*2.4+e.v,u=lim(d/.7),q=e.r*(.6+h2r(k,e.x|0)*1.5)*(1-Math.pow(1-u,2)),x=e.x+Math.cos(a)*q,y=e.y+Math.sin(a)*q*.8-Math.sin(u*3.14)*e.r*.5;g.fillStyle=u<.4?'#ffd08a':u<.7?'#e8702a':'#7a2a1a';g.globalAlpha=1-u*.6;g.fillRect(Math.round(x*3)/3,Math.round(y*3)/3,1.34,1.34)}g.globalAlpha=1}
   if(com&&e.r>=26&&d>.05&&d<.62){const s=rotulo(e.v%2?'¡BUM!':'¡CRAC!'),z=d<.16?.6+suav((d-.05)/.11)*.62:1.22-lim((d-.16)/.1)*.22;g.globalAlpha=lim((.62-d)/.12);g.save();g.translate(e.x+4,e.y-e.r-10);g.rotate(-.12);g.drawImage(s,-s.width*z/2,-s.height*z/2,s.width*z,s.height*z);g.restore();g.globalAlpha=1}}
  else if(e.k==='golpe'&&d<.17){const u=d/.17;if(com){const s=estrella(e.crit?13:8,7,e.crit?'#ffe35a':'#ffffff','#0a0810'),z=.7+u*.6;g.globalAlpha=lim((1-u)*2);g.drawImage(s,e.x-s.width*z/2,e.y-s.height*z/2,s.width*z,s.height*z);g.globalAlpha=1}
   else{const n=e.crit?9:6;for(let k=0;k<n;k++){const a=k/n*6.283+e.v,r0=2+u*(e.crit?15:10),L=(1-u)*(e.crit?6:4);g.fillStyle=k%2?'#fff4d8':e.col==='#ff9a3c'?'#ff9a3c':'#ffcf7a';for(let s=0;s<L;s+=.67)g.fillRect(Math.round((e.x+Math.cos(a)*(r0+s))*3)/3,Math.round((e.y+Math.sin(a)*(r0+s)*.85)*3)/3,1,1)}if(B&&e.crit)suma(()=>{g.globalAlpha=(1-u)*.55;g.drawImage(halo('#ffcf7a',16),e.x-16,e.y-16)})}}
  else if(e.k==='tiro'&&d<.075){const s=fogonA(est,'#ffb347',Math.min(2,d/.025|0)),q=e.q;const fx=q?q.x+Math.cos(e.a)*15:e.x,fy=(q?q.y-4:e.y)+Math.sin(e.a)*9;if(B)suma(()=>{g.globalAlpha=.34;g.drawImage(halo('#ff9a3c',24),fx-24,fy-24)});g.save();g.translate(fx,fy);g.rotate(e.a);g.drawImage(s,-5,-s.height/2);g.restore()}}
 /* arco voltaico */
 for(const r of C.rayos){const se=(r.pts[0][0]*13|0)+(T*24|0);if(com){rayoPix(g,r.pts,'#0a0810',5.4,se);rayoPix(g,r.pts,r.col,3.4,se);rayoPix(g,r.pts,'#ffffff',1.34,se)}else{rayoPix(g,r.pts,r.col,B?2.4:2,se);rayoPix(g,r.pts,'#ffffff',.8,se);if(B)suma(()=>{g.globalAlpha=.8;for(const[x,y]of r.pts)g.drawImage(halo(r.col,24),x-24,y-24)})}}
 /* balas propias, con su cola */
 for(const b of C.bl){if(b.boom||b.llama)continue;const a=Math.atan2(b.vy,b.vx),s=proyectil(est,b),c=Math.cos(a),n=Math.sin(a),al=b.gr?-Math.sin(lim(1-Math.hypot(b.tx-b.x,b.ty-b.y)/(b._d0=b._d0||Math.hypot(b.tx-b.x,b.ty-b.y)||1))*3.1416)*22:0;
  if(b.gr){g.fillStyle='#0007';g.beginPath();g.ellipse(b.x,b.y+3,3.4,1.5,0,0,6.283);g.fill()}
  else if(com){g.strokeStyle='#ffffff';g.lineWidth=1;g.globalAlpha=.8;for(const q of[-2.4,2.4]){g.beginPath();g.moveTo(b.x-c*9-n*q,b.y-n*9+c*q);g.lineTo(b.x-c*(19+q)-n*q,b.y-n*(19+q)+c*q);g.stroke()}g.globalAlpha=1}
  else for(let k=1;k<=(B?7:4);k++){g.globalAlpha=(B?.75:.6)*(1-k/(B?8:5));g.fillStyle=b.col;const w=B?1.7-k*.15:1.3-k*.12;g.fillRect(Math.round((b.x-c*(4+k*3))*3)/3-w/2,Math.round((b.y-n*(4+k*3))*3)/3-w/2,w,w)}
  g.globalAlpha=1;g.save();g.translate(b.x,b.y+al);g.rotate(b.gr?T*11:a);g.drawImage(s,-s.width/2,-s.height/2);g.restore();if(B)suma(()=>{g.globalAlpha=.85;const r=b.gordo?24:16;g.drawImage(halo(b.col,r),b.x-r,b.y+al-r)})}
 /* balas enemigas: el ribete rojo manda en todos los estilos */
 for(const b of C.eb){const s=balaEn(est,b.col),z=(b.sz||1)*(com?1.12:1);if(B)suma(()=>{g.globalAlpha=.7;g.drawImage(halo('#ff2f55',16),b.x-16,b.y-16)});g.drawImage(s,b.x-s.width*z/2,b.y-s.height*z/2,s.width*z,s.height*z)}}
/* rótulo de cómic */
const ROT={};function rotulo(t){if(ROT[t])return ROT[t];const[c,x]=lienzoR(t.length*13+16,32,R);x.font='27px "Jersey 10"';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const X=c.width/2,Y=17;for(const[w,k,d]of[[8,'#0a0810',1.4],[8,'#0a0810',0],[3.4,'#ffffff',0]]){x.strokeStyle=k;x.lineWidth=w;x.strokeText(t,X+d,Y+d)}const q=x.createLinearGradient(0,6,0,28);q.addColorStop(0,'#ffe35a');q.addColorStop(.55,'#ffb52e');q.addColorStop(.56,'#ff7a1e');x.fillStyle=q;x.fillText(t,X,Y);return ROT[t]=c}
