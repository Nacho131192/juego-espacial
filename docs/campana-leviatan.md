# Campaña del Leviatán · Plan

**Estado:** campaña completa (versión 0.14.0). Las fases 0 a 4 están terminadas: los cuatro sectores se juegan de principio a fin y el final da el fragmento del Eco (ver «Sector 4 en el juego»). Quedan los «Pendientes para después».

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

## Sectores 2 y 3 en el juego (fase 3, hecha)
Todo está en `juego/js/leviatan.js`.
- **Avisos gritados:** un tripulante (o «Puente», en la nave) grita qué hacer en un bocadillo. Cada aviso sale una vez por combate, y solo las tres primeras veces de cada tipo (`LEG.gritos`). Hay avisos para el arpón, la sierra, el gas, los arpones clavados, la carga de Ámbar, el escudo y el barrido del Contramaestre, el cantor aliado, la rémora, la cría, las esporas, los peces y el horno de las Fauces. Al llegar a cada sector, el diario y un aviso explican lo que tiene de especial.
- **Sector 2, el Santuario de los Cantores:**
  - **Confianza de la Orden** (`P.orden`, de −100 a 100). Sube con ayudar a crías y Cantores, y con limpiar el lomo de los leviatanes; baja con matar crías o abandonar una capilla.
  - **Templos** en el mapa. Ofrecen una de estas ayudas, cada vez mejor en tres niveles de confianza (0, 30 y 60):
    - curación del 30, 50 u 80 %;
    - información: −15, −25 o −40 % de persecución;
    - un cantor aliado durante 2, 3 o 4 combates, que cura y dispara luz.

    Con confianza de −20 o menos, el templo está cerrado hasta que pagues una ofrenda.
  - **Lugarteniente:** la insignia de Ámbar, una ballenera grande en el espacio.
  - **Jefe:** el Contramaestre, en tierra. Su escudo para las balas de frente; lanza el ancla y tira de ti, barre en círculo y, herido, pide refuerzos.
  - **Madre Salmodia:** retrato y escenas.
- **Sector 3, la Migración:**
  - **Leviatanes de la manada:** destinos que se mueven a cada salto y cambian sus rutas. Puedes desembarcar en su lomo (fauna y mucho mineral) o descansar a su sombra.
  - **Fauna en los desembarcos:**
    - rémora: se pega y chupa vida hasta que corres o embistes;
    - cría acorazada: tranquila hasta que la hieres; si muere, sube la persecución y baja la confianza de la Orden;
    - pólipo: suelta esporas lentas;
    - peces de hueso: llegan en bancos de cinco.
  - **Lugarteniente:** la capitana Ámbar, otra vez.
  - **Jefa:** las Fauces, en tres fases (garras que arponean; después torretas; después balleneras). Abre y cierra la boca: abierta, recibe el doble de daño y escupe fuego; cerrada, menos de la mitad.
- **Fondo y música propios de cada sector** (estilos 5 y 6 de espacio, música 5 y 6), escenas entre sectores y cuatro eventos nuevos.
- **Pendiente:** los abordajes siguen usando los interiores de siempre, y el equilibrio está sin probar a mano.

## Sector 4 en el juego (fase 4, hecha)
Todo está en `juego/js/leviatan.js`.
- **El Cementerio:** fondo espacial (estilo 7: huesos del tamaño de lunas) y música propios (7, casi quieta).
- **Restos de leviatán** en el mapa: sustituyen a los planetas.
  - Se puede **entrar en el cadáver**: escenario nuevo `hueso`, con costillas como columnas, membranas y cristales azules. Dentro hay fauna y **bolsas de gas** que se hinchan, avisan y revientan; se gana un artefacto.
  - O se puede rebuscar fuera.
