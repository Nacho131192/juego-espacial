# La Sombra del Leviatán · Historia y ambientación

Documento de referencia de la historia. Aquí está lo que ya existe en el juego, lo que se va a hacer y los ganchos que quedan abiertos para el futuro. Antes de escribir diálogos, eventos o campañas nuevas, hay que comprobar que no contradicen nada de lo que pone aquí.

**Estados que se usan en el documento**
- **En el juego:** ya está implementado.
- **Fase 1:** es lo próximo que se va a implementar.
- **Reservado:** está decidido pero no se planta todavía. Sirve para que todo enlace cuando se haga.

**Regla de oro:** cada campaña resuelve una pregunta y deja otra abierta. Nunca se responden todas.

---

## 1. Cosmología

### Los precursores
Fueron una civilización antigua que dominó la galaxia mucho antes que los humanos. Nadie sabe cómo se llamaban; los humanos los conocen como «los precursores». Dejaron cuatro herencias:

| Herencia | Qué es en realidad | Qué cree la gente |
|---|---|---|
| **El Enjambre** | Un arma biológica que crearon y encerraron. Se les fue de las manos. | Una plaga de insectos espaciales. |
| **El Velo (los cristales)** | Sus archiveros: inteligencias cristalinas que guardan su memoria y ponen a prueba a quien llega. | Una nebulosa peligrosa con cristales que «hablan». |
| **Los leviatanes** | Sus naves vivas, domesticadas hace eones. Sin amos, migran hasta un cementerio para morir. | Monstruos del vacío, o dioses (según la Orden Peregrina). |
| **El Arca** | Una puerta sellada, no un cofre. Los precursores la cruzaron para huir de algo. | El «tesoro del Leviatán». |

### La Carta del Vacío
- Es un fragmento de la llave del Arca. Por eso brilla, «canta» y atrae al Enjambre.
- Al principio solo muestra una ruta, la de la primera campaña. Al cruzar la Frontera se agrieta y su luz se divide en tres: cada luz apunta a uno de los tres fragmentos que faltan.
- **El cristal tiene siete caras** (ver 3.1). Tres de ellas no tienen explicación.
- **Reservado:** la carta ya ha tenido otros dueños antes del capitán (ver ganchos).

### Lo que nunca se dice del todo
- De qué huyeron los precursores.
- Qué hay al otro lado del Arca.

---

## 2. Canon y continuidad

- La primera campaña (Ojo Rojo) **es lo que pasó de verdad**. Las campañas siguientes empiezan «después de cruzar la Frontera con la carta».
- En cada partida el capitán es el que elijas. La historia habla de «el capitán» sin fijar quién es.
- Lo que cada campaña deja hecho (fragmentos, villanos vencidos) se guarda en el legado y cambia los diálogos de las demás. Por ejemplo, si ya tienes el fragmento del Velo, el Enjambre lo huele.

---

## 3. Estructura de campañas

### 3.1 La carta como menú · En el juego (diseño de placas)
Tras ganar la primera campaña aparece un paso nuevo en «Nueva partida», antes de elegir capitán: el cristal de la carta con sus caras.

| Cara | Campaña | Estado en el menú |
|---|---|---|
| Roja | La Carta del Vacío (Ojo Rojo) | Siempre disponible; rejugable |
| Zumbido | El canto del Enjambre | Se enciende al ganar la primera campaña |
| Reflejo | El corazón del Velo | Se enciende al ganar la primera campaña |
| Eco | La ruta del Leviatán | Se enciende al ganar la primera campaña |
| Dorada | El Arca | Se enciende con los tres fragmentos |
| Agrietada I | — | **Reservada**: sin explicación |
| Agrietada II | — | **Reservada**: sin explicación |

- Una campaña que aún no esté programada sale como **luz dormida**: se ve, pero no se puede elegir. Así cada campaña se publica cuando esté lista, sin cambiar la historia.
- En el código las campañas son datos: nombre, cara, requisitos y sectores. Añadir una es añadir una entrada.

### 3.2 Orden libre y brillo de la carta
- Las tres campañas del medio se juegan en cualquier orden.
- **Dificultad:** cada fragmento que llevas hace brillar más la carta, y eso atrae a más enemigos. Con 0, 1 o 2 fragmentos la campaña es normal, más dura o mucho más dura. Se combina con las marcas que ya existen.
- Cada campaña tiene sus propios **trofeos** (ya preparados en el legado por campaña), su **nave alienígena** y su **estilo de cazas**.

---

## 4. Campañas

