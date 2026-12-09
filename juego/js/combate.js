/* Capitán del vacío: combate por oleadas (A abordaje a pie, B duelo de naves, C desembarco) */
let C=null;
const near=(x,y,arr,max=1e9,f)=>{let b=null,bd=max;for(const e of arr){if(f&&!f(e))continue;const d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;b=e}}return b};
const FXR=['#4a2030','#b02a48','#ff4d6d','#ff9a3c','#ffd34d','#ffffff'];
const xpCap=n=>n*6+4;

function iniciarCombate(cfg,fin){
 const s=cfg.sector,ship=cfg.modo==='B',cs=statsCap(P);
 const d=SHIPS.find(q=>q.id===P.nave.id);
 C={cfg,fin,ship,t:0,ola:1,timer:cfg.dur,estado:'jugando',pausa:0,inter:0,en:[],bl:[],eb:[],dr:[],fx:[],nums:[],rocks:[],al:[],ft:[],marcas:[],
  botin:{cr:0,chatarra:0,piezas:0,mineral:0,artefactos:0},kills:0,spawn:1,shake:0,ban:0,banTxt:'',haz:0,brecha:null,gey:null,jefe:null,nivPend:0,
  mult:(cfg.mult||1)*[1,1,1.2,1.4][P.nave.salas.bodega]*(1+cs.suerte),cs,d,
  obj:cfg.obj?{x:W/2+170,y:H/2-92,p:0,done:0}:null,
  pl:{x:W/2,y:H/2+20,inv:1,cd:0,tc:0,face:1,mv:0,vx:0,vy:-1}};
 const p=C.pl;
 if(ship){p.max=cascoMax(P);p.hp=P.nave.casco;p.shield=0}
 else{p.max=cs.vidaMax;p.hp=Math.min(P.cap.vida,p.max);p.armas=P.cap.armas.slice(0,capArmas(P)).map(a=>({a,cd:Math.random()*.5}))}
 if(ship){C.ft=P.flota.slice(0,capHangar(P)).filter(f=>f.hp>0).map((f,i)=>({f,k:'ft_'+f.t,x:W/2+(i-1)*30,y:H/2+50,cd:Math.random(),ang:i*2.1,inv:0,vx:0,vy:-1}));
  for(let i=0;i<(cfg.rocas||0);i++)C.rocks.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*14,vy:(Math.random()-.5)*14,r:ROCKS[i%4],hp:14})}
 else{const grupo=P.trip.filter(c=>!c.ko).slice(0,capGrupo(P));
  C.al=grupo.map((c,i)=>({c,k:'c_'+c.id,rol:c.rol,x:W/2+(i-1)*24,y:H/2+40,cd:Math.random(),ang:i*Math.PI*2/Math.max(1,grupo.length),face:1,hp:tripHpMax(c),max:tripHpMax(c),ko:0,inv:0}))}
 C.combos=COMBOS.filter(k=>{const roles=ship?P.trip.map(c=>c.rol):C.al.map(a=>a.rol);return roles.includes(k.a)&&roles.includes(k.b)});
 if(cfg.jefe){const J=ENEM[cfg.jefe];const e=spawnEn(cfg.jefe,W/2,cfg.jefe==='acorazado'?-50:40);C.jefe=e;e.y=cfg.jefe==='acorazado'?-40:-30;e.entra=1;banner(J.n,3)}
 else banner(cfg.titulo.toUpperCase(),2);
 hudCombate(true)}

function banner(t,d=1.8){C.ban=d;C.banTxt=t}
function escala(){const s=C.cfg.sector;return{v:(1+.5*(s-1))*(1+.1*(C.ola-1)),d:1+.3*(s-1)}}
function spawnEn(k,x,y){const E=ENEM[k],sc=escala(),jefeMul=E.jefe?1+.0*(C.cfg.sector-1):1;
 const e={k,E,x,y,hp:E.vida*sc.v*jefeMul,max:E.vida*sc.v*jefeMul,dano:E.dano*sc.d,sp:E.vel*(E.jefe?1:1+.03*C.ola),fl:0,wob:Math.random()*6,face:1,cd:E.cd?Math.random()*E.cd:0,hitcd:0,t:0,vx:0,vy:0};
 C.en.push(e);return e}
function puntoSpawn(){const m=C.cfg.modo;
 if(m==='A'){const[x,y]=pick(LOCKS);return[x+(Math.random()-.5)*16,y+(Math.random()-.5)*16]}
 if(m==='C'){const[x,y]=pick(CRACKS);return[x+(Math.random()-.5)*20,y+(Math.random()-.5)*14]}
 const s=Math.random()*4|0,t=Math.random();return[[t*W,-24],[t*W,H+24],[-24,t*H],[W+24,t*H]][s]}

function disparo(x,y,tx,ty,o){const a=Math.atan2(ty-y,tx-x)+(o.sp||0);C.bl.push({x,y,vx:Math.cos(a)*o.vel,vy:Math.sin(a)*o.vel,col:o.col,life:o.life||1.4,dmg:o.dmg,area:o.area||0,perf:o.perf||1,hit:[],gr:o.gr,tx,ty,llama:o.llama,cura:o.cura});
 if(!o.llama)C.fx.push({x:x+Math.cos(a)*5,y:y+Math.sin(a)*5,vx:0,vy:0,life:.06,col:'#fff',big:1})}
