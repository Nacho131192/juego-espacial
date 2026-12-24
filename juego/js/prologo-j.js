/* La Sombra del Leviatán: prólogo jugable
   J1 · «Abrirse paso» (a pie): la bodega de Puerto Garfio y el muelle de tu carguero.
   J2 · «Los cazas de Ojo Rojo» (con la nave): la huida hasta que carga el motor de salto.
   Guion: docs/guion/01-ojo-rojo.md. Forman una sola huida con las cinemáticas A1 y A2:
       A1 → J1 → A2 (primera parte) → J2 → A2 (segunda parte) → mapa.
   Son combates normales del juego (combate.js) con `cfg.guion`: no hay oleadas ni contador de sala; un director
   (este archivo) hace avanzar los pasos, y cada paso espera a que el jugador haga lo que se le enseña.
   Reglas: no se puede morir, no hay pantallas de instrucciones (todo son avisos gritados por tus dos tripulantes,
   con su voz y, debajo, pequeño, el control) y no hay pantalla de resultados: el botín se suma sin más.
   Voces: audio/voces/prologo/j_*.mp3 (herramientas/voces_prologo_j.py). */
(()=>{
const PJG={};/* geometría de los decorados que usa el director */
const rndI=n=>Math.random()*n|0;

/* =====================================================================================
   Sonidos propios
   ===================================================================================== */
Object.assign(SFX,{
 /* botas al otro lado de una puerta: golpes sordos, desiguales */
 botas:(D,R)=>{const t=T0();for(let i=0;i<9;i++){const d=i*.13+Math.random()*.04;ruido(R,t+d,.09,.05+Math.random()*.03,{f:260,f2:90});osc(D,t+d,.07,'sine',88*var1(.3),52,.045)}},
 /* megafonía: chasquido, acople corto y zumbido de línea */
 megafono:(D,R)=>{const t=T0();ruido(D,t,.05,.07,{ft:'highpass',f:2600});osc(R,t+.05,.34,'sine',2350,2580,.022,{a:.08,vib:9,vibP:.01});osc(D,t+.05,.5,'sawtooth',100,100,.012,{filt:500,a:.05})},
 megafonoFin:(D,R)=>{const t=T0();ruido(D,t,.04,.05,{ft:'highpass',f:2400});osc(D,t,.1,'square',140,90,.02,{filt:700})},
 /* la compuerta del muelle: chirrido largo de metal y golpe al llegar al tope */
 compuerta:(D,R)=>{const t=T0();osc(R,t,1.05,'sawtooth',310,205,.03,{filt:1500,filt2:700,vib:27,vibP:.05,vibD:.02,a:.06});osc(R,t,1.05,'sawtooth',463,318,.017,{filt:1900,vib:31,vibP:.06,vibD:.02,a:.08});
  ruido(R,t,1.05,.045,{ft:'bandpass',f:950,f2:420,q:2.2,a:.1});osc(D,t+1.02,.2,'square',86,50,.09,{filt:520});ruido(D,t+1.02,.16,.08,{f:700,f2:150})},
 /* la escotilla del carguero: cerrojos, golpe y aire */
 escotilla:(D,R)=>{const t=T0();for(let i=0;i<3;i++)osc(D,t+i*.07,.05,'square',420-i*60,300,.04,{filt:1800});osc(D,t+.24,.24,'sine',120,48,.13);ruido(D,t+.24,.14,.09,{f:900,f2:160});ruido(R,t+.3,.7,.05,{ft:'highpass',f:3400,f2:1500,a:.05})},
 /* forzar la cerradura: chispazo */
 chispa:(D,R)=>{const t=T0();ruido(D,t,.05,.022,{ft:'highpass',f:5200});osc(D,t,.04,'square',2400*var1(.4),1500,.007,{filt:6000})},
 /* el bruto aporrea el casco */
 porrazo:(D,R)=>{const t=T0();osc(D,t,.2,'sine',96,40,.16);ruido(R,t,.16,.09,{f:520,f2:110});osc(R,t,.3,'triangle',410*var1(.1),396,.012)},
 /* te levantan: tirón y alivio */
 rescate:(D,R)=>{const t=T0();ruido(D,t,.1,.05,{ft:'bandpass',f:700,f2:1900,q:1.4});[523,784,1046].forEach((f,k)=>osc(R,t+.06+k*.06,.3,'triangle',f,f,.04,{a:.02,vib:6}))},
 /* el motor de salto cogiendo carga, y el salto */
 cargaSalto:(D,R)=>{const t=T0();osc(R,t,1.5,'sawtooth',52,96,.04,{filt:240,filt2:900,a:.4});osc(R,t,1.5,'sine',104,192,.03,{a:.4})},
 saltoPro:(D,R)=>{const t=T0();osc(R,t,1.25,'sawtooth',60,2100,.085,{filt:320,filt2:7200,a:.5});ruido(D,t,1.25,.085,{ft:'bandpass',f:240,f2:5200,q:1.6,a:.6});osc(D,t+1.16,.5,'sine',150,30,.2);ruido(R,t+1.16,.8,.14,{f:5200,f2:120})},
 /* golpe de percusión con el que empieza el tramo */
 golpePro:(D,R)=>{const t=T0();osc(D,t,.4,'sine',128,38,.24,{desliz:.2});ruido(R,t,.26,.12,{f:1200,f2:120});ruido(D,t,.05,.07,{ft:'highpass',f:3200})}});
Object.assign(GAN,{botas:1.5,megafono:1.3,compuerta:1.5,escotilla:1.5,porrazo:1.5,saltoPro:1.3,golpePro:1.5,chispa:1.2});TOPE.chispa=90;

/* =====================================================================================
   Decorados (640 × 360, pintados una vez por combate; mismas piezas y paleta que las bases piratas del juego)
   ===================================================================================== */
/* pila de contenedores con sombra y, si se pide, un segundo piso */
function pilaPJ(x,p,rnd,X,Y,n,alto){const fil=Math.ceil(n/3),col=Math.min(n,3);
 alfa(x,.42,()=>{x.fillStyle='#000';x.fillRect(X+3,Y+4,col*23,fil*18)});pilaE(x,X,Y,rnd,p,n);
 for(let i=0;i<(alto||0);i++){const cx=rndI(Math.max(1,col-1)),cy=rndI(fil),ax=X+cx*23-1,ay=Y+cy*18-6;
  alfa(x,.5,()=>{x.fillStyle='#000';x.fillRect(ax+3,ay+5,22,17)});cajaE(x,ax,ay,22,17,p.caja[rnd()*3|0],p);alfa(x,.28,()=>{x.fillStyle='#fff';x.fillRect(ax,ay,22,.8);x.fillRect(ax,ay,.8,17)})}}
const zonaPJ=(x,p,X,Y,w,h)=>alfa(x,.42,()=>{x.strokeStyle=p.alerta;x.lineWidth=.8;x.setLineDash([5,3]);x.strokeRect(X,Y,w,h);x.setLineDash([])});
const lamparaPJ=(x,p,X,pools)=>{x.fillStyle='#07080a';x.fillRect(X-1,WTE-4,12,5);x.fillStyle=p.luz;x.fillRect(X,WTE-3,10,3);x.fillStyle='#ffffff';x.fillRect(X+2,WTE-3,6,.8);pools.push([X+5,52,62,p.luz,.42])};
const balizaPJ=(x,X,Y)=>{x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,4.2,0,6.283);x.fill();x.fillStyle='#4a1216';x.beginPath();x.arc(X,Y,3.4,0,6.283);x.fill();x.fillStyle='#8a2a2e';x.fillRect(X-1.6,Y-2,1.4,1.4)};
const altavozPJ=(x,X,Y)=>{x.fillStyle='#07080a';x.fillRect(X-6.5,Y-3.5,13,8);x.fillStyle='#4e463e';x.fillRect(X-6,Y-3,12,7);x.fillStyle='#1c1814';x.fillRect(X-4.4,Y-1.6,8.8,4.2);
 for(let k=0;k<4;k++){x.fillStyle='#6a5e52';x.fillRect(X-3.6+k*2.3,Y-1.2,.7,3.4)}x.fillStyle='#8a7c6c';x.fillRect(X-6,Y-3,12,.6)};

/* ---------- la bodega de Puerto Garfio ---------- */
function pjBodega(){const p=PAL.pirata,rnd=rngE(7741),[c,x]=cv2(W,H),pools=[];
 sueloE(x,p,rnd);
 /* carril pintado de la puerta por la que entras a la compuerta del muelle, y su rótulo en el suelo */
 for(const X of[W/2-45,W/2+43.4])for(let j=WTE+12;j<H-WTE-8;j+=14)alfa(x,.5,()=>{x.fillStyle=p.alerta;x.fillRect(X,j,1.6,8)});
 alfa(x,.6,()=>{x.fillStyle='#d8b84a';x.font='10px Silkscreen';x.textAlign='center';x.fillText('MUELLE 3',W/2,134);
  for(let k=0;k<3;k++){const y=100+k*7;x.beginPath();x.moveTo(W/2-10,y+5.5);x.lineTo(W/2,y);x.lineTo(W/2+10,y+5.5);x.lineTo(W/2+10,y+8);x.lineTo(W/2,y+2.5);x.lineTo(W/2-10,y+8);x.fill()}});
 /* pilas de contenedores en sus zonas de carga, barriles y una mancha de aceite bajo la grúa */
 const PIL=[[50,44,6,2],[130,50,3,1],[458,44,6,2],[540,52,3,1],[48,244,6,2],[132,268,3,0],[452,248,6,2],[538,262,3,1],[104,144,3,1],[468,148,3,1]];
 for(const[X,Y,n]of PIL)zonaPJ(x,p,X-5,Y-5,79,Math.ceil(n/3)*18+10);
 for(const[X,Y,n,a]of PIL)pilaPJ(x,p,rnd,X,Y,n,a);
 for(const[X,Y,k]of[[206,58,0],[220,64,1],[212,73,2],[420,300,1],[434,307,0],[226,302,2],[404,62,0],[560,206,1],[84,206,2]])bidonE(x,X,Y,p.caja[k],p);
 /* sombra del puente grúa */
 pixR(x,WTE,86,W-2*WTE,10,(X,Y,i,j)=>dith(i>>1,j>>1,.42)?'#0d0b0a':null);
 paredesE(x,p);puertasE(x,p);
 /* la compuerta del muelle 3: más ancha que una puerta, con sus placas */
 const gx=W/2-44,gw=88;x.fillStyle='#07080a';x.fillRect(gx-1,0,gw+2,WTE+1);franjasE(x,gx,0,gw,3,p);franjasE(x,gx,WTE-3,gw,3,p);
 x.fillStyle=p.pared2;x.fillRect(gx,3,gw,WTE-6);x.fillStyle=p.brillo;x.fillRect(gx,3,gw,.5);for(let k=4;k<gw-2;k+=6){x.fillStyle=p.junta;x.fillRect(gx+k,5,.6,WTE-10)}
 x.fillStyle='#07080a';x.fillRect(W/2-.6,3,1.2,WTE-6);
 for(const X of[gx-32,gx+gw+8]){x.fillStyle='#07080a';x.fillRect(X-1,4,26,12);x.fillStyle='#2a2018';x.fillRect(X,5,24,10);x.fillStyle='#d8b84a';x.font='6px Silkscreen';x.textAlign='center';x.fillText('M-3',X+12,12.6)}
 for(const X of[84,196,434,546])lamparaPJ(x,p,X,pools);
 PJG.altav=[[150,WTE+3],[490,WTE+3]];for(const[X,Y]of PJG.altav)altavozPJ(x,X,Y);
 PJG.bal=[[WTE+8,WTE+8],[W-WTE-8,WTE+8],[WTE+8,H-WTE-8],[W-WTE-8,H-WTE-8]];for(const[X,Y]of PJG.bal)balizaPJ(x,X,Y);
 pools.push([W/2,H/2,210,'#ff3a2a',.1],[W/2,30,60,'#ffd99a',.3]);
 light(x,W,H,pools,.6);
 /* el puente grúa pasa por encima de todo: se dibuja aparte */
 {const[g2,y]=cv2(W-2*WTE,24),w=W-2*WTE;y.fillStyle='#07080a';y.fillRect(0,1,w,12);y.fillStyle='#4a4038';y.fillRect(0,2,w,10);y.fillStyle='#6a5c50';y.fillRect(0,2,w,1);y.fillStyle='#2e2822';y.fillRect(0,10,w,2);
  for(let k=0;k<w;k+=14){y.strokeStyle='#2e2822';y.lineWidth=.8;y.beginPath();y.moveTo(k,3.5);y.lineTo(k+7,9.5);y.lineTo(k+14,3.5);y.stroke()}
  for(const X of[0,w-10])for(let k=0;k<10;k+=3){y.fillStyle=(k/3)%2?'#121212':p.alerta;y.fillRect(X+k,2,3,10)}
  /* el carro, el cable y el gancho */
  const cx=392;y.fillStyle='#07080a';y.fillRect(cx-12,0,24,15);y.fillStyle='#8a6a22';y.fillRect(cx-11,1,22,13);y.fillStyle='#b08a2e';y.fillRect(cx-11,1,22,1.2);y.fillStyle='#5a4416';y.fillRect(cx-11,11,22,3);
  y.fillStyle='#1c1814';y.fillRect(cx-5,4,10,6);y.fillStyle='#07080a';y.fillRect(cx-.9,14,1.8,6);y.fillStyle='#9a8a72';y.fillRect(cx-.4,14,.8,6);y.fillStyle='#07080a';y.fillRect(cx-3,19,6,5);y.fillStyle='#b08a2e';y.fillRect(cx-2.4,19.6,4.8,3.6);PJG.grua=g2}
 /* sitios a cubierto para los tripulantes, junto a las pilas */
 PJG.cob=[[118,226],[200,210],[476,230],[558,238],[96,130],[504,132],[214,90],[424,318],[244,150],[400,224]];
 return c}

/* borde izquierdo de un dibujo (primer punto con color) entre dos filas */
const bordeIzq=(im,y0,y1)=>{const r=im._r||1,w=im.width*r,j0=Math.max(0,Math.round(y0*r)),h=Math.max(1,Math.round((y1-y0)*r)),d=im.getContext('2d').getImageData(0,j0,w,h).data;let m=w;
 for(let j=0;j<h;j+=2)for(let i=0;i<m;i++)if(d[(j*w+i)*4+3]>40){m=i;break}return m/r};
function puertaLat(x,p,X,Y){const w=22,h=58,ox=X-w/2,oy=Y-h/2;x.fillStyle='#07080a';x.fillRect(ox-1,oy-1,w+2,h+2);
 for(let k=0;k<h;k+=2){x.fillStyle=((k/4|0)%2)?p.alerta:'#121212';x.fillRect(ox,oy+k,3,2);x.fillRect(ox+w-3,oy+k,3,2)}
 x.fillStyle=p.pared2;x.fillRect(ox+3,oy,w-6,h);x.fillStyle=p.junta;x.fillRect(ox+3,Y-.25,w-6,.5);x.fillStyle=p.brillo;for(let k=6;k<h-6;k+=5)x.fillRect(ox+5,oy+k,w-10,.5)}

/* ---------- el muelle 3: una pasarela larga sobre el foso del hangar, y tu carguero amarrado ---------- */
function pjMuelle(){const p=PAL.pirata,rnd=rngE(9127),[c,x]=cv2(W,H),pools=[],D0=24,DY0=96,D1=470,DY1=264;
 /* el foso: muy abajo, el suelo del hangar con sus placas, carriles y luces */
 pixR(x,0,0,W,H,(X,Y,i,j)=>{const v=Math.max(0,1-Math.hypot((X-410)/440,(Y-190)/250));return dith(i>>1,j>>1,v*.55)?'#12151f':'#080a10'});
 alfa(x,.55,()=>{x.fillStyle='#1a1f2c';for(let j=18;j<H;j+=58)x.fillRect(0,j,W,.6);for(let i=46;i<W;i+=92)x.fillRect(i,0,.6,H)});
 alfa(x,.5,()=>{x.fillStyle='#2c2a22';for(let i=30;i<W;i+=18)x.fillRect(i,330,9,.8);x.fillStyle='#232a38';for(let i=40;i<W;i+=30)x.fillRect(i,46,14,.6)});
 /* otro muelle más abajo, con un caza amarrado, y lucecitas de faena */
 x.fillStyle='#0d1018';x.fillRect(150,296,330,15);x.fillStyle='#1a1f2c';x.fillRect(150,296,330,.8);x.fillStyle='#07080c';x.fillRect(150,310,330,1.4);
 siluetaE(x,[[250,288],[262,281],[274,288],[278,300],[268,297],[262,304],[256,297],[246,300]],'#161a24','#2a3040');
 for(let i=0;i<54;i++){const X=30+rnd()*(W-40),Y=rnd()*H;if(Y>DY0-12&&Y<DY1+16&&X<D1+8)continue;const col=['#ffb35a','#5ce1ff','#ff4d4d','#e8e0c0'][rnd()*4|0];x.fillStyle=col;x.fillRect((X*2|0)/2,(Y*2|0)/2,.7,.7);if(i%7===0)pools.push([X,Y,5+rnd()*4,col,.3])}
 /* sombra del muelle sobre el fondo */
 pixR(x,D0+10,DY1+8,D1-D0+6,30,(X,Y,i,j)=>dith(i>>1,j>>1,.6*(1-(Y-DY1-8)/30))?'#05060a':null);
 /* el canto del muelle: se ve su grosor por el lado de abajo */
 x.fillStyle='#07080a';x.fillRect(D0,DY0-1,D1-D0+1,DY1-DY0+11);x.fillStyle=p.pared;x.fillRect(D0,DY1,D1-D0,9);x.fillStyle=p.pared2;x.fillRect(D0,DY1,D1-D0,2);x.fillStyle=p.brillo;x.fillRect(D0,DY1+2,D1-D0,.5);
 for(let i=D0+6;i<D1;i+=16){x.fillStyle=p.rem;x.fillRect(i,DY1+4.5,1,1);x.fillStyle=p.junta;x.fillRect(i+8,DY1+2.5,.5,6.5)}
 for(const X of[80,210,340,452]){x.fillStyle='#07080a';x.fillRect(X-4,DY1+9,8,14);x.fillStyle=p.tubo;x.fillRect(X-3,DY1+9,6,13);x.fillStyle=p.brillo;x.fillRect(X-3,DY1+9,.8,13);pixR(x,X-3,DY1+15,6,8,(a,b,i,j)=>dith(i>>1,j>>1,(b-DY1-15)/8)?'#080a10':null)}
 /* el suelo */
 x.save();x.beginPath();x.rect(D0,DY0,D1-D0,DY1-DY0);x.clip();sueloE(x,p,rnd,32);x.restore();
 /* pintura: eje, flechas hacia la nave y el rótulo */
 for(let X=66;X<430;X+=16)alfa(x,.45,()=>{x.fillStyle=p.alerta;x.fillRect(X,179.3,8,1.4)});
 alfa(x,.58,()=>{x.fillStyle='#d8b84a';x.font='10px Silkscreen';x.textAlign='left';x.fillText('MUELLE 3',140,160);
  for(let k=0;k<3;k++){const X=372+k*8;x.beginPath();x.moveTo(X,170);x.lineTo(X+5.5,180);x.lineTo(X,190);x.lineTo(X+2.6,190);x.lineTo(X+8.1,180);x.lineTo(X+2.6,170);x.fill()}});
 /* bordes: franjas de peligro, barandilla por arriba y hueco para la pasarela */
 franjasE(x,D0,DY0,D1-D0,2.4,p);franjasE(x,D0,DY1-2.4,D1-D0,2.4,p);
 for(let j=DY0;j<DY1;j+=4){if(j>161&&j<197)continue;x.fillStyle=((j/4|0)%2)?p.alerta:'#121212';x.fillRect(D1-2.4,j,2.4,2)}
 x.fillStyle='#07080a';x.fillRect(D0,DY0-5.2,D1-D0,1.6);x.fillStyle='#6a5e52';x.fillRect(D0,DY0-5,D1-D0,.8);
 for(let X=D0+12;X<D1;X+=38){x.fillStyle='#07080a';x.fillRect(X-1.5,DY0-6,3,7);x.fillStyle='#8a7c6c';x.fillRect(X-1,DY0-5.5,2,6);x.fillStyle='#07080a';x.fillRect(X-1.5,DY1-5,3,6);x.fillStyle='#8a7c6c';x.fillRect(X-1,DY1-4.5,2,5)}
 /* carga del muelle */
 for(const[X,Y,n,a]of[[92,104,3,1],[246,238,3,1],[322,104,3,0]]){zonaPJ(x,p,X-4,Y-4,77,26);pilaPJ(x,p,rnd,X,Y,n,a)}
 for(const[X,Y,k]of[[200,248,0],[214,252,1],[412,112,2],[60,246,1]])bidonE(x,X,Y,p.caja[k],p);
 /* la pared del puerto, con la compuerta de la bodega por la que has salido */
 x.fillStyle=p.pared;x.fillRect(0,0,D0,H);for(let j=4;j<H;j+=32){x.fillStyle=p.pared2;x.fillRect(3,j+1,D0-7,30);x.fillStyle=p.junta;x.fillRect(2,j,D0-4,.5);x.fillStyle=p.brillo;x.fillRect(3,j+1,.5,30)}
 x.fillStyle='#07080a';x.fillRect(D0-1,0,1,H);puertaLat(x,p,12,180);
 PJG.balM=[[D0+5,138],[D0+5,222]];for(const[X,Y]of PJG.balM)balizaPJ(x,X,Y);PJG.altavM=[[9,104]];altavozPJ(x,9,104);
 /* tu carguero, visto desde arriba, con la proa hacia la boca del hangar */
 const d=SHIPS.find(q=>q.id===P.nave.id)||SHIPS[0],[w0,h0]=tamNave(d),k=336/h0,nv=raster(Math.ceil(w0*k),Math.ceil(h0*k),SCN(shipP(P.nave.up,d,P.nave.salas),k));
 const Y0=10,mi=bordeIzq(nv,170-Y0,190-Y0),X0=Math.round(508-mi),hx=X0+mi;
 /* las cunas que la sostienen y el resplandor de los motores, que ya están encendidos */
 for(const Y of[92,262]){x.fillStyle='#07080a';x.fillRect(hx-14,Y-4,W-hx+14,9);x.fillStyle='#2a2e38';x.fillRect(hx-14,Y-3,W-hx+14,7);x.fillStyle='#3e4452';x.fillRect(hx-14,Y-3,W-hx+14,1);for(let i=hx-10;i<W;i+=9){x.fillStyle='#1a1d26';x.fillRect(i,Y-2,1,5)}}
 /* las amarras: de las bitas del muelle a los garfios clavados en el casco */
 const cad=[];for(const[by,hy]of[[108,84],[252,276]]){const tx=X0+bordeIzq(nv,hy-Y0-4,hy-Y0+4)+5;cad.push([454,by,tx,hy])}
 for(const[ax,ay,bx,by]of cad){const L=Math.hypot(bx-ax,by-ay),n=Math.round(L/3.4);for(let i=0;i<=n;i++){const t=i/n,X=ax+(bx-ax)*t,Y=ay+(by-ay)*t+Math.sin(t*Math.PI)*5;x.fillStyle='#07080a';x.fillRect(X-1.5,Y-1.5,3,3);x.fillStyle=i%2?'#8a7c6c':'#5a4e44';x.fillRect(X-1,Y-1,2,2)}}
 x.drawImage(nv,X0,Y0);
 for(const[ax,ay,bx,by]of cad){for(const[w,col]of[[4.6,'#07080a'],[2.6,'#9a8a72']]){x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.arc(bx+1,by,6.5,1.9,5.6);x.stroke()}x.fillStyle='#07080a';x.fillRect(bx-6.5,by-1.5,5,3);x.fillStyle='#c8b68e';x.fillRect(bx-6,by-1,4,2)}
 for(const[bx,by]of[[454,108],[454,252]]){x.fillStyle='#07080a';x.beginPath();x.arc(bx,by,7.5,0,6.283);x.fill();x.fillStyle='#4a4038';x.beginPath();x.arc(bx,by,6.7,0,6.283);x.fill();x.fillStyle='#2a2420';x.beginPath();x.arc(bx,by,3.6,0,6.283);x.fill();x.fillStyle='#7a6c5c';x.fillRect(bx-4.6,by-4.6,3,1.6)}
 /* la pasarela y la escotilla, cerrada por dentro */
 const px0=D1-1,px1=hx+6;x.fillStyle='#07080a';x.fillRect(px0,162,px1-px0,36);x.fillStyle='#4a4238';x.fillRect(px0,163,px1-px0,34);for(let i=px0+2;i<px1;i+=3){x.fillStyle='#2e2822';x.fillRect(i,165,1,30)}
 for(let i=px0;i<px1;i+=4){x.fillStyle=((i/4|0)%2)?p.alerta:'#121212';x.fillRect(i,163,2.4,2);x.fillRect(i,195,2.4,2)}
 const ex=hx+5;x.fillStyle='#07080a';x.fillRect(ex-1.5,166,10,28);x.fillStyle='#252a34';x.fillRect(ex-.5,167,8,26);x.fillStyle='#3e4654';x.fillRect(ex-.5,167,8,.7);x.fillStyle='#12151c';x.fillRect(ex+3.2,167,.7,26);
 for(const Y of[171,188]){x.fillStyle='#5a6474';x.fillRect(ex+.6,Y,1.4,1.4);x.fillRect(ex+5,Y,1.4,1.4)}
 PJG.esc=[ex+3.5,180];PJG.pas=[px0,px1];PJG.dock=[D0,DY0,D1,DY1];
 PJG.eng=motoresNave(d,P.nave.up).map(([a,b])=>[X0+1+((a+1)*ESC_NAVE-1)*k,Y0+1+((b+9)*ESC_NAVE-1)*k]);PJG.k=k*ESC_NAVE;
 for(const X of[110,250,390]){x.fillStyle='#07080a';x.fillRect(X-1,DY0-9,12,5);x.fillStyle=p.luz;x.fillRect(X,DY0-8,10,3);x.fillStyle='#fff';x.fillRect(X+2,DY0-8,6,.8);pools.push([X+5,DY0+30,62,p.luz,.42])}
 pools.push([D0+12,180,70,'#ff3a2a',.3],[D1-6,180,56,'#ffd99a',.3],[X0+nv.width/2,H+6,120,'#5ab4ff',.4]);
 light(x,W,H,pools,.5);return c}

/* ---------- el espacio delante de Puerto Garfio: el desguace ---------- */
function pjEspacio(){const rnd=rngE(4411),[c,x]=cv2(W,H);
 pixR(x,0,0,W,H,(X,Y,i,j)=>dith(i>>1,j>>1,Y/H*.8)?'#0a0d13':'#06080b');
 nebulaE(x,W*.26,H*.3,W*.22,['#14121c','#1c1826','#262032','#30283e'],rnd);nebulaE(x,W*.74,H*.56,W*.26,['#10181c','#152228','#1c2e34','#243a40'],rnd);
 for(let i=0;i<700;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,i%11===0?1:.5,i%11===0?1:.5)}
 for(let i=0;i<60;i++){const t=rnd(),X=t*W,Y=H*.1+t*H*.42+(rnd()-.5)*80,r=1+rnd()*4.4;x.fillStyle='#16130f';x.beginPath();x.ellipse(X,Y,r,r*.8,rnd()*3,0,6.283);x.fill();x.fillStyle='#2e2820';x.beginPath();x.ellipse(X-r*.25,Y-r*.25,r*.5,r*.4,0,0,6.283);x.fill()}
 /* naves desguazadas a la deriva: cascos abiertos, con las cuadernas al aire */
 for(let i=0;i<6;i++){const X=50+rnd()*(W-100),Y=24+rnd()*(H*.62),L=24+rnd()*46,a=rnd()*6.28,ca=Math.cos(a),sa=Math.sin(a),pt=(u,v)=>[X+u*ca-v*sa,Y+u*sa+v*ca];
  siluetaE(x,[pt(-L,-L*.2),pt(-L*.4,-L*.3),pt(L*.5,-L*.24),pt(L,-L*.06),pt(L*.62,L*.2),pt(L*.12,L*.1),pt(-L*.3,L*.28),pt(-L,L*.16)],'#14130f','#3a2e22');
  x.strokeStyle='#2a221a';x.lineWidth=.6;for(let q=0;q<6;q++){const u=-L*.8+q*L*.3;x.beginPath();x.moveTo(...pt(u,-L*.2));x.lineTo(...pt(u,L*.12));x.stroke()}
  siluetaE(x,[pt(L*.1,-L*.1),pt(L*.4,-L*.12),pt(L*.36,L*.04),pt(L*.14,L*.02)],'#06080b','#241c16');
  x.fillStyle='#4a3c2c';for(let q=0;q<4;q++){const[a2,b2]=pt((rnd()-.5)*L*1.4,(rnd()-.5)*L*.3);x.fillRect(a2,b2,L*.12,.6)}}
 for(let i=0;i<90;i++){x.fillStyle=rnd()<.5?'#3a2e22':'#4a4a4a';x.fillRect(rnd()*W,rnd()*H,.8,.6)}
 light(x,W,H,[],.45);return c}
