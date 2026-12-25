/* La Sombra del Leviatán: fondos de combate y mapa */
const CRACKS=[[95,80],[540,80],[120,280],[520,295],[330,55]];
const LOCKS=[[W/2,18],[W/2,H-18],[18,H/2],[W-18,H/2]];
let prop;
function crearProps(){prop={crate:rS(20,16,CRATE),cons:rS(24,18,CONS),crys:rS(16,18,CRYS('#5ce1ff')),crys2:rS(16,18,CRYS('#b07bff')),crys3:rS(16,18,CRYS('#5cff9a')),rock:rS(22,16,ROCKP),bunk:rS(26,24,BUNK),bed:rS(26,16,BED),rack:rS(26,22,RACK),chair:rS(14,21,CHAIR)}}
function rock(r,seed){const[c,x]=cv2(r*2+3,r*2+3);const cr=[[r*.4,r*.2,r*.3],[-r*.3,r*.5,r*.22],[-r*.2,-r*.4,r*.18],[r*.1,-r*.55,r*.12],[-r*.6,0,r*.1]],ramp5=['#2e2630','#4a3f44','#6a5a56','#8c7a6c','#ad9a86'];
 pixR(x,0,0,c.width,c.height,(X,Y,i,j)=>{const dx=X-r-1.5,dy=Y-r-1.5,an=Math.atan2(dy,dx),d=Math.hypot(dx,dy)+Math.sin(an*5+seed)*r*.08+Math.sin(an*13+seed*2)*r*.025;
  if(d>=r)return null;if(d>r-.5)return OUT;let l=(-dx-dy)/(r*1.6)+.35-d/r*.25+Math.sin(X*1.7+Y*.9+seed)*Math.sin(Y*1.3-X*.4)*.06;
  for(const[cx,cy,c2]of cr){const e=Math.hypot(dx-cx,dy-cy);if(e<c2){l-=.35*(1-(dx-cx+dy-cy)/(c2*2));if(e>c2-.6&&dx-cx+dy-cy>0)l+=.3}}
  let k=Math.max(0,Math.min(4,l*4+1.5));const f=k%1;k=k|0;if(dith(i,j,f)&&k<4)k++;if(d>r-1.2&&dx+dy<-r*.3)k=Math.min(4,k+1);return ramp5[k]});return c}