### 4.1 La Carta del Vacío (Ojo Rojo) · En el juego (fase 1 hecha, versión 0.8.0)
**Premisa:** eras el contramaestre de Ojo Rojo en Puerto Garfio. Le robas un carguero y la Carta del Vacío.

| Sector | Jefe | Estado |
|---|---|---|
| Cinturón de Kessa | Ojo Rojo | En el juego |
| Nebulosa del Velo (afueras) | La Reina (de avanzadilla) | En el juego; cambia el sentido |
| Frontera de la Armada | El Acorazado del Almirante Hask | En el juego |

**Cambios de la fase 1 (ya en el juego):**
1. **Diario de Ojo Rojo** (`vence1`). Ya no solo dice «la carta sigue por el Velo»: deja claro que Ojo Rojo iba a vender la carta a alguien que pagaba una fortuna, **el Comprador**, y que no sabía lo que tenía.
   - Propuesta: *«En su camarote encuentras un diario. Ojo Rojo iba a vender la carta a alguien a quien solo llama "el Comprador". La última entrada: "Paga demasiado. Algo no cuadra". La carta sigue hacia la Nebulosa del Velo.»*
2. **La Reina** es una reina de avanzadilla que anidó en las afueras del Velo siguiendo la luz de la carta. La Colmena Madre está en otra parte.
   - `jefe2`, propuesta: *«Zzz… pequeños cálidos… La luz que lleváis nos pertenece. Si caigo, mis hermanas cantarán más alto.»*
   - `vence2`, propuesta: *«El nido se apaga, pero muy lejos algo responde: un zumbido que viene de más allá del Velo. La carta brilla más que nunca y marca la Frontera de la Armada.»*
3. **Hask** deja caer que obedece a alguien.
   - Propuesta, añadida a `vence2`: *«Tengo órdenes de arriba, pirata. Y créeme: a ellos no querrás conocerlos.»*
4. **Final** (`final`). La carta se agrieta y su luz se divide en tres.
   - Propuesta: *«El Acorazado se parte en dos. Al cruzar la Frontera, la Carta del Vacío cruje y su luz se divide en tres: un zumbido, un reflejo y un eco frío. Y en el cristal, caras que nunca habías visto encenderse.»*
   - Tripulante: *«¿Tres rutas, capitán?»* Capitán: *«Tres rutas. Y un tesoro al final de todas.»*

5. **Cadena del Leviatán** (destino «Eco del Leviatán»). Al final, la carta ya no «queda en silencio»: guarda la nota del Leviatán, *un eco frío que apunta más allá de la Frontera* (la luz del Eco). El Leviatán que duerme en la Frontera es **el leviatán que falta** (gancho 7): no fue a morir al cementerio.

**Pregunta que resuelve:** ¿quién manda en el Cinturón? **Pregunta que abre:** ¿qué es la carta y quién la quiere de verdad?

### 4.2 El canto del Enjambre · En el juego (versión 0.18.0)
> El detalle está en [campana-enjambre.md](campana-enjambre.md). Donde haya diferencias con este apartado, manda ese documento.
- **Premisa:** la muerte de la Reina despertó a la colmena entera. La carta la atrae como una baliza. Hay que llegar a la Colmena Madre, que se tragó uno de los fragmentos.
- **Sectores:** las Colonias Caídas (colonias humanas infestadas; antes «Campos de Ámbar», que chocaba con la capitana Ámbar), las Galerías (asteroides huecos convertidos en nidos), la Colmena Madre.
- **Perseguidor:** la marea del Enjambre, que crece en vez de perseguir. Cuanto más tardas, más nidos hay en el mapa.
- **Jefe final:** la Colmena Madre.
- **Recompensas:** la nave Semilla del Enjambre y los cazas del Enjambre (Aguijón, Caparazón, Vaina, Medusa).
- **Resuelve:** por qué el Enjambre quiere la luz: la carta es parte de la llave de su jaula.
- **Abre (en el juego):** *«Hay otra que canta».* La señal que llamaba a la Colmena Madre no venía de la carta, sino de mucho más lejos.