window.fondoPJ=k=>k==='muelle'?pjMuelle():k==='espacio'?pjEspacio():pjBodega();

/* =====================================================================================
   Voces y avisos gritados
   ===================================================================================== */
const CTRL_P='CAMINA HASTA ';
/* q: quién lo grita (tripulante 1 o 2) · g: cambia con «capitán / capitana» · ctrl: lo que va debajo, pequeño */
const LIN={
 mueve:{q:1,g:1,t:f=>`¡No te quedes ahí, ${f?'capitana':'capitán'}! ¡Muévete!`,ctrl:'mov'},
 armas:{q:2,t:'¡Tus armas disparan solas! ¡Tú acércate y apunta con las botas!'},
 botin:{q:1,t:'¡Coge eso! ¡Nos hará falta!',ctrl:'PASA POR ENCIMA'},
 nivel:{q:2,t:'¡Eso es! Elige bien: te lo quedas para todo el viaje.'},
 puerta:{q:1,t:'¡Sala despejada! ¡Por la compuerta!',ctrl:CTRL_P+'LA COMPUERTA'},
 escot:{q:2,t:'¡Está cerrada por dentro! ¡Dame medio minuto!'},
 bruto:{q:1,g:1,t:f=>`¡Ese es demasiado grande! ¡Usa lo tuyo, ${f?'capitana':'capitán'}!`,ctrl:'hab'},
 dentro:{q:2,t:'¡Dentro! ¡Dentro!',ctrl:CTRL_P+'LA ESCOTILLA'},
 tengo:{q:1,g:1,t:f=>`¡Te tengo, ${f?'capitana':'capitán'}!`},
 mandos:{q:1,g:1,t:f=>`¡Los mandos son tuyos, ${f?'capitana':'capitán'}! ¡Sácanos de su mira!`,ctrl:'mov'},
 torretas:{q:2,t:'¡Las torretas disparan solas! ¡Ponlos a tiro!'},
 escudo:{q:1,t:'¡El escudo ha parado ese! Tarda un poco en volver: ¡no te fíes!'},
 chatarra:{q:2,t:'¡Recoge esa chatarra! En el taller vale su peso en oro.',ctrl:'PASA POR ENCIMA'},
 salto:{q:1,t:'¡Motor de salto cargando! ¡Aguanta veinte segundos!'},
 desvio:{q:2,t:'¡Desvío energía al casco!'}};
