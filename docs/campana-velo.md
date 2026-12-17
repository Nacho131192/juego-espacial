# Campaña del Velo · Plan

**Estado:** campaña completa (versión 0.21.0, rama `campanas/enjambre-velo`). Las fases 0 a 3 están hechas: los tres sectores se juegan de principio a fin y el final da el fragmento del Reflejo (ver «Hecho»).

Este documento es la referencia de la campaña. La historia general está en [historia.md](historia.md) (§4.3) y este plan debe respetarla. El modelo de trabajo es el de la [campaña del Leviatán](campana-leviatan.md): la base de varias campañas ya existe (`juego/js/campanas.js`).

Lo que pone **(propuesta)** es una decisión tomada al escribir el plan, sin confirmar todavía; se puede cambiar antes de su fase.

---

## Por qué y para qué

- Encender la tercera luz de la carta (la cara del **Reflejo**) y llegar al Arca sabiendo qué es la carta y quién la hizo.
- Que se sienta **distinta de las otras dos**. El Leviatán es un viaje con aliados; el Enjambre, una infección contra el tiempo. El Velo es un **examen**: los cristales te ponen a prueba, y lo que haces y lo que dices cuenta. Hay menos combate y más decisiones, pero el combate que hay también tiene reglas.
- **Anti-objetivo:** que las pruebas sean pantallas de acertijos que rompen el ritmo, o que la campaña se juegue igual que las otras con otro color. Las pruebas deben usar lo que el juego ya hace bien (combate, mapa y eventos) y explicarse jugando, con avisos gritados.

## Decisiones tomadas

| Tema | Decisión |
|---|---|
| Longitud | **3 sectores.** |
| Pruebas | Un destino nuevo del mapa, la **sala de prueba**, de tres tipos: destreza, memoria y verdad. |
| Resonancia | Superar pruebas sube la **resonancia** con los cristales: abre rutas, da ayudas y cambia el final. |
| Perseguidor | La **expedición de la Armada**, al mando de un oficial de Hask. Saquea las salas: si llega antes, la sala se cierra. |
| Jefe final | **El Archivero.** Con resonancia alta, el final es una última prueba y una conversación; con resonancia baja, un combate en fases. |
| Enemigos, armas y escenarios | Propios de la campaña: guardianes de cristal, ecos, fauna de la niebla y la expedición; armas de cristal con su sinergia; escenarios de cristal y niebla. |
| Forma de trabajo | Por fases, con pruebas, versión y commit en cada una. Catálogo de diseños antes de implementar. Avisos gritados para todo lo nuevo. |

---

## Historia

- **Premisa:** la carta se agrietó al cruzar la Frontera y una de sus luces, el **Reflejo**, apunta al corazón del Velo. Los cristales del Velo son los **archiveros** de los precursores: leen la carta y no entregan su fragmento a cualquiera. Primero examinan a quien la lleva.
- **La expedición:** la Armada también ha seguido la luz. Un oficial de Hask, el **capitán Daro Venn** (propuesta), lleva científicos y soldados para arrancar los cristales y estudiarlos. Obedece «órdenes de arriba».
- **Escenas** (prefijo `vel_`): al zarpar, por cada lugarteniente y jefe, y el final.
- **El final revela** qué es la carta: **un fragmento de la llave del Arca**, hecha por los precursores. Y abre el gancho 3, **los portadores anteriores**: el Archivo guarda la memoria de otros que llevaron la carta. Uno fracasó y otro sigue vivo.
- **Decidido (17-12-2026): quiénes son.** **El que fracasó es Varo**: llegó al Arca con la carta, falló y empezó de nuevo sin memoria (por eso su baliza dice «no otra vez»). **El que sigue vivo es un rival** que aún quiere la carta (el gancho 3). No se dice quién es; puede tener relación con el Comprador, pero no se confirma. Las memorias del sector 3 muestran a los dos sin aclarar del todo cómo fracasó Varo ni qué pasó en el Arca (historia.md §9).
- **Los capitanes con historia en el Velo:**
  - **Zhe la Silente:** si juegas con ella, en el Archivo **recupera su voz** (cierra su arco: «mi voz está en el corazón del Velo»).
  - **Capitán Varo:** si juegas con él, en el Archivo **se ve a sí mismo** como el portador que fracasó. No se explica cómo ni por qué empezó de nuevo.
  - Con los demás, el Archivo muestra siluetas.
  - **(propuesta) Cuándo salen:** estas escenas salen siempre que juegues con Zhe o con Varo, hayas visto su arco o no. Si ya viste el capítulo 3 de su arco (maestría 5), hay una línea más que lo enlaza. Que Zhe recupere la voz se guarda en el legado (`LEG.arcos.zhe.voz`) y le añade un epílogo en la bitácora («Historias»); el resto de sus textos del juego no cambia.
