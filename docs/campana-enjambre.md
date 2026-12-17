# Campaña del Enjambre · Plan

**Estado:** campaña completa (versión 0.18.0, rama `campanas/enjambre-velo`). Las fases 0 a 3 están hechas: los tres sectores se juegan de principio a fin y el final da el fragmento del Zumbido (ver «Hecho»).

Este documento es la referencia de la campaña. La historia general está en [historia.md](historia.md) (§4.2) y este plan debe respetarla. El modelo de trabajo es el de la [campaña del Leviatán](campana-leviatan.md): la base de varias campañas ya existe (`juego/js/campanas.js`), así que añadir el Enjambre es añadir sus datos, sus enemigos y sus mecánicas.

Lo que pone **(propuesta)** es una decisión tomada al escribir el plan, sin confirmar todavía; se puede cambiar antes de su fase.

---

## Por qué y para qué

- Encender la segunda luz de la carta (la cara del **Zumbido**) y avanzar hacia el Arca: es uno de los tres fragmentos que hacen falta.
- Que se sienta **distinta del Leviatán**. Aquella es un viaje por la migración, con aliados (los Cantores) y un final de liberación. Esta es una **infección que se extiende**: presión, rescates y oscuridad. El jugador debe notar que el tiempo juega en su contra.
- **Anti-objetivo:** que sea «más de lo mismo». Los bichos de siempre (bicho, nodriza, larva, escupidor y excavador) salen en todos los planetas del juego. Si la campaña se apoya en ellos, fracasa aunque funcione. Por eso lleva **enemigos propios** y los de siempre quedan como relleno.

## Decisiones tomadas

| Tema | Decisión |
|---|---|
| Longitud | **3 sectores**, más cortos e intensos que los 4 del Leviatán, que sigue siendo la campaña principal. |
| Perseguidor | **La marea del Enjambre**: no te persigue, crece. Los destinos del mapa se van infestando. |
| Rival humano | **La Armada**, que pone las colonias en cuarentena y quiere quemarlas, contigo dentro. |
| Enemigos | Una familia nueva del Enjambre, para tierra y espacio. Los bichos de siempre solo como relleno. |
| Nombre del sector 1 | «Campos de Ámbar» choca con la capitana Ámbar del Leviatán. Pasa a llamarse **las Colonias Caídas**. |
| Forma de trabajo | Por fases. En cada una: pruebas, versión con `node herramientas/version.js` y commit. Se sube a GitHub solo cuando se pide. |
| Diseños | Antes de implementar, catálogo con varias alternativas de cada enemigo y jefe (fase 0). |
| Avisos | Cada enemigo y mecánica nueva se explica jugando, con un **aviso gritado** (`grito`, en `juego/js/enemigos.js`). |

---

## Historia

- **Premisa:** la muerte de la Reina (primera campaña) despertó a la colmena entera. La carta la atrae como una baliza. La **Colmena Madre** se tragó uno de los fragmentos de la llave: el del Zumbido.
- **Las hermanas:** la Reina lo anunció al morir: *«Si caigo, mis hermanas cantarán más alto»*. Los jefes de los sectores 1 y 2 son **reinas hermanas** suyas.
- **La Armada:** ha declarado la cuarentena de las colonias. Su orden es quemarlo todo, colonos incluidos. Choca contigo en eventos y en el sector 3.
- **Escenas** (prefijo `enj_`): una al zarpar, una por lugarteniente y por jefe, y el final.
- **El final:** al vencer a la Colmena Madre se recupera el fragmento del Zumbido. Se revela **por qué el Enjambre quiere la luz**: la carta es parte de la llave de su jaula (lo crearon los precursores como arma y lo encerraron). Y queda abierto el gancho 6: ***«Hay otra que canta»***. La señal que llamaba a la Colmena Madre no venía de la carta, sino de mucho más lejos.
- **Continuidad:** si el jugador ya tiene algún fragmento, el Enjambre lo «huele» y alguna línea de diálogo cambia (historia.md §2). Hoy solo existe el del Eco (Leviatán), así que se comprueba ese en `LEG.fragmentos`; cuando exista el del Velo, se añade su variante.
- **Reglas que respeta** (historia.md §9): no se explica de qué huyeron los precursores ni qué hay tras el Arca; Hask no muere; la Armada actúa por «órdenes de arriba».

---

## Estructura: 3 sectores

