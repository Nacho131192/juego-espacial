# Cinemáticas · Guion de lo que hay y lista de lo que falta

Redactado el 17-12-2026 a partir del código (versión 0.26.0, más el bloque C del Arca, que aún no tiene commit). Recoge todas las cinemáticas del juego, plano a plano, y lo que queda por hacer. La historia de fondo está en [historia.md](historia.md); la lista general de pendientes, en [pendientes.md](pendientes.md).

**Qué cuenta como cinemática aquí:** una animación a pantalla completa que el jugador mira. Las **escenas de diálogo** (`charla`, con retratos y bocadillos) no son cinemáticas. Solo se citan cuando van pegadas a una.

---

## Resumen

| Cinemática | Archivo | Campaña | Voces | Duración | Estado |
|---|---|---|---|---|---|
| Prólogo: la huida de Puerto Garfio (A1, rehecha en la 0.28.0) | `juego/js/cine-a1.js` | Ojo Rojo | Sí (41 MP3) | unos 110 s | En el juego |
| Caída del jefe | `juego/js/transicion.js` | Todas | No | 2,6 s (élite: 1,6 s) | En el juego |
| Carta de navegación y salto | `juego/js/transicion.js` | Todas | No | 9,2 s | En el juego |
| Victoria: el Acorazado partido | `juego/js/transicion.js` | Solo Ojo Rojo | No | 9,2 s | En el juego |
| Derrota: la nave a la deriva | `juego/js/transicion.js` | Todas | No | 3,2 s + 7,6 s | En el juego |
| La puerta del Arca (cruzar o sellar) | `juego/js/arca.js` | Arca | No | 6 s o 6,5 s | Hecha, sin commit |

---

## 1. Prólogo · «La huida de Puerto Garfio»

**Cuándo sale:** al empezar la primera partida. Sale siempre, tanto si eliges «Jugar el prólogo» (después viene el combate guiado de la huida) como si eliges «Saltarlo». No sale si los diálogos están desactivados en las opciones.

**Cómo está hecha:**
- Una «película» de 320×180 píxeles que se amplía ×2. Los primeros planos no amplían imágenes: vuelven a dibujar los personajes más grandes, con el mismo tamaño de píxel.
- Franjas negras de cine arriba y abajo. El subtítulo va en la franja de abajo: el nombre de quien habla en color y la frase debajo (en cursiva y gris si habla el narrador).
- Fundido a negro de 0,35 s al empezar y al acabar cada plano. Un plano dura lo que pone su ficha o, si la voz es más larga, hasta que termina la última frase y medio segundo más.
- Música propia (`prologo`) a la mitad de volumen, que baja todavía más mientras alguien habla. Ambiente de fondo: `pirata`.
- **Controles:** tocar, Espacio o Intro pasan al plano siguiente; Escape o el botón «Saltar ▸» la terminan.
- **Lo que cambia según la partida:** el capitán es el que elegiste, con su voz (hay ocho). Los tripulantes son los dos primeros de tu tripulación, con su nombre en el subtítulo; las voces solo cubren a Rook, Ondo, Ixa y Brask, y cualquier otro usa la de Brask. Las frases cambian según el género del capitán («Capitán/Capitana», «el/la contramaestre», «Cogedlo/Cogedla»). La nave del hangar es la tuya.

**Reparto de voces** (ElevenLabs v3, generadas una vez con `herramientas/voces_prologo.py`):

| Papel | Voz |
|---|---|
| Narrador | daniel |
| Guardia del pasillo | sam |
| Guardia de la persecución | callum |
| Ojo Rojo | fin |
| Varo · Nera · Ilse · Marrow | brian · domi · charlotte · george |
| Hessel · Okoro · Zhe · Vantor | arnold · dorothy · sarah · bill |
| Rook · Ondo · Ixa · Brask | lily · antoni · matilda · adam |

### Plano 0 · Cartón de título (3 s)
*Negro con estrellas que se desplazan despacio.* Aparece y se desvanece el texto:
> PRÓLOGO
> **La huida de Puerto Garfio**

Música: intensidad 0.

### Plano 1 · Puerto Garfio desde fuera (7 s)
*Fondo de espacio que se desplaza despacio. La guarida de Ojo Rojo flota en el centro y dos focos amarillos barren el vacío. Tres cazas piratas están atracados en la estación y una luz roja parpadea en lo alto. Un caza de patrulla verde cruza la pantalla de izquierda a derecha.*

