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
- **Voces:** grabadas el 19-12-2026, 27 archivos en `juego/audio/voces/cine/` (carpeta retirada en la 0.55; las que la sustituyeron, en `cine2/`, en la 0.68.0: las películas ya no tienen voz) (narrador, cristales, Archivero, Varo, Zhe y la frase del capitán en D1 con las ocho voces). Los cristales llevan un coro (la misma toma en tres alturas) y el Archivero un eco de sala: `efectos()` en `herramientas/revisar_voces_cine.py`, que se pasa una sola vez y después de `igualar`. Las 27 pasaron la transcripción a la primera. Los planos que más se alargan para que quepa la voz: D3 «El fragmento» (al doble), D1 «Pesa, ¿verdad?» (×1,56 con el eco) y D3 «La llave» (×1,47). Nadie las ha oído dentro de la película todavía.
- **Comprobado:** todos los planos se dibujan sin errores, vistos uno a uno como imagen quieta, y un barrido automático cada medio segundo por todos los planos de siete variantes (D1 con y sin fragmentos; D2 con Varo, Zhe y Okoro; D3 con Hessel y Zhe) no da ningún error. D3 se ha reproducido entera a velocidad real (52 s, sin errores y con el sonido activo), y D1 arranca desde el juego y «Saltar» la cierra. **Sin comprobar:** D1 y D2 no se han reproducido enteras a velocidad real, y nadie ha visto el movimiento ni oído el sonido de ninguna.
- **Cambios respecto al guion:** en «Los cristales hablan» el capitán de espaldas es una silueta oscura; la corbeta de la Armada se ve desde arriba, como en el juego, sobre un decorado de perfil; en el puente, la tripulación no se tapa los oídos (se encoge y la imagen tiembla); en D2, «La llave» no gira la cámara; el Varo del cristal no levanta la mano (los dos se acercan y aparece una luz donde se tocarían); la cicatriz de Varo se pinta encima del dibujo; el plano del fragmento es un primer plano de la carta y no se la ve volver a la mano; en D3, «El Archivo roto» no se ve desde arriba; no pasan a la pieza común F4, que aún no existe.

## E1 a E5 · El Arca (19-12-2026)

En `juego/js/cine-e.js` (E1, E2 y todas las piezas comunes del Arca, que exporta como `CINE.E`) y `juego/js/cine-e2.js` (E3, E4 y E5). Enganchadas: `CAMP_DATOS.arca.cineInicio='e1'` y `cineFinal='e2'`; tras E2 sale la decisión de la puerta, como siempre, y según lo elegido `decisionPuerta` (en `arca.js`) reproduce `e3` o `e4`. Con los diálogos desactivados sale todo lo de antes.

