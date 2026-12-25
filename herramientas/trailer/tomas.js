/* La Sombra del Leviatán: las tomas del tráiler. Cada una es una pelea de verdad, montada para la cámara.
   id · dur segundos que se ruedan · salta segundos que pasan antes de rodar · semilla del azar · prep monta la partida · antes(t) en cada cuadro
   c: campaña, k: capitán, n: nave, tp: tipo de combate, s: sector, a: armas ([id, rama, evolucionada]), j: vida del jefe (0 a 1), cae: segundo en que cae, b: vida de los enemigos */
const L=[];
const toma=(id,o)=>L.push({dur:5,salta:8,semilla:1,s:1,mas:2,b:.2,a:[],k:'nera',n:'mula',id,...o,
 prep(){const R=id=>(RAMAS_ARMA[id]||[{}])[0].id;CAM.partida(this.c,this.k,this.n,{armas:this.a.map(q=>({id:q,t:3,r:R(q),ev:1})),trip:this.t});CAM.pelea(this.tp,this.s,{cfg:{mas:this.mas,cuota:99,dur:999,...(this.f?{fondo:this.f}:{})},jefe:this.jf})},
 antes(t){CAM.blandos(this.b);if(this.j)CAM.jefeA(this.cae!=null&&t>=this.cae?0.0001:this.j)}});
/* abordajes y suelo */
toma('ab1',{c:'ojorojo',tp:'base',s:2,a:['escopeta','arco','cuchillas']});
toma('ab2',{c:'ojorojo',tp:'mercante',s:1,k:'varo',a:['granada','pistola','hacha']});
toma('ab3',{c:'leviatan',tp:'mercante',s:2,k:'okoro',a:['arpon','mortero','hacha']});
toma('ab4',{c:'arca',tp:'planeta',s:3,k:'vantor',a:['lanzaluz','cetro','anilloglif']});
toma('ab5',{c:'enjambre',tp:'planeta',s:3,k:'hessel',a:['granada','arco','llamas'],mas:3});
toma('ab6',{c:'velo',tp:'planeta',s:2,k:'zhe',a:['singu','lanzaprisma','latigo']});
/* espacio */
toma('es1',{c:'ojorojo',tp:'emboscada',s:3,k:'varo',n:'bandera'});
toma('es2',{c:'leviatan',tp:'emboscada',s:2,k:'okoro',n:'ballena'});
toma('es3',{c:'enjambre',tp:'emboscada',s:2,k:'marrow',n:'cuervo'});
toma('es4',{c:'velo',tp:'emboscada',s:2,k:'ilse',n:'prisma'});
toma('es5',{c:'arca',tp:'emboscada',s:2,k:'vantor',n:'arcap',salta:14});
/* armas */
for(const[a,c,tp,s,k]of[['singu','velo','planeta',2,'ilse'],['lanzaluz','arca','planeta',2,'vantor'],['haz','arca','base',1,'marrow'],['arco','ojorojo','planeta',1,'varo'],['granada','ojorojo','planeta',3,'nera'],['mortero','leviatan','planeta',1,'okoro'],['torreta','leviatan','planeta',2,'marrow'],['lanzaesq','velo','planeta',3,'nera']])
 toma('ar_'+a,{c,tp,s,k,a:[a,a],t:['brask'],mas:3,dur:4,salta:13});
/* jefes */
for(const[id,c,s,k,n,a]of[['anciano','leviatan',4,'okoro','ballenavacio'],['fauces','leviatan',3,'varo','morsa'],['colmenamadre','enjambre',3,'marrow','cuervo'],['guardianF','arca',3,'zhe','arcap'],['acorazado','ojorojo',3,'vantor','almirante'],['insigniaH','arca',2,'varo','bandera'],['reina','ojorojo',2,'hessel','mula',['llamas','escopeta','arco']],['hiladora','enjambre',1,'varo','mula',['arco','granada','rifle']],['ambar','leviatan',2,'nera','mula',['hacha','cuchillas','pistola']],['faro','velo',1,'ilse','mula',['haz','lanzaprisma','arco']],['ojo','ojorojo',1,'nera','mula',['escopeta','sable','pistola']],['coro','velo',2,'zhe','mula',['espejorb','lanzaprisma','singu']]])
 toma('je_'+id,{c,tp:'jefe',s,k,n,a:a||[],jf:id,j:.5,mas:1,dur:5,salta:9});
