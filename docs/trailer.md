# Tráiler de «La Sombra del Leviatán»: paquete de producción

Todo lo que se ve sale del juego: peleas reales jugadas por el piloto automático y cinemáticas dibujadas por su propio motor. No hay CGI, ni imágenes generadas, ni bancos de sonido. Se rehace entero con una orden:

```
bash herramientas/trailer/todo.sh carpeta
```

## Resumen ejecutivo

- **Idea:** un cómic que se niega a estarse quieto. Empieza como una página, con un pirata muy enfadado al otro lado de la radio, y cada vez que alguien dice algo gordo la viñeta revienta en juego de verdad.
- **Promesa en una frase:** le has robado la nave y el mapa a Ojo Rojo; el vacío es muy grande, y te lo vas a tener que ganar a tiros.
- **Público:** quien juega a roguelites de acción (oleadas, mejoras que se acumulan, «una partida más») y quien se para ante un estilo gráfico con carácter.
- **Tono:** aventura de tebeo, amenaza con humor. Ni parodia ni épica solemne.
- **Llamada:** «Juega gratis. En tu navegador. Ordenador y móvil.»
- **Lo que no promete:** ni fecha, ni plataformas que no existen, ni notas de prensa.

### Matriz de entregables

| Archivo | Formato | Duración | Uso | Prioridad |
|---|---|---|---|---|
| `master.mp4` | 16:9 · 1920 × 1080 · 60 | 1:25 | YouTube, web, presentación, ficha de tienda | 1 |
| `vertical.mp4` | 9:16 · 1080 × 1920 · 60 | 0:30 | TikTok, Reels, Shorts | 1 |
| `teaser.mp4` | 16:9 · 60 | 0:30 | Avance, X, Discord, anuncio previo en YouTube | 2 |
| `bucle.mp4` | 4:5 · 1080 × 1350 · 60 | 0:12, sin costura | X, Discord, Instagram. Se entiende sin sonido | 2 |
| `A_9x16`, `A_4x5`, `A_1x1` | tres formatos | 0:15 | Anuncio A: gancho de historia (la voz de Ojo Rojo) | 2 |
| `B_9x16`, `B_4x5`, `B_1x1` | tres formatos | 0:15 | Anuncio B: gancho de cifras («28 armas… Una vida.») | 2 |
| `sin_textos.mp4` | 16:9 | 1:25 | Doblaje, traducción y prensa. Conserva el logotipo y lo que ya va dentro del juego: las cartas (0:24) y sus onomatopeyas | 3 |
| `limpia.mp4` | 16:9 | 0:20 | Pantalla final de YouTube, con sitio para los recuadros | 3 |
| `*.es.srt`, `*.en.srt` | texto | — | Subtítulos en español e inglés de las piezas con voz | 2 |
| `pistas/master/*.wav` | 48 kHz · 24 bits | 1:25 | Voz, efectos, transiciones, música y ambiente por separado | 3 |

### Qué es cada imagen

| Marca | Qué significa aquí |
|---|---|
| **JUEGO** | Partida real grabada fotograma a fotograma. Está montada para la cámara: juega el piloto automático, los enemigos tienen poca vida, el jugador no recibe daño y se ocultan el marcador y los números |
| **MOTOR** | Cinemática del juego, dibujada en directo por su motor y pasada a tinta. Va a 15 imágenes por segundo a propósito: así se mueve un cómic |
| **PANTALLA** | Captura de un menú real |
| **GRAFISMO** | Rótulos, losas, bocadillos y tarjetas de jefe. Usan los dibujos y las letras del juego, pero la composición es del tráiler |

`[PRE-RENDER / VFX]`: no hay ninguno. En el máster se lee «Imágenes reales del juego» del 0:16 al 0:20.

---

## Fase 0 · Enfoque

| Campo | Valor |
|---|---|
| Juego | La Sombra del Leviatán, versión 0.66.0, en desarrollo |
| Estudio | Meteor Wake Studio |
| Género | Roguelite de acción: combate en tierra y abordajes por oleadas, combate de naves y mapa de rutas |
| Plataforma | Navegador, en ordenador y móvil. Gratis |
| Idioma | Español. En inglés desde la 0.73.0: el juego y el tráiler (`--idioma en`), este sin voces |
| Fecha | `[PENDIENTE DE CONFIRMAR]`. Hipótesis: se publica como «ya se puede jugar» |
| Cifras que se citan | 8 capitanes, 19 naves, 28 armas con 28 evoluciones, 34 jefes, 5 campañas. Contadas en el código de la 0.66.0 |