- **E1 · La llave entera**, de 11 a 13 planos: las tres luces, el oro, la onda que canta, los cuatro que la oyen (Hask, Ojo Rojo, el leviatán dormido y el Comprador), el Arca, lo que hiciste, a sus puestos y el título.
- **E2 · La puerta se abre**, de 3 a 5 planos: el coloso se arrodilla, la rendija, lo que cada uno trae y «¿y ahora qué?».
- **E3 · Cruzar** y **E4 · Sellar**, 5 planos cada una. **Llevan el epílogo detrás, sin corte:** la película `e3` es E3 + E5 y `e4` es E4 + E5, para que entre el blanco (o el negro) y el diario no aparezca el cartel de «Preparando la película». `e5` sola sirve para probar el epílogo.
- **E5 · Epílogo y el Comprador**, 3 planos: el diario, el Comprador y el cartón final.
- **Cambian con la partida.** E1: los colonos que salvaste (`LEG.colonosMax`), los que entregaste (`LEG.entregados`, cambia la frase de Hask) y el final cálido del Velo. E2: con Varo, con Zhe si recuperó la voz y con el final frío del Velo. E5: el final elegido, el capitán y su decisión de historia personal (`LEG.arcos[cap].fin`: 1 o 2; sin terminar, habla el narrador). Zhe, si no recuperó la voz, escribe la entrada con tiza en su pizarra y no se oye. En la página de pruebas: `?salvados=1&entregados=1&velo=calido|frio&voz=1&fin=0|1|2&final=cruzar|sellar`.
- **Lo nuevo que sirve para otras cosas:** `arcaDec` (el Arca de lejos, un poliedro tallado con el oro en otra lámina para encenderlo), `anillos` y `arca` (los tres aros, que se pueden parar), `salaDec`, `hojaDec` y `puertaD` (la sala y la puerta que se abre sobre blanco), `guardian` (el coloso en cuatro poses, con las gemas pintadas aparte para apagarlas), `HASK` (Hask de cuerpo entero, que no existía: solo tenía retrato), `comprador` (la silueta, ya a cualquier tamaño), `llave` (la carta dorada), `camarote` y `baliza`.
- **Música propia:** el tema `arca` en `sonido.js` (re dórico, lento, sin los tambores ni la amenaza del prólogo). Una película elige su tema con `mus` y un plano puede cambiarlo con `tema` (el cartón final usa el del título). Los tres timbres de los fragmentos, el acorde afinado, la campanada y las dos notas del Comprador están en `comunesE`.
- **Dos cosas nuevas del reproductor:** `sinSalida` (el plano no funde a negro al acabar; lo usa el blanco de E3) y `tema`.
- **Regla respetada:** al otro lado de la puerta solo hay blanco. Al Comprador no se le ve la cara.
- **Cambios respecto al guion:** el Guardián se arrodilla a un lado de la puerta, no delante, para que se vea la rendija. En E1 P02 el «retroceso» de cámara es un corte al puente, no un zoom (ampliar el dibujo emborrona el píxel). En E2 la cámara no hace contrapicado.
- **Comprobado:** todos los planos de E1 (con colonos y final cálido), E2 (con Varo y final frío), E3 y E4 con sus epílogos, vistos uno a uno como imagen quieta, sin errores. **No comprobado:** ninguna se ha reproducido entera a velocidad real, nadie ha visto el movimiento ni oído el sonido, y las variantes de Zhe solo cargan.

- **Voces:** 60 archivos nuevos en `juego/audio/voces/cine/` (E1, E2 y E5; E3, E4 y las F no llevan voz). Reparto nuevo: Hask con la voz `fin` (un almirante viejo; por holograma lleva banda estrecha y eco de canal) y el Guardián con `callum`, bajado de tono y con la sala de la puerta (`efectos()` en `herramientas/revisar_voces_cine.py`). El narrador va más grave y más lento que en el resto del juego; el Archivero y el Comprador son los de siempre. Las 16 entradas del diario las lee cada capitán en voz baja, con su intención. Transcritas las 60: 54 a la primera, 5 rehechas (una, la de Ilse, cuatro veces) y dos diferencias que son del transcriptor («Husk» por Hask y «Bantor» por Vantor). Los planos que más se alargan por la voz: E5 «El diario» al sellar (×1,56), E1 «Oro» (×1,5) y E5 «El Comprador» (×1,4). **Nadie las ha oído.** Si alguna suena leída y no interpretada, se rehace cambiando su etiqueta en `voces_cine.py`.

## F1 a F5 · Las piezas comunes (19-12-2026)

