# Campaña del Arca · Plan

**Estado:** campaña completa (versión 0.27.0). Fases 0 a 3 hechas: los tres sectores, el final ante la puerta (cruzar o sellar), los epílogos de los ocho capitanes, la nave Arca y los trofeos. Falta probar jugando los números de los combates finales.

Este documento es la referencia de la campaña. La historia general está en [historia.md](historia.md) (§4.5) y este plan debe respetarla. El modelo de trabajo es el de las otras campañas ([Leviatán](campana-leviatan.md), [Enjambre](campana-enjambre.md), [Velo](campana-velo.md)): la base de varias campañas ya existe (`juego/js/campanas.js`).

Lo que pone **(propuesta)** es una decisión mía sin confirmar. Las ocho preguntas abiertas ya están decididas (ver «Decisiones de Nacho», al final).

---

## Por qué y para qué

- Cerrar el arco: los tres fragmentos (Zumbido, Reflejo y Eco) completan la llave, la cara **Dorada** de la carta se enciende y el capitán llega a la puerta.
- Que sea la campaña del **pago**: todo lo que hiciste en las otras tres cuenta aquí. Los colonos que salvaste, el final del Velo y los rivales que dejaste con vida vuelven.
- **Que se sienta distinta.** El Leviatán es un viaje con aliados. El Enjambre es una carrera contra la marea. El Velo es un examen. El Arca es una **convergencia**: todos los que querían la carta llegan a la vez, y tú tienes por fin la llave entera.
- **Anti-objetivo:** un final que explique demasiado. historia.md §9 manda: no se dice de qué huyeron los precursores ni qué hay tras el Arca.

## Decisiones tomadas (propuestas)

| Tema | Propuesta |
|---|---|
| Requisito | Los tres fragmentos en `LEG.fragmentos`. Hasta entonces, la cara Dorada sale como luz dormida. |
| Longitud | **3 sectores**: la Antesala, los Anillos y el Corazón del Arca. |
| Mecánica propia | **La llave**: con los tres fragmentos, la carta tiene un poder en combate y abre puertas en el mapa. |
| Perseguidores | Uno distinto en cada sector, y en el tercero, todos a la vez: la **Armada de Hask**, **Ojo Rojo** reconstruido y los **cazadores del Comprador**. |
| Jefe final | **El Guardián del Arca**, en dos combates. **Hask**, con tecnología precursora, es el lugarteniente del sector 3: cae, pero no muere. |
| Final | La puerta se abre. El capitán decide si cruza o la vuelve a sellar. En los dos casos, la pantalla no enseña qué hay al otro lado. |
| Recompensas | La nave **Arca precursora**, los cazas precursores, trofeos del Arca y un epílogo por capitán. |
| Forma de trabajo | La de siempre: fases con pruebas, versión y commit; catálogo de diseños antes de implementar; avisos gritados para todo lo nuevo. |

---

## Historia

- **Premisa:** más allá del cementerio de los leviatanes está el Arca, sellada. Con los tres fragmentos, la carta deja de ser un mapa y vuelve a ser lo que era: **una llave entera**. Al encenderse, canta tan fuerte que la oye toda la Frontera, y todos los que la buscaban acuden a la vez.
- **Los rivales que convergen:**
  - **El almirante Hask** llega con la flota y con tecnología precursora que le ha dado «alguien de arriba» (gancho 5). Quiere la puerta para la Armada.
  - **Ojo Rojo**, reconstruido por el Comprador, vuelve como cazador de fragmentos (ya salió en el Leviatán).
  - **Los cazadores del Comprador.** Nunca se ve al Comprador; solo se le oye por un comunicador, y sus naves llevan su marca: dos puntos de luz dorada.
- **Escenas** (prefijo `arc_`): al zarpar, una por cada lugarteniente y jefe, y el final.
- **Lo que resuelve:** el «tesoro del Leviatán» es una **puerta**, y los precursores la cruzaron.
- **Lo que deja abierto:** de qué huían, qué hay al otro lado, las dos caras agrietadas de la carta y el Comprador (el villano para después del Arca).
- **Reglas que respeta** (historia.md §9): Hask, Ojo Rojo y el Comprador no mueren; los precursores no tienen nombre; no se ve la cara del Comprador; las caras agrietadas no se explican.

### Lo que hiciste cuenta (continuidad)
El Arca lee el legado y cambia según lo que hiciste. **(Propuesta)** Cada cosa da una ayuda concreta, no solo una línea de texto:

| Lo que hiciste | Dónde se guarda | Qué cambia en el Arca |
|---|---|---|
| Salvaste colonos en el Enjambre | Hay que guardarlo: hoy solo se guarda `LEG.entregados` (los que entregaste) | Una nave de colonos te espera en la Antesala con suministros. Si **entregaste** colonos, la Armada lo usa contra ti en una escena. |
| Final cálido del Velo | `LEG.finales.velo` | Los cristales del Velo te acompañan: en el Corazón, una cerradura ya está medio abierta. |
| Final frío del Velo | `LEG.finales.velo` | El Archivero no te ayuda; una línea suya en el final. |
| Cantores aliados en el Leviatán | Hay que comprobar si se guarda; si no, añadirlo | Su nave hospital aparece una vez en el sector 2 y cura. |
| Arco de capitán cerrado (maestría 5) | `LEG.arcos[id].fin` | **Epílogo de ese capitán** en el final, según lo que eligió (cierra el gancho 9). |
| Zhe recuperó la voz | `LEG.arcos.zhe.voz` | Con Zhe, habla en el final. |
| Varo | Su arco y el Velo | Con Varo, la puerta lo **reconoce**: «otra vez». No se explica más. |

---

## La llave (mecánica propia)

Es lo que hace distinta a esta campaña. Con los tres fragmentos, la carta funciona de dos maneras:

**1. En el mapa: puertas precursoras.** Algunas rutas están cerradas con una puerta marcada con uno de los tres fragmentos. Abrirla gasta una **carga de la llave**. Ganas cargas al ganar combates de élite y en algunos eventos, y llevas tres como máximo. Las rutas con puerta son atajos o llevan a botín precursor. Nunca son obligatorias, salvo las tres cerraduras del sector 3.

**2. En combate: el pulso de la llave (propuesta).** Una barra se llena al causar daño. Llena, la carta suelta un pulso con un efecto de cada fragmento a la vez:
- **Zumbido:** los bichos del Enjambre que haya en la sala se vuelven contra los demás durante unos segundos.
- **Reflejo:** un escudo breve que devuelve las balas.
- **Eco:** una onda que frena a todos los enemigos.

Se lanza con un botón propio, que también sale en el móvil (decidido).

**La dificultad:** la regla general sube un 15 % la vida de los enemigos por cada fragmento que llevas. Aquí siempre llevas los tres, así que sería +45 % fijo. **(Propuesta)** El Arca no aplica esa regla y tiene su propia escala, como cualquier campaña final.

---

## Estructura: 3 sectores

| Sector | Ambiente | Perseguidor | Lugarteniente | Jefe | Mecánica del mapa |
|---|---|---|---|---|---|
| **1 · La Antesala** | Más allá del cementerio: ruinas precursoras de obsidiana y oro, y la flota de la Armada bloqueando el paso | **La Armada de Hask** | **El Heraldo** (propuesta): un autómata precursor que despierta al oír la llave | **La nave insignia de Hask** (espacio). Hask huye cuando pierde. | **El bloqueo:** controles de la Armada en el mapa. En cada uno puedes pagar, luchar o abrirte paso con una carga de la llave. |
| **2 · Los Anillos** | Anillos gigantes que giran alrededor del Arca, con estaciones precursoras en su interior | **Ojo Rojo** y sus piratas | **Ojo Rojo reconstruido**, con piezas precursoras nuevas | **El Cazador del Comprador** (propuesta): el mejor de sus agentes, con el Comprador al comunicador | **Los anillos giran:** cada dos saltos cambian algunas conexiones del mapa. Se ve un salto antes, porque el anillo empieza a brillar. |
| **3 · El Corazón del Arca** | Dentro: salas doradas, glifos que se encienden y la puerta al fondo | **Todos a la vez** (la amenaza sube más rápido) | **Hask** con armadura precursora (tierra). Herido, se retira. | **El Guardián del Arca**, en dos combates: fuera (espacio) y ante la puerta (tierra) | **Las tres cerraduras:** tres destinos, uno por fragmento. Hasta abrir los tres no se llega al jefe. |

**Las cerraduras** son el clímax de la campaña. Cada una es un combate con el eco de su campaña: la de Zumbido, con bichos del Enjambre; la de Reflejo, con guardianes de cristal y una regla de prueba del Velo; la de Eco, con cantos y criaturas del Leviatán. Se reutilizan enemigos que ya existen, y la sala se pinta con el oro del Arca.

---

## El perseguidor

- Uno por sector, con su nombre en el mapa («La Armada de Hask te persigue», «Ojo Rojo te persigue»…).
- En el sector 3 llegan **todos**: la amenaza sube más deprisa y los combates de persecución mezclan facciones. Mientras se pelean entre ellos, te pueden dejar en paz: **(propuesta)** a veces una persecución empieza con dos facciones luchando entre sí.