**Ángulo de venta.** Hay cientos de roguelites de píxeles con naves; ninguno parece un tebeo de tinta negra ni empieza con un robo. Por eso el tráiler vende primero una relación (un pirata que te quiere colgar y una capitana que no se inmuta) y después el sistema.

### Referencias y qué se toma de cada una

| Referencia | Qué se toma | Qué se evita |
|---|---|---|
| *Hades II*, tráiler de lanzamiento (The Line, 1:30, animación 2D) | Que cada corte herede el movimiento del anterior; acercarse más de lo que deja la cámara del juego. Casi la misma duración | Que casi no se vea juego: aquí hay partida en el primer segundo, y desde el 0:16 el hueco más largo sin ella, antes del cierre, es de ocho segundos |
| *Dead Cells*, «Kill. Die. Learn. Repeat.» | Contar la muerte repetida como un chiste y no como un castigo. De ahí sale «Morirás. Volverás más fuerte.» | El chiste largo: aquí son tres segundos |
| *Hi-Fi Rush*, anuncio | Todo cae en el pulso: corte, rótulo y golpe son el mismo suceso | Presumir de ritmo: esto no es un juego musical |
| *Borderlands*, presentaciones de personaje | Congelar la acción, color plano y nombre enorme. Es la tarjeta de los 34 jefes, que el juego ya usa | El texto humorístico bajo el nombre: no da tiempo a leerlo |
| *Spider-Man: Un nuevo universo* | La página como unidad de montaje, la trama en lugar del destello blanco, las onomatopeyas dentro del plano | Los cortes a menos de un cuarto de segundo |

Reglas seguidas: Valve pide que el primer vídeo de una ficha sea sobre todo juego, a la resolución más alta que se tenga hasta 1920 × 1080 y con más de 5.000 kb/s; el montador Derek Lieu recomienda enseñar juego desde el primer segundo, género primero y gancho antes de los 10 o 15.

---

## Fase 1 · Estructura del máster

Un pulso es medio segundo; un compás, dos. Los cortes caen en el pulso.

| Tiempo | Bloque | Qué pasa | Texto en pantalla | Para qué sirve |
|---|---|---|---|---|
| 0:00–0:02 | Gancho | Cuatro golpes: estalla la Colmena, cae la viñeta de la horda, cae la de las naves, se abre un ojo que llena la pantalla | — | Género y escala en dos segundos, sin sonido |
| 0:02–0:16 | La llamada | Página que se llena mientras Ojo Rojo habla por radio; la capitana contesta | Bocadillos | Conflicto, humor y objetivo |
| 0:16–0:20 | Golpe 1: Aborda | Abordajes y peleas en tierra | «Aborda» · Con toda tu tripulación | Primer pilar |
| 0:20–0:24 | Pilota | Cuatro batallas de naves | «Pilota» · Cañones, cazas y abordajes | Segundo pilar |
| 0:24–0:28 | Saquea y mejora | Una mano de cartas y seis armas | «Saquea y mejora» · 28 armas, y todas evolucionan | Profundidad |
| 0:28–0:32 | Elige | Ocho capitanes caen uno a uno; desfile de naves | «8 capitanes» · «19 naves» | Variedad |
| 0:32–0:36 | La carta se rompe | El cristal se agrieta y salen tres rayos | «Tres rutas.» «Y un tesoro al final de todas.» | Pasa de sistema a mundo |
| 0:36–0:52 | Cuatro rutas | Leviatán, Enjambre, Velo y Arca: cuatro segundos cada una, con su color, su música y su jefe | Nombre y frase del narrador | Mundo |
| 0:52–1:00 | 34 jefes | Cuatro presentaciones, mosaico de doce y cuatro peleas; se congela | «34 jefes» y sus nombres | Escalada |
| 1:00–1:06 | Giro | Silencio. El Guardián te mira | «…Otra vez.» «Morirás.» «Volverás más fuerte.» | Qué es un roguelite, sin decirlo |
| 1:06–1:18 | Clímax | Todo a la vez con el tema del Leviatán; se abre la puerta; la nave ante el ojo; se cierra el iris | — | Asombro |
| 1:18–1:25 | Título | El ojo se abre en la portada del juego y ahí se acaba | La sombra del Leviatán · Juega gratis · Meteor Wake Studio | Llamada |

