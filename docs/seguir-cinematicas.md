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

## A2 y A3 (18-12-2026, versión 0.29.0)

Hechas con el mismo motor, en `juego/js/cine-a2a3.js`. **Enganchadas en el juego desde la versión 0.30.0**, con la coda del Comprador incluida, por decisión de Nacho (18-12-2026).

- **A2 · Soltar amarras**, 6 planos: el puente del carguero, las amarras que revientan, la salida de Puerto Garfio con los cazas detrás, el holograma de Ojo Rojo, la carta proyectando la ruta y el título.
- **A3 · La carta se agrieta**, 11 planos: el golpe final, el Acorazado partiéndose, Hask en su cápsula, los fuegos artificiales, la Frontera, la grieta, las tres luces, las marcas, «Tres rutas», Victoria y la coda del Comprador.
- Cómo verlas: en `a1.html`, selector «Película». Por dirección: `a1.html?peli=a2&plano=N&t=S` o `peli=a3`.
- Cómo llamarlas desde el juego: `cinematicaPeli('a2',cb)`, `cinematicaPeli('a2a',cb)` (antes de J2), `cinematicaPeli('a2b',cb)` (después) y `cinematicaPeli('a3',cb)`.
- El reproductor de `cine-a1.js` ahora sirve para cualquier película: cada una se registra en `CINE.PELIS` y recibe las herramientas (`K`). La carta (`gema`) admite grietas y caras de otros colores.
- Decorados nuevos: `puente` (el del carguero, con ventanal transparente), `amarras`, `cinturon` y `roca`. El Acorazado y Hask usan el arte que ya tenía el juego.
- **Voces:** hechas el 18-12-2026 (ver «Las voces de A2 a C2»).
- **Comprobado:** los 17 planos se dibujan sin errores, y las dos películas se han reproducido enteras. Solo con Varo y la Mula, salvo un plano con Nera y la Garza. No he podido juzgar la fluidez (el panel estaba en segundo plano) ni oír el sonido.
- **Cómo están enganchadas:** A2 sale al terminar el prólogo jugable, en lugar de la escena de diálogo de inicio (las dos partes seguidas, porque J2 no existe todavía). También sale tras A1 si el jugador elige no jugar el prólogo; si pulsa «Saltar» en A1, no se le encadena A2. En las partidas siguientes (ya sin prólogo) sigue saliendo la escena de diálogo de siempre. A3 sale al vencer al Acorazado, en lugar del diálogo final y de la animación de victoria. Con los diálogos desactivados se queda todo como antes. La entrada es `cinematica(peli, cb, sin)` en `prologo.js`.

## B1 y B2 · La ruta del Leviatán (18-12-2026, versión 0.30.0)

En `juego/js/cine-b.js`. **Enganchadas en el juego desde la versión 0.30.1** (18-12-2026, por decisión de Nacho).

- **B1 · El eco frío**, 8 planos: la luz del Eco, el que duerme en la Frontera, la Corriente de los Ecos, la migración, los balleneros (con Ámbar y Tobías en su puente), el arpón, tu puente y el título.
- **B2 · El Anciano canta**, 11 planos: el arpón de oro en el corazón, se parte, silencio, el canto en el Cementerio, los que escuchan (Cantores, Ámbar y la manada), te devuelve ante el ojo, el fragmento del Eco, Salmodia por holograma, el hueco, el capitán y el cierre.
- **Cómo están enganchadas:** cada campaña puede declarar `cineInicio` y `cineFinal` en `CAMP_DATOS`. La del Leviatán declara `b1` y `b2` (al final de `cine-b.js`): B1 sale al empezar la campaña en lugar de la escena `lev_inicio`, y B2 al vencer al Anciano en lugar de `lev_final`. Con los diálogos desactivados salen las escenas de siempre. Para las campañas siguientes basta con declarar esos dos campos.
- Lo nuevo que sirve para otras campañas: `pintaLev` (un leviatán de perfil, pintado con textura, cicatrices, escarcha y arpones), `costilla` y `esqueleto`, la `corriente` de luz, el `anillo` del canto y los decorados `durmiente`, `manada`, `puenteBall`, `entrana`, `cementerio`, `panteon`, `ojoGrande` y `templo`. El puente del carguero y las herramientas comunes se comparten desde `CINE.X`.
- Usa el arte que ya tenía el juego para el Anciano, las balleneras, Ámbar, Tobías, los Cantores y Salmodia.
- **Voces:** hechas el 18-12-2026 (ver «Las voces de A2 a C2»).
- **Comprobado:** los 19 planos se dibujan sin errores y las dos películas se han reproducido enteras, con Varo y la Mula. Sin oír el sonido ni medir la fluidez.
- **Flojo:** en el Cementerio el Anciano se ve desde arriba (es el dibujo del combate) y los leviatanes de la manada, de perfil; y B2 no pasa a la pieza común F4, que no existe todavía.

## C1 y C2 · El canto del Enjambre (18-12-2026)

