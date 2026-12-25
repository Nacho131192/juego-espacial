/* La Sombra del Leviatán: la nave en combate.
   - Posturas: Fuego, Defensa y Huida. Se cambian con E (o 1, 2 y 3) y, en el móvil, tocándolas. Se guardan en P.nave.postura
   - Habilidad propia según el estilo de la nave (los mismos estilos de los cazas: ESTILO_NAVE, js/cazas.js)
   - Experiencia: el botín recogido en el espacio sube de nivel a la nave (P.nave.nivel) y da cartas de nave.
     Los atributos se suman en P.nave.cst y las mejoras de una sola vez van en P.nave.chm */

/* ---------- posturas ---------- */
/* cad cadencia · esc carga del escudo · vel velocidad · dan daño que recibes · llama largo de la estela */
const POSTURAS={
 fuego:{n:'Fuego',d:'Disparas un 20% más rápido, pero el escudo carga a la mitad.',cad:1.2,esc:.5,vel:1,dan:1,llama:1,col:'#ff9a3c'},
 defensa:{n:'Defensa',d:'El escudo carga el doble y recibes un 25% menos de daño, pero vas más lento.',cad:1,esc:2,vel:.78,dan:.75,llama:.6,col:'#5ce1ff'},
 huida:{n:'Huida',d:'Corres un 30% más, pero disparas un 30% más despacio.',cad:.7,esc:1,vel:1.3,dan:1,llama:1.9,col:'#7dffb4'}};
const POST_K=Object.keys(POSTURAS),POST_NADA={cad:1,esc:1,vel:1,dan:1,llama:1};
/* en el prólogo no hay posturas: aún no se han enseñado */
const conPosturas=()=>!!(C&&C.ship&&!C.cfg.guion);
const posturaK=()=>POSTURAS[P&&P.nave&&P.nave.postura]?P.nave.postura:'fuego';
const postura=()=>conPosturas()?POSTURAS[posturaK()]:POST_NADA;
function ponPostura(k){if(!conPosturas()||C.estado!=='jugando'||!POSTURAS[k]||k===posturaK()||C.postT>0)return;P.nave.postura=k;C.postT=.35;C.postF=.5;C.posturas=(C.posturas||0)+1;sfx({fuego:'torretaPon',defensa:'escudo',huida:'embestida'}[k]);hudCombate(false)}
const sigPostura=()=>ponPostura(POST_K[(POST_K.indexOf(posturaK())+1)%POST_K.length]);
/* el piloto automático (simulador y pruebas) también cambia de postura */
function autoPostura(){const p=C.pl,v=p.hp/p.max,cerca=C.en.filter(e=>Math.hypot(e.x-p.x,e.y-p.y)<110).length;ponPostura(v<.3&&cerca>2?'huida':v<.55?'defensa':'fuego')}
/* iconos de las posturas, dibujados a mano: cañón, escudo y estela */
const ICO_POST={fuego:'<path d="M3 7h9v4H3zM12 5h3v8h-3z"/><path class="b" d="M17 8h4v2h-4zM17 4l3-1v2zM17 14l3 1v-2z"/>',defensa:'<path d="M11 1l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V4z"/><path class="b" d="M11 4l5 2v4c0 3-2 5-5 7z"/>',huida:'<path d="M9 9l11-7-5 9 5 9z"/><path class="b" d="M1 6h7v2H1zM3 10h6v2H3zM1 14h7v2H1z"/>'};
const htmlPosturas=()=>`<div class="posturas" id="hpos" role="group" aria-label="Postura de la nave">${POST_K.map((k,i)=>`<button data-a="post" data-v="${k}" style="--pc:${POSTURAS[k].col}" aria-label="Postura ${POSTURAS[k].n}: ${POSTURAS[k].d}"><svg viewBox="0 0 22 22" aria-hidden="true">${ICO_POST[k]}</svg><span>${POSTURAS[k].n}</span><i>${i+1}</i></button>`).join('')}</div>`;
function pintaPosturas(){const d=document.getElementById('hpos');if(!d)return;const k=posturaK();for(const b of d.children)b.classList.toggle('on',b.dataset.v===k)}

/* ---------- atributos ganados con cartas ---------- */
const nst=k=>P&&P.nave&&P.nave.cst&&P.nave.cst[k]||0;
const nhm=id=>!!(P&&P.nave.chm&&P.nave.chm.includes(id));

