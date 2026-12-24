# Plan de mejora de «La Sombra del Leviatán»

Escrito el 24-12-2026 tras revisar la versión 0.54.5 de principio a fin. **Idea de fondo:** no añadir contenido, sino hacer que lo que ya hay obligue a decidir.


| Fase | Contenido | Tamaño | Estado |
|---|---|---|---|
| 1 | Fallos y claridad en combate | pequeña | hecha (0.55.0), falta jugarla |
| 2 | Equilibrio por presión | pequeña | hecha (0.55.0), falta jugarla |
| 3 | Subir de nivel de verdad: ramas, evoluciones y cartas | grande | hecha (0.55.0), falta jugarla |
| 4 | Terreno sólido y objetivos | grande | hecha (0.55.0), falta jugarla |
| 5 | La nave decide: posturas, habilidad por estilo y experiencia | mediana | hecha (0.56.0), falta jugarla |
| 6 | Mapa y tripulación | mediana | hecha (0.57.0), falta jugarla |
| 7 | Estaciones, eventos y caras | grande | hecha (0.58.0), falta jugarla |
| 8 | Para todos y en todas partes: mando, dificultad, móvil | mediana | hecha (0.59.0), falta jugarla |

---

## Fase 1 · Fallos y claridad (hecha)
- **Fondo propio de cada jefe del espacio** (`js/escenarios-jefes.js`): la flota de Ámbar, el astillero de Las Fauces, el costillar del Anciano, la pared de la Colmena Madre, la colonia en llamas, las agujas de Venn, los Anillos y la puerta del Arca. El buque de la Armada queda solo para la Armada. Ámbar y Tobías pelean siempre en su ballenera.
- **Botín con una forma por tipo** y balas enemigas con ribete rojo, que no lleva nada más (`js/balas-arte.js`).
- **Avisos en una franja bajo el contador.** El contador, los avisos y la barra del jefe se vuelven casi transparentes si hay alguien debajo.
- Destello de golpe suave en los enemigos grandes, volumen propio para las voces y textos cortados del móvil arreglados.
- Fuera las voces antiguas (`audio/voces/cine`, 206 archivos, 19 MB). Siguen en el historial de git.

## Fase 2 · Equilibrio (hecha)
- **Presión** = vida enemiga que entra por segundo ÷ daño por segundo de tu nave. 1 es justo; más de 1,4, un muro. Se mide con `node pruebas/equilibrio.js --presion`. Las cifras de la tabla son las de la 0.56.0, ya con las cartas de nave.
- El ajuste está en `escEsp` (espacio) y `escPie` (a pie), por campaña y sector. A pie no estaba previsto, pero el primer sector del Leviatán, del Velo y del Arca también era un muro.

| Campaña | Antes | Buscada | Ahora |
|---|---|---|---|
| Ojo Rojo | 0,8 · 1,0 · 0,7 | 0,8 · 1,0 · 1,1 | 0,8 · 1,1 · 1,1 |
| Enjambre | 0,9 · 0,7 · 0,4 | 0,9 · 1,0 · 1,2 | 0,8 · 0,9 · 0,8 |
| Velo | 1,8 · 1,4 · 0,9 | 0,9 · 1,1 · 1,2 | 1,0 · 1,2 · 1,2 |
| Leviatán | 2,3 · 1,7 · 1,1 · 1,4 | 0,9 · 1,0 · 1,1 · 1,3 | 1,0 · 1,1 · 1,1 · 1,2 |
| Arca | 1,3 · 1,2 · 0,6 | 1,0 · 1,2 · 1,3 | 1,0 · 1,0 · 0,7 |