- **F1 · Caída del jefe** (`transicion.js`): los que la historia dice que no mueren ya no estallan. Con `HUYEN` (Ojo Rojo a pie y reconstruido, Hask con armadura, Ámbar, la corbeta y la armadura de Venn y el Cazador; las naves insignia de Hask no, porque arden y él sale en su lanzadera) el jefe retrocede y escapa con una estela, y el sello dice «¡… huye!». La música se hunde mientras dura la cámara lenta. Los lugartenientes siguen igual.
- **F2 · Salto entre sectores** (`transicion.js`): empieza con un plano nuevo, la carta que se eleva y proyecta el mapa; el mapa, las rutas y la flecha llevan la luz de la campaña (`LUZ_CARTA`). Cada campaña tiene su detalle: la corriente con leviatanes, la marea violeta, la niebla sobre el destino y los anillos que giran. Se salta con los dos toques de siempre.
- **F3 · Derrota** (`transicion.js`): dura 11 segundos y el último plano enseña quién te alcanza: tres cazas con un garfio, una ballenera con su arpón, la marea, el foco de Venn o, en el Arca, la luz dorada que se apaga y dos puntos a lo lejos.
- **F4 · Una luz más** (`cine-f.js`, película `f4`): tras B2, C2, D2 o D3 (`cineLuz` en `CAMP_DATOS`; no sale si se saltó la anterior ni con los diálogos desactivados). El cristal, el título del final y, con el tercer fragmento, la cara dorada que se entibia. Pruebas: `?camp=leviatan|enjambre|velo&velo=frio&luces=3`.
- **F5 · Cabecera** (`cabeceraTitulo` en `cine-f.js`, llamada desde `dibujaTitulo`): la Carta girando en la pantalla de título con las caras que el jugador ha conseguido, un leviatán muy lejos y una luz que sale y vuelve. El carguero sigue, más pequeño, debajo.
- **Comprobado:** F4 (Enjambre, tercera luz), la pantalla de título de una partida nueva, F2 con el Leviatán y con el Arca, F3 con Ojo Rojo y F1 con Ojo Rojo huyendo (metido a mano en un combate), vistos en el juego. Un barrido automático cada medio segundo por E1 (dos variantes), E2 (Varo con final frío y Zhe con voz), E3 con Zhe sin voz, E4 y F4 no da errores y todas las voces cargan. Las 55 pruebas pasan. **No comprobado:** las otras variantes de F3, la cabecera con el Arca terminada y F1 con los demás jefes que huyen.
- **Fuera:** J1 y J2 (los dos tramos jugables del prólogo) no son cinemáticas y siguen sin hacer.

## Las voces de A2 a C2 (18-12-2026)

Nacho pidió voces para las seis cinemáticas, con el servicio de pago. Son 119 archivos en `juego/audio/voces/cine/`, hechos con `herramientas/voces_cine.py` (mismo servicio y mismas voces que A1).

- **Reparto:** narrador `daniel` y Ojo Rojo `james`, como en A1. Nuevos: el Comprador `josh` y Madre Salmodia `rachel`. Cada capitán y cada tripulante veterano, con su voz de A1. Un tripulante sin voz propia usa la del veterano de su mismo dibujo.
- **Las frases de los colonos:** `c2_capA` y `c2_capB` decían cuántos colonos has salvado, y ese número cambia en cada partida. Nacho decidió cambiar el texto para que no lo diga (18-12-2026): «Están vivos. La Armada quería quemarlos. Que vengan a contarlos.» y «Hemos sacado de ahí a los que hemos podido. No son todos. Pero son.» Cambiado también en la escena de texto de `enjambre.js` y en el guion.
- **Revisión:** `herramientas/revisar_voces_cine.py` transcribe cada archivo y lo compara con su texto. Seis frases se rehicieron por dicción (están en `REHECHAS`). Después se recortaron los silencios de principio y final y se igualó el volumen de todas (función `igualar`).
- **Los planos se alargan:** el narrador habla más despacio de lo que preveía el guion. Si una frase no cabe en su hueco, el reproductor (`encadena` en `cine-a1.js`) ralentiza el plano desde que empieza la primera frase, como mucho al doble. Los más alargados: «El holograma» de A2 (×1,7), «Las marcas» de A3 (×1,6), «El corazón se rompe» (×1,5) y «Dos luces» (×1,9) de C2.
- **Sin comprobar:** nadie ha oído las voces todavía. Están comprobados el texto (por transcripción), la duración y el volumen, pero no el tono, el acento ni si cada voz le pega a su personaje. Tampoco se ha visto cómo quedan los planos ralentizados.