/* ---------- habilidad de cada estilo ---------- */
Object.assign(HAB,{
 barrera:{n:'Fuego de barrera',d:'La proa escupe una ráfaga pesada que atraviesa a los enemigos y borra las balas que tenga delante.',cd:9,nave:1},
 bordada:{n:'Bordada',d:'Los cañones de las dos bandas disparan a la vez. Cuanto más cerca, mejor.',cd:7,nave:1},
 salto:{n:'Salto de contrabando',d:'Un acelerón que te hace intocable y deja humo y minas detrás.',cd:7,nave:1},
 campana:{n:'Campana de luz',d:'Repara el casco y los cazas, borra las balas cercanas y aparta a los enemigos.',cd:13,nave:1},
 crias:{n:'Suelta de crías',d:'Nueve crías persiguen a los enemigos y los envenenan.',cd:9,nave:1},
 prismas:{n:'Corona de prismas',d:'Durante 3 s, los prismas que giran a tu alrededor devuelven las balas enemigas.',cd:11,nave:1},
 canto:{n:'Canto del leviatán',d:'Una onda enorme que daña y deja quietos a los enemigos.',cd:12,nave:1},
 glifo:{n:'Glifos del Arca',d:'Cinco columnas de luz caen sobre los enemigos más cercanos.',cd:10,nave:1}});
const HAB_ESTILO={industrial:'andanada',armada:'barrera',corsario:'bordada',contrabando:'salto',mision:'campana',enjambre:'crias',velo:'prismas',leviatan:'canto',precursor:'glifo'};
const habNave=id=>HAB_ESTILO[estiloCaza(id)]||'andanada';
const MEJ_NAVE={andanada:{id:'na_mas',n:'Santabárbara llena',d:'La andanada lanza 5 misiles más.'},barrera:{id:'nb_larga',n:'Barrera larga',d:'El fuego de barrera dura casi el doble.'},bordada:{id:'no_fuego',n:'Bala roja',d:'Cada bala de la bordada estalla e incendia al dar.'},
 salto:{id:'ns_dos',n:'Doble salto',d:'Puedes saltar dos veces antes de recargar.'},campana:{id:'nc_escudo',n:'Bendición',d:'La campana también carga el escudo entero y repara más.'},crias:{id:'nr_mas',n:'Puesta doble',d:'Sueltas seis crías más.'},
 prismas:{id:'np_larga',n:'Talla fina',d:'La corona dura 2 s más.'},canto:{id:'nt_largo',n:'Canto grave',d:'El canto llega más lejos y los deja quietos 1 s más.'},glifo:{id:'ng_mas',n:'Escritura completa',d:'Caen tres columnas más y pegan más fuerte.'}};
