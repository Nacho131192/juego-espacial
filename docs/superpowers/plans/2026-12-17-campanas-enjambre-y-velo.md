# Campañas del Enjambre y del Velo · Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir de una sola vez, una tras otra, las campañas completas del Enjambre (3 sectores) y del Velo (3 sectores), con sus catálogos de diseño, enemigos, armas, escenarios, mecánicas, jefes, finales y recompensas.

**Architecture:** Cada campaña vive en su archivo (`juego/js/enjambre.js`, `juego/js/velo.js`), como `leviatan.js`: añade sus datos a `CAMP_DATOS`, `ENEM`, `IA_NUEVAS`, `ARMAS`, `ESCENAS`, `EVENTOS`, `TIPOS`, `LLEGADAS` y `SHIPS` con `Object.assign`/`push`. Antes, una tarea de base añade a los motores comunes (mapa, combate, escenarios, armas) los enganches genéricos que hoy están cableados para el Leviatán, para que las dos campañas se enchufen sin tocar el código de las demás.

**Tech Stack:** JavaScript sin dependencias en el navegador (canvas), arte en primitivas (`gfx.js`, `arte.js`), pruebas con Playwright en `pruebas/ejecutar.js` (`npm run pruebas`, o `node pruebas/ejecutar.js <filtro>` para las que contienen el filtro en el nombre).

**Spec:** [docs/campana-enjambre.md](../../campana-enjambre.md) y [docs/campana-velo.md](../../campana-velo.md). Historia: [docs/historia.md](../../historia.md). Modelo ya construido: [docs/campana-leviatan.md](../../campana-leviatan.md) y `juego/js/leviatan.js`.

## Global Constraints

- **Rama:** todo el trabajo en `campanas/enjambre-velo`, creada desde `main`. Un commit por tarea. No se une a `main` ni se sube a GitHub hasta que el usuario lo pida.
- **Orden:** primero el Enjambre entero (tareas 2 a 13), después el Velo (tareas 14 a 22). La tarea 1 (base común) va antes de las dos.
- **Pruebas:** al final de cada tarea, `node pruebas/ejecutar.js <filtro de la tarea>` en verde; al cerrar cada sector, `npm run pruebas` entero en verde (hoy: 28 correctas). La campaña de Ojo Rojo y la del Leviatán no cambian: sus pruebas deben seguir pasando sin tocarlas.
- **Versión:** al cerrar cada sector, `node herramientas/version.js menor`: Enjambre 0.16.0, 0.17.0 y 0.18.0; Velo 0.19.0, 0.20.0 y 0.21.0.
- **Fases 0 sin esperar:** el usuario ha pedido hacerlo todo seguido. En las tareas de catálogo (2 y 14) se generan 2 o 3 alternativas de cada diseño y **el implementador elige** la que mejor encaje (legible a tamaño real, distinta de lo que ya hay, paleta de la campaña), apunta la elección y el motivo en el documento de la campaña («Elección», como en `campana-leviatan.md`) y sigue. El usuario puede pedir cambios después.
- **Avisos gritados:** todo enemigo, peligro y mecánica nueva llama a `grito(clave, texto)` (`juego/js/enemigos.js`) la primera vez que aparece en un combate. Nada de pantallas de instrucciones.
- **Historia (historia.md §9):** los precursores no tienen nombre; nunca se dice de qué huyeron ni qué hay tras el Arca; Hask, Ojo Rojo y el Comprador no mueren; no se ve la cara del Comprador. El rival que sigue vivo (Velo) no se identifica.
- **Sin gore:** el colono infestado es una silueta con caparazón, sin sangre.
- **Textos:** en español, con el tono de los del Leviatán. Sin pantallas de instrucciones.
- **Arte:** con las primitivas de siempre (`'r'`, `'e'`, `'p'`, `'l'`, `DT`) y los registros `reg`, `regS`, `regB`, `reg1` de `juego/js/registro.js`. Densidad `R=3` (no se toca).
- **Nombres que no deben chocar:** los enemigos del Velo que el plan llamaba Esquirla y Geoda se llaman **Astilla** (`astilla`) y **Cascarón** (`cascaron`), porque Esquirla y Geoda son cazas del Velo.

## Review Focus

1. **Guardar y recargar a mitad de campaña:** colonos, destinos infestados, rutas ocultas, niebla, resonancia, salas saqueadas y el latido deben sobrevivir a recargar la página. Prueba en las tareas 3, 4, 8, 15 y 17.
2. **La marea no puede dejar el mapa sin salida:** el destino del jefe, el de inicio y las estaciones nunca se infestan, y siempre queda un camino al jefe. Prueba en la tarea 3.
3. **Prueba de verdad sin datos:** un jugador nuevo, sin legado y con un capitán sin arco, debe recibir preguntas que se puedan contestar (hay preguntas de respaldo sobre la partida en curso). Prueba en la tarea 17.
4. **Móvil:** los botones de la prueba de memoria y de la defensa de colonias se alcanzan en horizontal (la prueba «móvil» ya mide esto; se amplía en la tarea 17).
5. **Oscuridad y niebla con jefes:** en un combate a oscuras, los jefes y lo que hace daño se ven (partes que brillan o una silueta), y el círculo de luz no tapa el HUD. Prueba en las tareas 8 y 10.

---

## Mapa de archivos

| Archivo | Responsabilidad |
|---|---|
| `juego/js/campanas.js` | Enganches genéricos por campaña y por sector (tarea 1). |
| `juego/js/mapa.js` | Llama a `trasSalto` y dibuja marcas de destino (infestado, niebla, oculto, saqueado). |
| `juego/js/enemigos.js` | Llama a los enganches de combate de la campaña actual. |
| `juego/js/escenarios.js` | Tipos de suelo nuevos y paletas de interior por campaña. |
| `juego/js/fondos.js`, `juego/js/sonido.js` | Estilos de espacio 8 a 13 y músicas 8 a 13. |
| `juego/js/enjambre.js` (nuevo) | Toda la campaña del Enjambre. |
| `juego/js/velo.js` (nuevo) | Toda la campaña del Velo. |
| `juego/js/registro.js` | Llama a `registrarEnj()` y `registrarVel()`. |
| `juego/index.html` | Carga los dos archivos nuevos después de `leviatan.js` (con `?v=`). |
| `juego/js/estado.js` | Enciende las caras `zumbido` y `reflejo`. |
| `herramientas/enjambre/`, `herramientas/velo/` (nuevos) | Catálogos de diseño (`disenos.js` y `catalogo.html`), como `herramientas/leviatan/`. |
| `pruebas/ejecutar.js` | Pruebas nuevas, una por sector y las de la base. |
| `docs/campana-enjambre.md`, `docs/campana-velo.md`, `docs/historia.md`, `docs/pendientes.md` | Estado, elecciones y lo hecho. |