- **El Arca, el Enjambre y el cuarto sector del Leviatán se quedan por debajo de lo buscado a propósito:** con la presión prevista, el simulador perdía 10 de 10 pecios en el tercer sector del Arca. La presión solo cuenta vida, y sus enemigos pegan más.
- Balleneras: la cuarta parte y 40 de vida. Acorazado y Centinela: +60 % de daño.
- **Ningún jefe se gana quieto:** si llevas un rato parado, te fija y cae un golpe donde estás (`miraJefe`, `js/enemigos.js`).
- **Límite del simulador:** no sabe jugar contra jefes con truco (los dos del primer sector del Leviatán, el del primero del Velo o el Archivero). Pierde casi siempre, igual que antes de estos cambios. Eso hay que probarlo a mano.
- Simulador nuevo: cierra las fichas, esquiva arpones, reparte los casos entre los núcleos y prueba también `MODO=quieto` y `MODO=pacifista`.

## Fase 3 · Subir de nivel de verdad (hecha)
- **Cartas** con icono y rareza, tres por nivel y una segunda mano gratis (`js/cartas.js`). Son 16 de atributo, una de rango por arma, 56 ramas, 28 evoluciones y 32 mejoras de habilidad. En cada partida salen las de tu capitán y tus armas.
- **Ramas:** las 11 armas base eligen una de dos al llegar a rango III. **Evoluciones:** rango III más un objeto concreto; la tienda y la pestaña Capitán dicen cuál.
- **Mejoras de habilidad:** dos por cada una de las 16 habilidades, las ocho principales y las ocho alternativas.
- **Armas de campaña** (0.60.0): las nueve tienen dos ramas y una evolución. Están junto a cada arma, en `enjambre.js`, `velo.js` y `arca.js`.

| Arma | Ramas | Evolución (objeto) |
|---|---|---|
| Lanzalarvas | Camada · Larvas voraces | La jauría (loro mecánico) |
| Aguijón de reina | Racha de picaduras · Veneno de reina | Aguijón maldito (brújula maldita) |
| Mortero de esporas | Nube densa · Esporas gemelas | Floración (estimulantes) |
| Lanza de prisma | Espectro completo · Haz concentrado | Arcoíris del Velo (mira cibernética) |
| Lanzaesquirlas | Lluvia de esquirlas · Esquirla honda | Vidriera rota (barril de pólvora) |
| Espejo orbital | Corro de espejos · Lente ustoria | Sala de espejos (espejo de bolsillo) |
| Lanza de luz | Tres amaneceres · Lanza sostenida | Mediodía (reloj de bolsillo) |
| Anillo de glifos | Constelación · Anillo mayor | Corona de glifos (placa reactiva) |
| Cetro de la puerta | Dos puertas · Puerta voraz | Puerta hambrienta (imán de botín) |

- **Armas de la tienda y de la reserva** (0.61.0): las ocho que faltaban, en `armas2.js` y `destinos.js`. Ya tienen dos ramas y una evolución las 28 armas del juego.

| Arma | Ramas | Evolución (objeto) |
|---|---|---|
| Látigo de plasma | Doble latigazo · Látigo de presa | Danza del látigo (botas magnéticas) |
| Lanzadardos tóxico | Ráfaga de dardos · Neurotoxina | Sangre negra (colmillo de vampiro) |
| Mortero de racimo | Racimo incendiario · Fuego de saturación | Artillería pesada (peto de placas) |
| Rayo de partículas | Haz partido · Haz de fusión | Rayo perpetuo (cargador rápido) |
| Singularidad | Estrella doble · Horizonte de sucesos | Agujero negro (brújula maldita) |
| Torreta desplegable | Batería · Cañón pesado | Escolta mecánica (loro mecánico) |
| Arpón con cadena | Tres arpones · Arpón de ancla | Arpón de leviatanes (diente de leviatán) |
| Cañón de vapor | Alta presión · Caldera rota | Válvula abierta (placa reactiva) |

- **Habilidades alternativas** (0.62.0): dos mejoras propias y un icono para cada una, en lugar de las dos genéricas que compartían (−20 % de recarga y +40 % de daño). La primera da fuerza; la segunda cambia cómo se usa.