---

## Fase 2 · Guion técnico

El guion exacto es `herramientas/trailer/partitura.js`: de ahí leen la imagen, el sonido y los subtítulos, así que no pueden desincronizarse. Resumen por plano:

| Entrada | Dura | Tipo | Imagen | Cámara | Sonido |
|---|---|---|---|---|---|
| 0:00.0 | 2,0 | JUEGO | La Colmena Madre revienta | De cerca a medio, sale 2,3 → 1,8 | Impacto grave, metales en re |
| 0:00.5 | 1,5 | JUEGO | Viñeta: horda en la colmena | Entra por la izquierda | Impacto |
| 0:01.0 | 1,0 | JUEGO | Viñeta: emboscada en el cinturón | Entra por la derecha | Impacto |
| 0:01.5 | 0,5 | MOTOR | El ojo del Leviatán y la nave | A sangre, entra | Impacto largo |
| 0:02.0 | 0,45 | — | Negro | — | Se busca emisora |
| 0:02.45 | 2,5 | MOTOR | Ojo Rojo en el intercomunicador | Avance muy lento | Voz por radio; cuerda en picado |
| 0:05.0 | 3,0 | MOTOR | Página de tres: Ojo Rojo, la huida, la carta | Viñetas que caen | Voz; cristal al salir la carta |
| 0:08.0 | 3,35 | MOTOR | Holograma en el puente | Empuja hacia su cara | Voz; golpe y taikos |
| 0:11.5 | 2,2 | MOTOR | Primer plano de la capitana | Avance lento | Voz seca. Calla la música |
| 0:13.7 | 1,8 | MOTOR | El puente y la constelación | Avance | Voz; cuerda, caja y subida |
| 0:15.5 | 0,5 | — | Negro | — | Silencio |
| 0:16.0 | 4,0 | JUEGO | Cinco cortes de abordaje | Acompaña al capitán, 1,55–2 | **Golpe 1.** Tema de combate de Ojo Rojo |
| 0:20.0 | 4,0 | JUEGO | Cuatro batallas espaciales | Acompaña a la nave, 1,35–1,7 | Cañones y cazas |
| 0:24.0 | 1,25 | PANTALLA | Mano de cartas con una evolución | Avance lento | Estribillo |
| 0:25.25 | 2,75 | JUEGO | Singularidad, Lanza de luz, Lanzagranadas, Arco voltaico, Mortero de racimo, Rayo de partículas | Un arma por pulso | Cada arma con su sonido |
| 0:28.0 | 2,5 | GRAFISMO | Ocho capitanes, uno cada cuarto de segundo | Caen de arriba y de abajo | Una viñeta por capitán |
| 0:30.5 | 1,5 | GRAFISMO | Desfile de las 19 naves | Tres filas cruzadas | Impacto largo |
| 0:32.0 | 4,0 | MOTOR | La carta se agrieta; tres rayos | Avance | Crujido, arpegio de cristal, coro |
| 0:36.0 | 4,0 | MOTOR + JUEGO | Manada, balleneros y el Anciano | Página, y a los 2,25 s a sangre | Trompas y taikos |
| 0:40.0 | 4,0 | MOTOR + JUEGO | Los huevos, la semilla, la horda y la Colmena Madre | Igual | Bajo ácido |
| 0:44.0 | 4,0 | MOTOR + JUEGO | Los cristales, el espejo y el Faro | Igual | Campanas de cristal |
| 0:48.0 | 4,0 | MOTOR + JUEGO | El canto, el Arca y el Guardián | Igual | Caja de desfile |
| 0:52.0 | 1,0 | GRAFISMO | «34 jefes» | Rayas de acción | Impacto largo; tema de jefe |
| 0:53.0 | 2,0 | GRAFISMO | Ojo Rojo, la Reina Hiladora, la capitana Ámbar, el Guardián | Silueta, golpe, color | Golpe de jefe por tarjeta |
| 0:55.0 | 2,0 | GRAFISMO | Mosaico de doce jefes | Uno cada octavo de segundo | Viñetas en ráfaga |
| 0:57.0 | 3,0 | JUEGO | Acorazado, insignia de Hask, Reina, Fauces, y congelado en dos tintas | 1,25–2 | Impactos; corte seco |
| 1:00.0 | 0,6 | — | Negro | — | Un latido |
| 1:00.6 | 2,3 | MOTOR | La máscara del Guardián | Avance muy lento | «…Otra vez.» Bordón |
| 1:03.2 | 2,65 | GRAFISMO | Dos frases en blanco sobre negro | Entran de golpe | Impacto, latidos, subida |
| 1:06.0 | 6,0 | JUEGO | Mueren el Anciano y el Acorazado; horda, naves, armas; página de tres | 1,2–1,9 | **Golpe 2.** Motivo del Leviatán en trompas y metales |
| 1:12.0 | 2,5 | MOTOR | La puerta se abre | Avanza hacia la luz | Puerta |
| 1:14.5 | 3,0 | MOTOR | La nave cruza ante el ojo; iris | Avance lento | Canto de ballena; se va la batería |
| 1:17.5 | 0,5 | — | Negro | — | Silencio |
| 1:18.0 | 7,0 | GRAFISMO | Portada, título y llamada | Se abre el párpado | **Golpe 3.** Se cierra el motivo |