---

## Parte A · Base común

### Task 1: Enganches genéricos por campaña

**Files:**
- Modify: `juego/js/campanas.js`, `juego/js/mapa.js`, `juego/js/enemigos.js`, `juego/js/escenarios.js`, `juego/js/fondos.js`, `juego/js/sonido.js`
- Test: `pruebas/ejecutar.js`

**Interfaces:**
- Produces (lo usan todas las tareas siguientes):
  - Campo de sector `trasSalto(msgs: string[], n: nodo)`: se llama en `mapa.js` justo después de `moverManada()`.
  - Campos de campaña `actualiza(dt)`, `dibujaSuelo(g)`, `dibujaAire(g)`: se llaman en `enemigos.js` junto a `actualizaLev(dt)`, `dibujaSueloLev(g)` y el dibujo aéreo, solo si la campaña actual los tiene (`campActual()`).
  - Campo de sector `marcaNodo(n): {icono?:string, oculto?:bool, gris?:bool}|null`: el mapa lo consulta al dibujar cada destino (marca infestado, niebla, saqueado).
  - Campo de sector `rutaVisible(l: enlace): bool`: si existe y devuelve `false`, la ruta no se dibuja ni se puede usar.
  - Campo de configuración de combate `interior: string`: si está, `facCombate(cfg)` devuelve ese valor y `escenaCubierta` usa `PAL[interior]`.
  - `PAL` admite claves nuevas; `escenaPlaneta(tipo, jefe, seed)` admite tipos nuevos con `if(tipo===...)`, como `'hueso'`.
  - `escenaEspacio(sec,...)` y `SECT_MUS` admiten estilos 8 a 13 (las tareas de cada sector los rellenan; aquí solo se comprueba que un estilo sin definir cae en el 1 sin error).

- [ ] **Step 1: Crear la rama**

Run: `git switch -c campanas/enjambre-velo`
Expected: `Switched to a new branch 'campanas/enjambre-velo'`

- [ ] **Step 2: Escribir la prueba `'base de campañas: enganches por sector y por campaña'`**

Con una campaña de prueba en `CAMP_DATOS` (como hace la prueba «varias campañas»), comprueba:

```js
afirmar(r.trasSalto===1,'trasSalto no se llama al saltar');
afirmar(r.actualiza>0&&r.suelo>0&&r.aire>0,'los enganches de combate no se llaman');
afirmar(r.marcaGris===true,'marcaNodo no llega al mapa');
afirmar(r.rutaOculta===false,'una ruta oculta se puede usar');
afirmar(r.fac==='prueba','cfg.interior no cambia el interior');
afirmar(r.sinErrorEstilo99===true,'un estilo de espacio sin definir rompe');
```

- [ ] **Step 3: Ejecutarla y verla fallar**

Run: `node pruebas/ejecutar.js "base de campañas"`
Expected: `FALLO` con «trasSalto no se llama al saltar».

- [ ] **Step 4: Implementar los enganches** en los archivos indicados, con llamadas opcionales (`?.`) para que Ojo Rojo y el Leviatán sigan igual.

- [ ] **Step 5: Ejecutar la prueba y la suite entera**

Run: `npm run pruebas`
Expected: `29 correctas, 0 fallidas`

- [ ] **Step 6: Commit** — `git commit -am "Base: enganches por campaña y por sector para mapa, combate e interiores"`

---

## Parte B · El canto del Enjambre

Archivo nuevo `juego/js/enjambre.js`, cargado en `index.html` tras `leviatan.js` y registrado con `registrarEnj()` en `registro.js`. Paleta: quitina morada, ojos amarillos y luces verdes (la de los cazas del Enjambre en `cazas.js`).

### Task 2: Catálogo de diseños del Enjambre (fase 0)

**Files:**
- Create: `herramientas/enjambre/disenos.js`, `herramientas/enjambre/catalogo.html`
- Modify: `docs/campana-enjambre.md`

**Interfaces:**
- Produces: las funciones de arte elegidas, con estos nombres, que las tareas 5 a 13 copian a `enjambre.js`: `ZANGANO(f)`, `ARIETE(f)`, `PORTAESPORAS(f)`, `BROTE(f)`, `COLONO(f)`, `TEJEDORA(f)`, `NIDO(f)`, `LANGOSTA()`, `SACOESP(f)`, `COLMENAFLOT(f)`, `INCINERADORA()`, `PASTOR(f)`, `HILADORA(f)`, `ZUMBADORA(f)`, `GUSANO(f)`, `COMANDANTE(f)`, `COLMENAMADRE(fase)`, `CORAZONCOLMENA(f)`; iconos de arma `ICON.larv`, `ICON.agui`, `ICON.mesp`.

- [ ] **Step 1:** Dibujar 2 o 3 alternativas de cada diseño de la lista, con el motor del juego, siguiendo `herramientas/leviatan/disenos.js` y su `catalogo.html` (incluye sprites del juego como referencia de tamaño).
- [ ] **Step 2:** Abrir el catálogo servido (`py -m http.server` en la raíz, `/herramientas/enjambre/catalogo.html`) y comprobar que todas las alternativas se dibujan sin errores en la consola.
- [ ] **Step 3:** Elegir una alternativa de cada diseño y confirmar la Semilla (por defecto `semilla_b`). Apuntarlo en `docs/campana-enjambre.md`, sección «Elección», con una línea de motivo cada una.
- [ ] **Step 4: Commit** — `git add herramientas/enjambre docs/campana-enjambre.md && git commit -m "Enjambre, fase 0: catálogo de diseños y elección"`

### Task 3: La campaña en la carta y la marea