| Habilidad | Más fuerza | Cambia cómo se usa |
|---|---|---|
| Descarga de plasma (Varo) | Segunda oleada | Pantalla de plasma: borra balas |
| Salto de abordaje (Nera) | Aterrizaje: onda que aturde | Al asalto: si mata, se repite (tres veces como mucho) |
| Trampa de minas (Ilse) | Campo minado: cinco minas | Señuelo: atraen a los enemigos |
| Gas sedante (Marrow) | Sueño profundo | Anestesia: cura a los tuyos |
| Lluvia de metralla (Hessel) | Tierra quemada | Buena puntería: caen sobre los enemigos |
| Abanico de dardos (Okoro) | Contagio | Vuelta completa |
| Danza de cuchillas (Zhe) | Sin descanso | Paso de baile: salta de uno a otro |
| Bolsa explosiva (Vantor) | Bolsa sin fondo: diez bombas | Cebo: espera en el suelo y atrae |

  Las granadas de la Lluvia de metralla caen ahora más juntas: antes dejaban un hueco en el centro y apenas daban a quien tenías encima. Una partida guardada con las mejoras genéricas las cambia por las propias al continuar.

## Fase 4 · Terreno y objetivos (hecha)
- **Terreno** (`js/terreno.js`): ocho disposiciones hechas a mano, que se giran y se visten según el escenario con 21 temas. Cierran el paso y paran las balas de los dos bandos; los que vuelan pasan por encima y los jefes los rompen. Bidones que se encadenan, cristales que devuelven balas (Velo) y membranas que frenan (Enjambre).
- **Cuotas** (`js/objetivos.js`): la oleada acaba al llegar a las bajas pedidas, con premio. Sin tiempo, los vivos pasan a la siguiente. La última no se gana esperando.
- **Objetivos** en la mitad de los combates normales: sabotaje, rescate, caza, escolta y bodega llena.

## Cómo sabemos que funciona
| Medida | Antes | Buscado | Ahora |
|---|---|---|---|
| Jefes ganados quieto | Acorazado 11 de 12, Centinela 12 de 12 | ninguno | ninguno en las cinco campañas (186 combates y 20 más de Hask, que era el último que caía; al Anciano no sabe vencerlo el simulador de ninguna forma) |
| Combates a pie ganados sin disparar | 80 % | menos del 20 % | 2 % (3 de 162) |
| Presión | hasta 2,3 | dentro de la tabla | hasta 1,2 (1,3 en las emboscadas del Velo) |
| Que lo juegue Nacho | — | al acabar cada fase | pendiente |

---

## Fase 5 · La nave decide (hecha)
Todo en `js/nave-combate.js`.
- **Tres posturas**, con la E, con 1, 2 y 3 o tocándolas: *Fuego* (+20 % de cadencia, el escudo carga a la mitad), *Defensa* (el escudo carga el doble, −25 % de daño recibido, más lenta) y *Huida* (+30 % de velocidad, −30 % de cadencia). La postura se guarda entre combates.
- **Una habilidad por estilo de nave** (los nueve estilos de los cazas): Andanada, Fuego de barrera, Bordada, Salto de contrabando, Campana de luz, Suelta de crías, Corona de prismas, Canto del leviatán y Glifos del Arca. Se lee al elegir carguero.
- **Experiencia en el espacio:** el botín sube de nivel la nave y da cartas de nave: 15 de atributo, dos genéricas de habilidad y una propia de cada habilidad.
- **Equilibrio:** las cartas de nave hacen a la nave más fuerte, así que `escEsp` sube en los sectores 2 y 3. La regla de «ningún jefe quieto» ahora cuenta lo que te mueves tú, no lo que te arrastra un arpón.