/* k: habilidad · dx, dy: dirección en la que te mueves (o la última) */
function usarHabNave(k,dx,dy){const p=C.pl,u=P.nave.up,D=(8+u.canon*2)*(1+nst('hab'))*(nhm('nh_fuerte')?1.3:1),[nx,ny]=anch(...C.d.nose),ang=p.ang??-Math.PI/2,dos=C.d.id==='bandera';
 const tiro=(x,y,a,o)=>{disparo(x,y,x+Math.cos(a)*50,y+Math.sin(a)*50,o);return C.bl[C.bl.length-1]};
 if(k==='andanada'){const n=8+(nhm('na_mas')?5:0);for(let i=0;i<n;i++)tiro(nx,ny,ang+(i-(n-1)/2)*.32*8/n,{vel:150,col:'#ff9a3c',dmg:D,area:26,life:3}).mis=1;sfx('misiles',p.x)}
 else if(k==='barrera'){p.barrera={t:nhm('nb_larga')?2.2:1.25,tk:0,d:D*.62};sfx('barrera',p.x)}
 else if(k==='bordada'){const n=dos?11:7;for(const s of[-1,1])for(let i=0;i<n;i++){const q=(i-(n-1)/2),bx=p.x+Math.cos(ang)*q*9,by=p.y+Math.sin(ang)*q*9,b=tiro(bx,by,ang+s*Math.PI/2+q*.05,{vel:330,col:'#ffb35a',dmg:D*.95,life:.85,perf:2,area:nhm('no_fuego')?24:0});b.gordo=1.7;b.empuja=1;if(nhm('no_fuego'))b.fuego=1;C.fx.push({x:bx+Math.cos(ang+s*1.571)*18,y:by+Math.sin(ang+s*1.571)*18,vx:0,vy:0,life:.2,ramp:1})}if(OPC.sacudida)C.shake=.22;sfx('bordada',p.x)}
 else if(k==='salto'){p.dash={t:.34,vx:dx*560,vy:dy*560,dmg:D*1.3,hit:[]};p.inv=.7;C.humo={x:p.x,y:p.y,t:3,r:74};for(let i=0;i<4;i++)C.minas.push({x:p.x+dx*i*26,y:p.y+dy*i*26,t:-.1*i,dmg:D*1.3,area:38});if(nhm('ns_dos')){if(!p.usada){p.usada=1;p.hab=.35}else p.usada=0}sfx('siembra',p.x)}
 else if(k==='campana'){const b=nhm('nc_escudo'),c=Math.round(p.max*(b?.13:.09));p.hp=Math.min(p.max,p.hp+c);C.nums.push({x:p.x,y:p.y-30,v:c,life:.9,col:'#9fffb0'});for(const f of C.ft)f.f.hp=Math.min(fmax(f.f),f.f.hp+Math.ceil(fmax(f.f)*.35));if(b&&u.escudo)p.shield=1;C.pulsos.push({x:p.x,y:p.y,r:10,max:190,dmg:D*1.1,hit:[],col:'#ffe3a0',borra:1,empuje:2.4});sfx('campana',p.x)}
 else if(k==='crias'){const n=9+(nhm('nr_mas')?6:0);for(let i=0;i<n;i++){const b=tiro(p.x,p.y,ang+(i/n)*6.283,{vel:120,col:'#9fe870',dmg:D*.6,life:3.6});b.mis=1;b.ven=2.4*(1+nst('hab'))}sfx('larva',p.x)}
 else if(k==='prismas'){p.prisma=3+(nhm('np_larga')?2:0);sfx('prismas',p.x)}
 else if(k==='canto'){const l=nhm('nt_largo');C.pulsos.push({x:p.x,y:p.y,r:10,max:l?330:240,dmg:D*1.3,hit:[],col:'#7fe3ff',aturde:l?2.6:1.6,empuje:.4});C.pulsos.push({x:p.x,y:p.y,r:10,max:l?330:240,dmg:D*.5,hit:[],col:'#c8f4ff',espera:.25,empuje:.2});sfx('cantoNave',p.x)}
 else if(k==='glifo'){const n=5+(nhm('ng_mas')?3:0),L=[...C.en].filter(e=>e.hp>0&&!e.bajo&&e.k!=='mina').sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y)).slice(0,n);C.glifos=C.glifos||[];for(let i=0;i<n;i++){const e=L[i%Math.max(1,L.length)];C.glifos.push({e:i<L.length?e:null,x:e?e.x+(i<L.length?0:(Math.random()-.5)*50):p.x+Math.cos(i)*80,y:e?e.y+(i<L.length?0:(Math.random()-.5)*50):p.y+Math.sin(i)*80,t:.55+i*.06,r:36,dmg:D*(nhm('ng_mas')?2.3:1.8)})}sfx('cetro',p.x)}}