---

## Enemigos nuevos (diseños para la fase 0)

**Defensas precursoras** (obsidiana, oro y luz dorada; la paleta de la nave Arca):
- **Vigía** (tierra): autómata con un ojo dorado. Apunta, avisa y dispara una ráfaga.
- **Mano** (tierra): un brazo que flota, te agarra y te lanza contra las paredes.
- **Sello** (tierra, fijo): un pilar que protege con un escudo a los enemigos cercanos hasta que lo rompes.
- **Heraldo menor** (espacio): drones dorados en formación.
- **Orbe** (espacio): una mina que abre anillos de luz que hay que esquivar.

**La Armada con tecnología precursora:**
- **Granadero precursor** (tierra): soldado con un guante que lanza ondas.
- **Fragata de luz** (espacio): con un cañón que carga un rayo largo.

**Los cazadores del Comprador** (negro y oro, con su marca de dos puntos de luz):
- **Cazador** (tierra): mercenario con una red dorada que te inmoviliza.
- **Nave cazadora** (espacio): rápida, ataca por parejas.

### Lugartenientes y jefes

| Quién | Dónde | Cómo lucha (propuesta) |
|---|---|---|
| **El Heraldo** | S1, tierra | Abre portales por los que salen vigías. Hay que romper los portales para hacerle daño. |
| **La nave insignia de Hask** | S1, espacio | Andanadas laterales y cazas. Herida, activa un escudo precursor que solo se rompe por detrás. Hask huye. |
| **Ojo Rojo reconstruido** | S2, tierra | El de siempre (garfio, láser, embestida), ahora con un ojo precursor que deja rastros de luz en el suelo. Huye en su cápsula. |
| **El Cazador del Comprador** | S2, espacio | Se vuelve invisible, marca tu nave y llega en picado. El Comprador habla por el comunicador. Al perder, huye. |
| **Hask en armadura precursora** | S3, tierra | Escudo que absorbe y luego devuelve el daño, carga y órdenes a sus soldados. Herido, se retira jurando volver. |
| **El Guardián del Arca (fuera)** | S3, espacio | Una estructura del tamaño de una luna, con anillos que giran y barren la sala. Usa el pulso de la llave contra ti. |
| **El Guardián del Arca (ante la puerta)** | S3, tierra | Tres fases, una por fragmento: Zumbido (enjambres), Reflejo (copias de cristal) y Eco (ondas que empujan). En cada fase solo le hace daño el pulso de la llave del fragmento que toca. |

---

## Armas temáticas

**Armas «Precursoras»**, con sinergia de 2 y de 3 como las otras familias **(propuesta)**:
- **Lanza de luz:** un rayo que atraviesa todo lo que hay en línea.
- **Anillo de glifos:** un anillo que gira a tu alrededor y golpea al entrar en contacto.
- **Cetro de la puerta:** abre un pequeño portal que se traga las balas enemigas durante un instante.
- **Sinergia:** con dos, cada golpe carga más el pulso de la llave; con tres, el pulso dura el doble.
- Como las otras: en las tiendas de la campaña y, tras ganarla, en las de todo el juego.

## Escenarios

- **La Antesala:** ruinas de obsidiana sobre el polvo de huesos del cementerio (tierra) y un espacio con restos de leviatanes y la flota (espacio).
- **Los Anillos:** pasillos curvos de oro gastado con el anillo girando al fondo.
- **El Corazón:** salas doradas con glifos que se encienden y una luz blanca que sale de la puerta.
- **Abordaje propio** (propuesta): la nave insignia de Hask por dentro.
- Tres fondos de espacio y tres músicas nuevas.

## El final

1. Vencido el Guardián, la puerta se abre. Sale una luz blanca y un sonido que la carta reconoce.
2. **La decisión** (propuesta):
   - **Cruzar:** el capitán entra; la pantalla se funde en blanco y el juego no enseña nada más. Se guarda `LEG.finales.arca='cruzar'`.
   - **Sellar:** el capitán vuelve a cerrar la puerta con la llave y se queda la carta, que ya no canta. Se guarda `'sellar'`.
3. **Epílogo del capitán** con el que juegas, según su arco (gancho 9). Si no lo cerraste, un epílogo genérico.
4. **La última línea**, igual en los dos finales: el comunicador se enciende y el Comprador dice una frase. No se le ve. Abre lo que viene después.

En ningún caso se dice qué hay al otro lado ni de qué huían.