| Sector | Ambiente | Lugarteniente | Jefe | Mecánica nueva |
|---|---|---|---|---|
| **1 · Las Colonias Caídas** | Colonias humanas infestadas: cúpulas rotas, cultivos cubiertos de membrana, luz ámbar y enferma | **El Pastor** (propuesta): un colono infestado enorme que arrastra a otros colonos | **La Reina Hiladora** (propuesta), primera hermana: redes de seda que frenan y atrapan | **Rescates:** colonias con supervivientes que defender |
| **2 · Las Galerías** | Asteroides huecos convertidos en nidos: túneles, ojos que brillan en la oscuridad | **La Reina Zumbadora** (propuesta), segunda hermana: vuela y lanza enjambres | **El Gusano de las Galerías** (propuesta): un excavador colosal que sale del suelo | **Oscuridad:** en los túneles solo se ve un círculo de luz; y **rutas ocultas** en el mapa |
| **3 · La Colmena Madre** | Una colmena viva del tamaño de una luna: paredes que laten, membranas, luz verde | **La comandante de la cuarentena** (propuesta), de la Armada, con su nave incineradora (combate en el espacio) | **La Colmena Madre**, en dos combates: fuera (espacio) y su corazón (tierra) | **El latido:** rutas cerradas por membranas que se abren y se cierran |

### Sector 1 · Las Colonias Caídas
- **Colonias en el mapa** (propuesta: 2 o 3 por sector, sustituyen a parte de los planetas). Al llegar, un combate de **defensa**: aguantar las oleadas hasta que la lanzadera de los colonos despegue (un contador en pantalla).
- **Recompensa de rescatar:** créditos, a veces un tripulante, y **baja la marea**. Se cuentan los colonos salvados, que salen en el final y en un trofeo.
- Si no se defiende una colonia (se pasa de largo o se pierde), **esa colonia se convierte en nido** y la marea sube. **(propuesta)** Como el mapa se cruza por columnas y solo se visita un destino por columna, las colonias van en columnas distintas, y «pasar de largo» es dejar atrás la columna de una colonia sin entrar en ella. No se pueden salvar todas: elegir cuáles es parte de la presión.
- **Eventos de la cuarentena** (propuesta, 2 o 3): la Armada te ordena entregar a los colonos rescatados; puedes obedecer, negarte (combate contra una patrulla) o sobornar.
- **Decidido (16-12-2026): entregar a los colonos los pierde.** Los colonos salvados son un total que puede bajar: si los entregas a la Armada, se restan, y a cambio la Armada te deja en paz un tiempo (no hay eventos de cuarentena en los siguientes saltos). Salvarlos de verdad cuesta enfrentarse a ella o pagar. Lo que cuenta para el final y el trofeo es el total al terminar la campaña (`P.colonos`).
- **Escenario nuevo de tierra:** la colonia (suelo de cultivo, edificios y cúpulas rotas, membrana del Enjambre).

### Sector 2 · Las Galerías
- **Oscuridad** **(propuesta: en todos los combates de tierra del sector 2, también los de la Reina Zumbadora y el Gusano, que tienen partes que brillan)**: solo se ve un círculo de luz alrededor del capitán. Los enemigos se adivinan por sus ojos brillantes y por el sonido. Algunos enemigos huyen de la luz.
- **Rutas ocultas:** parte de las rutas del mapa no se ven hasta que estás al lado (túneles). Abren atajos.
- **Escenario nuevo de tierra:** la galería (roca, túneles, huevos y raíces de colmena).

### Sector 3 · La Colmena Madre
- **El latido:** cada pocos saltos, algunas rutas se cierran con membranas y otras se abren. El mapa obliga a replanificar, como los nodos que se mueven en la Migración del Leviatán.
- **La Armada llega para quemarlo todo:** la comandante de la cuarentena es el lugarteniente (combate en el espacio contra la nave incineradora, que deja llamas en el mapa del combate).
- **La Colmena Madre, en dos combates** (como el Anciano y su corazón):
  1. **Fuera, en el espacio:** la colmena es un asteroide vivo. Fases propuestas: nidos en la superficie que hay que reventar para hacerle daño; enjambres que salen por las bocas; y un latido que empuja.
  2. **Dentro, en tierra:** el corazón, donde está el fragmento. Fases propuestas: crías sin fin, membranas que cierran la sala y un núcleo que solo se puede herir cuando late.
- **Escenario nuevo de tierra:** el interior de la colmena (paredes orgánicas, celdas hexagonales, membranas).