### 4.3 El corazón del Velo · En el juego (versión 0.21.0)
> El plan detallado está en [campana-velo.md](campana-velo.md). Donde haya diferencias con este apartado, manda ese documento.
- **Premisa:** los cristales del Velo leen la carta y ponen pruebas antes de entregar su fragmento. Hay menos combate y más decisiones, acertijos y eventos.
- **Sectores propuestos:** Bancos de niebla (las afueras, ya conocidas), las Salas de Cristal, el Archivo.
- **Perseguidor:** una expedición de la Armada que sigue tu rastro para estudiar los cristales, al mando de un oficial de Hask.
- **Jefe final:** el Archivero, una inteligencia de cristal. Puede no ser un combate, o serlo solo si fallas sus pruebas.
- **Recompensas:** la nave Prisma y los cazas del Velo (Esquirla, Geoda, Drusa, Halo).
- **Resuelve:** qué es la carta (un fragmento de la llave del Arca) y quién la hizo.
- **Abre (fase 1 lo insinúa, aquí se desarrolla):** **los portadores anteriores.** El Archivo guarda la memoria de otros que llevaron la carta. Uno fracasó (en el final cálido se sabe que fue Varo) y otro sigue vivo (sin resolver).
- **En el juego:** el Archivero puede no ser un combate (examen final con resonancia 60 o más). Zhe recupera la voz en el final cálido.

### 4.4 La ruta del Leviatán · En el juego (versión 0.14.0)
> **Campaña principal del juego.** El plan detallado y actualizado está en [campana-leviatan.md](campana-leviatan.md): 4 sectores y Cantores aliados. Donde haya diferencias con este apartado, manda ese documento.
- **Premisa:** sigues a los leviatanes moribundos hasta su cementerio. Allí está el tercer fragmento y la memoria de dónde está el Arca.
- **Base que ya existe:** el destino «Eco del Leviatán» y su cadena.
- **Sectores propuestos:** la Corriente de los Ecos, la Migración, el Cementerio.
- **Perseguidor:** balleneros de hueso, cazadores que despiezan leviatanes y trabajan para el Comprador.
- **Jefe final:** un leviatán anciano que no quiere dejar pasar a nadie, o el capitán ballenero subido a uno.
- **Recompensas:** la nave Ballena del vacío y los cazas del Leviatán (Raya, Galápago, Erizo, Rémora).
- **Resuelve:** qué es el «tesoro del Leviatán»: el cementerio es la antesala del Arca.
- **Abre (reservado):** **el leviatán que falta.** En el cementerio hay un hueco: uno no fue a morir, o un huevo eclosionó.

### 4.5 El Arca · En construcción (sectores 1 y 2 en el juego, versión 0.24.0)
> Plan detallado y validado: [campana-arca.md](campana-arca.md). Jefe final: el Guardián del Arca (Hask es lugarteniente). Final con decisión: cruzar o sellar.
- **Requisito:** los tres fragmentos.
- **Premisa:** más allá del cementerio está el Arca, sellada. Todos los que querían la carta llegan a la vez.
- **Sectores propuestos:** la Antesala, los Anillos, el Corazón del Arca.
- **Perseguidores:** convergen Hask, Ojo Rojo reconstruido y los cazadores del Comprador.
- **Jefe final:** por decidir. Hay dos candidatos: Hask con tecnología precursora, o el guardián del Arca.
- **Recompensas:** la nave Arca precursora y los cazas precursores (Obelisco, Monolito, Astrolabio, Aureola).
- **Resuelve:** el tesoro. El Arca es una puerta, y los precursores la cruzaron.
- **Abre (reservado):** ¿de qué huían? Las dos caras agrietadas de la carta siguen sin explicación.

---

## 5. Facciones humanas

| Facción | Quiénes son | Naves y cazas | Papel en el arco |
|---|---|---|---|
| **La Armada** | El poder oficial de la Frontera. Disciplina, cuñas grises, oro. | Ballena, Almirante, Colmena · Halcón, Ariete, Mortero, Socorro | Rival de fondo en todas las campañas: también busca los fragmentos. **Reservado:** Hask obedece a alguien de más arriba. |
| **La Hermandad de la Bandera Negra** | El consejo de capitanes piratas al que respondía Ojo Rojo. | Cuervo, Bandera Negra, Sombra · Navaja, Calavera, Polvorín, Matasanos | Te quieren cobrar la traición, o reclutarte. La Bandera Negra fue su nave insignia. |
| **El Gremio** | Mercaderes y contrabandistas de lujo, con casinos y rutas privadas. | Garza, Golondrina, Fortuna · Vencejo, Cofre, Joyero, Mariposa | Venden a todos. Madre Okoro fue de las suyas, e Ilse les debe dinero. |
| **La Orden Peregrina** («los Cantores») | Un culto que venera a los leviatanes como dioses. Tiene templos y naves hospital. Todo el mundo los llama los Cantores; ya salen en la cadena del Leviatán. | Samaritana, Peregrina · Novicia, Custodia, Incensario, Ángel | Aliada o enemiga según lo que hagas en la ruta del Leviatán. **Reservado:** su profecía habla de cinco cantos y solo se cumplen cuatro. |
| **El taller** | Chatarreros, mineros, cargueros de siempre. | Mula, Tortuga, Remiendo, Morsa · Avispa, Escarabajo, Tábano, Libélula | La gente corriente del vacío; el punto de partida. |