## Las voces revisadas (18-12-2026)

Nacho pidió voces en la cantina y dijo que Ojo Rojo sonaba a niño. Medido: iba a 343 Hz de tono medio (un hombre gritando ronda 180–250). Nacho oyó las nuevas, dijo que estaban mejor y pidió dejarlas como definitivas (versión 0.27.2).

- Ya están en `juego/audio/voces/prologo/` (41 archivos; se borraron en la 0.72.0, cuando ya solo se usaban las `j_*`). Afectan también al prólogo que hay hoy en el juego, que usa los mismos archivos.
- Ojo Rojo pasa de la voz `fin` a `james` (145 Hz). Con esa voz están también el brindis y la carcajada de la cantina.
- Cantina: brindis y carcajada de Ojo Rojo, «¡Por Ojo Rojo!» con tres voces, y un efecto de jaleo de taberna.
- Rehechas por tono o ritmo: Brask (de unos 200 Hz a 132–152), el guardia que bosteza (de 194 a 138, con bostezo), Hessel «Ya es mía» y Vantor «Pues abrámonos paso».
- **Sin resolver:** Vantor sigue tardando 2,4 s en su frase (el resto, 1,5). Hessel dice la frase en 1,4 s pero muy bajo de volumen.
- Todas las frases, voces y prompts están en `herramientas/voces_prologo.py`, que explica cómo escribirlos. El servicio cobra por uso.

## Revisión de A1 a D3 con las pautas de calidad (19-12-2026)

Vistos los 86 planos de las diez películas, dos instantes de cada uno. Lo que se ha corregido:

- **Cielos.** Todas usaban el mismo fondo del juego, que además se repetía con costura: el planeta y las nebulosas salían cortados en vertical. Ahora hay un cielo por lugar (`CINE.cieloLugar` en `cine-base.js`: `kessa`, `eco`, `cementerio`, `colonias`, `colmena`, `velo`), de 960 px y sin nada que cruce el borde. El planeta va en una capa aparte que corre a 1,5 veces el fondo (parallax). Cada película dice su lugar con `comunes(K,'eco')` y un plano puede pedir otro con `cielo(sx,sy,'kessa')`. A1 sigue con el fondo del juego (no desplaza tanto como para enseñar la costura).
- **Jefes que se veían lisos.** `CINE.curte(dibujo,{tipo:'chapa'|'piel'})` trabaja punto a punto un dibujo del juego ampliado: planchas con junta, bisel y remaches, o manchas y poros, más volumen y cantos. Aplicado al Acorazado, al Anciano, a la Reina, a la Colmena Madre, a la corbeta de Venn y a las costillas a la deriva. Los pétalos de la Colmena Madre (que se animan) llevan ahora nervio, anillos de quitina y media hoja en sombra tramada.
- **Dibujos encogidos a la fuerza.** La manada vista de lejos y por el ventanal, y el cementerio por el ventanal, se encogían con `drawImage` (deformaba el píxel y además cortaba un leviatán por la mitad). Ahora `manada(e)` y `cementerio(e)` se pintan directamente a su tamaño.
- **Encuadres.** D2 y D3 eran un mismo plano general con el capitán diminuto. `archivo(roto,[ox,oy,e])` vuelve a pintar la sala más de cerca (no amplía: calcula cada punto), y `mundo(vista,fn)` deja el lienzo en las coordenadas del plano general. Hay cortes dentro de cada plano: el Archivero de cerca cuando habla, el capitán bajo los anillos, cada estantería con su silueta, y la esquirla a ras de suelo. Los encuadres están en `VIS` (`cine-d.js`); todos van a escala 2 para que lo ajustado al punto siga ajustado.
- **El puente del carguero** admite la misma técnica: `puente([ox,oy,e])` y `medio()` (en `comunes`). Plano medio del capitán cuando habla en B1 P07, C1 P06 y D1 P07.
- **Transiciones.** Además del fundido a negro: `tramado` (el plano anterior se deshace en trama ordenada, 16 pasos, sin mezclar colores) y `corte`. Se reparten en `CINE.TRANS` (`cine-base.js`) por nombre de plano, o con `trans` en el plano.
- **Voces.** Medidas las 247: las 206 de `cine/` están entre −24 y −14 dB de media y ninguna satura. En el prólogo, `cap1_hessel` estaba 8 dB por debajo de las demás (subida) y `ojo_brindis` tocaba el techo (bajada 1,5 dB). No se ha vuelto a grabar ninguna.