> **NARRADOR** *(grave, pausado)*: Puerto Garfio. La guarida de Ojo Rojo, el pirata más temido del Cinturón de Kessa.

### Plano 2 · El hangar (8,4 s)
*Interior del hangar en penumbra, con dos grúas y sus cables oscilando. En el centro, tu carguero amarrado, meciéndose un poco. Tres piratas cruzan la pantalla cargando cajas. Luz cálida bajo las grúas y un brillo azul arriba.*

> **NARRADOR** *(grave)*: Llevas meses siendo su contramaestre. Esta noche, por fin, te vas… y no piensas irte con las manos vacías.

### Plano 3 · El pasillo en penumbra (8 s)
*Pasillo metálico con puertas y pilotos rojos. Un guardia con farol mira hacia la izquierda. El capitán entra por la izquierda con pasos metálicos, y entre el segundo 2 y el 4,8 se queda quieto, agazapado. Al terminar de hablar, el guardia se da la vuelta y se va por la derecha. El capitán sigue andando.*

> **GUARDIA PIRATA** *(bostezando, aburrido)*: Otra noche de guardia… y el jefe de juerga en la cantina.

### Plano 4 · El camarote de Ojo Rojo (5,4 s)
*Suena la puerta. El camarote: estandarte rojo con calavera, mesa con mapas, una vela, un cofre y un ojo de buey con estrellas. Al fondo, en un pedestal, la Carta del Vacío brilla en cian. El capitán cruza la sala hasta el pedestal y se para.*

Sin diálogo.

### Plano 5 · La Carta del Vacío (6,6 s)
*Fondo negro. La carta en grande, flotando, con rayos cian que giran despacio a su alrededor y chispas que suben. Suena el efecto de «escudo».*

> **NARRADOR** *(en voz baja, con misterio)*: La Carta del Vacío. Un cristal que marca la ruta al tesoro del Leviatán.

### Plano 6 · Primer plano del capitán (2,6 s)
*La cara del capitán en grande, iluminada de cian desde abajo, respirando.*

> **CAPITÁN** *(en voz baja, satisfecho)*: Ya es mía.
> *(Okoro y Vantor dicen «Por fin… ya es mía.», porque con «Ya es mía» sus voces salían con acento.)*

### Plano 7 · Coge la carta (3,2 s)
*El camarote otra vez. El capitán estira el brazo y la carta baja hasta su mano; la luz cian se va con ella. En el segundo 1,1 salta la alarma: haz rojo giratorio y destellos rojos.*

Sin diálogo. Música: intensidad 2. La alarma suena cada 1,1 s desde aquí hasta el final.

### Plano 8 · Ojo Rojo por el intercomunicador (4,4 s)
*Una pantalla de intercomunicador con marco metálico. Dentro, Ojo Rojo en grande, teñido de rojo, con líneas de barrido, interferencias y la imagen temblando.*

> **OJO ROJO · POR EL INTERCOMUNICADOR** *(gritando, furioso)*: ¿¡Quién anda en mi camarote!? ¡Que nadie salga del puerto!

### Plano 9 · La huida por el pasillo (12,4 s)
*El pasillo pasa a toda velocidad. El primer tripulante corre delante y el capitán detrás, botando. A partir del segundo 3,6 entran tres guardias piratas por la izquierda, persiguiéndolos. Alarma roja.*

Música: intensidad 3.

> **TRIPULANTE 1** *(jadeando, con prisa)*: ¡Capitán, por aquí! Los guardias bajan a la bodega.
> **GUARDIA PIRATA** *(gritando)*: ¡Ahí está! ¡Es el contramaestre! ¡Cogedlo!
> **TRIPULANTE 2** *(con urgencia)*: Hay que llegar al puente del carguero y soltar amarras. ¡Ya!

### Plano 10 · El capitán a contraluz (3,6 s)
*Fondo oscuro con un resplandor naranja. La silueta del capitán, a contraluz, de pie en el centro. Sigue la alarma.*

> **CAPITÁN** *(con determinación)*: Pues abrámonos paso.

*Fin. Si elegiste jugar el prólogo, empieza el combate guiado de la huida y después la escena de diálogo `inicio`.*

---

## 2. Caída del jefe (dentro del combate)

**Cuándo sale:** al vencer a un jefe o a una élite (lugarteniente), en cualquier campaña.

