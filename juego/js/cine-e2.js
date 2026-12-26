/* La Sombra del Leviatán: cinemáticas de «El Arca» · E3 «Cruzar», E4 «Sellar» y E5 «Epílogo y el Comprador».
   Usan las piezas de cine-e.js (CINE.E). Guion: docs/guion/05-arca.md.
   Los dos finales se reproducen de un tirón con su epílogo: cinematicaPeli('e3', cb) es E3 + E5 y cinematicaPeli('e4', cb)
   es E4 + E5, para que entre el blanco (o el negro) y el diario no haya corte. cinematicaPeli('e5', cb) es el epílogo solo.
   E5 cambia con la partida: el final elegido, el capitán y lo que decidió en su historia personal (dos entradas de diario
   por capitán y una común para quien no la terminó). Zhe, si no recuperó la voz, la escribe con tiza en su pizarra.
   En la página de pruebas se fuerzan con ?final=cruzar|sellar&fin=0|1|2&voz=1. */
(()=>{
const{FW,FH,cl,lerp,ease,h2,ruido,fbm,figura,tinte,figTinte,sn,pisa}=CINE,{puente,comunes}=CINE.X,{comunesE,arcaDec,salaDec,hojaDec,camarote,CAR3,CARO,CARG,PU,ORO,VER,AZU,CIA,TRES,GUARD_GX:GX,GUARD_MANO}=CINE.E;
const BLA='255,255,255';

/* lo común a los finales: la sala, el capitán pequeño ante la puerta y la baliza */
function piezasFin(K){const{f,A,nec,fg,suma,halo}=K;
 const sala=()=>{nec('hoja',hojaDec);return nec('sala',salaDec)};
 /* la baliza de emergencia: un cilindro de acero con una ventanilla (dentro va el diario), antena y una luz que parpadea */
 const baliza=(x,y,s,t,o={})=>{const R=(dx,dy,w,h,c)=>{f.fillStyle=c;f.fillRect(sn(x+dx*s),sn(y+dy*s),w*s,h*s)},on=o.luz??(((t*1.1)%1)<.22?1:0);
  R(-9,-14,18,29,'#0b0a10');R(-8,-13,16,27,'#5a6470');R(-8,-13,4,27,'#7c8794');R(4,-13,4,27,'#3e4650');R(-8,-13,16,2,'#8a96a6');R(-8,-3,16,1.4,'#2a3038');R(-8,8,16,1.4,'#2a3038');
  R(-5,-1,10,7,'#0b0a10');R(-4,0,8,5,'#3a2c18');R(-3,1,2.6,3,'#d8ccb0');R(.4,1,2.6,3,'#d8ccb0');R(-.2,1,.5,3,'#6b4a30');
  R(-10,14,5,4,'#2a3038');R(5,14,5,4,'#2a3038');R(-.7,-22,1.4,8,'#0b0a10');R(-2,-25,4,4,'#0b0a10');R(-1.2,-24.2,2.4,2.4,on?'#ffd86a':'#6a4a14');
  if(on)suma(()=>halo(x,y-23*s,16*s,`rgba(255,200,90,.8)`))};
 return{sala,baliza}}

/* ================= E3 · Cruzar ================= */
function planosE3(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir}=K,{nave,tobArr,ventanal,dotacion,tinta}=comunes(K),{blanco,puertaD,enciende,guardian,guard,llave}=comunesE(K),{sala,baliza}=piezasFin(K),PL=[];
 const luzV=(x,y,w,h,t)=>{f.fillStyle='#e8e6f0';f.fillRect(x,y,w,h);suma(()=>halo(x+w/2,y+h/2,230+Math.sin(t)*8,'rgba(255,255,255,.8)'))};

 /* P01 · la baliza: el capitán cierra el diario de a bordo y lo mete en una baliza, que queda flotando ante la puerta */
 PL.push({n:'E3 P01 · La baliza',dur:8.4,amb:'amb_puente',musica:0,mudo:[0,9],son:[[2.7,'click'],[4.1,'puertaLejos']],ton:[[0,()=>blanco(0,8.6)],[4.6,()=>{for(let i=0;i<5;i++)nota(1320,i*.9,.12,.03,'sine')}]],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);sala();guard(2)},
  dib(t){if(t<4.3){const d=A.puente,cx=d.carta[0],by=d.carta[1]-8,me=ease((t-1)/1.2),ci=t>2.7;
    ventanal(d,(x,y,w,h)=>luzV(x,y,w,h,t));f.drawImage(d.im,0,0);dotacion(d,{sentado:0,cx:44});
    baliza(cx,by-10,1,t,{luz:ci?undefined:0});
    /* el diario: de la mano a la baliza */
    if(!ci){const x=lerp(cx-34,cx-4,me),y=lerp(by-24,by-12,me);f.fillStyle='#0b0a10';f.fillRect(sn(x-.67),sn(y-.67),9.34,7.34);f.fillStyle='#6b4a30';f.fillRect(sn(x),sn(y),8,6);f.fillStyle='#b8923a';f.fillRect(sn(x+3.34),sn(y),1.34,6)}
    tinta('rgb(240,240,255)',.3);luz(.3,[{x:320,y:110,r:360,f:.95,col:'rgba(255,255,255,.4)',a:.3}])}
   else{const d=sala(),u=t-4.3,y=lerp(-30,150,ease(u/3.4))+Math.sin(u*1.2)*2;f.drawImage(d.im,0,0);puertaD(d,1);enciende(d.glifos,i=>.3);guardian(GX,d.suelo-4,2,[0,0,0]);
    baliza(300+Math.sin(u*.5)*3,y,1.34,t);f.fillStyle='rgba(255,255,255,.2)';f.fillRect(0,0,FW,FH);luz(.2,[{x:320,y:128,r:460,f:.95}])}}});

 /* P02 · la tripulación: uno por uno, en sus puestos, mirando al capitán. Uno asiente. Otro se encoge de hombros y sonríe */
 PL.push({n:'E3 P02 · La tripulación',dur:8.4,amb:'amb_puente',musica:1,
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('triAP',()=>fg('triA',8));nec('triBP',()=>fg('triB',8))},
  dib(t){const d=A.puente,fondo=()=>{f.fillStyle='#0a0a12';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.4;f.drawImage(d.im,-30,-30);f.restore();suma(()=>halo(320,60,330,'rgba(255,255,255,.3)'))};
   if(t<2.7){/* asiente */fondo();pisa(f,A.triAP[0],300,338+Math.max(0,Math.sin((t-1)*4.2))*(t>1&&t<2.5?5:0),{so:0});luz(.34,[{x:320,y:110,r:300,f:.9,col:'rgba(255,255,255,.4)',a:.24}])}
   else if(t<5.4){/* se encoge de hombros */const u=t-2.7,h=u>1&&u<1.8?Math.sin((u-1)/.8*3.1416)*5:0;fondo();pisa(f,A.triBP[0],330,338-h,{so:0,fl:1});luz(.34,[{x:320,y:110,r:300,f:.9,col:'rgba(255,255,255,.4)',a:.24}])}
   else{/* el capitán se sienta en su sillón */const u=t-5.4;ventanal(d,(x,y,w,h)=>luzV(x,y,w,h,t));f.drawImage(d.im,0,0);dotacion(d,{sentado:ease((u-.4)/1)});tinta('rgb(240,240,255)',.3);luz(.3,[{x:320,y:110,r:360,f:.95,col:'rgba(255,255,255,.4)',a:.3}])}}});

 /* P03 · hacia la luz: la puerta, abierta del todo. Tu nave avanza hacia ella, cada vez más pequeña contra el blanco */
 PL.push({n:'E3 P03 · Hacia la luz',dur:14,musica:1,son:[[.2,'nave'],[9.5,'fx_luz_blanca',.7]],ton:[[.3,()=>{nota(98,0,13,.06,'sawtooth');nota(147,0,11,.03,'sine')}]],
  pre(){sala();guard(2);nave(74,'arr')},
  dib(t){const d=sala(),nv=nave(74,'arr'),k=ease(t/12.6),s=lerp(1.1,.26,k),X=320,Y=lerp(300,138,k),w=nv.width*s,h=nv.height*s,cr=k*k;
   f.drawImage(d.im,0,0);puertaD(d,1,1+cr*.8);enciende(d.glifos,i=>.3+.2*Math.sin(t*1.4+i));guardian(GX,d.suelo-4,2,[0,0,0]);
   tobArr(X,Y+h-2*s,w*.5,t,.9*s);f.drawImage(nv,sn(X-w/2),sn(Y),w,h);
   /* el halo de la puerta crece y se come la sala */
   suma(()=>halo(320,128,120+cr*460,`rgba(255,255,255,${.3+.5*cr})`));f.fillStyle=`rgba(255,255,255,${.16+.4*cr})`;f.fillRect(0,0,FW,FH);luz(.2*(1-cr),[{x:320,y:128,r:460,f:.95}])}});

 /* P04 · el umbral: la luz blanca le sube por la cara. En su mano, el oro de la carta se deshace en el blanco, como sal en agua */
 PL.push({n:'E3 P04 · El umbral',dur:8.4,amb:'amb_blanco',musica:1,mudo:[5.5,9],son:[[1.6,'fx_gema_apaga',.6]],ton:[[0,()=>{blanco(0,8.6,.014);nota(1568,2,6.6,.012,'sine');nota(2093,4,4.6,.014,'sine')}]],
  pre(){nec('puente',puente);nec('capP',()=>fg('cap',8))},
  dib(t){const C=A.capP[0],su=ease(t/7.4),gx=430,gy=176,de=ease((t-1.6)/4.6);f.fillStyle='#16161e';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.3;f.drawImage(A.puente.im,-30,-30);f.restore();
   pisa(f,C,300,338,{so:0});
   if(de<1){f.save();f.globalAlpha=1-de;llave(gx,gy,10,t*.4,1-de);f.restore()}
   /* los granos de oro que se van */
   suma(()=>{for(let i=0;i<70;i++){const u=(t*.22+h2(i,1))%1,a=de*(1-u)*(t<7.4?1:0),x=gx+(h2(i,2)-.5)*30+Math.sin(u*6+i)*10*u,y=gy+(h2(i,3)-.5)*30-u*120;if(a<=0)continue;f.fillStyle=`rgba(${ORO},${a})`;f.fillRect(sn(x),sn(y),h2(i,4)>.7?1.34:.67,h2(i,4)>.7?1.34:.67)}});
   /* la luz sube: desde abajo, blanca */
   const yl=lerp(FH+40,-120,su),g=f.createLinearGradient(0,yl,0,yl+160);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.92)');f.fillStyle=g;f.fillRect(0,yl,FW,160);f.fillStyle='rgba(255,255,255,.92)';f.fillRect(0,yl+160,FW,FH);
   f.fillStyle=`rgba(255,255,255,${su*.3})`;f.fillRect(0,0,FW,FH);luz(.3*(1-su),[{x:300,y:140,r:260,f:.9}])}});

 /* P05 · blanco: la silueta de la nave se afina y desaparece. Cinco segundos de silencio. Muy lejos, una nota */
 PL.push({n:'E3 P05 · Blanco',dur:10.4,amb:'amb_blanco',musica:0,mudo:[0,20],sinFundido:1,sinSalida:1,ton:[[8.2,()=>motivo(.03)]],
  pre(){nec('naveSil',()=>tinte(nave(74,'arr'),'#16141c',.9))},
  dib(t){const nv=A.naveSil,k=ease(t/3.2),s=lerp(.26,.05,k),w=nv.width*s*(1-k*.7),h=nv.height*s,a=1-ease((t-1.4)/1.8);f.fillStyle='#ffffff';f.fillRect(0,0,FW,FH);
   if(a>0){f.save();f.globalAlpha=a*.8;f.drawImage(nv,sn(320-w/2),sn(lerp(138,126,k)),Math.max(.67,w),h);f.restore()}}});
 return PL}