function disparoEn(x,y,tx,ty,dmg,col='#ff4d6d',sp=150,off=0){const a=Math.atan2(ty-y,tx-x)+off;C.eb.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,dmg,col,life:4})}
function boom(x,y,n=18){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=20+Math.random()*90;C.fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.3+Math.random()*.5,ramp:1})}C.fx.push({x,y,vx:0,vy:0,life:.14,col:'#fff',ring:1})}
function golpe(e,d,col='#fff',crit){if(e.hp<=0)return;e.hp-=d;e.fl=.08;if(OPC.numeros)C.nums.push({x:e.x,y:e.y-18,v:Math.round(d),life:.55,col:crit?'#ffd34d':col});sfx('impacto')}
function anch(ax,ay){const s=spr.ship[0];return[C.pl.x-s.width/2+ax+1,C.pl.y-s.height/2+ay+9]}

/* daño al jugador */
function herirJugador(d,x,y){const p=C.pl;if(p.inv>0)return;
 if(C.ship&&p.shield>=1){p.shield=0;p.inv=.5;boom(x,y,8);sfx('escudo');return}
 d=Math.max(1,Math.round(d-(C.ship?0:C.cs.armadura)));p.hp-=d;p.inv=.6;if(OPC.sacudida)C.shake=.2;C.nums.push({x:p.x,y:p.y-24,v:d,life:.6,col:'#ff4d6d'});sfx('dolor');
 if(p.hp<=0){p.hp=0;terminar(false)}}