### Notas de captura

- `rodar.js` cambia el reloj, los temporizadores y el azar del juego por los suyos y pide un cuadro cada sesentavo de segundo. Da igual lo rápido que sea el ordenador: siempre salen 60 imágenes por segundo sin tirones.
- Cada toma guarda dónde estaban el jugador y el jefe (para mover la cámara) y qué efectos sonaron y cuándo (para mezclarlos aparte).
- Para una toma nueva: una línea en `tomas.js` y `node rodar.js carpeta --prueba --solo id`, que la saca pequeña para elegir. Se eligen los segundos en `partitura.js`.
- Con cambios grandes de arte o de equilibrio, hay que volver a rodar: las escenas ya no serán las mismas.

### Textos de encargo para piezas de apoyo

Por si se encarga un cartel a mano o se quiere probar una idea antes de dibujarla. `[PENDIENTE DE CONFIRMAR]` si se quieren usar imágenes generadas: hoy el juego y el tráiler no llevan ninguna, y eso es un argumento de venta.

1. **Cartel principal.** Ilustración de cómic a tinta negra y colores planos, trama de puntos. Un ojo azul de reptil del tamaño de un planeta ocupa la mitad derecha; delante, una nave pirata diminuta con dos estelas amarillas. Tercio izquierdo en negro para el título. Paleta: negro #050409, azul #1fa2e0, cian #7fe6ff, naranja #ff5a1f. Sin texto, sin brillos fotográficos, sin degradados.
2. **Guion gráfico de la llamada.** Página de tres viñetas con las calles en diagonal. Arriba, a lo ancho, un pirata con parche luminoso y tricornio en un monitor rojo con interferencias. Abajo a la izquierda, un carguero que huye de un puerto excavado en un asteroide. Abajo a la derecha, un cristal en forma de rombo con rayos. Línea negra gruesa, seis tonos por color.
3. **Portada vertical.** Primer plano de una capitana de pelo rosa con gorra roja y parche, luz cian desde abajo, media cara en sombra de puntos. Tercio superior despejado para un bocadillo.
4. **Clip de apoyo, 3 s.** `[PRE-RENDER / VFX]` si se hace fuera del motor: tinta negra que se derrama sobre papel, forma la silueta de una ballena y se cierra en un ojo. Doce dibujos por segundo.

---

## Fase 3 · Sonido

Todo se sintetiza con el motor del juego (`banda.js`). 120 pulsos por minuto; las piezas de cada campaña se transportan a re para que cambiar de mundo no suene a cambiar de emisora.