/* lo que dura más de un instante */
function actualizaNave(dt){if(!C.ship)return;const p=C.pl;C.postT=(C.postT||0)-dt;C.postF=(C.postF||0)-dt;if(window.__auto&&!C.cfg.guion&&(C.autoP=(C.autoP||0)-dt)<=0){C.autoP=1;autoPostura()}
 const B=p.barrera;if(B){B.t-=dt;B.tk-=dt;const a=p.ang??-Math.PI/2,[nx,ny]=anch(...C.d.nose);if(B.tk<=0){B.tk=.12;for(const s of[-1,1]){const x=nx-Math.sin(a)*s*8,y=ny+Math.cos(a)*s*8;disparo(x,y,x+Math.cos(a)*50,y+Math.sin(a)*50,{vel:400,col:'#ffe08a',dmg:B.d,perf:4,life:1.2});C.bl[C.bl.length-1].gordo=1.6}sfx('laser')}
  for(const b of C.eb){const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy);if(d<190&&(dx*Math.cos(a)+dy*Math.sin(a))/(d||1)>.86){b.life=0;C.fx.push({x:b.x,y:b.y,vx:0,vy:0,life:.15,col:'#ffe08a',big:1})}}if(B.t<=0)p.barrera=null}
 if(p.prisma>0){p.prisma-=dt;const R=Math.max(spr.ship[0].width,spr.ship[0].height)/2+12;for(const b of C.eb){if(b.life<=0)continue;const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy)||1;if(d<R&&b.vx*dx+b.vy*dy<0){b.life=0;const v=Math.hypot(b.vx,b.vy)*1.6,e=near(b.x,b.y,C.en,260),a=e?Math.atan2(e.y-b.y,e.x-b.x):Math.atan2(dy,dx);C.bl.push({x:b.x,y:b.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,col:'#a8e0f4',life:1.6,dmg:(b.dmg*2.4+4)*(1+nst('hab')),area:0,perf:2,hit:[]});C.devueltas=(C.devueltas||0)+1}}}
 if(C.glifos&&C.glifos.length){for(const g of C.glifos){g.t-=dt;if(g.e&&g.e.hp>0&&g.t>.2){g.x+=(g.e.x-g.x)*Math.min(1,dt*9);g.y+=(g.e.y-g.y)*Math.min(1,dt*9)}if(g.t<=0){for(const e of C.en)if(e.hp>0&&!e.bajo&&Math.hypot(e.x-g.x,e.y-g.y)<g.r+e.E.r*.5)golpe(e,g.dmg,'#ffd86a');sfx('laser');C.fx.push({x:g.x,y:g.y,vx:0,vy:0,life:.14,col:'#ffe3a0',ring:1});for(let i=0;i<12;i++){const a=i/12*6.283;C.fx.push({x:g.x,y:g.y,vx:Math.cos(a)*70,vy:Math.sin(a)*70-20,life:.4,col:i%2?'#ffd86a':'#fff6d8'})}}}C.glifos=C.glifos.filter(g=>g.t>0)}
 if(C.t>3&&!C.cfg.guion)grito('posturas',TACTIL?'¡Capitán! ¡Toca Fuego, Defensa o Huida para cambiar de postura!':`¡Capitán! ¡Cambia de postura con ${PAD.on?'LB y RB':'la '+nomTecla(teclaDe('post'))}: Fuego, Defensa o Huida!`)}
/* dibujo: aura de la postura bajo la nave, corona de prismas y glifos */
function dibujaPostura(g){if(!conPosturas()||C.muerte)return;const p=C.pl,Q=postura(),s=spr.ship[0],R=Math.max(s.width,s.height)/2+3,f=Math.max(0,C.postF||0)/.5,k=posturaK();g.save();g.translate(p.x,p.y);g.rotate((p.ang??-Math.PI/2)+Math.PI/2);g.strokeStyle=Q.col;g.globalAlpha=.22+.6*f;g.lineWidth=1.4+2*f;
 if(k==='fuego'){g.beginPath();g.arc(0,0,R,-2.1,-1.04);g.stroke()}else if(k==='defensa'){for(const a of[-1.57,0,1.57,3.14]){g.beginPath();g.arc(0,0,R,a-.5,a+.5);g.stroke()}}else{for(const x of[-1,1]){g.beginPath();g.moveTo(x*R*.55,R*.2);g.lineTo(x*R*.75,R*.95);g.stroke()}}g.restore();
 if(f>0){g.globalAlpha=f*.5;g.strokeStyle=Q.col;g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,R+(1-f)*26,0,6.283);g.stroke()}g.globalAlpha=1}