---

## La marea (perseguidor)

- Reutiliza el sistema de persecución de siempre (el porcentaje que sube con cada salto y que, al llegar al máximo, provoca una emboscada). Lo nuevo es cómo se ve y lo que hace en el mapa.
- **En la barra:** «La marea crece». En el aviso al alcanzarte: «¡La marea te ha alcanzado!», con emboscada del Enjambre.
- **Destinos infestados:** cuanto más alta la marea, más destinos del mapa se infestan (se marcan con un icono morado). Un combate en un destino infestado trae más enemigos y un **nido** que hay que destruir; da menos botín. Ganarlo **limpia** el destino y baja la marea.
- **(propuesta) Cómo se guarda:** la infestación queda guardada en cada destino. La marea decide cuántos destinos nuevos se infestan en cada salto, pero aunque baje (por ejemplo, tras una emboscada, cuando el contador vuelve al 35 %), los destinos ya infestados siguen así: solo se limpian ganando allí.
- **(propuesta) Qué se puede infestar:** solo los destinos con combate (abordajes, pecios, planetas y colonias). Estaciones, tiendas y eventos no. En el espacio, el nido es una **colmena flotante**, una variante del saco de esporas que suelta langostas (no cuenta como enemigo nuevo aparte).
- **Lo que la baja:** rescatar colonias (sector 1), limpiar destinos infestados y algunos eventos.
- La persecución por campaña ya es configurable (`perseguidor` en `CAMP_DATOS`): nombre, textos, emboscada.

---

## Enemigos nuevos (diseños por presentar en la fase 0)

Todos con su aviso gritado. Nombres provisionales.

**El Enjambre en tierra:**
- **Zángano:** vuela en grupos y ataca en picado; se le esquiva apartándose a tiempo.
- **Ariete:** escarabajo acorazado que carga de frente. Su caparazón para las balas de frente; tras la carga queda vuelto y vulnerable.
- **Portaesporas:** deja brotes en el suelo. Si no se destruyen a tiempo, se abren en larvas.
- **Colono infestado:** un humano cubierto de membrana; lento, y al caer suelta larvas. Sin sangre ni gore: es una silueta con caparazón.
- **Tejedora:** lanza redes que frenan; dentro de una red no se puede embestir.
- **Nido:** estructura fija que genera bichos hasta que se destruye. Sale en los destinos infestados.

**El Enjambre en el espacio:**
- **Langosta:** caza del Enjambre, rápido, en bandadas.
- **Saco de esporas:** una mina viva que deriva hacia tu nave y revienta en una nube que frena.

**La Armada de la cuarentena:** reutiliza las naves y soldados de la Armada que ya hay, con la **nave incineradora** como pieza nueva.

**Jefes y lugartenientes por diseñar:** el Pastor, la Reina Hiladora, la Reina Zumbadora, el Gusano de las Galerías, la comandante de la cuarentena (y su incineradora) y la Colmena Madre (fuera y dentro).

---

## Armas temáticas

Tres armas del capitán hechas con restos del Enjambre, con una **etiqueta nueva, «Colmena»**, y su sinergia (las armas y sinergias están en `ARMAS`, `ETIQ` y `SINERGIAS`, en `juego/js/datos.js`; las nuevas, en un archivo propio como `armas2.js`). Nombres y números provisionales.

| Arma | Qué hace | Etiquetas |
|---|---|---|
| **Lanzalarvas** | Dispara larvas domesticadas que persiguen al enemigo más cercano y lo muerden unos segundos antes de morir. | Colmena |
| **Aguijón de reina** | Estoque: una estocada larga que envenena y salta a un segundo enemigo cercano. | Colmena, Filo |
| **Mortero de esporas** | Una bola que revienta en una nube: frena y envenena a lo que queda dentro. | Colmena, Explosivo |

- **Sinergia «Colmena»:** con 2 armas, el veneno dura el doble; con 3, los enemigos envenenados sueltan al morir una larva aliada que muerde a otro.
- **Cómo se consiguen (propuesta):** durante la campaña salen en cofres, en el botín de los nidos y en las tiendas de las colonias. Al ganarla, pasan a las tiendas de todo el juego.
- Cada arma lleva su icono y su aviso de la primera vez que se coge.

## Escenarios