En `juego/js/cine-c.js`. **Enganchadas en el juego desde la versión 0.31.0** (18-12-2026, por decisión de Nacho): C1 sale al empezar la campaña en lugar de la escena `enj_inicio`, y C2 al romper el corazón de la Colmena Madre en lugar de `enj_final`. Con los diálogos desactivados salen las escenas de siempre.

- **C1 · La colmena despierta**, 7 planos: la carta zumba, la Reina cae (recuerdo), la colmena abre los ojos (asteroide hueco, pared de capullos y la luna capullo), la colonia (exterior, sala de radio y la misma sala infestada), la cuarentena, el puente y la marea con el título.
- **C2 · Hay otra que canta**, 8 planos: el corazón se rompe, se funden, la jaula, dos luces, la colmena se cierra, los colonos, la radio y el cierre.
- **C2 cambia con la partida.** El plano «Dos luces» solo sale si ya llevas el fragmento del Eco (con el Reflejo además, cambia la frase). «Los colonos» tiene tres versiones: 20 o más, de 1 a 19, y ninguno. En la página de pruebas se fuerzan por dirección: `a1.html?peli=c2&eco=1&reflejo=1&colonos=24`.
- Lo nuevo que sirve para otras campañas: `membrana` (material de colmena), `mole` (un cuerpo grande y macizo: asteroide o capullo), `planeta` (el limbo visto desde la órbita), `traza` (una onda de radio en una pantalla), y las naves de la Armada, la incineradora y las lanzaderas civiles ya giradas.
- Usa el arte que ya tenía el juego para la Reina, la Colmena Madre, la incineradora y las fragatas de la Armada.
- **Voces:** hechas el 18-12-2026 (ver «Las voces de A2 a C2»). La frase larga de la jaula va partida en dos para que quepa.
- **Comprobado:** los 15 planos se dibujan sin errores y las dos películas se han reproducido enteras, con Varo y la Mula. C2, entera con Eco y 24 colonos; las versiones de 0 y 5 colonos, solo en imagen quieta. Sin oír el sonido ni medir la fluidez.
- **Cambios respecto al guion:** la cámara de «La jaula» no retrocede (se abre la luz desde el capitán); en «La radio» no hay acercamiento, sino corte a la pantalla; en «Los colonos» no sale la niña de la ventanilla; la operadora de radio usa el dibujo de un colono; los pétalos de la Colmena Madre se pintan aparte para poder cerrarlos.
- **Texto nuevo sin validar:** la frase de las tres luces («Los otros dos fragmentos vibran al lado del nuevo. Dos luces más. Ya son tres.»).

## D1, D2 y D3 · El corazón del Velo (18-12-2026)

En `juego/js/cine-d.js`. **Enganchadas en el juego**: D1 sale al empezar la campaña en lugar de la escena `vel_inicio`; al acabar sale D2 si superaste el examen del Archivero (final cálido) o D3 si lo venciste en combate (final frío), en lugar de `vel_final`. Con los diálogos desactivados salen las escenas de siempre. Nacho todavía no las ha visto.