1. **Cámara lenta:** el combate va al 40 % durante 0,9 s (0,5 s con una élite).
2. **Cadena de explosiones:** el jefe tiembla y parpadea en blanco mientras estallan explosiones pequeñas sobre él, cada 0,11 a 0,17 s. Dura 2,6 s (1,6 s con una élite).
3. **Golpe final:** una explosión grande, un destello blanco que llena la pantalla, la pantalla tiembla y una onda expansiva doble (dorada y naranja) se abre.
4. **Sello** sobre la interfaz:
   > **¡[Nombre] derrotado/a!**
   > Sector N superado *(o «Élite abatida»)*

   El nombre es la primera parte del nombre del enemigo. Salen en femenino «brasa», «escarcha», «centinela» y «reina».

---

## 3. Carta de navegación y salto hiperespacial

**Cuándo sale:** al pasar de un sector al siguiente, en cualquier campaña. Un toque salta a la llegada y otro la termina.

**Parte 1 · La carta (3,6 s).** Fondo oscuro con cuadrícula y estrellas.
- Arriba: «CARTA DE NAVEGACIÓN» y debajo «Rumbo al sector II» (o el que toque).
- Los sectores son esferas con los colores de cada uno, con «SECTOR I» y su nombre debajo. Con tres sectores van en su sitio de siempre; con cuatro o más, en zigzag.
- Al sector recién vencido le cae encima un **sello rojo de «VENCIDO»**; los anteriores ya lo tienen puesto.
- La ruta nueva se dibuja punteada en dorado y una flecha (tu nave) la recorre.
- La cámara se acerca al sector de destino y la pantalla se funde a negro.

**Parte 2 · El salto (3 s).** Suena el salto.
- Las estrellas se estiran en líneas.
- Se abre un túnel con los colores del sector de destino: rayas que vienen hacia ti y anillos que se expanden.
- Tu nave, en el centro, tiembla con las toberas a tope.
- Acaba en un destello blanco.

**Parte 3 · La llegada (2,6 s).** Suena «nivel».
- El fondo de espacio del sector nuevo. Tu nave entra desde la izquierda.
- Un panel con «SECTOR III», el nombre del sector escribiéndose letra a letra con cursor parpadeante y, debajo, la descripción del sector.
- Fundido a negro.

---

## 4. Victoria final · El Acorazado partido en dos

**Cuándo sale:** solo en la campaña de Ojo Rojo, después de la escena de diálogo `final` y antes de la pantalla de victoria. El primer toque salta al título y el segundo la termina. Dura 9,2 s.

1. **0 s:** explosión grande y destello blanco. El fondo es el del jefe del sector 3.
2. **0 a 5 s:** el Acorazado se parte en dos. Las mitades se separan girando, con fuego en el corte, y se apagan hacia el segundo 7. Cuarenta restos salen volando.
3. **Todo el rato:** tu nave cruza en primer plano, de izquierda a derecha.
4. **De 2,6 a 8,4 s:** la tripulación lanza **fuegos artificiales** de seis colores (oro, amarillo, rosa, cian, verde y violeta).
5. **5,8 s:** suena la fanfarria. Caen una a una las letras de **VICTORIA**, en oro, y un brillo las recorre.
6. **6,7 s:** debajo aparece:
   > EL ALMIRANTE HA CAÍDO · LOS TRES SECTORES SON TUYOS
7. Fundido a negro y pantalla de victoria:
   > **El Almirante ha caído**
   > Eres la leyenda más temida de los tres sectores. Las cantinas cantarán tu nombre.

---

## 5. Derrota

**En el combate (3,2 s).**
- Suena la derrota y el combate se ralentiza (30 % y después 55 %).
- **En tierra:** el capitán se desploma de lado con un pequeño rebote. **En el espacio:** la nave tiembla entre explosiones pequeñas y a los 1,7 s estalla.
- El color se apaga y se cierra una viñeta roja.
- A los 1,3 s aparece un sello gris:
  > **Has caído** *(o «Nave destruida»)*
  > Fin de la travesía
- Fundido a negro.

