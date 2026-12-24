/* La Sombra del Leviatán: cuatro capitanes nuevos (Hessel Garra, Madre Okoro, Zhe la Silente y Barón Vantor).
   Su arte parte del capitán base: se recolorea (con el uniforme encima) y se le añaden piezas propias. */
const _GL={glow:1};
const _topY=q=>q[0]==='p'?Math.min(...q[1].filter((v,i)=>i%2)):q[0]==='e'?q[2]-q[4]:q[2];
const sinSombrero=P=>P.filter(q=>!(_topY(q)<5.8&&['#2b3a7a','#1a2350','#f2c14e','#f0f0f0','#1a1020','#4a5cb8'].includes(q.find(v=>typeof v==='string'&&v[0]==='#'))));
Object.assign(CAPITANES,{
 hessel:{n:'Hessel Garra',d:'Mercenario a medio reconstruir: +6 vida, recibe 1 de daño menos y empieza con el mortero de racimo.',vida:38,vel:78,arma:'mortero',coste:120,bonus:{armadura:1},hab:'sobrecarga',sinSomb:1,
  map:{'#a8323e':'#4a5040','#8f2a36':'#3a3f32','#6b3d2a':'#2a2420','#2e3150':'#2a2a2a'},
  extra:f=>[['e',13,4.6,3.7,2.4,'#d8a27c'],['l',10.6,3.4,12.6,7.4,.5,'#8a4a3a'],['r',4,13,3,9.5,'#7a8290'],['r',4,15,3,.7,'#ff4d4d',_GL],['r',4,18,3,.7,'#ff4d4d',_GL],['e',5.5,23.3,1.7,1.7,'#9aa2b0'],
   ['r',14,6,2.2,1.6,'#2a2a30'],['r',14.6,6.3,1,1,'#ff3030',_GL],['r',6,21.2,14,1.6,'#3a2a1a']]},
 okoro:{n:'Madre Okoro',fem:1,d:'Vieja reina del contrabando: +10% créditos, 40 créditos más, un tripulante extra al zarpar y lanzadardos tóxico.',vida:26,vel:86,arma:'dardos',coste:160,bonus:{suerte:.1,cr:40,trip:1},hab:'nube',
  map:{'#a8323e':'#5a2a6a','#8f2a36':'#43204f','#6b3d2a':'#d8d8d8','#2b3a7a':'#e08a2a','#1a2350':'#b0661a','#e6e9f5':'#e0c890',[SK]:'#7a4a30'},
  extra:f=>[['e',13,3,5,3,'#e08a2a'],['e',13,2.2,3.6,1.8,'#f0a848'],['e',13,4.6,1.4,1.2,'#5cff9a',_GL],
   ['l',15,10.4,19,11.6,.7,'#3a2418'],['r',18.6,10.6,1.6,1.4,'#5a3a24'],['e',19.6,8.6-f*.6,1.2,1,'#c8c8c8',{o:.5}],['e',20.6,6.4-f*.8,1.5,1.2,'#c8c8c8',{o:.35}]]},
 zhe:{n:'Zhe la Silente',fem:1,d:'Asesina sin voz: muy rápida, +15% de crítico y látigo de plasma. Poca vida.',vida:22,vel:104,arma:'latigo',coste:0,de:'Logro: Cazador de lugartenientes.',bonus:{crit:.15},hab:'sombra',sinSomb:1,
  map:{'#a8323e':'#1e1e2a','#8f2a36':'#14141c','#6b3d2a':'#14141c','#e6e9f5':'#3a3a4a','#2e3150':'#1a1a22'},
  extra:f=>[['p',[7.6,12,8.4,3,10.4,.4,15.6,.4,17.6,3,18.4,12,16.6,12.6,16,5.6,10,5.6,9.4,12.6],'#2a2a3a'],['p',[9.8,8.4,16.2,8.4,15.6,11.6,13,12.6,10.4,11.6],'#2a2a3a'],
   ['r',11,6.4,1.6,.8,'#5ce1ff',_GL],['r',14,6.4,1.6,.8,'#5ce1ff',_GL],['r',19.5,21.4,7,2.2,'#4a4a5a'],['r',26,21.6,.9,1,'#b07bff',_GL]]},
 vantor:{n:'Barón Vantor',d:'Noble arruinado con dinero escondido: su fortuna paga los sueldos de la tripulación y empieza con 150 créditos más.',vida:30,vel:80,arma:'pistola',coste:0,de:'Rango de capitán: Capitán de presa.',bonus:{cr:150,mecenas:1},hab:'torretas',sinSomb:1,
  map:{'#a8323e':'#4a1e5a','#8f2a36':'#361644','#6b3d2a':'#c8c8d0','#2e3150':'#1a1a22'},
  extra:f=>[['r',9.6,-.2,6.8,4.4,'#1a1a20'],['r',9.6,2.8,6.8,.9,'#7a1a2a'],['r',7.6,3.8,10.8,1.3,'#1a1a20'],['r',10.2,.2,1,3,'#3a3a44'],
   ['e',14.8,6.8,1.3,1.3,'#ffd34d',{o:.9}],['e',14.8,6.8,.8,.8,'#bfe8ff'],['l',15.8,7.4,16.6,12,.4,'#ffd34d'],['p',[11,12,15,12,14.4,16,13,17,11.6,16],'#f4f0e8']]}});
