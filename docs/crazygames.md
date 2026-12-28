# El juego en CrazyGames

Mirado el 28-12-2026 en su [documentación](https://docs.crazygames.com/) y en el [contrato para desarrolladores](https://files.crazygames.com/documents/developer_terms_20250818.pdf). Las normas cambian: volver a mirarlas antes de cada entrega.

La versión sale del mismo código que la web. No hay un segundo juego que mantener.

## Cómo se monta

```
node herramientas/crazygames/montar.js          la carpeta y el zip, en entrega/ (no va a git)
node herramientas/crazygames/portadas.js entrega/portadas
```

Los vídeos: `node herramientas/trailer/rodar.js TOMAS --lista herramientas/crazygames/tomas.js --idioma en` y luego `python3 herramientas/crazygames/videos.py TOMAS entrega/portadas ojo entrega/muestra`. La portada es la idea «ojo» (elegida por Nacho el 28-12-2026 entre tres) y es también el primer cuadro del vídeo: si cambia, hay que volver a montarlos (no a rodarlos).

`montar.js` se niega a entregar si pesa más de 20 MB, si hay más de 1.500 archivos, si queda una dirección de fuera o una ruta absoluta.

## Qué cambia respecto a la web, y por qué

| Cambio | Por qué | Dónde |
|---|---|---|
| Del primer toque, al muelle con Varo y la Mula. La cinemática del prólogo se cuenta después de la primera parte, con el rótulo «Unas horas antes» | Miden cuántos visitantes juegan al menos un minuto, y para el lanzamiento completo piden un toque como mucho | `empiezaYa` y `empezarPrologo` (campana.js), `introJuego` (intro.js) |
| Sin cuentas propias | Prohíben otros inicios de sesión | `SES` y `rpc` (nube.js), portada y opciones (pantallas.js) |
| El reto del día guarda tus marcas y se repite cuanto se quiera; sin tabla común | Va con las cuentas | reto-pantallas.js |
| Sin las voces del prólogo | En el contrato se garantiza tener los derechos, y con esas voces no se puede demostrar ([trailer.md](trailer.md)) | `VOZ_DIR` (prologo.js) |
| Sin botón de pantalla completa, sin «Instalar», sin aviso de girar el móvil | Lo pone el portal, y el botón propio está prohibido | pantallas.js, instalar.js, principal.js |
| Escape sigue valiendo, pero no se anuncia: la pausa es la P | Escape saca de la pantalla completa del portal | `sinEsc` (pantallas.js) |
| Sin apuestas: puntería, pulsos y carreras con la misma suerte | Piden PEGI 12 y las apuestas son un riesgo | portal.js |
| Letra de 11 px como mínimo (13 en la de los rótulos, que es más baja) con el juego a 780 px o más de ancho | Lo exigen con el juego a 800 × 450 | `letra` (montar.js) y letra.css |

Todo está detrás de `PORTAL` (js/version.js), que solo vale algo en la página que monta la herramienta. Lo comprueba la prueba «versión de CrazyGames», que abre el zip, mete el juego en el marco de otra página, toca una vez y juega.

## Cómo se entrega

1. Crear la cuenta en [developer.crazygames.com](https://developer.crazygames.com/). Leer y aceptar el contrato: **solo puede hacerlo Nacho**.
2. En Cuenta → Facturación, rellenar los datos. Hacen falta para poder enviar. En el método de pago se puede poner «Hold Payments» y dejar el banco para más adelante.
3. Crear el juego y subir lo que hay dentro de `entrega/crazygames` (o el zip, si lo pide así), con `index.html` en la raíz.
4. Probarlo en su herramienta de vista previa: ordenador y móvil.
5. Rellenar la ficha con lo de abajo. Guardado del progreso: con copia automática (APS), que guarda lo que el juego deja en el navegador sin tocar nada. No vale si algún día hay compras.
6. Orientación en el móvil: solo horizontal.

### La ficha

**Name:** The Leviathan’s Shadow

**Description**

> You’ve just stolen the pirate king’s map, and he wants you hanging from the mast for it. Board ships, fly your own and loot your way across the void in a black-ink comic book that moves.
>
> The Leviathan’s Shadow is a space pirate roguelite. Fight on foot with your crew at your side, take your ship into dogfights, pick a card every time you level up and decide where to jump next with the hunter closing in behind you. You will fall. What you learn stays with you, and the next captain goes further.
>
> - 8 captains, each with their own ability
> - 28 weapons, and every one of them evolves
> - 19 ships, 5 campaigns and 34 bosses
> - A new challenge every day

**Controls**

> Move: WASD or arrow keys, or hold the mouse button. On touch screens, drag your finger.
> Your weapons fire on their own.
> Ability: Space.
> Ship stance: E, or 1, 2 and 3.
> Pause: P.
> Gamepads work too.

**Tags:** roguelite, pirates, space, action, pixel art, survival, shooter, boss fights, singleplayer

## Las cifras que deciden

El lanzamiento básico dura al menos 7 días y 500 partidas (21 como mucho). Lo que ellos llaman buen resultado: más de 10 minutos de media, entre un 10 y un 15 % que vuelve al día siguiente, un 80 % que juega al menos un minuto y estar entre el 20 % mejor en clics sobre la portada.

## Si invitan al lanzamiento completo

- Su SDK: avisar de cuándo se empieza y se deja de jugar, obedecer a su silencio, anuncios entre partidas (uno cada tres minutos como mucho) y con premio (siempre con otra manera de conseguirlo).
- Guardar con su módulo de datos y usar el nombre de su cuenta.
- La tabla de marcas es solo por invitación.
- Exclusividad de dos meses: 50 % más de ingresos, pero el juego no puede estar en otra web de juegos. Preguntarles antes si la de GitHub cuenta.

## Queda por hacer

- que alguien con el inglés de lengua materna lo lea;
- probarlo en un móvil y en un portátil modesto de verdad (ellos lo quitan de los Chromebook de 4 GB si no va fluido).