function pasoCombate(dt){if(!C||C.estado!=='jugando')return;
 const p=C.pl,cfg=C.cfg,ship=C.ship,cs=C.cs;C.t+=dt;
 if(C.ban>0)C.ban-=dt;
 /* oleadas */
 if(C.inter>0){C.inter-=dt;if(C.inter<=0){C.ola++;C.timer=cfg.dur;banner('OLEADA '+C.ola,1.4)}}
 else if(!cfg.jefe){C.timer-=dt;if(C.timer<=0){finOleada();return}}
 /* peligros */
 C.haz+=dt;
 if(cfg.modo==='A'&&!cfg.jefe){if(!C.brecha&&C.haz>15){C.haz=0;C.brecha={L:pick(LOCKS),t:2.8};banner('¡BRECHA EN EL CASCO!');sfx('alarma')}
  if(C.brecha){const b=C.brecha,[LX,LY]=b.L;b.t-=dt;for(const e of[...C.en,p]){if(e.E&&e.E.jefe)continue;const d=Math.hypot(LX-e.x,LY-e.y);if(d<170&&d>0){const f=(e===p?30:150)*(1-d/170)+(e===p?0:30);e.x+=(LX-e.x)/d*f*dt;e.y+=(LY-e.y)/d*f*dt;if(e!==p&&d<26){e.hp=0;e.sucked=1}}}
   for(let i=0;i<3;i++){const a=Math.random()*6.28,r=60+Math.random()*90;C.fx.push({x:LX+Math.cos(a)*r,y:LY+Math.sin(a)*r,vx:-Math.cos(a)*r*2,vy:-Math.sin(a)*r*2,life:.35,col:'#cfe8ff'})}if(b.t<=0)C.brecha=null}}
 if(cfg.geiser){if(!C.gey&&C.haz>8){C.haz=0;const[X,Y]=pick(CRACKS);C.gey={x:X,y:Y,t:1.6,hit:0}}
  if(C.gey){const G=C.gey;G.t-=dt;if(G.t<.4&&!G.hit){G.hit=1;sfx('explosion');for(const e of C.en)if(Math.hypot(e.x-G.x,e.y-G.y)<40)golpe(e,10,'#ff7ab6');if(Math.hypot(p.x-G.x,p.y-G.y)<40)herirJugador(4,G.x,G.y);
   for(let i=0;i<40;i++){const a=-Math.PI/2+(Math.random()-.5)*1.6,s=40+Math.random()*140;C.fx.push({x:G.x,y:G.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.5+Math.random()*.4,col:Math.random()<.5?'#b07bff':'#ff7ab6'})}}if(G.t<=0)C.gey=null}}
 if(C.estado!=='jugando')return;
 /* movimiento */
 let[mx,my]=entradaMov();
 if(window.__auto&&!mx&&!my){let ax=(W/2-p.x)*.004,ay=(H/2-p.y)*.004;if(C.obj&&!C.obj.done){ax+=(C.obj.x-p.x)*.006;ay+=(C.obj.y+20-p.y)*.006}
  for(const e of[...C.en,...C.eb]){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<110&&d>0){ax-=(e.x-p.x)/d*(110-d)/110*1.4;ay-=(e.y-p.y)/d*(110-d)/110*1.4}}const dd=near(p.x,p.y,C.dr,180);if(dd){ax+=(dd.x-p.x)*.006;ay+=(dd.y-p.y)*.006}const l=Math.hypot(ax,ay)||1;mx=ax/l;my=ay/l}
 const s0=spr.ship[0],hw=ship?s0.width/2+4:16,hh=ship?s0.height/2+4:22;
 const sp=ship?50+C.d.st.Velocidad*16+P.nave.up.motor*16:cs.vel,l=Math.hypot(mx,my)||1;
 p.x=Math.max(hw+12,Math.min(W-hw-12,p.x+mx/l*sp*dt));p.y=Math.max(hh+14,Math.min(H-hh-14,p.y+my/l*sp*dt));if(mx)p.face=mx>0?1:-1;p.mv=!!(mx||my);
 if(C.obj&&!C.obj.done&&Math.hypot(C.obj.x-p.x,C.obj.y+20-p.y)<40){C.obj.p+=dt/3;if(C.obj.p>=1){C.obj.done=1;C.botin.piezas+=8;banner('CONSOLA HACKEADA: +8 PIEZAS');boom(C.obj.x,C.obj.y,10);sfx('nivel')}}
 p.inv-=dt;
 if(!ship&&cs.regen>0&&p.hp<p.max)p.hp=Math.min(p.max,p.hp+cs.regen*dt);
 /* armas */
 if(ship)armasNave(dt);else armasCap(dt);
 cazas(dt);aliados(dt);
 /* aparición de enemigos */
 C.spawn-=dt;const tope=(cfg.jefe?8:10+C.ola*4)+cfg.sector*3;
 if(C.inter<=0&&C.spawn<=0&&C.en.length<tope&&(!C.jefe||C.jefe.hp>0)){const[x,y]=puntoSpawn();spawnEn(pesoAl(cfg.en),x,y);C.spawn=(cfg.jefe?2.2:Math.max(.28,1.05-C.ola*.13-cfg.sector*.08))*(.6+Math.random()*.6)}
 enemigos(dt);
 /* rocas */
 for(const r of C.rocks){r.x=(r.x+r.vx*dt+W+60)%(W+60)-30;r.y=(r.y+r.vy*dt+H+60)%(H+60)-30}
 /* balas del jugador */
 for(const b of C.bl){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
  if(b.gr){if(Math.hypot(b.tx-b.x,b.ty-b.y)<8)b.life=0;if(b.life<=0)explosion(b.x,b.y,b.area,b.dmg);continue}
  for(const e of C.en){if(e.hp<=0||b.hit.includes(e))continue;if(Math.hypot(e.x-b.x,e.y-b.y)<e.E.r){let d=b.dmg,cr=Math.random()<cs.crit;if(cr)d*=2;golpe(e,d,b.col,cr);b.hit.push(e);if(b.area)explosion(b.x,b.y,b.area,b.dmg*.5,e);
   if(!b.llama)C.fx.push({x:b.x,y:b.y,vx:0,vy:0,life:.08,col:'#fff',big:1});if(b.hit.length>=b.perf){b.life=0;break}}}
  for(const r of C.rocks)if(b.life>0&&Math.hypot(r.x-b.x,r.y-b.y)<r.r.width/2){r.hp-=3;b.life=0;C.fx.push({x:b.x,y:b.y,vx:0,vy:0,life:.1,col:'#ad9a86',big:1});if(r.hp<=0){boom(r.x,r.y,24);sfx('explosion');for(let q=0;q<3;q++)soltar(r.x+(Math.random()-.5)*20,r.y+(Math.random()-.5)*20,'chatarra');r.x=-25;r.y=Math.random()*H;r.hp=14}}}
 C.bl=C.bl.filter(b=>b.life>0&&b.x>-20&&b.x<W+20&&b.y>-20&&b.y<H+20);
 /* balas enemigas */
 for(const b of C.eb){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
  if(Math.hypot(p.x-b.x,p.y-b.y)<(ship?s0.width/3:9)){herirJugador(b.dmg,b.x,b.y);b.life=0;continue}
  for(const a of C.al)if(!a.ko&&Math.hypot(a.x-b.x,a.y-b.y)<9){herirAliado(a,b.dmg);b.life=0;break}
  for(const f of C.ft)if(b.life>0&&f.inv<=0&&Math.hypot(f.x-b.x,f.y-b.y)<9){herirCaza(f,b.dmg);b.life=0;break}}
 C.eb=C.eb.filter(b=>b.life>0&&b.x>-20&&b.x<W+20&&b.y>-20&&b.y<H+20);
 /* bajas */
 for(const e of C.en)if(e.hp<=0){boom(e.x,e.y,e.E.jefe?60:18);sfx('explosion');C.kills++;
  if(!e.sucked&&(e.E.jefe||!cfg.jefe||Math.random()<.35)){const n=e.E.jefe?40:(e.k==='bruto'||e.k==='fragata'?4:1);for(let i=0;i<n;i++)soltar(e.x+(Math.random()-.5)*(n>1?40:0),e.y+(Math.random()-.5)*(n>1?40:0),cfg.botin)}
  if(e===C.jefe){C.jefe=null;C.en.forEach(o=>{if(o!==e)o.hp=0});banner('¡'+e.E.n+' DERROTADO!',2.5);C.botin.piezas+=25;setTimeout(()=>C&&C.estado==='jugando'&&terminar(true),2200)}}
 C.en=C.en.filter(e=>e.hp>0);
 /* botín */
 const im=ship?70:cs.iman;
 for(const d of C.dr){const dd=Math.hypot(p.x-d.x,p.y-d.y);if(dd<im||d.atr){d.x+=(p.x-d.x)*dt*7;d.y+=(p.y-d.y)*dt*7}if(dd<12){d.got=1;recoger(d)}}
 C.dr=C.dr.filter(d=>!d.got);
 for(const f of C.fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.9;f.vy*=.9;f.life-=dt}C.fx=C.fx.filter(f=>f.life>0);
 for(const n of C.nums){n.y-=dt*20;n.life-=dt}C.nums=C.nums.filter(n=>n.life>0);C.shake-=dt;
 if(C.nivPend>0&&C.estado==='jugando')abrirSubidaNivel()}

