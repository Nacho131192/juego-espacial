# Pendientes

Lista de cosas que se dejan para más adelante. Se apuntó el 16-12-2026, al terminar la campaña del Leviatán (versión 0.14.0), y se repasó el 21-12-2026 con el juego en la versión 0.54.0: lo hecho está tachado. El detalle de lo hecho está en [campana-leviatan.md](campana-leviatan.md) y la historia general, en [historia.md](historia.md). Lo del redibujado de personajes se lleva aparte, en [redibujado-pendiente.md](redibujado-pendiente.md).

## Lo primero: el plan de mejora
Plan completo en [plan-mejoras.md](plan-mejoras.md). Las ocho fases están hechas (0.55.0 a 0.59.0). **Queda** que Nacho las juegue y diga qué ajustar. Lo que ninguna prueba automática puede decir:
- si las cuotas aprietan lo justo, si el terreno estorba y si las cartas de arma salen lo suficiente;
- los jefes con truco (los dos de Leviatán en el sector 1, Velo 1, el Anciano), que el simulador no sabe vencer;
- el mando de verdad (se ha probado con uno simulado) y las bandas en un móvil de verdad;

## Hecho: el reto del día con tabla común (0.69.0)
Un viaje de un solo sector, igual para todo el mundo, que cambia a medianoche (`js/reto-dia.js`, `js/reto-pantallas.js`, `supabase/reto.sql`). La portada es el cartel de «Se busca» que eligió Nacho; las otras dos (portada de cómic y tablero) están en la 0.69.0. El primer intento va a la tabla; después, práctica. **Queda**:
- ver con gente de verdad si los puntos están bien repartidos y si algún día sale injugable;
- si se suman trampas, guardar más datos de cada partida para revisarlas a mano.

Al añadir algo que sortee (un suceso, una tienda, un objetivo), usar `pick`, `rnd`, `pesoAl` o `barajar`, nunca `sort` con azar, y mirar si pasa por uno de los enganches de `reto-dia.js`: si no, cada jugador vería una cosa distinta.

## Hecho: golpes con cuerpo y arranque rápido (0.68.0)
- **Poses** (`js/poses.js`): atacar, encajar y morir para los 34 personajes de a pie, girando sus piezas; los bichos embisten. Un personaje nuevo las tiene solo con poner nombre a sus piezas (`piernas`, `cuerpo`, `cabeza`, `brazoAtras`, `manoAtras`, `brazoDelante`, `arma`…).
- **Peso** (`js/impacto.js`): parada, empujón y vibración, con sus cifras en `CLASES`. No salta en cada disparo a propósito.
- **Arranque**: cada dibujo se pinta la primera vez que se mira (`js/registro.js`). Era el 74 % de la espera.
- **Queda**: que Nacho lo juegue en su móvil y diga si la parada y la vibración se notan lo justo. ~~Juntar el código y pedir las películas solo cuando hagan falta~~: hecho en la 0.72.0.

## Hecho: la versión en inglés (0.73.0)
El juego entero, unas 4.500 frases, y el tráiler. Sale al juntar el código, con un diccionario por archivo: cómo funciona y qué hacer al añadir un texto, en [idiomas.md](idiomas.md). Elige solo según el navegador y se cambia en Opciones o en la portada. **Queda**:
- que lo lea alguien que tenga el inglés como lengua materna, sobre todo los diálogos y los chistes;
- confirmar el título, «The Leviathan’s Shadow»;
- nada con las voces: el prólogo en inglés se queda con los bocadillos, sin voz (26-12-2026).

## Hecho: el tráiler
Doce vídeos (máster de 1:25, teaser, vertical, bucle, seis anuncios, sin textos y fondo limpio) y su documento, [trailer.md](trailer.md). **Queda**:
- que alguien lo escuche, sobre todo las trece voces nuevas ([voces/trailer-voces.md](voces/trailer-voces.md); hay una toma de reserva de cada una);
- las voces **se quedan como están** (decidido el 26-12-2026). Antes de vender, pagar anuncios o entrar en Steam hay que rehacerlas o quitarlas, también las del prólogo del juego: no se puede demostrar que su licencia valga para ganar dinero (apartado «Legal» del documento);
- registrar `meteorwakestudio.com` y los perfiles del estudio, y buscar «Meteor Wake» en el registro de marcas;
- si se entra en Steam, una variante con más partida y el marcador a la vista.