/* ================= E4 · Sellar ================= */
function planosE4(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,pasos,gema,motivo,golpe,nota,sacudir}=K,{nave,tobera,cielo}=comunes(K),{tim,campana,blanco,arca,flota,puertaD,enciende,guardian,guard,capMano,capPuerta,llave}=comunesE(K),{sala}=piezasFin(K),PL=[];
 const HU=[404,226];/* el hueco del marco, con la forma exacta de la carta */
 const hueco=(a=0)=>{f.fillStyle='#050408';f.beginPath();f.moveTo(HU[0],HU[1]-7);f.lineTo(HU[0]+4,HU[1]);f.lineTo(HU[0],HU[1]+8);f.lineTo(HU[0]-4,HU[1]);f.fill();f.strokeStyle=`rgba(${ORO},${.5+.5*a})`;f.lineWidth=.67;f.stroke()};

 /* P01 · la llave: el capitán camina hasta el marco, contra la luz. Levanta la carta. Duda un segundo. La encaja */
 PL.push({n:'E4 P01 · La llave',dur:8.4,musica:0,mudo:[0,9],son:[[6.3,'fx_llave',.9],[6.5,'golpeMetal']],ton:[[0,()=>blanco(0,6.6)],[6.5,()=>{nota(62,0,2,.2,'sine');nota(1760,0,.5,.04,'sine')}]],
  pre(){sala();guard(2);capPuerta(0);capPuerta(1)},
  dib(t){const d=sala(),anda=t<3.2,X=lerp(470,428,ease(t/3.2)),su=ease((t-3.4)/1.1),C=capPuerta(su>.3?1:0),en=ease((t-6.3)/.25),gx=lerp(X-16,lerp(HU[0]+4,HU[0],en),su),gy=lerp(245,HU[1],su),la=.5+.5*Math.sin(t*3);
   f.drawImage(d.im,0,0);puertaD(d,1);enciende(d.glifos,i=>.3+.2*Math.sin(t*1.4+i));guardian(GX,d.suelo-4,2,[0,0,0]);hueco(su);
   pisa(f,C,X,266,{so:.4,fl:1});if(anda)pasos(t,.5,.3);
   llave(gx,gy,3.4,en>=1?3.84:t*.5,.5+.3*la);if(en>0&&en<1)suma(()=>halo(HU[0],HU[1],60*en,'rgba(255,246,208,.9)'));
   f.fillStyle='rgba(255,255,255,.18)';f.fillRect(0,0,FW,FH);luz(.24,[{x:320,y:128,r:460,f:.95}])}});

 /* P02 · las hojas se cierran: los glifos laten más deprisa, como si protestaran. El Guardián empuja una hoja con las dos manos */
 PL.push({n:'E4 P02 · Las hojas se cierran',dur:12.4,musica:0,mudo:[0,13],son:[[1,'puertaLejos'],[6.1,'fx_puerta'],[9.6,'golpeMetal']],ton:[[1,()=>{nota(41,0,8.6,.12,'sawtooth');nota(55,0,8.6,.07,'triangle')}],[9.6,()=>{campana(0,.16);golpe(.4)}]],
  pre(){sala();guard(0);guard(4);capPuerta(1)},
  dib(t){const d=sala(),ab=1-ease((t-1)/8.6),ce=t>9.6,emp=t>1.2&&t<11,/* se levanta, empuja (las manos van con el canto de la hoja, que se cierra hacia la derecha) y se yergue */xE=320-PU[2]/2*ab-5-GUARD_MANO,gxG=t<1.2?lerp(GX,xE,ease((t-.6)/.6)):lerp(xE,214,ease((t-11)/1.2)),os=ease((t-9.6)/2.2);if(t>9.6&&t<10.2)sacudir(.16);
   f.drawImage(d.im,0,0);puertaD(d,ab);enciende(d.glifos,i=>ce?.4*(1-os):.3+.5*Math.max(0,Math.sin(t*(2+t*.9)+i)));enciende(d.marco,i=>ce?0:.4*Math.max(0,Math.sin(t*(2+t*.9)+i*.5)));
   guardian(gxG,d.suelo-4,t<.6?2:emp?4:0,[0,0,0]);
   f.fillStyle='#050408';f.fillRect(400,219,8,16);llave(404,226,3.4,3.84,.6);
   /* la última raya de luz cruza las losas hasta sus pies: con la sala a oscuras, a quien se ve es a quien cierra */
   if(!ce)suma(()=>{f.fillStyle=`rgba(255,246,220,${.16+.12*(1-ab)})`;f.beginPath();f.moveTo(316,d.yS);f.lineTo(324,d.yS);f.lineTo(470,272);f.lineTo(392,272);f.fill()});
   pisa(f,capPuerta(1),428,266,{so:.4,fl:1});
   f.fillStyle=`rgba(255,255,255,${.18*ab})`;f.fillRect(0,0,FW,FH);luz(.24+.2*(1-ab)+.26*os,[{x:320,y:128,r:460-(1-ab)*160,f:.95},{x:424,y:238,r:92,f:.96*(1-os*.5),col:'rgba(255,240,200,.5)',a:.2}])}});

 /* P03 · las tres gemas: la luz dorada se separa otra vez en tres y se apagan una a una. El cristal queda gris */
 PL.push({n:'E4 P03 · Las tres gemas',dur:10.6,musica:0,mudo:[0,11],son:[[3.4,'click'],[3.4,'fx_gema_apaga',.8],[5,'click'],[5,'fx_gema_apaga',.8],[6.6,'click'],[6.6,'fx_gema_apaga',.9]],ton:[[1.5,()=>motivo(.05)],[3.4,()=>tim[0](293.66,0,.07,1.6)],[5,()=>tim[1](369.99,0,.07,1.6)],[6.6,()=>tim[2](440,0,.07,2)]],
  pre(){sala()},
  dib(t){const d=sala(),cx=320,cy=134,T=[3.4,5,6.6],on=T.map(a=>1-ease((t-a)/.4)),tres=t>1.5,sa=ease((t-8.4)/1.6),X=cx+sa*120,Y=cy+sa*90,rad=lerp(50,34,sa);
   const car=!tres?CARO:{0:'a',1:'n',3:'a',6:'n',2:on[0]>.5?'v':'a',4:on[1]>.5?'b':'a',5:on[2]>.5?'f':'a'};
   f.fillStyle='#07060b';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.34;f.drawImage(d.im,-130,-20);f.restore();
   /* el hueco del marco, vacío cuando el capitán saca el cristal */
   if(sa>0){f.fillStyle='#030305';f.beginPath();f.moveTo(cx,cy-68);f.lineTo(cx+38,cy+4);f.lineTo(cx,cy+88);f.lineTo(cx-38,cy+4);f.fill();f.strokeStyle='#4a3810';f.lineWidth=1.34;f.stroke()}
   suma(()=>{if(!tres)halo(cx,cy,150,`rgba(${ORO},.4)`);else TRES.forEach((c,i)=>{if(on[i]>0)halo(cx+(i-1)*26,cy,90,`rgba(${c},${.3*on[i]})`)});const fl=1-cl(Math.abs(t-1.5)/.3);if(fl>0)halo(cx,cy,220,`rgba(255,246,208,${.6*fl})`)});
   gema(f,X,Y,rad,lerp(-.72,-2.02,ease((t-3.6)/3)),{grietas:tres?.6:.22,rojaOn:0,caras:car});
   const br=tres?Math.max(...on):1;luz(.5+.24*(1-br),[{x:cx,y:cy,r:230,col:`rgba(${ORO},.4)`,a:.3*(tres?0:1),f:.5+.5*br}])}});

 /* P04 · el Guardián: inclina la máscara de oro, despacio. Se sienta ante la puerta cerrada y las vetas de la sala se apagan */
 PL.push({n:'E4 P04 · El Guardián',dur:8.6,musica:0,mudo:[0,9],son:[[5.9,'fx_guardian',.9],[6,'golpeMetal']],ton:[[0,()=>campana(0,.03)],[6,()=>golpe(.3)]],
  pre(){sala();guard(0);guard(3);guard(2);capMano()},
  dib(t){const d=sala(),rev=t>1.6&&t<4,sen=t>6,X=lerp(214,320,ease((t-4.2)/1.7)),ap=ease((t-5)/3.2);if(t>6&&t<6.4)sacudir(.08);
   f.drawImage(d.im,0,0);puertaD(d,0);enciende(d.glifos,i=>.4*cl(1-ap*1.6+(i%7)/7*.6));
   guardian(X,d.suelo-4,sen?2:rev?3:0,[0,0,0]);pisa(f,capMano(),430,266,{so:.4,fl:1});gema(f,414,244,3.4,3.84,{grietas:.6,rojaOn:0,caras:CARG});
   luz(.46+.34*ap,[{x:320,y:120,r:300,f:.8*(1-ap*.6)},{x:430,y:244,r:60,f:.4}])}});

 /* P05 · negro: fuera. Los anillos se detienen, las vetas se apagan y el Arca vuelve a ser una zona sin estrellas */
 PL.push({n:'E4 P05 · Negro',dur:12.4,amb:'amb_espacio',musica:0,mudo:[0,13],son:[[.3,'fx_anillos_paran']],ton:[[.2,()=>campana(0,.07)]],
  pre(){nec('arca',arcaDec);(CINE.cieloLugar('kessa'),nec('bgEsp',()=>fondo('espacio')));nave(22)},
  dib(t){const nv=nave(22),tt=t<7?t-t*t/14:3.5,X=230-t*15,Y=206+Math.sin(t*.6)*1.5,os=ease((t-5)/5.4);f.fillStyle='#020205';f.fillRect(0,0,FW,FH);f.save();f.beginPath();f.rect(0,0,230,FH);f.clip();estrellas(t,.1,0,0,230,FH,80);f.restore();
   arca(t,{tt,oro:1-ease((t-2)/4.4)});
   if(os>0){const g=f.createRadialGradient(412,139,10,412,139,300);g.addColorStop(0,`rgba(2,2,5,${os})`);g.addColorStop(.75,`rgba(2,2,5,${os})`);g.addColorStop(1,'rgba(2,2,5,0)');f.fillStyle=g;f.fillRect(100,0,FW,FH)}
   /* la nave se aleja, de vuelta hacia el cementerio */
   f.save();f.translate(sn(X),sn(Y));f.scale(-1,1);suma(()=>{f.fillStyle='rgba(120,200,255,.6)';f.fillRect(-8,nv.height/2-.67,8,1.34);halo(-4,nv.height/2,10,'rgba(90,170,255,.5)')});f.drawImage(nv,0,0);f.restore();
   luz(.12,[{x:320,y:140,r:500,f:.9}]);const ng=ease((t-10.2)/2);if(ng>0){f.fillStyle=`rgba(0,0,0,${ng})`;f.fillRect(0,0,FW,FH)}}});
 return PL}