**Sin hacer, y por qué:**

- **Zoom continuo y travelling en interiores.** El dibujo va tramado en celdas de 2×2 puntos reales: ampliarlo poco a poco lo emborrona o le saca aguas. Los acercamientos son cortes a un encuadre dibujado a su tamaño. Los travellings siguen solo donde el decorado es más ancho que la pantalla.
- El resto de planos del puente (A2, A3, B2, C2) siguen en plano general.
- Animación de caras y manos: las figuras tienen dos poses de paso.
- B1 tarda ahora unos 9 s en prepararse (antes, 5): se pintan tres manadas y dos puentes.

**Comprobado:** barrido cada medio segundo por todos los planos de A1 a D3, y de E1 a E4 y F4 (comparten el cielo y el puente): ningún error y ninguna voz sin cargar. La transición tramada, vista en cuatro instantes (B1 P04 a P05). **Sin comprobar:** nadie ha visto el movimiento ni oído nada a velocidad real (la ventana estaba en segundo plano y el navegador no anima así; por eso el reproductor tiene `A1cuadro()`, `A1irL(i,t)` y `A1dur` para avanzar a mano).

## J1 y J2 · El prólogo jugable (19-12-2026, versión 0.37.0)

Los dos tramos del guion (`docs/guion/01-ojo-rojo.md`) están hechos en `juego/js/prologo-j.js`. El prólogo entero es ya una sola huida: **A1 → J1 → A2 (primera parte) → J2 → A2 (segunda parte) → mapa**. Sustituyen al prólogo jugable antiguo (un rótulo fijo con la instrucción), que se ha quitado.