- **D1 · La llave rota**, 7 planos más uno por fragmento: la luz del Reflejo (rebota por el puente), el Velo (el muro de niebla), dentro de la niebla (la luz salta de cristal en cristal), los cristales hablan (el reflejo del puente en una cara de cristal; un segundo, el que lleva la carta es otro), «Pesa, ¿verdad?» (uno por cada fragmento que ya llevas), la expedición (la corbeta corta una aguja y Venn toma notas), el puente y el título.
- **D2 · Lo que guardamos**, 7 planos: los anillos se paran, la llave (las piezas encajan, se ve la puerta un instante y se parte otra vez), los que la llevaron (dos siluetas en dos estanterías), el primero, el fragmento del Reflejo, alguien más lo sabe y la niebla se abre.
- **D3 · Lo que es tuyo**, 5 planos: el Archivo roto, la llave que no llega a encajar, dos siluetas, el fragmento (cae al suelo y el capitán lo recoge) y las luces que se apagan.
- **Cambian con la partida.** D1: los planos de «Pesa, ¿verdad?». D2, el plano «El primero»: con Varo se ve a sí mismo en el cristal, con Zhe recupera la voz, y con los demás dura 5 segundos y no tiene texto; Varo y Zhe dicen una frase más si ya viste el capítulo 3 de su historia. En la página de pruebas: `a1.html?peli=d1&eco=1&zumbido=1` y `a1.html?peli=d2&cap=varo&vis=3`.
- Lo nuevo que sirve para otras campañas: `muro` y `bosque` (la niebla por fuera y por dentro, con las agujas de cristal y sus puntas para encenderlas), `archivo` (entero o roto), `arch` (el Archivero pintado en cada cuadro, para que los anillos giren, se alineen, se abran o estén partidos), `panel` (una estantería encendida como una ventana de luz), `sil` (siluetas), `esq` (una esquirla de cualquiera de los tres fragmentos) y `cri` (una nota de cristal).
- Usa el arte que ya tenía el juego para Venn y su corbeta.
- **Voces:** grabadas el 19-12-2026, 27 archivos en `juego/audio/voces/cine/` (narrador, cristales, Archivero, Varo, Zhe y la frase del capitán en D1 con las ocho voces). Los cristales llevan un coro (la misma toma en tres alturas) y el Archivero un eco de sala: `efectos()` en `herramientas/revisar_voces_cine.py`, que se pasa una sola vez y después de `igualar`. Las 27 pasaron la transcripción a la primera. Los planos que más se alargan para que quepa la voz: D3 «El fragmento» (al doble), D1 «Pesa, ¿verdad?» (×1,56 con el eco) y D3 «La llave» (×1,47). Nadie las ha oído dentro de la película todavía.
- **Comprobado:** todos los planos se dibujan sin errores, vistos uno a uno como imagen quieta, y un barrido automático cada medio segundo por todos los planos de siete variantes (D1 con y sin fragmentos; D2 con Varo, Zhe y Okoro; D3 con Hessel y Zhe) no da ningún error. D3 se ha reproducido entera a velocidad real (52 s, sin errores y con el sonido activo), y D1 arranca desde el juego y «Saltar» la cierra. **Sin comprobar:** D1 y D2 no se han reproducido enteras a velocidad real, y nadie ha visto el movimiento ni oído el sonido de ninguna.
- **Cambios respecto al guion:** en «Los cristales hablan» el capitán de espaldas es una silueta oscura; la corbeta de la Armada se ve desde arriba, como en el juego, sobre un decorado de perfil; en el puente, la tripulación no se tapa los oídos (se encoge y la imagen tiembla); en D2, «La llave» no gira la cámara; el Varo del cristal no levanta la mano (los dos se acercan y aparece una luz donde se tocarían); la cicatriz de Varo se pinta encima del dibujo; el plano del fragmento es un primer plano de la carta y no se la ve volver a la mano; en D3, «El Archivo roto» no se ve desde arriba; no pasan a la pieza común F4, que aún no existe.

## Las voces de A2 a C2 (18-12-2026)

Nacho pidió voces para las seis cinemáticas, con el servicio de pago. Son 119 archivos en `juego/audio/voces/cine/`, hechos con `herramientas/voces_cine.py` (mismo servicio y mismas voces que A1).

- **Reparto:** narrador `daniel` y Ojo Rojo `james`, como en A1. Nuevos: el Comprador `josh` y Madre Salmodia `rachel`. Cada capitán y cada tripulante veterano, con su voz de A1. Un tripulante sin voz propia usa la del veterano de su mismo dibujo.
- **Las frases de los colonos:** `c2_capA` y `c2_capB` decían cuántos colonos has salvado, y ese número cambia en cada partida. Nacho decidió cambiar el texto para que no lo diga (18-12-2026): «Están vivos. La Armada quería quemarlos. Que vengan a contarlos.» y «Hemos sacado de ahí a los que hemos podido. No son todos. Pero son.» Cambiado también en la escena de texto de `enjambre.js` y en el guion.
- **Revisión:** `herramientas/revisar_voces_cine.py` transcribe cada archivo y lo compara con su texto. Seis frases se rehicieron por dicción (están en `REHECHAS`). Después se recortaron los silencios de principio y final y se igualó el volumen de todas (función `igualar`).
- **Los planos se alargan:** el narrador habla más despacio de lo que preveía el guion. Si una frase no cabe en su hueco, el reproductor (`encadena` en `cine-a1.js`) ralentiza el plano desde que empieza la primera frase, como mucho al doble. Los más alargados: «El holograma» de A2 (×1,7), «Las marcas» de A3 (×1,6), «El corazón se rompe» (×1,5) y «Dos luces» (×1,9) de C2.
- **Sin comprobar:** nadie ha oído las voces todavía. Están comprobados el texto (por transcripción), la duración y el volumen, pero no el tono, el acento ni si cada voz le pega a su personaje. Tampoco se ha visto cómo quedan los planos ralentizados.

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
2. Seguir con el Arca (E1 a E5) y las comunes F1 a F5. El Velo está hecho, con voces. El motor ya sirve para las demás: decorado nuevo en `cine-decorados.js` y planos en un archivo como `cine-a1.js`.
3. Validar el guion del prólogo (J1, A2, J2, A3) y cerrar las decisiones abiertas de la biblia.
4. Pendiente de A1: el guardia no bosteza ni se rasca; Vantor y Hessel (ver voces); probar el resto de capitanes y naves.

## Reglas de trabajo

Las de siempre ([seguir-aqui.md](seguir-aqui.md)): se explica el plan y se espera a que Nacho lo valide; todo lo nuevo se enseña jugando con avisos gritados; se sube a GitHub solo cuando Nacho lo pide. Las de historia están en [historia.md](historia.md), apartado 9. Para generar imágenes: solo recursos gratuitos.