**Files:**
- Create: `juego/js/enjambre.js`
- Modify: `juego/index.html`, `juego/js/registro.js`, `juego/js/estado.js`
- Test: `pruebas/ejecutar.js`

**Interfaces:**
- Produces:
  - `CAMP_DATOS.enjambre` con `n:'El canto del Enjambre'`, `esc:'enj_'`, `escala:[1.1]` (crece en las tareas 7 y 13) y `perseguidor:{n:'La marea del Enjambre',corto:'La marea',de:'de la marea',barra:'La marea crece',alcanza:'¡La marea te ha alcanzado!',emboscada}`.
  - Cara `zumbido` con `lista:1` en `CAMPANAS`.
  - En cada nodo: `n.infestado: 1|undefined`. `infestar(nodos, cuantos: number): void` elige destinos con combate (`mercante`, `pecio`, `planeta`, `colonia`) que no sean inicio, jefe ni estación.
  - `trasSalto` del sector: infesta `Math.floor(P.amenaza/25)` destinos nuevos menos los ya infestados, como mínimo 0.
  - Un combate en un destino infestado añade `nido:1` y `+40 %` de enemigos, y su botín se multiplica por `0.6`; ganarlo pone `n.infestado=0`, `n.limpio=1` y baja `P.amenaza` 12 puntos.
  - `marcaNodo`: infestado → `{icono:'infestado'}` (icono morado).

- [ ] **Step 1: Escribir la prueba `'campaña del Enjambre: la cara del Zumbido se elige y la marea infesta y se limpia'`** con:

```js
afirmar(r.cara&&r.camp==='enjambre','la cara del Zumbido no lleva al Enjambre');
afirmar(r.barra.includes('La marea crece'),'la barra no habla de la marea');
afirmar(r.infestados>=2,'con la marea al 60 % no hay destinos infestados');
afirmar(!r.jefeInf&&!r.inicioInf&&!r.estacionInf,'se ha infestado el jefe, el inicio o una estación');
afirmar(r.caminoAlJefe,'la marea ha dejado el mapa sin camino al jefe');
afirmar(r.limpioTrasGanar&&r.mareaBaja,'ganar en un destino infestado no lo limpia ni baja la marea');
afirmar(r.trasRecargar===r.infestados,'los destinos infestados no sobreviven a recargar');
```

- [ ] **Step 2:** `node pruebas/ejecutar.js "campaña del Enjambre: la cara"` → FALLO.
- [ ] **Step 3:** Implementar en `enjambre.js` (y cargarlo y registrarlo).
- [ ] **Step 4:** Mismo comando → OK.
- [ ] **Step 5: Commit** — `"Enjambre: la campaña en la carta y la marea"`

### Task 4: Las colonias, el rescate y la cuarentena

**Files:** Modify `juego/js/enjambre.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Consumes: `trasSalto`, `marcaNodo` (tarea 1); `infestar` (tarea 3).
- Produces:
  - `TIPOS.colonia` y `LLEGADAS.colonia`: 2 o 3 colonias por sector 1, cada una en una columna distinta (en `sectores[0].destinos`).
  - Combate de defensa con lanzadera: `cfg.lanzadera = segundos` (propuesta: 45); un contador en pantalla; al llegar a 0, se gana. Botín: créditos, 30 % de tripulante, y `P.colonos += 4..8`, `P.amenaza -= 10`.
  - Al dejar atrás la columna de una colonia sin entrar (`trasSalto`), esa colonia pasa a `n.tipo='nido'` (infestada) y `P.amenaza += 8`.
  - `P.colonos: number` (empieza en 0, nunca negativo).
  - Tres eventos con `camp:'enjambre'` de cuarentena. Opción «Entregar los colonos»: `P.colonos=0` (o resta los del último rescate; propuesta: todos) y `P.calma = 3` saltos sin eventos de cuarentena. «Negarse»: combate contra una patrulla de la Armada. «Sobornar»: 60 CR.

- [ ] **Step 1: Prueba `'campaña del Enjambre: colonias que se defienden, se pierden y se entregan'`**:

```js
afirmar(r.colonias>=2&&r.columnasDistintas,'las colonias no están en columnas distintas');
afirmar(r.trasDefender>r.antes&&r.mareaBaja,'defender la colonia no suma colonos ni baja la marea');
afirmar(r.dejadaEsNido&&r.mareaSube,'una colonia dejada atrás no se convierte en nido');
afirmar(r.trasEntregar===0&&r.calma===3,'entregar los colonos no los pierde o no da calma');
afirmar(r.trasRecargar===r.trasDefender,'los colonos no sobreviven a recargar');
```
- [ ] **Step 2:** `node pruebas/ejecutar.js "colonias que se defienden"` → FALLO.
- [ ] **Step 3:** Implementar.
- [ ] **Step 4:** → OK.
- [ ] **Step 5: Commit** — `"Enjambre: colonias, rescate y cuarentena"`

### Task 5: Los enemigos de tierra del Enjambre

**Files:** Modify `juego/js/enjambre.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Consumes: arte de la tarea 2.
- Produces, en `ENEM` y `IA_NUEVAS` (claves = `k` = clave de `spr`):
  - `zangano` (vuela en grupo, avisa y cae en picado; `grito('zangano','¡Zánganos en picado! ¡Apártate cuando bajen!')`).
  - `ariete` (carga de frente; su caparazón anula el daño frontal; tras la carga queda vuelto 1,5 s con daño ×2).
  - `portaesporas` (suelta `brote`: estructura que a los 6 s se abre en 3 larvas si no se rompe).
  - `colono` (lento; al morir suelta 2 larvas).
  - `tejedora` (lanza redes: `C.redes`, frenan al 40 % e impiden embestir).
  - `nido` (fijo, `fija:1`; genera `bug` o `larva` cada 4 s hasta romperse).
  - `CAMP_DATOS.enjambre.combates`: abordajes y asaltos con colonos y zánganos; planetas con los nuevos (los bichos de siempre, como mucho un 25 % de la mezcla).

- [ ] **Step 1: Prueba `'campaña del Enjambre: cada enemigo de tierra hace lo suyo'`**, en la forma de «enemigos nuevos: cada uno hace lo suyo sin errores»:

