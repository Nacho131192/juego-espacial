# Campaña del Arca · Plan

**Estado:** plan validado (17-12-2026); las decisiones están en «Decisiones de Nacho». Todavía no hay nada construido. Fase 0 hecha: catálogo en `herramientas/arca/` y elección de Nacho abajo («Fase 0 · catálogo de diseños»). Lo siguiente es la fase 1.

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

## Queda para quien lo construya

- Los números: vidas, daños, cuántas cargas de la llave, cada cuántos saltos giran los anillos.
- Los textos de escenas, eventos y avisos, con el tono de las otras campañas.
- Comprobar en el código qué guarda hoy el legado de cada campaña antes de escribir la continuidad.