const MEG={1:'¡Cien créditos al que me traiga su cabeza! ¡Doscientos si viene con el resto!',2:'¡Cerrad el hangar! ¡Y que alguien me diga por qué mi carguero tiene los motores encendidos!'};
const VOCES4=['rook','ondo','ixa','brask'],vozId=id=>VOCES4.includes(id)?id:(VOCES4[TRIPS[id]&&TRIPS[id].arte]||'brask');
const VJ={};
const archVoz=(k,c,fem)=>'j_'+k+(LIN[k].g?'_'+(fem?'f':'m'):'')+'_'+vozId(c.id);
/* los dos tripulantes del prólogo: los dos primeros de la tripulación (si faltan, se completan con los de siempre) */
function dosTripulantes(){const tr=(P.trip||[]).slice(0,2);for(const id of['brask','ondo','rook','ixa']){if(tr.length>=2)break;if(tr.some(c=>c.id===id))continue;const c={id,n:TRIPS[id].n,rol:TRIPS[id].rol};registrarTrip(c);tr.push(c)}return tr}
function cargaVocesJ(){if(typeof cargarVoz!=='function')return;const fem=!!CAPITANES[P.cap.id].fem,tr=dosTripulantes(),pide=n=>{if(!VJ[n])cargarVoz(n).then(v=>{VJ[n]=v}).catch(()=>{})};
 for(const k in LIN)pide(archVoz(k,tr[LIN[k].q-1],fem));pide('j_ojo_meg1');pide('j_ojo_meg2')}