**La nave a la deriva (7,6 s).** El primer toque salta al texto y el segundo la termina.
- Espacio negro con estrellas lentas.
- Tu nave, en gris y oscurecida, deriva girando despacio mientras la cámara se aleja.
- Las siete luces de las ventanillas se apagan una a una, con un parpadeo antes de cada una.
- Las toberas parpadean y se apagan hacia el segundo 2,6.
- La baliza de emergencia roja parpadea cada vez más despacio hasta callarse en el segundo 6.
- Saltan chispas en el casco y sale humo que se queda atrás.
- **4,2 s:** aparece el texto:
  > **TU VIAJE ACABA AQUÍ**
  > PERO TU NOMBRE SIGUE CORRIENDO DE BOCA EN BOCA

---

## 6. La puerta del Arca (cruzar o sellar)

**Estado:** hecha en `juego/js/arca.js` (bloque C de la fase 3), **todavía sin commit**.

**Cuándo sale:** al vencer al Guardián. El orden es:
1. Escena de diálogo `arc_final`: la puerta se abre.
2. La decisión: «Cruzar la puerta» o «Sellarla con la llave».
3. Esta animación.
4. La escena de diálogo `arc_epilogo`, que se lee sobre el último fotograma de la animación, quieto.
5. La pantalla de victoria.

**El decorado, igual en las dos versiones:** la puerta entre dos columnas de obsidiana con glifos dorados que laten. Marco dorado, suelo de losas con vetas de oro y polvo de luz que sube. Dentro de la puerta, una luz blanca con un halo.

### Cruzar (6 s)
- Suena el zumbido de «nivel». Tu nave sube desde abajo hacia la puerta, cada vez más pequeña, y se pierde en la luz hacia el segundo 4.
- El halo crece hasta llenar la pantalla. A los 3,4 s suena el efecto de «escudo» y todo se funde **en blanco**.

### Sellar (6,5 s)
- **1 s:** suena la alarma y las dos hojas de obsidiana empiezan a cerrarse.
- **3,2 s:** la puerta se cierra con un golpe (explosión grande). Los glifos se apagan.
- **De 3,6 a 4,6 s:** arriba, las tres gemas de la carta (Zumbido, Reflejo y Eco) se apagan una a una, cada una con un clic.
- **De 5 a 6,3 s:** todo se funde **en negro**.

### Las escenas de diálogo que la rodean (resumen)
- **`arc_final`:** el coloso se arrodilla, sus tres gemas se apagan y la puerta se abre. Sale una luz blanca y la carta deja de cantar. Hay líneas extra para Varo (el Guardián le dice «…Otra vez.» y él contesta «Otra vez. Ya lo sé.»), para Zhe si recuperó la voz y para quien acabó el Velo con el final frío (habla el Archivero). Cierra un tripulante: «¿Y ahora qué, capitán?».
- **`arc_epilogo`:** con «cruzar», la última entrada del diario antes de entrar en la luz; con «sellar», el diario días después. Después, el epílogo del capitán según lo que eligió en su arco (dos variantes por capitán, más una genérica). Al final se enciende solo el comunicador y habla el Comprador, a contraluz, con dos puntos de luz dorada: «Buen trabajo, capitán. Yo también estuve delante de esa puerta, hace mucho. Algún día te contaré qué elegí.»
- **La pantalla de victoria:** «Cruzas la puerta · Nadie sabrá nunca qué había al otro lado. Tú sí.» o «La puerta, sellada · La carta ya no canta. Lo que hay detrás sigue esperando.»

---

## 7. Lo que falta por hacer

### 7.1 Por campaña

Hoy, la única campaña con apertura cinemática es la de Ojo Rojo (el prólogo). Ninguna campaña, salvo Ojo Rojo y el Arca, tiene un final animado: las demás pasan de la escena de diálogo `…_final` directamente a la pantalla genérica «Campaña superada · La carta guarda una luz más».

