# Campaña del Leviatán · Plan

**Estado:** fases 0, 1 y 2 terminadas (versión 0.12.0). El sector 1 se juega entero, con un final provisional (ver «Sector 1 en el juego»). El siguiente paso es la fase 3, los sectores 2 y 3.

Este documento es la referencia de la campaña. La historia general (precursores, la Carta del Vacío, facciones, ganchos) está en [historia.md](historia.md); este plan debe respetarla.

---

## Decisiones tomadas

| Tema | Decisión |
|---|---|
| Importancia | Es la **campaña principal** del juego. En la carta, su cara (el **Eco**) brilla más que las demás y se marca como «ruta principal». El orden sigue siendo libre (ver historia.md §3.2), pero es la recomendada. |
| Longitud | **4 sectores**, uno más que la primera campaña. |
| Los Cantores (Orden Peregrina) | Son **aliados**. Protegen a los leviatanes y te ayudan; sus enemigos son los balleneros. |
| Diseños | Antes de implementar, se presentan **varias alternativas visuales** de los enemigos y de los jefes para elegir, como se hizo con las naves y los cazas. |
| Forma de trabajo | Por fases, publicando al terminar cada una. Pruebas antes de cada commit y versión subida con `node herramientas/version.js`. |

---

## Historia

- **Premisa:** la Carta del Vacío guardó el canto del Leviatán que duerme en la Frontera (cadena del Leviatán, ya en el juego). Ese eco apunta a la **migración**: los leviatanes moribundos nadan hacia su **cementerio**, donde está el tercer fragmento de la carta y el camino al Arca.
- **Los rivales:** los **balleneros de hueso** siguen la misma migración. Despiezan leviatanes y venden sus restos al **Comprador**, que los financia.
- **Los aliados:** los **Cantores** veneran a los leviatanes y protegen la migración. Ven en la carta un instrumento sagrado.
- **Escenas:** una al zarpar, una entre cada sector y un final.
- **El final** revela dónde está el Arca: más allá del cementerio, sellada hasta reunir los tres fragmentos. Deja abierto el gancho 7 de historia.md: **el leviatán que falta**, el de la Frontera, que no fue a morir.
- **Pregunta que resuelve:** qué es el «tesoro del Leviatán» (el cementerio es la antesala del Arca).

---

## Estructura: 4 sectores

| Sector | Ambiente | Jefes | Mecánica nueva |
|---|---|---|---|
| **1 · La Corriente de los Ecos** | Costillas de leviatán flotando, luz fría y azulada | Lugarteniente: **el arponero mayor**. Jefe: **la capitana ballenera** | **Corriente:** los saltos a favor de la migración no gastan combustible |
| **2 · El Santuario de los Cantores** | Templos construidos sobre lomos de leviatanes dormidos | Los Cantores son aliados: el jefe es un **asalto ballenero al santuario** que hay que repeler (nave o comandante ballenero, por diseñar). La **Gran Cantora** es un personaje aliado. | Ayuda de los Cantores (curación, información o un aliado en combate, por decidir); la reputación con la Orden mejora lo que ofrecen |
| **3 · La Migración** | Leviatanes vivos nadando por el mapa | Jefe: **la factoría ballenera**, una nave gigante que despieza leviatanes (combate en el espacio) | **Nodos que se mueven** con la manada |
| **4 · El Cementerio** | Huesos del tamaño de lunas, silencio | Jefe final: **el Leviatán Anciano**, guardián del cementerio, en varias fases | Desembarco **dentro de un leviatán muerto**: escenario nuevo para el combate de planeta |

**Sorpresa del sector 4:** Ojo Rojo reaparece reconstruido por el Comprador (historia.md: no está muerto) y se suma a la persecución.

---

## Enemigos nuevos (diseños por presentar)

**Balleneros** (facción nueva, humanos):
- **Arponero:** a distancia; su arpón te atrae hacia él.
- **Despiezador:** cuerpo a cuerpo, con sierra.
- **Gasero:** lanza nubes que entorpecen.
- **Balleneras:** naves con arpones, para los combates en el espacio.

**Fauna del leviatán:**
- **Rémoras:** se pegan y drenan.
- **Crías.**
- **Parásitos.**
- **Bancos de «peces» de hueso.**

**Cantores:** aliados. No son enemigos habituales. Usan el estilo visual de la Orden: cazas de Misión, naves Samaritana y Peregrina.

**Jefes y lugartenientes por diseñar:**
- el arponero mayor;
- la capitana ballenera;
- el jefe del asalto al santuario;
- la factoría ballenera;
- el Leviatán Anciano;
- Ojo Rojo reconstruido.

---