- **Continuidad:** los cristales saben qué fragmentos llevas (`LEG.fragmentos`) y lo comentan.
- **Reglas que respeta** (historia.md §9): los precursores no tienen nombre; el Archivero no dice de qué huyeron ni qué hay tras el Arca; Hask no muere.

---

## Estructura: 3 sectores

| Sector | Ambiente | Lugarteniente | Jefe | Mecánica nueva |
|---|---|---|---|---|
| **1 · Los Bancos de niebla** | Las afueras del Velo, ya conocidas: niebla iónica, hielo, luces que se mueven dentro de la bruma | **El capitán Venn** en su corbeta científica (espacio) | **El Faro** (propuesta): una lente gigante en la niebla cuyo haz barre la sala | **La niebla:** el mapa no dice qué hay en cada destino hasta que estás al lado |
| **2 · Las Salas de Cristal** | Salas talladas en cristal vivo, reflejos por todas partes | **El Espejo** (propuesta): un cristal que copia a tu capitán, con su arma y su habilidad | **El Coro** (propuesta): tres cristales que cantan y se protegen entre sí; hay que romperlos en el orden de su canto | **Las pruebas** son más frecuentes aquí |
| **3 · El Archivo** | Una biblioteca de cristal: glifos que se encienden, memorias que se proyectan | **Venn** otra vez, ahora con una armadura de cristal robado (tierra) | **El Archivero**, prueba o combate según la resonancia | **Las memorias:** destinos donde ves recuerdos de los portadores anteriores (eventos de historia con decisiones) |

**Diferencia con el Enjambre:** en las Galerías del Enjambre lo oculto son las **rutas**; en los Bancos de niebla del Velo se ven las rutas, pero no **qué hay** en cada destino.

---

## Las pruebas

Un destino nuevo del mapa: la **sala de prueba**. Al entrar, los cristales anuncian el tipo de prueba. Hay 3 o 4 por sector (más en el 2).

**1 · Destreza:** un combate con una regla. Variantes (propuesta):
- **Sin disparar:** sobrevivir 30 segundos solo esquivando y embistiendo.
- **Los espejos:** unos rayos cruzan la sala; hay que girar espejos para que den en los cristales objetivo.
- **El orden:** romper unos cristales en el orden en que se encienden.

**2 · Memoria:** la carta muestra una secuencia de sus caras (roja, zumbido, reflejo, eco…). Hay que repetirla pulsándolas. Cada sector la alarga (4, 5 y 6 caras).

**3 · Verdad:** los cristales hacen preguntas sobre tu pasado: lo que has hecho en la partida y en el legado (si robaste la carta a Ojo Rojo, si entregaste colonos, qué decidiste en el evento de tu capitán…). Los cristales ya **saben** la respuesta:
- decir la verdad sube la resonancia, aunque la verdad sea fea;
- mentir la baja, y la sala se llena de **ecos** (combate).

**Fallar** no bloquea la campaña: baja la resonancia, y según la prueba cuesta casco o hay un combate. Cada prueba se explica con un aviso gritado al empezar.

## La resonancia

- Un valor por partida (`P.resonancia`, de 0 a 100), como la confianza de los Cantores (`P.orden`) en el Leviatán.
- **Sube** al superar pruebas, al decir la verdad y al no dañar los cristales del mapa. **Baja** al fallar, al mentir y al saquear cristales (algunos eventos ofrecen arrancarlos para venderlos: dinero ahora, resonancia menos).
- **Lo que abre (propuesta), en tres niveles (30, 60 y 90):**
  - **rutas de cristal:** atajos en el mapa que solo se abren con resonancia;
  - **cristales que curan** en algunos destinos;
  - **el final:** con 60 o más, el Archivero te examina en vez de luchar.