## Recompensas

- La **nave Arca precursora**, desbloqueada al ganar la campaña. **(Propuesta)** Rasgo: el pulso de la llave fuera de esta campaña (más débil). Coste: no puede llevar cazas, o algo de igual peso.
- Los **cazas precursores** (Obelisco, Monolito, Astrolabio y Aureola).
- **Trofeos del Arca**: los de siempre y uno por cada rival al que hayas vencido sin que huya antes de tiempo.
- Una **marca** en la pantalla de título: la carta dorada.

---

## Qué se reutiliza y qué hay que hacer

**Se reutiliza:**
- La base de campañas (`CAMP_DATOS`, `ESCENAS`, `GANCHOS`, `ganchoSec`).
- Las rutas que se abren y cierran, del latido de la Colmena (sirve para los anillos que giran).
- Las reglas de prueba del Velo (para la cerradura del Reflejo).
- Los enemigos de las tres campañas (para las cerraduras).
- Ojo Rojo reconstruido (su arte, más las piezas nuevas).
- La corbeta y la flota de la Armada.

**Hay que hacer:**
1. La cara Dorada con su requisito (tres fragmentos).
2. La llave: cargas, puertas en el mapa y el pulso en combate (con su botón en el móvil).
3. Los tres sectores con sus mecánicas: bloqueo, anillos que giran y cerraduras.
4. Los perseguidores por sector y su mezcla en el sector 3.
5. Unos 9 enemigos nuevos, 4 lugartenientes y 2 jefes (con el Guardián en dos combates).
6. Las armas precursoras y su sinergia.
7. Los escenarios, los fondos y la música.
8. La continuidad: leer el legado y guardar lo que hoy no se guarda (colonos salvados y Cantores).
9. El final con su decisión y los epílogos de los ocho capitanes.
10. La nave Arca, los cazas precursores y los trofeos.
11. Pruebas, avisos gritados y documentación.

## Fases

| Fase | Contenido | Resultado |
|---|---|---|
| **0 · Diseño** | Catálogo con dos alternativas de cada enemigo, lugarteniente, jefe e icono de arma, y tres paletas de oro y obsidiana. En `herramientas/arca/`. **Esta vez eliges tú antes de implementar.** | Catálogo elegido |
| **1 · La llave y la Antesala** | Requisito y cara Dorada, la llave (cargas, puertas y pulso), el bloqueo, la Armada como perseguidor, el Heraldo, la nave insignia de Hask y la continuidad del sector 1. Final provisional. | Un sector jugable, con la llave funcionando |
| **2 · Los Anillos** | Anillos que giran, Ojo Rojo como perseguidor, Ojo Rojo reconstruido, el Cazador del Comprador y las armas precursoras. | Dos sectores jugables |
| **3 · El Corazón y el final** | Las tres cerraduras, todos los perseguidores a la vez, Hask en armadura, el Guardián en dos combates, el final con su decisión, los epílogos, la nave Arca, los cazas y los trofeos. | Campaña completa |

La llave va en la fase 1 porque es la pieza nueva y la que más hay que probar jugando.

---

## Fase 3, bloque C en el juego (17-12-2026)
Prueba: «campaña del Arca: el final ante la puerta (cruzar o sellar) y los epílogos».