| Pista | Qué lleva | Se aparta |
|---|---|---|
| Voz | Trece frases grabadas para el tráiler, en seco e igualadas entre sí ([voces/trailer-voces.md](voces/trailer-voces.md)). Ojo Rojo, por radio: de 420 a 3.300 Hz y algo de saturación | — |
| Efectos | Los que sonaron de verdad en cada toma, en su instante | −8 dB con voz |
| Transiciones | Impactos, cortes, viñetas, subidas, puerta, canto, latidos | −6 dB con voz |
| Música | Piezas del juego y puentes escritos para el tráiler | −9 dB con voz, −4 dB en cada impacto grande |
| Ambiente | Un fondo grave de casco de nave | — |

- **Golpes:** 0:16, 1:06 y 1:18. Los tres llegan tras un silencio.
- **Silencios:** 0:02, 0:15,5, 1:00 y 1:17,5. Son lo que hace grande lo que viene después.
- **Motivo:** la melodía de la portada solo se oye entera al final. Empieza en 1:06 y se resuelve con el título.
- **Voz nueva:** toda. Trece frases, una por archivo, cada una dentro de su hueco. Reparto, textos para el motor, nombres y control de calidad, en [voces/trailer-voces.md](voces/trailer-voces.md).

| Destino | Sonoridad | Pico real |
|---|---|---|
| YouTube, web, Steam | −14 LUFS (entregado) | −1 dBTP o menos |
| TikTok, Reels, Shorts | −14 LUFS (entregado). Se puede subir a −12: `sonar.js … --lufs -12` | −1 dBTP o menos |
| Feria o pantalla grande | −16 a −18, y graves con cuidado | −3 dBTP |
| Televisión en Europa | −23 LUFS (EBU R128) | −1 dBTP |

---

## Fase 4 · Por canales

**Vertical.** No es un recorte: las viñetas se apilan y el rótulo va en la calle del medio. Bocadillos y rótulos quedan dentro de lo que Google da por libre en los Shorts (de 288 a 1.248 px de alto y de 48 a 888 de ancho), que es lo más estricto. Los bocadillos hacen de subtítulos incrustados.

**Bucle.** El último cuadro es el primero: una mancha de tinta tapa la costura. Sin sonido se entiende igual.

**Anuncios.** Los dos llegan al título en el segundo 11 y lo dejan cuatro. Qué medir: retención a los 3 s para elegir gancho y clics para elegir pieza. Un solo cambio por prueba: misma puja, mismo público.

| | A · Historia | B · Cifras |
|---|---|---|
| Primer segundo | Explosión y «¿Me oyes, contramaestre?» | «28 armas» con tres peleas |
| Giro | «Te voy a colgar del mástil…» | «Una vida.» y silencio |
| Hipótesis | Gana en Shorts y TikTok | Gana con quien ya juega a roguelites |

**Compresión.** Entregado: MP4, H.264 High, 4:2:0, BT.709, 60 imágenes por segundo, calidad constante (CRF 16), AAC a 384 kb/s y 48 kHz. YouTube recomienda 12 Mb/s para 1080p a 60; Steam, más de 5. Para subir en 4K y que YouTube comprima menos la trama de puntos: `ffmpeg -i master.mp4 -vf scale=3840:2160:flags=neighbor -c:v libx264 -crf 18 -c:a copy master_4k.mp4`.

### YouTube

- **Título:** La Sombra del Leviatán | Tráiler: roguelite de piratas espaciales a tinta negra
- **Descripción:** Le has robado la nave y el mapa al rey pirata, y te quiere colgar del mástil por las dos cosas. Aborda, pilota, saquea y sobrevive en un cómic de tinta negra que se mueve. 8 capitanes, 19 naves, 28 armas, 34 jefes y cinco campañas. Gratis, en tu navegador. Juego en desarrollo. `[PENDIENTE DE CONFIRMAR: enlace]`
- **Etiquetas:** roguelite, piratas espaciales, pixel art, cómic, juego gratis, juego de navegador, indie español
- **Capítulos:** 0:00 La llamada · 0:16 A qué se juega · 0:32 Cinco campañas · 0:52 34 jefes · 1:06 El ojo · 1:18 Juega gratis

### Textos para redes