const ROCKS=[rock(10,1),rock(14,2),rock(9,3),rock(18,4)];
function bgA(){const[c,x]=cv2(W,H),TS=32;
 for(let j=0;j<H;j+=TS)for(let i=0;i<W;i+=TS){x.fillStyle=((i+j)/TS)%2?'#262b45':'#232840';x.fillRect(i,j,TS,TS);x.fillStyle='#343a5c';x.fillRect(i,j,TS,1);x.fillRect(i,j,1,TS);x.fillStyle='#191d30';x.fillRect(i,j+TS-1,TS,1);x.fillRect(i+TS-1,j,1,TS);
  x.fillStyle='#20243a';x.fillRect(i+6,j+15,20,1);x.fillStyle='#2c3250';x.fillRect(i+6,j+16,20,1);
  for(const[a,b]of[[4,4],[26,4],[4,26],[26,26]]){x.fillStyle='#14172a';x.fillRect(i+a,j+b,3,3);x.fillStyle='#4a5278';x.fillRect(i+a,j+b,1,1)}}
 const gx=256,gy=140,gw=128,gh=80;x.fillStyle='#0c0e1c';x.fillRect(gx,gy,gw,gh);for(let k=0;k<gw;k+=5){x.fillStyle='#2a3050';x.fillRect(gx+k,gy,3,gh);x.fillStyle='#3c4570';x.fillRect(gx+k,gy,1,gh)}
 for(let a=-2;a<gw+2;a++){x.fillStyle=((a)>>2)&1?'#f2c14e':'#1a1020';x.fillRect(gx+a,gy-3,1,3);x.fillRect(gx+a,gy+gh,1,3)}
 for(let k=0;k<60;k++){x.fillStyle='#14172a';x.fillRect(80+k*2,120+Math.round(Math.sin(k*.3)*6),2,2);x.fillRect(440+k*2,260+Math.round(Math.cos(k*.25)*7),2,2);x.fillStyle='#ff4d6d';if(k%15===0){x.fillRect(80+k*2,119+Math.round(Math.sin(k*.3)*6),2,1)}}
 const WT=20;x.fillStyle='#151829';x.fillRect(0,0,W,WT);x.fillRect(0,H-WT,W,WT);x.fillRect(0,0,WT,H);x.fillRect(W-WT,0,WT,H);
 for(const Y of[4,11]){x.fillStyle='#2a3150';x.fillRect(WT,Y,W-WT*2,5);x.fillStyle='#8a95c0';x.fillRect(WT,Y,W-WT*2,1);x.fillStyle='#5a6690';x.fillRect(WT,Y+1,W-WT*2,2);x.fillStyle='#3a4468';x.fillRect(WT,Y+3,W-WT*2,1)}
 for(let i=50;i<W-50;i+=70){x.fillStyle='#454f78';x.fillRect(i,2,5,16);x.fillStyle='#6a76a0';x.fillRect(i,2,1,16)}
 x.fillStyle='#0b0d18';x.fillRect(0,WT-1,W,1);x.fillRect(WT-1,0,1,H);x.fillRect(W-WT,0,1,H);x.fillRect(0,H-WT,W,1);
 for(let j=WT+4;j<H-WT;j+=10){x.fillStyle='#20253c';x.fillRect(4,j,12,7);x.fillRect(W-16,j,12,7);x.fillStyle='#2c3250';x.fillRect(4,j,12,1);x.fillRect(W-16,j,12,1)}
 const pools=[];for(let i=110;i<W-80;i+=140){x.fillStyle=OUT;x.fillRect(i-1,WT-4,12,5);x.fillStyle='#ffe9a8';x.fillRect(i,WT-3,10,3);x.fillStyle='#ffffff';x.fillRect(i+2,WT-3,6,1);pools.push([i+5,55,64,'#ffe0a0',.55])}
 for(const[X,Y]of LOCKS){const hz=X===W/2,w=hz?60:22,h=hz?22:60,ox=X-w/2,oy=Y-h/2;x.fillStyle='#0a0b14';x.fillRect(ox,oy,w,h);
  pixR(x,ox,oy,w,h,(X,Y)=>{const a=X-ox,b=Y-oy;if(!(a<4||b<4||a>=w-4||b>=h-4))return null;const s=(a+b)/4%2;return s<1?(s<.25?'#ffe08a':'#f2c14e'):'#1a1020'});
  x.fillStyle='#3a4060';x.fillRect(ox+4,oy+4,w-8,h-8);x.fillStyle='#525a88';hz?x.fillRect(ox+4,oy+4,w-8,2):x.fillRect(ox+4,oy+4,2,h-8);x.fillStyle='#1a1d30';hz?x.fillRect(X-1,oy+4,2,h-8):x.fillRect(ox+4,Y-1,w-8,2);
  for(let k=8;k<(hz?w:h)-8;k+=6){x.fillStyle='#2e3352';hz?x.fillRect(ox+k,oy+8,2,h-12):x.fillRect(ox+8,oy+k,w-12,2)}
  pools.push([X,Y,54,'#ff4d6d',.35])}
 [[80,55],[560,280],[70,290],[545,70],[400,95],[180,250]].forEach(([X,Y],i)=>{x.drawImage(prop.crate,X,Y);if(i<3){x.drawImage(prop.crate,X+22,Y);x.drawImage(prop.crate,X+10,Y-14)}});
 x.drawImage(prop.cons,210,WT-2);x.drawImage(prop.cons,400,WT-2);pools.push([222,40,34,'#5ce1ff',.5],[412,40,34,'#5ce1ff',.5],[320,180,80,'#ff9a3c',.3]);
 light(x,W,H,pools,.5);return c}
