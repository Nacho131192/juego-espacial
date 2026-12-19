/* Página de la intro (intro.html): enseña la película a pantalla completa para revisarla y para que grabar.js la saque a vídeo.
   La intro está en juego/js/intro.js. intro.html?t=12 enseña ese instante; sin t, la reproduce en bucle (sin sonido). */
window.INTRO.listo=new Promise(ok=>addEventListener('load',async()=>{await INTRO.preparar();const F=INTRO.lienzo();F.id='intro';document.body.appendChild(F);ok(true)}));
INTRO.listo.then(()=>{const qs=new URLSearchParams(location.search);if(qs.has('grabar'))return;if(qs.has('t')){INTRO.renderAt(+qs.get('t'));return}
 const t0=performance.now(),b=()=>{INTRO.renderAt((performance.now()-t0)/1000%INTRO.DUR);requestAnimationFrame(b)};b()});