- En el mapa se ve como una barra con el reflejo de la carta.

## El perseguidor: la expedición

- Usa la persecución de siempre. En la barra: «La expedición de Venn te sigue». Al alcanzarte, emboscada de la Armada.
- **Saqueo (propuesta):** cuanto más alta la persecución, más salas de prueba cercanas quedan **saqueadas** (marcadas en gris): ya no hay prueba, solo restos y algún soldado. Hay que darse prisa para llegar antes.

---

## Enemigos nuevos (diseños por presentar en la fase 0)

Todos con su aviso gritado. Nombres provisionales.

**Guardianes de cristal:**
- **Esquirla:** pequeño y rápido; al romperse se parte en tres esquirlas menores.
- **Guardián prismático:** su escudo de cristal **devuelve** las balas que le dan de frente. Hay que rodearlo o usar armas de filo.
- **Lente:** cristal flotante que apunta (se ve una línea) y dispara un rayo concentrado.
- **Geoda:** una roca que se cierra (no recibe daño) y se abre para atacar.

**Ecos:**
- **Eco:** la sombra de un portador anterior. **Repite tus movimientos** con un poco de retraso y dispara tu arma. Salen sobre todo al mentir en las pruebas de verdad.

**Fauna de la niebla:**
- **Fantasma de niebla:** invisible dentro de la niebla de la sala; solo se ve de cerca o cuando ataca.

**La expedición de la Armada:**
- **Soldado criogénico:** fusil de frío que frena.
- **Científico:** no ataca; recoge cristales y artefactos del suelo y huye. Si escapa, pierdes ese botín.
- (Más los soldados y naves de la Armada que ya existen.)

**En el espacio:**
- **Espina de cristal:** mina que se divide en varias al acercarse.
- **Corbeta científica:** nave de la expedición con rayo tractor que te frena o arrastra rocas contra ti.

**Jefes y lugartenientes por diseñar:** el capitán Venn (corbeta y armadura de cristal), el Faro, el Espejo, el Coro y el Archivero.

### Jefes, en detalle (propuesta)
- **El Faro:** la sala está en penumbra y el haz de la lente gira. Dentro del haz recibes daño y los guardianes te ven; fuera, a la sombra, puedes acercarte. Se le hiere en la base cuando el haz mira a otro lado.
- **El Espejo:** toma la forma, el arma y la habilidad del capitán que juegas (se dibuja con su sprite, recoloreado en cristal). A media vida se divide en dos reflejos y solo uno es el bueno.
- **El Coro:** tres cristales que cantan una secuencia (luz y sonido). Romperlos fuera de orden los cura. Combina destreza y memoria.
- **Venn en armadura de cristal:** escudo que refleja de frente, carga y llama a la expedición. Al caer, huye: no muere.
- **El Archivero:**
  - **resonancia 60 o más:** una prueba final que mezcla los tres tipos, y una conversación (el final bueno);
  - **menos de 60:** un combate en tres fases (guardianes, ecos de los portadores, y el núcleo del Archivo). Se gana igual, pero el final es más frío.
  - **(propuesta) Si fallas la prueba final con 60 o más:** pasas a un combate corto (solo la fase del núcleo) y el final es el frío.
  - **(propuesta) Qué cambia entre los dos finales:** en los dos se revela qué es la carta (un fragmento de la llave del Arca), porque es la pregunta que la campaña resuelve. El final cálido añade los portadores anteriores con detalle, la voz de Zhe y la cara de Varo; en el frío, el Archivo solo enseña siluetas y Zhe no recupera la voz. Qué final se tuvo se guarda (`LEG.finales.velo`: `calido` o `frio`) para que el Arca pueda recordarlo, y da un trofeo.

---

## Armas temáticas

Tres armas de cristal, con una **etiqueta nueva, «Cristal»**, y su sinergia. Nombres y números provisionales.

