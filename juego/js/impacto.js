/* La Sombra del Leviatán: que los golpes pesen.
   - Parada: la acción se congela unas centésimas en los impactos importantes. La cuenta el reloj de principal.js, no pasoCombate():
     ni las pruebas ni el simulador la notan. Va con la opción «Fuerza de los golpes».
   - Empujón: la imagen se va un poco hacia donde va el golpe y vuelve sola.
   - Vibración: en los móviles que la dan (Android; en el iPhone, ningún navegador la tiene) y en el mando. Se apaga en Opciones.
   Nada de esto salta en cada disparo: las armas disparan solas varias veces por segundo, y lo que pasa siempre deja de notarse. */
const IMPACTO=(()=>{
/* cada clase: [parada en segundos, empujón en píxeles, vibración del móvil en ms, fuerza en el mando 0-1, cada cuánto como mucho] */
const CLASES={
 herido:[.075,3,45,.8,0],escudo:[.04,2,30,.5,0],critico:[.028,0,0,0,.45],tajo:[.04,1.6,12,.25,.3],baja:[.05,2,22,.45,.25],
 cañon:[0,1.8,10,.2,.18],explosion:[.045,2.4,28,.55,.25],habilidad:[.03,1.4,22,.4,0],jefe:[.12,4,[60,40,120],1,0],caido:[.16,4,[90,50,160],1,0]};
let para=0,kx=0,ky=0,tUlt={},reloj=0,ultPar=-9;
const vibra=(ms,f)=>{if(OPC.vibra===false||!ms)return;if(PAD.on){const g=[...(navigator.getGamepads?navigator.getGamepads():[])].find(q=>q&&q.vibrationActuator);if(g)try{g.vibrationActuator.playEffect('dual-rumble',{duration:Array.isArray(ms)?ms.reduce((a,b)=>a+b,0):ms*2.2,strongMagnitude:f,weakMagnitude:Math.min(1,f*1.2)})}catch(e){}}
 else if(TACTIL&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}};
/* a: hacia dónde empuja, en radianes. mul: más o menos fuerte */
function da(k,a,mul=1){const c=CLASES[k];if(!c||!C)return;if(c[4]&&reloj-(tUlt[k]??-9)<c[4])return;tUlt[k]=reloj;
 /* dos paradas seguidas parecen un tirón del aparato: entre una y otra pasa un rato, salvo si el golpe es para ti */
 if(OPC.sacudida&&c[0]&&(c[4]===0||reloj-ultPar>.22)){para=Math.max(para,c[0]*mul);ultPar=reloj}
 if(OPC.sacudida&&!OPC.calma&&c[1]&&a!=null){kx+=Math.cos(a)*c[1]*mul;ky+=Math.sin(a)*c[1]*mul;const d=Math.hypot(kx,ky);if(d>5){kx*=5/d;ky*=5/d}}
 vibra(c[2],c[3])}
/* lo llama el reloj del juego en cada cuadro: devuelve true mientras la acción está parada */
function parado(dt){reloj+=dt;const q=Math.exp(-dt*17);kx*=q;ky*=q;if(para>0){para=Math.max(0,para-dt);return true}return false}
return{da,parado,vibra,CLASES,puedeVibrar:()=>!!navigator.vibrate&&TACTIL||!!PAD.id,limpia(){para=0;kx=ky=0;tUlt={}},get x(){return Math.round(kx*R)/R},get y(){return Math.round(ky*R)/R},get para(){return para}}})();
