# Guardado en la nube (Supabase)

El juego guarda siempre en el navegador. Si el jugador entra con usuario y contraseña, además sube una copia a Supabase y, al arrancar en cualquier dispositivo, se queda con la copia más reciente.

- Proyecto: `lucacqqxvkioobypyjge` (región eu-west-1).
- Tablas en el esquema privado `cv` (no accesible desde la API): `jugadores`, `sesiones`, `guardados`.
- El juego solo llama a estas funciones (RPC): `cv_registrar`, `cv_entrar`, `cv_salir`, `cv_cargar`, `cv_guardar`.
- Contraseñas cifradas con bcrypt. Sesiones con un token aleatorio de 64 caracteres, guardado en la base de datos solo como hash, válido 180 días.
- Tras 8 contraseñas erróneas seguidas, la cuenta se bloquea 15 minutos.
- `cv_guardar` solo acepta una copia si es más nueva que la guardada.

Para ver las cuentas y partidas: panel de Supabase > Table Editor > esquema `cv`.

El SQL aplicado está en `migracion.sql` y, después, `reto.sql`.

## El reto del día
- Tabla `cv.retos`: una fila por cuenta y día. Se llega a ella solo con tres funciones: `cv_reto_empezar` (gasta el intento), `cv_reto_acabar` (lo cierra) y `cv_reto_tabla` (los 50 primeros de un día; no pide cuenta).
- El día cambia a medianoche en la España peninsular. Un intento empezado antes se puede acabar hasta las seis.
- El juego manda lo que ha pasado (combates, bajas, objetivos, tiempo…) y los puntos los calcula `cv.puntos_reto`, con la misma cuenta que `PUNTOS` en `juego/js/reto-dia.js`. Una prueba automática comprueba que no se separan: si se cambia una, hay que cambiar la otra.
- Se rechaza lo que no cabe en una partida (más de 60 bajas por combate, más tiempo de pelea del que ha pasado…). No evita que alguien se invente un resultado creíble: el juego se ejecuta en el navegador de cada uno.
- Lo único que se ve de cada jugador es su nombre de usuario. Para quitar a alguien de la tabla: `delete from cv.retos where jugador_id = (select id from cv.jugadores where usuario = '…');`
- El plan gratuito de Supabase detiene el proyecto si pasa una semana sin uso; se reactiva desde su panel.