## Hecho: el sonido entero, rehecho (0.65.0)
Las cinco fases de [plan-sonido.md](plan-sonido.md): mezcla, avisos y armas, música de combate y jefes, ambientes y cómic, y menús. **Queda** lo que solo puede decir un oído, y el que lo ha hecho no oye:
- escucharlo con altavoces, auriculares y móvil (`herramientas/sonido/escucha.html` lo tiene todo suelto) y decir qué arma, tema o ambiente no convence;
- **las cinemáticas, con partitura viñeta a viñeta** (0.75.0 el prólogo y «Sellar»; 0.76.0 todas, y la música ya no se calla nunca). **Queda** que Nacho diga si alguna melodía no le convence. Detalle en [plan-sonido.md](plan-sonido.md);
- las 149 voces de las películas (`audio/voces/cine2`, 13 MB) se borraron en la 0.68.0: el juego no las usaba. Siguen en el historial de git (última versión con ellas: 0.67.0).

## Hecho: el juego entero en cómic (0.63.0)
Todas las fases de [plan-comic.md](plan-comic.md), con el estilo «tinta negra» que eligió Nacho. Las cinemáticas **se quedan en viñetas, sin voces** (decidido el 26-12-2026). **Queda** que lo juegue en su móvil.

Las ramas y evoluciones están en las 28 armas desde la 0.61.0, y las 16 habilidades de capitán tienen sus dos mejoras propias desde la 0.62.0.

## Para cuando estén todas las campañas (ya están las cuatro)
1. ~~**Cinemáticas** acordes con la historia y con cada campaña.~~ Hechas las 20 piezas del guion (A1 a F5) y los dos tramos jugables del prólogo (J1 y J2), versiones 0.28.0 a 0.37.0, con voces, y repasadas con los dibujos nuevos en la 0.53.1. Detalle en [seguir-cinematicas.md](seguir-cinematicas.md). **Queda:**
   - que Nacho las vea, las juegue y las oiga enteras y diga qué cambia (nadie ha oído las voces dentro de las películas); el menú provisional «Revisar cinemáticas» de la portada se quitó en la 0.76.1. Para ver una suelta: `herramientas/cinematicas/a1.html`, o en vídeo con `herramientas/sonido/grabar-cine.js`;
   - validar el guion del prólogo (J1, A2, J2, A3) y cerrar las decisiones abiertas de la [biblia](guion/00-biblia.md) y las cinco de J1 y J2;
   - medir en un móvil lo que tarda en prepararse cada película (unos 6 s en el ordenador) y, si hace falta, guardar los decorados ya pintados;
   - detalles de A1: el guardia no bosteza ni se rasca, la frase lenta de Vantor y la de Hessel, muy baja, y probarla con el resto de capitanes y naves.
   - ~~ambiente y efectos propios en las películas A2 a F4~~: hecho en la 0.54.0 con chirp (detalle en [seguir-cinematicas.md](seguir-cinematicas.md)). **Queda:** oírlas dentro de las películas y ajustar el volumen del ambiente y de los efectos frente a la música y las voces (solo se ha reproducido B2); decidir si los planos de colmena y colonia del Enjambre llevan otro ambiente (los dos que había se quitaron porque no gustaban) y si el blanco de E3 P05 debe quedar en silencio total;
   - ~~tres detalles de dibujo del Arca~~: hechos en la 0.72.1. Hask es ya un holograma de verdad (`holoFig`, en `cine-e.js`: un color, sin líneas negras, con franjas y proyector); el Guardián tiene poses dibujadas, de rodillas y haciendo la reverencia (`GUARD`, `GUARD_POSE`), y sale entero en su viñeta; y al capitán se le ve cerrar la puerta, sin arma y con la mano en la llave (`capMano`, `capPuerta`). En la 0.72.2, además, empuja la hoja con las dos manos mientras se cierra (E4 P02), como pide el guion.
2. ~~**Abordajes nuevos:** diseñar interiores de abordaje acordes con cada campaña.~~ Hecho en la versión 0.45.0 (escenarios nuevos de abordaje, tierra y espacio de todas las campañas).
3. **Revisión paso a paso** de todo. ~~El punto que había apuntado (que el jefe no saliera en la carta como un personaje flotando)~~ se resolvió en las versiones 0.42 a 0.44: ahora se ve su lugar. **Queda** la revisión en sí, que no se ha empezado.

