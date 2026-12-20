# Plan · Bitácora, legado y escenarios nuevos

Propuesta del 17-12-2026, con la versión 0.27.1. **Pendiente de que Nacho la valide** antes de empezar. Pidió:
- nuevos interiores de abordaje, terrenos de tierra y fondos de combate espacial, acordes con cada campaña;
- poner al día la bitácora con todos los enemigos, naves y armas nuevos;
- más ventajas en la pantalla del legado y maquetar de nuevo esa pantalla, que no le gusta cómo queda.

## Qué hay ahora

**Escenarios** (`juego/js/escenarios.js`, más los ganchos `CUB_EXTRA`, `PLA_EXTRA` y `ESP_EXTRA` de cada campaña):

| Campaña | Abordajes | Tierra | Espacio |
|---|---|---|---|
| Ojo Rojo | mercante, convoy blindado, pirata, guarida pirata y tu nave | rojo, hielo y selva (los genéricos) | 3 estilos |
| Leviatán | los genéricos | los genéricos y uno de huesos | 4 estilos |
| Enjambre | nave colonial infestada | colonia, galerías y colmena | 3 estilos |
| Velo | laboratorio | niebla, cristal y archivo | 3 estilos |
| Arca | los genéricos | Antesala, Anillos y Corazón | 3 estilos |

Cada sector tiene **un solo** estilo de espacio, que solo cambia un poco según el encuentro.

**Bitácora** (`irBitacora` en `juego/js/legado.js`): solo conoce 27 de los 100 enemigos (`ENOM`). **Fallo:** `anotarBaja` descarta los enemigos que no están en `ENOM`, así que las bajas de los 73 enemigos de las campañas nuevas no se guardan. Las armas salen todas (28, desde `ARMAS`). No hay pestaña de naves.

**Legado** (`irLegado`; ventajas en `LEGADO_MEJ`, `juego/js/estado.js`): 9 ventajas, todas de recursos al empezar. La pantalla es una rejilla plana de tarjetas con botones grandes, mucho hueco abajo y el renombre escondido en una línea pequeña de la cabecera.

## Fases (cada una con pruebas, versión y commit)

### Fase 1 · Bitácora (0.28.0)
- **Enemigos:** nombre y descripción de los 73 que faltan (a partir de su `d` y de su aviso gritado). Las bajas empiezan a contar.
- **Filtros:** la lista se agrupa por campaña, con filtros: Ojo Rojo, Leviatán, Enjambre, Velo y Arca. Los jefes y lugartenientes van marcados.
- **Pestaña nueva, «Naves»:** las 19 naves del jugador con su dibujo, atributos, rasgo y coste, y cuáles están desbloqueadas.
- **Armas:** agrupadas también por campaña.
- Ojo: algunas claves de `ENEM` no son enemigos de verdad (minas, nidos, portales, copias, cristales de la Orden…). Hay que decidir cuáles salen en la bitácora.

### Fase 2 · Legado (0.29.0)
- **Maqueta nueva:**
  - A la izquierda, una ficha con el renombre disponible en grande, el total ganado y los trofeos de cada campaña.
  - A la derecha, las ventajas agrupadas por tipo, en filas compactas: Recursos, Tripulación y nave, Reliquias y Campañas.
  - Cada ventaja muestra su estado: comprada, disponible o con requisito.
- **Antes de programar,** se enseña la maqueta en el navegador para que Nacho la apruebe.
- **Ventajas nuevas propuestas** (precios por equilibrar):

| Ventaja | Coste | Efecto | Requisito |
|---|---|---|---|
| Cartógrafo | 30 | Ves el tipo de los destinos dos columnas por delante | — |
| Enfermería de serie | 35 | Zarpas con la enfermería a nivel 1 | — |
| Un tripulante más | 50 | Zarpas con un tripulante extra | — |
| Buena fama | 30 | +20 de reputación con los mercantes (precios algo más bajos) | — |
| Segundo aliento | 90 | Una vez por partida, si caes en combate, te levantas con el 30 % de vida | — |
| Botín de abordaje | 40 | +15 % de créditos en los abordajes | — |
| Amigo de los Cantores | 40 | Empiezas con confianza de la Orden | Ganar el Leviatán |
| Oído afinado | 40 | Empiezas con resonancia | Ganar el Velo |
| Colonos agradecidos | 40 | La primera colonia que salves da el doble | Ganar el Enjambre |
| Llave templada | 50 | Empiezas el Arca con una carga más de la llave | Ganar el Arca |

### Fase 3 · Escenarios: catálogo primero, luego el juego (0.30.0 en adelante)
**Hecha el 20-12-2026 (versión 0.45.0):** ver «Lo último» en [seguir-aqui.md](seguir-aqui.md). Las fases 1 (bitácora, 0.39.0) y 2 (legado, 0.41.0) también están hechas.

Primero un **catálogo en `herramientas/escenarios/`** con dos alternativas de cada escenario, dibujadas con el motor del juego, como el catálogo del Arca. Nacho elige y después se implementa, una campaña por commit.

| Campaña | Abordajes nuevos | Tierra nueva | Espacio nuevo |
|---|---|---|---|
| Ojo Rojo | nave de la Armada (corbeta) | mina en un asteroide | 1 variante por sector (3) |
| Leviatán | ballenera y factoría, templo de los Cantores, dentro del leviatán | lomo de un leviatán, playa de huesos | 1 variante por sector (4) |
| Enjambre | nave colmena viva | campo de cultivo arrasado | 1 variante por sector (3) |
| Velo | nave de Venn | monasterio de cristal | 1 variante por sector (3) |
| Arca | nave insignia de Hask, estación precursora abandonada, nave cazadora del Comprador | jardín precursor | 1 variante por sector (3) |

En total: **9 abordajes, 6 terrenos y 16 fondos de espacio.** En el juego, cada combate elige al azar entre el escenario de siempre y el nuevo de su campaña. Cuidado con el tiempo de carga: la prueba «escenarios: todos se generan» mide el más lento (límite de 2,5 s con la CPU lenta).

## Orden
1. La bitácora primero: arregla un fallo de verdad (las bajas que no se guardan) y es la más rápida.
2. Luego el legado.
3. Al final, los escenarios, que son lo más largo.

Ninguna fase toca los archivos de las cinemáticas (`docs/guion/`, `herramientas/cinematicas/`), que se llevan en otra sesión.
