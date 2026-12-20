# Seguir aquí · Campaña del Arca terminada

Nota para retomar el trabajo en otro equipo. Escrita el 17-12-2026 y puesta al día con la versión 0.27.0, que cierra el bloque C (commit en `main`; se sube a GitHub cuando Nacho lo pida). El detalle completo de la campaña está en [campana-arca.md](campana-arca.md).

## Lo último (20-12-2026, versiones 0.43.0 a 0.45.0)

- **Carta del sector en todas las campañas.** Lo que se hizo con el Cinturón de Kessa (0.42) está ahora en Leviatán, Enjambre, Velo y Arca: el jefe y el lugarteniente de cada sector se ven como su lugar, los destinos propios tienen su dibujo, los de siempre usan los de Kessa con el planeta de cada sector y las bases, cargueros, pecios y patrullas de cada facción, y cada campaña suma dos fondos lejanos propios.
- Nacho eligió en `maquetas/carta-campanas.html`; lo elegido está en `ELEGIDO` (`juego/js/carta.js`). Los dibujos están en `maquetas/carta-campanas/` y se copian al juego con `node herramientas/carta-campanas.js` (escribe `juego/js/carta-campanas.js`, que no se edita a mano).
- En la 0.44.0, también los sectores 2 y 3 de Ojo Rojo (Nebulosa del Velo y Frontera de la Armada): con esto, todas las cartas de todas las campañas están rehechas.
- **Escenarios de combate nuevos (0.45.0).** Fase 3 del plan de escenarios, hecha: 31 escenarios (abordajes, tierra y espacio de las cinco campañas) elegidos en `herramientas/escenarios/catalogo.html`. Cada combate sale al azar la mitad de las veces con el escenario nuevo; el asalto al santuario (Contramaestre) va siempre dentro del templo y el corazón del Anciano, dentro del leviatán. Qué combate usa cada uno: `escNuevo` en `juego/js/escenarios.js`; lo elegido, `ESC_ELEGIDO`. Los dibujos se copian con `node herramientas/escenarios/al-juego.js` (escribe `juego/js/escenarios-campanas.js`, que no se edita a mano).
- **Combate nuevo:** la nave cazadora del Comprador, un destino de abordaje en los sectores 2 y 3 del Arca (al final de `juego/js/arca.js`). Números sin probar jugando.
- Ojo: en este ordenador en la nube muchas pruebas fallan porque los combates no terminan a tiempo (máquina lenta); ya fallaban antes de este cambio.

## Dónde estamos

La fase 3 del Arca («El Corazón y el final») se partió en tres bloques. Nacho decidió hacer el A y el B seguidos y parar antes del C para probar los combates jugando; luego pidió seguir con el C, así que la prueba jugando sigue pendiente.

| Bloque | Contenido | Estado |
|---|---|---|
| **A** (0.25.0) | El sector 3 en la carta: las tres cerraduras, todos los perseguidores a la vez, escenarios y música | Hecho |
| **B** (0.26.0) | Hask con armadura precursora y el Guardián del Arca en dos combates | Hecho |
| **C** (0.27.0) | El final ante la puerta, los epílogos, la nave Arca, los trofeos y la carta dorada del título | Hecho |

Pasan las 55 pruebas automáticas (`npm run pruebas`). En la 0.27.1 se arreglaron las dos que fallaban a veces: la riña de facciones del Corazón (era un fallo del juego: un bando arrasaba al otro en 2 s) y un combate del Leviatán (era de la prueba: el capitán subía de nivel o moría mientras la prueba esperaba). Todo el código del Arca está en `juego/js/arca.js`.

## Lo primero: probar los combates jugando

Los números son una primera estimación y el simulador no sabe jugar bien a los jefes con mecánica. Con el bloque C ya hecho, sigue siendo lo primero. Conviene probar:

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

## Bloque C: hecho (versión 0.27.0)

El detalle está en [campana-arca.md](campana-arca.md), «Fase 3, bloque C en el juego». En resumen: la decisión ante la puerta (cruzar o sellar, en `LEG.finales.arca`), su animación, los 17 epílogos y la última frase del Comprador, la nave Arca (boceto B2, con el pulso débil y sin hangar), un trofeo más por cada rival vencido y la carta dorada en el título. Los bocetos de la nave están en `herramientas/arca/nave.html`.

## Lo siguiente

**Para mañana (18-12-2026):** el plan de la bitácora, el legado y los escenarios nuevos está en [plan-bitacora-legado-escenarios.md](plan-bitacora-legado-escenarios.md). Está pendiente de que Nacho lo valide; si lo aprueba, se empieza por la fase 1 (la bitácora). Las cinemáticas se llevan en otra sesión: su nota para retomarlas es [seguir-cinematicas.md](seguir-cinematicas.md).


Con el Arca terminan todas las campañas. Después de probar los combates, toca recordar a Nacho la lista que dejó para el final ([pendientes.md](pendientes.md)): cinemáticas, abordajes nuevos por campaña y la revisión paso a paso (incluido el icono del jefe en la carta).

## Reglas de trabajo

- Antes de empezar, se explica el plan y se espera a que Nacho lo valide.
- Todo lo nuevo se explica jugando, con un aviso gritado.
- Cada bloque: pruebas, versión y commit. Se sube a GitHub solo cuando Nacho lo pide.