/* arte del capitán con el dibujo anterior: ya no lo usa el juego ni las películas (solo las maquetas, para comparar).
   El de ahora es capArte2 (capitanes-arte.js) */
function capArte(id,f,uni){const c=CAPITANES[id],b=CAPT(f,c.fem);return[...RE(c.sinSomb?sinSombrero(b):b,mapaCap(id,uni)),...(c.extra?c.extra(f):[])]}
Object.assign(HAB,{
 sobrecarga:{n:'Sobrecarga',d:'Durante 4 s disparas un 60% más rápido y recibes la mitad de daño.',cd:9},
 metralla:{n:'Lluvia de metralla',d:'Lanzas seis granadas a tu alrededor.',cd:7,cap:'hessel'},
 nube:{n:'Nube tóxica',d:'Sueltas una nube de veneno a tu alrededor durante 4 s.',cd:7},
 abanico:{n:'Abanico de dardos',d:'Lanzas diez dardos envenenados en abanico.',cd:5,cap:'okoro'},
 sombra:{n:'Paso de sombra',d:'Apareces a la espalda del enemigo más cercano y le das un golpe crítico.',cd:7},
 danza:{n:'Danza de cuchillas',d:'Cinco latigazos seguidos a los enemigos cercanos. Eres invulnerable mientras dura.',cd:8,cap:'zhe'},
 torretas:{n:'Escolta pagada',d:'Despliegas dos torretas doradas que disparan solas durante 6 s.',cd:12},
 oro:{n:'Bolsa explosiva',d:'Lanzas una bolsa de monedas trucada que estalla y suelta más bombas.',cd:8,cap:'vantor'}});