function bgB(w=W,h=H,big=true){const[c,x]=cv2(w,h);pixR(x,0,0,w,h,(X,Y,i,j)=>dith(i>>1,j>>1,Y/h)?'#0b0d2a':'#05061a');
 const neb=[[w*.22,h*.3,w*.2,['#1c1040','#2e1858','#46226e','#5e3088']],[w*.7,h*.65,w*.24,['#0a2238','#0f3a5a','#18557a','#2a7098']]];
 for(const[NX,NY,NR,rp]of neb)pixR(x,NX-NR,NY-NR,NR*2,NR*2,(X,Y,I,J)=>{const i=X-NX,j=Y-NY,n=Math.sin(i*.07+j*.04)*.15+Math.sin(i*.025-j*.09)*.15+Math.sin(i*.2+j*.17)*.04+Math.sin(i*.55-j*.4)*Math.sin(j*.6+i*.2)*.035,d=Math.hypot(i,j*1.3)/NR+n;if(d>=1)return null;const v=(1-d)*4;const k=Math.min(3,v|0),fr=v-k;if(k===0)return dith(I>>1,J>>1,fr+.1)?rp[0]:null;return fr>.6||(fr>.3&&(((I>>1)+(J>>1))&1))?rp[Math.min(3,k)]:rp[k-1]});
 if(big){const PX=w-60,PY=h+30,PR=125;pixR(x,PX-PR,PY-PR,PR*2,PR+30,(X,Y,I,J)=>{const i=X-PX,j=Y-PY,d=Math.hypot(i,j);if(d>=PR)return null;const yy=j+PR+Math.sin(i*.05)*4+Math.sin(i*.17+j*.05)*1.2,band=(yy/10|0)%4,base=['#7a3a5a','#9a4a62','#b85e6a','#8a405e'][band];const l=(-i-j)/PR*.6+.3+(yy%10<.8?.12:0);return d>PR-1?'#ffb0c0':d>PR-2.5?'#d88a9c':(dith(I,J,1-l)?sh(base,-.55):base)})}
 for(let i=0;i<900;i++){const X=(Math.random()*w*2|0)/2,Y=(Math.random()*h*2|0)/2,s=i%9===0?1:.5;x.fillStyle=['#3a4070','#5a6090','#9aa3d4','#ffffff','#ffd34d','#ffb0c0'][Math.random()*6|0];x.fillRect(X,Y,s,s);if(i%45===0){x.fillStyle='#ffffff55';x.fillRect(X-2.5,Y+.25,6,.5);x.fillRect(X+.25,Y-2.5,.5,6);x.fillStyle='#ffffffaa';x.fillRect(X-1,Y+.25,3,.5);x.fillRect(X+.25,Y-1,.5,3)}}
 return c}
function bgC(){const[c,x]=cv2(W,H);const rp=['#6e352c','#7d3f33','#8f4c3b','#9d5843','#ab6549'];
 pixR(x,0,0,W,H,(X,Y,I,J)=>{const n=Math.sin(X*.04)*Math.cos(Y*.055)+Math.sin((X+Y)*.016)*.8+Math.sin(X*.23+Y*.13)*.25+Math.sin(X*.9+Y*.35)*Math.sin(Y*.8-X*.3)*.12;const v=(n+2)/4*4;let k=v|0;if(dith(I,J,v-k))k++;const g=Math.sin(X*2.1+Y*1.7)*Math.sin(X*1.3-Y*2.3);if(g>.93)k++;else if(g<-.93)k--;return rp[Math.max(0,Math.min(4,k))]});
 [[200,105,24],[440,225,32],[80,185,16],[345,305,18],[560,145,21],[265,225,12]].forEach(([CX,CY,CR])=>pixR(x,CX-CR-3,CY-CR,CR*2+6,CR*2+1,(X,Y,I,J)=>{const i=X-CX,j=Y-CY,d=Math.hypot(i,j/.6);if(d>=CR+3)return null;const t=(i+j)/CR;if(d>CR)return d>CR+2.5?(t>0?'#9d5843':'#6e352c'):(t>0?'#c27a5a':'#5a2a22');if(d>CR-.6)return t>0?'#3e1a18':'#a85e48';return dith(I,J,.5-t*.5)?'#5e2c24':'#7a3a2e'}));
 [[145,55],[400,80],[55,265],[585,305],[280,160]].forEach(([X,Y],i)=>x.drawImage(i%2?prop.rock:prop.crys,X,Y));x.drawImage(prop.crys2,480,160);x.drawImage(prop.crys2,225,305);
 for(const[X,Y]of CRACKS){for(let k=-14;k<15;k++){x.fillStyle='#1a0a14';x.fillRect(X+k,Y+Math.round(Math.sin(k*.5)*3),2,3)}}
 light(x,W,H,[[153,64,32,'#5ce1ff',.45],[288,169,32,'#5ce1ff',.45],[488,169,32,'#b07bff',.45],[233,314,32,'#b07bff',.45],...CRACKS.map(([X,Y])=>[X,Y,30,'#b07bff',.4])],.6);return c}