- **Ante la puerta:** al vencer al Guardián ante la puerta, el coloso se arrodilla y la puerta se abre (`ESCENAS.arc_final`). Con Varo, la puerta lo reconoce: «…Otra vez». Con Zhe, si recuperó la voz, habla. Si el Velo acabó en el final frío, el Archivero dice una línea.
- **La decisión:** una ventana con **Cruzar la puerta** o **Sellarla con la llave**. Se guarda en `P.finalArca` y, al ganar, en `LEG.finales.arca`. Va entre la escena final y la pantalla de victoria gracias a un enganche nuevo de las campañas, `antesFin(cb)` (en `tras`, `pantallas.js`).
- **La animación** (`cinematicaPuerta`): la puerta entre columnas de obsidiana con glifos. Al cruzar, la nave avanza hacia la luz y todo se funde en blanco. Al sellar, las hojas se cierran, las tres gemas de la carta se apagan una a una y todo se funde en negro. Se puede adelantar tocando. El último fotograma se queda de fondo durante el epílogo. Nunca se ve lo que hay al otro lado.
- **El epílogo** (`ESCENAS.arc_epilogo`): una frase de introducción según el final (con «cruzar», la última entrada del diario antes de entrar; con «sellar», días después), el texto del capitán y la última frase del Comprador, igual en los dos finales: «Yo también estuve delante de esa puerta, hace mucho. Algún día te contaré qué elegí».
- **Los 17 epílogos** (`EPILOGOS`): dos por capitán, según lo que eligió en su arco (`LEG.arcos[id].fin`), y uno genérico si no lo cerró. Zhe lo escribe en su pizarra si no recuperó la voz.
- **La pantalla de victoria** dice el final elegido: «Cruzas la puerta» o «La puerta, sellada».
- **Trofeos:** los cinco de siempre más uno por cada rival vencido sin huir del combate: la nave insignia de Hask, Ojo Rojo, el Cazador del Comprador y Hask con armadura (`P.rivalesArca`). Al vencer a cada uno sale un aviso.
- **La nave Arca** (`arcap`; boceto B2 de `herramientas/arca/nave.html`): obsidiana y oro, con la luz de la puerta entre sus dos puntas. Casco 4, Bodega 2, Hangar 0, Velocidad 3 y Armas 4. Se compra tras ganar el Arca por 300 de renombre y 15 trofeos del Arca. **Rasgo:** lleva el pulso de la llave a cualquier campaña, más débil (se carga a la mitad de ritmo y sus efectos duran la mitad; dentro del Arca es el normal), con aviso gritado en el primer combate. **Coste:** no tiene hangar, así que empieza sin cazas y la pestaña del hangar lo dice.
- **El título:** quien ha ganado el Arca ve la carta dorada bajo el rótulo, con el final que eligió. La cara dorada ya no pone «en construcción».
- **La riña de facciones (arreglo de la 0.27.1):** cada disparo de la riña quitaba 6 de daño fijo, así que los cazadores del Comprador (29 de vida) arrasaban a los cazas de la Armada o de los piratas (22) en unos 2 s y la riña casi no se veía. Ahora cada disparo quita un 5 % de la vida máxima del blanco (`RINA_DANO`): la riña dura sus 7 s, ningún bando gana siempre y suelen quedar uno o dos de cada uno.
- **Pendiente:** probar jugando los combates de Hask y del Guardián (ver [seguir-aqui.md](seguir-aqui.md)). Los cazas precursores ya estaban en el juego desde la fase 1.

## Fase 3, bloque B en el juego (17-12-2026)
Prueba: «campaña del Arca: Hask con armadura y el Guardián en dos combates».

- **Hask con armadura precursora** (lugarteniente, en tierra; la exoarmadura B del catálogo, con el visor cian). Cada 5 a 7,5 s levanta un escudo 2,6 s: no recibe daño, pero lo guarda todo y al apagarlo lo devuelve en una onda (más fuerte cuanto más le hayas disparado, hasta el doble; con mucho daño, dos ondas). Carga en línea (la línea se ve 0,8 s antes), dispara en abanico y llama a dos soldados («¡A mí la guardia!»). Herido, todo más rápido. Al perder se retira, herido; no muere. Da una carga de la llave.
- **El Guardián, fuera** (jefe, en el espacio; la luna de anillos). Suelta anillos de oro que se abren desde él, giran y barren la sala: golpean y empujan salvo si pasas por el hueco (dos huecos; herido, uno solo y más estrecho). Usa la llave contra ti: brilla 1,4 s con los tres colores y suelta una onda que te frena 3 s y te quita la mitad de la carga del pulso (se cruza con la embestida). Ráfagas en círculo y drones precursores.
- **El Guardián, ante la puerta** (segundo combate, sin volver a la carta; el coloso de la máscara). Tres fases por su vida: **Zumbido** (bichos y zánganos), **Reflejo** (copias de cristal que disparan) y **Eco** (ondas cian que empujan). Las balas solo le hacen un 20 %; el pulso de la llave le abre la máscara 6 s y entonces recibe el doble. La puerta, detrás, carga la llave sola poco a poco (5 % por segundo), así que siempre hay pulso. La máscara brilla en el color de la fase y en blanco cuando está abierta.
- **Escenas:** Hask antes de su combate, el Guardián al llegar y el coloso antes del segundo combate («Tres. Siempre tres. Demuéstralo»). El final sigue provisional hasta el bloque C.
- **Números** (primera estimación): Hask 900 de vida, el Guardián de fuera 1100 y el de la puerta 700 (por la escala del sector, ×1,8).

**Simulador** (equipo de sector 3): combates normales 4/4 (la emboscada de dos facciones, 3/4), Hask 6/6 acabando con un 28 % de vida, el Guardián de fuera 3/6 (cuando pierdes le queda un 15 %; se dejó en 1100 de vida, entre las dos pruebas). El simulador no juega el segundo combate del Guardián ni usa el pulso: hay que probarlo jugando.