```js
afirmar(r.picado,'el zángano no cae en picado');
afirmar(r.arieteFrente===0&&r.arieteVuelto>0,'el caparazón del ariete no para de frente o no queda vulnerable');
afirmar(r.broteLarvas===3,'el brote no se abre en larvas');
afirmar(r.colonoLarvas===2,'el colono no suelta larvas');
afirmar(r.redFrena&&!r.embisteEnRed,'la red no frena o deja embestir');
afirmar(r.nidoGenera&&r.nidoParaAlRomper,'el nido no genera o sigue al romperse');
afirmar(r.gritos.length===6,'falta algún aviso gritado');
```
- [ ] **Step 2–4:** fallar, implementar, pasar (`node pruebas/ejecutar.js "enemigo de tierra"`).
- [ ] **Step 5: Commit** — `"Enjambre: enemigos de tierra"`

### Task 6: La colonia, la nave colonial, el fondo y la música del sector 1

**Files:** Modify `juego/js/escenarios.js`, `juego/js/fondos.js`, `juego/js/sonido.js`, `juego/js/enjambre.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Consumes: `cfg.interior`, tipos de suelo y estilos 8+ (tarea 1).
- Produces: suelo `'colonia'` en `escenaPlaneta`; `PAL.colonial` para el interior de abordaje (capullos, membrana en puertas, luz de emergencia) y `interior:'colonial'` en los abordajes del Enjambre; estilo de espacio 8 (colonias en órbita con balizas rojas de cuarentena) y música 8 en `SECT_MUS`; sector 1 con `esp:8, mus:8`.

- [ ] **Step 1:** Ampliar la prueba existente `'escenarios: todos se generan…'` con las claves `pla|colonia|0|2`, `pla|colonia|1|2`, `esc|colonial||0`, `esc|colonial|bodega|0` y `esp|8|pecio|1`. La regla de tiempo no cambia (menos de 800 ms; 2500 ms con `--lento`).
- [ ] **Step 2–4:** fallar, implementar, pasar (`node pruebas/ejecutar.js escenarios` y `node pruebas/ejecutar.js escenarios --lento`).
- [ ] **Step 5: Commit** — `"Enjambre: colonia, nave colonial, fondo y música del sector 1"`

### Task 7: El Pastor, la Reina Hiladora, dos armas y el cierre del sector 1

**Files:** Modify `juego/js/enjambre.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Produces:
  - Lugarteniente `pastor` (tierra; arrastra colonos, que lo protegen; herido, los lanza contra ti).
  - Jefa `hiladora` (tierra; tres fases: redes en abanico; telaraña que cierra media sala; crías que bajan del techo). Retrato y `NOMBRE`.
  - Armas `lanzalarvas` (tipo nuevo `'larva'`: proyectil que persigue al más cercano y muerde 3 s) y `aguijon` (tipo `'estoque'`: estocada larga que envenena —usa `ven` como `dardos`— y salta a un segundo enemigo a menos de 60), con `et:['colmena']` y `et:['colmena','filo']`. `ETIQ.colmena={n:'Colmena',col:'#7dff9a'}`. Salen en cofres, nidos y tiendas de colonia mientras `P.campana==='enjambre'`.
  - Escenas `enj_inicio`, `enj_lug1`, `enj_jefe1`, final provisional `enj_final`, y aviso del sector.
  - Versión 0.16.0.

- [ ] **Step 1: Prueba `'campaña del Enjambre: el sector 1 se juega entero'`** (en la forma de «ruta del Leviatán: … el sector 1 se juega entero»):

```js
afirmar(r.pastor==='pastor'&&r.hiladora==='hiladora','el lugarteniente o la jefa no son los suyos');
afirmar(r.fasesHiladora.join()==='1,2,3','la Reina Hiladora no pasa por sus tres fases');
afirmar(r.larvaMuerde&&r.aguijonSalta,'las armas nuevas no hacen lo suyo');
afirmar(r.armasEnTienda,'las armas del Enjambre no salen en la campaña');
afirmar(r.escenas.every(Boolean),'faltan escenas del sector 1');
afirmar(est==='resultado','el sector 1 no termina');
```
- [ ] **Step 2–4:** fallar, implementar, pasar.
- [ ] **Step 5:** `npm run pruebas` → todo verde. `node herramientas/version.js menor` → `0.15.0 → 0.16.0`.
- [ ] **Step 6: Commit** — `"Enjambre, sector 1: las Colonias Caídas (versión 0.16.0)"`

### Task 8: Las Galerías: oscuridad y rutas ocultas

**Files:** Modify `juego/js/enjambre.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Consumes: `dibujaAire`, `rutaVisible` (tarea 1).
- Produces:
  - Sector 2 `{n:'Las Galerías', oscuridad:1, ...}`. En combates de tierra con `oscuridad`, `dibujaAire` tapa todo salvo un círculo de radio 90 alrededor del capitán (propuesta), con los ojos de los enemigos, proyectiles enemigos y partes `{glow:1}` de los jefes dibujados encima. El HUD no se tapa.
  - En cada enlace: `l.oculta = 1` en un 30 % de las rutas que no sean del camino garantizado al jefe; `rutaVisible(l)` es verdadero si `P.nodo` es uno de sus extremos. Al recorrerla, queda descubierta (`l.vista=1`).

- [ ] **Step 1: Prueba `'campaña del Enjambre: oscuridad en las galerías y rutas ocultas'`**:

```js
afirmar(r.centroClaro&&r.esquinaOscura,'la oscuridad no deja solo un círculo de luz');
afirmar(r.hudVisible,'la oscuridad tapa el HUD');
afirmar(r.ojosVisibles,'los ojos de los enemigos no se ven en la oscuridad');
afirmar(r.ocultasAntes>0&&r.vistaAlLado,'las rutas ocultas no se ocultan o no aparecen al lado');
afirmar(r.caminoAlJefe,'las rutas ocultas dejan el jefe sin camino');
afirmar(r.trasRecargar===r.vistas,'las rutas descubiertas se pierden al recargar');
```
- [ ] **Step 2–4:** fallar, implementar, pasar. **Step 5: Commit** — `"Enjambre: oscuridad y rutas ocultas"`

### Task 9: Enemigos del espacio, la galería y el fondo del sector 2

**Files:** Modify `juego/js/enjambre.js`, `juego/js/escenarios.js`, `juego/js/fondos.js`, `juego/js/sonido.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Produces: `langosta` (caza en bandadas de 4), `sacoesp` (mina viva que deriva hacia la nave y revienta en una nube que frena), `colmenaflot` (variante de `sacoesp` fija que suelta langostas: es el nido de los destinos infestados en el espacio); suelo `'galeria'`; estilo de espacio 9 (cinturón de asteroides huecos) y música 9; emboscada de la marea con langostas.

