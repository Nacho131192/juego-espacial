/* Laboratorio de estilos de combate · lo justo de principal.js para que el combate funcione aquí:
   el lienzo y la entrada apagada. No hay menús, ni bucle, ni teclas del juego. */
const LZ=document.getElementById('lienzo');LZ.width=W;LZ.height=H;const G=hiCanvas(LZ),JUEGO=document.getElementById('juego');
const TECLAS={},MANDO=document.createElement('div');let PUNT=null,TACTIL=false,JOY=null;
function ponTactil(){}function joyQuita(){}function radioJoy(){return 40}function revisaOrientacion(){}function entradaMov(){return[0,0]}function dibujaTitulo(){}
crearProps();registrarBase();