function explosion(x,y,r,d,ex){boom(x,y,16);sfx('explosion');for(const o of C.en)if(o!==ex&&Math.hypot(o.x-x,o.y-y)<r)golpe(o,d,'#5cff9a')}
function soltar(x,y,tipo){if(tipo!=='cr'&&Math.random()<.3)return;const v=tipo==='cr'?1+rnd(3):1;C.dr.push({x,y,tipo,v});if(Math.random()<.1)C.dr.push({x:x+4,y:y+3,tipo:'piezas',v:1})}
function recoger(d){const v=Math.max(1,Math.round(d.v*C.mult));C.botin[d.tipo]+=v;sfx('moneda');
 if(!C.ship){P.cap.xp++;if(P.cap.xp>=xpCap(P.cap.nivel)){P.cap.xp=0;P.cap.nivel++;C.nivPend++}}}

function finOleada(){for(const e of C.en){boom(e.x,e.y,8)}C.en=[];C.eb=[];for(const d of C.dr)d.atr=1;
 if(C.ola>=C.cfg.oleadas){banner('¡VICTORIA!',2);C.estado='saliendo';setTimeout(()=>{if(C)terminar(true)},1300);return}
 C.inter=2.2;banner('OLEADA SUPERADA',1.8);sfx('nivel');if(C.obj){C.obj.p=0;C.obj.done=0}}

/* armas del capitán */
function armasCap(dt){const p=C.pl,cs=C.cs;
 for(const w of p.armas){w.cd-=dt;const A=armaStat(w.a),alc=A.alc*cs.alcance,tg=near(p.x,p.y,C.en,alc+10);if(!tg||w.cd>0)continue;
  w.cd=A.cd/cs.cadencia;const dmg=A.dano*cs.dano,ox=p.x+p.face*8,oy=p.y-4;p.face=tg.x>p.x?1:-1;
  if(A.tipo==='bala')disparo(ox,oy,tg.x,tg.y,{vel:A.vel,col:A.col,dmg,perf:A.perf||1}),sfx('disparo');
  else if(A.tipo==='abanico'){for(let i=0;i<A.n2;i++)disparo(ox,oy,tg.x,tg.y,{vel:A.vel*(.9+Math.random()*.2),col:A.col,dmg,sp:(i-(A.n2-1)/2)*.12,life:.5});sfx('escopeta')}
  else if(A.tipo==='llama'){disparo(ox,oy,tg.x,tg.y,{vel:A.vel,col:A.col,dmg,sp:(Math.random()-.5)*.35,life:alc/A.vel,perf:99,llama:1})}
  else if(A.tipo==='granada'){disparo(ox,oy,tg.x,tg.y,{vel:A.vel,col:A.col,dmg,gr:1,area:A.area,life:2});sfx('disparo')}
  else if(A.tipo==='tajo'){const ang=Math.atan2(tg.y-p.y,tg.x-p.x);sfx('tajo');
   for(const e of C.en){const d=Math.hypot(e.x-p.x,e.y-p.y),da=Math.abs(((Math.atan2(e.y-p.y,e.x-p.x)-ang+Math.PI*3)%(Math.PI*2))-Math.PI);if(d<alc+e.E.r&&da<1.2){let dd=dmg,cr=Math.random()<cs.crit;if(cr)dd*=2;golpe(e,dd,'#fff',cr);if(!e.E.jefe){e.x+=(e.x-p.x)/d*10;e.y+=(e.y-p.y)/d*10}}}
   for(let i=0;i<14;i++){const a=ang-1.1+i*.17;C.fx.push({x:p.x+Math.cos(a)*alc*.8,y:p.y+Math.sin(a)*alc*.8,vx:Math.cos(a)*30,vy:Math.sin(a)*30,life:.14,col:i%2?'#ffffff':'#bff4ff'})}}}}

/* armas de la nave */
function armasNave(dt){const p=C.pl,u=P.nave.up,D=C.d;p.cd-=dt;p.tc-=dt;
 const roles=P.trip.filter(c=>!c.herida).map(c=>c.rol);
 const extra=(roles.includes('artillera')?1:0),tg=near(p.x,p.y,C.en,260);const[nx,ny]=anch(...D.nose);
 if(tg&&p.cd<=0){const dmg=4+u.canon*2+D.st.Armas+extra;disparo(nx,ny,tg.x,tg.y,{vel:320,col:'#ffd34d',dmg});if(u.canon>=3){disparo(nx-8,ny+8,tg.x,tg.y,{vel:320,col:'#ffd34d',dmg:dmg*.6});disparo(nx+8,ny+8,tg.x,tg.y,{vel:320,col:'#ffd34d',dmg:dmg*.6})}p.cd=.5-u.canon*.05-D.st.Armas*.02;sfx('laser')}
 const r=near(p.x,p.y,C.rocks,150);if(!tg&&r&&p.cd<=0){disparo(nx,ny,r.x,r.y,{vel:320,col:'#ffd34d',dmg:3});p.cd=.45}
 if(u.torretas&&p.tc<=0){const e=near(p.x,p.y,C.en,240);if(e){D.tur.slice(0,u.torretas).forEach(([a,b])=>{const[tx,ty]=anch(a,b);disparo(tx,ty,e.x,e.y,{vel:300,col:'#5ce1ff',dmg:4+(roles.includes('tirador')?1:0)})});p.tc=.55}}
 if(u.escudo)p.shield=Math.min(1,p.shield+dt/(10-u.escudo*2));
 if(roles.includes('mecanico')&&p.hp<p.max)p.hp=Math.min(p.max,p.hp+dt*.25)}

