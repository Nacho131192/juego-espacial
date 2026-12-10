/* Capitán del vacío: registro de sprites e iconos */
const spr={},flash={};
const reg=(k,w,h,fn)=>{spr[k]=[raster(w,h,fn(0)),raster(w,h,fn(1))];flash[k]=[raster(w,h,fn(0),true),raster(w,h,fn(1),true)]};
const regS=(k,w,h,fn)=>reg(k,w,h,f=>SOB(fn(f)));
const regB=(k,w,h,fn)=>reg(k,w,h,f=>SOB(fn(f),.72));
const reg1=(k,w,h,P)=>{const a=raster(w,h,P),b=raster(w,h,P,true);spr[k]=[a,a];flash[k]=[b,b]};
const ICON={
 pist:[28,20,[['p',[3,9,9,9,8,19,2,19],'#6b3d2a'],['r',2,4,18,6,STEEL],['r',18,5,8,4,DK],['r',25,5,2,3,'#5ce1ff',{glow:1}],['r',5,6,10,1,'#dfe4f3',{t:1}],['e',9,12,2,2,DK]]],
 garf:[26,26,[['p',[5,20,22,2,25,3,8,22],'#dfe4f3'],['l',8,21,22,4,1,'#ffffff',{glow:1}],['p',[2,17,7,14,11,22,7,24],AU],['l',4,22,1,25,3,'#6b3d2a']]],
 esc:[24,26,[['p',[1,2,23,2,23,12,12,25,1,12],'#3a9ac8'],['p',[5,5,19,5,19,12,12,20,5,12],'#5ce1ff'],['e',12,10,2.5,2.5,'#ffffff',{glow:1}]]],
 bli:[26,24,[['p',[2,5,8,1,18,1,24,5,22,23,4,23],'#c8a858'],['p',[8,1,18,1,16,9,10,9],STEEL],['r',6,13,14,2,'#8a6a30'],['e',13,18,2,2,'#ff4d6d',{glow:1}]]],
 esco:[30,18,[['p',[2,8,10,8,9,17,1,17],'#6b3d2a'],['r',2,4,24,5,'#3a3040'],['r',8,3,20,2,STEEL],['r',26,3,3,3,DK],['r',12,9,8,3,'#8a5a34'],['r',4,5,14,1,'#dfe4f3',{t:1}]]],
 rifl:[30,16,[['p',[1,7,8,6,8,14,2,15],'#3a3040'],['r',6,5,20,4,'#4a3a6a'],['r',14,3,8,2,DK],['r',24,6,6,2,STEEL],['r',28,6,2,2,'#b07bff',{glow:1}],['r',10,9,4,4,'#3a3040'],['r',8,6,16,1,'#c8a8ff',{t:1}]]],
 llam:[28,20,[['e',7,12,6,6,'#c8324e'],['r',6,7,2,3,DK],['r',10,9,14,5,STEEL],['r',22,8,4,7,DK],['p',[26,9,29,11,26,14],'#ff9a3c',{glow:1}],['r',12,14,3,5,'#6b3d2a'],['e',5,10,2,2,'#ff8a9a',{t:1}]]],
 gran:[28,20,[['r',2,6,20,8,'#2a6a4a'],['e',22,10,5,5,DK],['e',22,10,2.6,2.6,'#5cff9a',{glow:1}],['r',6,14,4,5,'#6b3d2a'],['r',4,7,14,1,'#8ae8b0',{t:1}]]],
 bota:[24,24,[['p',[6,2,14,2,14,16,22,18,22,23,4,23,4,16],'#4a5578'],['r',4,20,18,3,DK],['r',6,6,8,2,'#5ce1ff',{glow:1}],['r',6,12,8,2,'#5ce1ff',{glow:1}]]],
 mira:[24,24,[['e',12,12,10,10,DK],['e',12,12,7,7,'#2a2f48'],['l',12,2,12,22,1,'#ff4d6d',{glow:1}],['l',2,12,22,12,1,'#ff4d6d',{glow:1}],['e',12,12,2,2,'#ffffff',{glow:1}]]],
 carg:[22,26,[['r',4,2,14,22,STEEL],['r',6,4,10,4,'#ffd34d'],['r',6,10,10,4,'#ffd34d'],['r',6,16,10,4,'#ffd34d'],['r',5,3,12,1,'#ffffff',{t:1}]]],
 iman:[24,24,[['p',[2,4,8,4,8,14,16,14,16,4,22,4,22,16,12,23,2,16],'#c8324e'],['r',2,2,6,4,'#dfe4f3'],['r',16,2,6,4,'#dfe4f3']]],
 esti:[20,26,[['r',7,1,6,4,STEEL],['r',5,5,10,18,'#dfe4f3',{t:.8}],['r',7,10,6,11,'#5cff9a',{glow:1}],['r',9,23,2,3,STEEL]]],
 amul:[24,26,[['l',4,2,12,8,1,'#c8a858'],['l',20,2,12,8,1,'#c8a858'],['p',[8,8,16,8,14,24,12,25,10,24],'#f0e8d0'],['r',11,10,2,8,'#c8b890',{t:.4}]]],
 dobl:[24,24,[['e',12,12,10,10,'#c8902a'],['e',12,12,8,8,AU],['e',12,12,4,4,'#c8902a'],['r',11,6,2,12,'#fff3a0',{t:1}]]],
 /* armas nuevas */
 arco:[28,22,[['p',[2,9,9,9,8,20,2,20],'#3a3040'],['r',3,5,14,6,'#2a4a8a'],['e',19,8,4,4,STEEL],['e',19,8,2,2,'#bff4ff',{glow:1}],['p',[21,2,25,8,22,9,27,15,20,10,23,9],'#5ce1ff',{glow:1}],['r',5,6,9,1,'#8ab4ff',{t:1}]]],
 cuch:[26,26,[['e',13,13,4,4,DK],['e',13,13,2,2,'#ffd34d',{glow:1}],['p',[13,1,17,8,13,9],'#dfe4f3'],['p',[25,13,18,17,17,13],'#dfe4f3'],['p',[13,25,9,18,13,17],'#dfe4f3'],['p',[1,13,8,9,9,13],'#dfe4f3'],['l',13,1,13,7,.5,'#ffffff',{t:1}],['l',25,13,19,13,.5,'#ffffff',{t:1}]]],
 mina:[24,24,[['e',12,13,9,9,'#3a3040'],['e',12,13,6,6,'#5a4a5a'],['r',10,1,4,4,'#3a3040'],['r',10,21,4,3,'#3a3040'],['r',1,11,4,4,'#3a3040'],['r',19,11,4,4,'#3a3040'],['e',12,13,2.4,2.4,'#ff4d6d',{glow:1}],['r',9,9,3,1,'#9a8a9a',{t:1}]]],
 hach:[26,26,[['l',5,23,17,7,2,'#6b3d2a'],['p',[13,3,22,1,25,10,19,13,15,9],STEEL],['p',[15,4,21,3,23,9,19,11],'#dfe4f3'],['r',20,4,2,4,'#ffffff',{t:1}],['p',[3,21,7,21,6,25,2,25],'#3a2418']]],
 puls:[28,22,[['p',[2,10,8,10,7,21,1,21],'#6b3d2a'],['r',2,5,16,7,'#5a3a6a'],['e',20,9,5,6,DK],['e',20,9,3,4,'#b07bff',{glow:1}],['e',20,9,1.4,2,'#ffffff',{glow:1}],['l',25,3,27,9,.8,'#c8a8ff',{glow:1}],['l',27,9,25,15,.8,'#c8a8ff',{glow:1}],['r',4,6,12,1,'#c8a8ff',{t:1}]]],
 /* objetos nuevos */
 polv:[22,24,[['e',11,15,9,8,'#3a3040'],['e',11,15,7,6,'#5a4a5a'],['r',8,3,6,5,'#6b3d2a'],['l',14,4,18,1,1,'#c8a858'],['e',19,1,1.6,1.6,'#ffd34d',{glow:1}],['r',6,12,4,2,'#9a8a9a',{t:1}]]],
 colm:[22,26,[['p',[6,2,16,2,15,10,11,25,7,10],'#f0e8d0'],['p',[8,3,12,3,11,18,9,9],'#ffffff',{t:.5}],['r',6,2,10,3,'#a8283e'],['e',11,22,1.5,1.5,'#ff4d6d',{glow:1}]]],
 espe:[22,26,[['e',11,12,9,11,'#c8a858'],['e',11,12,7,9,'#8ab4d8'],['p',[6,6,10,4,7,14],'#dff4ff',{t:1}],['r',10,22,2,4,'#c8a858']]],
 relo:[24,26,[['r',10,0,4,3,AU],['e',12,14,10,10,'#c8902a'],['e',12,14,8,8,'#f0e8d0'],['l',12,14,12,8,1,'#2a2f48'],['l',12,14,16,16,1,'#2a2f48'],['e',12,14,1.2,1.2,'#c8324e']]],
 loro:[24,26,[['e',12,14,7,9,'#2a9a5a'],['e',12,8,6,6,'#3ac87a'],['p',[16,7,22,9,17,12],'#ffd34d'],['e',13,7,1.6,1.6,'#ffffff'],['r',13,7,1,1,'#1a1020'],['p',[8,18,4,25,10,21],'#c8324e'],['r',6,12,3,6,STEEL],['r',7,13,1,1,'#5ce1ff',{glow:1}]]],
 bruj:[24,24,[['e',12,12,10,10,'#5a3a2a'],['e',12,12,8,8,'#2a1a20'],['p',[12,4,14,12,12,20,10,12],'#ff4d6d',{glow:1}],['p',[12,4,13,12,11,12],'#ffffff',{t:1}],['e',12,12,1.4,1.4,AU]]]
};
const ICS={};const icono=k=>ICS[k]||(ICS[k]=raster(ICON[k][0],ICON[k][1],SOB(ICON[k][2],.68)));

