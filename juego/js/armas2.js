/* La Sombra del Leviatán: seis armas nuevas.
   Tienda: látigo de plasma, lanzadardos tóxico y mortero de racimo.
   Reserva del mercado (renombre o planos del cofre): rayo de partículas, singularidad y torreta desplegable. */
Object.assign(ARMAS,{
 latigo:{n:'Látigo de plasma',d:'Un latigazo largo y estrecho que golpea a todo lo que alcanza en línea.',dano:8,cd:.75,alc:92,col:'#ff5ab4',tipo:'latigo',precio:65,icono:'lati',et:['energia','filo']},
 dardos:{n:'Lanzadardos tóxico',d:'Dardos rápidos que envenenan. El veneno se acumula y daña con el tiempo.',dano:2.5,cd:.38,alc:200,vel:430,col:'#9fe870',tipo:'dardo',ven:1.4,precio:60,icono:'dard',et:['balistica']},
 mortero:{n:'Mortero de racimo',d:'Un proyectil cae sobre el enemigo y suelta cinco bombas pequeñas alrededor.',dano:9,cd:1.9,alc:230,col:'#ffb35a',tipo:'mortero',n2:5,area:24,precio:90,icono:'mort',et:['explosivo']},
 haz:{n:'Rayo de partículas',d:'Rayo continuo que atraviesa. Cuanto más tiempo sigue al mismo blanco, más daña.',dano:.9,cd:.12,alc:190,col:'#ff6ad0',tipo:'haz',precio:95,icono:'haz',et:['energia'],res:200},
 singu:{n:'Singularidad',d:'Lanza una esfera que atrae a los enemigos cercanos y luego estalla.',dano:24,cd:2.8,alc:220,col:'#b07bff',tipo:'singu',area:64,precio:110,icono:'sing',et:['energia','explosivo'],res:400},
 torreta:{n:'Torreta desplegable',d:'Coloca una torreta que dispara sola durante 7 segundos. Hasta dos a la vez.',dano:5,cd:5.5,alc:170,col:'#ffd34d',tipo:'torreta',n2:2,precio:100,icono:'torr',et:['balistica','energia'],res:250}});

/* iconos: metal, latón y brillo, a mano como los demás */
Object.assign(ICON,{
 lati:[30,18,[['r',2,9,9,4,'#3a2a3a'],['r',3,9.5,7,1,'#6a4a6a'],['r',10,8.5,3,5,GM3],['e',11.5,11,1,1,'#ff5ab4',{glow:1}],
  ['p',[13,10,18,6,23,5,27,7,29,11,27,10,23,7.4,18,8.6,13.6,12],'#ff5ab4',{glow:1}],['p',[13,10.6,18,7,23,6,26.5,7.6,23,6.6,18,7.8],'#ffd0ec',{glow:1}]]],
 dard:[30,16,[['p',[3,9,7,9,8,14,4,14],'#4a3426'],['r',5,6,16,4.4,GM2],['r',5,6,16,1,GM1],['r',8,10.4,4,2,GM3],['r',21,7,5,2.4,GM3],
  ['r',13,4,5,2,'#3a6a3a'],['r',13.5,4.4,4,1,'#9fe870',{glow:1}],['l',25,8.2,29.5,8.2,.8,'#c8d0dc'],['p',[29,7.4,30,8.2,29,9],'#9fe870']]],
 mort:[28,20,[['p',[4,18,24,18,22,15,6,15],GM3],['p',[9,15,13,4,18,4,19,15],GM2],['p',[12.4,4,18.6,4,18,6,13,6],GM1],['r',13,3,5,1.4,GM4],
  ['e',15.5,10,2,2,'#ffb35a',{glow:1}],['r',6,15,16,1,GM1],['e',8,17,1,1,'#c9a227'],['e',20,17,1,1,'#c9a227']]],
 haz:[30,16,[['p',[3,9,7,9,8,14,4,14],'#4a3426'],['r',4,5,12,5,GM2],['e',16,7.5,3.4,3.4,GM3],['e',16,7.5,2,2,'#ff6ad0',{glow:1}],
  ['r',19,6.6,8,1.8,GM1],['r',19,6.6,8,.6,GM4],['r',26,6,2,3,GM3],['r',27.6,7,2.4,1,'#ffd0f0',{glow:1}],['r',6,10,4,1.6,GM3]]],
 sing:[26,20,[['p',[3,12,8,12,9,17,4,17],'#4a3426'],['r',4,8,8,5,GM2],['e',16,10,7,7,GM3],['e',16,10,5.4,5.4,'#1a0a2a'],['e',16,10,3.6,3.6,'#6a3ab0',{glow:1}],
  ['e',16,10,1.6,1.6,'#e8d0ff',{glow:1}],['l',10.4,4.6,21.6,15.4,.6,'#b07bff'],['l',10.4,15.4,21.6,4.6,.6,'#b07bff']]],
 torr:[26,22,[['p',[4,20,22,20,19,16,7,16],GM3],['r',11,11,4,5,GM2],['e',13,10,5,4,GM2],['e',13,9.4,4,3,GM1],['r',15,8.4,9,2,GM3],['r',15,8.4,9,.6,GM4],
  ['e',13,9.6,1.4,1.4,'#ffd34d',{glow:1}],['r',6,19,14,1,'#c9a227'],['r',7.6,16.6,1.2,3,GM4],['r',17.2,16.6,1.2,3,GM4]]]});