/* ================= E5 · Epílogo y el Comprador ================= */
function planosE5(K,final){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,gema,motivo,golpe,nota,cap,fem,MANGA,PIEL}=K,{tinta,letras}=comunes(K),{V,dosNotas,puertaD,comprador}=comunesE(K),{sala,baliza}=piezasFin(K),PL=[],cruza=(final||V.final)==='cruzar';
 const txtD=(typeof EPILOGOS!=='undefined'&&EPILOGOS[cap]||[])[V.arco-1]||'',muda=cap==='zhe'&&!V.zheVoz&&V.arco>0,T1=cruza?6.6:10.6;
 /* la letra del capitán: renglones de trazos que van apareciendo. k: cuánto lleva escrito (0..1). Devuelve dónde está la pluma */
 const letra=([x,y,w,h],k,n=7,col='#2a2018')=>{let pl=[x,y];f.fillStyle=col;for(let r=0;r<n;r++){const yy=y+6+r*(h-8)/n,fin=r===n-1?.55:.86+h2(r,5)*.12,kk=cl(k*n-r);if(kk<=0)break;const lim=x+4+(w-8)*fin*kk;
    for(let X=x+4;X<lim;X+=1.34){const g=h2(X|0,r),pal=ruido(X*.21+r*7,r)>.26;if(!pal)continue;f.fillRect(sn(X),sn(yy+Math.sin(X*.9+r)*1.1+(g>.8?-1.6:0)),1.34,g>.86?2.6:.9)}pl=[lim,yy]}return pl};
 /* la pizarra de Zhe, con el texto en tiza */
 const pizarra=(x,y,w,h,k)=>{f.fillStyle='#0b0a10';f.fillRect(x-3,y-3,w+6,h+6);f.fillStyle='#6b4a30';f.fillRect(x-2,y-2,w+4,h+4);f.fillStyle='#22282c';f.fillRect(x,y,w,h);f.font='11px "Jersey 10"';f.textAlign='left';f.fillStyle='#dfe4e8';
  const pal=txtD.split(' ');let lin='',yy=y+14,n=0;const tot=txtD.length,hasta=Math.floor(tot*k);for(const p of pal){if(f.measureText(lin+' '+p).width>w-12){f.fillText(lin.slice(0,Math.max(0,hasta-n)),x+6,yy);n+=lin.length+1;lin=p;yy+=12}else lin+=(lin?' ':'')+p}f.fillText(lin.slice(0,Math.max(0,hasta-n)),x+6,yy)};
 const pluma=T0=>[[T0,()=>{for(let i=0;i<26;i++)nota(2200+h2(i,1)*2200,i*.31+h2(i,2)*.1,.05,.01,'sawtooth')}]];
 const vozD=muda?[]:V.arco?[['e5_cap'+'AB'[V.arco-1],T1,'cap',{d:8}]]:[['e5_narrG',T1,'voz',{d:7}]];

 /* P01 · el diario */
 PL.push(cruza?{n:'E5 P01 · El diario (ante la puerta)',dur:T1+9,amb:'amb_blanco',musica:0,sinFundido:1,voz:[['e5_narrC',1.4,'voz',{d:5}],...vozD],ton:pluma(T1),
   pre(){sala()},
   dib(t){const d=sala(),k=cl((t-T1)/7.4),PG=[352,44,226,176],en=ease((t-.4)/1.6),bx=196+Math.sin(t*.4)*4,by=132+Math.sin(t*.7)*3;
    f.drawImage(d.im,0,0);puertaD(d,1,1.6);f.fillStyle='rgba(255,255,255,.6)';f.fillRect(0,0,FW,FH);
    baliza(bx,by,3.34,t);
    /* la última página, tal como quedó dentro de la baliza */
    const pa=ease((t-2.6)/1);if(pa>0){f.save();f.globalAlpha=pa;f.fillStyle='rgba(20,18,26,.25)';f.fillRect(PG[0]+4,PG[1]+5,PG[2],PG[3]);f.fillStyle='#0b0a10';f.fillRect(PG[0]-1.34,PG[1]-1.34,PG[2]+2.67,PG[3]+2.67);f.fillStyle='#e4d8bc';f.fillRect(...PG);f.fillStyle='#d2c4a4';f.fillRect(PG[0],PG[1]+PG[3]-8,PG[2],8);f.fillStyle='#c8b890';f.fillRect(PG[0],PG[1],5,PG[3]);
     f.font='8px Silkscreen';f.textAlign='left';f.fillStyle='#8a7858';f.fillText('DIARIO DE A BORDO · ÚLTIMA ENTRADA',PG[0]+12,PG[1]+14);
     if(muda)pizarra(PG[0]+14,PG[1]+26,PG[2]-28,PG[3]-40,k);else letra([PG[0]+8,PG[1]+22,PG[2]-16,PG[3]-30],k);f.restore()}
    luz(.06,[{x:320,y:140,r:500,f:.9}]);const bl=1-en;if(bl>0){f.fillStyle=`rgba(255,255,255,${bl})`;f.fillRect(0,0,FW,FH)}}}
  :{n:'E5 P01 · El diario (días después)',dur:T1+9,amb:'amb_puente',musica:0,voz:[['e5_narrS',1,'voz',{d:9}],...vozD],ton:pluma(T1),
   pre(){nec('camarote',camarote)},
   dib(t){const d=A.camarote,k=cl((t-T1)/7.4),fl=.5+.5*Math.sin(t*9)*.3+Math.sin(t*23)*.1,[ox,oy,or]=d.oj;
    f.save();f.beginPath();f.arc(ox,oy,or,0,6.283);f.clip();f.fillStyle='#04050b';f.fillRect(ox-or,oy-or,or*2,or*2);estrellas(t,.4,ox-or,oy-or,or*2,or*2,60);f.restore();f.drawImage(d.im,0,0);
    /* lo que ya había escrito, a la izquierda; la entrada de hoy, a la derecha */
    letra(d.pag0,1,6,'#3a2e22');const pl=muda?[0,0]:letra(d.pag,k,6);
    if(muda)pizarra(470,196,150,74,k);
    /* la carta, gris, de pisapapeles */
    f.fillStyle='rgba(4,3,9,.5)';f.beginPath();f.ellipse(d.carta[0]+3,d.carta[1]+17,13,4,0,0,6.283);f.fill();gema(f,d.carta[0],d.carta[1],9,.4,{grietas:.6,rojaOn:0,caras:CARG});
    /* la mano y la pluma */
    if(!muda&&t>T1-.6&&k<1){const[hx,hy]=pl;f.strokeStyle='#0b0a10';f.lineWidth=3;f.beginPath();f.moveTo(hx,hy);f.lineTo(hx+16,hy-26);f.stroke();f.strokeStyle='#e8e0d0';f.lineWidth=1.6;f.beginPath();f.moveTo(hx,hy);f.lineTo(hx+16,hy-26);f.stroke();
     const pol=(c,p)=>{f.fillStyle=c;f.beginPath();f.moveTo(hx+p[0],hy+p[1]);for(let i=2;i<p.length;i+=2)f.lineTo(hx+p[i],hy+p[i+1]);f.fill()};
     pol('#0b0a10',[13,-3,34,-9,130,34,130,74,96,74,10,16]);pol(MANGA,[15,-1,33,-7,130,37,130,72,97,72,13,15]);pol('rgba(4,3,9,.3)',[13,15,97,72,130,72,130,60,20,8]);pol('#e0b84a',[15,-1,19,-2.4,17,14.6,13,15]);
     f.fillStyle='#0b0a10';f.fillRect(sn(hx+1.6),sn(hy-5),15,15);f.fillStyle=PIEL;f.fillRect(sn(hx+3),sn(hy-3.67),12.34,12.34);f.fillStyle='rgba(4,3,9,.25)';f.fillRect(sn(hx+3),sn(hy+4.67),12.34,4);f.fillStyle='#0b0a10';f.fillRect(sn(hx+3),sn(hy+.34),8,1)}
    /* el farol */
    suma(()=>{halo(150,150,60+fl*8,'rgba(255,180,90,.5)');halo(150,150,16,'rgba(255,230,170,.9)')});f.fillStyle='#0b0a10';f.fillRect(142,128,16,4);f.fillRect(144,164,12,5);f.fillRect(141,132,2,32);f.fillRect(157,132,2,32);
    luz(.34,[{x:150,y:150,r:330+fl*14,col:'rgba(255,180,90,.5)',a:.3,f:.95},{x:ox,y:oy,r:80,f:.4}])}});

 /* P02 · el Comprador: el comunicador se enciende solo. Una silueta a contraluz y dos puntos de luz dorada. No se mueve */
 PL.push({n:'E5 P02 · El Comprador',dur:22.4,amb:null,musica:0,mudo:[0,23],voz:[['e5_narr3',1.6,'voz',{d:6}],['e5_com_'+(fem?'f':'m'),8.6,'com',{d:8}],['e5_narr4',17.6,'voz',{d:4.4}]],son:[[.9,'click'],[.9,'fx_radio',.4],[17,'click'],[17,'fx_holo_off',.6]],ton:[[1.2,()=>dosNotas()]],
  pre(){if(cruza)sala();else nec('camarote',camarote)},
  dib(t){const en=ease((t-.9)/.6),ap=t>17,fu=1-ease((t-17)/.25),oj=ease((t-1.8)/.8)*(1-ease((t-18)/.9)),z=1+ease(t/20)*.1,PX=[196,40,248,172],cx=FW/2,cy=PX[1]+PX[3]/2;
   if(cruza){const d=sala();f.drawImage(d.im,0,0);puertaD(d,1,1.6);f.fillStyle='rgba(255,255,255,.72)';f.fillRect(0,0,FW,FH)}
   else{f.fillStyle='#07060b';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.3;f.drawImage(A.camarote.im,0,0);f.restore()}
   f.save();f.translate(cx,cy);f.scale(z,z);f.translate(-cx,-cy);
   /* el aparato */
   f.fillStyle='#0b0a10';f.fillRect(PX[0]-14,PX[1]-14,PX[2]+28,PX[3]+44);f.fillStyle='#2a3038';f.fillRect(PX[0]-12,PX[1]-12,PX[2]+24,PX[3]+40);f.fillStyle='#3e4650';f.fillRect(PX[0]-12,PX[1]-12,PX[2]+24,2);f.fillStyle='#0b0a10';f.fillRect(PX[0]-2,PX[1]-2,PX[2]+4,PX[3]+4);
   for(let i=0;i<4;i++){f.fillStyle='#161b24';f.fillRect(PX[0]+8+i*22,PX[1]+PX[3]+10,16,8)}f.fillStyle=en>0&&!ap?'#ffd86a':'#4a3810';f.fillRect(PX[0]+PX[2]-14,PX[1]+PX[3]+11,6,6);if(en>0&&!ap)suma(()=>halo(PX[0]+PX[2]-11,PX[1]+PX[3]+14,16,`rgba(${ORO},.6)`));
   /* la pantalla */
   f.save();f.beginPath();f.rect(...PX);f.clip();f.fillStyle='#020203';f.fillRect(...PX);
   if(en>0&&fu>0){f.save();f.translate(0,cy);f.scale(1,Math.max(.02,fu*en));f.translate(0,-cy);suma(()=>{f.fillStyle='rgba(30,34,52,.5)';f.fillRect(...PX)});comprador(cx,cy-22,.62,0,1);f.fillStyle='#07070b';f.fillRect(PX[0],PX[1]+PX[3]-22,PX[2],22);f.restore()}
   comprador(cx,cy-22,.62,oj,0);
   /* las líneas de la pantalla y el ruido al encenderse */
   for(let y=PX[1];y<PX[1]+PX[3];y+=2.67){f.fillStyle='rgba(0,0,0,.22)';f.fillRect(PX[0],y,PX[2],.67)}if(t>.9&&t<1.3)for(let i=0;i<40;i++){f.fillStyle=`rgba(200,200,220,${h2(i,(t*40)|0)*.5})`;f.fillRect(PX[0]+h2(i,(t*30)|0)*PX[2],PX[1]+h2(i+9,(t*30)|0)*PX[3],6,.67)}
   f.restore();f.restore();
   if(!cruza)luz(.4,[{x:cx,y:cy,r:260,f:.9,col:'rgba(60,66,110,.4)',a:.24*en*fu}])}});

 /* P03 · cartón final */
 PL.push(cruza?{n:'E5 P03 · Cruzas la puerta',dur:10.4,amb:null,musica:1,tema:'titulo',son:[[1,'fx_golpe_titulo']],
   dib(t){f.fillStyle='#ffffff';f.fillRect(0,0,FW,FH);letras('CRUZAS LA PUERTA',FW/2,128,44,t,1,'#1c1a22',.08);const a=ease((t-3.2)/1);f.globalAlpha=a;f.fillStyle='#a8842e';f.fillRect(FW/2-130,140,260,.67);f.font='14px "Jersey 10"';f.textAlign='center';f.fillStyle='#3a3442';f.fillText('Nadie sabrá nunca qué había al otro lado. Tú sí.',FW/2,160);f.globalAlpha=1}}
  :{n:'E5 P03 · La puerta, sellada',dur:10.4,amb:null,musica:1,tema:'titulo',son:[[1,'fx_golpe_titulo']],
   dib(t){f.fillStyle='#020203';f.fillRect(0,0,FW,FH);const a0=ease((t-.4)/1);f.save();f.globalAlpha=a0;gema(f,FW/2,64,14,t*.12,{grietas:.6,rojaOn:0,caras:CARG});f.restore();
    letras('LA PUERTA, SELLADA',FW/2,140,44,t,1,'#a8842e',.08);const a=ease((t-3.4)/1);f.globalAlpha=a;f.fillStyle='#4a3810';f.fillRect(FW/2-130,152,260,.67);f.font='14px "Jersey 10"';f.textAlign='center';f.fillStyle='#8a7858';f.fillText('La carta ya no canta. Lo que hay detrás sigue esperando.',FW/2,172);f.globalAlpha=1}});
 return PL}