- **Ojo Rojo reconstruido** (lugarteniente): garfio que arrastra, láser del ojo y embestidas; herido, llama a sus piratas. Al caer huye en una cápsula, así que no muere. Desde este sector **se suma a la persecución**: «Ojo Rojo y Ámbar te persiguen», con emboscadas mixtas de piratas y balleneras. El perseguidor puede cambiar por sector (`perseguidor` en el sector).
- **El Leviatán Anciano** (jefe, en el espacio), en tres fases:
  1. Coraza: solo se le hiere rompiendo cinco cristales.
  2. Canto: ondas en anillo con un hueco por el que pasar.
  3. Llamada: fauna, y los arpones que lleva clavados te enganchan.

  Al quedarle una cuarta parte se derrumba y te traga.
- **El corazón del Anciano** (segundo combate, `jefe2`): el arpón de oro del Comprador, con anillos de luz, rémoras y un latido que tira de ti. Al romperlo se libera al Anciano; no se le mata.
- **Final:** el Anciano vuelve a cantar. El final revela que el cementerio es la antesala del Arca, sellada hasta reunir los tres fragmentos, y deja el hueco del **leviatán que falta**.
- **Recompensas:**
  - El fragmento del Eco va a `LEG.fragmentos` (`alGanar` de la campaña).
  - La cara del Eco ya no está en construcción.
  - **La Ballena del vacío** en el astillero: 300 de renombre y 15 trofeos del Leviatán, solo después de ganar la campaña. No gasta combustible y en los pecios se cura (+15 % de casco) y saca mineral (+6). No admite blindaje. Lleva los cazas del Leviatán.
- **Dificultad por fragmentos:** cada fragmento que llevas al empezar sube un 15 % la vida de los enemigos en las campañas que no son la primera (`P.fragIni`).
- Avisos gritados para todo lo nuevo, y escenas y eventos propios (mineros de hueso y el silencio del cementerio).

## Pendientes para después (cuando estén todas las fases)
Pedidos el 16-12-2026, para hacerlos al terminar todas las campañas y no antes:
1. **Cinemáticas** acordes con la historia y las campañas.
2. **Resolución de los píxeles:** revisar el tamaño de todas las imágenes, por si se sube un poco la calidad del grafismo sin dejar de ser pixel art.
3. **Abordajes nuevos:** diseñar interiores de abordaje acordes con cada campaña (balleneras y factorías, templos, el interior del leviatán…). Ahora se usan los de siempre.
4. **Revisión paso a paso** de todo. Ya hay un punto apuntado: en el mapa del sector, el jefe final no debe salir como el personaje flotando en el espacio. Debe salir su nave si el combate es en el espacio, o un planeta si es en tierra.

## Regla para mecánicas y enemigos nuevos
Cada mecánica o enemigo nuevo se explica jugando, con un **aviso gritado**: un bocadillo como si alguien de la tripulación gritara, en el momento justo. Por ejemplo: «¡Una rémora! ¡Corre para quitártela!». Sale las primeras veces y no hay pantallas de instrucciones.

El sistema está en `juego/js/enemigos.js` (`grito`, `avisosCombate`) y vale para todo el juego. También avisa de lo que ya había antes:
- enemigos: escudero, kamikaze, curandero, nodriza, minas del minador y del bombardero, francotirador, dron reparador y excavador;
- jefes: la embestida de Madre Brasa, el láser de la Centinela, el hielo de Escarcha, la carga de Ojo Rojo y las crías de la Reina;
- peligros y objetivos: granadas, ácido, brecha en el casco, fuga de vapor, géiser, rocas que sueltan chatarra, la consola que se hackea, la puerta de la sala limpia y el objetivo de un contrato.

## Próximo paso
La campaña del Leviatán está completa. Quedan los «Pendientes para después» y probar el equilibrio jugando.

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
- ~~Nombre propio de la Gran Cantora~~: **Madre Salmodia**.
- ~~Cómo ayudan los Cantores~~: de las tres formas (curación, información y un aliado en combate), mejor cuanto más reputación tengas con la Orden.

**Decidido (16-12-2026):** la capitana ballenera es **la capitana Ámbar** y el arponero mayor, **el viejo Tobías Espina**. La cara del Eco se enciende en la carta desde la fase 2, marcada como «ruta principal · en construcción».