const tocaVoz=n=>{const v=VJ[n];if(!v||!v.dur||!volVoz())return[0,null];try{return[v.dur,v.play()]}catch(e){return[0,null]}};

/* decir(k): lo pone en cola; no se pisan unas voces a otras. `fija`: el bocadillo se queda hasta que se supera el paso */
function decir(k,o={}){const pj=C.pj,it={k,fija:!!o.fija,paso:pj.paso};if(o.urg){pj.colaV.length=0;habla(it)}else pj.colaV.push(it)}
function megaf(n){C.pj.colaV.push({meg:n})}
function habla(it){const pj=C.pj;if(pj.vozPara){try{pj.vozPara()}catch(e){}pj.vozPara=null}
 if(it.meg){const[d,para]=tocaVoz('j_ojo_meg'+it.meg),dur=Math.max(4.6,d+.5);pj.meg={txt:MEG[it.meg],t:0,dur};pj.vozPara=para;pj.vozFin=pj.T+dur+.25;sfx('megafono');return}
 const L=LIN[it.k],q=L.q===1?pj.T1:pj.T2,[d,para]=tocaVoz(archVoz(it.k,q.c,pj.fem));pj.vozPara=para;
 pj.boc={k:it.k,q,quien:q.c.n.split(' ')[0],txt:typeof L.t==='function'?L.t(pj.fem):L.t,ctrl:L.ctrl||null,t:0,dur:Math.max(2.5,d+.9),fija:it.fija&&it.paso===pj.paso,lin:null};
 pj.vozFin=pj.T+Math.max(1.3,d)+.2;if(!d)sfx('alarma')}
function pasoVoces(dt){const pj=C.pj;if(pj.boc){pj.boc.t+=dt;if(!pj.boc.fija&&pj.boc.t>pj.boc.dur)pj.boc=null}
 if(pj.meg){pj.meg.t+=dt;if(pj.meg.t>pj.meg.dur){pj.meg=null;sfx('megafonoFin')}}
 if(pj.colaV.length&&pj.T>=pj.vozFin)habla(pj.colaV.shift())}
/* pasar de paso: suena la moneda y el bocadillo desaparece */
function pasa(n,moneda=1){const pj=C.pj;if(moneda)sfx('moneda');if(pj.boc&&pj.boc.fija){pj.boc.fija=0;pj.boc.dur=Math.max(pj.boc.t+.3,1.5)}pj.paso=n;pj.t=0;pj.ini=1}

/* =====================================================================================
   Estado común de los dos tramos
   ===================================================================================== */
function nuevoPJ(tramo){const tr=dosTripulantes();
 return{tramo,fem:!!CAPITANES[P.cap.id].fem,tr,T1:{c:tr[0]},T2:{c:tr[1]},paso:0,t:0,T:0,ini:1,bajas:0,boc:null,meg:null,rot:null,resc:0,cola:[],colaV:[],vozFin:0,vozPara:null,dist:0,px:C.pl.x,py:C.pl.y,fin:0,abre:0,ret:{}}}
const totalBotin=()=>{let n=0;for(const k in C.botin)n+=C.botin[k];return n};
const dAl=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function comun(dt){const pj=C.pj,p=C.pl;pj.t+=dt;pj.T+=dt;const d=Math.hypot(p.x-pj.px,p.y-pj.py);pj.px=p.x;pj.py=p.y;if(d<40)pj.dist+=d;
 if(pj.rot)pj.rot.t+=dt;pasoVoces(dt);
 for(const q of pj.cola){q.t-=dt;if(q.t<=0){q.hecho=1;q.f()}}if(pj.cola.some(q=>q.hecho))pj.cola=pj.cola.filter(q=>!q.hecho);
 /* no se puede caer: un tripulante te cubre y te levanta (a pie) o desvía energía al casco (en la nave) */
 pj.resc-=dt;if(p.hp<=1.01&&pj.resc<=0&&!pj.fin){pj.resc=5;p.hp=Math.min(p.max,1+Math.ceil(p.max/3));p.inv=Math.max(p.inv,1.6);C.eb=[];
  for(const e of C.en){const dd=dAl(e,p)||1;if(dd<140&&!e.E.fija){e.x+=(e.x-p.x)/dd*46;e.y+=(e.y-p.y)/dd*46;e.aturdido=1.1}}
  for(let i=0;i<26;i++){const a=Math.random()*6.28;C.fx.push({x:p.x,y:p.y,vx:Math.cos(a)*70,vy:Math.sin(a)*70-20,life:.5,col:C.ship?'#6cc8dc':'#5cff9a'})}
  C.nums.push({x:p.x,y:p.y-30,v:Math.ceil(p.max/3),life:.8,col:'#9fffb0'});sfx('rescate');
  if(C.ship){C.burbuja=.45;decir('desvio',{urg:1})}else{const a=pj.T1;a.x=p.x-16*(p.face||1);a.y=p.y+5;a.tx=a.x;a.ty=a.y;a.quieto=1.4;decir('tengo',{urg:1})}}
 /* el recuadro central del marcador solo se ve si tiene algo que decir */
 const tc=document.querySelector('.hud .tc'),v=C.rotulo||C.cuenta?'':'none';if(tc&&tc.style.display!==v)tc.style.display=v;
 /* en el fundido de salida, el marcador se quita */
 if(pj.fin&&!pj.sinHud){pj.sinHud=1;const h=document.querySelector('.hud');if(h)h.style.visibility='hidden'}}

/* =====================================================================================
   J1 · Abrirse paso
   ===================================================================================== */
const J1={modo:'A',guion:'j1',fondoPJ:'bodegaG',salas:['bodegaG','muelle'],oleadas:1,dur:999,en:{},botin:'cr',titulo:'Abrirse paso',sector:1,tipo:'prologo',seguro:1};
function pirata(L,k='pir'){const e=spawnEn(k,L[0]+(Math.random()-.5)*10,L[1]+(Math.random()-.5)*10);sfx('puerta',e.x);return e}
function iniJ1(){const pj=C.pj=nuevoPJ('j1'),p=C.pl;C.limite=null;C.meta=null;C.rotulo='';C.cuenta='';
 C.al=pj.tr.map((c,i)=>({c,k:'c_'+c.id,rol:c.rol,x:p.x+(i?24:-24),y:p.y+20,tx:p.x+(i?40:-40),ty:p.y-6,cd:0,ang:0,face:i?-1:1,hp:1,max:1,ko:0,inv:0,guion:1,mv:0,vel:104,cob:-1}));
 pj.T1=C.al[0];pj.T2=C.al[1];fondo(C.fondoK);pj.rot={a:'PUERTO GARFIO',b:'Bodega de carga',t:0};pj.intro=1;pj.ab=0;pj.esc=0;sfx('golpePro');sfx('puerta')}
function entraMuelle(){const pj=C.pj,p=C.pl;fondo(C.fondoK);pj.boc=null;sfx('moneda');pj.paso=6;pj.t=0;pj.ini=1;C.puerta=null;p.x=74;p.y=180;p.face=1;pj.px=p.x;pj.py=p.y;
 pj.T1.x=52;pj.T1.y=160;pj.T2.x=54;pj.T2.y=202;for(const a of C.al){a.tx=a.x;a.ty=a.y;a.cob=-1}
 C.limite=limMuelle;pj.rot={a:'PUERTO GARFIO',b:'Muelle 3 · tu carguero',t:0};pj.cuenta=25;pj.cont=0;pj.osp=0;pj.bruto=null}
/* por dónde se puede andar en el muelle: la pasarela larga y, al final, la que lleva a la escotilla */
function limMuelle(o){const[ex]=PJG.esc,ab=C.pj&&C.pj.paso>=9,R=[[36,108,458,254],[440,171,ab?ex+3:ex-11,189]];let bx=o.x,by=o.y,bd=1e9;
 for(const[a,b,c2,d]of R){const cx=Math.max(a,Math.min(c2,o.x)),cy=Math.max(b,Math.min(d,o.y)),dd=Math.hypot(o.x-cx,o.y-cy);if(dd<bd){bd=dd;bx=cx;by=cy}}o.x=bx;o.y=by}

/* los tripulantes no atacan: corren, se ponen a cubierto junto a las cajas y gritan */
function mueveAl(a,dt){if(a.quieto>0){a.quieto-=dt;a.mv=0;return}const dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy);
 if(d>2.5){const v=Math.min(d,a.vel*dt);a.x+=dx/d*v;a.y+=dy/d*v;a.mv=1;if(Math.abs(dx)>1)a.face=dx>0?1:-1}else{a.mv=0;const e=near(a.x,a.y,C.en,400);if(e)a.face=e.x>a.x?1:-1;else if(a.mira)a.face=a.mira}}