function herirCaza(a,d){a.f.hp=Math.max(0,a.f.hp-d);a.inv=.5;C.nums.push({x:a.x,y:a.y-14,v:Math.round(d),life:.6,col:'#ff4d6d'});if(a.f.hp<=0){a.dead=1;boom(a.x,a.y,26);if(OPC.sacudida)C.shake=.25;banner(FT[a.f.t].n.toUpperCase()+' DERRIBADO');sfx('explosion')}}
function cazas(dt){const p=C.pl,pil=P.trip.filter(c=>c.rol==='piloto'&&!c.herida),bon=1+pil.length*.25+(pil.some(c=>c.rama==='as')?.25:0),pista=C.combos.some(k=>k.a==='piloto');
 for(const a of C.ft){const T2=FT[a.f.t];a.inv-=dt;a.cd-=dt;if(pista&&a.f.hp<fmax(a.f)&&C.t%5<dt)a.f.hp++;
  const e=near(a.x,a.y,C.en,170);let tx,ty;
  if(e&&!T2.heal){a.ang+=dt*2.4;tx=e.x+Math.cos(a.ang)*44;ty=e.y+Math.sin(a.ang)*44}else{a.ang+=dt*1.2;tx=p.x+Math.cos(a.ang)*70;ty=p.y+Math.sin(a.ang)*54}
  const dx=tx-a.x,dy=ty-a.y,dd=Math.hypot(dx,dy)||1,v=Math.min(T2.sp*(1+.1*(a.f.nv-1)),dd*3);a.vx+=(dx/dd*v-a.vx)*Math.min(1,dt*5);a.vy+=(dy/dd*v-a.vy)*Math.min(1,dt*5);a.x+=a.vx*dt;a.y+=a.vy*dt;
  if(T2.heal){if(a.cd<=0&&p.hp<p.max){p.hp=Math.min(p.max,p.hp+a.f.nv*1.5);a.cd=T2.cd;C.nums.push({x:p.x,y:p.y-34,v:a.f.nv,life:.6,col:'#9fffb0'})}}
  else if(e&&a.cd<=0&&Math.hypot(e.x-a.x,e.y-a.y)<150){disparo(a.x,a.y,e.x,e.y,{vel:320,col:T2.col,dmg:(T2.dmg+a.f.nv-1)*bon,area:T2.area?30:0});a.cd=T2.cd}}
 if(C.ft.some(a=>a.dead))C.ft=C.ft.filter(a=>!a.dead)}

function herirAliado(a,d){if(a.inv>0||a.ko)return;a.hp-=d;a.inv=.5;C.nums.push({x:a.x,y:a.y-16,v:Math.round(d),life:.6,col:'#ff4d6d'});if(a.hp<=0){a.hp=0;a.ko=1;banner(a.c.n.toUpperCase()+' CAE',1.4);sfx('dolor')}}
function aliados(dt){const p=C.pl,cmb=id=>C.combos.some(k=>k.n===id);
 C.al.forEach((a,i)=>{if(a.ko)return;a.inv-=dt;a.ang+=dt*.8;const tx=p.x+Math.cos(a.ang)*34,ty=p.y+Math.sin(a.ang)*22,ox=a.x;a.x+=(tx-a.x)*Math.min(1,dt*4);a.y+=(ty-a.y)*Math.min(1,dt*4);a.cd-=dt;
  const R=ROLES[a.rol],c=a.c,her=c.herida?.75:1,alc=R.alc*(c.rama==='franco'?1.6:1),e=near(a.x,a.y,C.en,alc);a.face=e?(e.x>a.x?1:-1):(a.x>ox?1:-1);
  let dmg=(R.dano+(c.nv-1))*her+(c.rama==='franco'?3:0)+(c.rama==='rompe'?6:0)+(cmb('Fuego cruzado')&&(a.rol==='tirador'||a.rol==='artillera')?3:0);if(c.rama==='halcon')dmg*=1.5;
  if(e&&a.cd<=0){
   if(a.rol==='artillera'){const n=3+(c.rama==='metra'?2:0)+(cmb('Fuego sostenido')?1:0);for(let q=0;q<n;q++)setTimeout(()=>C&&e&&disparo(a.x+a.face*12,a.y-3,e.x,e.y,{vel:300,col:R.col,dmg}),q*70);a.cd=R.cd}
   else if(a.rol==='abordador'){golpe(e,dmg,R.col);if(!e.E.jefe){e.x+=(e.x-a.x)*.4;e.y+=(e.y-a.y)*.4}boom(e.x,e.y,5);if(cmb('Carnicero y cirujana'))p.hp=Math.min(p.max,p.hp+1);a.cd=R.cd}
   else if(a.rol==='tirador'){disparo(a.x+a.face*12,a.y-3,e.x,e.y,{vel:480,col:R.col,dmg,perf:3});a.cd=R.cd}
   else{disparo(a.x+a.face*10,a.y-2,e.x,e.y,{vel:290,col:R.col,dmg,area:c.rama==='quimica'?22:0});a.cd=R.cd*(a.rol==='mecanico'&&cmb('Fuego sostenido')?.8:1)}}
  if(a.rol==='mecanico'&&C.t%3<dt)p.hp=Math.min(p.max,p.hp+(c.rama==='soldador'?2:1));
  if(a.rol==='medica'&&C.t%3<dt){for(const o of C.al)if(!o.ko)o.hp=Math.min(o.max,o.hp+2);if(c.rama==='cirujana')p.hp=Math.min(p.max,p.hp+1)}})}