function planet(r,rp){const[c,x]=cv2(r*2+3,r*2+3);pixR(x,0,0,c.width,c.height,(X,Y,i,j)=>{const dx=X-r-1.5,dy=Y-r-1.5,d=Math.hypot(dx,dy);if(d>r)return null;const band=((dy+r+Math.sin(dx*.3)*2+Math.sin(dx*.9+dy*.2)*.6)/5|0)%3,l=(-dx-dy)/(r*1.5)+.25;if(d>r-.5)return OUT;if(d>r-1.5&&dx+dy<0)return sh(rp[band],.35);return dith(i,j,.5-l)?sh(rp[band],-.5):rp[band]});return c}
/* rota el tono de un lienzo entero (variantes de color de los fondos) */
function hueRot(c,deg,sat=1,lum=1){const x=c.getContext('2d'),r=c._r||1,im=x.getImageData(0,0,c.width*r,c.height*r),d=im.data,a=deg*Math.PI/180,co=Math.cos(a),si=Math.sin(a);
 const m=[.213+co*.787-si*.213,.715-co*.715-si*.715,.072-co*.072+si*.928,.213-co*.213+si*.143,.715+co*.285+si*.140,.072-co*.072-si*.283,.213-co*.213-si*.787,.715-co*.715+si*.715,.072+co*.928+si*.072];
 for(let i=0;i<d.length;i+=4){const R0=d[i],G0=d[i+1],B0=d[i+2];let r2=m[0]*R0+m[1]*G0+m[2]*B0,g2=m[3]*R0+m[4]*G0+m[5]*B0,b2=m[6]*R0+m[7]*G0+m[8]*B0;const l=(r2+g2+b2)/3;r2=(l+(r2-l)*sat)*lum;g2=(l+(g2-l)*sat)*lum;b2=(l+(b2-l)*sat)*lum;d[i]=r2;d[i+1]=g2;d[i+2]=b2}
 x.putImageData(im,0,0);return c}