- [ ] **Step 1:** Ampliar `'campaña del Enjambre: cada enemigo…'` con `langosta`, `sacoesp` y `colmenaflot` (bandada, nube que frena, suelta langostas) y `'escenarios…'` con `pla|galeria|0|2`, `pla|galeria|1|2` y `esp|9|pecio|1`.
- [ ] **Step 2–4:** fallar, implementar, pasar. **Step 5: Commit** — `"Enjambre: enemigos del espacio, galería y fondo del sector 2"`

### Task 10: La Reina Zumbadora, el Gusano, el mortero de esporas y la sinergia

**Files:** Modify `juego/js/enjambre.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Produces:
  - Lugarteniente `zumbadora` (tierra, a oscuras; vuela, lanza enjambres de zánganos; alas que brillan).
  - Jefe `gusano` (tierra, a oscuras; se hunde y sale del suelo bajo el capitán tras un aviso —el suelo tiembla y brilla—; tres fases cada vez más rápidas).
  - Arma `morteroesp` (tipo `'esporas'`: bola que revienta en nube que frena y envenena), `et:['colmena','explosivo']`.
  - `SINERGIAS`: `{et:'colmena',n:2,id:'co2',d:'El veneno dura el doble'}`, `{et:'colmena',n:3,id:'co3',d:'Los enemigos envenenados sueltan una larva aliada al morir'}`.
  - Escenas `enj_lug2`, `enj_jefe2`; escala `[1.1,1.5]`; versión 0.17.0.

- [ ] **Step 1: Prueba `'campaña del Enjambre: las Galerías se juegan enteras'`**:

```js
afirmar(r.zumbadoraVisible&&r.gusanoAvisaAntes,'a oscuras no se ve a la Zumbadora o el Gusano no avisa');
afirmar(r.fasesGusano.join()==='1,2,3','el Gusano no pasa por sus fases');
afirmar(r.co2Dobla&&r.co3Larva,'la sinergia Colmena no hace lo suyo');
afirmar(est==='resultado','el sector 2 no termina');
```
- [ ] **Step 2–4:** fallar, implementar, pasar. **Step 5:** `npm run pruebas` verde; `version.js menor` → 0.17.0. **Step 6: Commit** — `"Enjambre, sector 2: las Galerías (versión 0.17.0)"`

### Task 11: La Colmena Madre: el latido, el interior y el fondo del sector 3

**Files:** Modify `juego/js/enjambre.js`, `juego/js/escenarios.js`, `juego/js/fondos.js`, `juego/js/sonido.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Produces: sector 3 `{n:'La Colmena Madre', latido:1}`; en `trasSalto`, cada 3 saltos (propuesta) se cierran con membrana entre 2 y 4 rutas (`l.cerrada=1`) y se abren las que estaban cerradas, sin cerrar nunca la última salida del nodo actual ni el camino garantizado al jefe; `rutaVisible` las dibuja con membrana y no deja usarlas; suelo `'colmena'`; estilo de espacio 10 y música 10.

- [ ] **Step 1: Prueba `'campaña del Enjambre: el latido abre y cierra rutas'`**:

```js
afirmar(r.cerradasTras3>=2,'el latido no cierra rutas');
afirmar(r.reabiertas,'el latido no vuelve a abrir las cerradas');
afirmar(r.siempreHaySalida&&r.caminoAlJefe,'el latido deja al jugador encerrado');
afirmar(r.trasRecargar===r.cerradasTras3,'el latido se pierde al recargar');
```
Y ampliar `'escenarios…'` con `pla|colmena|0|2`, `pla|colmena|1|2`, `esp|10|pecio|1`.
- [ ] **Step 2–4:** fallar, implementar, pasar. **Step 5: Commit** — `"Enjambre: el latido, el interior de la colmena y el fondo del sector 3"`

### Task 12: La comandante de la cuarentena y su incineradora