## Fase 6 · Mapa y tripulación (hecha)
Todo en `js/condiciones.js`.
- **Siempre dos rutas** desde cada destino, salvo justo antes del jefe. Medido en las cinco campañas: 0 de 6.211 destinos con una sola salida (antes, el 56 %). Las rutas ocultas, las puertas y las membranas de cada campaña siguen pudiendo cerrar alguna.
- **Pistas:** dos columnas por delante se ve si hay combate, tienda o suceso, y las rutas que llevan a ellas. El motor sigue diciendo qué es exactamente. En la niebla del Velo, la pista es un interrogante.
- **Siete condiciones** en uno de cada tres combates: a oscuras, bodega llena, guardia de élite, en alerta, tormenta iónica, campo minado y polvorín. Se ven en la carta y al llegar, con su riesgo y su premio. El simulador gana algo menos con ellas y cobra entre un 30 % y un 70 % más.
- **Moral:** con más del 70 %, cada tripulante hace un 10 % más de daño; con menos del 35 %, un 10 % menos. Se lee en su tarjeta.

## Fase 7 · Estaciones, eventos y caras (hecha)
- **Láminas** (`juego/img/`, 31 imágenes, 3,5 MB; cada una se descarga solo cuando hace falta): las monta `herramientas/laminas/genera.js` con los decorados, los personajes y la luz de las películas. Pintarlas dentro del juego costaría varios segundos cada vez. `js/laminas.js` dice cuál va en cada sitio.
- **Una estación por campaña, con su tendero:** el taller de Marga Tuercas (Cinturón), el puesto de la Hermana Salma dentro de una mandíbula (Leviatán), el refugio del Sargento Dovo (Enjambre), el taller de Ilo el Tallador (Velo) y el depósito del Custodio (Arca). Y El Mudo, en el mercado negro. Hablan al cambiar de pestaña y al comprar, y comentan tu fama con los mercantes.
- **Veinticinco escenas para los 57 eventos** (el plan pedía doce), con el retrato de quien habla. El resultado sale en la misma maqueta.
- **Cazas enemigos propios** de cada campaña (`js/cazas-enemigos.js`), ligeros y pesados. Las patrullas de la Armada siguen llevando los suyos.
- **El cristal del título, en píxel:** contorno duro y caras tramadas.
- **Elección de capitán** con vida, velocidad, habilidad (y la que se gana con maestría 2) y arma.

## Fase 8 · Para todos y en todas partes (hecha)
- **Dificultad** (`js/legado.js`), al elegir capitán. *Grumete*: enemigos con −30 % de vida y −50 % de daño, cuotas −30 %, persecución −35 %, y una vez por sector te levantas al caer. *Marinero*: −15 %, −25 %, −15 % y −15 %. *Capitán*: el juego como estaba. Mismo renombre y mismos trofeos; las marcas, solo en Capitán. Quien empieza de cero sale en Marinero; quien ya jugaba, en Capitán. Con la partida empezada se puede bajar, no subir.
- **Mando** (`js/controles.js`): en combate, menús, carta y películas. Se activa al pulsar un botón y los avisos pasan a decir A, X o RB.
- **Teclas configurables** en Opciones → Controles. Las flechas del teclado también mueven el foco por los menús.
- **Bandas en el móvil:** en las pantallas alargadas, la palanca, la habilidad, las posturas y la pausa salen de la imagen a las franjas de los lados. Se puede quitar e invertir para zurdos. Si las franjas miden menos de 62 px, los controles se quedan dentro.
- **Texto grande** (`css/texto-grande.css`, que genera `herramientas/texto-grande.js`; lo llama `version.js`) y **menos destellos** (sin fogonazos ni parpadeos; se activa solo si el sistema pide menos movimiento).
- **Instalable y sin conexión** (`sw.js`, `manifest.webmanifest`, `iconos/`): la página se pide siempre a la red primero, así que no se queda en una versión vieja.

Medido con el simulador en Ojo Rojo (`DIF=grumete node pruebas/equilibrio.js 6 1-1,2-2,3-3`):

| Dificultad | Combates ganados | Vida que queda ante los jefes (sectores 1, 2 y 3) |
|---|---|---|
| Grumete | 144 de 144 | 84 %, 89 % y 86 % |
| Marinero | 141 de 144 | 77 %, 90 % y 84 % |
| Capitán | 130 de 144 | 44 %, 59 % y 61 % |
