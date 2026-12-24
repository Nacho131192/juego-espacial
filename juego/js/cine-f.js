/* La Sombra del Leviatán: piezas comunes de las cinemáticas · F4 «Una luz más» y F5, la cabecera del juego.
   (F1, la caída del jefe; F2, el salto entre sectores; y F3, la derrota, están en transicion.js: salen siempre, dentro del juego.)
   F4 cierra las tres campañas del medio: viene después de B2, C2, D2 o D3. cinematicaPeli('f4', cb). No lleva voz.
   F5 no es una película: es lo que dibuja el fondo de la pantalla de título (cabeceraTitulo, llamada desde principal.js).
   Guion: docs/guion/06-comunes.md. En la página de pruebas: ?camp=leviatan|enjambre|velo&velo=calido|frio&luces=1|2|3. */
(()=>{
const{FW,FH,cl,lerp,ease,h2,sn}=CINE,{comunes}=CINE.X;
/* fragmento, cara del cristal, paleta, color, ángulo en el que su cara queda de frente, título y frase */
const FR={leviatan:['eco',5,'f','125,220,247',-2.02,'EL ANCIANO CANTA','El cementerio es solo la antesala.'],enjambre:['zumbido',2,'v','125,255,154',-.72,'LA COLMENA CALLA','Pero hay otra que canta.'],velo:['reflejo',4,'b','110,160,255',-1.4,'EL VELO HA HABLADO','Ya sabes qué llevas.']};
const CARA={zumbido:[2,'v'],reflejo:[4,'b'],eco:[5,'f']};
function planosF4(K){const{f,suma,halo,cono,gema,motivo,golpe,nota,opc}=K,{letras}=comunes(K),o=opc||{},Pp=typeof P!=='undefined'?P:null,camp=FR[o.camp]?o.camp:(Pp&&FR[Pp.campana]?Pp.campana:'leviatan'),[frag,cara,pal,rgb,A0,T0,F0]=FR[camp],PL=[];
 const frio=camp==='velo'&&(o.velo??(Pp&&Pp.finalVelo))!=='calido',tit=frio?'EL ARCHIVO, A OSCURAS':T0,fra=frio?'Ya sabes qué llevas. No sabes qué has roto.':F0;
 const otros=['eco','zumbido','reflejo'].filter(x=>x!==frag),ya=new Set(o.luces?otros.slice(0,o.luces-1):((typeof LEG!=='undefined'&&LEG.fragmentos)||[]).filter(x=>x!==frag)),n=ya.size+1;
 const caras=on=>{const c={0:'a',1:'n',3:'a',6:'n',2:'a',4:'a',5:'a'};for(const k of ya)c[CARA[k][0]]=CARA[k][1];if(on)c[cara]=pal;return c};
 const timbre=(at=0)=>{const fr=frag==='eco'?[110,146.8,220]:frag==='zumbido'?[146.8,196,293.7]:[1318.5,1760,2637];fr.forEach((q,i)=>{nota(q,at+i*.18,2.4,frag==='reflejo'?.05:.07,frag==='zumbido'?'sawtooth':'sine');if(frag!=='reflejo')nota(q*2.005,at+i*.18,1.6,.02,'sine')})};
 const cristal=(cx,cy,rad,t,on,br=1)=>{const la=.5+.5*Math.sin(t*2.2);suma(()=>{halo(cx,cy,rad*2.6,`rgba(120,160,200,.1)`);if(on>0)halo(cx,cy,rad*(2.6+la*.4),`rgba(${rgb},${.4*on*br})`)});gema(f,cx,cy,rad,A0+Math.sin(t*.35)*.16,{grietas:.8,rojaOn:0,caras:caras(on>.5)})};
 const polvo=t=>{for(let i=0;i<40;i++){const x=(h2(i,1)*FW+t*3*(1+h2(i,2)))%FW,y=h2(i,3)*FH,b=.5+.5*Math.sin(t*1.4+i);f.fillStyle=`rgba(200,214,240,${.3*b})`;f.fillRect(sn(x),sn(y),.67,.67)}};

 /* P01 · el cristal: negro. La carta, sola. La cara de la campaña que acabas de ganar se enciende desde dentro y se queda fija */
 PL.push({n:'F4 P01 · El cristal',dur:6.2,musica:0,mudo:[0,7],son:[[2.3,'fx_fragmento']],ton:[[2.4,()=>timbre()],[2.5,()=>golpe(.16)]],
  dib(t){const on=ease((t-2.4)/.9),fl=1-cl(Math.abs(t-2.5)/.35);f.fillStyle='#020204';f.fillRect(0,0,FW,FH);polvo(t);
   if(on>0)suma(()=>{for(let i=0;i<10;i++){const a=i/10*6.283+t*.16;cono(320,139,a,.04,300,`rgba(${rgb},${.05*on})`)}if(fl>0)halo(320,139,220*fl,`rgba(255,255,255,${.5*fl})`)});
   cristal(320,139,56,t,on)}});
 /* P02 · el título: a un lado del cristal, el nombre del final y una frase */
 PL.push({n:'F4 P02 · El título',dur:6.6,musica:0,mudo:[0,7],son:[[1.2,'fx_golpe_titulo',.7]],ton:[[.8,()=>motivo(.05)]],
  dib(t){const cx=lerp(320,170,ease(t/1.4)),a=ease((t-3)/.8),b=ease((t-4)/.8);f.fillStyle='#020204';f.fillRect(0,0,FW,FH);polvo(t+6.2);cristal(cx,139,56,t+6.2,1);
   letras(tit,430,122,frio?30:34,t,1.2,'#eaf2ff',.06);
   f.globalAlpha=a;f.textAlign='center';f.fillStyle=`rgba(${rgb},.7)`;f.fillRect(318,132,224,.67);f.font='14px "Jersey 10"';f.fillStyle='#0b0a10';f.fillText(fra,430.67,150.67);f.fillStyle='#c8d4e6';f.fillText(fra,430,150);
   f.globalAlpha=b;f.font='8px Silkscreen';f.fillStyle=`rgb(${rgb})`;f.fillText('LA CARTA GUARDA UNA LUZ MÁS · '+n+' DE 3',430,178);
   for(let i=0;i<3;i++){f.fillStyle=i<n?`rgb(${rgb})`:'#2a3040';f.fillRect(414+i*12,186,8,3)}f.globalAlpha=1}});
 /* P03 · la tercera luz: las tres se inclinan un poco unas hacia otras, sin llegar a tocarse. Una cara que nunca se había visto empieza a entibiarse en dorado */
 if(n>=3)PL.push({n:'F4 P03 · La tercera luz',dur:5.8,musica:0,mudo:[0,7],son:[[2,'fx_cristal',.5]],ton:[[.6,()=>{nota(146.8,0,3.4,.05,'sawtooth');nota(762,.3,3,.05,'sine');nota(113,.6,3.4,.08,'sine')}]],
  dib(t){const k=ease((t-.6)/3),or=ease((t-2)/2.6),a=ease((t-2.6)/.8),A1=[-2.5,-1.571,-.64],cx=320,cy=150;f.fillStyle='#020204';f.fillRect(0,0,FW,FH);polvo(t+13);
   suma(()=>{['125,255,154','110,160,255','125,220,247'].forEach((c,i)=>{const an=lerp(A1[i],-1.571+(i-1)*.3,k);cono(cx,cy-18,an,.05,260,`rgba(${c},.16)`);cono(cx,cy-18,an,.014,260,`rgba(${c},.5)`)});halo(cx+16,cy+6,40+or*30,`rgba(255,216,106,${.5*or})`)});
   gema(f,cx,cy,52,-.3+Math.sin(t*.35)*.1,{grietas:.8,rojaOn:0,caras:{0:'a',1:'n',3:'a',6:'n',2:'v',4:'b',5:'f'}});
   if(or>0){f.save();f.globalAlpha=or*.6;gema(f,cx,cy,52,-.3+Math.sin(t*.35)*.1,{grietas:.8,rojaOn:0,caras:{0:'o',1:'n',3:'o',6:'n',2:'v',4:'b',5:'f'}});f.restore()}
   f.globalAlpha=a;f.textAlign='center';f.font='8px Silkscreen';f.fillStyle='#ffd86a';f.fillText('3 DE 3',cx,236);f.font='14px "Jersey 10"';f.fillStyle='#e8dcc0';f.fillText('Algo nuevo despierta en la carta.',cx,254);f.globalAlpha=1}});
 return PL}
Object.assign(CINE.PELIS,{f4:K=>({planos:planosF4(K),textos:{},quien:{},amb:null,ambC:'amb_espacio'})});
/* enganche: tras la cinemática final de las tres campañas del medio (pantallas.js mira cineLuz) */
if(typeof CAMP_DATOS!=='undefined')for(const c of['leviatan','enjambre','velo'])if(CAMP_DATOS[c])CAMP_DATOS[c].cineLuz='f4';

/* ================= F5 · la cabecera del juego ================= */
/* la Carta del Vacío, grande, girando en la pantalla de título. Sus caras cuentan lo que el jugador ha conseguido:
   en la primera partida, solo la roja; después, una por cada campaña ganada; con el Arca sellada, el cristal entero y gris;
   con el Arca cruzada, solo su contorno, blanco y vacío. De vez en cuando una luz sale del cristal, cruza la pantalla y vuelve.
   Detrás, muy lejos y muy despacio, pasa la silueta de un leviatán. g: el lienzo del juego (640×360) */
let levT=null,vuelta=-1;
const estadoCarta=()=>{const L=typeof LEG!=='undefined'?LEG:{},g=L.ganadas||{},fr=L.fragmentos||[],fin=(L.finales||{}).arca,arca=!!g.arca;
 const c={1:'n',6:'n'};let luces=[];if(arca&&fin!=='cruzar')for(const k of[0,2,3,4,5])c[k]='a';
 else{for(const[k,[i,p]]of Object.entries(CARA))if(fr.includes(k)){c[i]=p;luces.push(k==='eco'?'125,220,247':k==='zumbido'?'125,255,154':'110,160,255')}else if(fr.length)c[i]='a';if(fr.length){c[0]='a';c[3]='a'}}
 return{caras:c,roja:!fr.length&&!arca,grietas:arca?.22:fr.length||g.ojorojo||(L.rec&&L.rec.victorias>0)?1:0,vacio:arca&&fin==='cruzar',gris:arca&&fin!=='cruzar',luces:luces.length?luces:['255,77,109']}};
/* el cristal en píxel, como el resto del título: se dibuja a un punto por unidad, se quitan los bordes suaves y se trama cada cara
   con la luz de arriba a la izquierda. Se repinta 15 veces por segundo, que es como giraría un dibujo hecho a mano */
let gemP=null,gemX=null,gemN=-1;const GW=100,GH=140,GX=50,GY=59;
const gemaPixel=(g,cx,cy,rad,t,o)=>{if(!gemP){gemP=document.createElement('canvas');gemP.width=GW;gemP.height=GH;gemX=gemP.getContext('2d',{willReadFrequently:true})}
 const n=Math.floor(t*15);if(n!==gemN){gemN=n;gemX.clearRect(0,0,GW,GH);CINE.gema(gemX,GX,GY,rad,n/15*.25,o);const I=gemX.getImageData(0,0,GW,GH),d=I.data;
  for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=(j*GW+i)*4;if(d[k+3]<130){d[k+3]=0;continue}d[k+3]=255;
   const b=(i-GX)/rad*.5+(j-GY)/rad*.34,tr=(BY[((j&3)<<2)|(i&3)]+.5)/16-.5,v=-b*1.15+tr*.9,m=v>.42?1.13:v<-.42?.8:1;
   /* once niveles por canal: cada cara se queda en dos o tres tonos, sin degradado */
   for(let c=0;c<3;c++)d[k+c]=Math.min(255,Math.round(d[k+c]*m/23)*23)}
  /* canto claro arriba a la izquierda, justo por dentro del contorno */
  const a=(i,j)=>i<0||j<0||i>=GW||j>=GH?0:d[(j*GW+i)*4+3];for(let j=2;j<GH-2;j++)for(let i=2;i<GW-2;i++){const k=(j*GW+i)*4;if(!d[k+3])continue;if(!a(i-1,j)||!a(i+1,j)||!a(i,j-1)||!a(i,j+1)){d[k]=12;d[k+1]=14;d[k+2]=24}else if(!a(i-2,j)||!a(i,j-2)){d[k]=Math.min(255,d[k]+46);d[k+1]=Math.min(255,d[k+1]+46);d[k+2]=Math.min(255,d[k+2]+40)}}
  gemX.putImageData(I,0,0)}
 const s=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(gemP,Math.round(cx-GX),Math.round(cy-GY),GW,GH);g.imageSmoothingEnabled=s};
window.cabeceraTitulo=(g,t)=>{const gema=CINE.gema,motivo=CINE.motivo;if(!gema)return;const W2=640,cx=470,cy=128+Math.sin(t*.7)*4,E=estadoCarta(),halo=(x,y,r,col)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
 /* el leviatán, muy lejos: una silueta que tarda minuto y medio en cruzar */
 if(!levT){levT=document.createElement('canvas');levT.width=220;levT.height=60;const x=levT.getContext('2d');x.fillStyle='#0a1020';x.beginPath();x.moveTo(8,30);x.bezierCurveTo(40,6,150,4,196,26);x.lineTo(216,14);x.lineTo(210,30);x.lineTo(216,46);x.lineTo(196,34);x.bezierCurveTo(150,54,40,52,8,30);x.fill();x.beginPath();x.moveTo(90,44);x.lineTo(112,58);x.lineTo(120,42);x.fill();x.fillStyle='#16203a';x.fillRect(26,26,3,2)}
 const lx=((t*5)%980)-240;g.globalAlpha=.5;g.drawImage(levT,Math.round(lx),Math.round(52+Math.sin(t*.2)*6));g.globalAlpha=1;
 g.save();g.globalCompositeOperation='lighter';halo(cx,cy,120,E.gris?'rgba(90,110,130,.14)':E.vacio?'rgba(255,255,255,.2)':`rgba(${E.luces[0]},.2)`);
 /* una luz que sale del cristal, cruza la pantalla y vuelve */
 if(!E.gris&&!E.vacio){const per=11,u=(t%per)/per,i=Math.floor(t/per)%E.luces.length;if(u<.5){const k=Math.sin(u/.5*Math.PI),an=Math.floor(t/per)*2.4,x=cx+Math.cos(an)*k*300,y=cy+Math.sin(an)*k*130;halo(x,y,16,`rgba(${E.luces[i]},.8)`);g.fillStyle=`rgba(${E.luces[i]},.5)`;g.fillRect(Math.round(x),Math.round(y),2,2);g.strokeStyle=`rgba(${E.luces[i]},.18)`;g.lineWidth=1;g.beginPath();g.moveTo(cx,cy);g.lineTo(x,y);g.stroke()}}
 g.restore();
 if(E.vacio){g.save();g.globalAlpha=.22;gemaPixel(g,cx,cy,40,t,{grietas:0,rojaOn:0,caras:{0:'a',1:'a',2:'a',3:'a',4:'a',5:'a',6:'a'}});g.restore();g.save();g.globalCompositeOperation='lighter';halo(cx,cy,60,'rgba(255,255,255,.34)');g.restore()}
 else gemaPixel(g,cx,cy,40,t,{grietas:E.grietas,rojaOn:E.roja?1:0,caras:E.roja?undefined:E.caras});
 /* el motivo de la carta, cada vez que el cristal completa una vuelta */
 const v=Math.floor(t*.25/6.2832);if(v!==vuelta){if(vuelta>=0&&motivo)motivo(.025);vuelta=v}};
})();