| Arma | Qué hace | Etiquetas |
|---|---|---|
| **Lanza de prisma** | Un rayo que, al tocar al primer enemigo, se divide en tres. | Cristal, Energía |
| **Lanzaesquirlas** | Abanico de esquirlas que se clavan y estallan en fragmentos un segundo después. | Cristal, Balística |
| **Espejo orbital** | Un espejo gira a tu alrededor y **devuelve** las balas enemigas que toca. | Cristal |

- **Sinergia «Cristal»:** con 2 armas, los proyectiles de cristal rebotan una vez en las paredes; con 3, cada quinto golpe congela un momento al enemigo.
- **Cómo se consiguen (propuesta):** como recompensa de las pruebas superadas y en el botín de los guardianes. Al ganar la campaña, pasan a las tiendas de todo el juego.

## Escenarios

| Dónde | Escenario | Cómo es |
|---|---|---|
| Tierra, sector 1 | **El hielo en la niebla** | El planeta de hielo de siempre, con bancos de niebla que tapan parte de la sala y luces que se mueven dentro. |
| Tierra, sector 2 | **La sala de cristal** | Suelo pulido, columnas de cristal que reflejan al capitán y a los enemigos, vetas de luz. |
| Tierra, sector 3 | **El Archivo** | Estanterías de cristal, glifos que se encienden al pasar, proyecciones de memorias en el aire. |
| Abordaje | **La nave laboratorio de la expedición** | Interior de la Armada: mesas de muestras, cristales en cápsulas, cables y luces frías. Sustituye a los interiores de siempre en esta campaña. |
| Espacio | **3 fondos** | Bancos de niebla iónica (más densos que los del Velo de la primera campaña); un campo de cristales flotantes que reflejan las estrellas; el Archivo visto desde fuera, una geoda del tamaño de una estación. |

---

## Recompensas

- **Trofeos propios** (`LEG.trofeos.velo`), con uno por terminar con resonancia alta.
- **La nave Prisma**, que se compra con renombre y trofeos del Velo, solo después de ganar la campaña. Su diseño está en `herramientas/naves/disenos.js`; se confirma en la fase 0. **Rasgo** (propuesta): su escudo devuelve parte de las balas que para.
- **Los cazas del Velo:** Esquirla, Geoda, Drusa y Halo, ya hechos en `juego/js/cazas.js`. (Ojo: la Esquirla y la Geoda son también nombres de enemigos de este plan; en la fase 0 se renombran los enemigos para que no se confundan.)
- **El fragmento del Reflejo**, en `LEG.fragmentos`. Sube la dificultad de las demás campañas (`P.fragIni`, ya existe).
- La cara del Reflejo se enciende en la carta (`CAMPANAS` en `juego/js/estado.js`, ya existe dormida).

---

## Qué se reutiliza y qué hay que hacer

**Se reutiliza:** la base de varias campañas, el mapa, los tres modos de combate, la persecución, los eventos, los avisos gritados, el legado y los trofeos, la dificultad por fragmentos, la Armada, los cazas del Velo, el planeta de hielo y el estilo de fondo del Velo de la primera campaña. Lo que traiga el Enjambre (escenarios oscuros, interiores de abordaje por campaña) también se aprovecha. **(propuesta)** Si el Velo se construyera antes que el Enjambre, el Velo hace esas piezas comunes (por ejemplo, que cada campaña pueda tener su interior de abordaje) y el Enjambre las reutiliza: las hace la campaña que llegue primero.

**Hay que hacer:**
1. La entrada `velo` en `CAMP_DATOS` y encender su cara.
2. La sala de prueba y sus tres tipos (destreza con tres variantes, memoria y verdad).
3. La resonancia y lo que abre (rutas de cristal, cristales que curan, final).
4. La niebla del mapa (sector 1), las memorias (sector 3) y el saqueo de la expedición.
5. 10 enemigos nuevos (incluidos los dos del espacio).
6. Venn (corbeta y armadura), el Faro, el Espejo, el Coro y el Archivero (prueba o combate).
7. 3 escenarios de tierra, el interior de abordaje de la nave laboratorio y 3 fondos de espacio.
8. Las 3 armas de cristal, la etiqueta «Cristal» y su sinergia.
9. La música de los tres sectores.
10. Eventos propios, escenas `vel_` y retratos (Venn, el Archivero), con las escenas especiales de Zhe y Varo.
11. La Prisma en el astillero.
12. Documentación: este plan al día y historia.md.