**Files:** Modify `juego/js/enjambre.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Produces: lugarteniente del sector 3 en el espacio: jefe `incineradora` (nave de la Armada; deja franjas de fuego en el combate —`C.llamas`— que dañan; herida, llama a una patrulla); retrato y `NOMBRE.comandante`; escena `enj_lug3`.

- [ ] **Step 1:** Prueba `'campaña del Enjambre: la incineradora quema y pide ayuda'` con `afirmar(r.llamas>0&&r.danaEnLlamas,'…')` y `afirmar(r.patrullaHerida,'…')`.
- [ ] **Step 2–4:** fallar, implementar, pasar. **Step 5: Commit** — `"Enjambre: la comandante de la cuarentena"`

### Task 13: La Colmena Madre, el final, el fragmento y la Semilla

**Files:** Modify `juego/js/enjambre.js`, `docs/campana-enjambre.md`, `docs/historia.md`, `docs/pendientes.md`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Produces:
  - Jefa `colmenamadre` (espacio; `reg1` grande como el Anciano; fases: nidos de superficie que hay que reventar —solo recibe daño con nidos rotos—, enjambres por las bocas, latido que empuja). Al vencerla se entra en `jefe2`: `corazoncolmena` (tierra, suelo `'colmena'`; crías sin fin, membranas que cierran la sala, núcleo vulnerable solo al latir).
  - `CAMP_DATOS.enjambre.alGanar`: añade `'zumbido'` a `LEG.fragmentos` y pone `P.fragNuevo='zumbido'`. Escenas `enj_jefe3`, `enj_final` definitiva (por qué el Enjambre quiere la luz y «Hay otra que canta»), con una línea más si `LEG.fragmentos` incluye `'eco'`. Final y trofeo según `P.colonos`.
  - Trofeos `LEG.trofeos.enjambre`; nave `semilla` en `SHIPS` con el diseño elegido, `ESTILO_NAVE.semilla='enjambre'`, precio con `camp:'enjambre'` y solo tras ganar la campaña; rasgo: +2 de casco por salto.
  - La cara `zumbido` deja de estar «en construcción».
  - Escala `[1.1,1.5,1.85]`; versión 0.18.0.
  - Documentación: estado y «hecho» en `campana-enjambre.md`; en `historia.md`, §4.2 «En el juego» con «las Colonias Caídas» y §4.4 marcado como hecho; en `pendientes.md`, lo que quede.

- [ ] **Step 1: Prueba `'campaña del Enjambre: la Colmena Madre, el final, el fragmento y la Semilla'`**:

```js
afirmar(r.sinNidosNoDana&&r.conNidosRotosDana,'la Colmena Madre recibe daño sin romper sus nidos');
afirmar(r.j2==='corazoncolmena','no se entra al corazón de la colmena');
afirmar(r.nucleoSoloAlLatir,'el núcleo se puede herir sin latir');
afirmar(r.fragmentos.includes('zumbido'),'no se gana el fragmento del Zumbido');
afirmar(r.lineaEco,'el final no cambia al llevar el fragmento del Eco');
afirmar(r.semillaBloqueada&&r.semillaTrasGanar,'la Semilla no respeta su requisito');
afirmar(r.semillaCura===2,'la Semilla no se regenera al saltar');
```
- [ ] **Step 2–4:** fallar, implementar, pasar. **Step 5:** `npm run pruebas` verde; `version.js menor` → 0.18.0.
- [ ] **Step 6: Commit** — `"Enjambre, sector 3: la Colmena Madre, final y Semilla (versión 0.18.0)"`

---

## Parte C · El corazón del Velo

Archivo nuevo `juego/js/velo.js`, cargado tras `enjambre.js` y registrado con `registrarVel()`. Paleta: cristal azul y violeta con núcleos que brillan (la de los cazas del Velo en `cazas.js`).

### Task 14: Catálogo de diseños del Velo (fase 0)

**Files:** Create `herramientas/velo/disenos.js`, `herramientas/velo/catalogo.html`; Modify `docs/campana-velo.md`

**Interfaces:**
- Produces: `ASTILLA(f)`, `PRISMATICO(f)`, `LENTE(f)`, `CASCARON(f)`, `ECO(f)` (silueta recoloreable de cualquier capitán), `FANTASMA(f)`, `CRIO(f)`, `CIENTIFICO(f)`, `ESPINA(f)`, `CORBETA()`, `VENN(f)`, `VENNARMADURA(f)`, `FARO(f)`, `CORO(f)`, `ARCHIVERO(fase)`; el Espejo usa el arte del capitán actual recoloreado (`espejoDe(capId)`); retrato del Archivero; iconos `ICON.pris`, `ICON.esqu`, `ICON.espj`.

- [ ] **Step 1–3:** como la tarea 2 (alternativas, comprobar sin errores, elegir y apuntar con motivo en «Elección» de `campana-velo.md`; confirmar la Prisma).
- [ ] **Step 4: Commit** — `"Velo, fase 0: catálogo de diseños y elección"`

### Task 15: La campaña en la carta, la niebla y la expedición

**Files:** Create `juego/js/velo.js`; Modify `juego/index.html`, `juego/js/registro.js`, `juego/js/estado.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Produces:
  - `CAMP_DATOS.velo` con `n:'El corazón del Velo'`, `esc:'vel_'` y `perseguidor:{n:'La expedición de Venn',corto:'Venn',de:'de la expedición',barra:'La expedición de Venn te sigue',alcanza:'¡La expedición de Venn te ha alcanzado!',emboscada}`. Cara `reflejo` con `lista:1`.
  - Sector 1 `{n:'Los Bancos de niebla', niebla:1}`: `marcaNodo` devuelve `{oculto:true}` (se ve el destino, no su tipo) salvo los adyacentes a `P.nodo` y los visitados.
  - `TIPOS.prueba` (sala de prueba). Saqueo: en `trasSalto`, con `P.amenaza` ≥ 50, la sala de prueba no visitada más cercana al frente pasa a `n.saqueada=1` (`marcaNodo` → `{gris:true}`): al llegar, restos y soldados, sin prueba.

- [ ] **Step 1: Prueba `'campaña del Velo: la cara del Reflejo, la niebla y el saqueo'`**:

```js
afirmar(r.camp==='velo'&&r.barra.includes('Venn'),'la cara del Reflejo no lleva al Velo');
afirmar(r.lejanoOculto&&r.vecinoVisible,'la niebla no oculta el tipo de los destinos lejanos');
afirmar(r.saqueadaCon60,'la expedición no saquea salas con la persecución alta');
afirmar(r.saqueadaSinPrueba,'una sala saqueada sigue teniendo prueba');
afirmar(r.trasRecargar,'la niebla o el saqueo se pierden al recargar');
```
- [ ] **Step 2–4:** fallar, implementar, pasar. **Step 5: Commit** — `"Velo: la campaña en la carta, la niebla y la expedición"`

### Task 16: La sala de prueba: destreza