function cubrirse(a,otro,pegado){const p=C.pl,pel=s=>{let m=170;for(const e of C.en)m=Math.min(m,Math.hypot(e.x-s[0],e.y-s[1]));return m};
 a.rev=(a.rev||0)-1;const act=a.cob>=0?PJG.cob[a.cob]:null;if(act&&a.rev>0&&pel(act)>58&&!(pegado&&Math.hypot(act[0]-p.x,act[1]-p.y)>230))return;
 a.rev=45;let best=-1,bv=-1e9;PJG.cob.forEach((s,i)=>{if(otro.cob===i)return;const v=pel(s)*1.2-Math.hypot(s[0]-p.x,s[1]-p.y)*(pegado?.5:.12)-Math.hypot(s[0]-a.x,s[1]-a.y)*.15;if(v>bv){bv=v;best=i}});
 a.cob=best;[a.tx,a.ty]=PJG.cob[best]}

function actJ1(dt){const pj=C.pj,p=C.pl,[T1,T2]=C.al;comun(dt);
 if(pj.intro>0)pj.intro=Math.max(0,pj.intro-dt/.95);
 /* la experiencia se ajusta para que el nivel suba justo al recoger la última moneda del paso 4 */
 if(pj.paso<=4&&!pj.nivelHecho){const cap=xpCap(P.cap.nivel),n=C.dr.length;if(pj.paso<4||pj.pend>0||C.en.length)P.cap.xp=Math.min(P.cap.xp,Math.max(0,cap-n-2));else if(n)P.cap.xp=Math.max(0,cap-n)}
 switch(pj.paso){
  case 0:if(pj.t>1)pasa(1,0);break;
  /* 1 · moverse */
  case 1:if(pj.ini){pj.ini=0;pj.dist=0;decir('mueve',{fija:1});sfx('botas')}if(pj.dist>90)pasa(2);break;
  /* 2 · disparar: tres piratas, de uno en uno. Su botín se queda en el suelo hasta el paso siguiente */
  case 2:if(pj.ini){pj.ini=0;pj.n2=0;pj.sig=.7;pj.tsp=9;pj.b0=pj.bajas;decir('armas',{fija:1})}pj.tsp+=dt;pj.sig-=dt;
   if(pj.n2<3&&pj.sig<=0&&(!C.en.length||pj.tsp>6)){pirata([LOCKS[1],LOCKS[2],LOCKS[3]][pj.n2]);pj.n2++;pj.sig=1.1;pj.tsp=0}
   for(const d of C.dr)d.espera=1;if(pj.n2>=3&&pj.bajas-pj.b0>=3&&!C.en.length)pasa(3);break;
  /* 3 · el botín */
  case 3:if(pj.ini){pj.ini=0;if(!C.dr.length)C.dr.push({x:CW/2,y:CH/2,tipo:'cr',v:2});for(const d of C.dr)d.espera=0;pj.b0=totalBotin();decir('botin',{fija:1})}
   if(totalBotin()>pj.b0&&pj.t>.5)pasa(4);break;
  /* 4 · subir de nivel: cuatro piratas más; con la última moneda, tres mejoras para elegir */
  case 4:if(pj.ini){pj.ini=0;pj.pend=4;pj.sinEn=0;megaf(1);[[LOCKS[2],1],[LOCKS[3],1.7],[LOCKS[2],2.9],[LOCKS[3],3.6]].forEach(([L,t])=>pj.cola.push({t,f:()=>{pirata(L);pj.pend--}}))}
   if(pj.subio){pj.subio=0;pasa(5,0)}
   else if(!pj.pend&&!C.en.length){pj.sinEn+=dt;if(pj.sinEn>6)for(const d of C.dr)d.atr=1;if(!C.dr.length&&C.nivPend<=0&&pj.sinEn>.4){P.cap.xp=0;P.cap.nivel++;C.nivPend++}}
   break;
  /* 5 · la compuerta */
  case 5:if(pj.ini){pj.ini=0;sfx('compuerta');decir('puerta',{fija:1});T1.tx=W/2-34;T1.ty=52;T2.tx=W/2+34;T2.ty=52;T1.vel=T2.vel=120}
   pj.ab=Math.min(1,pj.ab+dt/1.05);if(pj.ab>=.7&&!C.puerta&&C.trans<=0)C.puerta={t:0};break;
  /* 6 · la escotilla: el tripulante 2 corre a forzarla; cuando llega, empieza el contador */
  case 6:if(pj.ini){pj.ini=0;const[ex,ey]=PJG.esc;T2.tx=ex-12;T2.ty=ey;T2.vel=150;T2.mira=1;T1.tx=ex-64;T1.ty=ey-24;T1.vel=120}
   if(Math.hypot(T2.x-T2.tx,T2.y-T2.ty)<4){pj.cont=1;pj.osp=.4;decir('escot');pasa(6.5)}break;
  case 6.5:if(pj.cuenta<=17)pasa(7,0);break;
  /* 7 · la habilidad: un bruto va derecho a por el de la escotilla, y el contador se para mientras lo tenga encima */
  case 7:if(pj.ini){pj.ini=0;const e=pirata([28,180],'bruto');e.tgFijo=T2;e.mulDano=.12;e.sp=46;pj.bruto=e;pj.avB=0}
   if(!pj.avB&&pj.t>1.5){pj.avB=1;C.habUsada=0;p.hab=Math.min(p.hab,0);decir('bruto',{fija:1})}
   if(pj.avB&&C.habUsada){const b=pj.bruto;if(b&&b.hp>0){b.aturdido=3.2;b.hp=Math.min(b.hp,b.max*.5);b.mulDano=null;b.tgFijo=null;b.fl=.25;boom(b.x,b.y-6,12);
     for(let i=0;i<10;i++){const a=i/10*6.283;C.fx.push({x:b.x+Math.cos(a)*14,y:b.y-22+Math.sin(a)*5,vx:-Math.sin(a)*40,vy:0,life:.7,col:'#ffd34d'})}}pasa(8)}break;
  /* 8 · aguantar hasta que ceda la cerradura */
  case 8:if(pj.ini){pj.ini=0;megaf(2)}if(pj.cuenta<=0)pasa(9);break;
  /* 9 · a bordo */
  case 9:if(pj.ini){pj.ini=0;pj.abre=1;C.rotulo='';C.cuenta='';C.meta=PJG.esc.slice();sfx('escotilla');decir('dentro',{fija:1});const[ex,ey]=PJG.esc;T2.tx=ex+4;T2.ty=ey;T2.vel=150;T2.dentro=1;T2.quieto=.5;/* el otro te cubre junto a la escotilla hasta que entras */T1.tx=ex-20;T1.ty=ey-13;T1.vel=150;T1.mira=-1}
   {const[ex,ey]=PJG.esc;pj.esc=Math.min(1,pj.esc+dt/.5);for(const a of C.al)if(a.dentro&&Math.hypot(a.x-a.tx,a.y-a.ty)<5)a.alfa=Math.max(0,(a.alfa??1)-dt*5);
    if(!pj.fin&&pj.esc>=1&&Math.hypot(p.x-ex,p.y-ey)<13){pj.fin=.001;p.inv=99;C.eb=[];sfx('puerta')}}break}
 /* el contador de la escotilla y los piratas que entran por la compuerta de la bodega */
 if(pj.cont&&pj.paso<9){const b=pj.bruto,para=!!(b&&b.hp>0&&b.tgFijo&&dAl(b,T2)<74);pj.parada=para;if(!para)pj.cuenta=Math.max(pj.paso===7?6:0,pj.cuenta-dt);
  C.cuenta=String(Math.ceil(pj.cuenta));C.rotulo=para?'¡ESCOTILLA BLOQUEADA!':'FORZANDO LA ESCOTILLA';
  if(para){pj.gol=(pj.gol||0)-dt;if(pj.gol<=0){pj.gol=.85;sfx('porrazo',b.x);if(OPC.sacudida)C.shake=.12;C.fx.push({x:b.x+12,y:b.y-8,vx:0,vy:0,life:.14,col:'#fff',ring:1})}}
  else if(Math.random()<dt*7){const[ex,ey]=PJG.esc;C.fx.push({x:ex-3,y:ey-6+Math.random()*4,vx:-30-Math.random()*50,vy:(Math.random()-.5)*70,life:.25+Math.random()*.2,col:Math.random()<.5?'#ffd34d':'#fff3a0'});sfx('chispa',ex)}
  pj.osp-=dt;const n=C.en.filter(e=>e!==b).length,tope=pj.paso>=8?6:pj.paso===7?3:4;
  if(pj.osp<=0&&n<tope){pirata([30,172+Math.random()*16]);pj.osp=(pj.paso>=8?1.25:1.9)+Math.random()*.8}}
 if(pj.bruto&&pj.bruto.hp<=0)pj.bruto=null;
 /* los tripulantes */
 if(pj.paso<5){cubrirse(T1,T2,1);cubrirse(T2,T1,0)}
 else if(pj.paso>=6.5&&pj.paso<9){const[ex,ey]=PJG.esc;T1.tx=ex-58;T1.ty=ey+(p.y>ey?-24:24);T1.vel=110}
 for(const a of C.al)mueveAl(a,dt);
 if(C.limite){for(const e of C.en)if(e.x>36)C.limite(e);/* el botín no se cae del muelle */for(const d of C.dr)C.limite(d)}
 if(pj.fin){pj.fin+=dt;if(pj.fin>.62&&C.estado==='jugando')terminar(true)}}

/* =====================================================================================
   J2 · Los cazas de Ojo Rojo
   ===================================================================================== */