/* habilidades nuevas: devuelve true si la ha gestionado */
function usarHab2(k,p,cs,dx,dy){const S2=A2();
 if(k==='sobrecarga'){p.sobre=4;sfx('carga',p.x);for(let i=0;i<20;i++){const a=Math.random()*6.28;C.fx.push({x:p.x,y:p.y-6,vx:Math.cos(a)*50,vy:Math.sin(a)*50,life:.4,col:'#ff4d4d'})}return true}
 if(k==='metralla'){for(let i=0;i<6;i++){const a=i/6*6.283;S2.mor.push({x0:p.x,y0:p.y-6,tx:p.x+Math.cos(a)*55,ty:p.y+Math.sin(a)*42,t:-i*.04,dur:.5,dmg:11*cs.dano,area:30*areaMul(),n:0})}sfx('lanzar',p.x);return true}
 if(k==='nube'){S2.nub=S2.nub||[];S2.nub.push({x:p.x,y:p.y,t:4,r:78,v:3.2*cs.dano,tk:0});sfx('vapor',p.x);return true}
 if(k==='abanico'){const e=near(p.x,p.y,C.en,400),a0=e?Math.atan2(e.y-p.y,e.x-p.x):Math.atan2(dy,dx);
  for(let i=0;i<10;i++){const a=a0+(i-4.5)*.13;disparo(p.x,p.y-4,p.x+Math.cos(a)*50,p.y-4+Math.sin(a)*50,{vel:420,col:'#9fe870',dmg:3*cs.dano,life:.8});const b=C.bl[C.bl.length-1];b.ven=3*cs.dano;b.dardo=1}sfx('dardo',p.x);return true}
 if(k==='sombra'){const e=near(p.x,p.y,C.en,280);if(!e){p.dash={t:.18,vx:dx*380,vy:dy*380,dmg:0,hit:[]};p.inv=.3;return true}
  const humo=(x,y)=>{for(let i=0;i<16;i++){const a=Math.random()*6.28;C.fx.push({x,y:y-6,vx:Math.cos(a)*40,vy:Math.sin(a)*30,life:.35,col:i%2?'#2a2a3a':'#5ce1ff'})}};
  humo(p.x,p.y);const a=Math.atan2(e.y-p.y,e.x-p.x);p.x=Math.max(10,Math.min(CW-10,e.x+Math.cos(a)*(e.E.r+12)));p.y=Math.max(20,Math.min(CH-10,e.y+Math.sin(a)*(e.E.r+12)));p.face=e.x>p.x?1:-1;
  humo(p.x,p.y);p.inv=.5;golpe(e,20*cs.dano*2,'#5ce1ff',1);trasSombra(e,p,cs);sfx('tajo',p.x);return true}
 if(k==='danza'){p.inv=.7;for(let i=0;i<5;i++)setTimeout(()=>{if(!C||!C.pl)return;const q=C.pl,e=near(q.x,q.y,C.en,120,o=>o.hp>0);if(!e)return;const ang=Math.atan2(e.y-q.y,e.x-q.x);
   A2().lat.push({x:q.x,y:q.y-4,ang,len:Math.min(120,Math.hypot(e.x-q.x,e.y-q.y)+8),life:.18,col:'#5ce1ff',s:i%2?1:-1});golpe(e,12*cs.dano,'#5ce1ff');sfx('latigo',q.x)},i*110);return true}
 if(k==='torretas'){for(const s of[-1,1])S2.tor.push({w:null,x:p.x+s*20,y:p.y+8,t:6,cd:.4,dmg:3*cs.dano,alc:180,col:'#ffd34d',a:0,ap:0,oro:1});sfx('torretaN',p.x);return true}
 if(k==='oro'){const e=near(p.x,p.y,C.en,300),tx=e?e.x:p.x+dx*90,ty=e?e.y:p.y+dy*90;S2.mor.push({x0:p.x,y0:p.y-6,tx,ty,t:0,dur:.6,dmg:16*cs.dano,area:40*areaMul(),n:6,grande:1,oro:1});sfx('lanzar',p.x);return true}
 return false}
/* la nube de Okoro envenena a quien la cruza */
function actualizaHab2(dt){const S2=C.a2;if(!S2||!S2.nub)return;
 for(const n of S2.nub){if(n.sigue&&C.pl){n.x+=(C.pl.x-n.x)*Math.min(1,dt*5);n.y+=(C.pl.y-n.y)*Math.min(1,dt*5)}n.t-=dt;n.tk-=dt;if(n.tk<=0){n.tk=.5;for(const e of C.en)if(e.hp>0&&Math.hypot(e.x-n.x,(e.y-n.y)/.75)<n.r)envenenar(e,n.v)}
  if(Math.random()<.7){const a=Math.random()*6.28,r=Math.random()*n.r;C.fx.push({x:n.x+Math.cos(a)*r,y:n.y+Math.sin(a)*r*.75,vx:0,vy:-6,life:.7,col:Math.random()<.5?'#6ab84a':'#9fe870'})}}
 S2.nub=S2.nub.filter(n=>n.t>0)}