| Dónde | Escenario | Cómo es |
|---|---|---|
| Tierra, sector 1 | **La colonia** | Campos de cultivo cubiertos de membrana, cúpulas rotas, tractores volcados, luz ámbar enferma. |
| Tierra, sector 2 | **La galería** | Túneles de roca, raíces de colmena, huevos en las paredes; oscuro (ver «Oscuridad»). |
| Tierra, sector 3 | **El interior de la colmena** | Paredes que laten, celdas hexagonales, membranas que se abren y se cierran. |
| Abordaje | **La nave colonial infestada** | Interior de nave con capullos, membrana en las puertas y luces de emergencia. Sustituye a los interiores de siempre en los abordajes de esta campaña (adelanta el pendiente «abordajes nuevos» de pendientes.md). |
| Espacio | **3 fondos** | Colonias en órbita con humo y cuarentena (balizas rojas de la Armada); el cinturón de asteroides huecos; la colmena del tamaño de una luna. |

Los escenarios de tierra son nuevos tipos para el generador de `juego/js/escenarios.js`, como el `hueso` del Leviatán.

## Recompensas

- **Trofeos propios** de la campaña (`LEG.trofeos.enjambre`), con uno por colonos salvados.
- **La nave Semilla del Enjambre**, que se compra con renombre y trofeos del Enjambre, solo después de ganar la campaña (como la Ballena del vacío). Su diseño tiene tres alternativas en `herramientas/naves/disenos.js`; la elegida por defecto en el código es la B (`NUEVAS.semilla=VAR.semilla_b`). Se confirma en la fase 0. **Rasgo** (propuesta): el casco se regenera poco a poco entre combates, como algo vivo.
- **Los cazas del Enjambre:** Aguijón, Caparazón, Vaina y Medusa, ya hechos en `juego/js/cazas.js`.
- **El fragmento del Zumbido**, en `LEG.fragmentos`. Cuenta para encender el Arca y sube la dificultad de las demás campañas (`P.fragIni`, ya existe).
- La cara del Zumbido se enciende en la carta (`CAMPANAS` en `juego/js/estado.js`, ya existe dormida).

---

## Qué se reutiliza y qué hay que hacer

**Se reutiliza:** la base de varias campañas, el mapa y su generación, los tres modos de combate, la persecución, los eventos y estaciones, los avisos gritados, el legado y los trofeos por campaña, la dificultad por fragmentos, las naves y soldados de la Armada, los cazas del Enjambre y los bichos de siempre como relleno.

**Hay que hacer:**
1. La entrada `enjambre` en `CAMP_DATOS` y encender su cara.
2. La marea: destinos infestados en el mapa, nidos y limpieza.
3. Las colonias y su combate de defensa con lanzadera (sector 1).
4. La oscuridad en combate y las rutas ocultas (sector 2).
5. El latido del mapa (sector 3).
6. 8 enemigos nuevos y la nave incineradora.
7. 2 lugartenientes de tierra, 1 de espacio, 2 jefes y la Colmena Madre en dos combates.
8. 3 escenarios de tierra nuevos (colonia, galería, interior de la colmena), el interior de abordaje de la nave colonial infestada y 3 fondos de espacio.
9. Las 3 armas temáticas, la etiqueta «Colmena» y su sinergia.
10. La música de los tres sectores.
11. Eventos propios (cuarentena, colonos, Enjambre), escenas `enj_` y retratos (las reinas, la comandante).
12. La Semilla del Enjambre en el astillero.
13. Documentación: este plan al día y historia.md (cambiar «Campos de Ámbar», y marcar el Leviatán como hecho, que sigue como «Reservado»).

---

## Fases

| Fase | Contenido | Resultado |
|---|---|---|
| **0 · Diseño** | Catálogo con 2 o 3 alternativas de cada enemigo, lugarteniente y jefe, iconos de las armas, paleta del Enjambre y elección de la Semilla. En `herramientas/enjambre/`, como el del Leviatán. | Catálogo elegido |
| **1 · Sector 1** | Entrada de la campaña, la marea, las Colonias Caídas, rescates, cuarentena, enemigos de tierra, la colonia y la nave colonial infestada, el Pastor y la Reina Hiladora, lanzalarvas y aguijón de reina. Final provisional. | La campaña se puede jugar (un sector) |
| **2 · Sector 2** | Las Galerías, oscuridad, rutas ocultas, langostas y sacos de esporas, la galería, la Reina Zumbadora y el Gusano, mortero de esporas y la sinergia «Colmena». | Dos sectores jugables |
| **3 · Sector 3 y final** | La Colmena Madre, el latido, la comandante de la cuarentena, la Colmena Madre en dos combates, escenas finales, fragmento, Semilla y trofeos. | Campaña completa |