const J2={modo:'B',guion:'j2',fondoPJ:'espacio',oleadas:1,dur:999,en:{},botin:'chatarra',titulo:'Los cazas de Ojo Rojo',sector:1,tipo:'prologo',seguro:1,sinCazas:1};
/* el caza que te persigue al principio: se queda a popa, fuera del alcance de tus cañones, apunta (se ve la línea) y suelta una ráfaga */
IA_NUEVAS.pjcaza=(e,dt,tg,dT,ang,vel)=>{const pj=C.pj,p=C.pl;if(!pj)return[ang,vel];
 const ox=p.x+Math.sin(C.t*.7)*70,oy=Math.min(CH-14,p.y+214),dx=ox-e.x,dy=oy-e.y,d=Math.hypot(dx,dy);
 const obj=Math.atan2(p.y-e.y,p.x-e.x);if(e.mira===undefined)e.mira=obj;const da=((obj-e.mira+Math.PI*3)%(Math.PI*2))-Math.PI;e.mira+=Math.max(-3*dt,Math.min(3*dt,da));
 if(e.fase==null){e.fase=0;e.ft=1.1}e.ft-=dt;
 if(e.fase===0&&e.ft<=0){e.fase=1;e.ft=.75;sfx('apunta',e.x)}
 else if(e.fase===1&&e.ft<=0){e.fase=2;e.ft=.42;e.n=0;pj.raf={hp:p.hp,d0:pj.dist}}
 else if(e.fase===2){const k=Math.min(2,Math.floor((.42-e.ft)/.14));while(e.n<=k){const[bx,by]=bocaFuego(e,e.n);disparoEn(bx,by,p.x,p.y,e.dano,'#ff4d6d',175);e.n++}if(e.ft<=0){e.fase=3;e.ft=1.2;if(pj.raf)pj.raf.fin=1}}
 else if(e.fase===3&&e.ft<=0&&!C.eb.length){e.fase=0;e.ft=.35}
 return[Math.atan2(dy,dx),d>5?Math.min(e.sp*1.7,d*2.2):0]};
const borde=()=>{const s=rndI(3),t=Math.random();return[[t*CW,-26],[-26,t*CH*.7],[CW+26,t*CH*.7]][s]};
function cazaJ2(k,pos){const[x,y]=pos||borde();return spawnEn(k,x,y)}
function iniJ2(){const pj=C.pj=nuevoPJ('j2');C.combos=[];C.limite=null;C.meta=null;C.rotulo='';C.cuenta='';
 pj.rot={a:'CINTURÓN DE KESSA',b:'Frente a Puerto Garfio',t:0};pj.intro=1;pj.gy=118;pj.escF=0;
 pj.deb=[...Array(38)].map(()=>({x:Math.random()*W,y:Math.random()*H,z:.4+Math.random()*1.7,w:1+rndI(3),h:1+rndI(2),c:['#3a2e22','#4a4a4a','#5a4a3a','#2e3440'][rndI(4)]}));
 /* Puerto Garfio, el mismo dibujo de las cinemáticas, algo apagado para que no estorbe a la acción */
 try{if(window.CINE&&CINE.D&&CINE.D.garfio){const im=CINE.D.garfio().im,x=im.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=.34;x.fillStyle='#06080b';x.fillRect(0,0,im.width*(im._r||1),im.height*(im._r||1));x.restore();pj.garfio=im}}catch(e){}
 sfx('golpePro')}
function actJ2(dt){const pj=C.pj,p=C.pl;comun(dt);
 if(pj.intro>0)pj.intro=Math.max(0,pj.intro-dt/.6);
 /* Puerto Garfio se queda atrás poco a poco */
 pj.gy=Math.min([150,170,205,245,285,330,520][Math.min(6,pj.paso)],pj.gy+dt*(pj.paso>=6?260:6.5));
 for(const q of pj.deb){q.y+=dt*(9+17*q.z)*(1+(pj.fin?pj.fin*18:0));if(q.y>H+4){q.y=-4;q.x=Math.random()*W}}
 /* la chatarra espera en el sitio hasta que se enseña (y no se amontona) */
 if(pj.paso<4){let n=0;for(const d of C.dr){if(++n>4)d.got=1;else d.espera=1}}
 /* el disparo que enseña el escudo no falla: sigue al carguero */
 for(const b of C.eb)if(b.pj){const d=Math.hypot(p.x-b.x,p.y-b.y)||1;b.vx=(p.x-b.x)/d*240;b.vy=(p.y-b.y)/d*240}
 const hay=k=>C.en.filter(e=>e.k===k&&e.hp>0).length;
 switch(pj.paso){
  case 0:if(pj.t>.8)pasa(1,0);break;
  /* 1 · pilotar: esquiva la primera ráfaga */
  case 1:if(pj.ini){pj.ini=0;const e=cazaJ2('caza2',[p.x+30,CH+24]);e.E={...ENEM.caza2,ia:'pjcaza'};e.bajo=1;e.dano*=.5;pj.S=e;pj.raf=null;decir('mandos',{fija:1})}
   if(pj.raf&&pj.raf.fin&&!C.eb.length){const ok=p.hp>=pj.raf.hp-.01&&pj.dist-pj.raf.d0>36;pj.raf=null;if(ok)pasa(2)}break;
  /* 2 · los cañones: entran los otros dos; el primero ya está a tiro */
  case 2:if(pj.ini){pj.ini=0;const e=pj.S;if(e&&e.hp>0){e.bajo=0;e.E=ENEM.caza2;e.cd=1.6;e.dano*=2}pj.b0=pj.bajas;pj.cola.push({t:.3,f:()=>cazaJ2('caza',[-24,90])},{t:1.1,f:()=>cazaJ2('caza',[CW+24,130])});decir('torretas',{fija:1})}
   if(pj.bajas>pj.b0)pasa(3);else if(pj.t>3&&!C.en.length)cazaJ2('caza');break;
  /* 3 · el escudo: se enciende, para un golpe, se apaga y tarda en volver */
  case 3:if(pj.ini){pj.ini=0;pj.escF=1;pj.t3=0;pj.sp3=0;p.shield=0}
   if(pj.escF===1){p.shield=Math.min(1,p.shield+dt/1.1);if(p.shield>=1){pj.escF=2;sfx('escudo')}}
   else if(pj.escF===2){pj.t3+=dt;pj.sp3-=dt;if(pj.sp3<=0&&C.en.length<3){cazaJ2(hay('caza2')?'caza':'caza2');pj.sp3=2}
    if(pj.t3>1.1&&p.inv<=0&&!C.eb.some(b=>b.pj)){const e=C.en.find(q=>q.hp>0&&q.x>10&&q.x<CW-10&&q.y>10&&q.y<CH-10);if(e){C.eb.push({x:e.x,y:e.y,vx:0,vy:0,dmg:e.dano,col:'#ff4d6d',life:8,pj:1});sfx('enBala',e.x);pj.t3=0}}
    if(p.shield<1){pj.escF=3;decir('escudo',{fija:1})}}
   else if(pj.escF===3){p.shield=Math.min(1,p.shield+dt/5.5);if(p.shield>=1){sfx('escudo');pasa(4)}}break;
  /* 4 · la chatarra */
  case 4:if(pj.ini){pj.ini=0;for(const d of C.dr)d.espera=0;const n=C.dr.filter(d=>d.tipo==='chatarra').length;
    for(let i=n;i<3;i++){const a=Math.random()*6.28,r=120+Math.random()*60;C.dr.push({x:Math.max(40,Math.min(CW-40,p.x+Math.cos(a)*r)),y:Math.max(40,Math.min(CH-40,p.y+Math.sin(a)*r)),tipo:'chatarra',v:1})}
    pj.b0=C.botin.chatarra;pj.sp3=2;decir('chatarra',{fija:1})}
   pj.sp3-=dt;if(pj.sp3<=0&&C.en.length<3){cazaJ2(hay('caza2')?'caza':'caza2');pj.sp3=2.2}
   if(C.botin.chatarra>pj.b0&&pj.t>.5)pasa(5);break;
  /* 5 · el salto: veinte segundos, con cazas que llegan de dos en dos */
  case 5:if(pj.ini){pj.ini=0;pj.cuenta=20;pj.osp=1.2;decir('salto');sfx('cargaSalto')}
   pj.cuenta-=dt;C.cuenta=String(Math.max(0,Math.ceil(pj.cuenta)));C.rotulo='MOTOR DE SALTO';pj.osp-=dt;
   if(pj.osp<=0&&C.en.length<9){cazaJ2('caza');cazaJ2(hay('caza2')<3?'caza2':'caza');pj.osp=2.6}
   pj.zum=(pj.zum||0)-dt;if(pj.zum<=0&&pj.cuenta>1.4){pj.zum=4.6;sfx('cargaSalto')}
   if(pj.cuenta<=0)pasa(6,0);break;
  /* el salto: las estrellas se estiran, un destello */
  case 6:if(pj.ini){pj.ini=0;pj.fin=.001;p.inv=99;C.eb=[];C.rotulo='';C.cuenta='';sfx('saltoPro')}break}
 /* después de enseñarlo, el escudo sigue volviendo solo, despacio */
 if(pj.paso>3&&pj.paso<6)p.shield=Math.min(1,(p.shield||0)+dt/8);
 if(pj.fin){pj.fin+=dt;const k=pj.fin*pj.fin;for(const e of C.en){e.y+=dt*(140+900*k);e.aturdido=1}C.eb=[];if(pj.fin>1){C.fx.length=0;C.nums.length=0}if(pj.fin>1.25&&C.estado==='jugando')terminar(true)}}

/* =====================================================================================
   Dibujo
   ===================================================================================== */
/* trama ordenada de 8 × 8: los fundidos son de píxel, sin transparencias */
const BAY8=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
const TRAMAS={};
function trama(g,nivel,col,x=0,y=0,w=W,h=H){const n=Math.max(0,Math.min(16,Math.round(nivel*16)));if(!n)return;if(n>=16){g.fillStyle=col;g.fillRect(x,y,w,h);return}
 const k=col+n;let pt=TRAMAS[k];if(!pt){const c=document.createElement('canvas');c.width=c.height=8*R;const q=c.getContext('2d');q.fillStyle=col;for(let i=0;i<64;i++)if(BAY8[i]<n*4)q.fillRect((i%8)*R,(i>>3)*R,R,R);pt=TRAMAS[k]=g.createPattern(c,'repeat')}
 g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=pt;g.fillRect(x*R,y*R,w*R,h*R);g.restore()}
const facil=t=>t<0?0:t>1?1:t*t*(3-2*t);
/* dibuja en coordenadas de pantalla aunque el combate esté con zum */
const pant=(g,f)=>{g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1;if(ZM!==1)g.scale(1/ZM,1/ZM);f();g.restore()};
function partir(g,t,max){const out=[];let l='';for(const w of t.split(' ')){const q=l?l+' '+w:w;if(g.measureText(q).width>max&&l){out.push(l);l=w}else l=q}if(l)out.push(l);return out}
/* una tecla */
function tecla(g,x,y,t){g.font='5px Silkscreen';const w=Math.max(9,Math.ceil(g.measureText(t).width)+6);g.fillStyle=OUT;g.fillRect(x,y,w,10);g.fillStyle='#39404f';g.fillRect(x+.6,y+.6,w-1.2,8);g.fillStyle='#5a6478';g.fillRect(x+.6,y+.6,w-1.2,1);g.fillStyle='#252a36';g.fillRect(x+.6,y+7.4,w-1.2,1.2);
 g.fillStyle='#f0ead8';g.textAlign='center';g.fillText(t,x+w/2,y+6.6);g.textAlign='left';return w}