## Fase 3, bloque A en el juego (17-12-2026)
La fase 3 va en tres bloques: **A**, el Corazón en la carta; **B**, los combates finales; **C**, el final y las recompensas. Se hacen el A y el B seguidos y se para antes del C para probar los combates jugando (decisión de Nacho). Prueba: «campaña del Arca: el Corazón, sus tres cerraduras y todos a la vez».

- **Las tres cerraduras:** tres columnas de la carta son cerraduras, una por fragmento (Zumbido en la columna 2, Reflejo en la 3 o la 4, la que no tenga estación, y Eco en la 5). Todos los destinos de esa columna son la cerradura de su fragmento, así que pases por donde pases abres una de cada. Ningún atajo se salta una columna de cerraduras. La ruta al jefe sale cerrada (línea de oro con una cerradura y las gemas que ya has abierto) hasta que estén las tres. En la carta pone «Cerraduras · N de 3».
  - **Zumbido:** combate en tierra con bichos del Enjambre (el pulso los deja quietos el doble).
  - **Reflejo:** una regla de prueba del Velo al azar (sin disparar, los espejos o el orden) con guardianes de cristal. Si no se cumple, la cerradura no se abre (−5 % de casco) y se puede repetir con otra regla.
  - **Eco:** combate en el espacio con peces y pólipos del Leviatán; la cerradura canta y suelta ondas cian que empujan.
  - Cada cerradura abierta enciende su gema y da una carga de la llave.
- **Continuidad:** con el final cálido del Velo, la cerradura del Reflejo sale medio abierta: sin regla, solo un combate corto.
- **Todos a la vez:** el perseguidor es «Todos». La persecución sube un 50 % más por salto. Cada emboscada mezcla dos facciones (la Armada, los piratas de Ojo Rojo y los cazadores del Comprador) y, una de cada tres veces más o menos, empieza con las dos peleándose: no te hacen caso durante 7 s o hasta que te acercas. Lo que se hacen entre ellas no carga tu pulso.
- **Hask espera** en la penúltima columna (el lugarteniente).
- **Puertas precursoras** también en este sector; no hay controles ni anillos que giran.
- **Escenarios:** las salas doradas del Corazón (losas de oro con glifos, columnas de obsidiana y la luz blanca de la puerta) y el interior del Arca en el espacio (estilo 16); música propia.

## Fase 2 en el juego (17-12-2026)
También en `juego/js/arca.js`. Pruebas: «campaña del Arca: los Anillos giran y los Cantores ayudan» y «campaña del Arca: Ojo Rojo, el Cazador y las armas precursoras».

- **Los anillos giran:** en el salto 1 de cada dos, hasta tres rutas por delante empiezan a brillar en oro; en el siguiente salto cambian de destino a otro de la misma columna. Nunca giran las puertas, los atajos ni las rutas que salen del destino donde estás, y ningún destino se queda sin salida.
- **La llave sigue:** puertas precursoras también en este sector. No hay controles de la Armada.
- **Perseguidor:** Ojo Rojo y sus piratas (en el mapa, «Ojo Rojo te persigue»).
- **Enemigos:** el cazador del Comprador (lanza una red dorada que te frena 1,6 s) y la nave cazadora (pasadas rápidas por los lados).
- **Lugarteniente, Ojo Rojo con piezas precursoras:** el de siempre (garfio, láser, embestidas) y su ojo nuevo deja rastros de luz que queman al pisarlos. Huye en su cápsula.
- **Jefe, el Cazador del Comprador:** a la vista dispara en abanico; luego se vuelve invisible (no recibe daño), marca tu posición con un círculo y cae en picado donde estabas. Suelta naves cazadoras. Herido, el Comprador habla por el comunicador («No lo mates. Lo quiero entero»). Al perder, huye.
- **Armas precursoras:** lanza de luz (atraviesa a todos los de la línea), anillo de glifos (gira a tu alrededor y golpea) y cetro de la puerta (abre un portal que se traga las balas). Sinergia: con dos, en el Arca el pulso se carga un 50 % más rápido; con tres, dura el doble. Salen en las tiendas de la campaña (una por tienda) y, tras ganarla, en las de todo el juego.
- **Los Cantores:** si en el Leviatán acabaste con la confianza de la Orden en 30 o más (`LEG.ordenMax`, se guarda desde la versión 0.22.0), en el primer salto del sector una nave hospital repara un 35 % del casco y cura a la tripulación.
- **Escenas:** Ojo Rojo presume de su ojo nuevo; el Comprador deja caer «más lejos que la última vez», la primera pista del portador que sigue vivo (decisión 4).
- **Escenarios:** el interior de los anillos (bandas curvas de oro gastado con glifos) y su espacio (estilo 15, arcos de oro enormes); música propia.
- **Final provisional:** al vencer al Cazador, una escena dice que la campaña sigue en el sector 3.