/* salas del abordaje: la cubierta base con decorado propio */
function salaBg(k){const base=k==='hangar'?hueRot(bgA(),150,.9,.95):k==='maquinas'?hueRot(bgA(),165,1.25,.85):k==='puente'?hueRot(bgA(),-25,.9,1.05):bgA();
 const[c,x]=cv2(W,H);x.drawImage(base,0,0);const pools=[];
 const cajas=(X,Y,n)=>{for(let i=0;i<n;i++)x.drawImage(prop.crate,X+(i%3)*21,Y-((i/3)|0)*14)};
 const tubo=(x1,y1,x2,y2,col)=>{const hz=y1===y2;x.fillStyle=OUT;hz?x.fillRect(x1,y1-3,x2-x1,7):x.fillRect(x1-3,y1,7,y2-y1);x.fillStyle=col;hz?x.fillRect(x1,y1-2,x2-x1,5):x.fillRect(x1-2,y1,5,y2-y1);x.fillStyle='#ffffff40';hz?x.fillRect(x1,y1-2,x2-x1,1):x.fillRect(x1-2,y1,1,y2-y1);
  for(let t=hz?x1+12:y1+12;t<(hz?x2:y2)-6;t+=26){x.fillStyle='#1a1020';hz?x.fillRect(t,y1-3,3,7):x.fillRect(x1-3,t,7,3)}};
 if(k==='bodega'){cajas(110,190,6);cajas(470,130,5);cajas(150,90,3);cajas(470,300,3);
  for(let i=0;i<5;i++){x.fillStyle='#f2c14e';x.fillRect(250+i*30,250,14,2);x.fillRect(250+i*30,100,14,2)}}
 else if(k==='hangar'){for(const[X,Y]of[[90,80],[480,80],[90,250],[480,250]]){x.drawImage(prop.rack,X,Y);x.drawImage(prop.rack,X+28,Y)}
  for(let a=0;a<6.28;a+=.05){x.fillStyle='#f2c14e';x.fillRect(320+Math.cos(a)*70,180+Math.sin(a)*44,2,2)}x.fillStyle='#f2c14e';x.fillRect(300,176,40,4);x.fillRect(318,160,4,40)}
 else if(k==='pasillo'){for(let j=24;j<H-24;j+=8){x.fillStyle=((j/8)|0)%2?'#f2c14e':'#1a1020';x.fillRect(150,j,6,6);x.fillRect(W-156,j,6,6)}
  tubo(40,60,150,60,'#5a6690');tubo(W-150,60,W-40,60,'#5a6690');tubo(40,300,150,300,'#7a4a6a');tubo(W-150,300,W-40,300,'#7a4a6a');cajas(60,200,3);cajas(530,160,3)}
 else if(k==='maquinas'){const cx=320,cy=180;x.fillStyle=OUT;x.fillRect(cx-46,cy-34,92,68);x.fillStyle='#3a2a2a';x.fillRect(cx-44,cy-32,88,64);
  for(let i=0;i<4;i++){x.fillStyle='#5a3a30';x.fillRect(cx-40+i*22,cy-28,16,56);x.fillStyle='#ff9a3c';x.fillRect(cx-36+i*22,cy-20,8,40);x.fillStyle='#ffd34d';x.fillRect(cx-34+i*22,cy-16,4,32)}
  tubo(30,110,cx-46,110,'#8a5a40');tubo(cx+46,110,W-30,110,'#8a5a40');tubo(30,250,cx-46,250,'#6a4a3a');tubo(cx+46,250,W-30,250,'#6a4a3a');tubo(120,30,120,110,'#8a5a40');tubo(520,250,520,330,'#6a4a3a');
  pools.push([cx,cy,110,'#ff9a3c',.45])}
 else if(k==='puente'){x.fillStyle=OUT;x.fillRect(180,22,280,30);x.fillStyle='#0a1a2a';x.fillRect(182,24,276,26);for(let i=0;i<40;i++){x.fillStyle=['#5ce1ff','#2a6a88','#ffffff'][i%3];x.fillRect(186+Math.random()*268,26+Math.random()*22,1,1)}
  for(const X of[150,230,370,450]){x.drawImage(prop.cons,X,250);x.drawImage(prop.chair,X+5,270)}x.drawImage(prop.cons,300,96);
  pools.push([320,36,90,'#5ce1ff',.5],[162,258,30,'#5ce1ff',.5],[462,258,30,'#5ce1ff',.5])}
 if(pools.length)light(x,W,H,pools,0);return c}
const SALAN={bodega:'BODEGA DE CARGA',hangar:'HANGAR',pasillo:'PASILLO DE CARGA',maquinas:'SALA DE MÁQUINAS',puente:'PUENTE DE MANDO'};
const FONDOS={};
function fondo(k){if(FONDOS[k])return FONDOS[k];if(k.startsWith('pj|')){const q=k.split('|')[1];return FONDOS[k]=MOTOR.tinta?entintaFondo(fondoPJ(q),TINTA_PROPIA['pj.'+q]):fondoPJ(q)};if(k.includes('|'))return FONDOS[k]=construirEscenario(k);if(k.startsWith('sala_'))return FONDOS[k]=salaBg(k.slice(5));if(k.startsWith('propia_'))return FONDOS[k]=fondoPropia();const f={cubierta:()=>bgA(),base:()=>hueRot(bgA(),150,.9,.95),espacio:()=>bgB(),nebulosa:()=>hueRot(bgB(),60),rojo:()=>bgC(),hielo:()=>hueRot(bgC(),190,.7,1.1),selva:()=>hueRot(bgC(),95,.9,.95)}[k];return FONDOS[k]=f()}
const STARS=[...Array(110)].map((_,i)=>({x:Math.random()*W,y:Math.random()*H,z:1+i%3}));