- «Me has robado una nave y mi carta. Te voy a colgar del mástil por las dos cosas.» Piratas espaciales a tinta negra. Gratis, en tu navegador.
- 28 armas. 34 jefes. 19 naves. Una vida.

### Localización

El inglés está hecho. Los textos van en `herramientas/trailer/en.json`; la imagen, los cortes y la música son los mismos. No lleva voces: las frases se leen en los bocadillos, así que no depende de ninguna licencia. Se monta con `IDIOMA=en bash herramientas/trailer/todo.sh carpeta master` y sale como `master.en.mp4`.

Siguiente orden propuesto: portugués de Brasil, francés, alemán. No conviene anunciar en un idioma en el que el juego todavía no está.

| Español | Inglés |
|---|---|
| Aborda / Pilota / Saquea y mejora | Board / Fly / Loot and upgrade |
| Con toda tu tripulación | With your whole crew |
| Cañones, cazas y abordajes | Cannons, fighters and boarding |
| 28 armas, y todas evolucionan | 28 weapons, and every one evolves |
| 8 capitanes · 19 naves · 34 jefes | 8 captains · 19 ships · 34 bosses |
| Morirás. Volverás más fuerte. | You will die. You'll come back stronger. |
| Una vida. | One life. |
| Juega gratis · En tu navegador · Ordenador y móvil | Play free · In your browser · Desktop and mobile |

---

## Fase 5 · Control de calidad

`revisar.py` comprueba cada vídeo y falla si algo se pasa. Los doce entregados lo pasan: como mucho tres destellos por segundo (el límite), −14 LUFS, picos por debajo de −1,9 dBTP y golpes clavados al corte. Ya sirvió de algo: el anuncio B vertical tenía 4,5 destellos por segundo y se rehízo a cámara lenta.

| Control | Criterio | Cómo se comprueba |
|---|---|---|
| Destellos | Como mucho tres por segundo en más de un cuarto de la imagen; los rojos, aparte | Automático, con una versión simplificada del criterio de la WCAG 2.3.1. No sustituye a la prueba homologada (Harding) que piden las televisiones |
| Sincronía | Sonido y corte a menos de un cuadro de diferencia (16,7 ms) | Automático: la mediana de todos los impactos. Medida sobre la pista de transiciones sola, el peor golpe se va 0,9 ms; en la mezcla, «el que más se va» puede ser el disparo siguiente |
| Sonido | −14 LUFS y pico real por debajo de −1 dBTP | Automático |
| Subtítulos | Menos de 17 caracteres por segundo y un segundo como mínimo | Automático |
| Zonas libres | Texto dentro de los márgenes de Shorts | A ojo, sobre cuadros con las líneas pintadas |
| Logotipo | El mismo de la portada del juego, en todas las piezas | Se dibuja con la misma función |
| Cifras | Iguales que en el código | Contadas en la 0.66.0. Repetir si cambian |
| Escucha | Altavoces, auriculares y móvil | **Pendiente: lo tiene que hacer una persona** |

### Legal