---

## Fases

| Fase | Contenido | Resultado |
|---|---|---|
| **0 · Diseño** | Catálogo con 2 o 3 alternativas de cada enemigo y jefe, iconos de las armas, paleta del Velo y elección de la Prisma. En `herramientas/velo/`. | Catálogo elegido |
| **1 · Sector 1 y pruebas** | Entrada de la campaña, la sala de prueba con sus tres tipos, la resonancia, la niebla del mapa, la expedición, guardianes y fauna, el hielo en la niebla, la nave laboratorio, Venn en su corbeta y el Faro. Final provisional. | Un sector jugable, con las pruebas funcionando |
| **2 · Sector 2** | Las Salas de Cristal, ecos, la sala de cristal, el Espejo y el Coro, las armas de cristal y su sinergia. | Dos sectores jugables |
| **3 · Sector 3 y final** | El Archivo, las memorias, Venn en armadura, el Archivero en sus dos versiones, escenas de Zhe y Varo, fragmento, Prisma y trofeos. | Campaña completa |

Las pruebas van en la fase 1 porque son la pieza más nueva y más arriesgada: conviene probarlas jugando cuanto antes.

---

## Queda para quien lo construya
- Números: vidas, daños, cuánto sube y baja la resonancia, cuántas salas por sector.
- Las preguntas de las pruebas de verdad, a partir de lo que ya guarda el juego (`P` y `LEG`).
- Textos de escenas, eventos y avisos, con el tono de las otras campañas.

## Hecho (17-12-2026)
Todo vive en `juego/js/velo.js`, con los enganches genéricos de `juego/js/campanas.js`. Pruebas: las que empiezan por «campaña del Velo» en `pruebas/ejecutar.js`.

- **Las pruebas:** salas de prueba en el mapa, de tres tipos. Destreza (tres reglas: llegar sin disparar, rayo con espejos, romper cristales en orden), memoria (una secuencia de símbolos que hay que repetir) y verdad (preguntas sobre lo que de verdad ha pasado en tus partidas, a partir de `P` y `LEG`). Superarla sube la resonancia y a veces (30 %) da un arma de cristal; fallarla la baja.
- **La resonancia:** barra de 0 a 100. Con 60 se ven las rutas de cristal (atajos violetas) y el final bueno queda abierto; con 90 cura la nave en cada salto.
- **La expedición de Venn:** el perseguidor. Con amenaza alta saquea destinos por delante (quedan marcados como saqueados).
- **Sector 1 · Bancos de niebla:** el mapa se ve solo cerca de la nave. Fauna y guardianes (astilla, guardián prismático, lente, cascarón, fantasma de niebla), soldados criogénicos y científicos, la nave laboratorio. Lugarteniente: Venn en su corbeta (rayo tractor). Jefe: el Faro (haz que barre la sala; solo se le hiere de espaldas).
- **Sector 2 · las Salas de Cristal:** ecos (sombras que repiten tu recorrido) y la espina de cristal (se divide). Lugarteniente: el Espejo (tu capitán en cristal; se divide y tiene copias falsas). Jefe: el Coro (cristales que cantan una secuencia y hay que romperlos en ese orden; si fallas tres veces seguidas, el que toca brilla sin parar).
- **Sector 3 · el Archivo:** memorias de los portadores anteriores en algunos destinos. Lugarteniente: Venn en armadura (huye herido). Jefe: el Archivero. Con 60 de resonancia o más, el encuentro es un examen final y no un combate; con menos, es un combate en fases.
- **Armas de cristal:** lanza de prisma, lanzaesquirlas y espejo orbital. Sinergia: con dos, los golpes de cristal rebotan; con tres, cada tercer golpe parte en esquirlas.
- **Escenarios:** la niebla, el laboratorio, la sala de cristal y el Archivo; tres fondos de espacio (estilos 11, 12 y 13) y tres músicas.
- **Final:** dos versiones. Cálido (resonancia alta): Zhe recupera su voz si la llevas, y el Archivero cuenta que Varo fue un portador que fracasó y que otro sigue vivo. Frío: el fragmento se entrega sin conversación. Da el fragmento del Reflejo (`LEG.fragmentos`), `LEG.finales.velo` y dos trofeos más en el final cálido. Con Zhe, desbloquea el epílogo de su arco («La voz recuperada»).
- **La Prisma:** 300 de renombre y 15 trofeos del Velo, tras ganar la campaña. Devuelve parte de las balas que recibe. Cazas del Velo (Astilla y Cascarón sustituyen a Esquirla y Geoda).