/* la línea pequeña de debajo: el control. Devuelve su ancho; con `pinta` a false solo mide */
function control(g,x,y,ctrl,pinta){let w=0;const txt=(t)=>{g.font='5px Silkscreen';const a=g.measureText(t).width;if(pinta){g.fillStyle='#6a5444';g.fillText(t,x+w,y+6.6)}w+=a},tk=t=>{if(pinta)w+=tecla(g,x+w,y,t)+1.6;else{g.font='5px Silkscreen';w+=Math.max(9,Math.ceil(g.measureText(t).width)+6)+1.6}};
 if(ctrl==='mov'){if(TACTIL)txt('ARRASTRA EL DEDO');else if(PAD.on)txt('MUEVE LA PALANCA');else{for(const a of['arr','izq','aba','der'])tk(nomTecla(teclaDe(a)).toUpperCase());w+=2;txt('O FLECHAS')}}
 else if(ctrl==='hab'){if(TACTIL)txt('TOCA EL BOTÓN REDONDO');else tk(etiquetaCtl('hab'))}
 else txt(ctrl);return w}
function bocadillo(g){const pj=C.pj,B=pj.boc;if(!B)return;const ship=C.ship,S=TACTIL?1.35:1;
 g.font='8px "Jersey 10"';if(!B.lin||B.linS!==S){B.linS=S;B.lin=partir(g,B.txt,(ship?210:168)/(S>1?1.15:1))}
 let w=0;for(const l of B.lin)w=Math.max(w,g.measureText(l).width);g.font='6px Silkscreen';w=Math.max(w,g.measureText(B.quien.toUpperCase()).width);if(B.ctrl)w=Math.max(w,control(g,0,0,B.ctrl,false));
 const w1=Math.ceil(w)+12,h1=12+B.lin.length*9+(B.ctrl?14:0),k=Math.min(1,B.t/.1),sal=B.fija?1:Math.min(1,(B.dur-B.t)/.18);g.globalAlpha=Math.max(0,Math.min(k,sal));
 /* w y h: tamaño en pantalla; dentro se escribe a escala S */
 w=Math.ceil(w1*S);const h=Math.ceil(h1*S);let x,y;
 if(ship){/* por radio: el retrato del tripulante, abajo a la izquierda */
  const id=B.q.c.id,ret=pj.ret[id]||(pj.ret[id]=RETR.trip(TRIPS[id]?id:vozId(id))),X=10,Y=H-74;g.fillStyle=OUT;g.fillRect(X-1,Y-1,38,36);g.fillStyle='#1a2230';g.fillRect(X,Y,36,34);g.drawImage(ret,X+1,Y+2);
  g.fillStyle='#2a6a88';g.fillRect(X,Y,36,.8);g.fillStyle='#0008';if((C.t*20|0)%3===0)for(let j=0;j<34;j+=3)g.fillRect(X,Y+j,36,.6);x=X+44;y=Y+34-h;
  g.fillStyle=OUT;g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle='#f0ead8';g.fillRect(x,y,w,h);g.fillStyle=OUT;g.beginPath();g.moveTo(x,y+h-14);g.lineTo(x-7,y+h-9);g.lineTo(x,y+h-5);g.fill();g.fillStyle='#f0ead8';g.beginPath();g.moveTo(x+.4,y+h-12.6);g.lineTo(x-5,y+h-9);g.lineTo(x+.4,y+h-6.2);g.fill()}
 else{const o=B.q;x=Math.max(8,Math.min(W-w-8,o.x-w/2));y=o.y-34-h;const yMin=x<236?54:30;if(y<yMin)y=o.y<yMin+h+40?Math.min(H-h-30,o.y+26):yMin;
  /* que el bocadillo no tape al bruto del que avisa */
  const b=pj.bruto;if(b&&b.hp>0&&y<o.y&&b.x>x-12&&b.x<x+w+12&&b.y>y-14&&b.y<y+h+30)y=Math.min(H-h-30,o.y+26);
  const ab=y>o.y,cx=Math.max(x+7,Math.min(x+w-7,o.x));
  g.fillStyle=OUT;g.fillRect(x-1,y-1,w+2,h+2);g.beginPath();if(ab){g.moveTo(cx-5,y);g.lineTo(cx+5,y);g.lineTo(o.x,y-8)}else{g.moveTo(cx-5,y+h);g.lineTo(cx+5,y+h);g.lineTo(o.x,Math.min(o.y-19,y+h+9))}g.fill();
  g.fillStyle='#f0ead8';g.fillRect(x,y,w,h);g.beginPath();if(ab){g.moveTo(cx-3.6,y+.5);g.lineTo(cx+3.6,y+.5);g.lineTo(o.x,y-6)}else{g.moveTo(cx-3.6,y+h-.5);g.lineTo(cx+3.6,y+h-.5);g.lineTo(o.x,Math.min(o.y-21,y+h+7))}g.fill()}
 g.save();g.translate(x,y);g.scale(S,S);g.fillStyle='#a83a2a';g.font='6px Silkscreen';g.textAlign='left';g.fillText(B.quien.toUpperCase(),6,8.4);g.fillStyle='#1a1020';g.font='8px "Jersey 10"';B.lin.forEach((l,i)=>g.fillText(l,6,18+i*9));
 if(B.ctrl){const cy=h1-13;g.fillStyle='#c8bea4';g.fillRect(5,cy-1.6,w1-10,.6);control(g,6,cy+.6,B.ctrl,true)}g.restore();g.globalAlpha=1}
/* la megafonía del puerto: Ojo Rojo retumba por los altavoces */
function megafonia(g){const M=C.pj.meg;if(!M)return;const S=TACTIL?1.3:1;g.font='8px "Jersey 10"';if(!M.lin)M.lin=partir(g,M.txt,250);let w=0;for(const l of M.lin)w=Math.max(w,g.measureText(l).width);w=Math.ceil(Math.max(w,120))+30;
 const h=13+M.lin.length*9,x=0,y=0,k=Math.min(1,M.t/.12,(M.dur-M.t)/.2);if(k<=0)return;g.save();g.translate(((W-w*S)/2|0),40);g.scale(S,S);g.globalAlpha=k;
 g.fillStyle=OUT;g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle='#1a0c10';g.fillRect(x,y,w,h);g.fillStyle='#c8324e';g.fillRect(x,y,w,1);g.fillRect(x,y+h-1,w,1);g.fillRect(x,y,1,h);g.fillRect(x+w-1,y,1,h);
 /* la bocina, con ondas que salen */
 const bx=x+7,by=y+h/2;g.fillStyle='#ff5a6a';g.fillRect(bx,by-2,3,4);g.beginPath();g.moveTo(bx+3,by-2);g.lineTo(bx+8,by-6);g.lineTo(bx+8,by+6);g.lineTo(bx+3,by+2);g.fill();const f=(C.t*7|0)%3;g.fillStyle='#ff5a6a';for(let i=0;i<=f;i++){g.fillRect(bx+11+i*3,by-2-i,1,4+i*2)}
 g.fillStyle='#ff8a96';g.font='6px Silkscreen';g.textAlign='left';g.fillText('MEGAFONÍA · OJO ROJO',x+24,y+8.4);g.fillStyle='#ffd8d0';g.font='8px "Jersey 10"';M.lin.forEach((l,i)=>g.fillText(l,x+24,y+18+i*9));g.restore();g.globalAlpha=1}
/* rótulo del lugar, abajo a la izquierda, como en las películas */
function rotuloLugar(g){const r=C.pj.rot;if(!r||r.t>4.2)return;const k=facil(Math.min(r.t/.5,(4.2-r.t)/.5)),x=C.ship?16:30,y=C.ship?66:H-70;g.save();g.beginPath();g.rect(x-4,y-14,220*k,40);g.clip();
 g.font='6px Silkscreen';g.textAlign='left';g.fillStyle=OUT;g.fillText(r.a,x+.7,y+.7);g.fillStyle='#d8b84a';g.fillText(r.a,x,y);g.fillStyle='#d8b84a';g.fillRect(x,y+3,150,1);g.fillStyle=OUT;g.fillRect(x,y+4,150,.6);
 g.font='16px "Jersey 10"';g.fillStyle=OUT;g.fillText(r.b,x+1,y+19);g.fillStyle='#f0ead8';g.fillText(r.b,x,y+18);g.restore()}
/* luces de alarma que giran */
function alarmas(g,pts,L=190){g.save();g.globalCompositeOperation='lighter';pts.forEach(([X,Y],i)=>{const a=C.t*2.6+i*1.7;for(const[an,al]of[[.34,.07],[.17,.08]]){g.globalAlpha=al;g.fillStyle='#ff2a2a';g.beginPath();g.moveTo(X,Y);g.lineTo(X+Math.cos(a-an)*L,Y+Math.sin(a-an)*L);g.lineTo(X+Math.cos(a+an)*L,Y+Math.sin(a+an)*L);g.fill()}
  g.globalAlpha=1;g.fillStyle=(C.t*5.2+i|0)%2?'#ff4d4d':'#ffb0a0';g.fillRect(X-1.5,Y-1.5,3,3)});g.restore()}
function flecha(g,X,Y,dir){/* dir 0: hacia arriba · 1: hacia la derecha */g.save();g.translate(X|0,Y|0);if(dir)g.rotate(Math.PI/2);for(let i=0;i<9;i++){g.fillStyle=OUT;g.fillRect(-i-1,i-1,2*i+3,3)}for(let i=0;i<9;i++){g.fillStyle=i<2?'#ffffff':'#5cff9a';g.fillRect(-i,i,2*i+1,1)}
 g.fillStyle=OUT;g.fillRect(-4,8,9,11);g.fillStyle='#5cff9a';g.fillRect(-3,9,7,9);g.restore()}