/* jefes que caen */
for(const[id,c,s,k,n]of[['acorazado','ojorojo',3,'vantor','bandera'],['colmenamadre','enjambre',3,'marrow','cuervo'],['guardianF','arca',3,'zhe','prisma'],['anciano','leviatan',4,'okoro','ballena']])toma('ca_'+id,{c,tp:'jefe',s,k,n,jf:id,j:.4,cae:0,mas:1,dur:5,salta:8,semilla:3});
/* cinemáticas del juego, a tinta: película, plano, segundo en que empieza; f centro y z acercamiento del encuadre, asp proporción */
const cine=(id,peli,plano,t0,dur,o={})=>L.push({id:'c_'+id,cine:{peli,plano,t0,f:[.5,.5],z:1,asp:16/9,camp:{a:'ojorojo',b:'leviatan',c:'enjambre',d:'velo',e:'arca'}[peli[0]],...o},dur});
cine('radio','a1','P12',.5,3.8,{f:[.5,.42],z:1.15});cine('coge','a1','P10',.4,4,{f:[.42,.5],z:1.05});cine('carta','a1','P08',.6,4,{f:[.5,.5],z:1.15});cine('capitana','a1','P09',.1,2.8,{f:[.5,.5],z:1});
cine('huida','a2','P03',2.4,5,{f:[.42,.5],z:1});cine('ojorojo','a2','P04',5.6,4.6,{f:[.5,.6],z:2.3});cine('puente','a2','P05',2,6,{f:[.5,.5],z:1.06});cine('alarma','a1','P11',.2,2.9,{f:[.5,.42],z:1.6});
cine('grieta','a3','P06',.6,3.6,{f:[.5,.46],z:1.15});cine('tres','a3','P07',3.2,6.5,{f:[.55,.45],z:1.05});cine('reto','a3','P09',.6,5);
cine('manada','b1','P04',4.4,6);cine('arponeros','b1','P05',4.2,4,{f:[.53,.52],z:1.15});cine('arpon','b1','P06',.4,4.6,{f:[.6,.5]});
cine('huevos','c1','P03',3.6,2.6);cine('semilla','c1','P03',6.6,3.2,{f:[.52,.5]});cine('invasion','c1','P04',6,6.4,{f:[.5,.5]});
cine('cristales','d1','P03',2,5,{f:[.5,.5]});cine('espejo','d1','P04',3,5,{f:[.5,.5]});cine('faro','d1','P06',.6,4.2,{f:[.35,.5]});
cine('canto','e1','P03',.4,5,{f:[.5,.5]});cine('arca','e1','P05',4.6,6,{f:[.62,.5]});cine('oro','e1','P02',5,4);
cine('guardian','e2','P01',1.4,5,{f:[.24,.5],z:1.5});cine('puerta','e2','P02',.4,8.6,{f:[.5,.5]});cine('umbral','e2','P04',.4,5,{f:[.62,.5]});
cine('ojo','b2','P06',.6,7);cine('comprador','a3','P11',.8,7.6,{f:[.5,.5],z:1.1});cine('proa','a2','P06',.2,3,{f:[.4,.5]});
/* las mismas, encuadradas de pie para 9:16 */
const V9={asp:9/16};cine('radioV','a1','P12',.5,3.8,{...V9,f:[.5,.42],z:1});cine('ojorojoV','a2','P04',5.6,3.6,{...V9,f:[.405,.6],z:1.75});cine('capitanaV','a1','P09',.1,2.8,{...V9,f:[.5,.5],z:1});cine('puertaV','e2','P02',.4,8.6,{...V9,f:[.5,.5],z:1});cine('compradorV','a3','P11',.8,7.6,{...V9,f:[.5,.5],z:1});
/* pantallas del juego, en foto fija a 1920 × 1080 (el montaje mueve la cámara encima) */
const pant=(id,f)=>L.push({id:'p_'+id,pantalla:f});
pant('cartas',()=>{CAM.partida('ojorojo','nera','mula',{armas:[{id:'escopeta',t:3,r:(RAMAS_ARMA.escopeta||[{}])[0].id},{id:'arco',t:2}]});P.cap.objetos=[EVOS.escopeta.obj];CAM.pelea('planeta',2,{});CAM.avanza(1/30);for(let i=0;i<330;i++){CAM.cuida();CAM.avanza(1/30)}P.cap.nivel=7;
 /* una mano de verdad, de las buenas: una evolución, un arma y un atributo */
 const L=[mostrarSubida,0];mostrarSubida=(...q)=>{L[1]=q};for(let s=1;s<900;s++){CAM.semilla(s);C.nivPend=1;C.estado='jugando';abrirSubidaNivel();const t=L[1][0];if(new Set(t.map(q=>q.rar||'comun')).size===3&&t.some(q=>q.tipo==='Arma'))break}mostrarSubida=L[0];mostrarSubida(...L[1])});
pant('capitanes',()=>{CAM.partida('ojorojo');LEG.marcaMax=5;selCap='zhe';irNueva(1)});pant('naves',()=>{CAM.partida('ojorojo');LEG.cap='nera';irNueva(2)});pant('campanas',()=>{CAM.partida('ojorojo');irNueva(0)});pant('mapa',()=>{CAM.partida('ojorojo');irMapa()});
module.exports=L;
