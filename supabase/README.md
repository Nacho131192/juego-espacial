# Guardado en la nube (Supabase)

El juego guarda siempre en el navegador. Si el jugador entra con usuario y contraseña, además sube una copia a Supabase y, al arrancar en cualquier dispositivo, se queda con la copia más reciente.

- Proyecto: `lucacqqxvkioobypyjge` (región eu-west-1).
- Tablas en el esquema privado `cv` (no accesible desde la API): `jugadores`, `sesiones`, `guardados`.
- El juego solo llama a estas funciones (RPC): `cv_registrar`, `cv_entrar`, `cv_salir`, `cv_cargar`, `cv_guardar`.
- Contraseñas cifradas con bcrypt. Sesiones con un token aleatorio de 64 caracteres, guardado en la base de datos solo como hash, válido 180 días.
- Tras 8 contraseñas erróneas seguidas, la cuenta se bloquea 15 minutos.
- `cv_guardar` solo acepta una copia si es más nueva que la guardada.

Para ver las cuentas y partidas: panel de Supabase > Table Editor > esquema `cv`.

El SQL aplicado está en `migracion.sql`.