## Hecho desde que se apuntó la lista
- **Un poco más de vida para todos los enemigos** (0.77.0). Nacho vio que Madre Brasa caía demasiado pronto. Un 10 % más de vida para ella y para todos, en las cinco campañas (`vidaDeMas`, en `js/combate.js`), menos los combates de jefe y lugarteniente de las otras cuatro, que ya eran mucho más duros y suben un 5 %. El tutorial no cambia. Medido con el piloto automático y el equipo inicial, en Capitán: Madre Brasa, de 60 a 57 victorias de cada 60, y con el 69 % de la vida en vez del 85 %. **Ojo con Nera**, que pelea cuerpo a cuerpo: contra ella, de 82 a 67 de cada 100 (en Marinero, 100 de 100). Si se hace dura, se toca ahí.
- **El tutorial empieza siempre** (0.74.0). Antes, al empezar la primera partida salía «¿Aprender a jugar?» y quien solo quería jugar le daba a «Saltarlo» sin saber qué se perdía. Ahora la primera partida va directa a la cinemática y a la huida (`empezarPrologo`, `campana.js`), y el botón «Saltar tutorial» sale ya jugando, en cuanto se sabe andar o a los 12 segundos (`saltaPrologo`, `pantallas.js`). Se pide dos veces, para que no se vaya de un roce. Quien cierra el juego a medias lo encuentra otra vez al volver. Quien se lo salta sigue teniendo la guía paso a paso en la carta y en su primer combate; quien se salta solo la parte de la nave ya no la recibe para lo de a pie. Desde la 0.74.1, el **reto del día** está cerrado hasta pasar por el tutorial (`retoCerrado`, `reto-pantallas.js`): solo cuenta un intento al día y no es sitio para aprender. Quien ya había jugado o lo está repitiendo desde Opciones entra igual.
- **Arranque más rápido** (0.72.0). Lo que se publica son dos archivos de código y uno de estilos (`juego/dist`, de `herramientas/juntar.js`): el primero trae lo que hace falta hasta la portada y el segundo, películas y decorados, llega por detrás. La puerta («Toca para empezar») va dibujada en la propia página y sale antes que el código; si se toca antes de tiempo, se apunta. La música y los dibujos de la intro ya no se fabrican al abrir. Medido con HTTP/2 y gzip, de abrir a poder empezar: de 4,8 a 2,8 s en un móvil medio, de 7,2 a 4,0 en uno modesto y de 3,2 a 0,65 en ordenador. **Un archivo nuevo de `juego/js` se apunta en `ORDEN`** (`juntar.js`), y tras tocar código hay que pasar `node herramientas/juntar.js` para verlo; las pruebas lo hacen solas y en GitHub fallan si `dist` no está al día. Lo vigilan «código junto», «arranque: la puerta» y «aplicación».
- **Sombreros definitivos** (0.72.0): los tres de antes, redibujados, y ocho a medida, uno por capitán, también para Okoro, Zhe y Vantor. La taquilla tiene pestaña propia en el Legado. El retrato del capitán en el marcador y en los diálogos sale ya de su dibujo de verdad (`RETR.cap`), con sus rasgos y su sombrero: antes los ocho compartían un busto con la misma gorra.
- **Voces viejas del prólogo** (0.72.0): borradas 40 que nadie pedía (2,1 MB). Siguen en el historial de git (última versión con ellas: 0.71.1).
- **De siete recursos a cuatro** (0.71.0). El mineral solo servía para venderse y las raciones repetían a los sueldos; las piezas iban siempre en proporción con los créditos. Quedan créditos, repuestos (chatarra + piezas × 3), combustible y artefactos, y cada combate da lo suyo: abordaje, créditos; duelo, repuestos; planeta, un artefacto y cristales que valen créditos. Los artefactos tienen por fin un uso: en «Tus cosas» (estaciones) y en el mercado negro, uno sube un arma a rango II y dos a rango III. Los sueldos incluyen la comida. Lo guardado se convierte al leerlo (`migraPartida` y `migraLegado`, en `estado.js`). La barra enseña el combustible como un depósito y, al tocarla, dice para qué sirve cada cosa. Se explica en la guía de la carta, de la nave y de la estación, y a quien ya jugaba, con una guía corta (`recursos` y `artefactos`). De paso se cierra un abuso: el contrabandista pagaba el mineral al triple y un planeta daba más de 500 créditos de golpe. Medido con el piloto automático, el material por partida es el mismo que antes.
- **Guía paso a paso** (0.70.0), en lugar de los bocadillos del tutorial (`js/guia.js`). Se aprende haciéndolo: se oscurece lo demás, una cinta dice qué hacer y el paso no avanza hasta que se hace. La carta, la estación y la nave se explican a todo el mundo, porque el prólogo no las cuenta. El combate a pie, el duelo, el planeta y el jefe, a quien se salta el prólogo; quien lo jugó solo ve lo que allí no sale (las bajas de la oleada, las posturas, la habilidad de la nave y los cazas). En el primer combate la oleada espera: el reloj no corre, solo salen los enemigos de la guía y no se puede caer. Cada una sale una vez (`LEG.consejos`, los mismos nombres que los consejos de antes: quien ya jugaba tiene que pulsar «Repetir el tutorial» en Opciones para verla). El tiempo de la guía no cuenta en el reto del día.
- **Repaso de la adaptación a pantallas** (0.62.1): todas las pantallas del juego, medidas en 19 tamaños con `pruebas/pantallas.js`. Lo que fallaba: los tres últimos cargueros quedaban debajo de la barra (en todos los tamaños), las reliquias de Preparativos se amontonaban, la barra de recursos se partía en móviles pequeños y en tabletas, el rótulo de combate tapaba la cuota de bajas, las posturas tapaban el botín, la barra del jefe pisaba a la tripulación y había botones de 17 a 28 px. Un teléfono en vertical no da para jugar: el aviso de girarlo ya no se puede saltar ahí (en tabletas, sí) y, en Android, un botón lo pone en horizontal.
- **Tutorial, repasado** (0.66.2). En el móvil, los consejos de la habilidad y de las posturas no señalaban nada si los controles van en las franjas, y la ayuda de moverse caía encima del botón. Ningún consejo decía cómo moverse. Quien jugaba el prólogo entero se quedaba sin saber de cuotas, cazas, posturas ni habilidad de la nave (`LEG.huida` marca qué se ha enseñado ya). Los de la carta hablaban de destinos que parpadean, y desde el cómic llevan aro blanco. Lo vigila la prueba «tutorial en el móvil». Desde la 0.67.0, un **guante** hace el gesto encima del control (`gesto.js`): en el prólogo, en los consejos y, en los primeros combates, hasta que el jugador arrastra la palanca y usa la habilidad. **Falta** verlo en un móvil de verdad.
- **Avisos al jugador** (0.62.0), tras repasar todo lo añadido desde la 0.55.0: los avisos dicen la tecla o el botón que se use (`dichoCtl`, `controles.js`); el fin de partida enseña la maestría ganada y la habilidad alternativa nueva (`htmlMaesNueva`, `legado.js`); quien empieza por un duelo de naves recibe el aviso de la cuota (`objetivos.js`), y un consejo cuenta las evoluciones la primera vez que un arma llega a rango III. No alargar los consejos que ya hay: el primer combate abre con tres seguidos.
- **Resolución de los píxeles** (versión 0.15.0): se adelantó antes de seguir con las campañas, para que los diseños nuevos ya se hagan con el aspecto final. La densidad pasa de R=2 a R=3 (`juego/js/gfx.js`): cada píxel lógico se pinta con 3×3 píxeles reales, y el juego sigue midiendo 640×360. Personajes y naves ganan detalle fino, y el tramado de fondos y luces sale más fino. R=4 se descartó porque en un móvil de gama media el escenario más lento tardaba unos 3 s (el límite de la prueba es 2,5 s). Con R=3 tarda unos 1,8 s.
- **El canto del Enjambre** (versiones 0.16.0 a 0.18.0, rama `campanas/enjambre-velo`): la campaña entera, con sus tres sectores, la marea, las colonias, la oscuridad, el latido, sus enemigos, jefes, armas «Colmena», escenarios, el fragmento del Zumbido y la Semilla. Detalle en [campana-enjambre.md](campana-enjambre.md). Adelanta el abordaje propio de esa campaña (la nave colonial infestada).
- **El corazón del Velo** (versiones 0.19.0 a 0.21.0, misma rama): la campaña entera, con las pruebas, la resonancia, la expedición de Venn, sus enemigos, jefes, armas de cristal, escenarios, los dos finales, el fragmento del Reflejo y la Prisma. Detalle en [campana-velo.md](campana-velo.md).
- **Estilo de dibujo, «motor B»** (versión 0.23.0): elegido por Nacho en una prueba con tres versiones (`herramientas/estilo/prueba.html`). El motor (`raster` en `juego/js/gfx.js`) redondea las esquinas de los rectángulos, da volumen a los bordes de rectángulos y polígonos, suaviza las juntas entre piezas y tinta el contorno del lado de la luz. Afecta a todos los dibujos sin redibujarlos. Cuesta un 11 % más de tiempo de carga (3,7 s frente a 3,3 s con la CPU cuatro veces más lenta). Un rectángulo que deba quedar recto lleva `rr:0`. La versión C de la prueba (dibujos rehechos con curvas) queda como referencia por si se quiere más adelante.
- **El Arca** (versiones 0.24.0 a 0.27.0): la última campaña. Plan en [campana-arca.md](campana-arca.md).
- **Cinemáticas y prólogo jugable** (0.28.0 a 0.38.3): ver el punto 1 de arriba.
- **Nombre del juego:** «La Sombra del Leviatán» (0.39.1).
- **Bitácora, legado y escenarios** (0.39.0, 0.41.0 y 0.45.0): la bitácora con todos los enemigos de las campañas, el legado con seis ventajas nuevas y su pantalla rehecha, y los escenarios nuevos de cada campaña. Plan en [plan-bitacora-legado-escenarios.md](plan-bitacora-legado-escenarios.md).
- **Avisos que da tiempo a leer** (0.40.0).
- **Carta del sector rehecha** en todas las campañas (0.42.0 a 0.44.0).
- **Menús de la nave y pantalla de inicio rehechos** (0.47.0 a 0.48.0).
- **Redibujado de personajes** (0.49.0 a 0.53.2): capitanes, tripulantes, enemigos a pie, personas de las campañas y criaturas. Lo que falta, en [redibujado-pendiente.md](redibujado-pendiente.md).