function dibujaHabNave(g){if(!C.ship)return;const p=C.pl,T=C.t;if(p.prisma>0){const s=spr.ship[0],R=Math.max(s.width,s.height)/2+12,a0=p.prisma<.6&&(T*14|0)%2?.35:1;g.globalAlpha=a0;for(let i=0;i<8;i++){const a=T*2.2+i*.785,x=p.x+Math.cos(a)*R,y=p.y+Math.sin(a)*R;g.save();g.translate(x,y);g.rotate(a+T);g.fillStyle='#07101c';g.beginPath();g.moveTo(0,-7);g.lineTo(4.4,0);g.lineTo(0,7);g.lineTo(-4.4,0);g.fill();g.fillStyle='#6ab8e8';g.beginPath();g.moveTo(0,-6);g.lineTo(3.5,0);g.lineTo(0,6);g.lineTo(-3.5,0);g.fill();g.fillStyle='#e0f6ff';g.beginPath();g.moveTo(0,-6);g.lineTo(0,6);g.lineTo(-3.5,0);g.fill();g.restore()}g.globalAlpha=1}
 for(const q of C.glifos||[]){const k=1-Math.max(0,q.t)/.55,b=(T*16|0)%2;g.strokeStyle=b?'#ffd86a':'#a8842e';g.lineWidth=1.2;g.globalAlpha=.4+.6*Math.max(0,k);g.beginPath();g.arc(q.x,q.y,q.r,0,6.283);g.stroke();g.beginPath();for(let i=0;i<5;i++){const a=T*3+i*2.513;g[i?'lineTo':'moveTo'](q.x+Math.cos(a)*q.r*.8,q.y+Math.sin(a)*q.r*.8)}g.closePath();g.stroke();if(q.t<.12){g.globalCompositeOperation='lighter';g.globalAlpha=.8;const gr=g.createLinearGradient(q.x-q.r*.5,0,q.x+q.r*.5,0);gr.addColorStop(0,'rgba(255,216,106,0)');gr.addColorStop(.5,'rgba(255,246,216,.95)');gr.addColorStop(1,'rgba(255,216,106,0)');g.fillStyle=gr;g.fillRect(q.x-q.r*.5,0,q.r,q.y+6);g.globalCompositeOperation='source-over'}g.globalAlpha=1}}

/* ---------- experiencia y cartas de nave ---------- */
const xpNaveCap=n=>n*9+10;
Object.assign(ICON,{
 n_canon:[28,22,[['r',3,7,14,8,GM2],['r',17,8.4,8,5.2,GM1],['r',25,7.6,2,6.8,GM4],['e',7,16.6,3.4,3.4,GM3],['e',14,16.6,3.4,3.4,GM3],['r',4,8,12,1.4,GM4],['r',20,10,3,1.6,ENG,{glow:1}]]],
 n_cad:[26,26,[['e',13,13,10,10,GM3],['e',13,13,7.6,7.6,VID],...[0,1,2,3,4,5].map(i=>{const a=i*1.047;return['r',13+Math.cos(a)*4.8-1.4,13+Math.sin(a)*4.8-1.4,2.8,2.8,LAT2]}),['e',13,13,1.7,1.7,ENG,{glow:1}]]],
 n_casco:[26,24,[['p',[2,4,24,4,24,16,13,23,2,16],GM2],['r',4,6,8,5,GM1],['r',14,6,8,5,GM1],['r',4,12.4,8,4,GM3],['r',14,12.4,8,4,GM3],['r',12.2,5,1.6,15,VID],...[[4.6,6.6],[10.4,6.6],[14.6,6.6],[20.4,6.6]].map(([x,y])=>['r',x,y,1,1,GM4])]],
 n_motor:[24,28,[['p',[6,2,18,2,20,10,17,15,7,15,4,10],GM2],['r',7,4,10,3,GM1],['r',6,15,12,2.4,GM4],['p',[7,17.4,17,17.4,12,27.4],ENG,{glow:1}],['p',[9.4,17.4,14.6,17.4,12,23],'#ffe0a0',{glow:1}]]],
 n_escudo:[26,26,[['e',13,13,11,11,'#123244'],['e',13,13,9.6,9.6,'#1e5a78'],['e',13,13,7.6,7.6,'#0e2430'],['p',[13,6.6,17,14,13,19,9,14],GM4],['l',5,8,8.4,4.8,1,'#a8f0ff',{glow:1}],['l',20,20,22,17,1,'#5ce1ff',{glow:1}]]],
 n_torreta:[26,24,[['e',13,18,9,4.4,GM3],['r',5,13,16,5,GM2],['e',13,12,6,5,GM1],['r',9.4,2,2.4,9,GM4],['r',14.2,2,2.4,9,GM4],['e',13,12,2.2,2.2,'#7fd8e8',{glow:1}]]],
 n_caza:[26,24,[['p',[13,2,16.4,10,24,17,24,20,16,17.4,13,21.6,10,17.4,2,20,2,17,9.6,10],GM2],['p',[13,2,16.4,10,24,17,24,20,16,17.4,13,21.6],GM3],['p',[13,6,14.8,11,11.2,11],'#7fd8e8',{glow:1}],['r',11.8,19.4,2.4,2.4,ENG,{glow:1}]]],
 n_garfio:[24,26,[['l',12,2,12,16,1.6,GM4],['e',12,3.4,2.4,2.4,GM2],['l',12,16,5,19,1.8,GM3],['l',5,19,4,13,1.8,GM3],['l',12,16,19,19,1.8,GM3],['l',19,19,20,13,1.8,GM3],['l',12,16,12,23,1.8,GM3],['e',12,16,1.6,1.6,LAT2]]],
 n_hab:[26,26,[['p',[13,1,16,10,25,13,16,16,13,25,10,16,1,13,10,10],LAT2],['p',[13,1,16,10,13,13],'#f0d090'],['p',[1,13,10,10,13,13],'#f0d090'],['e',13,13,2.6,2.6,'#fff0c0',{glow:1}]]],
 n_perfora:[28,20,[['p',[2,6,16,6,26,10,16,14,2,14],LAT2],['p',[16,6,26,10,16,14],GM4],['l',2.4,7,16,7,.8,'#f0d090'],['r',5,6,1.6,8,LAT],['r',9,6,1.6,8,LAT],['l',1,3,8,3,.8,ENG,{glow:1}],['l',1,17,8,17,.8,ENG,{glow:1}]]],
 n_explosiva:[24,26,[['e',11,16,8.6,8.6,GM3],['e',11,16,7,7,GM2],['e',8,12.6,2,2,GM4],['r',14.6,6.4,4,4,LAT],['l',17.4,6.6,20.4,2.6,.8,CUE2],['e',21,2.2,1.8,1.8,ENG,{glow:1}],['r',7,15,8,2,HAZ]]],
 n_popa:[24,28,[['p',[12,1,16,8,16,18,8,18,8,8],GM2],['r',9.4,8,5.2,6,GM3],['r',9.6,18,1.8,6,GM4],['r',12.6,18,1.8,6,GM4],['e',10.5,25.6,1.4,1.4,ENG,{glow:1}],['e',13.5,25.6,1.4,1.4,ENG,{glow:1}],['r',11,3.6,2,3,'#7fd8e8',{glow:1}]]],
 n_reactivo:[26,24,[...[0,1,2].flatMap(j=>[0,1,2].map(i=>['r',3+i*7,3+j*6.4,6,5.4,(i+j)%2?GM2:GM1])),['l',15,1,11,11,1.2,ENG,{glow:1}],['l',11,11,15,13,1.2,ENG,{glow:1}],['l',15,13,11,23,1.2,ENG,{glow:1}]]],
 n_burbuja:[26,26,[['e',10,14,8,8,'#1e5a78'],['e',10,14,6.4,6.4,'#0e2430'],['e',17,10,7,7,'#2a7a9a'],['e',17,10,5.6,5.6,'#123244'],['l',12,7,14.4,5,1,'#a8f0ff',{glow:1}],['l',4.4,11,6.4,8.6,1,'#5ce1ff',{glow:1}]]]});