**Simulador** (equipo de sector 2): dentro de los anillos 4/4, estación precursora 3/4, restos 2/4, emboscada 3/4, Ojo Rojo 4/4 y el Cazador 0/4 (le queda una cuarta parte: el piloto automático no sale del círculo). Se bajaron la nave cazadora y las fragatas piratas porque el simulador perdía todos los combates en el espacio.

## Fase 1 en el juego (17-12-2026)
Todo vive en `juego/js/arca.js`. Pruebas: las que empiezan por «campaña del Arca» en `pruebas/ejecutar.js`.

- **La cara dorada:** se enciende con los tres fragmentos (`LEG.fragmentos`); con menos sale «Sellada · N de 3 fragmentos». En el menú pone «en construcción» hasta que estén los tres sectores.
- **La llave en el mapa:** empiezas con una carga y llevas tres como máximo. Ganas una al vencer al lugarteniente y otra al abrirte paso a cañonazos en un control. Las cargas se ven arriba a la derecha de la carta.
- **Puertas precursoras:** tres rutas por sector, cada una con la marca de un fragmento. Se ven como una línea de oro discontinua con un anillo cerrado. Al pulsar el destino de detrás, se ofrece abrirla con una carga. Nunca es la única salida de un destino. Detrás hay un cofre precursor (créditos y un artefacto).
- **Controles de la Armada:** dos o tres por sector. Se puede pagar el peaje, abrirse paso a cañonazos (gana una carga) o pasar con la llave (gasta una carga y baja la persecución un 8 %).
- **El pulso de la llave:** botón dorado encima del de la habilidad, o tecla Q. La barra se llena al hacer daño (160 de daño, estimación). Llena, el pulso hace tres cosas a la vez: el **Zumbido** aturde a los enemigos cercanos (2,5 s; los bichos del Enjambre, 5 s), el **Reflejo** pone un escudo de 3 s que devuelve las balas y el **Eco** frena a todos los enemigos (4 s; a los jefes, 2,5 s). Solo existe en esta campaña.
- **Perseguidor:** la Armada de Hask, con cazas y fragatas de luz.
- **Enemigos:** vigía (apunta con una línea dorada y dispara una ráfaga), garra (te agarra y te lanza), sello (protege a los cercanos, que solo reciben un cuarto del daño, hasta que lo rompes), granadero precursor (ondas de anillos que empujan), heraldo menor (dron que rodea y dispara), orbe (mina que abre anillos de luz) y fragata de luz (carga un rayo largo). Cada uno con su aviso gritado.
- **Lugarteniente, el Heraldo:** abre tres portales de los que salen vigías. Mientras quede uno, no recibe daño. Rotos todos, queda expuesto 9 s y vuelve a abrir portales.
- **Jefe, la nave insignia de Hask:** andanadas laterales, la lanza de proa (se ve la línea antes del rayo) y cazas. Herida, activa un escudo precursor que solo se rompe por detrás: hay que pasarle por encima. Al perder, Hask huye en una lanzadera.
- **Continuidad:** si salvaste colonos en el Enjambre (`LEG.colonosMax`), en el primer salto una nave de colonos te da combustible, raciones y casco. La escena de entrada cambia si entregaste colonos a la Armada y si el Velo acabó en el final cálido. El Leviatán guarda ya la confianza de la Orden al ganar (`LEG.ordenMax`), para los Cantores del sector 2.
- **Dificultad:** escala propia (`escala` 1,15 / 1,8 / 2,1 y daño base ×1,05), sin el +15 % por fragmento. Se empezó con 1,5 y ×1,3, pero el simulador perdía hasta los combates normales con el equipo inicial; también se suavizaron la garra (no encadena agarres) y las ondas de los granaderos (una cada 1,5 s).
- **Escenarios:** las ruinas de la Antesala (pilares de obsidiana con glifos y costillas de leviatán) y el espacio ante el Arca (estilo 14, con el arco dorado del Arca al fondo); música propia.
- **Cazas precursores:** pasados a obsidiana y oro, como pidió Nacho. La nave Arca sigue en bronce y cian; se decidirá en la fase 3, cuando se pueda ganar.
- **Final provisional:** al vencer a la nave insignia, una escena dice que la campaña sigue en el sector 2.

