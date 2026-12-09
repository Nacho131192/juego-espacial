/* Capitán del vacío: registro de sprites e iconos */
const spr={},flash={};
const reg=(k,w,h,fn)=>{spr[k]=[raster(w,h,fn(0)),raster(w,h,fn(1))];flash[k]=[raster(w,h,fn(0),true),raster(w,h,fn(1),true)]};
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
 dobl:[24,24,[['e',12,12,10,10,'#c8902a'],['e',12,12,8,8,AU],['e',12,12,4,4,'#c8902a'],['r',11,6,2,12,'#fff3a0',{t:1}]]]
};
const ICS={};const icono=k=>ICS[k]||(ICS[k]=raster(...ICON[k]));

function registrarBase(){
 reg('pir',29,35,PIR);reg('tir',31,35,TIR);reg('bruto',41,49,BRUTO);reg('dron',30,25,DRON);reg('bug',36,25,BUG);
 reg('ojo',60,70,OJO);reg('reina',80,58,f=>T(REINA(f),0,3));
 reg('caza',36,34,()=>CAZA());reg('caza2',36,34,()=>CAZA('#2a9a8a','#1a5a5a'));
 reg1('fragata',54,51,FRAGATA());reg1('acorazado',128,84,ACORAZADO());
 Object.entries(FT).forEach(([q,t])=>reg1('ft_'+q,22,20,t.P))}
function registrarCap(id){const m=CAPITANES[id].map;reg('cap',28,36,f=>RE(CAPT(f),m))}
function artTrip(id,f){const T2=TRIPS[id],base=T2.arte==='tir'?TIR(f):CREWP[T2.arte](f);return RE(base,T2.map)}
function registrarTrip(c){if(!spr['c_'+c.id])reg('c_'+c.id,31,35,f=>artTrip(c.id,f))}
function registrarNave(){const d=SHIPS.find(s=>s.id===P.nave.id),Pp=shipP(P.nave.up,d);reg1('ship',d.w,d.h+20,Pp)}
const retratoCap=(id,size)=>big(raster(28,36,RE(CAPT(0),CAPITANES[id].map)),size);
const retratoTrip=(c,size)=>big(spr['c_'+c.id][0],size);
const imgNave=(id,up,size,hh)=>{const d=SHIPS.find(s=>s.id===id);return big(raster(d.w,d.h+20,shipP(up||{canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},d)),size,hh)};
