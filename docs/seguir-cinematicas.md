# Seguir aquí · Cinemáticas

Nota para retomar las cinemáticas en otro equipo. Actualizada el 18-12-2026. No se ha tocado código del juego: todo lo de esta línea de trabajo está en `docs/guion/` y en `herramientas/cinematicas/`.

## Dónde estamos

1. **El guion nuevo está escrito y por validar.** Las 20 piezas, plano a plano, en [guion/00-biblia.md](guion/00-biblia.md) (índice y reglas) y un archivo por campaña. Las decisiones abiertas están al final de la biblia.
2. **A1 («La carta», 15 planos) está rehecha entera y ya es el prólogo del juego** (versión 0.28.0, 18-12-2026). Nacho la vio, la dio por mejor y pidió meterla en el juego en lugar del prólogo antiguo.
3. Las primeras pruebas (las tres técnicas) se conservan en `herramientas/cinematicas/a1-anterior.html` y `a1-opcion1.js`; su botón «Ver la actual» enseña ahora la cinemática nueva. Los decorados generados con IA siguen en `fondos2/crudo/`; **no borrarlos**.

## La página

Archivo: `herramientas/cinematicas/a1.html`. Hay que abrirla con un servidor desde la raíz del repositorio (carga los archivos del juego):

- En Claude: vista previa «cinematicas» de `.claude/launch.json` (puerto 8651).
- A mano: `python -m http.server 8651 --bind 127.0.0.1` y abrir `http://localhost:8651/herramientas/cinematicas/a1.html`.

Se elige capitán y nave, y «Ver la cinemática». Para revisar un plano quieto: `a1.html?plano=N&t=S` (plano desde 0). Otros parámetros: `cap=nera`, `nave=garza`, `luz=0` (sin la penumbra, para ver el dibujo) y `lupa=x,y,ancho` (amplía un trozo de la película).

No guarda nada ni cambia la partida: crea una partida de prueba y la deshace al acabar.

## Cómo está hecha

Tres archivos en `juego/js/` (desde la versión 0.28.0 forman parte del juego):

- `cine-base.js`: lo común. La lámina (`Lam`) que se pinta punto a punto, materiales con textura (`madera`, `chapa`, `rejilla`, `tela`, `piedra`), la luz pintada con tramado (`Lam.luz`), los objetos (`U.barril`, `U.mesa`, `U.caja`…) y los personajes (`figura`, `pisa`).
- `cine-decorados.js`: un decorado por función (`D.pasillo`, `D.cantina`, `D.camarote`, `D.pedestal`, `D.cerradura`, `D.garfio`, `D.hangar`, `D.intercom`, `D.compuerta`, `D.bodega`).
- `cine-a1.js`: los 15 planos (`PLANOS`), la carta (`gema`) y el reproductor. Expone `cinematicaA1(cb)`.

`juego/js/prologo.js` se queda con la entrada (`cinematicaPrologo`, que llama a `cinematicaA1`) y la carga de voces. La cinemática antigua de diez planos se ha quitado. La barra de la página de pruebas está en `herramientas/cinematicas/a1-barra.js`.

**Las tres reglas que corrigen los fallos de la versión anterior:**

1. **Escala.** Cada decorado declara cuántos píxeles mide un metro (`s`). Los objetos se dibujan con su medida real en metros y las personas (1,75 m) a escala `k = s/20`. Ojo Rojo mide un 25 % más que un pirata.
2. **Suelo.** Todo personaje se coloca con `pisa(x, ySuelo)`, por el punto donde pisa, y lleva su sombra de contacto. En la cantina, que está en perspectiva, el tamaño de cada uno sale de la altura a la que pisa (`kY`).
3. **Luz.** Va pintada en el decorado. Encima, cada plano añade su penumbra y sus luces vivas.

El hangar se ve en picado, como las salas del juego, para poder usar el dibujo real de la nave del jugador (las naves solo existen vistas desde arriba).

## Qué está comprobado y qué no

- Los 15 planos se dibujan sin errores. Reproducida entera de principio a fin, con el panel a la vista: 60 cuadros por segundo y ningún error.
- La preparación tarda unos 6 segundos (antes, 3,4 con un solo decorado detallado).
- Probada con Varo y la Mula. Con Nera y la Garza, solo dos planos (hangar y coger la carta), en imagen quieta. **Sin probar el resto de capitanes y naves.**
- El sonido se ha reproducido, pero no lo puedo oír: los volúmenes y tiempos de la cantina los ha oído Nacho solo por encima.
- Zhe sigue diciendo sus frases con voz (decisión abierta 7 de la biblia).

## Las voces revisadas (18-12-2026)

Nacho pidió voces en la cantina y dijo que Ojo Rojo sonaba a niño. Medido: iba a 343 Hz de tono medio (un hombre gritando ronda 180–250). Nacho oyó las nuevas, dijo que estaban mejor y pidió dejarlas como definitivas (versión 0.27.2).

- Ya están en `juego/audio/voces/prologo/` (41 archivos). Afectan también al prólogo que hay hoy en el juego, que usa los mismos archivos.
- Ojo Rojo pasa de la voz `fin` a `james` (145 Hz). Con esa voz están también el brindis y la carcajada de la cantina.
- Cantina: brindis y carcajada de Ojo Rojo, «¡Por Ojo Rojo!» con tres voces, y un efecto de jaleo de taberna.
- Rehechas por tono o ritmo: Brask (de unos 200 Hz a 132–152), el guardia que bosteza (de 194 a 138, con bostezo), Hessel «Ya es mía» y Vantor «Pues abrámonos paso».
- **Sin resolver:** Vantor sigue tardando 2,4 s en su frase (el resto, 1,5). Hessel dice la frase en 1,4 s pero muy bajo de volumen.
- Todas las frases, voces y prompts están en `herramientas/voces_prologo.py`, que explica cómo escribirlos. El servicio cobra por uso.

## Lo siguiente

1. **Preparación en móvil, sin medir.** Antes de empezar, la cinemática pinta sus decorados: unos 6 segundos en este ordenador, con un cartel de «Preparando la película». En un móvil puede tardar bastante más. La solución prevista es guardar los decorados ya pintados como imágenes (solo la nave del hangar depende de la partida).
2. Seguir con el resto de cinemáticas y con el guion de todas las campañas (lo que Nacho quiere hacer a continuación). El motor ya sirve para las demás: decorado nuevo en `cine-decorados.js` y planos en un archivo como `cine-a1.js`.
3. Validar el guion del prólogo (J1, A2, J2, A3) y cerrar las decisiones abiertas de la biblia.
4. Pendiente de A1: el guardia no bosteza ni se rasca; Vantor y Hessel (ver voces); probar el resto de capitanes y naves.

## Reglas de trabajo

Las de siempre ([seguir-aqui.md](seguir-aqui.md)): se explica el plan y se espera a que Nacho lo valide; todo lo nuevo se enseña jugando con avisos gritados; se sube a GitHub solo cuando Nacho lo pide. Las de historia están en [historia.md](historia.md), apartado 9. Para generar imágenes: solo recursos gratuitos.