| # | Cinemática | Campaña | Qué tiene que contar (según la historia) | Qué hay ahora |
|---|---|---|---|---|
| 1 | **Final de Ojo Rojo: la carta se agrieta** | Ojo Rojo | Al cruzar la Frontera, la carta cruje y su luz se divide en tres: un zumbido, un reflejo y un eco frío. Se encienden caras del cristal que nunca se habían visto. Es el puente hacia las otras tres campañas. | Solo se cuenta con texto en la escena `final`. La animación del Acorazado no lo muestra. |
| 2 | **Apertura del Leviatán** | Leviatán | La carta guarda el canto del Leviatán que duerme en la Frontera. Ese eco apunta a la migración de los leviatanes moribundos hacia su cementerio. Los balleneros de hueso siguen la misma ruta. | Escena de diálogo `lev_inicio`. |
| 3 | **Final del Leviatán** | Leviatán | El Leviatán Anciano vuelve a cantar. El cementerio es la antesala del Arca, sellada hasta reunir los tres fragmentos. Se ve un hueco: el leviatán que falta. La carta se queda el fragmento del Eco. | Escena de diálogo `lev_final` y pantalla genérica. |
| 4 | **Apertura del Enjambre** | Enjambre | La muerte de la Reina despertó a toda la colmena, que oye la carta como una baliza. Las colonias caen, y la Armada declara la cuarentena con orden de quemarlo todo. | Escena de diálogo `enj_inicio`. |
| 5 | **Final del Enjambre** | Enjambre | La Colmena Madre cae y se recupera el fragmento del Zumbido. La carta es parte de la llave de la jaula del Enjambre. Queda abierto: «Hay otra que canta». | Escena de diálogo `enj_final` y pantalla genérica. |
| 6 | **Apertura del Velo** | Velo | La luz del Reflejo apunta al corazón del Velo. Los cristales leen la carta y examinan a quien la lleva. La expedición de Venn sigue tu rastro. | Escena de diálogo `vel_inicio`. |
| 7 | **Final del Velo, en dos versiones** | Velo | **Cálido:** el Archivero revela qué es la carta (un fragmento de la llave del Arca), cuenta que Varo fue un portador que fracasó y que otro sigue vivo, y Zhe recupera su voz. **Frío:** el fragmento se entrega sin conversación. | Escena de diálogo `vel_final` (con sus dos versiones) y pantalla genérica. |
| 8 | **Apertura del Arca** | Arca | Con los tres fragmentos, la carta vuelve a ser una llave entera y canta tan fuerte que la oye toda la Frontera. Acuden todos a la vez: Hask con la flota, Ojo Rojo reconstruido y los cazadores del Comprador. | Escena de diálogo `arc_inicio`. |
| 9 | **La puerta del Arca** | Arca | — | Hecha, falta el commit (apartado 6). Ver también 7.2. |

**Reglas que deben respetar** (historia.md §9): no se dice de qué huyeron los precursores ni qué hay tras el Arca; Ojo Rojo, Hask y el Comprador no mueren; no se ve la cara del Comprador; los precursores no tienen nombre; las caras agrietadas no se explican.

### 7.2 Cosas comunes a todas

10. **Un motor de cinemáticas reutilizable.** Todo lo del prólogo (planos, luz, franjas, subtítulos, voces, fundidos, saltar) está metido dentro de `cinematicaPrologo`. Antes de hacer las cinemáticas nuevas conviene sacarlo a un módulo común, para que cada una sea una lista de planos como la del prólogo.
11. **Decidir si las cinemáticas nuevas llevan voz.** Solo el prólogo tiene voces. Generarlas cuesta dinero (ElevenLabs a través de Pollinations, que cobra por uso) y cada frase del capitán se multiplica por ocho voces, y las de tripulante por cuatro y por género. La alternativa es subtítulos sin voz, o voz solo para el narrador.
12. **Pantalla de victoria propia** para el Leviatán, el Enjambre y el Velo (título y texto en `CAMP_DATOS`). Hoy usan la genérica.
13. **Carta de navegación por campaña.** La transición entre sectores es igual en todas. Podría llevar el color o el símbolo de la cara de la carta de cada campaña.
14. **La animación de la puerta no tiene música propia** ni voces. Solo efectos sueltos (nivel, escudo, alarma, explosión y clic).
15. **Voces del prólogo para los tripulantes nuevos.** Solo Rook, Ondo, Ixa y Brask tienen voz. Cualquier otro tripulante habla con la de Brask, aunque su nombre salga bien en el subtítulo.
16. **Epílogos de los capitanes** (gancho 9). Hoy son texto dentro de `arc_epilogo`. Si se quiere, podrían tener un plano propio por capitán.

### 7.3 Orden propuesto
1. Hacer commit del bloque C del Arca (la puerta), que ya está hecho.
2. Sacar el motor de cinemáticas del prólogo (punto 10) y decidir lo de las voces (punto 11).
3. El final de Ojo Rojo con la carta agrietándose (punto 1): es el puente que explica todas las demás campañas.
4. Las aperturas y los finales de las campañas del medio (puntos 2 a 7), en el orden en que se juegan más.
5. La apertura del Arca (punto 8).
6. Los retoques comunes (puntos 12 a 16).