- **Cómo están hechos.** Son combates normales del juego con `cfg.guion` (`'j1'` o `'j2'`): no hay oleadas ni contador de sala ni pantalla de resultados. Un director hace avanzar los pasos y **cada paso espera** a que el jugador haga lo que se le enseña. En `combate.js` solo hay enganches pequeños: `cfg.guion`, `cfg.sinCazas`, `cfg.fondoPJ`, `C.limite` (por dónde se puede andar), `C.meta`, `C.topeXp`, `d.espera` (botín que aún no se puede recoger), `e.tgFijo` y aliados con `guion:1` (no atacan ni reciben daño).
- **J1 · Abrirse paso.** Dos salas nuevas, pintadas con las piezas y la paleta de las bases piratas: la **bodega** (pilas de contenedores, puente grúa que pasa por encima, compuerta «MUELLE 3», balizas rojas que giran) y el **muelle** (pasarela sobre el foso del hangar, y tu carguero, el del jugador, amarrado con dos garfios, con la escotilla y los motores encendidos). Los nueve pasos del guion: moverse, disparar, botín, subir de nivel (la experiencia se ajusta para que el nivel suba justo con la última moneda), compuerta, escotilla con contador de 25 s, el bruto y la habilidad, aguantar y subir a bordo.
- **J2 · Los cazas de Ojo Rojo.** El espacio delante de Puerto Garfio (el mismo dibujo de A1 y A2, que se va quedando atrás) entre naves desguazadas. Cinco pasos: esquivar la primera ráfaga (el perseguidor apunta con una línea visible), los cañones (se ve su alcance), el escudo, la chatarra y veinte segundos de motor de salto. Al final las estrellas se estiran y un destello lleva a la segunda parte de A2.
- **Avisos gritados.** Nada de pantallas de instrucciones: cada aviso lo grita uno de tus dos tripulantes, con su bocadillo, su voz y, debajo y pequeño, el control (teclas dibujadas, o el gesto en táctil; en táctil el bocadillo es un 35 % más grande). En J1 los tripulantes están en la sala: corren, se ponen a cubierto junto a las cajas, uno fuerza la escotilla y el otro te cubre. En J2 hablan por radio, con su retrato. Ojo Rojo retumba dos veces por megafonía.
- **No se puede perder.** Con la vida en 1, el tripulante 1 te levanta («¡Te tengo, capitán!»), te cura un tercio y los enemigos retroceden un segundo. En la nave: «¡Desvío energía al casco!».
- **Voces:** 78 archivos `j_*.mp3` en `audio/voces/prologo/` (`herramientas/voces_prologo_j.py`): los 15 avisos con las cuatro voces de tripulante (los cinco que dicen «capitán» también en «capitana») y las dos frases de megafonía de Ojo Rojo, con sonido de altavoz (banda estrecha, saturación y eco de hangar). Igualadas a −16,4 dB de media. Revisadas por transcripción: 70 coinciden; las otras 8 son cifras («20» por «veinte»), homófonos o la megafonía ya filtrada. `j_ojo_meg2` se regrabó: «MI» en mayúsculas lo deletreaba.
- **Saltarlo.** En la pausa, «Rendirse» pasa a ser «Saltar el prólogo»: desde J1 lleva a A2 entera; desde J2, a su segunda parte. Con los diálogos desactivados no hay cinemáticas y los dos tramos van seguidos.
- **Lo que se queda el jugador:** el botín, el nivel 2 y la mejora elegida. Al acabar, vida y casco se restauran. Quien juega la huida entera ya no ve los consejos de «combate» y «duelo».

**Decisiones tomadas que el guion no fijaba (por validar):**

1. **En J2 no salen los cazas del hangar:** el jugador empieza con una avispa, pero aquí se enseñan los mandos, los cañones, el escudo y la chatarra, y no la escuadrilla.
2. **El escudo de J2 es del guion, no de la nave:** ningún carguero empieza con módulo de escudo, así que en el prólogo se enciende y se recarga porque lo dice el guion. Después, en el mapa, la barra de escudo estará vacía hasta comprar el módulo. Lo mismo con «¡Las torretas disparan solas!»: lo que dispara al principio es el cañón.
3. **Un solo nivel en el prólogo** (el del paso 4). Lo que se recoja después llena la barra, pero no abre otro panel en mitad de la defensa de la escotilla.
4. **El bruto aguanta hasta que se usa la habilidad** (recibe un 12 % del daño) y el contador no baja de 6 s mientras tanto, para que el paso espere de verdad.
5. **El primer caza de J2 está fuera del alcance de tus cañones** hasta que esquivas su ráfaga, y sus disparos hacen la mitad de daño.

**Comprobado:** los dos tramos, vistos paso a paso en el navegador (Varo y Nera con la Mula): cada aviso, la megafonía, el panel de subida de nivel, la compuerta, el muelle, el bruto, el rescate, la escotilla, la ráfaga, el escudo, la chatarra y el salto. La huida entera encadenada desde «Jugar el prólogo» hasta el mapa. Cuatro pruebas automáticas nuevas (`prólogo …` en `pruebas/ejecutar.js`): los pasos salen en orden, cada paso espera, no se puede morir, se puede saltar, funciona sin diálogos, con otros cuatro capitanes y cargueros, y en el móvil.