## Perseguidor
- Ya no es la banda de Ojo Rojo, sino la **flota ballenera**. En el mapa se lee: «La capitana ballenera te persigue».
- En el sector 4 se suma Ojo Rojo reconstruido.
- La persecución debe ser **configurable por campaña**: nombre, texto y enemigos de las emboscadas.

---

## Recompensas
- **Trofeos propios** de la campaña. El legado ya los separa por campaña: `LEG.trofeos[campaña]`.
- La nave **Ballena del vacío**, que se compra con estos trofeos. Su diseño está en `herramientas/naves/disenos.js`. Su rasgo: no gasta combustible y en los pecios se cura y saca mineral.
- Los **cazas del Leviatán**: Raya, Galápago, Erizo y Rémora, ya en `js/cazas.js`.
- El **fragmento del Eco**, que se guarda en `LEG.fragmentos`. Cuenta para encender el Arca.
- **Dificultad:** sube con los fragmentos que ya llevas (historia.md §3.2).

---

## Qué se reutiliza y qué hay que hacer

**Se reutiliza:**
- el mapa y su generación;
- los tres modos de combate: abordaje, espacio y planeta;
- eventos y estaciones;
- legado y trofeos por campaña;
- naves, cazas y arcos de capitanes;
- la Carta del Vacío como menú (`CAMPANAS` en `js/estado.js`; la cara `leviatan` ya existe, dormida).

**Hay que hacer:**
1. La base de varias campañas: cada una con sus sectores, perseguidor, jefes, escenas y trofeos. **La primera campaña debe quedar idéntica.**
2. 4 fondos de sector y sus escenarios de combate.
3. Unos 8 enemigos nuevos.
4. 2 lugartenientes y 4 jefes (más Ojo Rojo reconstruido).
5. El escenario del interior del leviatán muerto.
6. La corriente (sector 1) y los nodos que se mueven (sector 3).
7. La ayuda de los Cantores (sector 2).
8. Eventos propios de la campaña.
9. Las escenas de historia.
10. La música de la campaña (capas, como las demás en `js/sonido.js`).

---

## Fases

| Fase | Contenido | Resultado |
|---|---|---|
| **0 · Diseño** | Alternativas visuales de enemigos y jefes; se eligen antes de implementar. | Catálogo aprobado |
| **1 · Base de varias campañas** | Sectores, perseguidor, jefes, escenas y trofeos por campaña. La primera campaña no cambia. | Todo listo para añadir la segunda |
| **2 · Sector 1 completo** | Corriente de los Ecos, balleneros, arponero mayor, capitana ballenera, corriente. | La campaña se puede jugar, con final provisional |
| **3 · Sectores 2 y 3** | Santuario (Cantores aliados), Migración, factoría ballenera, nodos que se mueven. | Tres sectores jugables |
| **4 · Sector 4 y final** | Cementerio, Leviatán Anciano, interior del leviatán, Ojo Rojo reconstruido, final de la historia, Ballena del vacío y fragmento. | Campaña completa |

---

## Base de varias campañas (fase 1, hecha)
- `juego/js/campanas.js` tiene cada campaña como datos (`CAMP_DATOS`): sectores, escala de vida de los enemigos por sector, perseguidor (nombre, texto de la barra, aviso al alcanzarte y emboscada propia), prefijo de sus escenas y cinemática final.
- Cada sector trae su lugarteniente (`elite`), su jefe (`combJefe`) y su estilo de fondo (`esp`, de 1 a 3).
- La partida guarda su campaña en `P.campana`. Se elige con la cara de la carta al empezar; una cara dormida da la de Ojo Rojo.
- Los trofeos se guardan por campaña. Una nave puede pedir trofeos de otra campaña con `precio.camp`: la Ballena del vacío usará `camp:'leviatan'`.
- El pecio del caído espera en la campaña donde cayó.
- La carta de navegación entre sectores dibuja tantos sectores como tenga la campaña.
- Las escenas de una campaña nueva llevan su prefijo, por ejemplo `lev_jefe1` o `lev_final`. La de Ojo Rojo sigue usando `jefe1`, `final`…
- La prueba «varias campañas» juega entera una campaña de prueba de cuatro sectores y comprueba que la de Ojo Rojo no cambia.
- **Para la fase 2:** añadir `leviatan` a `CAMP_DATOS` y poner `lista:1` a su cara en `CAMPANAS` (`js/estado.js`). Faltan cosas que la base todavía no cambia por campaña: la música (con un 4.º sector suena la del 3.º), los eventos que nombran a Ojo Rojo (por ejemplo «¡Te abordan!») y la descripción de las marcas de dificultad en el legado.