- **Voces.** Son sintéticas (ElevenLabs a través de Pollinations) y **no se puede demostrar que se puedan usar para ganar dinero**. Mirado el 26-12-2026:
  - Pollinations no concede ningún derecho comercial sobre lo que se genera: remite a la licencia de cada modelo y a los términos de su proveedor ([términos](https://enter.pollinations.ai/terms)).
  - ElevenLabs solo permite el uso comercial de lo que se genera durante una suscripción de pago, y no a posteriori: lo hecho antes de pagar sigue siendo no comercial y con atribución. Lo generado mientras se paga se puede usar siempre, aunque luego se cancele ([términos](https://elevenlabs.io/terms-of-use), [ayuda](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform)). No dice nada de lo generado a través de terceros.
  - Afecta a las trece voces del tráiler y a las del prólogo del juego. Para enseñarlo gratis el riesgo es bajo; para pagar anuncios, vender o entrar en Steam, no.
  - **Decidido el 26-12-2026:** se quedan como están, porque de momento todo es gratis.
  - **Si algún día se quiere ganar dinero:** un mes del plan Starter de ElevenLabs (unos 5 $; confirmar el precio al pagar) y regenerar todas, en español y en inglés, desde su página. Alternativas gratuitas: la versión inglesa del tráiler ya va sin voces y la española se puede montar igual; grabar a personas; o un motor de voz de licencia abierta en el ordenador, con peor interpretación.
- **Música y efectos.** Sintetizados por el juego: sin licencias de terceros.
- **Letras.** Jersey 10 e IBM Plex Sans Condensed, las dos con licencia abierta OFL.
- **Edad.** Hipótesis: PEGI 12 (violencia de fantasía sin sangre). En la web propia y en itch.io no hace falta certificado. En Steam se rellena un cuestionario gratuito. No se enseña ninguna etiqueta de PEGI en el tráiler: solo se puede usar si te la han dado.
- **Contenido hecho con IA.** Las dos tiendas preguntan por él. Steam pide declarar lo que ve u oye quien juega, voces incluidas, y deja fuera las herramientas de trabajo ([PC Gamer](https://www.pcgamer.com/software/ai/valve-updates-its-steam-ai-disclosure-form/)). Las voces sintéticas hay que declararlas.
- **Estudio y desarrollo.** «Meteor Wake Studio · Juego en desarrollo» sale en el título del máster.
- **Nombre del estudio.** Mirado el 25-12-2026: nadie lo usa en Steam, YouTube, GitHub ni buscadores, y `meteorwakestudio.com` está libre. `meteorwake.com`, a secas, es de otra persona desde 2004. Queda por mirar a mano en el buscador de marcas (tmdn.org/tmview) y en itch.io, que no admiten consultas automáticas.

### Tiendas

| | itch.io | Steam |
|---|---|---|
| Coste | Gratis | 100 $ por juego, que se devuelven al llegar a 1.000 $ de ingresos |
| Espera | Ninguna | Al menos tres semanas desde el pago (confirmar al pagar) y dos con la página de «próximamente» a la vista |
| Qué se sube | El mismo juego de navegador en un zip: hasta 1.000 archivos, 500 MB en total, `index.html` en la raíz | Un programa para Windows: habría que empaquetarlo |
| Qué pide de más | Declarar si hay contenido hecho con IA | Lo mismo, cuestionario de edad y un tráiler con más partida y el marcador a la vista |

Fuentes: [itch.io, juegos HTML5](https://itch.io/docs/creators/html5) y [Steam, tasa de entrada](https://partner.steamgames.com/doc/gettingstarted/appfee), miradas el 26-12-2026. **Recomendación:** itch.io ya, para que lo jueguen desconocidos sin gastar nada; Steam cuando el juego se acerque a la 1.0.

### Nombre en inglés y dominios

- **The Leviathan’s Shadow** es el que lleva la versión inglesa. No sale ningún juego con ese nombre en Steam. «Shadow of the Leviathan» suena más natural, pero es el nombre de una [serie de novelas](https://www.penguinrandomhouse.com/series/LVI/shadow-of-the-leviathan/) muy conocida (Robert Jackson Bennett): quedaría sepultado en los buscadores y podría traer problemas.
- Libres el 26-12-2026: `meteorwakestudio.com`, `lasombradelleviatan.com`, `theleviathansshadow.com`, `leviathansshadow.com`. Registrar uno cuesta dinero (unos 10 a 15 € al año). Con uno basta: el del estudio, que sirve para los dos idiomas y para los juegos que vengan.

## Preguntas por cerrar

1. **Dirección.** El tráiler no enseña ninguna, porque la actual lleva tu nombre de usuario. Con `meteorwakestudio.com` se podría poner en el cierre.
2. ~~**Voces.**~~ Se quedan como están (Nacho, 26-12-2026). Vale mientras el juego y el tráiler se enseñen gratis. **Antes de vender, pagar anuncios o entrar en Steam hay que volver a esto** y rehacerlas o quitarlas: ver «Legal».
3. ~~¿Habrá versión en inglés del juego?~~ Sí, desde la 0.73.0.
4. **Fecha.** El tráiler dice «Juega gratis» y «En desarrollo»: sirve para lanzarlo hoy sin prometer nada. Lo razonable es itch.io ahora y otro empujón con la 1.0.
5. **Steam.** Si se entra, hace falta una variante con más partida y el marcador a la vista: Valve lo recomienda y en el máster la partida ocupa algo más de un tercio.