---

## 6. Personajes

| Personaje | Estado | Notas |
|---|---|---|
| **Ojo Rojo** | En el juego | Cae en Kessa, pero no muere. **Reservado:** vuelve medio mecánico, reconstruido por el Comprador, como cazador de fragmentos. |
| **Almirante Hask** | En el juego | Si sobrevive, es el rival recurrente. **Reservado:** recibe órdenes de alguien que sabe de los precursores. |
| **La Reina** | En el juego | Reina de avanzadilla del Enjambre (fase 1). |
| **El Comprador** | Fase 1 (solo nombrado) | Nunca se le ve; como mucho se le oye por un comunicador. Paga por la carta, reconstruye a Ojo Rojo y financia a los balleneros. Es la facción o el villano para después del Arca. |
| **La Colmena Madre** | En el juego | Jefa final del Enjambre, en dos combates (fuera y su corazón). |
| **El Archivero** | En el juego | Jefe del Velo. Con resonancia alta es un examen y no un combate. |
| **Los portadores anteriores** | En el juego (Velo) | La carta tuvo otros dueños. Uno fracasó (Varo, contado por el Archivero) y otro sigue vivo: rival futuro o precuela. |

### Capitanes: arcos personales · En el juego (versión 0.10.0)
Tres capítulos por capitán, que se desbloquean con la maestría (niveles 1, 3 y 5) y se ven al empezar la siguiente partida con él. Con la maestría 5 aparece su **evento personal**: una decisión que se guarda en `LEG.arcos[id].fin` para enlazarla en el futuro. Todo está en `js/arcos.js`; los capítulos se repasan en la bitácora, pestaña «Historias».

| Capitán | Arco | Lo que queda abierto |
|---|---|---|
| Capitán Varo | El hombre sin pasado: la carta le resulta familiar, un minero dice que pasó por Kessa hace veinte años sin envejecer, y una de las marcas de la carta es su cicatriz. Evento: una baliza con su propia voz («no la lleves al Arca… no otra vez»). | Es uno de los portadores anteriores, y quizá no la primera vez que empieza. |
| Nera la Roja | La Viuda Roja: su nave se hundió con bandera falsa, en un encargo pagado por el Comprador. Evento: el pecio de la Viuda. | Por qué quería el Comprador hundirla. |
| Ilse la Contrabandista | La deuda: era con Okoro, que se la vendió a la dueña de la Fortuna; esta se la perdona a cambio de la carta. Evento: la cobradora. | La deuda nunca se cierra; la dueña quiere la carta. |
| Doc Marrow | Órdenes de arriba: operó a Hask y a un almirante del alto mando, al que le implantó algo que brillaba como la carta. Hask le avisa: «ellos también lo saben». Evento: el expediente. | Quiénes son «ellos»; el implante precursor del alto mando. |
| Hessel Garra | Piezas ajenas: lo montó el mismo cirujano que a Ojo Rojo, y el Comprador habla con él: «tus piezas son mías». Evento: arrancar o no el chip de rastreo. | El Comprador vendrá a por sus piezas. |
| Madre Okoro | La partida pendiente: la dueña de la Fortuna fue su aprendiz y le robó sus rutas. Evento: la partida en su mesa. | Siempre habrá revancha. |
| Zhe la Silente | La voz perdida: los cristales del Velo se quedaron su voz, que suena en la carta y «habla sin ella». Evento: una esquirla con su eco. | Su voz está en el corazón del Velo: la recupera en el final cálido de esa campaña (epílogo de su arco). |
| Barón Vantor | Las tierras del Barón: la Orden se las quitó porque bajo ellas duerme un leviatán; la profecía dice que el quinto canto lo entonará su sangre. Evento: peregrinación en sus tierras. | El quinto canto (gancho 8). |

El Comprador ya tiene retrato: una silueta a contraluz con dos puntos de luz dorada. Nunca se le ve la cara.

### Arcos (planteamiento original)
| Capitán | Hilo |
|---|---|
| Capitán Varo | El «de siempre»: no tiene pasado conocido. **Reservado:** que sea uno de los portadores anteriores sin saberlo. |
| Nera la Roja | Busca la nave que le hundieron, y a quien la hundió. |
| Ilse la Contrabandista | Le debe al Gremio una cantidad que no para de crecer. |
| Doc Marrow | Cirujano de la Armada que sirvió con Hask. Sabe algo de las «órdenes de arriba». |
| Hessel Garra | Mercenario a medio reconstruir. Lo reconstruyeron las mismas manos que a Ojo Rojo: las del Comprador. |
| Madre Okoro | Fue reina del contrabando en el Gremio. Conoce a la dueña de la Fortuna. |
| Zhe la Silente | Asesina sin voz. Perdió la voz en el Velo: los cristales «se la quedaron». |
| Barón Vantor | Noble arruinado. La Orden Peregrina se quedó con sus tierras. |