## Más adelante, sin fecha
- **Equilibrio:** probar jugando la vida y el daño de los enemigos y jefes nuevos de la ruta del Leviatán, del Enjambre, del Velo y del Arca (también la marea, la defensa de colonias, el radio de luz de las Galerías y la resonancia). Ahora son una primera estimación. El simulador (`CAMPANA=enjambre node pruebas/equilibrio.js 4 1-1-jefe`) ayuda con los combates normales, pero pierde siempre contra los jefes con mecánica (el Pastor y la Colmena Madre, que exigen romper protecciones; el Faro, que solo se hiere de espaldas; el Coro, que exige un orden), así que esos hay que probarlos jugando. Los combates de la fase 3 del Arca tampoco se han probado jugando.
- ~~**Armas «Colmena» en cofres y nidos**~~: hecho en la 0.46.0 para los nidos (30 % al ganar un combate infestado); en cofres se decidió que no.
- ~~**Campaña que falta:** el Arca~~: terminada en la versión 0.27.0. Plan en [campana-arca.md](campana-arca.md).
- **Equilibrio de la nave cazadora del Comprador** (0.45.0): probar jugando sus números.
- ~~**Subir a GitHub**~~: subido a `main` el 21-12-2026 con la versión 0.54.0, sin pasar `npm run pruebas` (el usuario pidió subir sin pasarlas). ~~Queda pasar `npm run pruebas` y arreglar lo que salga.~~ Hecho el 21-12-2026 (versión 0.54.4): pasan las 62. Las pruebas se pusieron al día con la ficha de «Nuevo enemigo» (la cierran como el jugador y repiten el paso que se come) y con las pantallas rehechas; de paso se arregló la lentitud del mapa sin tarjeta gráfica y un hueco de la Colmena Madre (se la podía herir mientras entraba en escena).
- **Herramientas de arte** (pxl, vex, kiln, loom, chirp) instaladas fuera del juego; de momento solo se usa chirp, para el sonido de las películas (`herramientas/sonido-cine/`). Para pasar los sonidos a MP3 se instaló el paquete de Python `lameenc`.