function enemigos(dt){const p=C.pl,ship=C.ship;
 for(const e of C.en){const E=e.E;e.fl-=dt;e.cd-=dt;e.hitcd-=dt;e.t+=dt;
  /* objetivo: el más cercano entre jugador, aliados y cazas */
  let tg=p,dmin=Math.hypot(p.x-e.x,p.y-e.y);for(const o of[...C.al.filter(a=>!a.ko),...C.ft]){const d=Math.hypot(o.x-e.x,o.y-e.y);if(d<dmin*.8){dmin=d;tg=o}}
  if(e.entra){e.y+=30*dt;if(e.y>(e.k==='acorazado'?70:60))e.entra=0;continue}
  let ang=Math.atan2(tg.y-e.y,tg.x-e.x),vel=e.sp;
  if(E.ia==='melee'){ang+=Math.sin(C.t*3+e.wob)*.3}
  else if(E.ia==='tirador'){const d=Math.hypot(tg.x-e.x,tg.y-e.y);if(d<E.dist)ang+=Math.PI;else if(d<E.dist+30)vel*=.2;
   if(e.cd<=0&&d<E.dist+120){const n=E.rafaga||1;for(let i=0;i<n;i++)setTimeout(()=>C&&e.hp>0&&disparoEn(e.x,e.y,p.x,p.y,e.dano,'#ff4d6d',150),i*140);e.cd=E.cd}}
  else if(E.ia==='jefe_ojo'){vel*=1;if(e.t%5<.6){vel*=4.5}if(e.cd<=0){for(let i=0;i<14;i++)disparoEn(e.x,e.y,e.x+Math.cos(i/14*6.28),e.y+Math.sin(i/14*6.28),e.dano*.7,'#ff4d6d',120);e.cd=3.2;sfx('alarma')}if(e.hp<e.max*.5&&e.t%7<dt){for(let i=0;i<3;i++)spawnEn('pir',e.x+(i-1)*20,e.y+20)}}
  else if(E.ia==='jefe_reina'){if(e.cd<=0){for(let i=-2;i<=2;i++)disparoEn(e.x,e.y,p.x,p.y,e.dano*.6,'#9fff6a',130,i*.18);e.cd=e.hp<e.max*.5?2.2:3.3}if(e.t%5.5<dt){for(let i=0;i<3;i++)spawnEn('bug',e.x+(i-1)*24,e.y+20)}}
  else if(E.ia==='jefe_acor'){ang=0;vel=0;e.x=W/2+Math.sin(e.t*.4)*180;e.y=70+Math.sin(e.t*.7)*12;
   if(e.cd<=0){if((e.t|0)%10<5){for(let i=-2;i<=2;i++)disparoEn(e.x,e.y+30,p.x,p.y,e.dano*.6,'#ff9a3c',160,i*.14)}else{for(let i=0;i<18;i++)disparoEn(e.x,e.y+20,e.x+Math.cos(i/18*6.28),e.y+20+Math.sin(i/18*6.28),e.dano*.6,'#ff4d6d',110)}e.cd=e.hp<e.max*.5?1.3:2}
   if(e.t%6<dt)for(let i=0;i<2;i++)spawnEn(Math.random()<.5?'caza':'caza2',e.x+(i?50:-50),e.y+30)}
  e.vx=Math.cos(ang)*vel;e.vy=Math.sin(ang)*vel;e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.vx)e.face=e.vx>0?1:-1;
  if(!E.jefe)for(const o of C.en)if(o!==e&&!o.E.jefe){const d=Math.hypot(o.x-e.x,o.y-e.y);if(d<16&&d>0){e.x-=(o.x-e.x)/d*.8;e.y-=(o.y-e.y)/d*.8}}
  /* contacto */
  if(e.hitcd<=0){const rr=E.r*.8;
   if(Math.hypot(e.x-p.x,e.y-p.y)<(ship?spr.ship[0].width/3:12)+rr*.5){herirJugador(e.dano,e.x,e.y);e.hitcd=.8;if(ship&&!E.jefe&&E.ia==='melee'){e.hp-=4}}
   else{for(const a of C.al)if(!a.ko&&Math.hypot(a.x-e.x,a.y-e.y)<rr+8){herirAliado(a,e.dano);e.hitcd=.8;break}
    for(const f of C.ft)if(f.inv<=0&&Math.hypot(f.x-e.x,f.y-e.y)<rr+6){herirCaza(f,e.dano*.6);golpe(e,3);e.hitcd=.8;break}}}}}

function abrirSubidaNivel(){C.estado='nivel';C.nivPend--;sfx('nivel');
 const op=[...MEJORAS].sort(()=>Math.random()-.5).slice(0,3);mostrarSubida(op,m=>{for(const k in m.ef){if(k==='vidaMax'){P.cap.vidaMax+=m.ef[k];C.cs=statsCap(P);C.pl.max=C.cs.vidaMax;C.pl.hp=Math.min(C.pl.max,C.pl.hp+5)}else P.cap.st[k]=(P.cap.st[k]||0)+m.ef[k]}C.cs=statsCap(P);C.estado='jugando'})}