**Números:** todo es una primera estimación: vidas, daños, la carga del pulso, las cargas de la llave y los peajes.

**Simulador** (`CAMPANA=arca node pruebas/equilibrio.js`, equipo inicial, sector 1): mercante 6/6, ruinas (planeta) 4/6, pecio 4/4, emboscada 2/4, base 0 a 1 de cada 3 (la de Ojo Rojo, 1 o 2 de cada 4: es el combate más largo), el Heraldo 0/4 y la nave insignia 0/4. Los dos jefes tienen mecánica (portales y escudo por detrás) que el piloto automático no sabe resolver, como pasaba con el Faro o el Coro: hay que probarlos jugando.

## Fase 0 · catálogo de diseños (hecha)
El catálogo está en `herramientas/arca/` (`disenos.js` y `catalogo.html`): dos alternativas de cada enemigo, lugarteniente, jefe e icono, y tres paletas. Esta vez la elección es de Nacho, antes de implementar.

### Elección de Nacho (17-12-2026)
Paleta: **obsidiana y oro** (lo precursor es casi negro y la luz también es dorada).

| Diseño | Elegida |
|---|---|
| Vigía | B · torre-ojo flotante |
| Mano | B · garra de anillo |
| Sello | A · pilar de glifos |
| Granadero precursor | B · mochila de anillos |
| Cazador del Comprador | B · capucha y red |
| Heraldo menor | B · anillo dron |
| Orbe | A · esfera de anillos |
| Fragata de luz | A · cañón largo |
| Nave cazadora | B · media luna |
| El Heraldo | B · cuatro brazos |
| La nave insignia de Hask | B · crucero con lanza |
| Ojo Rojo reconstruido | A · ojo precursor |
| El Cazador del Comprador | B · raya negra |
| Hask en armadura precursora | B · exoarmadura de bronce |
| El Guardián del Arca (fuera) | A · luna de anillos |
| El Guardián del Arca (ante la puerta) | A · coloso de la máscara |
| Lanza de luz | B · bastón de anillos |
| Anillo de glifos | A · anillo grabado |
| Cetro de la puerta | A · cetro con portal |
| Mapa: puerta precursora | B · anillo cerrado |
| Mapa: control de la Armada | B · corbeta de guardia |
| Mapa: cerradura | B · tres ranuras |

**Ojo con la paleta:** con obsidiana y oro, la luz precursora es dorada, no cian. En las cerraduras y en el coloso, las gemas de los fragmentos (verde, azul y cian) tienen que mantener su color, porque identifican cada fragmento. En el catálogo, la del Eco sale dorada con esta paleta (usa la luz precursora); en el juego se le fija el cian. La nave Arca y los cazas precursores ya existentes son de bronce y cian; en la fase 1 se decide si se pasan a esta paleta.

## Decisiones de Nacho (17-12-2026)

| # | Pregunta | Decisión |
|---|---|---|
| 1 | Jefe final | **El Guardián del Arca**, en dos combates. Hask es el lugarteniente del sector 3 y no muere. |
| 2 | El pulso de la llave | **Con un botón propio** (en el móvil, al lado del de embestida). |
| 3 | El final | **Con decisión:** cruzar o sellar. No se ve qué hay al otro lado. |
| 4 | El portador que sigue vivo | **Solo insinuado:** la frase final del Comprador deja caer algo que solo sabría un portador anterior. No se confirma. |
| 5 | El leviatán que falta | **Se guarda para después.** No sale en el Arca. |
| 6 | Dificultad | **Escala propia**, sin el +45 % por fragmentos. |
| 7 | Epílogos de capitán | **En esta campaña:** 8 capitanes con dos variantes cada uno, más uno genérico. |
| 8 | Nombres | **Se quedan:** el Heraldo, Vigía, Mano, Sello, Orbe y el Cazador del Comprador. |

## Decisiones de Nacho para la fase 3 (17-12-2026)
- **La nave Arca, en obsidiana y oro**, como los cazas precursores. No existía en el juego: se dibuja nueva en el bloque C.
- **Su rasgo:** lleva el pulso de la llave fuera del Arca, más débil (tarda el doble en cargarse y sus efectos duran la mitad). **Su coste:** no tiene hangar, así que no puede llevar cazas.

## Queda para quien lo construya

- Los números: vidas, daños, cuántas cargas de la llave, cada cuántos saltos giran los anillos.
- Los textos de escenas, eventos y avisos, con el tono de las otras campañas.
- Comprobar en el código qué guarda hoy el legado de cada campaña antes de escribir la continuidad.