function registrarBase(){
 regS('pir',29,35,PIR);regS('tir',31,35,TIR);regS('bruto',41,49,BRUTO);reg('dron',30,25,DRON);regB('bug',36,25,BUG);
 regS('ojo',60,70,OJO);regB('reina',80,58,f=>T(REINA(f),0,3));
 reg('caza',36,34,()=>CAZA());reg('caza2',36,34,()=>CAZA('#3a7a72',1));reg('cazaA',36,34,()=>CAZA_A());reg('caza2A',36,34,()=>CAZA_A(1));
 reg1('fragata',54,51,FRAGATA());reg1('acorazado',128,84,ACORAZADO());
 regS('escudero',31,35,ESCUDERO);reg('kami',30,26,f=>T(KAMI(f),0,1));regS('cura',30,35,CURA);reg('torreta',30,31,TORRETA);
 regB('nodriza',51,36,NODRIZA);regB('larva',23,16,LARVA);reg1('minador',36,34,MINADOR());reg1('mina',10,10,MINA);
 regS('brasa',53,56,BRASA);regB('escarcha',66,52,f=>T(ESCARCHA(f),0,6));reg1('centinela',62,58,CENTINELA());
 Object.entries(FT).forEach(([q,t])=>reg1('ft_'+q,22,20,t.P))}
function registrarCap(id){const m=CAPITANES[id].map;regS('cap',28,36,f=>RE(CAPT(f,CAPITANES[id].fem),m))}
function artTrip(id,f){const T2=TRIPS[id],base=T2.arte==='tir'?TIR(f):CREWP[T2.arte](f);return SOB(RE(base,T2.map))}
function registrarTrip(c){if(!spr['c_'+c.id])reg('c_'+c.id,31,35,f=>artTrip(c.id,f))}
function registrarNave(){const d=SHIPS.find(s=>s.id===P.nave.id),Pp=shipP(P.nave.up,d);reg1('ship',d.w,d.h+20,Pp)}
const retratoCap=(id,size)=>big(raster(28,36,SOB(RE(CAPT(0,CAPITANES[id].fem),CAPITANES[id].map))),size);
const retratoTrip=(c,size)=>big(spr['c_'+c.id][0],size);
const imgNave=(id,up,size,hh)=>{const d=SHIPS.find(s=>s.id===id);return big(raster(d.w,d.h+20,shipP(up||{canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},d)),size,hh)};