**Files:** Modify `juego/js/velo.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Produces: `LLEGADAS.prueba(n)` elige un tipo (`'destreza'|'memoria'|'verdad'`) con semilla del nodo; destreza abre un combate con `cfg.regla`:
  - `'sinDisparar'`: 30 s; disparar falla la prueba; se gana sobreviviendo.
  - `'espejos'`: rayos fijos y espejos que se giran al tocarlos; se gana cuando los rayos dan en los cristales objetivo.
  - `'orden'`: cristales que se encienden en una secuencia; romper uno fuera de orden los cura a todos.
  - `pruebaSuperada(tipo)` y `pruebaFallada(tipo)` (las usa la tarea 17 para la resonancia; aquí solo dan o quitan casco/botín).

- [ ] **Step 1: Prueba `'campaña del Velo: las pruebas de destreza'`** con `afirmar` para: disparar en `sinDisparar` falla; sobrevivir 30 s supera; los espejos superan al alinear; en `orden`, el orden correcto supera y uno equivocado cura.
- [ ] **Step 2–4:** fallar, implementar, pasar. **Step 5: Commit** — `"Velo: pruebas de destreza"`

### Task 17: Memoria, verdad y resonancia

**Files:** Modify `juego/js/velo.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Consumes: `pruebaSuperada`, `pruebaFallada` (tarea 16).
- Produces:
  - Memoria: modal con las caras de la carta como botones; secuencia de 4, 5 o 6 según sector; repetirla supera.
  - Verdad: `preguntasVerdad(): {q:string, verdad:string, mentira:string}[]` desde `P` y `LEG` (si robó la carta, si entregó colonos —`P.colonos` y la elección guardada—, el evento final de su arco —`LEG.arcos[id].fin`—…), con **preguntas de respaldo** sobre la partida en curso (créditos, tripulantes perdidos, destinos visitados) para quien no tenga legado ni arco. La verdad supera; la mentira abre un combate de ecos.
  - `P.resonancia: 0..100` (empieza en 20). Superar +12; verdad +8; fallar −10; mentir −15; arrancar cristales (eventos) −20 y +60 CR. `nivelRes()` → 1, 2 o 3 con 30/60/90 (propuesta: niveles en 30, 60 y 90).
  - Con nivel ≥ 2, rutas de cristal (`l.cristal=1`, ocultas con `rutaVisible` hasta entonces); con nivel 3, cristales que curan (+25 % casco) en algunos destinos. Barra de resonancia en el mapa.

- [ ] **Step 1: Prueba `'campaña del Velo: memoria, verdad y resonancia'`**:

```js
afirmar(r.memoriaBien&&!r.memoriaMal,'la prueba de memoria no distingue la secuencia');
afirmar(r.preguntasNuevo.length>=3,'un jugador sin legado se queda sin preguntas de verdad');
afirmar(r.verdadSube&&r.mentiraBaja&&r.mentiraEcos,'la verdad y la mentira no cuentan como deben');
afirmar(r.rutasCristalCon60&&!r.rutasCristalCon20,'las rutas de cristal no dependen de la resonancia');
afirmar(r.resonanciaTrasRecargar===r.resonancia,'la resonancia se pierde al recargar');
afirmar(r.botonesMemoriaEnMovil,'los botones de la prueba de memoria no se alcanzan en el móvil');
```
- [ ] **Step 2–4:** fallar, implementar, pasar. **Step 5: Commit** — `"Velo: memoria, verdad y resonancia"`

### Task 18: Enemigos del Velo, el hielo en la niebla, la nave laboratorio y el sector 1

**Files:** Modify `juego/js/velo.js`, `juego/js/escenarios.js`, `juego/js/fondos.js`, `juego/js/sonido.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Produces: `astilla` (al morir, 3 astillas menores), `prismatico` (devuelve las balas que le dan de frente), `lente` (apunta con línea visible 1 s y dispara un rayo), `cascaron` (cerrado no recibe daño; abierto ataca), `fantasma` (invisible en la niebla de la sala salvo a menos de 70), `crio` (fusil que frena), `cientifico` (recoge artefactos y huye; si sale por el borde, se pierde ese botín), `espina` (mina que se divide), `corbeta` (rayo tractor); suelo `'niebla'` (el hielo con bancos que tapan parte de la sala); `PAL.laboratorio` con `interior:'laboratorio'` en los abordajes; estilo 11 y música 11; `CAMP_DATOS.velo.combates`.

- [ ] **Step 1:** Prueba `'campaña del Velo: cada enemigo hace lo suyo'` con un `afirmar` por enemigo y `r.gritos.length===9`; ampliar `'escenarios…'` con `pla|niebla|0|2`, `pla|niebla|1|2`, `esc|laboratorio||0` y `esp|11|pecio|1`.
- [ ] **Step 2–4:** fallar, implementar, pasar. **Step 5: Commit** — `"Velo: enemigos, hielo en la niebla y nave laboratorio"`

### Task 19: Venn en su corbeta, el Faro y el cierre del sector 1

**Files:** Modify `juego/js/velo.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Produces: lugarteniente `corbetavenn` (espacio; rayo tractor, rocas contra ti, científicos que recogen restos); jefe `faro` (tierra, penumbra; un haz giratorio: dentro, daño y los guardianes te ven; solo se le hiere en la base con el haz mirando a otro lado); retrato y `NOMBRE.venn`; escenas `vel_inicio` (los cristales comentan los fragmentos que llevas: una línea por cada uno de `LEG.fragmentos`), `vel_lug1`, `vel_jefe1`, final provisional; escala `[1.1]`; versión 0.19.0.

- [ ] **Step 1: Prueba `'campaña del Velo: el sector 1 se juega entero'`** con `afirmar` para: el haz daña dentro y no fuera; el Faro solo recibe daño con el haz de espaldas; la corbeta tira de la nave; el sector termina en `'resultado'`.
- [ ] **Step 2–4:** fallar, implementar, pasar. **Step 5:** `npm run pruebas` verde; `version.js menor` → 0.19.0. **Step 6: Commit** — `"Velo, sector 1: los Bancos de niebla (versión 0.19.0)"`

### Task 20: Las Salas de Cristal: ecos, el Espejo, el Coro y las armas