function sueloJ1(g){const pj=C.pj;
 if(C.fondoK.includes('bodegaG')){alarmas(g,PJG.bal);
  /* la compuerta, abriéndose: las dos hojas se apartan y detrás se ve la luz del hangar */
  if(pj.ab>0){const a=facil(pj.ab)*40,X=W/2;g.fillStyle='#05060c';g.fillRect(X-a,3,a*2,WTE-6);g.fillStyle='#1c2436';g.fillRect(X-a,3,a*2,2);trama(g,.5*pj.ab,'#2a3852',X-a,5,a*2,WTE-8);
   const b=(C.t*4|0)%2;g.fillStyle=b?'#5cff9a':'#2a8a5a';g.fillRect(X-50,8,3,3);g.fillRect(X+47,8,3,3)}
  if(C.puerta)flecha(g,W/2,30+Math.sin(C.t*6)*3,0)}
 else{alarmas(g,PJG.balM,150);
  /* los motores del carguero, ya encendidos */
  const k=PJG.k,fl=(3+((C.t*30|0)%3)*1.2)*k,LL=P.nave.up.motor>=3?['#2a6ad8','#7fd8ff','#e8fbff']:['#d8641e','#ffb35a','#ffe6b8'];
  for(const[ex,ey]of PJG.eng){g.fillStyle=LL[0];g.fillRect(ex-2*k,ey,4*k,fl);g.fillStyle=LL[1];g.fillRect(ex-2*k,ey,4*k,fl*.6);g.fillStyle=LL[2];g.fillRect(ex-k,ey,2*k,fl*.3)}
  /* la escotilla, al abrirse: luz cálida desde dentro */
  if(pj.esc>0){const[ex,ey]=PJG.esc,a=facil(pj.esc);g.fillStyle='#ffe2a8';g.fillRect(ex-4,ey-13*a,8,26*a);g.fillStyle='#fff6dc';g.fillRect(ex-2,ey-9*a,5,18*a);
   g.save();g.globalCompositeOperation='lighter';g.fillStyle='#ffb860';for(const[an,al]of[[26,.1],[16,.12]]){g.globalAlpha=al*a;g.beginPath();g.moveTo(ex-4,ey-11);g.lineTo(ex-96,ey-11-an);g.lineTo(ex-96,ey+11+an);g.lineTo(ex-4,ey+11);g.fill()}g.restore()}}}
function aireJ1(g){const pj=C.pj;
 if(C.fondoK.includes('bodegaG')){if(PJG.grua)g.drawImage(PJG.grua,WTE,62)}
 else{const[ex,ey]=PJG.esc;
  /* el contador, sobre la escotilla */
  if(pj.cont&&pj.paso<9){const x=ex-34,y=ey-50,w=52,k=1-pj.cuenta/25,par=pj.parada;g.fillStyle=OUT;g.fillRect(x-1,y-1,w+2,19);g.fillStyle='#12141c';g.fillRect(x,y,w,17);g.fillStyle=par?'#c8324e':'#d8b84a';g.fillRect(x,y,w,.8);
   g.fillStyle='#262a36';g.fillRect(x+3,y+12,w-6,3);g.fillStyle=par?((C.t*6|0)%2?'#ff4d6d':'#7a1a2a'):'#ffd34d';g.fillRect(x+3,y+12,(w-6)*k,3);
   const n=Math.ceil(pj.cuenta);num(g,n,x+w/2-(n>9?8:4),y+1.6,par&&(C.t*6|0)%2?'#ff4d6d':'#f0ead8');
   g.fillStyle=OUT;g.beginPath();g.moveTo(x+w/2-4,y+18);g.lineTo(x+w/2+4,y+18);g.lineTo(x+w/2,y+23);g.fill()}
  if(pj.paso===9&&pj.esc>=1&&!pj.fin)flecha(g,ex-26+Math.sin(C.t*6)*3,ey,1)}
 rotuloLugar(g);megafonia(g);bocadillo(g);
 /* entrada: la puerta de la bodega se abre y la imagen es ya el juego */
 if(pj.intro>0){const a=facil(pj.intro)*(W/2+2);for(const s of[-1,1]){const x0=s<0?0:W-a;g.fillStyle='#0b0c12';g.fillRect(x0,0,a,H);g.fillStyle='#1b1e2a';for(let j=10;j<H;j+=44)g.fillRect(x0,j,a,1);
   const xb=s<0?a-7:W-a;for(let j=0;j<H;j+=8){g.fillStyle=((j/8)|0)%2?'#c9a227':'#121212';g.fillRect(xb,j,7,8)}g.fillStyle='#05060a';g.fillRect(s<0?a-1:W-a,0,1,H)}}
 /* salida: la luz de dentro lo llena todo y la escotilla se cierra detrás */
 if(pj.fin){trama(g,Math.min(1,pj.fin/.26),'#ffe8b8');const c=facil((pj.fin-.3)/.3)*(H/2+1);if(c>0){g.fillStyle='#05060a';g.fillRect(0,0,W,c);g.fillRect(0,H-c,W,c)}}}

function sueloJ2(g){const pj=C.pj,p=C.pl;pant(g,()=>{
  if(pj.garfio)g.drawImage(pj.garfio,Math.round(-46-pj.gy*.12),Math.round(pj.gy));
  for(const q of pj.deb){g.fillStyle=q.c;g.fillRect(q.x|0,q.y|0,q.w,pj.fin?q.h+pj.fin*pj.fin*40*q.z:q.h)}
  /* el salto: las estrellas se estiran */
  if(pj.fin){const L=pj.fin*pj.fin*210;for(const s of STARS){const x=((s.x-C.t*3*s.z)%W+W)%W,y=(s.y+C.t*1.5*s.z)%H;g.fillStyle=s.z===3?'#ffffff':s.z===2?'#bcd4ff':'#6a82c0';g.fillRect(x,y,s.z===3?1:.67,L*(.4+s.z*.3))}}});
 /* el alcance de tus cañones, mientras se enseña */
 if(pj.paso===2){g.fillStyle='#ffd34d';g.globalAlpha=.6;const n=150,o=C.t*.2;for(let a=0;a<n;a++){if(a%3===2)continue;const an=a/n*6.283+o;g.fillRect(p.x+Math.cos(an)*260-1,p.y+Math.sin(an)*260-1,2,2)}g.globalAlpha=1}
 /* chatarra que espera a que te lo digan: brilla */
 if(pj.paso===4)for(const d of C.dr)if(d.tipo==='chatarra'&&(C.t*5|0)%2){g.fillStyle='#fff';g.fillRect(d.x-7,d.y-.5,14,1);g.fillRect(d.x-.5,d.y-7,1,14)}}
function aireJ2(g){const pj=C.pj,p=C.pl,e=pj.S;g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1;
 /* la línea de mira del que te persigue */
 if(e&&e.hp>0&&e.fase===1&&(C.t*14|0)%2){g.fillStyle='#ff4d6d';const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1;for(let r=22;r<d-10;r+=5)g.fillRect(e.x+dx/d*r-.75,e.y+dy/d*r-.75,1.5,1.5)}
 g.restore();
 pant(g,()=>{rotuloLugar(g);bocadillo(g);
  if(pj.intro>0)trama(g,pj.intro,'#fff0d8');
  if(pj.fin>.86)trama(g,(pj.fin-.86)/.3,'#f4fbff')})}

/* =====================================================================================
   Enganches con el combate
   ===================================================================================== */
const tramo=()=>C&&C.cfg&&C.cfg.guion;
GANCHOS.push({
 sala(k){if(tramo()!=='j1')return;if(k==='muelle')entraMuelle();else iniJ1()},
 inicio(){const t=tramo();if(t==='j2')iniJ2();if(t)C.combos=[]},
 actualiza(dt){const t=tramo();if(!t||!C.pj)return;t==='j1'?actJ1(dt):actJ2(dt)},
 baja(e){if(tramo()&&C.pj)C.pj.bajas++},
 dibujaSuelo(g){const t=tramo();if(!t||!C.pj)return;t==='j1'?sueloJ1(g):sueloJ2(g)},
 dibujaAire(g){const t=tramo();if(!t||!C.pj)return;if(t==='j1'){g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1;aireJ1(g);g.restore()}else aireJ2(g)}});

/* al subir de nivel en J1, el tripulante 2 lo celebra dentro del propio panel de mejoras */
{const _ms=mostrarSubida;mostrarSubida=function(op,cb,o){_ms(op,cb,o);if(tramo()!=='j1'||!C.pj||C.pj.nivelHecho)return;const pj=C.pj;pj.nivelHecho=1;pj.subio=1;/* en el prólogo se sube un nivel, este: lo que se recoja después llena la barra, pero no abre otro panel en mitad de la defensa */C.topeXp=1;
  const q=pj.T2,L=LIN.nivel,[d,para]=tocaVoz(archVoz('nivel',q.c,pj.fem));if(pj.vozPara){try{pj.vozPara()}catch(e){}}pj.vozPara=para;pj.colaV.length=0;pj.boc=null;pj.vozFin=pj.T+.4;
  const m=UI.querySelector('.capa:last-child .modal');if(m){const e=document.createElement('p');e.className='grito-pj';e.innerHTML=`<b>${q.c.n.split(' ')[0].toUpperCase()}</b> ${L.t}`;m.insertBefore(e,m.querySelector('.grid'))}}}

/* =====================================================================================
   La huida entera
   ===================================================================================== */
function jugar(cfg,cb){cerrarModales();escena='combate';iniciarCombate({...cfg},cb)}
/* prologoJugable(fin): J1 → A2 (primera parte) → J2 → A2 (segunda parte) → fin(). «Saltar el prólogo» (en la pausa) lleva a lo que quede de A2 */
window.prologoJugable=function(fin){cargaVocesJ();let entero=1;
 const cierra=()=>{MUS.forzado=null;if(P){P.cap.vida=statsCap(P).vidaMax;P.nave.casco=cascoMax(P);P.trip.forEach(c=>c.ko=0)}
  /* quien ha jugado la huida entera ya sabe lo que cuentan los consejos de combate: no se le repiten */
  if(entero){LEG.consejos=[...new Set([...(LEG.consejos||[]),'combate','duelo'])];guardarLegado()}fin()};
 const j2=()=>jugar(J2,r=>{if(r.cfg.saltado)entero=0;cinematica('a2b',cierra,cierra)});
 MUS.forzado='prologo';MUS.intForzado=3;
 jugar(J1,r=>{MUS.forzado=null;if(r.cfg.saltado){entero=0;cinematica('a2',cierra,cierra);return}cinematica('a2a',j2,j2)})};
/* para la página de pruebas y las pruebas automáticas */
window.PROLOGO_J={J1,J2,jugar,LIN,MEG,PJG,archVoz,dosTripulantes,cargaVocesJ};
})();