function terminar(victoria){if(!C||C.estado==='fin')return;C.estado='fin';
 const r={victoria,botin:C.botin,kills:C.kills,cfg:C.cfg,heridos:[],subidas:[],cazasPerdidos:0};
 if(victoria){for(const d of C.dr)recoger(d);C.dr=[]}
 if(C.ship){P.nave.casco=Math.max(0,Math.round(C.pl.hp))}else{P.cap.vida=Math.max(0,Math.round(C.pl.hp))}
 if(victoria){dar(P,{cr:r.botin.cr,chatarra:r.botin.chatarra,piezas:r.botin.piezas,mineral:r.botin.mineral,artefactos:r.botin.artefactos});
  P.stats.combates++;P.stats.kills+=C.kills;if(C.cfg.jefe)P.stats.jefes++;
  const enf=P.nave.salas.enfermeria,cura=[.2,.3,1][enf]+(CAPITANES[P.cap.id].bonus.curaSalto?.2:0);P.cap.vida=Math.min(statsCap(P).vidaMax,P.cap.vida+Math.round(statsCap(P).vidaMax*cura));
  const medica=C.al.some(a=>a.rol==='medica'&&!a.ko);
  for(const a of C.al){if(a.ko){if(!(medica||enf>=2)&&Math.random()<.5&&!a.c.herida){a.c.herida=1;r.heridos.push(a.c.n)}}}
  for(const c of P.trip){c.xp+=C.al.some(a=>a.c===c)?2:1;if(c.xp>=xpNivel(c.nv)&&c.nv<5){c.xp=0;c.nv++;r.subidas.push(c.n+' sube a nivel '+c.nv)}if(medica||enf>=2)c.herida=0;c.moral=Math.min(100,c.moral+4)}
  if(C.cfg.tipo==='mercante'){cambiaRep(P,'mercantes',-6);cambiaRep(P,'armada',-3);if(P.nave.up.garfio)dar(P,{piezas:5})}
  if(C.cfg.tipo==='base'){cambiaRep(P,'piratas',-10);cambiaRep(P,'armada',5);cambiaRep(P,'mercantes',4)}}
 sfx(victoria?'victoria':'derrota');
 const f=C.fin;setTimeout(()=>{C=null;f(r)},victoria?200:900)}

