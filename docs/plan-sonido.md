# El sonido del juego: dirección, fases y medidas

Encargo de Nacho (25-12-2026): rehacer todo el audio con estilo cómic, en cinco fases. Las cinco están hechas en la 0.65.0; la música del mapa y del título, en la 0.66.0.
Para oírlo todo por separado: `herramientas/sonido/escucha.html` (también en la web, en `/juego-espacial/herramientas/sonido/escucha.html`).

**Honestidad por delante:** quien ha hecho este sonido no puede oírlo. Todo está medido (volumen, espectro, parecidos, acordes, picos) y jugado, pero el gusto lo tiene que poner Nacho. Lo que necesita su oído está marcado como `[PENDIENTE DE CONFIRMAR]`.

## Resumen
- **Idea:** cada sonido es una viñeta. Golpe seco, silueta clara, poca cola. La música es electrónica con instrumentos de tebeo: metales, bajo con chasquido, guitarra apagada, tambores grandes.
- **Primero se entiende y después impresiona:** el daño que recibes y los avisos de peligro no se callan nunca y apartan lo demás.
- **Todo se fabrica en el navegador** con WebAudio, sin archivos nuevos ni programas de terceros y sin coste. Los MP3 de las cinemáticas y las voces del prólogo se conservan.
- **Un combate pasa de −27,7 a −18,9 LUFS** de volumen medio (y un jefe, de −25,9 a unos −16,4), sin pasar de −1 dB de pico.

| Fase | Bloques | Qué se ha hecho | Prioridad | Riesgo principal |
|---|---|---|---|---|
| 1. Fallos y mezcla | Efectos mudos, niveles, bajada automática, prioridades, móvil | Motor nuevo, 175 efectos nivelados por medida, 37 MP3 reajustados | Crítica | Que alguien con auriculares en el móvil eche de menos graves (hay opción) |
| 2. Combate | Avisos, estados, armas | 12 avisos, 15 estados, 3 de daño, 32 de armas, 15 de habilidades, 16 de enemigos | Crítica | Fatiga si un aviso sale demasiado: tienen tiempo mínimo entre dos |
| 3. Música | Combates, jefes, finales, remates, mapa y título | 16 temas de combate, 5 de jefe, 5 finales, 16 de mapa, el del título y 5 remates en el tono de lo que suena | Alta | El gusto: hay que oírla |
| 4. Ambientes y cómic | Lugares, películas, página y tinta | 39 lugares, 45 sucesos, 14 temas de película nuevos (y 2 de antes), 8 sonidos de cómic | Media | Ambientes tapados en altavoces pequeños |
| 5. Menús | Economía, navegación, cartas | 31 sonidos de interfaz | Media | Cansancio en sesiones largas: cuatro variantes de los más usados |

## Datos del juego (los que venían sin rellenar)
- **Título:** «La Sombra del Leviatán». Piratas espaciales que persiguen, campaña a campaña, la llave del Arca.
- **Género, cámara y plataformas:** roguelite de acción en 2D, con combates a pie y con la nave; navegador, en ordenador y móvil (también como aplicación instalada).
- **Subestilo:** «tinta negra»: base negra, un color por campaña, trama de puntos y rótulos.
- **Motor:** propio, en JavaScript sin dependencias. Audio nativo del navegador (WebAudio), sin programas intermedios.
- **Tamaño:** 5 campañas, 16 sectores, 34 jefes (15 son lugartenientes), 18 películas en viñetas.
- **Idiomas y voces:** solo español. Voces grabadas en el prólogo jugable; las películas se leen. `[PENDIENTE DE CONFIRMAR]`: que las películas sigan sin voz.

---

## Fase 1. Fallos y mezcla

### Enfoque
Un solo camino de señal, una categoría para cada sonido y el volumen decidido por medida, no a ojo. Si algo falla, se nota: pedir un sonido que no existe avisa en la consola y rompe una prueba.