/* ef: se suma en P.nave.cst · si: cuándo puede salir · una: solo una vez (va a P.nave.chm) */
const CARTAS_NAVE=[
 {id:'n_dano',ico:'n_canon',n:'Cañón calibrado',d:'+12% daño del cañón y de las torretas.',ef:{dano:.12}},
 {id:'n_cad',ico:'n_cad',n:'Cargador automático',d:'+8% cadencia de todas las armas de la nave.',ef:{cad:.08}},
 {id:'n_casco',ico:'n_casco',n:'Mamparos dobles',d:'+12 de casco y reparas 12.',ef:{casco:12}},
 {id:'n_motor',ico:'n_motor',n:'Motores afinados',d:'+7% velocidad de la nave.',ef:{vel:.07}},
 {id:'n_escudo',ico:'n_escudo',n:'Condensador',d:'El escudo carga un 25% más rápido.',ef:{esc:.25},si:()=>P.nave.up.escudo>0},
 {id:'n_torreta',ico:'n_torreta',n:'Torretas engrasadas',d:'+30% daño de las torretas.',ef:{tor:.3},si:()=>P.nave.up.torretas>0},
 {id:'n_caza',ico:'n_caza',n:'Escuadrilla entrenada',d:'+18% daño de tus cazas.',ef:{caza:.18},si:()=>capHangar(P)>0&&P.flota.length>0},
 {id:'n_iman',ico:'n_garfio',n:'Garfios de carga',d:'Recoges el botín desde más lejos.',ef:{iman:40}},
 {id:'n_hab',ico:'n_hab',n:'Artillería de bordo',d:'+20% daño de la habilidad de la nave.',ef:{hab:.2}},
 {id:'n_perfora',ico:'n_perfora',rar:'rara',una:1,n:'Bala perforante',d:'El cañón atraviesa a un enemigo más.'},
 {id:'n_explosiva',ico:'n_explosiva',rar:'rara',una:1,n:'Munición explosiva',d:'Uno de cada cuatro disparos del cañón estalla.'},
 {id:'n_popa',ico:'n_popa',rar:'rara',una:1,n:'Cañón de popa',d:'Cada disparo sale también hacia atrás, a media fuerza.'},
 {id:'n_reactivo',ico:'n_reactivo',rar:'rara',una:1,n:'Casco reactivo',d:'Recibes un 12% menos de daño.'},
 {id:'n_burbuja',ico:'n_burbuja',rar:'rara',una:1,n:'Doble burbuja',d:'El escudo aguanta dos golpes antes de caer.',si:()=>P.nave.up.escudo>0},
 {id:'n_coronas',ico:'c_elite',rar:'rara',ef:{elite:.25},n:'Rompequillas',d:'+25% daño contra élites y jefes.'}];
