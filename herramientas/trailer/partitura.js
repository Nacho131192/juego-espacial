/* La Sombra del Leviatán: la partitura del tráiler. Un solo sitio para imagen y sonido: cada pieza dice qué se ve, qué se lee, qué se oye y cuándo.
   120 pulsos por minuto: un pulso es medio segundo, un compás son dos. Los cortes caen en el pulso.
   La leen montaje.js (imagen), banda.js (sonido) y subtitulos (los .srt). Los minutajes de docs/trailer.md salen de aquí. */
const PIEZAS=(()=>{
 const A=id=>ACENTOS[id],NAR='#5d5478';
 /* ---------- constructor ---------- */
 function nueva(W,H,dur){const B={W,H,dur,E:[],S:[],V:[],M:[],SUB:[],golpes:[]},w=W/3,h=H/3;B.w=w;B.h=h;B.TODO=[-14,-14,w+14,-14,w+14,h+14,-14,h+14];
  B.son=(t,k,v=1,o={})=>B.S.push({t,k,v,...o});B.golpe=(t,f=3)=>B.golpes.push([t,f]);
  /* viñeta. cortes: un contenido, o [[segundo, contenido], …] */
  B.v=(a,b,pol,cortes,o={})=>{const L=Array.isArray(cortes)?cortes:[[a,cortes]],c=L.map(([t,q],i)=>({...q,a:t,b:i+1<L.length?L[i+1][0]:b}));const e={t:'v',a,b,pol,c,...o};B.E.push(e);if(!o.mudo){if(o.en!=='no')B.son(a,'vineta',.9);c.forEach((q,i)=>{if(i)B.son(q.a,'corte',.5)})}return e};
  B.lleno=(a,b,cortes,o={})=>B.v(a,b,B.TODO,cortes,{lleno:1,en:'no',...o});
  B.tit=(a,b,txt,x,y,tam,o={})=>{B.E.push({t:'tit',a,b,txt,x,y,tam,...o});if(!o.mudo){B.son(a,o.fuerte?'impactoG':'impacto',1);B.golpe(a,o.fuerte?7:4)}};
  B.lin=(a,b,txt,x,y,tam,o={})=>{B.E.push({t:'lin',a,b,txt,x,y,tam,...o});if(!o.mudo)B.son(a,'trazo',.5)};
  B.boc=(a,b,txt,x,y,an,o={})=>{B.E.push({t:'boc',a,b,txt,x,y,an,...o});B.son(a,o.narra?'cartela':'bocadillo',.4)};
  B.ono=(a,b,txt,x,y,tam,o={})=>{B.E.push({t:'ono',a,b,txt,x,y,tam,...o});B.son(a,'salpica',.5)};
  B.trama=(a,d,col,o={})=>B.E.push({t:'trama',a,b:a+d,col,quieto:1,...o});
  B.tinta=(a,d,o={})=>{B.E.push({t:'tinta',a,b:a+d,quieto:1,...o});B.son(a,'pagina',.8)};
  B.negro=(a,b,o={})=>B.E.push({t:'negro',a,b,quieto:1,...o});
  B.f=(a,b,f,o={})=>B.E.push({t:'f',a,b,f,...o});
  /* voz: archivo de juego/audio/voces, desde qué segundo del archivo y cuánto. Con sub, sale en los subtítulos */
  B.voz=(t,f,de,dur,sub,quien,o={})=>{B.V.push({t,f,de,dur,...o});if(sub)B.SUB.push([t,t+dur+.15,sub,quien])};
  B.mus=(t,tipo,o={})=>B.M.push({t,tipo,...o});return B}
 /* toma del juego: 'id', segundo en que se entra, y la cámara */
 const j=(id,t0,o={})=>({id,t0,...o}),ci=(id,t0=0,o={})=>({id:'c_'+id,t0,...o});
 /* rejilla de viñetas con las calles en diagonal, como las páginas del juego */
 function pag(B,filas,n=0,x0=8,y0=8,x1=B.w-8,y1=B.h-8){const P=[],su=L=>L.reduce((a,b)=>a+b,0),ta=su(filas.map(f=>f[0])),AL=y1-y0,AN=x1-x0,G=6,ic=Math.min(9,B.w/60);let y=y0,ya=[y0,y0];
  filas.forEach(([al,W2],i)=>{y+=AL*al/ta;const fin=i===filas.length-1,s=(n+i)%2?ic:-ic,yb=fin?[y1,y1]:[y+s-G/2,y-s-G/2],en=(q,X)=>q[0]+(q[1]-q[0])*(X-x0)/AN,t2=su(W2),in0=Math.min(22,AL*al/ta*.1);let x=x0,xa=[x0,x0];
   W2.forEach((q,k)=>{x+=AN*q/t2;const ult=k===W2.length-1,c=(n+i+k)%2?in0:-in0,xb=ult?[x1,x1]:[x+c-G/2,x-c-G/2];P.push([xa[0],en(ya,xa[0]),xb[0],en(ya,xb[0]),xb[1],en(yb,xb[1]),xa[1],en(yb,xa[1])]);xa=[xb[0]+G,xb[1]+G]});ya=[yb[0]+G,yb[1]+G]});return P}
 /* ---------- dibujos en vivo ---------- */
 const NOMJ=k=>({ojo:'Ojo Rojo',hiladora:'La Reina Hiladora',ambar:'La capitana Ámbar',guardianP:'El Guardián',reina:'La Reina del Enjambre',colmenamadre:'La Colmena Madre',gusano:'El Gusano',contramaestre:'El Contramaestre',haskarm:'Almirante Hask',faro:'El Faro'})[k]||'';
 /* carta de jefe: silueta negra sobre la losa y, al golpe, encendida */
 const jefe=(k,ac,o={})=>({dib(g,[x,y,w,h],u){const c=[x+w*(o.cx??.5),y+h*(o.cy??.5)],p=[x,y,x+w,y,x+w,y+h,x,y+h],on=u>=(o.enc??.07);losaT(g,p,ac);rayasT(g,c[0],c[1],o.n||40,Math.min(w,h)*.42,Math.hypot(w,h),on?'#ffffff':ac[1],11+(u*8|0),0,on?.9:1.5);
   const m=granT(k,Math.round(w*(o.an||.8)),Math.round(h*(o.al||.92)));if(!m)return;const q=on?filoT(m,'#ffffff',4):siluetaT(m,N0),z=on?1+.14*(1-MESA.sal((u-(o.enc??.07))/.16))+u*.03:1;const W=q.width*z,H=q.height*z;g.drawImage(q,c[0]-W/2,c[1]-H/2,W,H)}}),N0='#050409';
 const RC={};const capitan=(id,ac)=>({dib(g,[x,y,w,h],u){losaT(g,[x,y,x+w,y,x+w,y+h,x,y+h],ac);const m=RC[id]||(RC[id]=filoT(retratoCap(id,Math.round(Math.min(h*.8,230))),'#ffffff',4)),k=MESA.atras(u/.18);g.drawImage(m,x+w/2-m.width/2,y+h-m.height*(.72+.26*k),m.width,m.height)}});
 const NAV={};const nave=i=>NAV[i]||(NAV[i]=(()=>{const d=SHIPS[i],s=raster(...tamNave(d),shipP({canon:2,torretas:1,motor:2,escudo:0,blindaje:1,garfio:1},d,undefined,null));return filoT(s,'#ffffff',3)})());
 /* desfile: filas de naves que cruzan, cada una con su estela */
 const desfile=(ac,filas,esc=1)=>({dib(g,[x,y,w,h],u){losaT(g,[x,y,x+w,y,x+w,y+h,x,y+h],[N0,'#17131f']);let n=0;const tot=SHIPS.length,por=Math.ceil(tot/filas);for(let f=0;f<filas;f++){const yy=y+h*(f+.5)/filas,dir=f%2?-1:1,paso=w/(por-.7);g.fillStyle=ac[f%2?1:2];g.fillRect(x,yy-h/filas*.42,w,h/filas*.84);for(let i=0;i<por&&n<tot;i++,n++){const q=nave(n),e=Math.min(.9,h/filas*.62/q.width,paso*.86/q.height)*esc,X=x+(i+.35)*paso+dir*(u*46-46)*1.0+(dir<0?paso*.3:0);g.save();g.translate(X,yy);g.rotate(dir*Math.PI/2);g.drawImage(q,-q.width*e/2,-q.height*e/2,q.width*e,q.height*e);g.restore()}}}});
 /* la portada del juego, con el ojo que se abre. ab(u): cierre del párpado */
 const portada=(B,o={})=>({dib(g,[x,y,w,h],u){g.save();const e=Math.max(B.w/640,B.h/360)*(o.z||1);g.translate(B.w/2-(o.cx??320)*e,B.h/2-(o.cy??180)*e+(o.dy||0));g.scale(e,e);TITULO.parpado(o.abre?Math.max(0,1-MESA.sal((u-.12)/.5)):0);TITULO.dibuja(g,20+u,o.sinNave);g.restore()}});
 const logo=(B,a,b,o={})=>{const v=B.h>B.w*1.2,t=o.tam||(v?92:112),x=o.x??(v?B.w/2:34),y=o.y??(v?B.h*.17:206),al=v||o.ali?'center':'left';
  B.tit(a,b,'La sombra del',x,y-t*.74,t*.46,{ali:al,giro:0,col:'#7fe6ff',mudo:1,fijo:1});B.tit(a+.12,b,'Leviatán',x,y,t,{ali:al,giro:0,fuerte:1,fijo:1})};

 /* =====================================================================================
    MÁSTER · 16:9 · 90 s
    ===================================================================================== */
 function master(){const B=nueva(1920,1080,90),b=n=>n*.5,F=B.TODO,NA=A('ojorojo');
  /* 0:00 gancho: cuatro golpes, uno por pulso. Sin sonido ya se entiende: piratas, espacio, monstruos, tinta */
  B.mus(0,'gancho');B.lleno(0,2,[[0,j('ca_colmenamadre',.42,{f:[.64,.2],z0:2.3,z1:1.8})]]);
  const G=pag(B,[[1,[1]],[1.1,[1,1.15]]],1);
  B.v(.5,2,[8,196,322,214,300,352,8,352],j('ab5',.9,{s:'pl',z0:1.15,z1:1.3}),{en:'i'});B.v(1,2,[330,214,632,190,632,352,308,352],j('es1',1.4,{s:'pl',z0:1.2,z1:1.35}),{en:'d'});
  B.lleno(1.5,2,[[1.5,ci('ojo',1.2,{z0:1.5,z1:1.75,f:[.58,.48]})]]);B.trama(1.5,.22,'#2f8fd6');B.golpe(0,6);B.golpe(.5,4);B.golpe(1,4);B.golpe(1.5,7);B.son(0,'impactoG');B.son(.5,'impacto');B.son(1,'impacto');B.son(1.5,'impactoG');
  /* 0:02 la llamada: una página que se va llenando mientras Ojo Rojo habla */
  B.negro(2,2.45);B.son(2.05,'estatica',1,{d:.6});B.mus(2.4,'amenaza',{hasta:11});
  const R=pag(B,[[1.12,[1]],[1,[1.15,.85]]],0);
  B.lleno(2.45,5,[[2.45,ci('radio',.1,{z0:1.02,z1:1.16,f:[.5,.5],vel:.62,lin:1})]]);B.v(5,8,R[0],ci('radio',1.68,{z0:1.12,z1:1.24,f:[.5,.52],vel:.6}),{en:'a'});B.voz(2.5,'cine2/a2_ojo',0,2.05,'¿Me oyes, contramaestre?','Ojo Rojo',{radio:1});B.boc(2.6,5,'¿Me oyes, contramaestre?',34,40,170,{nom:'Ojo Rojo',radio:1,cola:[258,150],tam:18});
  B.v(5,8,R[1],ci('huida',.2,{z0:1.05,z1:1.2,f:[.42,.45]}),{en:'i'});B.voz(5,'cine2/a2_ojo',3.2,1.45,'Me has robado una nave…','Ojo Rojo',{radio:1});B.boc(5.05,8,'Me has robado una nave…',26,300,200,{radio:1,tam:14.5});
  B.v(6.5,8,R[2],ci('carta',.6,{z0:1.1,z1:1.3}),{en:'d'});B.voz(6.5,'cine2/a2_ojo',4.78,1.35,'…y mi carta.','Ojo Rojo',{radio:1});B.boc(6.55,8,'…y mi carta.',606,300,150,{radio:1,ali:'right',tam:14.5});B.son(6.5,'cristal',.8);
  B.lleno(8,11.35,[[8,ci('ojorojo',.2,{z0:1.02,z1:1.3,f:[.4,.36],f1:[.24,.3],lin:1})]]);B.golpe(8,5);B.son(8,'impactoG',.9);B.voz(8.05,'cine2/a2_ojo',6.84,2.9,'Te voy a colgar del mástil por las dos cosas.','Ojo Rojo',{radio:1});B.boc(8.15,11.35,'Te voy a colgar del mástil por las dos cosas.',424,40,176,{nom:'Ojo Rojo',radio:1,cola:[262,120],tam:17});
  B.negro(11.35,11.5);B.lleno(11.5,13.7,[[11.5,ci('capitana',0,{z0:1.05,z1:1.18,f:[.46,.45]})]]);B.voz(11.55,'cine2/a2_cap_f',0,1.72,'Ven a buscarla, Ojo Rojo.','La capitana');B.boc(11.6,13.7,'Ven a buscarla, Ojo Rojo.',404,58,180,{nom:'Nera la Roja',cola:[352,150],tam:17,col:'#ff5a1f'});
  B.lleno(13.7,15.5,[[13.7,ci('puente',.8,{z0:1,z1:1.12})]]);B.voz(13.75,'cine2/a2_cap_f',2.22,1.5,'El vacío es muy grande.','La capitana');B.boc(13.8,15.5,'El vacío es muy grande.',320,296,220,{ali:'center',tam:17,cola:[312,232]});B.son(13.5,'subida',1,{d:2});B.mus(13.7,'sube',{hasta:15.5});
  B.negro(15.5,16);
  /* 0:16 GOLPE 1: a qué se juega. Cuatro verbos, cuatro segundos cada uno */
  B.mus(16,'pelea',{hasta:24});B.mus(24,'peleaB',{hasta:32});const V=(t,txt,sub,ac,tam=96)=>{B.trama(t,.24,ac[0]);B.tit(t,t+1.9,txt,30,tam<90?308:300,tam,{losa:ac,fuerte:1});B.lin(t+.35,t+1.9,sub,34,tam<90?338:332,19,{giro:-.05})};
  B.lleno(16,20,[[16,j('ab2',0,{s:'pl',z0:1.75,z1:1.55})],[17.5,j('ab1',3.25,{s:'pl',z0:1.8,z1:2})],[18.5,j('ab3',.3,{s:'pl',z0:1.7,z1:1.5})],[19,j('ab6',3,{s:'pl',z0:1.8,z1:1.9})],[19.5,j('je_ojo',1.1,{s:'dos',z0:1.7,z1:1.8})]]);V(16,'Aborda','Con toda tu tripulación',NA);B.lin(16.4,20,'Imágenes reales del juego',628,346,11,{ali:'right',mudo:1,fondo:'#05040988'});
  B.lleno(20,24,[[20,j('es1',.4,{s:'pl',z0:1.55,z1:1.35})],[21.5,j('es4',.6,{s:'pl',z0:1.6,z1:1.7})],[22.5,j('es2',.6,{s:'pl',z0:1.5,z1:1.6})],[23.25,j('es3',2.2,{s:'pl',z0:1.5,z1:1.7})]]);V(20,'Pilota','Cañones, cazas y abordajes',A('leviatan'));
  B.v(24,25.25,[8,8,632,8,632,258,8,268],{foto:'p_cartas',f:[.5,.515],z0:1.06,z1:1.13},{en:'a'});
  B.lleno(25.25,28,[[25.25,j('ar_singu',1.25,{s:'pl',z0:1.5,z1:1.6})],[25.75,j('ab4',.3,{s:'pl',z0:1.35,z1:1.45})],[26.25,j('ar_granada',1.35,{s:'pl',z0:1.45,z1:1.55})],[26.75,j('ar_arco',.42,{s:'pl',z0:1.35,z1:1.45})],[27.25,j('ar_mortero',.8,{s:'pl',z0:1.5,z1:1.6})],[27.6,j('ar_haz',.92,{s:'pl',z0:1.5,z1:1.6})]]);V(24,'Saquea y mejora','28 armas, y todas evolucionan',A('enjambre'),72);
  [['singu',25.25,25.75],['lanzaluz',25.75,26.25],['granada',26.25,26.75],['arco',26.75,27.25],['mortero',27.25,27.6],['haz',27.6,28]].forEach(([k,t,h])=>B.lin(t,h,ARMAS[k].n,616,40,24,{ali:'right',giro:-.03,mudo:1}));
  const C8=Object.keys(CAPITANES),AC=['ojorojo','velo','leviatan','enjambre','ojorojo','arca','velo','leviatan'];const TI=pag(B,[[1,[1,1,1,1,1,1,1,1]]],0);C8.forEach((id,i)=>B.v(28+i*.25,30.5,TI[i],capitan(id,A(AC[i])),{en:i%2?'b':'a'}));B.tit(28,30.5,'8 capitanes',320,322,64,{losa:A('velo'),ali:'center',fuerte:1});
  B.lleno(30.5,32,[[30.5,desfile(A('leviatan'),3)]]);B.trama(30.5,.2,'#2f8fd6');B.tit(30.5,32,'19 naves',548,322,50,{losa:NA,ali:'center',fuerte:1});
  /* 0:32 la carta se rompe: cinco campañas */
  B.mus(32,'carta',{hasta:36});B.tinta(31.86,.3);B.lleno(32.02,33.5,[[32.02,ci('grieta',.4,{z0:1.05,z1:1.25})]]);B.son(32.9,'crujido',1);B.lleno(33.5,36,[[33.5,ci('tres',1.8,{z0:1,z1:1.1,vel:1.4})]]);
  B.voz(32.5,'cine2/a3_cap_f',0,1.05,'Tres rutas.','La capitana');B.voz(33.75,'cine2/a3_cap_f',1.55,2.05,'Y un tesoro al final de todas.','La capitana');B.boc(32.6,33.5,'Tres rutas.',440,60,150,{tam:19,nom:'Nera la Roja'});B.boc(33.85,35.9,'Y un tesoro al final de todas.',390,48,170,{tam:17,cola:[322,218]});
  const camp=(t,id,nom,cine,jue,voz,sub,vd,o={})=>{const ac=A(id),P2=pag(B,[[1,[1.5,1]]],o.n||0);B.mus(t,id,{hasta:t+4});B.v(t,t+2.25,P2[0],cine[0].map((c,i)=>i?c:[t,c[1]]),{en:'i'});B.v(t+.25,t+2.25,P2[1],jue[0],{en:'d'});B.trama(t,.22,ac[0]);
   B.lleno(t+2.25,t+4,jue[1]);B.golpe(t+2.25,4);B.son(t+2.25,'impacto',.8);B.tit(t,t+4,nom,28,318,50,{losa:ac});B.voz(t+.2,voz,0,vd,sub,'Narradora',{mas:o.mas||1});B.boc(t+.3,t+3.9,sub,320,16,o.an||420,{narra:1,ali:'center',tam:15})};
  camp(36,'leviatan','La ruta del Leviatán',[[[0,ci('manada',.4,{z0:1.05,z1:1.2})],[37.75,ci('arponeros',.6,{z0:1.1,z1:1.2})]]],[j('ab3',1,{s:'pl',z0:1.3,z1:1.4}),[[38.25,j('je_anciano',1.6,{f:[.44,.3],z0:1.25,z1:1.38})]]],'cine2/b1_narr4','Detrás de ellos, siempre, van los balleneros.',3);
  camp(40,'enjambre','El canto del Enjambre',[[[0,ci('huevos',.6,{z0:1.1,z1:1.35})],[41.4,ci('semilla',.8,{z0:1.1,z1:1.2})]]],[j('es3',.8,{s:'pl',z0:1.3,z1:1.4}),[[42.25,j('ab5',2.6,{s:'pl',z0:1.5,z1:1.6})],[43,j('je_colmenamadre',1.2,{f:[.52,.2],z0:1.3,z1:1.45})]]],'cine2/c1_narr2','Desde entonces, la colmena entera está despierta.',3,{n:1});
  camp(44,'velo','El corazón del Velo',[[[0,ci('cristales',.4,{z0:1.05,z1:1.15})],[45.3,ci('espejo',.6,{z0:1.02,z1:1.12})]]],[j('es4',2,{s:'pl',z0:1.3,z1:1.4}),[[46.25,j('ar_lanzaesq',.9,{s:'pl',z0:1.5,z1:1.6})],[47,j('je_faro',1.2,{s:'je',z0:1.35,z1:1.5})]]],'cine2/d1_narr2','Apunta al corazón del Velo, donde los cristales hablan.',3.71,{mas:1.5});
  camp(48,'arca','El Arca',[[[0,ci('canto',.2,{z0:1.05,z1:1.2})],[49.2,ci('arca',2,{z0:1.05,z1:1.2})]]],[j('ab4',1,{s:'pl',z0:1.2,z1:1.3}),[[50.25,j('je_guardianF',.8,{s:'dos',z0:1.3,z1:1.5})]]],'cine2/e1_narr3','Y canta tan fuerte que la oye toda la Frontera.',4.41,{n:1});
  /* 0:52 jefes: cuatro presentaciones, un mosaico y las peleas */
  B.mus(52,'jefes',{hasta:60});B.lleno(52,53,[[52,{dib(g,[x,y,w,h],u){losaT(g,[x,y,x+w,y,x+w,y+h,x,y+h],NA);rayasT(g,320,180,50,120,420,'#050409',5+(u*6|0),0,1.6)}}]]);B.tit(52,53,'34 jefes',320,214,150,{ali:'center',fuerte:1});
  const J4=[['ojo','ojorojo'],['hiladora','enjambre'],['ambar','leviatan'],['guardianP','arca']];J4.forEach(([k,c],i)=>{const t=53+i*.5;B.lleno(t,t+.5,[[t,jefe(k,A(c),{cx:i%2?.34:.68,al:.95})]]);B.golpe(t,5);B.son(t,'golpeJefe',.7);B.tit(t,t+.5,NOMJ(k),i%2?614:26,316,54,{ali:i%2?'right':'left',mudo:1})});
  const MO=pag(B,[[1,[1,1,1,1]],[1,[1,1,1,1]],[1,[1,1,1,1]]],0),MK=['reina','colmenamadre','gusano','contramaestre','haskarm','faro','brasa','escarcha','zumbadora','pastor','vennarmadura','guardianF'],MA=['ojorojo','enjambre','enjambre','leviatan','arca','velo','ojorojo','leviatan','enjambre','velo','velo','arca'];MK.forEach((k,i)=>{const t=55+i*.125;B.v(t,57,MO[i],jefe(k,A(MA[i]),{an:.92,al:.96,n:18,enc:.05}),{en:'z',mudo:1});if(!(i%2))B.son(t,'vineta',.8)});
  B.lleno(57,60,[[57,j('je_acorazado',1.2,{f:[.42,.42],z0:1.5,z1:1.25})],[58,j('je_insigniaH',1.4,{s:'dos',z0:1.4,z1:1.5})],[58.5,j('je_reina',1,{s:'dos',z0:1.5,z1:1.6})],[59,j('je_fauces',1.2,{s:'dos',z0:1.4,z1:1.6})],[59.5,j('ca_guardianF',2.62,{f:[.62,.27],z0:1.9,z1:2,para:0,duo:'#ff5a1f'})]]);B.trama(57,.2,'#ff5a1f');[57,58,58.5,59].forEach(t=>B.son(t,'impacto',.7));B.son(59.5,'impactoG',1);B.golpe(59.5,8);
  /* 1:00 silencio. La muerte es parte del juego */
  B.negro(60,60.6);B.mus(60,'silencio',{hasta:66});B.lleno(60.6,62.9,[[60.6,ci('guardian',.4,{z0:1,z1:1.14,f:[.5,.42],lin:1})]]);B.voz(61,'cine2/e2_guar',0,1.57,'…Otra vez.','El Guardián');B.boc(61.05,62.9,'…Otra vez.',470,70,150,{nom:'El Guardián',tam:20,col:'#ffd34d',cola:[392,130]});
  B.negro(62.9,66);B.tit(63.2,64.5,'Morirás.',320,196,84,{ali:'center',giro:-.03});B.tit(64.5,65.85,'Volverás más fuerte.',320,196,68,{ali:'center',giro:-.03,som:'#ff5a1f'});B.son(64.6,'subida',1,{d:1.4});[60.15,62.65,63.75,64.2].forEach(t=>B.son(t,'latido',1));
  /* 1:06 todo a la vez */
  B.mus(66,'climax',{hasta:74});B.mus(74,'climaxB',{hasta:77.5});B.trama(66,.26,'#ff5a1f');B.golpe(66,8);B.son(66,'impactoG',1.1);
  B.lleno(66,70,[[66,j('ca_anciano',.35,{f:[.6,.26],z0:1.9,z1:1.35})],[67,j('es1',3,{s:'pl',z0:1.4,z1:1.6})],[67.5,j('ab5',3.4,{s:'pl',z0:1.5,z1:1.6})],[68,j('ca_acorazado',.6,{s:'dos',z0:1.5,z1:1.35})],[69,j('ab4',2.85,{s:'pl',z0:1.4,z1:1.5})],[69.5,j('ar_singu',2.8,{s:'pl',z0:1.4,z1:1.5})]]);
  const T3=pag(B,[[1,[1,1,1]]],1);B.v(70,72,T3[0],j('es3',3,{s:'pl',z0:1.2,z1:1.35}),{en:'a'});B.v(70.5,72,T3[1],j('je_ojo',2.8,{s:'dos',z0:1.2,z1:1.35}),{en:'b'});B.v(71,72,T3[2],j('ca_colmenamadre',.5,{f:[.64,.2],z0:1.5,z1:1.7}),{en:'a'});B.lleno(71.5,72,[[71.5,ci('umbral',1,{z0:1.1,z1:1.2})]]);
  B.lleno(72,74.5,[[72,ci('puerta',1.4,{z0:1,z1:1.35,f:[.5,.5],vel:1.7})]]);B.son(72,'puertaG',1);B.lleno(74.5,77.5,[[74.5,ci('ojo',1.6,{z0:1,z1:1.12,lin:1,f:[.56,.5]})]]);B.trama(74.5,.3,'#ffffff');B.golpe(74.5,7);B.son(74.5,'impactoG',1);B.son(74.6,'canto',.8);
  B.f(77,77.55,(g,u)=>irisT(g,358,180,Math.max(0,400*(1-Math.pow(u/.5,2))),640,360),{quieto:1});B.negro(77.5,78);
  /* 1:18 título y llamada */
  B.mus(78,'titulo',{hasta:84});B.lleno(78,84,[[78,portada(B,{abre:1})]]);B.golpe(78,5);B.son(78,'impactoG',1.1);logo(B,78.5,84);
  B.tit(80.5,84,'Juega gratis',34,262,40,{losa:NA,giro:-.03,mudo:1});B.son(80.5,'impacto',.8);B.lin(81,84,'En tu navegador · Ordenador y móvil',36,292,18,{giro:-.03,mudo:1});B.son(81,'trazo',.5);B.lin(81.5,84,'Juego en desarrollo',628,346,11,{ali:'right',mudo:1,fondo:'#05040900',col:'#b8b0c8'});
  /* 1:24 y una puntada: el Comprador */
  B.negro(84,84.6);B.mus(84,'coda',{hasta:90});B.lleno(84.6,89.2,[[84.6,ci('comprador',2.4,{z0:1.02,z1:1.25,f:[.5,.42],lin:1})]]);B.voz(84.95,'cine2/a3_com',0,2.1,'La carta ha cruzado la Frontera.','El Comprador',{radio:.4});B.voz(87.2,'cine2/a3_com',3.1,1.05,'Se ha abierto.','El Comprador',{radio:.4});
  B.boc(85.05,87.1,'La carta ha cruzado la Frontera.',318,286,300,{narra:0,ali:'center',tam:16});B.boc(87.25,89.2,'Se ha abierto.',318,286,300,{ali:'center',tam:18});B.negro(89.2,90);B.son(89.2,'impactoG',.9);return B}

 /* =====================================================================================
    PIEZAS CORTAS: no son recortes del máster, son otra página. De pie, las viñetas se apilan y el rótulo va en la calle del medio,
    dentro de la zona que Google da por libre en los Shorts (de 96 a 416 de alto y de 16 a 296 de ancho, de 360 × 640); los márgenes de TikTok y Reels caben ahí
    ===================================================================================== */
 const pie=B=>B.h>B.w*1.5,ancho=B=>B.w>B.h*1.2;
 /* el cuerpo de letra más grande con el que cabe un texto */
 const cabe=(txt,an,tam)=>Math.min(tam,an/(Math.max(...[].concat(txt).map(t=>t.length))*.455));
 /* un verbo: juego a toda página con su rótulo. De pie, dos viñetas y el rótulo en medio */
 function verbo(B,t,h,txt,sub,ac,L1,L2,o={}){const v=pie(B),c=L=>L.map(([u,q])=>[t+u,q]);if(v){const P2=pag(B,[[1,[1]],[1.02,[1]]],o.n||0);const re=o.ya?0:.12;B.v(t,h,P2[0],c(L1),{en:o.ya?'no':'a'});B.v(t+re,h,P2[1],[[t+re,L2[0][1]],...c(L2.slice(1))],{en:o.ya?'no':'b'})}else{const m=(h-t)/2,ult=L1[L1.length-1][0];B.lleno(t,h,[...c(L1.filter(q=>q[0]<m)),...L2.map(([u,q])=>[t+m+u*.9,q]).filter(q=>q[0]<h-.2)])}
  /* en el primer cuadro no hay trama: es la portada que enseñan las redes */if(t>0)B.trama(t,.22,ac[0]);const tam=cabe(txt,v?236:B.w-(ancho(B)?300:70),ancho(B)?92:v?80:74),x=v?164:ancho(B)?30:B.w/2,y=v?B.h*.515+tam*.1:B.h*(ancho(B)?.835:.8);B.tit(t,h,txt,x,y,tam,{losa:ac,ali:ancho(B)?'left':'center',fuerte:o.fuerte!==0,ya:o.ya});if(sub)B.lin(t+.25,h,sub,x,y+tam*.42+(v?9:7),v?17:16,{ali:ancho(B)?'left':'center',giro:-.05})}
 /* final: portada, título y llamada */
 function cierre(B,t,h,o={}){const v=pie(B),a=ancho(B),c=v?B.w/2:a?34:B.w/2;B.lleno(t,h,[[t,portada(B,a?{abre:1}:{abre:1,cx:436,cy:v?186:176,dy:v?40:B.h>B.w*1.1?50:24,z:v?1:B.h>B.w*1.1?1:1.02})]]);B.golpe(t,6);B.son(t,'impactoG',1.05);
  if(a){logo(B,t+.35,h);B.tit(t+1.25,h,'Juega gratis',34,262,40,{losa:A('ojorojo'),giro:-.03,mudo:1});B.lin(t+1.6,h,'En tu navegador · Ordenador y móvil',36,292,18,{giro:-.03,mudo:1})}
  else{const y=v?186:B.h>B.w*1.1?116:100,tam=v?88:86;B.tit(t+.35,h,'La sombra del',c,y-tam*.74,tam*.46,{ali:'center',giro:0,col:'#7fe6ff',mudo:1,fijo:1});B.tit(t+.45,h,'Leviatán',c,y,tam,{ali:'center',giro:0,fuerte:1,fijo:1});const y2=v?350:B.h-62;B.tit(t+1.25,h,'Juega gratis',c-4,y2,v?52:44,{ali:'center',losa:A('ojorojo'),giro:-.03,mudo:1});if(v){B.lin(t+1.6,h,'En tu navegador',c-2,y2+36,24,{ali:'center',giro:-.03,mudo:1});B.lin(t+1.7,h,'Ordenador y móvil',c-1,y2+63,20,{ali:'center',giro:-.03,mudo:1})}else B.lin(t+1.6,h,'En tu navegador · Ordenador y móvil',c,y2+30,18,{ali:'center',giro:-.03,mudo:1})}
  B.son(t+1.25,'impacto',.8);B.son(t+1.6,'trazo',.5)}
 /* la llamada de Ojo Rojo en ocho segundos. Devuelve cuándo acaba */
 function llamada(B,o={}){const v=pie(B),a=ancho(B),Q=o.q||[.25,2.5,4,5.25],F=B.TODO,fin=o.fin??8.1;const R=v?pag(B,[[.85,[1]],[.9,[1]],[1.4,[1]]],0):a?pag(B,[[1.12,[1]],[1,[1.15,.85]]],0):pag(B,[[1.15,[1]],[1,[1,1]]],0),R0=R[0];
  B.lleno(0,Q[1],[[0,j('ca_colmenamadre',.42,{f:[.64,.2],z0:a?2.3:1.5,z1:a?2:1.35})],[Q[0],ci(v?'radioV':'radio',.1,{z0:1.02,z1:1.14,f:[.5,.5],vel:.62,lin:1})]]);B.golpe(0,7);B.son(0,'impactoG',1);B.son(Q[0]-.05,'estatica',.8,{d:.35});
  B.voz(Q[0]+.05,'cine2/a2_ojo',0,2.05,'¿Me oyes, contramaestre?','Ojo Rojo',{radio:1});const t0=Q[0]+.12;v?B.boc(t0,Q[1],'¿Me oyes, contramaestre?',166,104,190,{nom:'Ojo Rojo',radio:1,ali:'center',tam:20,cola:[186,210]}):a?B.boc(t0,Q[1],'¿Me oyes, contramaestre?',34,40,170,{nom:'Ojo Rojo',radio:1,cola:[258,150],tam:18}):B.boc(t0,Q[1],'¿Me oyes, contramaestre?',B.w/2,24,220,{nom:'Ojo Rojo',radio:1,ali:'center',tam:18,cola:[B.w*.52,B.h*.36]});
  B.v(Q[1],Q[3],R0,ci('radio',1.5,{z0:1.12,z1:1.24,f:[.5,.52],vel:.6}),{en:'a'});B.v(Q[1],Q[3],R[1],ci('huida',.2,{z0:1.05,z1:1.2,f:[.42,.45]}),{en:'i'});B.v(Q[2],Q[3],R[2],ci('carta',.6,{z0:1.05,z1:1.25}),{en:'d'});B.son(Q[2],'cristal',.8);
  const boca=(t,h,txt,P,ab)=>{const k=MESA_CAJA(P);B.boc(t,h,txt,k[0]+k[2]/2-(v?12:0),k[1]+k[3]*(ab??.7),k[2]*.8,{radio:1,ali:'center',tam:v?17.5:14.5})};
  B.voz(Q[1],'cine2/a2_ojo',3.2,1.45,'Me has robado una nave…','Ojo Rojo',{radio:1});boca(Q[1]+.05,Q[3],v||a?'Me has robado una nave…':'Me has robado\nuna nave…',R[1],v?.72:a?.68:.6);B.voz(Q[2],'cine2/a2_ojo',4.78,1.25,'…y mi carta.','Ojo Rojo',{radio:1});boca(Q[2]+.05,Q[3],'…y mi carta.',R[2],v?.07:.68);
  B.lleno(Q[3],fin,[[Q[3],ci(v?'ojorojoV':'ojorojo',.2,v?{z0:1.02,z1:1.16,f:[.5,.45],lin:1}:{z0:1.02,z1:1.26,f:[a?.4:.3,.36],f1:[a?.26:.24,.3],lin:1})]]);B.golpe(Q[3],5);B.son(Q[3],'impactoG',.9);B.voz(Q[3]+.05,'cine2/a2_ojo',6.84,Math.min(2.9,fin-Q[3]-.05),'Te voy a colgar del mástil por las dos cosas.','Ojo Rojo',{radio:1});
  const T='Te voy a colgar del mástil\npor las dos cosas.';v?B.boc(Q[3]+.12,fin,T,164,352,216,{nom:'Ojo Rojo',radio:1,ali:'center',tam:19,cola:[172,300]}):a?B.boc(Q[3]+.12,fin,T,424,40,176,{nom:'Ojo Rojo',radio:1,cola:[262,120],tam:17}):B.boc(Q[3]+.12,fin,T,B.w/2,B.h-96,270,{nom:'Ojo Rojo',radio:1,ali:'center',tam:17,cola:[B.w*.4,B.h-130]});return fin}
 const MESA_CAJA=p=>{const X=p.filter((_,i)=>!(i%2)),Y=p.filter((_,i)=>i%2);return[Math.min(...X),Math.min(...Y),Math.max(...X)-Math.min(...X),Math.max(...Y)-Math.min(...Y)]};
 const g=(id,t0,z0=1.5,z1=1.6,s='pl',o={})=>j(id,t0,{s,z0,z1,...o});
 /* mosaico de jefes: viñetas que caen una a una */
 function mosaico(B,t,h,paso=.125){const v=pie(B),MO=pag(B,v?[[1,[1,1]],[1,[1,1]],[1,[1,1]],[1,[1,1]]]:ancho(B)?[[1,[1,1,1,1]],[1,[1,1,1,1]]]:[[1,[1,1,1]],[1,[1,1,1]],[1,[1,1,1]]],0),K=[['ojo','ojorojo'],['hiladora','enjambre'],['ambar','leviatan'],['guardianP','arca'],['colmenamadre','velo'],['reina','ojorojo'],['vennarmadura','velo'],['gusano','enjambre'],['contramaestre','leviatan']];MO.forEach((p,i)=>{const[k,c]=K[i%K.length];B.v(t+i*paso,h,p,jefe(k,A(c),{an:.92,al:.96,n:18,enc:.05}),{en:'z',mudo:1});if(!(i%2))B.son(t+i*paso,'vineta',.8)})}
 /* ---------- 30 s: el teaser (16:9) y el vertical (9:16) ---------- */
 function corto(W,H){const B=nueva(W,H,30),v=pie(B);B.mus(.3,'amenaza',{hasta:5.25});B.mus(5.25,'sube',{hasta:9.8});llamada(B);
  B.lleno(8.1,9.8,[[8.1,ci(v?'capitanaV':'capitana',0,{z0:1.05,z1:1.16,f:[v?.5:.46,v?.48:.45]})]]);B.voz(8.15,'cine2/a2_cap_f',0,1.65,'Ven a buscarla, Ojo Rojo.','La capitana');v?B.boc(8.2,9.8,'Ven a buscarla,\nOjo Rojo.',164,100,220,{nom:'Nera la Roja',ali:'center',tam:21,cola:[190,236]}):B.boc(8.2,9.8,'Ven a buscarla, Ojo Rojo.',404,58,180,{nom:'Nera la Roja',cola:[352,150],tam:17});B.son(8.1,'subida',1,{d:1.7});B.negro(9.8,10);
  B.mus(10,'pelea',{hasta:16});verbo(B,10,12,'Aborda','Con toda tu tripulación',A('ojorojo'),[[0,g('ab2',0,1.7,1.55)],[1,g('ab3',.3)]],[[0,g('ab5',3.3)],[1,g('je_ojo',1.1,1.6,1.7,'dos')]]);
  verbo(B,12,14,'Pilota','Cañones, cazas y abordajes',A('leviatan'),[[0,g('es1',.4,1.5,1.35)],[1,g('es2',.6)]],[[0,g('es3',2.2,1.4,1.55)],[1,g('es4',.6)]],{n:1});
  verbo(B,14,16,'28 armas','Y todas evolucionan',A('enjambre'),[[0,g('ar_singu',1.25)],[.5,g('ab4',.3,1.35,1.45)],[1,g('ar_granada',1.35)],[1.5,g('ar_haz',.92)]],[[0,g('ar_mortero',.8)],[.5,g('ar_arco',.42)],[1,g('ab6',2.9)],[1.5,g('ar_lanzaesq',.9)]]);
  const CA=[['ojorojo','La Carta del Vacío',ci('grieta',.8),g('ab1',3.25)],['leviatan','La ruta del Leviatán',ci('manada',.6),j('je_anciano',1.6,{f:[.44,.3],z0:1.25,z1:1.35})],['enjambre','El canto del Enjambre',ci('huevos',1),j('je_colmenamadre',1.2,{f:[.6,.2],z0:1.4,z1:1.5})],['velo','El corazón del Velo',ci('cristales',.6),g('je_faro',1.2,1.35,1.5,'je')],['arca','El Arca',ci('arca',2.2),g('je_guardianF',.8,1.3,1.4,'dos')]];
  B.mus(16,'leviatan',{hasta:20});B.mus(20,'peleaB',{hasta:24.5});CA.forEach(([id,nom,c,q],i)=>{const t=16+i,P2=pag(B,v?[[1,[1]],[1,[1]]]:[[1,[1.35,1]]],i);B.v(t,t+1,P2[0],{...c,z0:1.05,z1:1.15},{en:v?'a':'i'});B.v(t+.1,t+1,P2[1],q,{en:v?'b':'d'});const L2=v?nom.replace(/^(\S+ \S+) (del .+)$/,'$1|$2').split('|'):nom,tam=cabe(L2,v?240:400,v?50:56);B.tit(t,t+1,L2,v?164:28,v?B.h*(L2.length>1?.49:.515):318,tam,{losa:A(id),ali:v?'center':'left'})});
  B.lleno(21,22,[[21,{dib(g2,[x,y,w,h],u){losaT(g2,[x,y,x+w,y,x+w,y+h,x,y+h],A('ojorojo'));rayasT(g2,B.w/2,B.h/2,50,110,Math.hypot(B.w,B.h)*.6,'#050409',5+(u*6|0),0,1.6)}}]]);B.tit(21,22,v?['34','jefes']:'34 jefes',B.w/2,v?B.h*.44:214,v?150:150,{ali:'center',fuerte:1});mosaico(B,22,24.5,.14);
  B.mus(24.5,'climaxB',{hasta:25.9});B.v(24.5,25.9,B.TODO,ci('ojo',1.9,{z0:1,z1:v?1.06:1.12,lin:1,f:[v?.55:.58,.5]}),{en:'no',lleno:1});B.golpe(24.5,6);B.son(24.5,'impactoG',.9);B.son(24.55,'canto',.8);B.negro(25.9,26.05);
  B.mus(26,'titulo',{hasta:30});cierre(B,26.05,30);return B}
 /* ---------- 12 s en bucle, 4:5, para leer sin sonido: el último cuadro es el primero ---------- */
 function bucle(W,H){const B=nueva(W,H,12);B.mus(0,'peleaB',{hasta:12});const a1=g('ab2',.2,1.7,1.7);verbo(B,0,2.5,'Aborda',null,A('ojorojo'),[[0,{...a1,lin:1}],[.75,g('ab5',3.3)]],[[0,g('je_ojo',1.1,1.6,1.7,'dos')]]);verbo(B,2.5,4.5,'Pilota',null,A('leviatan'),[[0,g('es1',.4)],[.6,g('es4',.6)]],[[0,g('es3',2.2)]]);
  verbo(B,4.5,6.5,'28 armas',null,A('enjambre'),[[0,g('ar_singu',1.25)],[.5,g('ab4',.3,1.35,1.4)]],[[0,g('ar_mortero',.8)],[.55,g('ar_haz',.92)]]);mosaico(B,6.5,8.5,.1);B.tit(6.9,8.5,'34 jefes',B.w/2,B.h*.82,74,{ali:'center',losa:A('velo'),fuerte:1});cierre(B,8.5,11.95);/* la mancha destapa el primer cuadro: al volver a empezar no se nota la costura */B.lleno(11.6,12,[[11.6,{...a1,para:0}]]);B.tinta(11.3,.6);return B}
 /* ---------- 15 s: anuncios. A empieza por la historia; B, por los números ---------- */
 function anuncioA(W,H){const B=nueva(W,H,15);B.mus(.2,'amenaza',{hasta:7.9});llamada(B,{q:[.15,2.25,3.6,4.9],fin:7.85});B.negro(7.85,8);B.mus(8,'peleaB',{hasta:11});
  verbo(B,8,9.5,'Aborda',null,A('ojorojo'),[[0,g('ab2',0,1.7,1.6)],[.75,g('ab5',3.3)]],[[0,g('ab6',2.9)],[.75,g('je_ojo',1.1,1.6,1.7,'dos')]]);verbo(B,9.5,11,'Pilota',null,A('leviatan'),[[0,g('es1',.4)],[.75,g('es4',.6)]],[[0,g('es3',2.2)],[.75,j('ca_anciano',.4,{f:[.6,.26],z0:1.7,z1:1.5})]],{n:1});B.mus(11,'titulo',{hasta:15});cierre(B,11,15);return B}
 function anuncioB(W,H){const B=nueva(W,H,15),v=pie(B);B.mus(0,'pelea',{hasta:6});
  verbo(B,0,1.5,'28 armas',null,A('ojorojo'),[[0,g('ar_mortero',.8,1.4,1.5)],[.5,g('ab4',.3,1.35,1.4)],[1,g('ar_haz',.92)]],[[0,g('ab5',3.3)],[.5,g('ar_singu',1.25)],[1,g('ar_granada',1.35)]],{ya:1});mosaico(B,1.5,3,.08);B.tit(1.5,3,'34 jefes',v?164:B.w/2,v?B.h*.515:B.h*.8,cabe('34 jefes',v?236:B.w-70,v?80:74),{ali:'center',losa:A('velo'),fuerte:1});
  verbo(B,3,4.5,'19 naves',null,A('leviatan'),[[0,g('es1',.4)],[.75,g('es3',2.2)]],[[0,g('es4',.6)],[.75,g('es2',.6)]],{n:1});B.lleno(4.5,6,[[4.5,j('je_guardianF',.8,{s:'dos',z0:v?1:1.3,z1:v?1.1:1.4})]]);B.golpe(4.5,5);B.negro(5.55,7.4);B.tit(4.5,5.5,'5 campañas',v?164:B.w/2,v?B.h*.515:B.h*.8,cabe('5 campañas',v?236:B.w-70,74),{ali:'center',losa:A('arca'),fuerte:1});
  B.tit(5.9,7.4,'Una vida.',B.w/2-(v?16:0),B.h*.5,cabe('Una vida.',B.w-80,84),{ali:'center',giro:-.03});B.son(6.5,'latido',1);B.son(6.05,'subida',.9,{d:1.4});B.mus(7.5,'peleaB',{hasta:11});
  /* a cámara lenta y sin acercarse mucho: en un cuadro estrecho, tres explosiones seguidas serían demasiados destellos */
  const e=ancho(B)?1.5:v?1.05:1.2;B.lleno(7.5,11,[[7.5,j('ca_colmenamadre',.5,{f:[.6,.24],z0:e*1.12,z1:e,vel:.45})],[8.75,g('es1',3,1.4,1.5)],[9.5,j('ca_acorazado',1.55,{f:[.45,.24],z0:e*1.08,z1:e,vel:.45})]]);B.golpe(7.5,7);B.son(7.5,'impactoG',1);B.mus(11,'titulo',{hasta:15});cierre(B,11,15);return B}
 /* ---------- fondo limpio de 20 s para la pantalla final de YouTube: el ojo a la derecha y sitio libre para los recuadros ---------- */
 function limpia(){const B=nueva(1920,1080,20);B.mus(0,'cancion',{hasta:19.5});B.lleno(0,20,[[0,portada(B,{abre:1,cx:250})]]);B.tit(.5,20,'La sombra del',34,40,26,{giro:0,col:'#7fe6ff',mudo:1,fijo:1});B.tit(.5,20,'Leviatán',34,82,56,{giro:0,mudo:1,fijo:1});return B}
 return{master,limpia,teaser:()=>corto(1920,1080),vertical:()=>corto(1080,1920),bucle:()=>bucle(1080,1350),A_9x16:()=>anuncioA(1080,1920),A_1x1:()=>anuncioA(1080,1080),A_4x5:()=>anuncioA(1080,1350),B_9x16:()=>anuncioB(1080,1920),B_1x1:()=>anuncioB(1080,1080),B_4x5:()=>anuncioB(1080,1350),
  _:{nueva,j,ci,pag,jefe,capitan,desfile,portada,logo,A}}})();
