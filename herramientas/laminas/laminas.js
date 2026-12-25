/* Las láminas del juego: cómo se monta cada una (ver genera.js).
   LAMINAS[id] = {pelis:[…], w, h, dib(g, A)}   se compone en un lienzo de w×h; A = piezas de esas películas por su nombre
               | {peli, plano, t, rec:[x,y,w,h]} un recorte de un fotograma de película (plano: el que ocupa ese lugar)
   Todo sale de cine-base.js: materiales, luz con tramado, figuras que pisan el suelo. */
const PIEZAS={},LAMINAS={},EST_W=244,EST_H=334,EV_W=216,EV_H=236;
const{cl:_cl,rep:_rep,azar:_az,rampa:_ra,tono:_to,q:_q,Lam:_Lam,madera:_mad,chapa:_cha,rejilla:_rej,piedra:_pie,tela:_tel,liso:_lis,U:_U,figura:_fig,pisa:_pisa,fbm:_fbm,ruido:_rui,h2:_h2,tinte:_tin,figTinte:_fti,sn:_sn}=CINE;

/* ---------- ayudas ---------- */
const suma=(g,fn)=>{g.save();g.globalCompositeOperation='lighter';fn();g.restore()};
const halo=(g,x,y,r,col,a=1)=>suma(g,()=>{const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,col);d.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a;g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2)});
const penumbra=(g,w,h,osc,luces)=>{const[c,l]=cv2(w,h);l.fillStyle=`rgba(4,5,10,${osc})`;l.fillRect(0,0,w,h);l.globalCompositeOperation='destination-out';for(const[x,y,r,f=1]of luces){const d=l.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,`rgba(0,0,0,${f})`);d.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=d;l.fillRect(x-r,y-r,r*2,r*2)}g.drawImage(c,0,0)};
const motas=(g,w,h,col,n=40)=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(${col},${.12+_h2(i,4)*.4})`;const s=_h2(i,7)>.8?.67:.34;g.fillRect(_sn(_h2(i,1)*w),_sn(_h2(i,2)*h),s,s)}};
const estrellas=(g,x,y,w,h,n=90,s=1)=>{for(let i=0;i<n;i++){const z=_h2(i,s+5);g.fillStyle=z>.86?'#dfe4f3':z>.5?'#6a76a0':'#2e3452';const d=z>.93?.67:.34;g.fillRect(_sn(x+_h2(i,s)*w),_sn(y+_h2(i,s+1)*h),d,d)}};
const recorta=(g,camino,fn)=>{g.save();g.beginPath();camino(g);g.clip();fn();g.restore()};
/* un objeto de los iconos del juego, apoyado en (x centro, y de la balda) */
const pie=im=>{const r=im._r||R,W=im.width*r|0,H=im.height*r|0,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0,im.width*r,im.height*r,0,0,W,H);const d=x.getImageData(0,0,W,H).data;let y1=0,x0=W,x1=0;for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(d[(j*W+i)*4+3]>60){y1=j;x0=Math.min(x0,i);x1=Math.max(x1,i)}return[(x0+x1)/2/r,(y1+1)/r]};
const icn=(k,q)=>{const[w,h,p]=ICON[k];return raster(Math.ceil(w*q)+1,Math.ceil(h*q)+1,SCN(typeof p==='function'?p(0):p,q))};
const pon=(L,k,x,y,q=1)=>{const im=icn(k,q);const[cx,y1]=pie(im);L.img(im,_sn(x-cx),_sn(y-y1));return L};
/* balda con sus escuadras y la sombra que da en la pared */
const balda=(L,x,y,w,c,o={})=>{L.sdeg(x-1,y+3,w+2,12,'arr',.9);L.piezas([['r',x,y,w,3.4,c,{rr:.3}],['p',[x+4,y+3,x+7,y+3,x+4,y+10],_to(c,-.12)],['p',[x+w-4,y+3,x+w-7,y+3,x+w-4,y+10],_to(c,-.12)],...DT([['r',x,y,w,.6,_to(c,.2),1],['r',x,y+2.8,w,.6,_to(c,-.2),.15]])]);return L};
const letrero=(g,txt,x,y,t,col,luz)=>{g.save();g.font=t+'px "Jersey 10"';g.textAlign='center';suma(g,()=>{g.shadowColor=col;g.shadowBlur=22;g.fillStyle=col;g.globalAlpha=.8;g.fillText(txt,x,y)});g.fillStyle=luz;g.fillText(txt,x,y);g.restore()};
const P2={glow:1};
/* pega el lienzo c, ya montado, y lo ilumina entero */
const alumbra=(c,w,h,lamps,amb,o)=>{const F=new _Lam(w,h);F.img(c,0,0);F.luz(lamps,amb,o);return F.fin()};

function monta(id,png){const l=LAMINAS[id];let out,w,h;
 if(l.peli){A1irL(l.plano,l.t);A1cuadro();A1cuadro();const F=window.A1F,[x,y,rw,rh]=l.rec,Y0=(360-CINE.FH)/2|0,yy=34/* donde el reproductor pone la banda (Y0 en cine-a1.js) */;w=rw;h=rh;const[c,g]=cv2(w,h);g.imageSmoothingEnabled=false;g.drawImage(F,-x,-(y+yy));if(l.tras)l.tras(g,w,h);out=c}
 else{w=l.w||EV_W;h=l.h||EV_H;const[c,g]=cv2(w,h);const A=Object.assign({},...(l.pelis||[]).map(k=>PIEZAS[k]));out=l.dib(g,A,w,h)||c}
 /* a los puntos reales, sin el tamaño en unidades del juego */
 const s=document.createElement('canvas');s.width=w*R;s.height=h*R;const x=s.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#05060a';x.fillRect(0,0,s.width,s.height);x.setTransform(R,0,0,R,0,0);x.drawImage(out,0,0);if(MOTOR.tinta)return entintaFondo(s,{fino:1,g:1.25,b:.15,s:1.35,neg:.12,medio:l.medio||.3,bor:1.5,linea:.9,...(l.tinta||{})}).toDataURL(png?'image/png':'image/webp',.86)}
/* ================= ESTACIONES ================= */
/* o: {pared(L), luego(g) (lo que se ve por las ventanas y lo que brilla en la pared), quien: figura, x, y, mostrador(L), delante(g), luces, amb} */
const estacion=(g,o)=>{const L=new _Lam(EST_W,EST_H);o.pared(L);const[c,x]=cv2(EST_W,EST_H);if(o.fuera)o.fuera(x);x.drawImage(L.fin(),0,0);if(o.luego)o.luego(x);
 _pisa(x,o.quien,o.x,o.y,{so:0,fl:o.fl});const M=new _Lam(EST_W,EST_H);M.selip(o.x,200,60,12,.7);o.mostrador(M);x.drawImage(M.fin(),0,0);if(o.delante)o.delante(x);
 const f=alumbra(c,EST_W,EST_H,o.luces,o.amb??.42,o.lz);g.drawImage(f,0,0);if(o.brillo)o.brillo(g)};
const K_EST=4.1,YP=282;/* escala del tendero y dónde pisa, detrás del mostrador */

/* ---------- Cinturón: el taller de Marga ---------- */
const MARGA=()=>{const B='#b8303a',P=sinPieza(RE(PER_OPERADORA(0),{'#b8b0a0':'#c87a34','#5a5a4a':'#5a3a24','#4a3020':'#8a3a22','#6a4a30':'#b85a34'}),'cascos');
 return SOB([...P,['p',[14,5.2,14.6,2.6,17.4,1.2,20.4,2,21.3,4.6,18,4.2],B,{m:'tela',g:'pan',s:.8}],['p',[14.4,4.6,12,5.4,11.4,8.4,13.2,7],B,{m:'tela',g:'nudo',s:.6}],pxl(15.4,2.8,18.6,1.9,'#e8606a',.9),['r',18,2.6,.6,.6,'#ffe0d8',{n:1,t:1}],['r',16.2,2.9,.6,.6,'#ffe0d8',{n:1,t:1}],
  ['l',14.2,4.6,21.4,4.9,.9,'#3a2618',{g:'cinta'}],['e',17.6,4.5,1.55,1.3,'#c9a227',{g:'g1'}],['e',20.3,4.6,1.2,1.25,'#c9a227',{g:'g2'}],['e',17.6,4.5,1,.8,'#7de8ff',P2],['e',20.4,4.6,.75,.8,'#7de8ff',P2],pxr(17.1,4,.5,.4,'#ffffff',1)])};
LAMINAS.est_ojorojo={w:EST_W,h:EST_H,pelis:['a2'],dib(g,A){const m=_cha('#3a3634',{pw:58,ph:52,s:3,rem:2,oxi:.85}),V=[62,112,36];
 estacion(g,{quien:_fig(MARGA(),FIG2[0],FIG2[1],K_EST,FIG2[2]),x:150,y:YP,
  fuera(x){recorta(x,q=>q.arc(V[0],V[1],V[2],0,7),()=>{CINE.pintaCielo(x,'kessa',150,20);x.drawImage(A.cinturon.im,-250,20);x.drawImage(A.cinturon.im,-150,-20)})},
  pared(L){L.rect(0,0,EST_W,EST_H,(X,Y,i,j)=>Math.hypot(X-V[0],Y-V[1])<V[2]?null:m(X,Y,i,j));L.sdeg(0,0,EST_W,70,'arr',1);
   /* tuberías del techo, con sus abrazaderas, y la cadena con el gancho */
   L.piezas([['r',0,18,EST_W,9,'#4a4640',{rr:0}],['r',0,31,EST_W,5,'#6a3e26',{rr:0}],..._rep(5,i=>['r',22+i*52,16,5,13,'#2c2a2c']),['r',196,0,2.4,64,'#5a5e68',{rr:0}],...DT([['r',0,19,EST_W,1.2,'#8a857a',1],['r',0,32,EST_W,.7,'#a86a44',1],..._rep(10,i=>['r',196,3+i*6,2.4,1.4,'#22242a',0])]),
    ['l',197,64,197,70,3,'#5a5e68'],['l',197,70,203,76,3,'#5a5e68'],['l',203,76,197,82,3,'#5a5e68'],['l',197,82,191,78,2.4,'#5a5e68'],
    /* ojo de buey, con aro de latón y pernos */
    ..._rep(36,i=>{const a=i/36*6.283,b=(i+1)/36*6.283,r=V[2]+3;return['l',V[0]+Math.cos(a)*r,V[1]+Math.sin(a)*r,V[0]+Math.cos(b)*r,V[1]+Math.sin(b)*r,6,'#a8843a',{g:'aro'}]}),...DT(_rep(10,i=>{const a=i/10*6.283+.3;return['e',V[0]+Math.cos(a)*(V[2]+3),V[1]+Math.sin(a)*(V[2]+3),1.3,1.3,'#5a3e14',.3]}))]);
   /* panel de herramientas a la derecha */
   L.rect(186,92,54,74,(X,Y,i,j)=>_mad('#4a3424',{an:9,la:60,s:4})(Y,X,i,j));L.piezas([['r',184,90,58,3,'#6a6e78'],['r',184,164,58,3,'#6a6e78'],
    ['l',196,102,196,130,3,'#9aa0ac'],['e',196,100,5,5,'#9aa0ac'],['e',196,97.5,2.4,3,'#3a2c20'],['l',208,100,208,134,2,'#7a4a2a'],['r',202,96,13,7,'#8a8f9c'],['l',224,98,224,120,3,'#c8323a'],['l',224,120,224,136,2,'#9aa0ac'],['l',233,100,233,132,1.6,'#b88a3a'],['p',[229,132,237,132,235,142,231,142],'#7a808c'],
    ['e',206,150,8,8,'#7a808c'],['e',206,150,3,3,'#3a2c20'],['e',224,152,5.4,5.4,'#b8923a'],['e',224,152,2,2,'#3a2c20'],...DT([..._rep(8,i=>{const a=i/8*6.283;return['e',206+Math.cos(a)*8.4,150+Math.sin(a)*8.4,1.5,1.5,'#7a808c',.6]}),..._rep(6,i=>{const a=i/6*6.283;return['e',224+Math.cos(a)*5.8,152+Math.sin(a)*5.8,1.2,1.2,'#b8923a',.6]})])]);
   /* balda baja a la izquierda, con piezas */
   balda(L,8,188,92,'#5a4230');pon(L,'torr',24,188,1.15);pon(L,'gran',48,188,1);pon(L,'mina',72,188,1.05);L.piezas([..._U.botella(90,188,62,'#2f6b3a',.3)])},
  luego(x){letrero(x,'TALLER',148,66,30,'#ff5a3a','#ffe2c8');x.save();x.strokeStyle='#5ce1ff';x.lineWidth=1.4;x.shadowColor='#5ce1ff';x.shadowBlur=16;x.beginPath();x.moveTo(106,73);x.lineTo(190,73);x.stroke();x.restore()},
  mostrador(M){const mt=_mad('#6a4a2e',{an:10,la:70,s:8}),mf=_cha('#4a3a30',{pw:81,ph:44,s:21,rem:2,oxi:.9});M.rect(0,212,EST_W,122,(X,Y,i,j)=>Y<224?mt(Y*1.6,X,i,j,.06):mf(X,Y-224,i,j));M.sdeg(0,224,EST_W,16,'arr',1);M.sdeg(0,268,EST_W,66,'aba',1);
   /* franja de peligro */M.zona(0,236,EST_W,246,(X,Y,i,j,d,a)=>{const s=((X+Y)%14+14)%14<7;return _ra(s?'#c99a32':'#22201e')[3+((_fbm(X*.2,Y*.2)>.5)?1:0)-(Y>244?1:0)]});
   M.piezas([['r',0,211,EST_W,2,'#a87a4a',{rr:0}],['r',0,223,EST_W,2.4,'#3a2618',{rr:0}],
    /* caja registradora, monedas y un motor a medio arreglar */
    ['r',14,192,38,21,'#6a3a2a'],['r',18,186,30,8,'#4a2a20'],['r',21,188,24,5,'#1c2a22'],..._rep(8,i=>['r',19+(i%4)*8,197+(i>>2)*6,5,3.6,'#d8c8a0']),..._rep(6,i=>['e',66+i*2.4,210-i*1.7+(i%2)*2,4,1.5,'#e8b23a']),['e',78,211,4,1.5,'#e8b23a'],
    ['r',194,190,36,22,'#5a6270'],['e',194,201,7,11,'#3a404c'],['e',194,201,4,7,'#1a1c22'],['r',204,184,18,8,'#7a4a2a'],['l',226,190,236,182,3,'#8a8f9c'],...DT([['r',22,189.4,12,1,'#7dff9a',1],['r',22,191,8,1,'#7dff9a',1],..._rep(4,i=>['r',207+i*6,193,2,17,'#3a404c',.2]),['r',204,185,18,1,'#b87a4a',1]])])},
  delante(x){},
  luces:[[60,60,150,.4,[255,190,120]],[150,140,150,.8,[255,190,130]],[30,196,70,.4,[255,190,120]]],amb:.5,
  brillo(x){halo(x,148,60,86,'rgba(255,90,50,.42)');halo(x,V[0],V[1],70,'rgba(110,130,255,.16)');motas(x,EST_W,EST_H,'255,220,180',40)}})}};

/* ---------- Leviatán: el puesto de los Cantores, dentro de una mandíbula ---------- */
const SALMA=()=>SOB(sinPieza(RE([...PER_CANTOR(0),...labios2('#b0584a')],{'#4a3a5a':'#33587a','#32283e':'#1f3a54','#5a4a6a':'#40698c','#7a6a8a':'#6a94b8','#d0a07a':'#9a6446','#2a2030':'#1a2634'}),'barba','arma'));
/* costilla: arco de segmentos que se afila hacia la punta; (x,y) la base, h alto, ab cuánto se abre */
const costi=(x,y,h,ab,an,c,g,n=16)=>_rep(n,i=>{const A=a=>[x+Math.sin(a*2.2)*ab,y-h*a],[p,q]=[A(i/n),A((i+1)/n)];return['l',p[0],p[1],q[0],q[1],Math.max(1,an*(1-i/n*.6)),c,{g}]});
/* lámpara de aceite de luz azul en un frasco colgado */
const frasco=(x,y,s=1)=>[['l',x,0,x,y,.7,'#3a4048'],['r',x-4*s,y,8*s,2.6*s,'#5a4a34'],['p',[x-4*s,y+2.6*s,x+4*s,y+2.6*s,x+6*s,y+7*s,x+5*s,y+15*s,x-5*s,y+15*s,x-6*s,y+7*s],'#2a5a78'],['e',x,y+9.6*s,3.4*s,4*s,'#8fe0ff',P2],['e',x,y+10*s,1.6*s,2.4*s,'#eafaff',P2]];
LAMINAS.est_leviatan={w:EST_W,h:EST_H,pelis:['b1'],dib(g,A){const m=_pie('#2c3440',{s:5}),H='#c9c1aa',V=[10,58,112,104];
 const dentro=(X,Y)=>{const u=(X-(V[0]+V[2]/2))/(V[2]/2),t=(Y-V[1])/V[3];return t>0&&t<1&&Math.abs(u)<Math.pow(Math.sin(t*3.05+.05),.42)*.98};
 estacion(g,{quien:_fig(SALMA(),36,CH2,K_EST,FIG2[2]),x:154,y:YP,
  fuera(x){CINE.pintaCielo(x,'eco',60,10);estrellas(x,0,40,130,130,50);const l=A.levUno.im;x.save();x.translate(4,92);x.scale(.3,.3);x.drawImage(l,0,0);x.restore();x.save();x.translate(56,74);x.scale(.13,.13);x.drawImage(l,0,0);x.restore();halo(x,60,100,70,'rgba(120,190,255,.25)')},
  pared(L){L.rect(0,0,EST_W,EST_H,(X,Y,i,j)=>dentro(X,Y)?null:m(X,Y,i,j,-.04));L.sdeg(0,0,EST_W,90,'arr',1);
   /* las costillas que sostienen el techo y los dientes que asoman por arriba */
   for(const[x,h,ab,an,c]of[[236,250,-46,13,'#a8a08c'],[118,250,26,11,'#9a927e'],[4,262,30,14,H],[250,280,-20,15,H]])L.piezas([...costi(x,232,h,ab,an,c,'c'+x),...DT(_rep(9,k=>['l',x+Math.sin((k+1)/10*2.2)*ab-an*.3,232-h*(k+1)/10,x+Math.sin((k+1)/10*2.2)*ab+an*.24,234-h*(k+1)/10,.7,'#6a6252',.3]))]);
   L.piezas([['p',[0,0,EST_W,0,EST_W,10,0,12],'#6a5a5c'],..._rep(9,i=>['p',[6+i*28,8,26+i*28,7,17+i*28+(i%2)*2,30+(i%3)*7],i%2?H:'#b6ad96',{g:'d'+i}]),...DT(_rep(9,i=>['l',13+i*28,11,15.5+i*28,22+(i%3)*5,.8,'#f2ecd8',1]))]);
   L.piezas([...frasco(204,60,1.15),...frasco(128,44,.8)]);
   /* balda de hueso, con ofrendas y arpones rotos */
   balda(L,176,122,62,'#8a816c');balda(L,10,190,98,'#8a816c');pon(L,'agui',190,122,.9);pon(L,'glif',212,122,1);pon(L,'lati',230,122,.8);
   pon(L,'arpo',30,190,1.2);pon(L,'larv',58,190,.9);pon(L,'dard',84,190,1);
   /* cuerda con conchas y runas */
   L.piezas([..._rep(10,i=>['l',178+i*6,146+Math.sin(i/9*3.14)*10,184+i*6,146+Math.sin((i+1)/9*3.14)*10,.8,'#7a6a4a']),..._rep(5,i=>['p',[182+i*12,150+Math.sin((i*2+1)/9*3.14)*10,188+i*12,150+Math.sin((i*2+1)/9*3.14)*10,185+i*12,160+Math.sin((i*2+1)/9*3.14)*10],i%2?'#c8a040':'#8fb4c8'])])},
  mostrador(M){const mt=_lis('#cfc7b0',{gr:.35,s:3}),mf=_tel('#33456a',{s:4,pl:.24});M.rect(0,212,EST_W,122,(X,Y,i,j)=>Y<225?mt(X*.6,Y*2,i,j,.04):mf(X,Y,i,j));M.sdeg(0,225,EST_W,18,'arr',1);M.sdeg(0,262,EST_W,72,'aba',1);
   /* el paño del altar: greca dorada y la runa del canto */
   M.piezas([['r',0,211,EST_W,2,'#efe8d2',{rr:0}],['r',0,224,EST_W,2.4,'#7a705a',{rr:0}],['r',0,238,EST_W,1.6,'#c8a040',{rr:0}],['r',0,258,EST_W,1.6,'#c8a040',{rr:0}],..._rep(16,i=>['p',[4+i*16,248,10+i*16,243,16+i*16,248,10+i*16,253],i%2?'#c8a040':'#7ab0d0']),
    ..._rep(18,i=>['p',[i*14,300,i*14+14,300,i*14+7,312],'#c8a040']),
    /* velas de sebo, cuenco con mineral brillante, y un códice abierto */
    ..._rep(3,i=>['r',16+i*11,196-i%2*6,6,17+i%2*6,'#d8d0b4']),..._rep(3,i=>['e',19+i*11,192.5-i%2*6,1.5,3,'#8fe0ff',P2]),
    ['p',[60,204,88,204,83,213,65,213],'#6a5a44'],['p',[64,204,68,194,72,204],'#7de8ff'],['p',[70,204,76,190,80,204],'#a8f0ff'],['p',[77,204,82,197,85,204],'#7de8ff'],
    ['p',[194,204,213,207,232,204,232,211,213,214,194,211],'#e6dcc0'],['l',213,206,213,214,.8,'#8a7a5a'],...DT([..._rep(3,i=>['l',198,205.6+i*2,210,207.4+i*2,.6,'#6a5a44',.3]),..._rep(3,i=>['l',216,207.4+i*2,228,205.6+i*2,.6,'#6a5a44',.3])])])},
  luces:[[204,72,130,.8,[140,220,255]],[128,56,120,.5,[140,220,255]],[150,160,120,.55,[170,220,255]],[30,190,80,.55,[140,220,255]]],amb:.46,
  brillo(x){halo(x,204,72,60,'rgba(130,215,255,.5)');halo(x,128,53,44,'rgba(130,215,255,.4)');halo(x,30,188,46,'rgba(130,215,255,.35)');halo(x,74,200,30,'rgba(120,230,255,.3)');motas(x,EST_W,EST_H,'170,220,255',46)}})}};

/* ---------- Enjambre: el refugio de la cuarentena ---------- */
const DOVO=()=>SOB(sinPieza(RE(PER_GASERO(0),{'#9a6a2a':'#7c8c72','#6a4620':'#56644e','#c8984a':'#b4c4a4'}),'arma','espalda').concat([['r',8.2,14.2,4,2.4,'#c8323a',{g:'braz',rr:.2}],pxr(9.6,14.6,1.2,1.6,'#f0e8e0',1)]));
LAMINAS.est_enjambre={w:EST_W,h:EST_H,pelis:['c1'],dib(g,A){const lona=_tel('#8a7a56',{s:7,pl:.13}),pl=_lis('#6a7468',{gr:.5,s:2}),V=[14,66,92,92];
 estacion(g,{quien:_fig(DOVO(),FIG2[0],FIG2[1],K_EST,FIG2[2]),x:156,y:YP,
  /* detrás del plástico: la colonia al atardecer y las sombras de lo que ronda fuera */
  fuera(x){x.save();x.translate(-250,30);x.drawImage(A.colonia.im,0,0);x.restore();x.fillStyle='rgba(20,8,30,.8)';for(const[X,Y,r]of[[44,140,9],[78,146,6.5],[62,128,4]]){x.beginPath();x.ellipse(X,Y,r*1.2,r*.8,0,0,7);x.fill();x.lineWidth=.9;x.strokeStyle='rgba(20,8,30,.85)';for(let i=0;i<6;i++){const s=i<3?-1:1,k=i%3;x.beginPath();x.moveTo(X+s*r*.8,Y);x.lineTo(X+s*r*(1.6+k*.2),Y-r*.7+k*r*.3);x.lineTo(X+s*r*(1.9+k*.2),Y+r*.9);x.stroke()}}
   x.fillStyle='rgba(190,205,190,.26)';x.fillRect(V[0],V[1],V[2],V[3]);x.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<5;i++)x.fillRect(V[0]+8+i*19,V[1],3+i%2*3,V[3])},
  pared(L){L.rect(0,0,EST_W,EST_H,(X,Y,i,j)=>X>V[0]&&X<V[0]+V[2]&&Y>V[1]&&Y<V[1]+V[3]?null:X>172&&Y>54&&Y<180?pl(X,Y,i,j,Math.sin(X*.5)*.08-.04):lona(X,Y,i,j,-.06));L.sdeg(0,0,EST_W,80,'arr',1);
   /* armazón de tubos, ventana de plástico cosida con cinta y cables */
   L.piezas([['l',0,40,EST_W/2,16,3.4,'#7a7e74'],['l',EST_W/2,16,EST_W,40,3.4,'#7a7e74'],['r',118,18,4.4,196,'#7a7e74'],['r',V[0]-4,V[1]-4,V[2]+8,5,'#c9a23a',{rr:0}],['r',V[0]-4,V[1]+V[3]-1,V[2]+8,5,'#c9a23a',{rr:0}],['r',V[0]-4,V[1]-4,5,V[3]+8,'#c9a23a',{rr:0}],['r',V[0]+V[2]-1,V[1]-4,5,V[3]+8,'#c9a23a',{rr:0}],
    ...DT([..._rep(7,i=>['l',V[0]+i*14,V[1]-4,V[0]+6+i*14,V[1]+1,1.6,'#2a261c',.2]),..._rep(7,i=>['l',V[0]+i*14,V[1]+V[3]-1,V[0]+6+i*14,V[1]+V[3]+4,1.6,'#2a261c',.2])]),
    ..._rep(12,i=>['l',i*20,52+Math.sin(i*1.1)*4,20+i*20,52+Math.sin((i+1)*1.1)*4,.9,'#22221c']),
    /* bombilla de ámbar en su jaula */
    ['l',156,16,156,46,.9,'#22221c'],['r',151,46,10,5,'#3a3a34'],['e',156,57,5.4,6.4,'#ffb648',P2],['e',156,57,2.6,3.6,'#fff0c0',P2],...DT([['l',149,51,149,62,.8,'#3a3a34',.3],['l',163,51,163,62,.8,'#3a3a34',.3],['l',149,62,163,62,.8,'#3a3a34',.3]]),
    /* cartel de peligro: triángulo con tres esporas */
    ['p',[207,60,236,108,178,108],'#d8a828'],['p',[207,69,228,103,186,103],'#1c1a14'],...[[207,83],[199,96],[215,96]].map(([x,y])=>['e',x,y,5,5,'#d8a828']),...[[207,83],[199,96],[215,96]].map(([x,y])=>['e',x,y,2.4,2.4,'#1c1a14'])]);
   balda(L,176,142,62,'#6a6e68');balda(L,8,190,104,'#6a6e68');pon(L,'larv',190,142,1);pon(L,'polv',212,142,1);pon(L,'esti',230,142,1);pon(L,'vapo',28,190,1.1);pon(L,'iman',54,190,1);
   /* tarros: una larva en formol que aún brilla */
   L.piezas([['r',74,168,18,22,'#3a5a4a',{rr:2}],['r',73,165,20,4,'#8a8e88'],['e',83,180,5,6.4,'#8aff9a',P2],['e',83,178,2,2,'#eaffea',P2],['l',80,186,77,188,.8,'#8aff9a',P2],['l',86,186,89,188,.8,'#8aff9a',P2],['r',97,174,12,16,'#c8ccc0',{rr:1.4}],['r',97,170,12,4,'#c8323a'],['r',101,178,4,8,'#c8323a',{n:1,t:.6}],['r',99,180,8,4,'#c8323a',{n:1,t:.6}]])},
  mostrador(M){const mt=_cha('#6a7264',{pw:122,ph:30,s:9,oxi:.4}),cj=_mad('#7a6038',{an:12,la:80,s:6});M.rect(0,212,EST_W,122,(X,Y,i,j)=>Y<224?mt(X,Y,i,j,.06):cj(Y,X,i,j,-.02));M.sdeg(0,224,EST_W,16,'arr',1);M.sdeg(0,264,EST_W,70,'aba',1);
   M.piezas([['r',0,211,EST_W,2,'#a8b0a0',{rr:0}],['r',0,223,EST_W,2.4,'#2a2e28',{rr:0}],..._rep(3,i=>['r',-2+i*82,226,5,108,'#4a3a22',{rr:0}]),
    /* cinta de cuarentena, clavada de lado a lado */
    ..._rep(6,i=>['p',[i*42,246+Math.sin(i)*2,i*42+42,246+Math.sin(i+1)*2,i*42+42,255+Math.sin(i+1)*2,i*42,255+Math.sin(i)*2],'#d8b02a',{g:'cinta'}]),...DT(_rep(14,i=>['p',[i*18+4,246+Math.sin(i*.43)*2,i*18+11,246+Math.sin(i*.43)*2,i*18+7,255+Math.sin(i*.43)*2,i*18,255+Math.sin(i*.43)*2],'#1c1a14',.1])),
    /* radio de campaña, latas de ración y botiquín */
    ['r',12,190,40,22,'#4a5648'],['r',16,194,15,13,'#22281f'],['r',35,194,13,5,'#1c2a22'],['e',38,205,2.6,2.6,'#c8ccc0'],['e',45,205,2.6,2.6,'#c8ccc0'],['l',48,190,58,166,.9,'#8a9080'],...DT([['r',36,195.4,9,1,'#ffb648',1],..._rep(4,i=>['r',17,196+i*3,13,1,'#6a7664',.8])]),
    ['r',62,200,11,12,'#a8a898'],['r',62,203,11,5,'#7a3a2a'],['r',75,200,11,12,'#a8a898'],['r',75,203,11,5,'#3a5a7a'],['r',68,189,11,11,'#a8a898'],['r',68,192,11,5,'#7a6a2a'],['r',198,194,34,18,'#d8d8cc',{rr:2}],['r',212,197,6,12,'#c8323a'],['r',209,200,12,6,'#c8323a'],['r',208,191,14,3,'#8a8e88']])},
  luces:[[156,60,170,.95,[255,190,90]],[60,110,90,.3,[255,170,110]],[83,178,50,.4,[150,255,170]]],amb:.42,
  brillo(x){halo(x,156,58,90,'rgba(255,180,80,.5)');halo(x,83,180,30,'rgba(130,255,150,.4)');halo(x,60,112,70,'rgba(255,140,80,.16)');motas(x,EST_W,EST_H,'255,215,150',60)}})}};

/* ---------- Velo: el taller de los Talladores ---------- */
/* cristal tallado: aguja de tres caras. inc: inclinación */
const aguja=(x,y,w,h,inc=0,c='#8fc8f0')=>[['p',[x-w/2,y,x-w*.36+inc*.7,y-h*.72,x+inc,y-h,x+w*.1+inc*.7,y-h*.66,x+w*.08,y],_to(c,.06)],['p',[x+w*.08,y,x+w*.1+inc*.7,y-h*.66,x+inc,y-h,x+w*.4+inc*.7,y-h*.7,x+w/2,y],_to(c,-.12)],...DT([['l',x-w*.3,y-h*.08,x-w*.2+inc*.7,y-h*.66,.8,'#f4fbff',1],['l',x-w*.02+inc*.5,y-h*.4,x+inc*.9,y-h*.92,.6,'#f4fbff',1]])];
const ILO=()=>SOB([...sinPieza(RE(PER_CIENTIFICO(0),{'#a8b0ba':'#c8c0b0','#7a828e':'#8a7a6a','#e0b49a':'#c89a7a'}),'gorra','arma','espalda','gafas'),
 /* pelo blanco recogido y media cara de cristal */
 ['p',[13.4,4.4,14.4,1.8,17.4,.8,20.4,1.8,21,4.2,18,3.4,15.6,4.6,15,8.8,13.4,8.4],'#e8e4dc',{m:'cuero',g:'pelo',s:.8}],['e',12.9,7.4,1.7,1.9,'#d8d4cc',{g:'cola'}],
 ['p',[17.9,3.6,20.8,4,21.1,8.6,19.8,11.2,18.4,11,18.9,7.4],'#7ac8f0',{g:'cri1'}],['p',[19.4,3.9,20.8,4,21.1,8.6,20,9.4],'#4a90c8',{g:'cri2'}],['e',19.95,6.95,.7,.8,'#ffffff',P2],pxl(18.4,4.2,18.9,7.4,'#eafaff',1),pxl(19,10.6,20.6,8.8,'#eafaff',.9)]);
LAMINAS.est_velo={w:EST_W,h:EST_H,pelis:['d1'],dib(g,A){const m=_pie('#7d93b8',{s:8,e:1.2}),V=[14,54,92,112];
 const hex=(X,Y)=>{const u=Math.abs(X-(V[0]+V[2]/2))/(V[2]/2),t=(Y-V[1])/V[3];return t>0&&t<1&&u<Math.min(1,.5+Math.min(t,1-t)*2.2)};
 estacion(g,{quien:_fig(ILO(),FIG2[0]+6,FIG2[1],K_EST,FIG2[2]),x:152,y:YP,
  fuera(x){x.drawImage(A.bos1.im,-270,-24);halo(x,60,90,80,'rgba(255,255,255,.35)')},
  pared(L){L.rect(0,0,EST_W,EST_H,(X,Y,i,j)=>{if(hex(X,Y))return null;/* sillares tallados en facetas */const fy=Math.floor(Y/34),fx=Math.floor((X+(fy%2)*30)/60),u=((X+(fy%2)*30)%60)/60,v=(Y%34)/34;let e=(_h2(fx,fy)-.5)*.14+(u+v<.9?.05:-.06);if(u<.02||v<.03)e=-.3;else if(u<.05||v<.07)e+=.12;return m(X,Y,i,j,e-.1)});L.sdeg(0,0,EST_W,70,'arr',.9);
   /* marco de la ventana y agujas de cristal que cuelgan del techo */
   const cx=V[0]+V[2]/2,hw=V[2]/2,p=[cx-hw*.5,V[1],cx+hw*.5,V[1],cx+hw,V[1]+V[3]*.23,cx+hw,V[1]+V[3]*.77,cx+hw*.5,V[1]+V[3],cx-hw*.5,V[1]+V[3],cx-hw,V[1]+V[3]*.77,cx-hw,V[1]+V[3]*.23];
   L.piezas([..._rep(8,i=>['l',p[i*2],p[i*2+1],p[(i*2+2)%16],p[(i*2+3)%16],5,'#d8e2f0',{g:'m'}]),...DT(_rep(8,i=>['l',p[i*2],p[i*2+1],p[(i*2+2)%16],p[(i*2+3)%16],.8,'#5a78a8',.3]))]);
   for(const[x,h,w,c]of[[124,46,12,'#9ab8f0'],[140,30,9,'#b8a8f0'],[182,54,13,'#8fc8f0'],[199,36,10,'#a8b4f4'],[226,62,14,'#9ab8f0'],[8,40,11,'#a8b4f4']])L.piezas(aguja(x,0,w,-h,1,c));
   balda(L,176,112,62,'#c8d4e4');balda(L,176,164,62,'#c8d4e4');balda(L,8,194,100,'#c8d4e4');pon(L,'pris',190,112,1);pon(L,'esqu',210,112,1);pon(L,'espj',229,112,1);pon(L,'luz',192,164,1);pon(L,'cetro',216,164,1);
   L.piezas([...aguja(24,194,11,30,-2),...aguja(38,194,14,42,1,'#a8a8f4'),...aguja(54,194,10,24,2),['r',72,180,26,14,'#a8927a'],...aguja(80,181,6,12,0,'#c8b0f4'),...aguja(89,181,7,16,1)])},
  mostrador(M){const mt=_lis('#dfe6f0',{gr:.3,s:5}),mf=_pie('#8a9cbc',{s:3});M.rect(0,212,EST_W,122,(X,Y,i,j)=>{if(Y<224)return mt(X,Y*2,i,j,.03);const u=(X%49)/49,e=u<.03?-.3:u<.07?.14:u>.96?-.14:0;return mf(X,Y,i,j,e)});M.sdeg(0,224,EST_W,16,'arr',.9);M.sdeg(0,264,EST_W,70,'aba',1);
   M.piezas([['r',0,211,EST_W,2,'#ffffff',{rr:0}],['r',0,223,EST_W,2.4,'#5a6c90',{rr:0}],..._rep(5,i=>['p',[12+i*49,262,24.5+i*49,240,37+i*49,262,24.5+i*49,284],i%2?'#8fb4e8':'#a8a4ec',{g:'r'+i}]),...DT(_rep(5,i=>['l',24.5+i*49,240,24.5+i*49,284,.7,'#eaf4ff',1])),
    /* muela de tallar, lupa de brazo y gemas recién cortadas */
    ['r',14,204,40,9,'#7a5a3e'],['e',34,195,14,14,'#9aa0aa'],['e',34,195,4,4,'#5a3e28'],['l',34,195,50,184,2,'#5a3e28'],['e',51,183,2.4,2.4,'#c89a4a'],['l',206,212,206,184,2,'#c9a24a'],['l',206,184,222,174,2,'#c9a24a'],['e',228,178,9,9,'#c9a24a'],['e',228,178,6.8,6.8,'#cfeeff'],['r',199,209,14,4,'#c9a24a'],
    ['p',[70,212,66,206,72,201,78,206,74,212],'#7de8ff'],['p',[86,212,83,207,88,203,93,207,90,212],'#d0a8ff'],['p',[218,212,215,206,220,202,225,206,222,212],'#a8ffd8'],...DT([['l',72,201,72,212,.6,'#ffffff',1],['l',88,203,88,212,.6,'#ffffff',1],['l',225,174,230,172,1,'#ffffff',1],..._rep(8,i=>['e',34+Math.cos(i*.785)*11,195+Math.sin(i*.785)*11,.8,.8,'#6a707a',.3])])])},
  luces:[[60,100,200,.6,[200,230,255]],[170,90,170,.55,[210,230,255]],[160,170,110,.4,[255,240,220]]],amb:.62,
  brillo(x){halo(x,60,104,110,'rgba(190,220,255,.24)');/* el rayo de la ventana, partido en colores por el prisma */suma(x,()=>{const c=['255,120,120','255,210,120','130,255,160','120,200,255','180,130,255'];for(let i=0;i<5;i++){x.fillStyle=`rgba(${c[i]},.09)`;x.beginPath();x.moveTo(190,101);x.lineTo(104+i*10,212);x.lineTo(112+i*10,212);x.fill()}x.fillStyle='rgba(230,240,255,.12)';x.beginPath();x.moveTo(100,84);x.lineTo(100,92);x.lineTo(190,101);x.fill()});motas(x,EST_W,EST_H,'235,245,255',60)}})}};

/* ---------- Arca: el depósito precursor ---------- */
const CUSTODIO=()=>SOB(RE(PER_GUARDIANP(0),{[K1]:'#5a4420',[K2]:'#7a5e2c',[K3]:'#a8843c',[K4]:'#c8a452',[KO]:'#e8e2d0',[KO2]:'#b8b09a',[KO3]:'#fffaf0'}),.9);
LAMINAS.est_arca={w:EST_W,h:EST_H,pelis:['e2'],dib(g,A){
 estacion(g,{quien:_fig(CUSTODIO(),64,62,2.35,{ax:32,ay:61,an:20}),x:140,y:266,
  pared(L){L.img(A.sala.im,-26,-20);const m=_pie('#1a1a22',{s:4});L.rect(0,212,EST_W,122,(X,Y,i,j)=>m(X,Y,i,j));L.sdeg(0,0,EST_W,40,'arr',1);
   /* la hornacina de luz que hay detrás del autómata, donde estaba la puerta */
   L.rect(102,0,78,214,(X,Y,i,j)=>{const u=Math.abs(X-141)/39,f=_fbm(X*.06,Y*.03);return _ra('#3a2e18')[Math.max(0,Math.min(7,Math.round(2.4-u*2.6+f*2.2)))]});
   L.piezas([['r',98,0,5,214,'#b8923a',{rr:0}],['r',179,0,5,214,'#b8923a',{rr:0}],..._rep(9,i=>['r',99.4,8+i*24,2.2,12,'#fff0b8',P2]),..._rep(9,i=>['r',180.4,8+i*24,2.2,12,'#fff0b8',P2]),..._rep(3,i=>['l',141-26+i*4,60+i*10,141+26-i*4,60+i*10,.9,'#e8c060',P2]),..._rep(28,i=>{const a=i/28*6.283,b=(i+1)/28*6.283;return['l',141+Math.cos(a)*30,52+Math.sin(a)*30,141+Math.cos(b)*30,52+Math.sin(b)*30,2.4,'#c8a040',{g:'an'}]}),..._rep(8,i=>{const a=i/8*6.283;return['l',141+Math.cos(a)*22,52+Math.sin(a)*22,141+Math.cos(a)*28,52+Math.sin(a)*28,1.4,'#ffe9a8',P2]})]);
   /* repisas que flotan: losas de obsidiana sin sujetar, con lo que se vende encima */
   for(const[x,y,w]of[[8,96,76],[8,152,76],[192,96,46],[192,152,46]]){L.sdeg(x,y+5,w,16,'arr',.9);L.piezas([['p',[x,y,x+w,y,x+w-4,y+5,x+4,y+5],'#2c2a34'],...DT([['r',x+1,y,w-2,.8,'#e8c060',1],['r',x+w*.3,y+3,w*.4,.8,'#ffe9a8',1]])])}
   pon(L,'puls',26,92,1);pon(L,'haz',62,92,1);pon(L,'esc',26,148,1);pon(L,'luz',62,148,1);pon(L,'sing',214,92,1);pon(L,'glif',214,148,1)},
  mostrador(M){const mt=_lis('#2c2a34',{gr:.3,s:2}),mf=_pie('#201e28',{s:9});M.rect(0,212,EST_W,122,(X,Y,i,j)=>Y<224?mt(X,Y*2,i,j,.08):mf(X,Y,i,j));M.sdeg(0,224,EST_W,14,'arr',.9);M.sdeg(0,268,EST_W,66,'aba',1);
   M.piezas([['r',0,211,EST_W,2,'#e8c060',{rr:0}],['r',0,223,EST_W,1.6,'#8a6a2a',{rr:0}],..._rep(7,i=>['r',6+i*35,234,28,40,'#2a2834',{rr:.6}]),..._rep(7,i=>({0:['e',20+i*35,254,7,7,'#c8a040'],1:['p',[20+i*35,244,29+i*35,262,11+i*35,262],'#c8a040'],2:['r',13+i*35,247,14,14,'#c8a040']})[i%3]),..._rep(7,i=>['e',20+i*35,i%3===1?256:254,3.4,3.4,'#15141c']),..._rep(7,i=>['e',20+i*35,i%3===1?256:254,1.5,1.5,'#7de8ff',P2]),
    /* balanza de luz y lingotes */
    ['l',34,212,34,186,2,'#c8a040'],['l',18,188,50,184,1.8,'#c8a040'],['p',[12,198,24,198,21,203,15,203],'#e8c060'],['p',[44,195,56,195,53,200,47,200],'#e8c060'],['l',18,188,12,198,.6,'#c8a040'],['l',18,188,24,198,.6,'#c8a040'],['l',50,184,44,195,.6,'#c8a040'],['l',50,184,56,195,.6,'#c8a040'],['e',18,195,2.6,2.6,'#7de8ff',P2],['e',50,192,1.8,1.8,'#fff0b8',P2],['r',28,209,12,4,'#8a6a2a'],
    ['p',[200,212,203,205,215,205,218,212],'#e8c060'],['p',[219,212,222,205,234,205,237,212],'#e8c060'],['p',[209,205,212,198,224,198,227,205],'#ffe08a']])},
  luces:[[141,60,180,.8,[255,220,140]],[141,150,120,.6,[255,225,160]],[34,190,70,.4,[160,230,255]]],amb:.5,
  brillo(x){halo(x,141,52,100,'rgba(255,205,110,.42)');halo(x,18,195,26,'rgba(120,225,255,.35)');for(const[X,Y]of[[26,86],[62,86],[26,142],[62,142],[214,86],[214,142]])halo(x,X,Y,24,'rgba(255,220,140,.2)');motas(x,EST_W,EST_H,'255,225,150',54)}})}};

/* ---------- el mercado negro: el fondo de un contenedor, con todo colgado y nada etiquetado ---------- */
const MUDO=()=>SOB(sinPieza(RE([...PER_CANTOR(0),['e',17.8,6.9,1.3,1.2,'#22242c',{g:'oj'}],['e',17.8,6.9,.85,.8,'#ff4a5a',P2],['e',20,6.9,.7,.8,'#ff4a5a',P2],['p',[16,8.4,21,8.2,20.6,11,17,11.6,15.6,10.4],'#4a3a2a',{m:'tela',g:'panuelo'}]],{'#4a3a5a':'#3a3630','#32283e':'#262420','#5a4a6a':'#46403a','#7a6a8a':'#6e665a','#c8a040':'#5a4a34','#e8c860':'#4a3e2c','#ffe3a0':'#5a5a60'}),'arma','barba'));
LAMINAS.est_negro={w:EST_W,h:EST_H,pelis:['a2'],dib(g){const m=_cha('#33303c',{pw:30,ph:150,s:23,rem:1,oxi:.7});
 estacion(g,{quien:_fig(MUDO(),36,CH2,K_EST,FIG2[2]),x:134,y:YP,
  pared(L){L.rect(0,0,EST_W,EST_H,(X,Y,i,j)=>m(X,Y,i,j,Math.sin(X*.42)*.07));L.sdeg(0,0,EST_W,80,'arr',1);
   /* cortina de cadenas y una bombilla roja */
   L.piezas([['r',0,34,EST_W,4,'#5a5e68',{rr:0}],..._rep(7,i=>_rep(9,k=>['r',10+i*37+(k%2)*.8,40+k*5,1.8,3.8,'#5a5e68'])),['l',134,0,134,50,.9,'#1a1a1e'],['r',129,50,10,5,'#2a2a30'],['e',134,61,5,6,'#ff4a4a',P2],['e',134,61,2.4,3.4,'#ffd8d0',P2],
    /* carteles arrancados */
    ['p',[18,84,48,82,50,124,20,126],'#b8a880'],['p',[24,90,43,89,44,108,25,109],'#6a3a2a'],['p',[196,78,226,80,224,116,194,113],'#b8a880'],...DT([..._rep(3,i=>['l',24,113+i*3.4,44,112+i*3.4,1,'#4a3a2a',.2]),..._rep(6,i=>['l',198,85+i*4.4,222-(i%3)*5,86.4+i*4.4,1,'#4a3a2a',.2])]),['l',199,82,222,112,2,'#a8283a'],['l',222,84,199,110,2,'#a8283a']]);
   balda(L,8,160,82,'#4a3a30');balda(L,180,146,58,'#4a3a30');pon(L,'cuch',28,160,1.1);pon(L,'vapo',56,160,1);pon(L,'gran',80,160,1);pon(L,'hach',194,146,1);pon(L,'polv',220,146,1);
   L.piezas([..._U.caja(24,212,60,.62,'#4a3a2a'),..._U.caja(58,212,60,.5,'#5a4634'),..._U.barril(222,212,60,'#3a2c24')])},
  mostrador(M){const mt=_mad('#4a3a30',{an:11,la:60,s:12}),mf=_tel('#3a1c26',{s:9,pl:.2});M.rect(0,212,EST_W,122,(X,Y,i,j)=>Y<224?mt(Y*1.6,X,i,j):mf(X,Y,i,j));M.sdeg(0,224,EST_W,18,'arr',1);M.sdeg(0,262,EST_W,72,'aba',1);
   M.piezas([['r',0,211,EST_W,2,'#7a5e4a',{rr:0}],['r',0,223,EST_W,2.4,'#1c1410',{rr:0}],..._rep(20,i=>['l',6+i*12.4,226,6+i*12.4,236,1.4,'#8a6a2a']),
    /* maletín abierto con gemas, fajos y una pistola sin número */
    ['r',28,196,52,17,'#22242c',{rr:1}],['r',31,199,46,11,'#5a1c2a'],..._rep(4,i=>['p',[36+i*11,201,40+i*11,204,36+i*11,208,32+i*11,204],['#7de8ff','#d0a8ff','#a8ffd8','#ffd06a'][i]]),['p',[28,196,80,196,76,180,32,180],'#2c2f38'],['r',170,204,18,8,'#6a8a6a'],['r',172,199,18,6,'#7a9a7a'],['r',176,204,4,8,'#d8d0b0'],['r',198,207,22,3.4,'#4a4e58'],['p',[198,207,206,207,204,213,199,213],'#3a2c24']])},
  luces:[[134,62,170,.85,[255,120,100]],[54,190,70,.35,[200,180,255]]],amb:.46,
  brillo(x){halo(x,134,62,100,'rgba(255,80,70,.42)');halo(x,54,203,30,'rgba(190,170,255,.22)');motas(x,EST_W,EST_H,'255,190,180',40)}})}};

/* ================= EVENTOS =================
   Se componen en coordenadas de película (640×278) y se recorta un cuadro de EV_W×EV_H: v(x,y) mueve el encuadre. */
const cuadro=(g,x,y,fn)=>{g.save();g.translate(-x,-y);fn();g.restore()};
const cielo2=(g,id,sx=0,sy=0)=>{CINE.pintaCielo(g,id,sx,sy);estrellas(g,0,0,640,278,260,id.length)};
const persona=(P,k,o)=>_fig(SOB(P),FIG2[0]+8,CH2+4,k,o||FIG2[2]);
const giro=(g,im,x,y,a,s=1)=>{g.save();g.translate(_sn(x),_sn(y));g.rotate(a);g.scale(s,s);g.drawImage(im,-im.width/2,-im.height/2);g.restore()};
const restos=(g,n,x,y,w,h,c=['#8a97a6','#424d5c','#2e3642'],s=1)=>{for(let i=0;i<n;i++){const r=1+_h2(i,s)*4.4;g.save();g.translate(_sn(x+_h2(i,s+1)*w),_sn(y+_h2(i,s+2)*h));g.rotate(_h2(i,s+3)*6.28);g.fillStyle=c[(_h2(i,s+4)*c.length)|0];g.fillRect(-r,-r*.45,r*2,r*.9);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(-r,-r*.45,r*2,.5);g.restore()}};
const derecha=(im,izq)=>{const[c,x]=cv2(im.height,im.width);if(izq){x.translate(0,im.width);x.rotate(-Math.PI/2)}else{x.translate(im.height,0);x.rotate(Math.PI/2)}x.drawImage(im,0,0);return c};
const curtida=(P,w,h,k,o)=>CINE.curte(raster(Math.ceil(w*k),Math.ceil(h*k),SCN(P,k)),{tipo:'chapa',pw:15,ph:8.5,s:4,...o});
const pirata=(v,k,quita=['arma'])=>{const M=[{},{'#c8324e':'#2a6a8a','#a8283e':'#1e4e6a','#7a5034':'#4a4a5a'},{'#c8324e':'#3a7a4a','#a8283e':'#2a5a36','#d49a6a':'#a8704a','#3a2418':'#1a1210','#7a5034':'#6a3a2a'},{'#c8324e':'#c8a040','#a8283e':'#a07a2a','#3a2418':'#8a8a90','#3a2c44':'#4a3a2a'}][v%4];return persona(RE(sinPieza(ENE_PIR(0),...quita),M),k)};

/* --- cantina: jarras en alto alrededor de la mesa --- */
LAMINAS.ev_cantina={pelis:['a1'],dib(g,A){cuadro(g,214,30,()=>{const d=A.cantina;g.drawImage(d.im,0,0);const K=Object.keys(A).filter(k=>/^pir(Baja|Alza)#/.test(k));const de=(pose,v)=>A[K.find(k=>k.startsWith(pose+'#'+v))][0];
 for(const[x,y,pose,v,fl]of[[250,196,'pirBaja',4,0],[392,198,'pirAlza',5,1],[290,206,'pirAlza',1,0],[352,206,'pirBaja',2,1]])_pisa(g,de(pose,v),x,y,{fl});if(d.mesa)g.drawImage(d.mesa,0,0);
 for(const[x,y,pose,v,fl]of[[232,236,'pirAlza',0,0],[410,238,'pirBaja',3,1]])_pisa(g,de(pose,v),x,y,{fl});
 halo(g,320,96,190,'rgba(255,180,90,.2)');penumbra(g,640,278,.42,[[320,130,230,.95],[320,90,150,.6]]);motas(g,640,278,'255,220,160',120)})}};
/* --- casino: cortinas rojas, candelabros y la rueda de la Fortuna --- */
LAMINAS.ev_casino={pelis:['a1'],dib(g,A){cuadro(g,284,20,()=>{const d=A.pedestal;g.drawImage(d.im,0,0);const X=392,Y=132,r=58,N=16,Pz=[];
 for(let i=0;i<N;i++){const a=i/N*6.283,b=(i+1)/N*6.283;Pz.push(['p',[X,Y,X+Math.cos(a)*r,Y+Math.sin(a)*r,X+Math.cos((a+b)/2)*r*1.02,Y+Math.sin((a+b)/2)*r*1.02,X+Math.cos(b)*r,Y+Math.sin(b)*r],i===0?'#2f8a4a':i%2?'#8a1c28':'#1c1a22',{g:'s'+i}])}
 Pz.push(..._rep(32,i=>{const a=i/32*6.283,b=(i+1)/32*6.283;return['l',X+Math.cos(a)*(r+4),Y+Math.sin(a)*(r+4),X+Math.cos(b)*(r+4),Y+Math.sin(b)*(r+4),7,'#8a5a26',{g:'a'}]}),..._rep(24,i=>{const a=i/24*6.283,b=(i+1)/24*6.283;return['l',X+Math.cos(a)*(r*.62),Y+Math.sin(a)*(r*.62),X+Math.cos(b)*(r*.62),Y+Math.sin(b)*(r*.62),1.4,'#c9a24a',{g:'b'}]}),['e',X,Y,13,13,'#c9a24a'],['e',X,Y,8,8,'#7a4a1c'],..._rep(4,i=>{const a=i*1.571+.4;return['l',X,Y,X+Math.cos(a)*22,Y+Math.sin(a)*22,2.6,'#e8c86a',{g:'z'}]}),['e',X,Y,4,4,'#fff0b8'],
  ..._rep(16,i=>{const a=i/16*6.283+.2;return['e',X+Math.cos(a)*(r+4),Y+Math.sin(a)*(r+4),1.6,1.6,i%2?'#ffe9a8':'#ffb648',P2]}),['p',[X-6,Y-r-13,X+6,Y-r-13,X,Y-r+4],'#e8e0d0'],['e',X+r*.8,Y+r*.42,2.6,2.6,'#ffffff']);
 g.drawImage(raster(640,300,Pz),-1,-1);const L=new _Lam(640,278),mt=_tel('#1f5a3c',{pl:.1,s:3});L.pol([270,226,514,226,540,278,244,278],(X2,Y2,i,j)=>mt(X2,Y2,i,j));L.piezas([['r',262,220,260,7,'#6a3a20',{rr:2}],..._rep(3,i=>_rep(5-i,k=>['e',318+i*18+k*.4,240-k*2.6+i*4,6,2.4,['#c8323a','#e8e0d0','#3a6a9a'][i]])),['r',430,236,13,18,'#f0ead8',{rr:1}],['r',440,238,13,18,'#f0ead8',{rr:1}],['p',[446,243,450,247,446,251,442,247],'#c8323a',{n:1}],...DT([['r',262,221,260,1,'#b87a4a',1],['l',300,262,480,262,.8,'#e8d8a0',.9]])]);L.sdeg(244,227,300,10,'arr',.9);g.drawImage(L.fin(),0,0);
 halo(g,X,Y,110,'rgba(255,190,90,.28)');penumbra(g,640,278,.5,[[X,Y,170,1],[X,240,130,.8]]);motas(g,640,278,'255,220,150',110)})}};
/* --- bodega: cajas, un farol y gente que discute --- */
LAMINAS.ev_bodega={pelis:['a1'],dib(g,A){cuadro(g,150,38,()=>{const d=A.pasillo,ys=d.suelo;g.drawImage(d.im,-300,0);g.drawImage(A.cajasP05,146,ys+3-108);const k=d.k,p=pirata(1,k),q=pirata(3,k),r=pirata(2,k,[]);_pisa(g,q,262,ys+3);_pisa(g,p,300,ys+6,{fl:1});_pisa(g,r,340,ys+2,{fl:1});
 g.drawImage(raster(80,80,_U.farol(40,6,64)),276-40,20);const[c,x]=cv2(640,278);x.drawImage(g.canvas,0,0);
 halo(g,277,44,100,'rgba(255,170,80,.34)');penumbra(g,640,278,.62,[[277,120,150,1],[277,40,70,.9],[300,230,120,.5]]);motas(g,640,278,'255,210,150',110)})}};
/* --- huevos: la bodega, invadida --- */
LAMINAS.ev_huevos={pelis:['c1'],dib(g,A){cuadro(g,216,20,()=>{const m=_cha('#2c2a30',{pw:62,ph:58,s:12,rem:2,oxi:.6}),L=new _Lam(640,278),fl=_rej('#22222a',{});L.rect(200,0,240,212,(X,Y,i,j)=>{const f=_fbm(X*.03+3,Y*.035);return f+(Y-60)*.0016>.62?_ra(f>.72?'#6a3a86':'#4a2462')[Math.max(1,Math.min(6,Math.round(1.5+_fbm(X*.12,Y*.12)*6)))]:m(X,Y,i,j)});L.rect(200,212,240,66,(X,Y,i,j)=>fl(X,40*Math.log(1+(Y-212)/20),i,j));L.sdeg(200,212,240,14,'arr',1);
 L.piezas([..._U.caja(262,222,64,1),..._U.caja(256,170,64,.7,'#8a6238'),..._U.barril(398,220,64,'#5e4028')]);
 const hu=(x,y,s,lz)=>[['e',x,y,s*.72,s,'#b87a3e',{g:'h'+x}],['e',x-s*.12,y-s*.2,s*.44,s*.6,'#d89a54',{g:'h'+x}],...(lz?[['e',x+s*.06,y+s*.08,s*.34,s*.44,'#c8ff8a',P2],['e',x+s*.06,y+s*.02,s*.14,s*.22,'#f4ffe0',P2]]:[]),...DT([['l',x-s*.4,y+s*.3,x-s*.1,y+s*.8,.7,'#6a3a1c',.2],['l',x+s*.3,y-s*.5,x+s*.5,y+s*.1,.7,'#6a3a1c',.2]])];
 L.piezas([..._rep(9,i=>['l',300+i*12,214,286+i*16+(i%3)*4,250,3,'#4a2462',{g:'ra'+i}]),...hu(316,200,20,0),...hu(372,204,18,0),...hu(344,208,26,1),...hu(306,236,17,0),...hu(388,240,19,1),...hu(346,250,20,0),...hu(276,252,14,0),...hu(420,254,14,0)]);g.drawImage(L.fin(),0,0);
 halo(g,346,210,90,'rgba(170,255,120,.34)');halo(g,390,242,50,'rgba(170,255,120,.26)');penumbra(g,640,278,.6,[[346,210,140,1],[270,170,90,.6]]);motas(g,640,278,'200,255,170',110)})}};
/* --- abordaje: la esclusa reventada y ellos dentro --- */
LAMINAS.ev_abordaje={pelis:['a2'],dib(g){const L=new _Lam(EV_W,EV_H),m=_cha('#2d313e',{pw:54,ph:58,s:21,rem:2,oxi:.7}),f=_rej('#24262e',{}),X0=44,X1=172,Y0=34,Y1=196;
 const hueco=(X,Y)=>X>X0+(_fbm(Y*.09,3)-.4)*16&&X<X1-(_fbm(Y*.09,9)-.4)*16&&Y>Y0+(_fbm(X*.09,5)-.4)*14&&Y<Y1;
 L.rect(0,0,EV_W,Y1,(X,Y,i,j)=>hueco(X,Y)?null:m(X,Y,i,j));L.rect(0,Y1,EV_W,EV_H-Y1,(X,Y,i,j)=>f(X,40*Math.log(1+(Y-Y1)/18),i,j));L.sdeg(0,0,EV_W,34,'arr',.8);L.sdeg(0,Y1,EV_W,10,'arr',1);
 const ray=(x,y,w,h)=>L.rect(x,y,w,h,(X,Y,i,j)=>hueco(X,Y)?null:_ra(((X+Y)%16+16)%16<8?'#c99a32':'#1e1c1c')[3+(_fbm(X*.2,Y*.2)>.5?1:0)]);ray(X0-14,Y0-14,14,Y1-Y0+14);ray(X1,Y0-14,14,Y1-Y0+14);ray(X0,Y0-14,X1-X0,14);
 /* planchas arrancadas y chispas en el borde */
 L.piezas([['p',[X0-2,120,X0+16,112,X0+20,150,X0-2,158],'#4a4f5e'],['p',[X1+2,70,X1-18,64,X1-14,96,X1+2,104],'#4a4f5e'],['p',[X0+30,Y0-2,X0+52,Y0-2,X0+46,Y0+16,X0+34,Y0+12],'#4a4f5e'],['r',98,6,20,8,'#ff4a3a',P2],['r',95,3,26,4,'#3a2a2c']]);
 const[c,x]=cv2(EV_W,EV_H);x.save();x.translate(-220,-20);cielo2(x,'kessa',200,30);x.restore();halo(x,108,120,120,'rgba(255,80,50,.5)');x.drawImage(L.fin(),0,0);_pisa(x,pirata(2,3,[]),74,Y1+4);_pisa(x,pirata(3,3,[]),148,Y1+4,{fl:1});_pisa(x,pirata(0,3.7,[]),106,Y1+20);
 g.drawImage(c,0,0);suma(g,()=>{g.fillStyle='rgba(255,50,40,.10)';g.fillRect(0,0,EV_W,EV_H);for(const s of[-1,1]){g.fillStyle='rgba(255,70,50,.12)';g.beginPath();g.moveTo(108,8);g.lineTo(108+s*40,EV_H);g.lineTo(108+s*150,EV_H);g.fill()}});halo(g,108,10,60,'rgba(255,80,60,.8)');
 for(let i=0;i<34;i++){const l=i%2,yy=60+_h2(i,2)*120,xx=(l?X0:X1)+(l?1:-1)*_h2(i,3)*34;g.fillStyle=i%3?'#ffb060':'#fff0c0';g.fillRect(_sn(xx),_sn(yy),1,1)}for(let i=0;i<8;i++){g.fillStyle='rgba(190,200,215,.10)';g.beginPath();g.ellipse(i*32,Y1+22+Math.sin(i*2)*8,34,12,0,0,7);g.fill()}penumbra(g,EV_W,EV_H,.42,[[108,120,150,1]])}};
/* --- máquinas: el taller con el motor abierto --- */
LAMINAS.ev_maquinas={pelis:['e1'],dib(g,A){cuadro(g,210,34,()=>{const m=_cha('#34343c',{pw:64,ph:58,s:31,rem:2,oxi:.7}),fl=_rej('#26262c',{}),L=new _Lam(640,278);L.rect(190,0,260,220,(X,Y,i,j)=>m(X,Y,i,j));L.rect(190,220,260,58,(X,Y,i,j)=>fl(X,40*Math.log(1+(Y-220)/20),i,j));L.sdeg(190,0,260,60,'arr',1);L.sdeg(190,220,260,12,'arr',1);
 L.piezas([['r',190,46,260,8,'#5a4438',{rr:0}],['r',190,58,260,5,'#4a5260',{rr:0}],...DT([['r',190,47,260,1,'#a87a5a',1],['r',190,59,260,.7,'#8a96a8',1]]),['r',232,0,3,96,'#5a5e68',{rr:0}],['r',382,0,3,86,'#5a5e68',{rr:0}],
  /* el motor: bloque, tobera, cilindros y el hueco abierto por donde sale la luz */
  ['r',222,92,170,106,'#4c5464',{rr:6}],['r',212,112,20,66,'#3a404c',{rr:3}],['p',[392,104,424,88,424,202,392,186],'#5e4434'],['r',214,198,186,10,'#2c3038'],['r',238,208,14,16,'#22262e'],['r',362,208,14,16,'#22262e'],..._rep(4,i=>['r',238+i*24,80,16,20,'#6a7488',{rr:2}]),..._rep(4,i=>['r',241+i*24,74,10,8,'#c9a24a']),
  ['r',258,116,96,60,'#0c0e14',{rr:3}],['e',306,146,22,22,'#ff8a3a',P2],['e',306,146,15,15,'#ffd08a',P2],['e',306,146,7,7,'#fff6e0',P2],..._rep(6,i=>['l',306+Math.cos(i*1.047)*20,146+Math.sin(i*1.047)*20,306+Math.cos(i*1.047)*40,146+Math.sin(i*1.047)*28,3.4,'#3a404c']),
  ['p',[258,116,236,104,236,164,258,176],'#5a6272'],['l',360,180,386,216,3,'#c8323a'],['l',250,180,236,222,3,'#2a2c34'],...DT([..._rep(12,i=>['e',228+i*14,96.6,1.2,1.2,'#9aa4b8',.8]),['r',224,93,166,1,'#8a96aa',1],..._rep(5,i=>['l',396+i*6,102-i*3,396+i*6,188+i*3,.8,'#2e2018',.1])]),
  /* herramientas por el suelo */
  ..._U.caja(412,236,64,.62,'#7a5234'),['l',262,246,290,240,3,'#9aa0ac'],['e',292,239.6,4,4,'#9aa0ac'],['r',318,240,20,9,'#c8323a'],['r',324,236,8,4,'#8a2028']]);g.drawImage(L.fin(),0,0);
 const M=persona(sinPieza(TRIP_MEC2(0),'ojo'),2.9);_pisa(g,M,352,236,{fl:1});
 halo(g,306,146,130,'rgba(255,150,70,.5)');for(let i=0;i<18;i++){const a=_h2(i,3)*3.1+3.2,r=20+_h2(i,4)*50;g.fillStyle='#ffd08a';g.fillRect(_sn(306+Math.cos(a)*r),_sn(150+Math.sin(a)*r*.8),.9,.9)}penumbra(g,640,278,.5,[[306,150,170,1]]);motas(g,640,278,'255,200,140',90)})}};
/* --- pecio: el casco partido, con el fuego apagándose --- */
LAMINAS.ev_pecio={pelis:['a3'],dib(g,A){cuadro(g,212,20,()=>{cielo2(g,'kessa',30,30);const M=A.mitades,k=.86;halo(g,320,130,130,'rgba(255,130,60,.4)');giro(g,M[0][0],292,138,-.2,k);giro(g,M[1][0],352,150,.26,k);restos(g,70,216,24,210,240);for(let i=0;i<22;i++){const s=i%2?1:-1,y=50+i*8.4,x=320+s*(10+Math.abs(y-130)*.16)+Math.sin(i*3)*5;halo(g,x,y,7+_h2(i,3)*8,'rgba(255,170,80,.85)');g.fillStyle='#fff0c0';g.fillRect(_sn(x),_sn(y),1.2,1.2)}halo(g,320,136,70,'rgba(255,190,110,.35)');penumbra(g,640,278,.34,[[320,140,190,1]])})}};
/* --- cápsula a la deriva entre chatarra, sin nadie de la Armada en la ventanilla --- */
LAMINAS.ev_capsula={pelis:['a3'],dib(g){cuadro(g,250,20,()=>{cielo2(g,'kessa',40,30);restos(g,60,220,10,280,260);const P=[['p',[10,22,22,12,30,22],'#4a5468'],['p',[10,52,22,62,30,52],'#4a5468'],['r',14,20,116,34,'#8a94a6',{rr:15}],['p',[128,22,150,30,158,37,150,44,128,52],'#5a6478'],['r',30,34,96,6,'#c87a2a',{rr:0}],['e',96,37,16,16,'#4a5468'],['e',96,37,13,13,'#0a1016'],['r',4,28,12,18,'#4a5468',{rr:3}],['l',60,20,52,4,1.2,'#8a94a6'],['e',52,4,1.8,1.8,'#ff5a4a',P2],...DT([['r',14,20,116,1,'#d8e2f0',1],['r',20,50,104,1,'#2a3040',.15],..._rep(8,i=>['e',34+i*12,26,.9,.9,'#d8e2f0',.9]),..._rep(8,i=>['e',34+i*12,48,.9,.9,'#2a3040',.2]),['l',46,22,40,50,.8,'#2a3040',.2],['l',70,24,76,48,.8,'#2a3040',.2]])];
 const k=1.24,[c,x]=cv2(172*k,76*k),kk=pirata(1,2.1);x.drawImage(CINE.curte(raster(Math.ceil(172*k),Math.ceil(76*k),SCN(P,k)),{tipo:'chapa',pw:20,ph:11,s:6}),0,0);recorta(x,q=>q.arc(97*k,38*k,12.4*k,0,7),()=>{x.fillStyle='#2a2414';x.fillRect(70*k,20*k,60*k,40*k);x.drawImage(kk.im,97*k-kk.ax-4,38*k-14*2.1/1.1);x.fillStyle='rgba(120,190,255,.22)';x.fillRect(70*k,20*k,60*k,40*k)});x.strokeStyle='rgba(230,245,255,.7)';x.lineWidth=1;x.beginPath();x.arc(97*k,38*k,10*k,3.6,4.8);x.stroke();
 giro(g,c,350,140,-.24);halo(g,372,132,46,'rgba(255,210,120,.26)');halo(g,304,107,24,'rgba(255,80,60,.7)');for(const[x2,y2,s,a]of[[268,236,20,.4],[440,62,14,1.1],[452,232,26,2.2]]){g.save();g.translate(x2,y2);g.rotate(a);g.fillStyle='#0b0c12';g.fillRect(-s,-s*.3,s*2,s*.6);g.restore()}penumbra(g,640,278,.4,[[350,140,190,1]])})}};
/* --- asteroides: la nave se cuela entre las rocas --- */
LAMINAS.ev_asteroides={pelis:['a2'],dib(g,A){cuadro(g,214,20,()=>{cielo2(g,'kessa',470,40);const d=A.cinturon;g.save();g.globalAlpha=.8;g.drawImage(_tin(d.im,'#141226',.45),40,-30);g.restore();g.drawImage(d.im,-90,30);const n=A['nave:30der']||Object.entries(A).find(([k])=>/^nave:30/.test(k))[1];suma(g,()=>{const e=g.createLinearGradient(230,0,302,0);e.addColorStop(0,'rgba(120,220,255,0)');e.addColorStop(1,'rgba(160,232,255,.8)');g.fillStyle=e;g.fillRect(230,152,72,4)});giro(g,n,318,154,-.05,1.5);halo(g,300,154,30,'rgba(150,232,255,.7)');if(d.fg)g.drawImage(d.fg,0,0);penumbra(g,640,278,.4,[[320,150,200,1]])})}};
/* --- flota de la Armada cortando el paso --- */
LAMINAS.ev_armada={pelis:['a3'],dib(g,A){cuadro(g,212,20,()=>{cielo2(g,'velo',110,40);const a=Object.entries(A).find(([k])=>/^acor:2/.test(k))[1];g.drawImage(_tin(a,'#0a0e1c',.12),320-a.width/2,-34);const c=curtida(CORBETAVENN(0),64,60,1.15);giro(g,c,262,206,0);giro(g,c,378,206,0);
 suma(g,()=>{for(const s of[-1,1]){g.fillStyle='rgba(210,230,255,.13)';g.beginPath();g.moveTo(320+s*34,150);g.lineTo(320+s*4,262);g.lineTo(320+s*50,262);g.fill()}});halo(g,320,250,46,'rgba(200,230,255,.35)');penumbra(g,640,278,.36,[[320,130,210,1],[320,250,80,.8]])})}};
/* --- el cordón de la cuarentena, sobre la colonia --- */
LAMINAS.ev_bloqueo={peli:'c1',plano:4,t:6.6,rec:[250,20,EV_W,EV_H]};
/* --- la radio: alguien habla al otro lado --- */
LAMINAS.ev_radio={pelis:['c2'],dib(g,A){cuadro(g,214,16,()=>{const d=A.radioP,[x,y,w,h]=d.pant;g.fillStyle='#04120c';g.fillRect(x,y,w,h);g.drawImage(d.im,0,0);suma(g,()=>{for(const[yy,am,c,an]of[[.36,30,'125,255,154',1.6],[.74,9,'255,200,90',1.1]]){for(const[l,a]of[[an*3,.18],[an,.95]]){g.strokeStyle=`rgba(${c},${a})`;g.lineWidth=l;g.beginPath();for(let i=0;i<=120;i++){const u=i/120,e=Math.exp(-Math.pow((u-.52)*4.6,2)),Y=y+h*yy+Math.sin(u*62)*am*e*(.6+.4*Math.sin(u*17))+Math.sin(u*31)*2;i?g.lineTo(x+u*w,Y):g.moveTo(x+u*w,Y)}g.stroke()}}});
 halo(g,x+w/2,y+h*.4,150,'rgba(110,255,150,.22)');penumbra(g,640,278,.4,[[320,120,190,1]]);motas(g,640,278,'190,255,210',90)})}};
/* --- Ojo Rojo en la pantalla --- */
LAMINAS.ev_ojorojo={peli:'a1',plano:11,t:2,rec:[212,14,EV_W,EV_H]};
/* --- capilla de los Cantores --- */
LAMINAS.ev_capilla={pelis:['b2'],dib(g,A){cuadro(g,212,24,()=>{const d=A.templo,C=A.cantores,y=d.suelo;g.drawImage(d.im,0,0);suma(g,()=>{for(const[x,c]of[[190,'120,200,255'],[320,'255,210,140'],[450,'120,200,255']]){g.fillStyle=`rgba(${c},.10)`;g.beginPath();g.moveTo(x-22,50);g.lineTo(x+22,50);g.lineTo(x+70,278);g.lineTo(x-40,278);g.fill()}});
 _pisa(g,C,246,y+2);_pisa(g,C,394,y+2,{fl:1});for(const[x,dy,fl]of[[282,14,0],[356,16,1]])_pisa(g,C,x,y+dy,{dy:22,rec:y+dy+1,fl});halo(g,320,110,150,'rgba(255,220,160,.26)');penumbra(g,640,278,.42,[[320,120,200,1],[320,230,140,.8]]);motas(g,640,278,'255,235,200',130)})}};
/* --- la bruja: una cueva, velas y unos ojos que no son de carne --- */
LAMINAS.ev_bruja={pelis:['a2'],dib(g){const L=new _Lam(EV_W,EV_H),m=_pie('#3a2c34',{s:11,e:1.4});L.rect(0,0,EV_W,EV_H,(X,Y,i,j)=>{const d=Math.hypot((X-108)/92,(Y-120)/104)+(_fbm(X*.05,Y*.05)-.5)*.5;return m(X,Y,i,j,d>1?-.2:-.02)});L.sdeg(0,0,EV_W,70,'arr',1);
 L.piezas([..._rep(8,i=>['p',[i*29-6,-2,i*29+22,-2,i*29+8,18+(i*7%5)*7],'#2e2430',{g:'e'+i}]),..._rep(5,i=>['l',30+i*38,0,30+i*38,40+(i*3%4)*9,.7,'#5a5048']),..._rep(5,i=>['e',30+i*38,44+(i*3%4)*9,4,4,'#8a7a5a']),..._rep(5,i=>['e',30+i*38,44+(i*3%4)*9,1.6,1.6,i%2?'#ff7a5a':'#7de8ff',P2])]);const[c,x]=cv2(EV_W,EV_H);x.drawImage(L.fin(),0,0);
 const B=persona(sinPieza(RE([...PER_CANTOR(0),['e',17.7,6.9,1.1,1.1,'#7de8ff',P2],['e',19.9,6.9,.8,1.1,'#7de8ff',P2],['e',17.7,6.9,.5,.5,'#ffffff',P2]],{'#4a3a5a':'#4a2a34','#32283e':'#2e1a22','#5a4a6a':'#5e3440','#7a6a8a':'#8a5464','#d0a07a':'#a88a72','#c8a040':'#8a6a4a','#e8c860':'#7a5a3e'}),'arma','barba'),4);_pisa(x,B,104,236,{so:0});
 const M=new _Lam(EV_W,EV_H),mt=_mad('#4a3426',{an:9,la:90,s:4});M.pol([14,196,202,196,216,236,0,236],(X,Y,i,j)=>mt((Y-196)*1.4,X,i,j));M.piezas([['r',14,193,188,4,'#6a4a32',{rr:0}],
  /* restos de motor puestos como un tarot */
  ['e',108,206,30,8,'#22181a'],['e',96,205,6,5,'#9aa0ac'],['e',96,205,2.2,2,'#22181a'],['l',110,208,124,203,2.4,'#b8923a'],['r',116,206,7,5,'#8a3a2a'],['l',84,209,92,212,1.8,'#9aa0ac'],['r',102,199,4,7,'#c9a24a'],
  ..._rep(5,i=>{const X=[26,40,170,184,197][i],h=[22,14,26,16,11][i];return['r',X-3,196-h+6,6.4,h,'#d8d0b4']}),..._rep(5,i=>{const X=[26,40,170,184,197][i],h=[22,14,26,16,11][i];return['e',X+.2,198.4-h,1.7,3.4,'#ffb648',P2]}),['p',[56,196,52,186,60,180,68,186,64,196],'#d8d0bc'],['e',57,188,1.7,2,'#1a1014'],['e',63,188,1.7,2,'#1a1014']]);x.drawImage(M.fin(),0,0);
 g.drawImage(alumbra(c,EV_W,EV_H,[[30,180,110,.8,[255,180,90]],[178,176,120,.85,[255,180,90]],[108,130,90,.3,[140,220,255]]],.4),0,0);for(const[X,Y]of[[26,176],[40,184],[170,172],[184,182],[197,187]])halo(g,X,Y,26,'rgba(255,180,90,.42)');halo(g,122,155,26,'rgba(125,232,255,.4)');motas(g,EV_W,EV_H,'255,210,150',50)}};
/* --- niebla: una nave que no debería estar ahí --- */
LAMINAS.ev_niebla={pelis:['d1'],dib(g,A){cuadro(g,190,20,()=>{cielo2(g,'velo',40,40);g.drawImage(A.muro.im,-60,0);const n=Object.entries(A).find(([k])=>/^nave:46/.test(k))[1];const f=n;halo(g,238,150,60,'rgba(150,210,255,.3)');giro(g,n,240,176,0,1.1);halo(g,214,176,18,'rgba(150,232,255,.8)');
 for(let i=0;i<3;i++){g.save();g.globalAlpha=.5-i*.15;giro(g,_tin(derecha(derecha(f)),['#bfe6ff','#8ab8e8','#6a90d8'][i],.85),350+i*7,104-i*5,0,1.3);g.restore()}
 suma(g,()=>{for(let i=0;i<4;i++){g.strokeStyle=`rgba(190,235,255,${.42-i*.09})`;g.lineWidth=.8;g.beginPath();g.arc(240,176,40+i*24,-1.1,.05);g.stroke()}});penumbra(g,640,278,.34,[[300,140,200,1]])})}};
/* --- la manada --- */
LAMINAS.ev_manada={pelis:['b1'],dib(g,A){cuadro(g,470,26,()=>{g.save();g.translate(60,0);cielo2(g,'eco',110,50);g.restore();for(let i=0;i<7;i++)halo(g,460+i*40,150+Math.sin(i)*24,96,'rgba(120,190,255,.10)');g.save();g.translate(-240,0);g.drawImage(A.manada.im,0,0);g.restore();const n=Object.entries(A).find(([k])=>/^nave:11/.test(k))[1];giro(g,n,520,228,0,1.6);halo(g,508,228,12,'rgba(150,232,255,.8)');g.translate(60,0);penumbra(g,640,278,.3,[[510,140,190,1]])})}};
/* --- la cría, sola --- */
LAMINAS.ev_cria={pelis:['b1'],dib(g,A){cuadro(g,200,20,()=>{cielo2(g,'eco',420,40);halo(g,310,140,130,'rgba(130,200,255,.26)');const l=A.levUno.im;giro(g,l,306,150,.16,.5);g.save();g.globalAlpha=.4;giro(g,_tin(l,'#0a1c30',.7),420,60,-.05,.34);g.restore();suma(g,()=>{for(let i=0;i<4;i++){g.strokeStyle=`rgba(160,235,255,${.5-i*.11})`;g.lineWidth=.9;g.beginPath();g.arc(372,160,18+i*15,-.9,.9);g.stroke()}});penumbra(g,640,278,.36,[[310,145,170,1]])})}};
/* --- el ojo del Anciano --- */
LAMINAS.ev_ojo={pelis:['b2'],dib(g,A){cuadro(g,212,22,()=>{const d=A.ojoG;g.drawImage(d.im,0,0);const n=Object.entries(A).find(([k])=>/^nave:60/.test(k))[1];giro(g,n,300,206,0,.8);halo(g,320,140,130,'rgba(100,190,255,.3)');penumbra(g,640,278,.3,[[320,140,170,1]])})}};
/* --- osario: costillas y polvo de hueso --- */
LAMINAS.ev_osario={pelis:['b2'],dib(g,A){cuadro(g,470,20,()=>{g.save();g.translate(60,0);cielo2(g,'cementerio',160,40);g.restore();g.save();g.globalAlpha=.6;g.drawImage(_tin(A.cementerioV.im,'#10141c',.5),150,30);g.restore();g.drawImage(A.cementerio.im,-60,0);const n=Object.entries(A).find(([k])=>/^nave:60/.test(k))[1];giro(g,n,560,196,0,.62);halo(g,540,196,16,'rgba(150,232,255,.7)');restos(g,40,460,60,240,200,['#c9c1aa','#8a8472','#5a564a'],9);g.translate(60,0);penumbra(g,640,278,.36,[[520,140,190,1]])})}};
/* --- balleneros en su puente --- */
LAMINAS.ev_balleneros={pelis:['b1'],dib(g,A){cuadro(g,196,28,()=>{const d=A.puenteBall,[vx,vy,vw,vh]=d.vent;recorta(g,q=>q.rect(vx,vy,vw,vh),()=>{g.fillStyle='#04050b';g.fillRect(vx,vy,vw,vh);estrellas(g,vx,vy,vw,vh,120);const l=A.levUno.im;g.drawImage(l,0,0,l.width,l.height,vx+20,vy+16,l.width*.66,l.height*.66)});g.drawImage(d.im,0,0);const a=persona(PER_ARPONERO(0),2.9),b=persona(PER_DESPIEZADOR(0),2.9);_pisa(g,a,262,d.suelo+4);_pisa(g,b,372,d.suelo+4,{fl:1});halo(g,196,170,120,'rgba(255,150,60,.3)');penumbra(g,640,278,.4,[[310,150,200,1]]);motas(g,640,278,'255,180,110',110)})}};
/* --- camarote: el diario abierto --- */
LAMINAS.ev_camarote={pelis:['e4'],dib(g,A){g.scale(.85,.85);cuadro(g,214,0,()=>{const d=A.camarote,[ox,oy,or]=d.oj;recorta(g,q=>q.arc(ox,oy,(or||28)+2,0,7),()=>{cielo2(g,'kessa',10,40)});g.drawImage(d.im,0,0);const L=new _Lam(640,278);L.piezas([['p',[372,206,376,190,382,206],'#7de8ff'],['p',[380,208,388,180,396,206,388,214],'#a8f0ff'],['p',[392,208,400,194,404,208],'#7de8ff'],...DT([['l',388,180,388,212,.7,'#ffffff',1],..._rep(8,i=>['l',214+i*.6,226+i*6,306-(i*7%5)*8,225+i*6,.9,'#5a4a3a',.35]),..._rep(6,i=>['l',332,226+i*6,424-(i*3%4)*12,227+i*6,.9,'#5a4a3a',.35])]),..._U.farol(268,150,110)]);g.drawImage(L.fin(),0,0);halo(g,388,196,54,'rgba(125,232,255,.5)');halo(g,268,178,96,'rgba(255,170,80,.42)');penumbra(g,640,278,.5,[[330,210,170,1],[268,176,110,.8]]);motas(g,640,278,'255,220,170',110)})}};
/* --- clínica: camilla, lámpara y frascos --- */
LAMINAS.ev_clinica={pelis:['a2'],dib(g){const L=new _Lam(EV_W,EV_H),m=_cha('#5a6a70',{pw:54,ph:50,s:14,rem:1,oxi:.25}),f=_rej('#3a444a',{});L.rect(0,0,EV_W,190,(X,Y,i,j)=>m(X,Y,i,j));L.rect(0,190,EV_W,46,(X,Y,i,j)=>f(X,40*Math.log(1+(Y-190)/18),i,j));L.sdeg(0,0,EV_W,50,'arr',1);L.sdeg(0,190,EV_W,10,'arr',1);
 L.piezas([/* armario de frascos */['r',10,60,62,70,'#c8d0cc',{rr:1}],['r',14,64,54,62,'#1c2a2e'],['r',14,84,54,2.4,'#c8d0cc'],['r',14,105,54,2.4,'#c8d0cc'],..._rep(12,i=>['r',18+(i%4)*13,[72,93,114][i>>2],7,11,['#3a8a6a','#c87a3a','#4a7ab8','#a83a4a','#c8b45a'][i%5],{rr:1}]),..._rep(12,i=>['r',19.6+(i%4)*13,[69,90,111][i>>2],4,3,'#d8d8cc']),
  /* cruz de neón, pantalla del pulso */
  ['r',98,48,8,24,'#ff5a5a',P2],['r',90,56,24,8,'#ff5a5a',P2],['r',146,54,56,40,'#3a444c',{rr:2}],['r',150,58,48,32,'#0a1a16'],...[[150,76,160,76],[160,76,164,66],[164,66,169,86],[169,86,173,72],[173,72,176,76],[176,76,198,76]].map(p=>['l',...p,1.3,'#7dffa8',P2]),
  /* foco de quirófano */
  ['l',126,0,126,30,3,'#8a96a0'],['l',126,30,112,42,3,'#8a96a0'],['p',[92,42,128,42,136,52,84,52],'#c8d0d4']]);const[c,x]=cv2(EV_W,EV_H);x.drawImage(L.fin(),0,0);
 _pisa(x,persona(sinPieza(TRIP_MED2(0),'arma'),3.3),58,206);const B=new _Lam(EV_W,EV_H);B.selip(134,212,72,7,.9);B.piezas([['r',84,186,6,26,'#8a96a0'],['r',182,186,6,26,'#8a96a0'],['r',72,178,128,9,'#a8b4bc',{rr:2}],['p',[82,164,176,160,190,178,78,178],'#d8dcd4'],['p',[100,160,170,157,186,176,98,176],'#5a7a8a'],['e',88,164,11,7,'#f0f0e8'],['e',90,158,7.4,7,'#c98e6e'],['p',[83,155,87,150,95,151,97,156,90,154],'#4a3020'],['r',84,157,13,3,'#f0ece0'],['l',196,120,196,212,2,'#a8b4bc'],['r',190,120,13,18,'#c83a4a',{rr:3}],['l',196,138,176,164,.9,'#c83a4a']]);x.drawImage(B.fin(),0,0);
 g.drawImage(alumbra(c,EV_W,EV_H,[[112,60,150,.7,[230,245,255]],[112,170,100,.6,[230,245,255]]],.46),0,0);suma(g,()=>{g.fillStyle='rgba(220,240,255,.12)';g.beginPath();g.moveTo(86,52);g.lineTo(134,52);g.lineTo(192,186);g.lineTo(52,186);g.fill()});halo(g,102,60,44,'rgba(255,90,90,.5)');halo(g,174,74,40,'rgba(120,255,170,.24)');motas(g,EV_W,EV_H,'230,245,255',40)}};
/* --- otra nave al costado: mercaderes y contrabandistas --- */
LAMINAS.ev_carguero={pelis:['a1'],dib(g,A){cuadro(g,200,22,()=>{cielo2(g,'kessa',560,40);const de=(id,lg)=>{const s=SHIPS.find(x=>x.id===id),[w,h]=tamNave(s),k=lg/h;return derecha(CINE.curte(raster(Math.ceil(w*k),Math.ceil(h*k),SCN(shipP({canon:1,torretas:1,motor:1,escudo:0,blindaje:1,garfio:0},s,{}),k)),{tipo:'chapa',pw:16,ph:9,s:3}))};const n=de(SHIPS[1].id,190);giro(g,n,312,116,-.06);halo(g,226,120,40,'rgba(150,220,255,.6)');
 /* las cajas pasan de una bodega a otra por un cable */
 suma(g,()=>{g.strokeStyle='rgba(255,220,150,.7)';g.lineWidth=.8;g.beginPath();g.moveTo(300,150);g.quadraticCurveTo(330,200,390,262);g.stroke()});for(const[x,y,a]of[[312,170,.2],[336,204,.5],[366,238,.3]])giro(g,raster(26,26,_U.caja(13,24,28,.76)),x,y,a);
 penumbra(g,640,278,.3,[[310,150,200,1]])})}};
/* --- el cristal, y otro que contesta --- */
LAMINAS.ev_cristal={peli:'a1',plano:7,t:3,rec:[212,20,EV_W,EV_H]};