## Sector 1 en el juego (fase 2, hecha)
Todo está en `juego/js/leviatan.js`.
- **La cara del Eco** se enciende en la carta como «ruta principal · en construcción». Por ahora la campaña tiene un solo sector y termina con un final provisional (`lev_final`).
- **Perseguidor:** la flota de la capitana Ámbar. Sus emboscadas son de balleneras.
- **Combates:** abordajes, asaltos, defensas y pecios llevan balleneros. Los planetas siguen con los bichos de siempre, y las patrullas de la Armada no cambian.
- **Enemigos:**
  - Arponero: su arpón con cable te arrastra; una embestida rompe el cable.
  - Despiezador: avisa, embiste con la sierra y se queda vendido.
  - Gasero: lanza nubes que te frenan.
  - Ballenera: en el espacio, tira de tu nave.
- **El viejo Tobías Espina** (lugarteniente): abanicos de arpones, arpones clavados en el suelo que hieren y frenan y, herido, despiezadores de refuerzo.
- **La capitana Ámbar** (jefa) tiene tres fases:
  - carga con la lanza;
  - arpón y carga encadenados;
  - llama a su tripulación.
- **La corriente:** un camino de rutas azules del inicio al jefe. Saltar por ellas no gasta combustible.
- **Fondo y música:** fondo espacial nuevo (estilo 4: costillas de leviatán y luz fría) y música propia del sector (`SECT_MUS[3]`, `mapa4`, `combate4`).
- **Historia:** escenas `lev_inicio`, `lev_lug1`, `lev_jefe1` y `lev_final`; retratos de Ámbar y Tobías; tres eventos propios (cría herida, eco en la carta y balleneros despiezando). Los eventos con `camp` solo salen en su campaña: «¡Te abordan!» y «Emisarios de Ojo Rojo» ya no salen en el Leviatán.
- **Pendiente para más adelante:**
  - Los abordajes usan los interiores de nave de siempre.
  - Los nombres de los destinos del mapa siguen siendo los de siempre («Carguero mercante», «Base pirata»).
  - El equilibrio está sin probar a mano: la vida de enemigos y jefes es una primera estimación.

## Próximo paso
**Fase 3:** los sectores 2 (el Santuario de los Cantores, con la ayuda de los Cantores y el Contramaestre) y 3 (la Migración, con la factoría ballenera «las Fauces» y los nodos que se mueven).

## Fase 0 · catálogo de diseños (hecha)
Se preparó un catálogo con varias alternativas de diseño para:
- los enemigos balleneros: arponero, despiezador, gasero y balleneras;
- la fauna: rémoras, crías, parásitos y peces de hueso;
- los jefes y lugartenientes de la lista de arriba.

Dibujados con el motor del juego (`gfx.js` y `arte.js`), como el catálogo de naves (`herramientas/naves/`) y el de cazas (`herramientas/cazas/`). Se elige antes de implementar nada.

**Hecho:** `herramientas/leviatan/disenos.js` (los dibujos) y `herramientas/leviatan/catalogo.html` (la página para verlos y elegir). Tiene 2 o 3 alternativas de cada enemigo y jefe, tres paletas para la facción ballenera y, al final, sprites del juego como referencia de tamaño. Para abrirla hace falta servir la carpeta del proyecto (por ejemplo `py -m http.server` en la raíz y abrir `/herramientas/leviatan/catalogo.html`). Al pulsar las alternativas se escribe la elección abajo, lista para copiarla. Para el sector 2 hay una alternativa de nave de asedio y otra de comandante a pie, que también responde a una de las preguntas abiertas.

### Elección (16-12-2026)
| Diseño | Alternativa elegida |
|---|---|
| Arponero | B · Escafandra |
| Despiezador | C · Brazo-sierra |
| Gasero | A · Tanques |
| Ballenera | A · Chalupa |
| Rémora | B · Lamprea |
| Cría | B · Cría acorazada |
| Parásito | C · Pólipo flotante |
| Banco de peces de hueso | A · Espinas |
| Arponero mayor | C · Veterano de hueso |
| Capitana ballenera | A · Gabán y lanza |
| Paleta de los balleneros | Óxido y cuero (`#a85a32` / `#7a3e22`) |
| Asalto al santuario | B · Comandante a pie «el Contramaestre» |
| Factoría ballenera | B · Las Fauces |
| Leviatán Anciano | A · Coraza de hueso y cristal |
| Ojo Rojo reconstruido | A · Garfio y media calavera |

## Preguntas abiertas
- Cómo ayudan exactamente los Cantores en el sector 2: curación, información del mapa o un aliado en combate.
- Nombre propio de la Gran Cantora.

**Decidido (16-12-2026):** la capitana ballenera es **la capitana Ámbar** y el arponero mayor, **el viejo Tobías Espina**. La cara del Eco se enciende en la carta desde la fase 2, marcada como «ruta principal · en construcción».