Cada fase termina con las pruebas (`npm run pruebas`), versión subida y commit. Las pruebas nuevas siguen el modelo de las del Leviatán en `pruebas/ejecutar.js`: cada sector se juega entero y cada jefe hace lo suyo.

---

## Queda para quien lo construya
- Números: vidas, daños, cuántos saltos entre latidos, cuánto baja la marea cada rescate. Primera estimación y luego `node pruebas/equilibrio.js`.
- Textos de escenas, eventos y avisos, con el tono de los del Leviatán.
- Detalles de cada fase de los jefes, una vez elegidos sus diseños.

## Hecho (17-12-2026)
Todo vive en `juego/js/enjambre.js`, con enganches genéricos nuevos en los motores (`GANCHOS`, `ganchoSec`, `ARMA_TIPOS`, `PLA_EXTRA`, `CUB_EXTRA`, `ESP_EXTRA`, `MARCAS_MAPA`, `ICONOS_EXTRA`; ver `juego/js/campanas.js`). Pruebas: las que empiezan por «campaña del Enjambre» en `pruebas/ejecutar.js`.

- **La marea:** con cada salto infesta `⌊marea/25⌋` destinos por delante (abordajes, pecios, planetas, bases y colonias; nunca el inicio, el jefe ni una estación). Un combate infestado trae un nido (en tierra) o una colmena flotante (en el espacio), un 40 % más de enemigos y un 60 % del botín; ganarlo lo limpia y baja la marea 12 puntos. Se guarda con la partida.
- **Sector 1 · las Colonias Caídas:** dos o tres colonias, cada una en una columna. Defensa de 45 s hasta que despega la lanzadera (cuenta atrás en pantalla y sobre la lanzadera); rescatar da 4 a 8 colonos, créditos, a veces un tripulante, y baja la marea 10. Dejar una atrás la convierte en nido (+8 de marea). Tres eventos de cuarentena: entregar a los colonos (los pierde todos y da 3 saltos sin cuarentena), negarse (combate contra una patrulla) o sobornar (60 CR). Lugarteniente: el Pastor (su rebaño de colonos lo protege; herido, te los lanza). Jefa: la Reina Hiladora (redes en abanico, telaraña que cierra media sala, crías que bajan del techo).
- **Sector 2 · las Galerías:** combates de tierra a oscuras (círculo de luz de 90; se ven los ojos de los bichos, los jefes, las redes, los picados, las cargas y el aviso del Gusano). Una de cada tres rutas fuera del camino seguro es un túnel oculto que solo se ve desde uno de sus extremos y queda descubierto al recorrerlo. Lugarteniente: la Reina Zumbadora (vuela, suelta enjambres, alas que brillan). Jefe: el Gusano (bajo tierra te sigue, avisa con el suelo que brilla y sale debajo de ti; tres fases cada vez más rápidas).
- **Sector 3 · la Colmena Madre:** el latido cierra con membranas de 2 a 4 rutas cada tres saltos y abre las anteriores, sin cerrar nunca la última salida ni el camino seguro al jefe. Lugarteniente: la comandante Vasko y su incineradora (franjas de fuego que avisan y queman; herida, llama a una patrulla de la Armada). Jefa: la Colmena Madre en dos combates: fuera (cinco nidos en su superficie la protegen del todo; luego langostas por las bocas y un latido que empuja la nave; al quedarle una cuarta parte, te traga) y dentro (el corazón solo recibe daño mientras late; crías sin fin y membranas que estrechan la sala).
- **Enemigos:** zángano, ariete (coraza frontal; panza arriba tras cargar, daño doble), portaesporas y brote, colono infestado, tejedora (redes que frenan y no dejan embestir), nido, langosta (bandadas de cuatro), saco de esporas y colmena flotante. Cada uno con su aviso gritado.
- **Armas «Colmena»:** lanzalarvas, aguijón de reina y mortero de esporas. Sinergia: con dos, el veneno dura el doble; con tres, los envenenados sueltan una larva aliada al morir. Salen en las tiendas de la campaña (siempre una por tienda) y, tras ganarla, en las de todo el juego. No salen en cofres ni en el botín de los nidos (queda pendiente si se quiere).
- **Escenarios:** la colonia, la galería y el interior de la colmena (tierra); la nave colonial infestada (abordajes); tres fondos de espacio (estilos 8, 9 y 10) y tres músicas.
- **Final:** el fragmento del Zumbido (`LEG.fragmentos`), por qué el Enjambre quiere la luz (la carta es parte de la llave de su jaula) y «Hay otra que canta». Una línea más si ya llevas el fragmento del Eco y otra según los colonos salvados. Trofeos: los 5 de siempre y uno más por cada 10 colonos (hasta 3).
- **La Semilla del Enjambre:** 300 de renombre y 15 trofeos del Enjambre, tras ganar la campaña. Rasgo: recupera 2 de casco en cada salto; coste: el cañón no pasa del primer nivel. Cazas del Enjambre.