/* ---------- dibujo ---------- */
function dibujaCombate(g){const p=C.pl,ship=C.ship,cfg=C.cfg;g.save();if(C.shake>0&&OPC.sacudida)g.translate((Math.random()-.5)*5|0,(Math.random()-.5)*5|0);g.drawImage(fondo(cfg.fondo),0,0);
 if(ship)for(const s of STARS){const x=((s.x-C.t*8*s.z)%W+W)%W;g.fillStyle=s.z===3?'#fff':(s.z===2?'#9aa3d4':'#4a5080');g.fillRect(x,(s.y+C.t*5*s.z)%H,s.z===3?1:.5,s.z===3?1:.5)}
 if(cfg.geiser)for(const[X,Y]of CRACKS){const a=.5+Math.sin(C.t*3+X)*.5;g.fillStyle='#b07bff';g.globalAlpha=a;g.fillRect(X-9,Y,18,1);g.fillRect(X-3,Y-1,6,3);g.globalAlpha=1}
 if(C.gey&&C.gey.t>.4&&(C.t*10|0)%2){g.fillStyle='#ff7ab6';for(let a=0;a<40;a++)g.fillRect(C.gey.x+Math.cos(a*.157)*40,C.gey.y+Math.sin(a*.157)*26,1.5,1.5)}
 if(cfg.modo==='A'){const blink=(C.t*2|0)%2;g.fillStyle=blink?'#ff4d6d':'#5a1a28';for(const[X,Y]of LOCKS){X===W/2?(g.fillRect(X-36,Y-2,4,4),g.fillRect(X+32,Y-2,4,4)):(g.fillRect(X-2,Y-36,4,4),g.fillRect(X-2,Y+32,4,4))}
  if(C.brecha){const[X,Y]=C.brecha.L,hz=X===W/2;g.fillStyle=(C.t*12|0)%2?'#ffffff':'#05061a';hz?g.fillRect(X-26,Y-7,52,14):g.fillRect(X-7,Y-26,14,52)}
  const o=C.obj;if(o){g.drawImage(prop.cons,o.x-13,o.y-10);g.fillStyle=OUT;g.fillRect(o.x-16,o.y-20,32,6);g.fillStyle='#1a1d30';g.fillRect(o.x-15,o.y-19,30,4);g.fillStyle=o.done?'#5cff9a':'#5ce1ff';g.fillRect(o.x-15,o.y-19,o.done?30:30*o.p,4);
   if(!o.done&&(C.t*3|0)%2){g.fillStyle='#5ce1ff';for(let a=0;a<28;a++)g.fillRect(o.x+Math.cos(a*.224)*30,o.y+20+Math.sin(a*.224)*14,1,1)}}}
 for(const r of C.rocks)g.drawImage(r.r,r.x-r.r.width/2|0,r.y-r.r.height/2|0);
 const DCOL={cr:['#fff3a0','#f2c14e','#b08020'],chatarra:['#c8cfe6','#8a93b0','#5a6488'],piezas:['#bff4ff','#5ce1ff','#2a8aa8'],mineral:['#ffd0ff','#b07bff','#6a40b0'],artefactos:['#fff','#5cff9a','#2a8a5a']};
 for(const d of C.dr){const b=Math.sin(C.t*6+d.x)>0,X=d.x|0,Y=d.y|0,c=DCOL[d.tipo];g.fillStyle=OUT;g.fillRect(X-3,Y-2.5,7,6);g.fillStyle=c[1];g.fillRect(X-2.5,Y-2,6,5);g.fillStyle=c[0];g.fillRect(X-2.5,Y-2,6,1);g.fillRect(X-2.5,Y-2,1,5);g.fillStyle=c[2];g.fillRect(X+.5,Y+.5,3,2.5);if(b){g.fillStyle='#fff';g.fillRect(X-1.5,Y-1,1,1)}}
 const ents=[...C.en.map(e=>({o:e,k:e.k,fl:e.fl>0,an:!e.E.nave,fx:!e.E.nave&&!e.E.jefe,rot:e.E.nave&&e.k!=='acorazado'})),...C.al.map(a=>({o:a,k:a.k,an:!a.ko,fx:1,ko:a.ko,fl:a.inv>0&&(C.t*12|0)%3===0})),...C.ft.map(a=>({o:a,k:a.k,fl:a.inv>0&&(C.t*12|0)%3===0,rot:1,ft:1})),{o:p,k:ship?'ship':'cap',fl:p.inv>0&&(C.t*12|0)%3===0,pl:1,fx:!ship,an:!ship}].sort((a,b)=>a.o.y-b.o.y);
 for(const it of ents){const o=it.o,moving=it.pl?p.mv:1,fr=it.an&&moving?((C.t*7+o.x*.05|0)&1):0,s=(it.fl?flash:spr)[it.k][fr],X=o.x-s.width/2|0,Y=(o.y-s.height/2|0)-(fr&&it.fx?1:0),fly=it.rot||it.k==='dron'||it.k==='acorazado'||(it.pl&&ship);
  if(!fly){g.fillStyle='#0008';g.fillRect(X+5,(o.y+s.height/2|0)-2,s.width-10,3);g.fillRect(X+8,(o.y+s.height/2|0)+1,s.width-16,1)}
  else if(!ship){g.fillStyle='#0006';g.fillRect(X+8,(o.y+s.height/2|0)+5,s.width-16,2)}
  if(it.pl&&ship){const fl=7+P.nave.up.motor*3+((C.t*30|0)%3)*2;for(const[ex,ey]of C.d.eng){const fx=X+ex+1-2,fy=Y+ey+9-2;g.fillStyle='#ff9a3c';g.fillRect(fx,fy,4,fl);g.fillStyle='#ffd34d';g.fillRect(fx,fy,4,fl*.6);g.fillStyle='#ffffff';g.fillRect(fx+1,fy,2,fl*.3)}}
  if(it.ko){g.save();g.globalAlpha=.55;g.translate(o.x|0,o.y|0);g.rotate(Math.PI/2);g.drawImage(s,-s.width/2|0,-s.height/2|0);g.restore();continue}
  if(it.rot){g.save();g.translate(o.x|0,o.y|0);g.rotate(Math.atan2(o.vy||0,o.vx||0)+(it.ft?Math.PI/2:-Math.PI/2));g.drawImage(s,-s.width/2|0,-s.height/2|0);g.restore()}
  else if(it.fx&&o.face<0){g.save();g.translate(X+s.width,Y);g.scale(-1,1);g.drawImage(s,0,0);g.restore()}else g.drawImage(s,X,Y);
  if(o.max&&!it.pl&&!o.E?.jefe&&o.hp<o.max&&!it.ft){g.fillStyle=OUT;g.fillRect(X+4,Y-4,s.width-8,3);g.fillStyle=o.c?'#5cff9a':'#ff4d6d';g.fillRect(X+4.5,Y-3.5,(s.width-9)*Math.max(0,o.hp/o.max),2)}
  if(it.pl&&ship&&p.shield>0){const Rr=Math.max(s.width,s.height)/2+6;for(let a=0;a<140;a++){const an=a/140*6.28+C.t;if(a/140<p.shield&&(a%2||p.shield>=1)){g.fillStyle=p.shield>=1?'#5ce1ff':'#2a6a88';g.fillRect(o.x+Math.cos(an)*Rr,o.y+Math.sin(an)*Rr,1.5,1.5)}}}}
 g.globalCompositeOperation='lighter';
 for(const b of C.bl){g.fillStyle=b.col;if(b.llama){g.globalAlpha=.7;g.fillRect(b.x-2,b.y-2,4,4);g.globalAlpha=1;continue}g.globalAlpha=.25;g.fillRect(b.x-4,b.y-4,9,9);g.globalAlpha=.5;g.fillRect(b.x-b.vx*.02-1,b.y-b.vy*.02-1,3,3);g.globalAlpha=1;g.fillRect(b.x-2,b.y-2,5,5);g.fillStyle='#fff';g.fillRect(b.x-1,b.y-1,3,3)}
 for(const b of C.eb){g.fillStyle=b.col;g.globalAlpha=.3;g.fillRect(b.x-4,b.y-4,8,8);g.globalAlpha=1;g.fillRect(b.x-2.5,b.y-2.5,5,5);g.fillStyle='#fff';g.fillRect(b.x-1,b.y-1,2,2)}
 for(const f of C.fx){if(f.ring){const Rr=(1-f.life/.14)*16+4;g.fillStyle='#fff';for(let a=0;a<32;a++)g.fillRect(f.x+Math.cos(a*.196)*Rr,f.y+Math.sin(a*.196)*Rr,1,1);continue}
  const col=f.ramp?FXR[Math.min(5,Math.max(0,f.life*8|0))]:f.col,sz=f.big?4:(f.life>.4?3:2);g.fillStyle=col;g.fillRect(f.x-sz/2,f.y-sz/2,sz,sz)}
 g.globalCompositeOperation='source-over';
 for(const n of C.nums)num(g,n.v,n.x|0,n.y|0,n.col);
 g.restore()}