/* ================= registro ================= */
const TEX5=K=>{const E=(typeof EPILOGOS!=='undefined'&&EPILOGOS[K.cap])||['',''],tr=K.fem?'capitana':'capitán';return{...CINE.E.TEX(K.fem),
 e5_narrC:'La última entrada del diario de a bordo, escrita ante la puerta, antes de entrar en la luz:',e5_narrS:'La puerta se cierra con un sonido de campana. La carta se enfría en la mano '+(K.fem?'de la capitana':'del capitán')+' y ya no canta. Diario de a bordo, días después:',
 e5_narrG:(K.fem?'La capitana':'El capitán')+' guarda silencio ante la puerta. Lo que vivió antes de la carta se queda, por ahora, sin contar.',e5_capA:E[0],e5_capB:E[1],
 e5_narr3:'El comunicador se enciende solo. En la pantalla, una silueta a contraluz y dos puntos de luz dorada.',e5_narr4:'El comunicador se apaga. Los dos puntos dorados tardan un momento en irse.',
 e5_com_m:'Buen trabajo, capitán. Yo también estuve delante de esa puerta, hace mucho. Algún día te contaré qué elegí.',e5_com_f:'Buen trabajo, capitana. Yo también estuve delante de esa puerta, hace mucho. Algún día te contaré qué elegí.'}};
/* el epílogo tiene su propio tema aunque vaya pegado a E3 o E4 */
const peli=(fn,ambC)=>K=>({planos:fn(K).map(p=>{if(/^E5/.test(p.n)&&p.tema===undefined)p.tema='cine_e5';return p}),textos:TEX5(K),quien:CINE.E.QU,amb:null,ambC});
Object.assign(CINE.PELIS,{e3:peli(K=>[...planosE3(K),...planosE5(K,'cruzar')],'amb_arca'),e4:peli(K=>[...planosE4(K),...planosE5(K,'sellar')],'amb_arca'),e5:peli(K=>planosE5(K),'amb_puente')});
})();