**Números:** vidas, daños, tiempos y probabilidades son una primera estimación. Hay que probarlos jugando (y con `node pruebas/equilibrio.js`).

## Fase 0 · catálogo de diseños (hecha)
Por petición del usuario, las fases van seguidas y la elección la hace quien implementa; se puede cambiar después. El catálogo está en `herramientas/enjambre/` (`disenos.js` y `catalogo.html`): dos alternativas de cada enemigo, lugarteniente, jefe e icono de arma, tres paletas para la quitina y sprites del juego como referencia de tamaño. Para verlo, servir la carpeta del proyecto (`py -m http.server` en la raíz) y abrir `/herramientas/enjambre/catalogo.html`.

### Elección (17-12-2026)
Paleta: **quitina morada** (la de la Semilla y los cazas del Enjambre). Las otras dos se quedan en el catálogo.

| Diseño | Elegida | Motivo |
|---|---|---|
| Zángano | A · avispón de aguijón largo | El aguijón verde marca hacia dónde cae en picado. |
| Ariete | A · escarabajo rinoceronte | El cuerno-escudo delante explica sin palabras que de frente no entra el daño. |
| Portaesporas | A · bicho con sacos | Se reconoce como pariente del bicho de siempre y los sacos verdes anuncian los brotes. |
| Brote | A · bulbo que late | Verde y con una grieta que brilla: se distingue de las larvas y del suelo. |
| Colono infestado | B · capucha de membrana | La membrana rosada lo separa de los bichos y no tiene nada de gore. |
| Tejedora | A · araña de abdomen hinchado | La silueta de araña cuenta lo de las redes; la mántide se confundía con un bicho volador. |
| Nido | A · montículo de bocas | Sus bocas verdes se leen como «de aquí salen cosas»; el panal ámbar desentonaba con la paleta. |
| Langosta | A · alas de vela | Fina y rápida, distinta de los cazas de la Armada y de los piratas. |
| Saco de esporas | A · saco con zarcillos | Se ve que es una vejiga que va a reventar. |
| Colmena flotante | A · asteroide hueco | Encaja con las Galerías, el cinturón de asteroides huecos. |
| Incineradora | A · cuña con toberas | Lenguaje de la Armada (cuña gris y oro) y las toberas anuncian el fuego. |
| El Pastor | B · pastor de la membrana | Hace juego con los colonos elegidos y su cayado brilla. |
| La Reina Hiladora | A · araña reina con corona | Hermana reconocible de la Reina de Ojo Rojo (corona dorada) y la más legible a tamaño real. |
| La Reina Zumbadora | A · avispa de alas de luz | Sus alas brillan: es lo que se ve a oscuras. |
| El Gusano | A · boca de flor | La boca abierta en pétalos sale del suelo con un aviso claro. |
| La comandante de la cuarentena | A · traje sellado y casco | El traje de cuarentena cuenta su papel sin explicarlo. |
| La Colmena Madre | A · asteroide vivo con bocas | Las bocas de la superficie son los nidos que hay que reventar. |
| El corazón de la colmena | A · corazón con el fragmento | Se ve el fragmento dentro: es lo que se viene a buscar. |
| Lanzalarvas | A · tubo con larva | Se lee como arma a tamaño de icono. |
| Aguijón de reina | A · con empuñadura | Silueta de estoque, que es lo que es. |
| Mortero de esporas | B · bulbo con boca | Más del Enjambre que la vejiga sobre un tubo de metal. |
| La Semilla | B · vaina de semillas | La que ya estaba elegida por defecto en `herramientas/naves/disenos.js`. |

## Preguntas abiertas
- Ninguna por ahora: las propuestas marcadas se confirman al llegar a su fase.
