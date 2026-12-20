-- La Sombra del Leviatán: cuentas con usuario y contraseña y guardado de partidas (ya aplicado en Supabase).
create schema if not exists cv;
revoke all on schema cv from public, anon, authenticated;

create table cv.jugadores(
  id uuid primary key default gen_random_uuid(),
  usuario text not null unique check (usuario ~ '^[a-z0-9_]{3,20}$'),
  clave_hash text not null,
  creado timestamptz not null default now(),
  fallos int not null default 0,
  bloqueado_hasta timestamptz
);
create table cv.sesiones(
  token_hash text primary key,
  jugador_id uuid not null references cv.jugadores(id) on delete cascade,
  creada timestamptz not null default now(),
  caduca timestamptz not null default now() + interval '180 days'
);
create index on cv.sesiones(jugador_id);
create table cv.guardados(
  jugador_id uuid primary key references cv.jugadores(id) on delete cascade,
  partida jsonb, legado jsonb, opciones jsonb,
  marca bigint not null default 0,
  actualizado timestamptz not null default now()
);
alter table cv.jugadores enable row level security;
alter table cv.sesiones enable row level security;
alter table cv.guardados enable row level security;

create or replace function cv.hash_token(t text) returns text language sql immutable
set search_path = '' as $$ select encode(extensions.digest(t, 'sha256'), 'hex') $$;

create or replace function cv.nueva_sesion(j uuid) returns text language plpgsql security definer
set search_path = '' as $$
declare t text := encode(extensions.gen_random_bytes(32), 'hex');
begin
  delete from cv.sesiones where jugador_id = j and caduca < now();
  insert into cv.sesiones(token_hash, jugador_id) values (cv.hash_token(t), j);
  return t;
end $$;

create or replace function cv.jugador_de(p_token text) returns uuid language sql stable security definer
set search_path = '' as $$
  select jugador_id from cv.sesiones where token_hash = cv.hash_token(coalesce(p_token,'')) and caduca > now()
$$;

create or replace function public.cv_registrar(p_usuario text, p_clave text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u text := lower(trim(coalesce(p_usuario,''))); j uuid;
begin
  if u !~ '^[a-z0-9_]{3,20}$' then raise exception 'usuario_invalido'; end if;
  if length(coalesce(p_clave,'')) < 6 or length(p_clave) > 72 then raise exception 'clave_invalida'; end if;
  if exists(select 1 from cv.jugadores where usuario = u) then raise exception 'usuario_ocupado'; end if;
  insert into cv.jugadores(usuario, clave_hash) values (u, extensions.crypt(p_clave, extensions.gen_salt('bf', 10))) returning id into j;
  insert into cv.guardados(jugador_id) values (j);
  return jsonb_build_object('usuario', u, 'token', cv.nueva_sesion(j));
end $$;

-- los errores de entrada se devuelven como dato: un raise desharía el contador de fallos
create or replace function public.cv_entrar(p_usuario text, p_clave text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u text := lower(trim(coalesce(p_usuario,''))); r cv.jugadores;
begin
  select * into r from cv.jugadores where usuario = u;
  if r.id is null then perform extensions.crypt('x', extensions.gen_salt('bf', 10)); return jsonb_build_object('error','credenciales'); end if;
  if r.bloqueado_hasta is not null and r.bloqueado_hasta > now() then return jsonb_build_object('error','bloqueado'); end if;
  if r.clave_hash <> extensions.crypt(coalesce(p_clave,''), r.clave_hash) then
    update cv.jugadores set fallos = fallos + 1,
      bloqueado_hasta = case when fallos + 1 >= 8 then now() + interval '15 minutes' else bloqueado_hasta end
      where id = r.id;
    return jsonb_build_object('error','credenciales');
  end if;
  update cv.jugadores set fallos = 0, bloqueado_hasta = null where id = r.id;
  return jsonb_build_object('usuario', u, 'token', cv.nueva_sesion(r.id));
end $$;

create or replace function public.cv_salir(p_token text) returns void
language sql security definer set search_path = '' as $$
  delete from cv.sesiones where token_hash = cv.hash_token(coalesce(p_token,''))
$$;

create or replace function public.cv_cargar(p_token text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare j uuid := cv.jugador_de(p_token); g cv.guardados;
begin
  if j is null then raise exception 'sesion'; end if;
  select * into g from cv.guardados where jugador_id = j;
  return jsonb_build_object('partida', g.partida, 'legado', g.legado, 'opciones', g.opciones, 'marca', coalesce(g.marca,0));
end $$;

-- solo acepta datos más nuevos (marca) que los que ya hay
create or replace function public.cv_guardar(p_token text, p_partida jsonb, p_legado jsonb, p_opciones jsonb, p_marca bigint) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare j uuid := cv.jugador_de(p_token); m bigint;
begin
  if j is null then raise exception 'sesion'; end if;
  if pg_column_size(p_partida) + pg_column_size(p_legado) + pg_column_size(p_opciones) > 500000 then raise exception 'demasiado_grande'; end if;
  insert into cv.guardados(jugador_id) values (j) on conflict do nothing;
  update cv.guardados set partida = p_partida, legado = p_legado, opciones = p_opciones, marca = p_marca, actualizado = now()
    where jugador_id = j and marca <= p_marca returning marca into m;
  return jsonb_build_object('ok', m is not null);
end $$;

revoke all on all functions in schema cv from public, anon, authenticated;
revoke all on function public.cv_registrar(text,text), public.cv_entrar(text,text), public.cv_salir(text), public.cv_cargar(text), public.cv_guardar(text,jsonb,jsonb,jsonb,bigint) from public;
grant execute on function public.cv_registrar(text,text), public.cv_entrar(text,text), public.cv_salir(text), public.cv_cargar(text), public.cv_guardar(text,jsonb,jsonb,jsonb,bigint) to anon, authenticated;