/* estado de las armas nuevas dentro del combate */
const A2=()=>C.a2||(C.a2={lat:[],mor:[],haz:[],sin:[],tor:[]});
/* devuelve true si el arma es de las nuevas y ya la ha gestionado */
function armaNueva(A,w,p,cs,cad,dmg,alc,pb){const t=A.tipo,S2=A2();
 if(!['latigo','dardo','mortero','haz','singu','torreta'].includes(t))return false;
 if(t==='torreta'){if(w.cd<=0&&C.en.length){w.cd=A.cd/cad;const mias=S2.tor.filter(q=>q.w===w);if(mias.length>=A.n2)mias[0].t=0;
   S2.tor.push({w,x:p.x+p.face*14,y:p.y+6,t:7,cd:.3,dmg,alc,col:A.col,a:0,ap:0});sfx('torretaN',p.x)}return true}
 const tg=near(p.x,p.y,C.en,alc+10);
 if(t==='haz'){if(!tg){w.hz=null;w.rampa=1;return true}
  if(w.hz!==tg){w.hz=tg;w.rampa=1}else w.rampa=Math.min(2,(w.rampa||1)+.08);
  const ox=p.x+p.face*8,oy=p.y-4,a=Math.atan2(tg.y-oy,tg.x-ox),x2=ox+Math.cos(a)*alc,y2=oy+Math.sin(a)*alc;p.face=tg.x>p.x?1:-1;
  S2.haz.push({x1:ox,y1:oy,x2,y2,k:w.rampa,col:A.col,life:.05});
  if(w.cd>0)return true;w.cd=A.cd/cad;
  for(const e of C.en){if(e.hp<=0||e.bajo)continue;const ex=e.x-ox,ey=e.y-oy,pr=ex*Math.cos(a)+ey*Math.sin(a);if(pr<0||pr>alc)continue;
   if(Math.abs(-ex*Math.sin(a)+ey*Math.cos(a))<e.E.r+3){let d=dmg*w.rampa,cr=Math.random()<cs.crit;if(cr)d*=2;golpe(e,d,A.col,cr)}}
  sfx('haz',ox);return true}
 if(!tg||w.cd>0)return true;
 w.cd=A.cd/cad;const ox=p.x+p.face*8,oy=p.y-4;p.face=tg.x>p.x?1:-1;
 if(t==='latigo'){const ang=Math.atan2(tg.y-p.y,tg.x-p.x);sfx('latigo',p.x);S2.lat.push({x:p.x,y:p.y-4,ang,len:alc,life:.18,col:A.col,s:Math.random()<.5?1:-1});
  for(const e of C.en){const dx=e.x-p.x,dy=e.y-p.y,pr=dx*Math.cos(ang)+dy*Math.sin(ang);if(pr<-4||pr>alc+e.E.r)continue;
   if(Math.abs(-dx*Math.sin(ang)+dy*Math.cos(ang))<e.E.r+9){let d=dmg,cr=Math.random()<cs.crit;if(cr)d*=2;golpe(e,d,A.col,cr)}}}
 else if(t==='dardo'){disparo(ox,oy,tg.x,tg.y,{vel:A.vel,col:A.col,dmg,perf:1+pb});const b=C.bl[C.bl.length-1];b.ven=A.ven*cs.dano*(1+.4*((w.a.t||1)-1));b.dardo=1;sfx('dardo',ox)}
 else if(t==='mortero'){S2.mor.push({x0:ox,y0:oy,tx:tg.x+(tg.vx||0)*.5,ty:tg.y+(tg.vy||0)*.5,t:0,dur:.5,dmg,area:A.area*areaMul(),n:A.n2+(w.a.t>=3?2:0),grande:1});sfx('lanzar',ox)}
 else if(t==='singu'){S2.sin.push({x:ox,y:oy,tx:tg.x,ty:tg.y,f:0,t:0,dmg,area:A.area*areaMul(),col:A.col});sfx('singu',ox)}
 return true}
