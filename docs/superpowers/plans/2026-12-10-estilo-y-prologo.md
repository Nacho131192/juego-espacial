# Rediseño del pixel art y viñetas del prólogo: plan de implementación

> **Para agentes:** sub-habilidad superpowers:executing-plans. Los pasos usan casillas `- [ ]`.

**Objetivo:** rehacer todo el arte con un estilo por facción, menos infantil, y añadir viñetas animadas a las escenas `prologo` e `inicio`.

**Arquitectura:**
- Todo el arte se sigue dibujando con primitivas de `raster` (gfx.js).
- Cada bloque se sustituye en su sitio, conservando nombres, tamaños y anclajes. Así combate.js y pantallas.js no cambian.
- Las viñetas van en `js/vinetas.js`. Es un lienzo que `charla()` monta cuando la escena tiene viñetas.

**Tecnología:** JavaScript sin dependencias y Playwright para las pruebas visuales.

**Diseño de referencia:** `docs/superpowers/specs/2026-12-10-estilo-y-prologo-design.md`

## Restricciones globales
- Los tamaños de los sprites (`reg` en registro.js, `w`/`h` de `SHIPS`) y las cajas de colisión no cambian.
- `SHIPS[].eng/tur/nose/hook` y las mejoras visibles de `shipP` se mantienen.
- No se instala nada. Los textos de la interfaz van en español.
- No se copian naves de EVE.

## Riesgos a vigilar
1. Lectura en combate: los enemigos sobre el suelo de metal oscuro tienen que seguir viéndose. Se comprueba con las capturas de c2.
2. La versión gris de los cazas en reparación (`greyP`) tiene que seguir distinguiéndose.
3. Las naves de los niveles de mejora (`blindaje>=2` recolorea `hull`) tienen que mantener el color de casco como clave de `RE`.
4. Las viñetas con «Saltar escena» o con las escenas desactivadas no pueden dejar el lienzo ni el bucle de animación vivos. Se comprueba con t8 y con un test nuevo.
5. Rendimiento en móvil: las viñetas no deben rasterizar en cada fotograma. Se prerrasterizan las capas y solo se mueven o parpadean.

---

### Tarea 1: Motor y naves
**Archivos:**
- Modificar: `juego/js/gfx.js` (`ramp`, `OUT`).
- Modificar: `juego/js/arte.js` (`SHIPS`, `CAZA`, `FRAGATA`, `ACORAZADO`, `CENTINELA`, `MINADOR`, `KAMI`, `DRON`, `TORRETA`).
- Probar con: la hoja de antes y después del borrador.

- [ ] Ajustar `ramp`: algo menos de saturación en los tonos 0–1 y contorno `OUT` un poco más neutro.
- [ ] Rediseñar las 5 naves:
  - Mula, Ballena, Cuervo y Tortuga en estilo industrial;
  - Garza en estilo pulido.
- [ ] Rediseñar los cazas (`CAZA`/`FT`) y las naves enemigas en el estilo de su facción.
- [ ] Hoja de comparación y suites p3/c2 sin errores. Enviar la hoja a Nacho y hacer commit.

### Tarea 2: Personajes y retratos
**Archivos:** `arte.js` (`CAPT`, `CREWP`, `LEGS`, `PIR` y sus derivados, `OJO`, `BRUTO`, `BRASA`) y `campana.js` (`ALMIRANTE`, `RETR`).
- [ ] Proporciones menos cabezonas en el mismo lienzo, paleta sobria y detalles de equipo.
- [ ] Retratos con más sombreado.
- [ ] Hoja de antes y después, p2 y m1 sin errores, y commit.

### Tarea 3: Criaturas, iconos y objetos del escenario
**Archivos:** `arte.js` (`BUG` y sus derivados, `ICN`, `CRATE`, `CONS`, utilería) y `registro.js` (`ICON`).
- [ ] Quitina oscura con bioluminiscencia, y materiales apagados con un acento de brillo.
- [ ] Hoja de antes y después, p3 sin errores, y commit.

### Tarea 4: Viñetas
**Archivos:** crear `juego/js/vinetas.js` y cargarlo en `index.html` antes de `principal.js`. Modificar `charla` en `campana.js`.
**Interfaz:**
- `VINETAS[idEscena][indiceFrase]` contiene `{fondo:()=>canvas, capas:[...], anim:(g,t)=>void}`.
- `vineta(id, i, contenedor)` monta el lienzo y devuelve `parar()`.
- [ ] Prólogo, 3 viñetas: Puerto Garfio con focos; pasillo con alarma, carta y guardias; capitán a contraluz.
- [ ] Inicio, 4 viñetas: el carguero sale, holograma de Ojo Rojo, el puente y la carta con los tres sectores.
- [ ] Llamar a `parar()` al avanzar, saltar o cerrar.
- [ ] Prueba t9: recorrer las dos escenas y saltarlas. Comprobar que no quedan bucles (contador `VIN_ACTIVAS === 0`) y que no hay errores. Repetir en móvil (m1).
- [ ] Hacer commit, subir y verificar Pages.
