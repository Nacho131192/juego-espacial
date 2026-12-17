# Seguir aquí · Campaña del Arca, fase 3

Nota para retomar el trabajo en otro equipo. Escrita el 17-12-2026, con la versión 0.26.0 subida a GitHub (rama `main`). El detalle completo de la campaña está en [campana-arca.md](campana-arca.md).

## Dónde estamos

La fase 3 del Arca («El Corazón y el final») se partió en tres bloques. Nacho decidió hacer el A y el B seguidos y parar antes del C para probar los combates jugando.

| Bloque | Contenido | Estado |
|---|---|---|
| **A** (0.25.0) | El sector 3 en la carta: las tres cerraduras, todos los perseguidores a la vez, escenarios y música | Hecho |
| **B** (0.26.0) | Hask con armadura precursora y el Guardián del Arca en dos combates | Hecho |
| **C** (0.27.0) | El final ante la puerta, los epílogos y las recompensas | **Falta** |

Pasan las 54 pruebas automáticas (`npm run pruebas`). Todo el código del Arca está en `juego/js/arca.js`.

## Lo primero: probar los combates jugando

Los números son una primera estimación y el simulador no sabe jugar bien a los jefes con mecánica. Antes de empezar el bloque C, conviene probar:

1. **Hask con armadura** (lugarteniente, penúltima columna). En el simulador se gana 6 de 6, pero acabando con un 28 % de vida. Revisar si la onda que devuelve su escudo pega demasiado.
2. **El Guardián, fuera** (jefe, en el espacio). En el simulador se gana 3 de 6. Revisar los anillos con hueco y su pulso (frena 3 s y quita media carga de la llave).
3. **El Guardián, ante la puerta** (segundo combate). Sin datos: el simulador no usa el pulso de la llave. Revisar si 6 s de máscara abierta y la carga sola de la llave (5 % por segundo) son suficientes.
4. **Las tres cerraduras**, sobre todo la del Reflejo (regla del Velo; si fallas, −5 % de casco y se repite con otra regla).
5. **Las emboscadas de dos facciones** que se pelean entre ellas.

Cómo llegar rápido: abrir el juego con `?pruebas=1` en la dirección y usar «Saltar de sector» en el menú de pruebas (también hay «Ganar el combate» y «Curar todo»). Para empezar el Arca hacen falta los tres fragmentos. Si no los tienes, escribe esto en la consola del navegador (F12) en la pantalla de título y vuelve a entrar en «Nueva partida»: `LEG.fragmentos=['zumbido','reflejo','eco'];guardarLegado()`

Dónde se tocan los números (en `juego/js/arca.js`): `vida` de `haskarm`, `guardianF` y `guardianP` en `ENEM`; el multiplicador de la onda de Hask (`Math.min(2,1+(e.acum||0)/90)`); los tiempos dentro de `jefe_haskarm`, `jefe_guardianF` y `jefe_guardianP`. Simulador: `CAMPANA=arca node pruebas/equilibrio.js 6 3-3-elite` (o `3-3-jefe`).

## Cambios sobre el plan dictado

- **Las cerraduras son tres columnas enteras** de la carta (todos los destinos de la columna son la cerradura de un fragmento), no tres destinos sueltos. En la carta solo se avanza hacia delante: con destinos sueltos podrías saltarte uno y no llegar nunca al jefe.
- **Hask está siempre en la penúltima columna**, justo antes del Guardián.

## Bloque C: lo que falta (versión 0.27.0)

1. **La decisión.** Al vencer al Guardián ante la puerta, la puerta se abre y pregunta: **cruzar** o **sellar**. Se guarda en `LEG.finales.arca` (`'cruzar'` o `'sellar'`). Si cruzas, la pantalla se funde en blanco. Si sellas, la carta se apaga. Nunca se ve lo que hay al otro lado.
2. **Los epílogos:** uno por capitán (8), con dos variantes según lo que eligió en su arco (`LEG.arcos[id].fin`, 1 o 2), más uno genérico si no lo cerró. En total, 17 textos. Además:
   - con Zhe, si recuperó la voz (`LEG.arcos.zhe.voz`), habla en el final;
   - con Varo, la puerta lo reconoce: «otra vez»;
   - si el Velo acabó en el final frío (`LEG.finales.velo`), el Archivero dice una línea.
3. **La última frase**, igual en los dos finales: el comunicador se enciende y el Comprador insinúa que fue un portador anterior, sin confirmarlo.
4. **La nave Arca precursora**, en **obsidiana y oro** (decisión de Nacho; no existe en el juego, hay que dibujarla). Se compra tras ganar la campaña, con renombre y trofeos del Arca, como la Prisma (`velo.js`). **Rasgo:** lleva el pulso de la llave fuera del Arca, más débil (tarda el doble en cargarse y sus efectos duran la mitad). **Coste:** no tiene hangar, así que no puede llevar cazas.
5. **Los trofeos:** los de siempre al ganar, más uno por cada rival vencido (la nave insignia de Hask, Ojo Rojo, el Cazador y Hask con armadura).
6. **La carta dorada en el título** para quien haya ganado el Arca. Quitar «en construcción» (`obras` en `juego/js/estado.js`).
7. **Ahora el final es provisional:** `ESCENAS.arc_final` y `CAMP_DATOS.arca.fin` al final de `arca.js`. Hay que sustituirlos.
8. Pruebas, `node herramientas/version.js menor`, documentación ([campana-arca.md](campana-arca.md) y [pendientes.md](pendientes.md)) y commit.

## Cuando acabe el bloque C

Con el Arca terminan todas las campañas. Entonces toca recordar a Nacho la lista que dejó para el final ([pendientes.md](pendientes.md)): cinemáticas, abordajes nuevos por campaña y la revisión paso a paso (incluido el icono del jefe en la carta).

## Reglas de trabajo

- Antes de empezar, se explica el plan y se espera a que Nacho lo valide.
- Todo lo nuevo se explica jugando, con un aviso gritado.
- Cada bloque: pruebas, versión y commit. Se sube a GitHub solo cuando Nacho lo pide.