const NAVE_HAB_GEN=[{id:'nh_rapida',n:'Recarga de bordo',d:'La habilidad de la nave recarga un 20% antes.'},{id:'nh_fuerte',n:'Carga doble',d:'La habilidad de la nave hace un 30% más de daño.'}];
function cartasNave(n=3){const m=CARTAS_NAVE.filter(c=>!(c.una&&nhm(c.id))&&(!c.si||c.si())).map(c=>({c:{...c,tipo:'Nave',rar:c.rar||'comun'},w:c.rar?.45:1})),h=habNave(),op=[];
 for(const q of[MEJ_NAVE[h],...NAVE_HAB_GEN])if(q&&!nhm(q.id))m.push({c:{...q,una:1,tipo:HAB[h].n,rar:'rara',ico:'n_hab'},w:.6});
 while(op.length<n&&m.length){let t=m.reduce((a,q)=>a+q.w,0)*Math.random();const q=m.find(q=>(t-=q.w)<=0)||m[m.length-1];m.splice(m.indexOf(q),1);op.push(q.c)}return op}
function aplicarCartaNave(c){const N=P.nave,v0=cascoMax(P);if(c.una)(N.chm=N.chm||[]).push(c.id);for(const k in c.ef||{}){N.cst=N.cst||{};N.cst[k]=(N.cst[k]||0)+c.ef[k]}const v1=cascoMax(P),q=v1-v0;(N.cartas=N.cartas||[]).push(c.id);
 if(C&&C.ship&&C.pl){C.pl.max=v1;C.pl.hp=Math.min(v1,C.pl.hp+q);C.pl.habMax=recargaHab(C.pl.habK,true)}else N.casco=Math.min(v1,N.casco+q)}
/* experiencia: la da el botín recogido en el espacio (la llama recoger, js/combate.js) */
function xpNave(){if(C.cfg.guion)return;const N=P.nave;N.nivel=N.nivel||1;N.xp=(N.xp||0)+1;if(N.xp>=xpNaveCap(N.nivel)){N.xp=0;N.nivel++;C.nivPend++}}
function abrirSubidaNave(){const Cf=C;mostrarSubida(cartasNave(),c=>{aplicarCartaNave(c);if(C===Cf)C.estado='jugando';alEsc=pausaCombate},{otra:cartasNave,tag:'¡TU NAVE SUBE A NIVEL '+P.nave.nivel+'!',tit:'Elige una carta de nave'})}
/* resumen de lo ganado, para la pantalla de la nave */
function resumenCartasNave(){const L=P.nave.cartas||[];if(!L.length)return'';const n={};for(const id of L)n[id]=(n[id]||0)+1;const T=[...CARTAS_NAVE,...NAVE_HAB_GEN,...Object.values(MEJ_NAVE)];return Object.entries(n).map(([id,q])=>{const c=T.find(x=>x.id===id);return c?`${c.n}${q>1?' ×'+q:''}`:''}).filter(Boolean).join(' · ')}