**Números:** vidas, daños, tiempos, la subida y bajada de la resonancia y los umbrales (60 y 90) son una primera estimación. El simulador (`CAMPANA=velo node pruebas/equilibrio.js`) no sabe resolver las mecánicas de los jefes (el Faro de espaldas, el orden del Coro), así que sus derrotas ahí no dicen mucho: hay que probarlos jugando.

## Fase 0 · catálogo de diseños (hecha)
Como en el Enjambre, la elección la hace quien implementa y se puede cambiar después. El catálogo está en `herramientas/velo/` (`disenos.js` y `catalogo.html`): dos alternativas de casi todo (la corbeta de Venn tiene una, variante de la corbeta científica), tres paletas de cristal y sprites del juego como referencia. Los enemigos que el plan llamaba Esquirla y Geoda se llaman **Astilla** y **Cascarón**. El eco y el Espejo se dibujan en el catálogo con el pirata de referencia; en el juego toman la forma del capitán que juegas.

### Elección (17-12-2026)
Revisada por el usuario el mismo día: donde pone «Elección del usuario» se cambió la propuesta del implementador.
Paleta: **hielo blanco** (elección del usuario: cristal casi blanco con reflejos azules; los cazas del Velo también la llevan; la Prisma conserva su azul y violeta).

| Diseño | Elegida | Motivo |
|---|---|---|
| Astilla | B · racimo de agujas | Elección del usuario. |
| Guardián prismático | B · tótem de espejos | Elección del usuario. El reflejo sigue siendo solo de frente. |
| Lente | A · ojo de cristal | La pupila rosa marca hacia dónde apunta. |
| Cascarón | A · geoda que se abre | Cerrada es roca gris y abierta enseña cristales: los dos estados se distinguen a la primera. |
| Eco | B · reflejo de cristal pálido | Elección del usuario. Se dibuja translúcido para no confundirlo con el Espejo. |
| Fantasma de niebla | A · medusa de niebla | Encaja con la bruma y con los pólipos del Leviatán sin copiarlos. |
| Soldado criogénico | A · traje térmico | El visor y el depósito azul anuncian el frío. |
| Científico | B · escáner y mochila | Elección del usuario. |
| Espina de cristal | B · estrella de tres puntas | Elección del usuario. |
| Corbeta científica | A · corbeta de antenas | Lenguaje de la Armada (cuña gris y oro) con el plato tractor bajo la proa. |
| Venn | A · gabán y monóculo | El monóculo de cristal del Velo cuenta que ya ha robado alguno. |
| La corbeta de Venn | A · corbeta insignia | La corbeta grande con el plato dorado. |
| Venn en armadura | A · coraza de cristal robado | Sigue siendo Venn (gorra y gabán) con el cristal encima. |
| El Espejo | A · tu capitán en cristal azul | El color del Velo sobre la silueta del jugador. |
| El Faro | A · torre-lente | Base ancha (donde se le hiere) y lente arriba (el haz). |
| El Coro | A · cristal cantor | La boca de luz es lo que se enciende al cantar. |
| El Archivero | B · anillos de glifos | Elección del usuario. En el juego, con más presencia: los anillos se ven enteros, los glifos son placas grabadas y el núcleo tiene una corona de esquirlas. |
| Lanza de prisma | A · lanza con prisma | Se lee como arma a tamaño de icono. |
| Lanzaesquirlas | A · ballesta de cristal | Muestra el abanico. |
| Espejo orbital | A · espejo redondo | Un espejo de verdad, que es lo que hace. |
| La Prisma | La de `herramientas/naves/disenos.js` | Ya estaba diseñada y elegida. |

## Preguntas abiertas
- Ninguna por ahora: las propuestas marcadas se confirman al llegar a su fase.