---

## 7. Naves: su pequeña historia · En el juego (versión 0.9.0)

Cada nave bloqueada tiene un **evento en partida** (sale aparte de los demás, una de cada cinco veces como mucho). Superarlo **rebaja su licencia a la mitad**. Al comprar la licencia sale una **escena corta** con su historia. El código está en `EVENTOS` (`nv_*`, en `datos.js`) y en `ESCENAS` (`nave_*`, en `campana.js`). Personajes nuevos con retrato: la dueña de la Fortuna, la capitana de la Samaritana y un cantor de la Orden.

| Nave | Gancho |
|---|---|
| Morsa | Rompehielos de una mina helada del Velo que abandonaron con prisa. |
| Bandera Negra | La nave insignia de la Hermandad. No se compra: se roba. |
| Samaritana | Nave hospital de la Orden. Su capitana desertó para curar a quien lo necesitara. |
| Sombra | Prototipo furtivo de la Armada, «perdido» en unas maniobras. |
| Colmena | Portacazas dado de baja por la Armada y revendido por piezas. |
| Remiendo | Hecha con restos de tres naves que nadie recuerda. Una de ellas lleva una marca precursora: la carta la reconoce (pista de los precursores, sin explicar). |
| Almirante | El viejo crucero de Hask. Él lo sabe. |
| Golondrina | Nave correo que lleva a bordo una carta que nunca llegó a su destino. |
| Peregrina | Nave templo de la Orden; sus vidrieras muestran un leviatán. |
| Fortuna | Se gana en una partida contra la dueña del casino, que hace trampas. |
| Semilla, Prisma, Ballena del vacío, Arca | Se ganan en su campaña. La Ballena del vacío y la Semilla ya están en el juego. |

---

## 8. Ganchos abiertos

| # | Gancho | Cómo empieza | Hacia dónde puede ir | Estado |
|---|---|---|---|---|
| 1 | **Las caras agrietadas de la carta** | Dos caras oscuras en el menú de campañas, sin explicación. | Cualquier campaña nueva: precuela, de la Armada, de la Hermandad… | En el juego |
| 2 | **El Comprador** | El diario de Ojo Rojo: «Paga demasiado. Algo no cuadra». | Villano o facción para después del Arca. | En el juego |
| 3 | **Los portadores anteriores** | Grabadas en la carta hay marcas de otros dueños; el capitán las ve al cruzar la Frontera. | El Archivo del Velo; un rival que también quiere la carta. | En parte: el Archivo del Velo lo cuenta (Varo fracasó). Falta el que sigue vivo. |
| 4 | **La puerta del Arca** | El final de la primera campaña: «un tesoro al final de todas». | El final del arco: los precursores huyeron de algo. | En el juego (insinuado) |
| 5 | Por encima de Hask | «Tengo órdenes de arriba». | Campaña dentro de la Armada; el alto mando sabe de los precursores. | En el juego (una frase) |
| 6 | «Hay otra que canta» | Al vencer a la Colmena Madre. | Otra colmena, u otra arma precursora. | En el juego (final del Enjambre) |
| 7 | El leviatán que falta | Un hueco en el cementerio. Es el que duerme en la Frontera (cadena del Leviatán). | Un leviatán vivo, o una cría; aliado o amenaza. | Plantado (cadena del Leviatán) |
| 8 | La profecía peregrina | «Cinco cantos»; solo se cumplen cuatro. | La Orden como protagonista de algo posterior. | Reservado |
| 9 | Arcos de capitán | Se cierran a medias; la decisión del evento final queda guardada. | Una última escena de cada capitán, según lo que eligió. | En el juego |
| 10 | Páginas de la bitácora | El diario precursor se completa por partes («12 de 15 páginas»). | Las páginas que faltan llegan con contenido nuevo. | Reservado |

---

## 9. Reglas para no romper nada

- No explicar nunca de qué huyeron los precursores ni qué hay tras el Arca.
- No matar a Ojo Rojo, a Hask ni al Comprador de forma definitiva.
- No mostrar la cara del Comprador.
- No dar nombre propio a los precursores.
- Las caras agrietadas no se explican hasta que exista su campaña.
- Toda campaña nueva debe colgar de una cara de la carta y tener al menos un personaje o facción de este documento.