/* ---------- los dibujos de las habilidades de nave (las del capitán están en cartas.js) ---------- */
Object.assign(ICON,(()=>{const mis=(x,y)=>[['p',[x,y+2,x+7,y,x+11,y+2.6,x+7,y+5.2,x,y+3.4],'#c9d6e0'],['p',[x+7,y,x+11,y+2.6,x+7,y+5.2],'#e8602a'],['p',[x+1,y+.6,x+3,y+2,x+3,y+3.4,x+1,y+4.8],'#6d7480'],['e',x-1.4,y+2.6,1.8,1.3,'#ffd91a',{glow:1}]],arco=(x,y,r,a0,a1,c,w=1.6)=>Array.from({length:8},(_,i)=>{const a=a0+(a1-a0)*i/8,b=a0+(a1-a0)*(i+1)/8;return['l',x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(b)*r,y+Math.sin(b)*r,w,c,{glow:1}]});return{
 h_andanada:[28,22,[...mis(5,2),...mis(12,8),...mis(5,14)]],
 h_barrera:[28,22,[...arco(4,11,19,-.85,.85,'#ffb52e',2.4),...arco(4,11,14,-.7,.7,'#ffd91a',1.4),['p',[2,7,11,8.4,14,11,11,13.6,2,15],'#8a93a4'],['r',2,8.6,3,4.8,'#5a6272']]],
 h_bordada:[28,22,[['p',[9,2,19,2,21,11,19,20,9,20,7,11],'#5a6272'],['r',11,4,6,14,'#8a93a4'],['r',2,6,6,3,'#c9d6e0'],['r',2,13,6,3,'#c9d6e0'],['r',20,6,6,3,'#c9d6e0'],['r',20,13,6,3,'#c9d6e0'],['e',1.6,7.5,1.6,1.6,'#ffd91a',{glow:1}],['e',1.6,14.5,1.6,1.6,'#ffd91a',{glow:1}],['e',26.4,7.5,1.6,1.6,'#ffd91a',{glow:1}],['e',26.4,14.5,1.6,1.6,'#ffd91a',{glow:1}]]],
 h_salto:[28,22,[['p',[16,3,25,11,16,19,19,11],'#4fd0f0'],['p',[8,3,17,11,8,19,11,11],'#2f8fd6'],['p',[1,4.6,8,11,1,17.4,3.4,11],'#5a4f70']]],
 h_campana:[28,22,[['p',[14,2,19,5,20.6,13,23,17,5,17,7.4,13,9,5],'#e0b02e'],['p',[14,2,14,17,5,17,7.4,13,9,5],'#ffd96a'],['e',14,18.6,2.4,2,'#8a5c14'],['l',3,5,1,3,1.2,'#fff0b0',{glow:1}],['l',25,5,27,3,1.2,'#fff0b0',{glow:1}],['l',2.6,10,.6,10,1.2,'#fff0b0',{glow:1}],['l',25.4,10,27.4,10,1.2,'#fff0b0',{glow:1}]]],
 h_crias:[28,22,[[7,7],[20,6],[14,15]].flatMap(([x,y])=>[['l',x-4,y-2.6,x+4,y+2.6,.8,'#3c6a14'],['l',x-4,y+2.6,x+4,y-2.6,.8,'#3c6a14'],['e',x,y,3.4,2.8,'#8fbf22'],['e',x+2.6,y,1.7,1.6,'#c4e85a'],['e',x+3,y-.4,.5,.5,'#fff',{glow:1}]])],
 h_prismas:[28,22,[...[0,1,2,3,4,5].flatMap(i=>{const a=i*1.0472,x=14+Math.cos(a)*9.4,y=11+Math.sin(a)*7.6;return[['p',[x,y-3,x+2,y,x,y+3,x-2,y],'#b48af8'],['p',[x,y-3,x,y+3,x-2,y],'#e2d0ff']]}),['e',14,11,3,3,'#8ff0e0',{glow:1}]]],
 h_canto:[28,22,[...arco(5,12,8,-.9,.9,'#4fd0f0'),...arco(5,12,13,-.8,.8,'#7fdff8'),...arco(5,12,18.4,-.7,.7,'#c8f4ff'),['p',[1,8,7,7,9,11,7,16,1,15],'#2f6aa4'],['e',5.6,10,1,1,'#ffd91a',{glow:1}]]],
 h_glifo:[28,22,[...[5,14,23].flatMap((x,i)=>[['r',x-2,i===1?1:4,4,i===1?17:14,'#e8c04a',{glow:1}],['r',x-.8,i===1?1:4,1.6,i===1?17:14,'#fff8d8',{glow:1}],['e',x,19,3.8,1.6,'#a8742a']])]]}})());