**Sin comprobar:** nadie lo ha jugado con las manos ni lo ha oído. El ritmo y la dificultad están medidos con el piloto automático de las pruebas, no con un jugador: J1 dura unos 65 s de juego así, y con una persona será más. Las voces se han comprobado por transcripción, no de oído.

**Límites:** entre un tramo y la cinemática siguiente hay una espera de 1 a 2 s (se pintan los decorados de A2), y al empezar J2 unos 0,7 s (se pinta Puerto Garfio): la huida no es del todo «sin cortes». De A1 a J1 se pasa con la puerta de la bodega abriéndose, pero A1 es de perfil y el juego se ve desde arriba. Puerto Garfio se aleja deslizándose, no encogiendo (encoger un dibujo tramado lo emborrona).

## Ambiente y efectos propios (21-12-2026, versión 0.54.0)

- **Qué es:** hasta ahora las películas A2 a F4 tenían voces, música y algún efecto del juego, pero ningún ambiente (`amb:null`). Ahora cada plano tiene su ambiente de fondo y efectos hechos a propósito. A1 sigue con su ambiente de siempre.
- **Los sonidos:** se hacen con chirp en `herramientas/sonido-cine/cine.cx.js` (10 ambientes en bucle de 12 s y 27 efectos), y `herramientas/sonido-cine/exportar.py` los pasa a MP3 en `juego/audio/cine-sonido/` (2,1 MB). El usuario los escuchó y pidió quitar los ambientes de la colmena y la colonia y rehacer el salto, el holograma (al encenderse y al apagarse), el enjambre y la gema que se apaga.
- **Cómo se usan** (`cine-a1.js`): `ambC` en la película es su ambiente por defecto; `amb` en un plano lo cambia (o lo calla con null), con fundido. Los efectos van en `son` como los demás, con su nombre `fx_…` y un volumen opcional: `[2.2,'fx_arpon_clava',.8]`. Los efectos no se cortan al cambiar de plano; sí al cerrar la película. El bucle de los ambientes va de 0,5 s a 12,5 s, porque el MP3 mete un poco de silencio al principio.
- **Sustituidos:** los efectos provisionales del juego que hacían de holograma (`escudo` en A2 P04, B2 P08 y E1 P06b) y de arpón (`canon` y `golpeMetal` en B1 P06) pasan a ser los nuevos.
- **Comprobado:** todos los nombres usados existen, los ocho archivos pasan la sintaxis y B2 se ha reproducido con el ambiente cambiando por plano, el silencio de «Silencio» y los efectos sonando. **Sin comprobar:** nadie lo ha oído dentro de las películas; los volúmenes de ambiente (`VAMB`) y efectos (`VFX`) son una primera estimación.

## Lo siguiente

1. **Preparación en móvil, sin medir.** Antes de empezar, la cinemática pinta sus decorados: unos 6 segundos en este ordenador, con un cartel de «Preparando la película». En un móvil puede tardar bastante más. La solución prevista es guardar los decorados ya pintados como imágenes (solo la nave del hangar depende de la partida).
2. **Las 20 piezas del guion y los dos tramos jugables están hechos.** Falta que Nacho los vea, los juegue y los oiga enteros y diga qué cambia.
3. Validar el guion del prólogo (J1, A2, J2, A3) y cerrar las decisiones abiertas de la biblia.
4. Pendiente de A1: el guardia no bosteza ni se rasca; Vantor y Hessel (ver voces); probar el resto de capitanes y naves.

## Reglas de trabajo

Las de siempre ([seguir-aqui.md](seguir-aqui.md)): se explica el plan y se espera a que Nacho lo valide; todo lo nuevo se enseña jugando con avisos gritados; se sube a GitHub solo cuando Nacho lo pide. Las de historia están en [historia.md](historia.md), apartado 9. Para generar imágenes: solo recursos gratuitos.