/* el veneno se acumula: cada dardo suma daño por segundo y renueva la duración */
/* tope: hasta dónde se acumula (7 de serie; el veneno de reina llega al doble). Nunca baja el que ya tuviera */
function envenenar(e,v,tope=7){e.venS=Math.max(e.venS||0,Math.min(tope*C.cs.dano,(e.venS||0)+v));e.venT=3;e.venK=e.venK||.5}
function actualizaArmas2(dt){if(!C.a2&&!C.en.some(e=>e.venT>0))return;const S2=A2();
 for(const e of C.en)if(e.venT>0&&e.hp>0){e.venT-=dt;e.venK-=dt;if(e.venK<=0){e.venK=.5;golpe(e,e.venS*.5,'#9fe870');C.fx.push({x:e.x+(Math.random()-.5)*10,y:e.y-6,vx:0,vy:-22,life:.35,col:'#9fe870'})}if(e.venT<=0)e.venS=0}
 for(const l of S2.lat)l.life-=dt;S2.lat=S2.lat.filter(l=>l.life>0);
 for(const h of S2.haz)h.life-=dt;S2.haz=S2.haz.filter(h=>h.life>0);
 for(const m of S2.mor){m.t+=dt;if(m.t>=m.dur){m.fin=1;if(m.grande){explosion(m.tx,m.ty,m.area*1.1,m.dmg);for(let i=0;i<m.n;i++){const a=i/m.n*6.283+Math.random()*.5,r=22+Math.random()*16;
    S2.mor.push({x0:m.tx,y0:m.ty-4,tx:m.tx+Math.cos(a)*r,ty:m.ty+Math.sin(a)*r*.8,t:-i*.06,dur:.32,dmg:m.dmg,area:m.area,n:0})}}
   else explosion(m.tx,m.ty,m.area,m.dmg)}}S2.mor=S2.mor.filter(m=>!m.fin);
 for(const s of S2.sin){s.t+=dt;
  if(s.f===0){const d=Math.hypot(s.tx-s.x,s.ty-s.y),v=230*dt;if(d<=v||s.t>2){s.f=1;s.t=0;sfx('pulso',s.x)}else{s.x+=(s.tx-s.x)/d*v;s.y+=(s.ty-s.y)/d*v}}
  else{s.tk=(s.tk||0)-dt;if(s.tk<=0){s.tk=.2;for(const e of C.en)if(e.hp>0&&Math.hypot(e.x-s.x,e.y-s.y)<s.area+e.E.r)golpe(e,s.dmg*.14,'#b07bff')}
   for(const e of C.en){if(e.hp<=0||e.E.jefe||e.E.fija)continue;const dx=s.x-e.x,dy=s.y-e.y,d=Math.hypot(dx,dy);if(d<s.area*1.2&&d>3){const k=Math.min(d,(90+(s.area*1.2-d))*dt);e.x+=dx/d*k;e.y+=dy/d*k}}
   if(Math.random()<.8){const a=Math.random()*6.283,r=s.area*(.6+Math.random()*.5);C.fx.push({x:s.x+Math.cos(a)*r,y:s.y+Math.sin(a)*r*.8,vx:-Math.cos(a)*r*2.2,vy:-Math.sin(a)*r*1.8,life:.4,col:Math.random()<.5?'#b07bff':'#e8d0ff'})}
   if(s.t>=1.2){s.fin=1;explosion(s.x,s.y,s.area,s.dmg);C.pulsos.push({x:s.x,y:s.y,r:6,max:s.area,dmg:0,hit:C.en.slice(),col:'#b07bff'})}}}
 S2.sin=S2.sin.filter(s=>!s.fin);
 for(const q of S2.tor){q.t-=dt;q.cd-=dt;q.ap=Math.min(1,q.ap+dt*4);const e=near(q.x,q.y,C.en,q.alc);if(e){q.a=Math.atan2(e.y-q.y+4,e.x-q.x);if(q.cd<=0&&q.ap>=1){q.cd=.36;
   disparo(q.x+Math.cos(q.a)*8,q.y-6+Math.sin(q.a)*8,e.x,e.y,{vel:360,col:q.col,dmg:q.dmg,perf:1});sfx('torretaN',q.x)}}}
 S2.tor=S2.tor.filter(q=>q.t>0)}