### Referencias y qué se toma
- **Overwatch** ([charla «Play by Sound» de la GDC](https://gdcvault.com/play/1023010/Overwatch-The-Elusive-Goal-Play)): la mezcla cambia según lo que más te amenaza. Aquí, por categorías con prioridad.
- **IESD Mix Reference Levels** ([documento](https://www.audiogang.org/wp-content/uploads/2015/04/IESD-Mix-Ref-Levels-v03.02.pdf)): −16 LUFS para móvil. El juego queda entre −16 y −19.
- **ITU-R BS.1770:** la forma de medir el volumen como lo percibe el oído.

### Inventario de fallos corregidos
| Fallo | Arreglo |
|---|---|
| El nombre de los jefes, el cartel de sector y el cofre pedían `golpeMetal` y `tic`, que no existían | `golpeJefe`, `sello`, `cofreGolpe`, `tic` |
| 16 momentos de las películas pedían `golpeMetal`, `puertaLejos` o `nave`, y uno `radar` | Existen todos |
| La introducción sonaba unos 16 dB por encima del título | Bajada a su sitio y con la misma referencia |
| La música de las películas, 12 dB por debajo de la del mapa; sus efectos, 13 por encima de los del combate | Mismo nivel de referencia para todo |
| `fx_cristal`, el sonido más agudo y de los más fuertes | Filtrado en los agudos y más bajo |
| El ambiente del juego (radar, estática) se colaba bajo las películas | Lugar `nada` |
| El ruido de fondo y los ambientes grabados hacían un clic al repetirse | Final fundido con el principio |
| Disparos enemigos, daño propio y golpes a bichos, tapados por la música | Suben, y la música se aparta |
| Un enemigo inmune sonaba igual que si le hicieras daño | `inmune` y `bloqueo` |
| Los bichos del Enjambre sonaban como personas | Familias de sonido: persona, bicho, metal y cristal |

### Especificaciones
- **Camino:** efecto → voz (volumen, posición) → grupo (avisos, acción, interfaz) → maestro → corte de graves → compresor suave (2:1 desde −15 dB) → limitador (20:1 desde −5 dB) → tope en −0,7 dB.
- **Categorías** (`CAT` en `js/sonido.js`):

| Categoría | Prioridad | A la vez | Nivel buscado | Baja la música | Baja la pelea | Durante |
|---|---|---|---|---|---|---|
| Daño recibido | 6, nunca se calla | 2 | −14 dB | 8 dB | 7 dB | 0,2 s |
| Remate (victoria, jefe…) | 6, nunca se calla | 2 | −16 dB | 10 dB | 4 dB | lo que dura |
| Aviso de peligro | 5, nunca se calla | 3 | −16,5 dB | 5 dB | 3,5 dB | 0,2 a 0,6 s |
| Estado | 4 | 3 | −20 dB | 2,5 dB | — | 0,1 s |
| Explosión | 3 | 3 | −17 dB | 3,5 dB | — | 0,14 s |
| Habilidad | 3 | 3 | −18,5 dB | 2 dB | — | 0,1 s |
| Arma | 2 | 6 | −21 dB | — | — | — |
| Enemigo | 2 | 4 | −25 dB | — | — | — |
| Muerte, golpe | 1 | 3 | −23 y −26,5 dB | — | — | — |
| Botín | 0 | 2 | −27 dB | — | — | — |

  El nivel es el golpe de 50 ms más fuerte, con ponderación K y antes de la salida.
- **Límite de voces:** 24, y 14 en un altavoz pequeño. Calla la más antigua de las menos importantes, con un fundido de 8 ms.
- **Con mucha pelea,** la música cede hasta 3 dB más. Con una voz grabada, 8 dB.
- **Dos avisos seguidos** se separan 0,16 s para que se reconozcan.
- **Altavoz pequeño** (`perfilSalida`): corta por debajo de 105 Hz, sube 2,5 dB la presencia (2,7 kHz) y convierte los graves en armónicos de 180 a 900 Hz. Se activa solo en móviles y tabletas, y se cambia en Opciones, «Suena por». Los sonidos importantes llevan su energía entre 300 y 3000 Hz.
- **Mono:** nada depende del estéreo; la posición nunca pasa del 70 %.
- **Rendimiento:** los efectos que se repiten se graban en memoria la primera vez (cuatro tomas, `BANCO`). Con el procesador a la cuarta parte, un disparo pasa de 1,2 a 0,4 ms; la música de combate crea hasta un 45 % menos de piezas por segundo que antes, y la del mapa, entre un 20 y un 60 %.

### Validación
- `node herramientas/sonido/nivelar.js --mira`: tabla de lo medido y lo buscado.
- Pruebas: nadie pide un sonido que no existe; el daño y los avisos sobreviven al ruido y apartan la música; por un altavoz de móvil simulado (nada por debajo de 400 Hz), el daño queda al menos 4 dB por encima de cualquier arma.
- `[PENDIENTE DE CONFIRMAR]` con un móvil de verdad: que «Automático» suene limpio y no metálico.

---

## Fase 2. Combate

### Enfoque
Cada peligro tiene una silueta que se reconoce sin mirar: cambia el ritmo, la dirección del tono y la zona, no solo el timbre. Y al terminar el aviso suena lo que anunciaba (el rayo, la carrera, la onda).

### Referencias y qué se toma
- **La caída de bomba de los dibujos animados:** el silbido que baja, para las zonas.
- **El cuerno de guerra de los juegos de estrategia:** dos notas, para las invocaciones.
- **Las onomatopeyas del propio juego** («¡BUM!», «¡CRAC!»): un golpe grave corto y un chasquido, sin colas largas.
- **Peggle:** lo que se encadena sube de nota. Aquí, el botín recogido de seguido.

### Inventario
| Aviso | Silueta | Lo que viene después |
|---|---|---|
| `avLaser` | Pulsos que suben y se aceleran | `enRayo` |
| `avCarga` | Dos pisotones y un bramido que crece | `embiste` |
| `avZona` | Silbido que cae, con tictac | `explosion` u `onda` |
| `avInvoca` | Cuerno de dos notas | Aparecen los enemigos |
| `avMira` | Dos chasquidos de cerrojo y un tono fijo | Disparo o arpón |
| `kami` | Pitidos que se aceleran | Explosión |
| `canto`, `tractor`, `excava` | Voz de ballena, escalera que baja, temblor | Onda, tirón, salida |
| `expuesto` | Arpegio brillante hacia arriba: ahora le haces daño | — |
| `fase` | Acorde grave de metales | Cambia el jefe |

- **Estados:** `inmune` (rebote agudo), `bloqueo` (metal sordo), `habLista`, `habNo`, `escudoListo`, `escudoRoto`, `dolor`, `dolorNave`, `pocaVida` (latido que se oye en un móvil), `aliadoCae`.
- **Armas:** las 28 tienen receta propia (antes compartían 13). Las evolucionadas suenan más graves y con una capa más.
- La lista completa, con sus recetas, está en `js/efectos.js`.

### Especificaciones
- **Capas de un arma:** chasquido (12 ms), pegada (barrido grave de 50 a 200 ms), mecánica (dos golpes metálicos) y cola.
- **Variaciones:** cuatro por sonido, nunca la misma dos veces seguidas, con el tono al ±3,5 % y el brillo al ±12 %. Los avisos no varían: tienen que ser siempre iguales.
- **Repetición mínima:** entre 55 y 115 ms en lo rápido; 250 ms o más en los avisos.

### Validación
- Prueba que juega con diez jefes y comprueba que cada uno avisa de lo suyo.
- Parecido medido entre avisos: 0,13 de media (1 sería idéntico); la pareja más cercana, 0,61.
- `[PENDIENTE DE CONFIRMAR]`: qué armas suenan flojas. Se cambia su receta y se vuelve a nivelar.

---

## Fase 3. Música

### Enfoque
Cinco orquestas, una por campaña, y un motivo que las une: la melodía del título es la del Leviatán y vuelve en el momento culminante de todos los jefes finales.

### Referencias y qué se toma
- **FTL** ([entrevista a Ben Prunty](https://www.pcgamer.com/ftl-faster-than-light-soundtrack-ben-prunty)): cada lugar tiene versión de viaje y de batalla. Aquí el gancho de cada combate es el de su sector.
- **Hi-Fi Rush** ([historia oral](https://news.xbox.com/en-us/2023/10/04/hi-fi-rush-exclusive-oral-history/)): acción de tebeo con banda de rock. De ahí, la batería y las quintas distorsionadas de los jefes.
- **Las series de espías de los 60:** bajo, bongos y metales para Ojo Rojo.
- **Las salomas balleneras:** voz y golpe de trabajo para el Leviatán.

### Inventario
| Campaña | Orquesta | Combates | Jefe | Jefe final |
|---|---|---|---|---|
| Ojo Rojo | Bajo con chasquido, guitarra apagada, bongos, metales | 3 | El rey pirata | El Acorazado |
| Leviatán | Tambores grandes, yunque, coro, trompa | 4 | La saloma de las Fauces | El Anciano |
| Enjambre | Bajo ácido, sonajeros, zumbidos | 3 | La Reina | El corazón de la Colmena |
| Velo | Campanas de cristal, coro, ritmo partido | 3 | El Coro | El Archivero |
| Arca | Caja de desfile, timbales, cuerda, metales | 3 | La marcha de Hask | El Guardián |

**Mapa y título** (`VIAJE` en `js/musica.js`): la misma orquesta de la campaña, sin prisa. Cada mapa tiene dos partes de ocho compases: la melodía del sector y, después, el gancho de su combate a media velocidad y con el mismo instrumento, para que viajar y pelear se reconozcan como la misma pieza. Los acordes se eligieron compás a compás para sostener cada melodía: antes, en las campañas nuevas, caía dentro del acorde entre el 50 y el 70 % de las notas; ahora, entre el 85 y el 100 %. El título empieza con una sola voz y estalla en la segunda mitad con metales y batería.

| Dónde | Intensidad | Qué cambia |
|---|---|---|
| Estación y nave | 0 | Sin batería, la melodía más baja |
| Mapa | 1 | Ritmo suave y melodía |
| Mapa con la persecución al 70 % o más | 2 | Ritmo entero y un pulso grave de amenaza |

**Remates:** entrada (redoble de dos tiempos), crecida y golpe del jefe, victoria, victoria ante un jefe, derrota. Los de victoria y derrota se tocan en el tono de lo que estaba sonando.

### Especificaciones
- **Duración:** de 30 a 40 segundos (antes, 8). Parte A, ocho compases de ritmo y gancho; parte B, ocho de estribillo; los finales añaden la C, el motivo del Leviatán.
- **Pistas:** ritmo, percusión, bajo, armonía, melodía y tensión. Entran y salen con la intensidad (`CAPAS_INT`), al empezar un compás.
- **Intensidad:** 0, presentación del jefe; 1, entre oleadas; 2, pelea; 3, última oleada, muchos enemigos o jefe por debajo del 40 %. Al llegar a 3 se salta una vez al estribillo, en el siguiente grupo de cuatro compases, y con un jefe todo sube un semitono. El volumen también sube: 6 dB de la 0 a la 3.
- **Cambios de tema:** a la pelea se entra de golpe (corte de 70 ms y redoble); al salir se dejan 1,9 s para el remate y el mapa entra en 2,2; entre películas, 1,6.
- **Bucle:** no hay costura, porque las notas se programan una a una.

### Validación
- Prueba: 26 temas distintos, todos entre 30 y 40 segundos y con dos partes o más; el último jefe de cada campaña, y solo él, lleva el tema final.
- Notas dentro del acorde: entre el 83 y el 100 % del tiempo en los combates y jefes.
- `[PENDIENTE DE CONFIRMAR]`: si las melodías enganchan o cansan, campaña por campaña.

---

## Fase 4. Ambientes y cómic

### Enfoque
Cada escenario dibujado tiene su lugar sonoro, y el papel suena a papel. La página, la tinta y los bocadillos viven entre 1,5 y 5 kHz, cortos y flojos, y van por el grupo de interfaz: nunca compiten con los avisos porque no coinciden en pantalla.

### Referencias y qué se toma
- **Spider-Man: un nuevo universo** ([sonido](https://www.asoundeffect.com/spider-man-into-the-spider-verse-sound/)): los elementos gráficos del cómic también suenan.
- **Comix Zone:** pasar de viñeta es una acción con su golpe.
- **La biblia de historia** (`docs/guion/00-biblia.md`): qué hay en cada lugar.

### Inventario
- **39 lugares** (`LUGARES` en `js/sonido.js`): 10 interiores, 5 espacios (uno por campaña), 21 superficies, más la nave, la estación y el vacío. Cada uno, con su base continua, sus sucesos y su sala.
- **7 suelos** para los pasos: metal, arena, nieve, barro, carne, cristal y piedra.
- **Películas:** cada una con su partitura (`TEMAS_CINE`), y «El diario» del final con la suya aunque vaya pegado a E3 o E4. A1 y el prólogo jugable comparten la de siempre; E1, la del Arca.
- **Cómic:** `pagina`, `vineta`, `bocadillo`, `bocadilloGrito` (si la frase es un grito), `cartela` (el narrador), `trazo` (título), `salpica` (onomatopeya) y `tinta` (barrido entre pantallas).

### Especificaciones
- **Sucesos:** repartidos en el estéreo y con distancia (más lejos, más flojo y más apagado). Con un jefe delante llegan un 40 % más seguidos.
- **Interior y exterior:** la sala va de 0,05 (desierto) a 1 (templo, Archivo).
- **Nivel:** −38 dB de media, unos 10 por debajo de la música.
- **Pistas de las películas:** música, efectos, ambiente y capa cómic van por separado y se mezclan en directo. No hay voces.

### Validación
- Prueba: ningún escenario de ninguna campaña cae en el desierto por defecto, y los 15 escenarios especiales tienen el suyo.
- Prueba: al leer una película suenan viñeta, texto y página, con su tema y sin el ambiente del juego debajo.

### Partituras de película (0.75.0 y 0.76.0)
Las películas se leen, no se ven: quien manda en el tiempo es el lector. Por eso ninguna lleva un tema de fondo, sino que **cada viñeta dice qué suena al aparecer** (`js/cine-musica.js`). Están las quince (y el epílogo):
- **Secciones** (`ESCENAS_CINE`, 35): trozos de música de 14 a 27 segundos que dan vueltas sin fin. Entran en el acto, sin esperar al compás.
- **Golpes musicales** (`cnCartel`, `cnCampana`…): son efectos y se nivelan con los demás.
- **La tabla** (`PARTITURA`): plano → qué sección, con cuánta intensidad, qué efectos y en qué segundo, y cuánto se queda la viñeta antes de pasar sola.

**La música no se calla nunca** (decisión de Nacho, 27-12-2026: nada de silencios ni bajones, aunque sean a propósito). Cómo se consigue:
- cada sección lleva un colchón de acordes en el registro medio, que da cualquier altavoz, y cada acorde pisa el final del anterior;
- el nivel se mide una vez por intensidad (`NIVEL_ESC`): con menos instrumentos no suena más floja;
- lo anterior tarda en irse más de lo que lo nuevo tarda en entrar, y ya suena mientras se dibuja la primera página;
- los efectos no apartan la música;
- **se encarga con 6,5 segundos de adelanto mientras se dibujan las viñetas** (`adelanto`). Antes eran 0,3, y dibujar una viñeta ocupa el navegador hasta un segundo en un ordenador y hasta cinco en un móvil: la música se cortaba. Si cambia la intensidad, lo encargado se retira y se rehace desde el siguiente pulso (`replanea`).

El hilo es el motivo del Leviatán. En el prólogo los piratas lo cantan en la taberna, vuelve de puntillas en el pasillo y misterioso ante la carta, hace de persecución y acaba de frente. En «Sellar» el bajo sube y se para un semitono antes, y lo que falta lo pone la campana; con cada gema se va una voz. Las demás conservan la melodía que ya tenían, con orquesta nueva: la ballena, una canción de trabajo para los balleneros, el zumbido de la colmena, una caja de música para la colonia y el tambor de la Armada.

**Medido** con `musica-cine.js`, segundo a segundo y solo la música: en ninguna película baja más de unos 7 dB de su nivel, ni 5 por un altavoz pequeño. La mezcla entera queda entre −18,6 y −16,6 LUFS (un combate, −18,3; un jefe, −16,1).

---

## Fase 5. Menús

### Enfoque
La mesa del capitán: papel, sellos y monedas. Lo que se gana sube; lo que se pierde o no se puede, baja.

### Referencias y qué se toma
- **Slay the Spire:** robar, elegir y barajar suenan distinto y muy corto.
- **El propio cómic** (fase 4): el mismo papel para pestañas, cuadros y mapa.

### Inventario
| Acción | Sonido |
|---|---|
| Comprar / vender | Tres notas que suben / monedas que caen |
| Reparar / mejorar | Dos martillazos / martillo y arpegio |
| Curar / contratar / contrato | Tres notas suaves / sello y fanfarria corta / firma y sello |
| No se puede (también en botones apagados) | Dos notas graves |
| Pausa / seguir | Dos notas que bajan / que suben |
| Abrir el mapa / elegir destino / trazar ruta / partir | Papel grande / nota / lápiz / sello |
| Cartas | Barajar, robar (una por carta), elegir, girar |
| Botón / pasar por encima / pestaña / abrir / cerrar | Papel, del más flojo al más marcado |

### Especificaciones
- Entre −20 y −27 dB; pasar por encima, −33. La pausa filtra la música, no la corta.
- Cuatro variantes de botón, pestaña y carta.
- Los menús suenan por su grupo: abrirlos en plena pelea no dispara el volumen.

### Validación
- Prueba que compra, vende, repara, pausa, abre el mapa, sube de nivel y pulsa un botón apagado, y mira que suene lo que toca.

---

## Lista final de comprobación
- [x] Ningún sonido pedido sin definir; ningún efecto sin nivel medido.
- [x] Daño y avisos audibles en un altavoz pequeño simulado.
- [x] Sin saturación: picos por debajo de −1 dB en combates y jefes grabados.
- [x] Bucles sin clic.
- [x] Temas de 30 a 40 segundos, dos partes, jefes y finales propios.
- [ ] Escuchado por Nacho con altavoces, auriculares y móvil.

## Cómo se toca
- Cambiar un efecto: su receta en `js/efectos.js` y luego `node herramientas/sonido/nivelar.js --solo efectos`.
- Cambiar una melodía: `MELOS` (mapas y ganchos), `ESTRIB`, `JEFES_MUS` o `FINALES_MUS` en `js/musica.js`, y `--solo musica`.
- Cambiar la música de una película: su sección o su fila en `js/cine-musica.js`, y `--solo escenas` (o `efectos`, si es un golpe `cn…`).
- Saber si se calla en algún sitio: `node herramientas/sonido/musica-cine.js` (todas, un minuto) o `… b1,e4`.
- Grabar una película con sus viñetas: `node herramientas/sonido/grabar-cine.js a1 salida.mp4`. Dice a qué nivel suena cada una.
- Grabar una pelea para oírla: `node herramientas/sonido/grabar.js pelea.wav leviatan jefe 3 40`.

## Preguntas abiertas
1. Las películas se quedan sin voz: Nacho mandó borrar las 13 MB de `audio/voces/cine2` (0.68.0). Están en el historial de git.
2. ¿Alguna campaña te suena fuera de su mundo? Se puede cambiar su orquesta sin tocar las melodías.