## Redibujado de personajes: lo que queda
Detalle en [redibujado-pendiente.md](redibujado-pendiente.md).
- Ver los jefes en combate (el bruto, el escudero, el granadero, Ojo Rojo y los jefes y lugartenientes de campaña solo se han visto como sprites sueltos).
- ~~Que el usuario revise las decisiones de la tanda 0.53.0 que se tomaron sin preguntar~~: se quedan como están (26-12-2026).
- ~~Sombreros de la taquilla~~: hechos en la 0.72.0. Tres para todos y uno a medida de cada capitán (`SOMBREROS`, `js/cosmeticos.js`).
- Limpieza de código: que el tirador de la tripulación (`TRIP_TIR2`) salga del pirata base (`PIR2`) y borrar los dibujos antiguos cuando nada los use.
- Fuera del plan por decisión del usuario: drones, naves y estructuras de jefe.

## Reglas de trabajo que siguen en pie
- Antes de empezar cualquier trabajo, se explica el plan y se espera a que se valide.
- Cada mecánica o enemigo nuevo se explica jugando, con un **aviso gritado**: un bocadillo de la tripulación en el momento justo. Nada de pantallas de instrucciones. El sistema está en `juego/js/enemigos.js` (`grito`, `avisosCombate`).
- Se trabaja por fases. En cada fase se sube la versión con `node herramientas/version.js` y se hace commit local. Las pruebas (`npm run pruebas`) se pasan solo cuando se pide subir a GitHub, y se sube solo cuando se pide.