/* dibujo: lo sólido va antes de la capa de luz; los rayos y el plasma, después */
function dibujaArmas2(g){const S2=C.a2;if(!S2)return;
 for(const q of S2.tor){const s=q.ap,y=q.y-(1-s)*6,parp=q.t<1.5&&(C.t*10|0)%2;g.globalAlpha=parp?.5:1;
  g.fillStyle='#0008';g.fillRect(q.x-8,q.y+2,16,3);g.fillStyle='#35373f';g.fillRect(q.x-7,y-2,14,4);g.fillStyle='#4c4f58';g.fillRect(q.x-3,y-7,6,6);
  g.fillStyle='#71747d';g.fillRect(q.x-4,y-10,8,4);g.save();g.translate(q.x,y-8);g.rotate(q.a);g.fillStyle='#35373f';g.fillRect(0,-1.5,10,3);g.fillStyle='#8f929a';g.fillRect(0,-1.5,10,1);g.restore();
  g.fillStyle='#ffd34d';g.fillRect(q.x-1,y-9,2,2);g.globalAlpha=1}
 for(const m of S2.mor){const k=Math.max(0,m.t/m.dur);if(m.t<0)continue;const x=m.x0+(m.tx-m.x0)*k,y=m.y0+(m.ty-m.y0)*k-Math.sin(k*Math.PI)*(m.grande?70:22);
  g.fillStyle='#0006';g.fillRect(m.tx-3*k,m.ty,6*k,2);g.fillStyle='#2e3642';g.fillRect(x-(m.grande?2.5:1.5),y-(m.grande?2.5:1.5),m.grande?5:3,m.grande?5:3);g.fillStyle='#ffb35a';g.fillRect(x-.5,y-.5,1,1)}}
function dibujaArmas2Luz(g){const S2=C.a2;if(!S2)return;
 for(const h of S2.haz){const w=1+h.k;for(const[a,c]of[[w*3,h.col],[w,'#ffffff']]){g.strokeStyle=c;g.globalAlpha=a===w*3?.45:.95;g.lineWidth=a;g.beginPath();g.moveTo(h.x1,h.y1);
   const n=8;for(let i=1;i<=n;i++){const k=i/n;g.lineTo(h.x1+(h.x2-h.x1)*k+(i<n?(Math.random()-.5)*h.k*1.6:0),h.y1+(h.y2-h.y1)*k+(i<n?(Math.random()-.5)*h.k*1.6:0))}g.stroke()}g.globalAlpha=1}
 for(const l of S2.lat){const k=l.life/.18,c=Math.cos(l.ang),s=Math.sin(l.ang),cx=-s*l.s,cy=c*l.s;
  for(const[wd,col,al]of[[4,l.col,.4*k],[1.6,'#ffd0ec',k]]){g.strokeStyle=col;g.globalAlpha=al;g.lineWidth=wd;g.beginPath();g.moveTo(l.x,l.y);
   g.quadraticCurveTo(l.x+c*l.len*.5+cx*l.len*.35*k,l.y+s*l.len*.5+cy*l.len*.35*k,l.x+c*l.len,l.y+s*l.len);g.stroke()}g.globalAlpha=1;
  g.fillStyle='#ffffff';g.fillRect(l.x+c*l.len-1.5,l.y+s*l.len-1.5,3,3)}
 for(const s of S2.sin){const r=s.f?8+Math.sin(C.t*30)*1.5:5;g.fillStyle='#b07bff';g.globalAlpha=.35;g.beginPath();g.arc(s.x,s.y,r*2,0,7);g.fill();
  g.globalAlpha=1;g.fillStyle='#e8d0ff';g.beginPath();g.arc(s.x,s.y,r*.6,0,7);g.fill();g.globalCompositeOperation='source-over';g.fillStyle='#0a0414';g.beginPath();g.arc(s.x,s.y,r*.45,0,7);g.fill();g.globalCompositeOperation='lighter';
  if(s.f){g.strokeStyle='#b07bff';g.globalAlpha=.5;g.lineWidth=1;g.beginPath();g.ellipse(s.x,s.y,s.area*(1.2-((s.t*1.5)%1)*.8),s.area*.8*(1.2-((s.t*1.5)%1)*.8),0,0,7);g.stroke();g.globalAlpha=1}}
 for(const b of C.bl)if(b.dardo){g.strokeStyle='#e8ffd8';g.lineWidth=1;const v=Math.hypot(b.vx,b.vy)||1;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x-b.vx/v*6,b.y-b.vy/v*6);g.stroke()}}