**Files:** Modify `juego/js/velo.js`, `juego/js/escenarios.js`, `juego/js/fondos.js`, `juego/js/sonido.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Produces:
  - `eco` (repite las posiciones del capitán con 1,2 s de retraso y dispara su arma).
  - Lugarteniente `espejo` (arte `espejoDe(P.cap.id)`; arma y habilidad del capitán; a media vida, dos reflejos y solo uno recibe daño).
  - Jefe `coro` (tres cristales que cantan una secuencia de luz y sonido; romper fuera de orden los cura).
  - Suelo `'cristal'`; estilo 12 y música 12; sector 2 con más salas de prueba (4 a 5).
  - Armas `lanzaprisma` (tipo `'prisma'`: rayo que se divide en 3 al primer impacto; `et:['cristal','energia']`), `lanzaesq` (tipo `'esquirlas'`: abanico que estalla en fragmentos al segundo; `et:['cristal','balistica']`), `espejorb` (tipo `'espejo'`: orbita y devuelve balas enemigas; `et:['cristal']`). `ETIQ.cristal={n:'Cristal',col:'#9ad8ff'}`; `SINERGIAS` `cr2` (rebotan una vez en las paredes) y `cr3` (cada quinto golpe congela 0,6 s).
  - Escenas `vel_lug2`, `vel_jefe2`; escala `[1.1,1.5]`; versión 0.20.0.

- [ ] **Step 1: Prueba `'campaña del Velo: las Salas de Cristal se juegan enteras'`** con `afirmar` para: el eco repite tu camino; el Espejo usa el arma del capitán actual y se divide; el Coro cura si se rompe fuera de orden; las tres armas hacen lo suyo; `cr2` rebota y `cr3` congela; el sector termina. Ampliar `'escenarios…'` con `pla|cristal|0|2`, `pla|cristal|1|2`, `esp|12|pecio|1`.
- [ ] **Step 2–4:** fallar, implementar, pasar. **Step 5:** `npm run pruebas` verde; `version.js menor` → 0.20.0. **Step 6: Commit** — `"Velo, sector 2: las Salas de Cristal (versión 0.20.0)"`

### Task 21: El Archivo: memorias, Venn en armadura y el sector 3

**Files:** Modify `juego/js/velo.js`, `juego/js/escenarios.js`, `juego/js/fondos.js`, `juego/js/sonido.js`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Produces: `TIPOS.memoria` y `LLEGADAS.memoria`: eventos de historia con decisiones que muestran a los dos portadores anteriores (Varo, el que fracasó; y un rival vivo sin identificar), sin explicar cómo fracasó Varo ni qué pasó en el Arca; lugarteniente `vennarmadura` (tierra; escudo que devuelve de frente, carga, llama a la expedición; al caer, huye); suelo `'archivo'`; estilo 13 y música 13; escena `vel_lug3`.

- [ ] **Step 1:** Prueba `'campaña del Velo: el Archivo, sus memorias y Venn en armadura'` con `afirmar` para: hay al menos 2 destinos de memoria; ninguna línea de memoria contiene las palabras prohibidas de la lista de la prueba (nombre de los precursores, de qué huyeron); Venn devuelve balas de frente y huye al caer (no muere: `LEG` no lo marca como muerto). Ampliar `'escenarios…'` con `pla|archivo|0|2`, `pla|archivo|1|2`, `esp|13|pecio|1`.
- [ ] **Step 2–4:** fallar, implementar, pasar. **Step 5: Commit** — `"Velo: el Archivo, sus memorias y Venn en armadura"`

### Task 22: El Archivero, los dos finales, el fragmento y la Prisma

**Files:** Modify `juego/js/velo.js`, `docs/campana-velo.md`, `docs/historia.md`, `docs/pendientes.md`; Test `pruebas/ejecutar.js`

**Interfaces:**
- Produces:
  - Jefe `archivero`. Con `P.resonancia >= 60`: prueba final que encadena una de destreza, una de memoria (6 caras) y una de verdad; superarla da el final `calido`; fallarla lleva a un combate corto (solo la fase del núcleo) y al final `frio`. Con menos de 60: combate en tres fases (guardianes, ecos de los portadores, núcleo) y final `frio`.
  - En los dos finales se revela que la carta es un fragmento de la llave del Arca hecha por los precursores. El `calido` añade los portadores con detalle; si el capitán es Zhe, recupera la voz (`LEG.arcos.zhe.voz=1` y un epílogo en la bitácora, pestaña «Historias»); si es Varo, se ve como el que fracasó. El `frio` enseña siluetas y Zhe no recupera la voz. Si ya viste el capítulo 3 del arco del capitán, una línea más.
  - `LEG.finales.velo = 'calido'|'frio'`; trofeo por final cálido.
  - `alGanar`: `'reflejo'` en `LEG.fragmentos`. Trofeos `LEG.trofeos.velo`. Nave `prisma` en `SHIPS` (diseño elegido), `ESTILO_NAVE.prisma='velo'`, precio con `camp:'velo'`, solo tras ganar; rasgo: el escudo devuelve parte de las balas que para.
  - Escala `[1.1,1.5,1.85]`; versión 0.21.0.
  - Documentación: estado y «hecho» en `campana-velo.md`; en `historia.md`, §4.3 «En el juego», el gancho 3 resuelto como se decidió (Varo fracasó; el otro sigue vivo) y el arco de Zhe; en `pendientes.md`, lo que quede.

- [ ] **Step 1: Prueba `'campaña del Velo: el Archivero, los dos finales, el fragmento y la Prisma'`**:

```js
afirmar(r.con70EsPrueba&&r.con40EsCombate,'el Archivero no depende de la resonancia');
afirmar(r.fallarLlevaACombateCorto&&r.finalTrasFallar==='frio','fallar la prueba final no lleva al combate corto y al final frío');
afirmar(r.ambosRevelanLlave,'algún final no revela qué es la carta');
afirmar(r.zheVozSoloEnCalido,'Zhe recupera la voz fuera del final cálido');
afirmar(r.finalGuardado==='calido','el final no se guarda en el legado');
afirmar(r.fragmentos.includes('reflejo'),'no se gana el fragmento del Reflejo');
afirmar(r.prismaBloqueada&&r.prismaTrasGanar&&r.prismaDevuelve,'la Prisma no respeta su requisito o su rasgo');
```
- [ ] **Step 2–4:** fallar, implementar, pasar.
- [ ] **Step 5:** `npm run pruebas` y `node pruebas/ejecutar.js escenarios --lento` en verde; `node pruebas/equilibrio.js` para una primera estimación de vidas y daños (apuntar en los documentos si algo se sale). `version.js menor` → 0.21.0.
- [ ] **Step 6: Commit** — `"Velo, sector 3: el Archivero, los finales y la Prisma (versión 0.21.0)"`

---

## Al terminar

- [ ] `git log --oneline main..` muestra 22 commits (uno por tarea).
- [ ] `npm run pruebas` en verde con todas las pruebas nuevas.
- [ ] Informe al usuario: qué se eligió en los catálogos (para que pueda pedir cambios), qué números son estimaciones y qué queda en `pendientes.md`. La rama no se une a `main` ni se sube sin que lo pida.
