-- La Sombra del Leviatán: el reto del día (ya aplicado en Supabase, después de migracion.sql).
-- Cada cuenta tiene un intento al día. El navegador manda lo que ha pasado (combates, bajas, tiempo…) y los puntos se calculan aquí,
-- con topes de lo que cabe en una partida: no evita del todo las trampas, pero descarta lo imposible.
-- El día cambia a medianoche en la España peninsular.
create table cv.retos(
  dia date not null,
  jugador_id uuid not null references cv.jugadores(id) on delete cascade,
  inicio timestamptz not null default now(),
  fin timestamptz,
  puntos int,
  seg int,
  jefe boolean not null default false,
  datos jsonb,
  primary key (dia, jugador_id)
);
create index retos_tabla on cv.retos(dia, puntos desc, seg, fin) where fin is not null;
create index retos_jugador on cv.retos(jugador_id);
alter table cv.retos enable row level security;

create or replace function cv.hoy() returns date language sql stable
set search_path = '' as $$ select (now() at time zone 'Europe/Madrid')::date $$;

-- los puntos: la misma cuenta que puntosReto() en juego/js/reto-dia.js
create or replace function cv.puntos_reto(c int, k int, o int, l int, j int, casco int, vida int, s int, r int) returns int
language sql immutable set search_path = '' as $$
  select greatest(0, c*100 + k*2 + o*100 + l*300 + j*1000 + j*(casco*2 + vida*2 + greatest(0, 900 - s)) - r*r*150)
$$;

-- gasta el intento de hoy. nuevo = false si esta cuenta ya lo había empezado
create or replace function public.cv_reto_empezar(p_token text, p_dia date) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare j uuid := cv.jugador_de(p_token); r cv.retos;
begin
  if j is null then raise exception 'sesion'; end if;
  if p_dia is distinct from cv.hoy() then raise exception 'otro_dia'; end if;
  insert into cv.retos(dia, jugador_id) values (p_dia, j) on conflict do nothing returning * into r;
  if r.dia is not null then return jsonb_build_object('nuevo', true); end if;
  select * into r from cv.retos where dia = p_dia and jugador_id = j;
  return jsonb_build_object('nuevo', false, 'acabado', r.fin is not null, 'puntos', r.puntos);
end $$;

-- cierra el intento y devuelve los puntos, el puesto y cuántos hay. Si ya estaba cerrado, devuelve lo que había
create or replace function public.cv_reto_acabar(p_token text, p_dia date, p_datos jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare j uuid := cv.jugador_de(p_token); r cv.retos; c int; k int; o int; l int; f int; ca int; vi int; s int; re int; n int; t int;
begin
  if j is null then raise exception 'sesion'; end if;
  select * into r from cv.retos where dia = p_dia and jugador_id = j for update;
  if r.dia is null then raise exception 'sin_empezar'; end if;
  if r.fin is null then
    -- quien empieza antes de medianoche puede acabar hasta las seis
    if now() > ((p_dia + 1)::timestamp + interval '6 hours') at time zone 'Europe/Madrid' then raise exception 'tarde'; end if;
    begin
      c := (p_datos->>'c')::int; k := (p_datos->>'k')::int; o := (p_datos->>'o')::int; l := (p_datos->>'l')::int; f := (p_datos->>'j')::int;
      ca := (p_datos->>'casco')::int; vi := (p_datos->>'vida')::int; s := (p_datos->>'s')::int; re := (p_datos->>'r')::int;
    exception when others then raise exception 'datos'; end;
    if (c between 0 and 18 and k between 0 and c*60 and o between 0 and c and l between 0 and 1 and f between 0 and 1 and l + f <= c
        and ca between 0 and 100 and vi between 0 and 100 and s between c*10 and 14400 and re between 0 and 99) is not true then raise exception 'datos'; end if;
    -- no se puede haber peleado más rato del que ha pasado
    if extract(epoch from now() - r.inicio) < s*0.9 then raise exception 'datos'; end if;
    update cv.retos set fin = now(), seg = s, jefe = f = 1, puntos = cv.puntos_reto(c, k, o, l, f, ca, vi, s, re),
      datos = jsonb_build_object('c',c,'k',k,'o',o,'l',l,'j',f,'casco',ca,'vida',vi,'s',s,'r',re)
      where dia = p_dia and jugador_id = j returning * into r;
  end if;
  select count(*) into t from cv.retos where dia = p_dia and fin is not null;
  select 1 + count(*) into n from cv.retos q where q.dia = p_dia and q.fin is not null and (-q.puntos, q.seg, q.fin) < (-r.puntos, r.seg, r.fin);
  return jsonb_build_object('puntos', r.puntos, 'puesto', n, 'total', t);
end $$;

-- la tabla de un día (sin p_dia, la de hoy): los 50 primeros, cuántos hay, tu puesto y cuánto queda para el siguiente reto. No hace falta cuenta
create or replace function public.cv_reto_tabla(p_dia date default null, p_token text default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare h date := cv.hoy(); d date := least(coalesce(p_dia, h), h); j uuid := cv.jugador_de(p_token); v jsonb; r cv.retos;
begin
  select coalesce(jsonb_agg(jsonb_build_object('n',n,'u',usuario,'p',puntos,'s',seg,'j',jefe) order by n), '[]') into v from (
    select row_number() over (order by q.puntos desc, q.seg, q.fin) n, g.usuario, q.puntos, q.seg, q.jefe
    from cv.retos q join cv.jugadores g on g.id = q.jugador_id where q.dia = d and q.fin is not null order by 1 limit 50) x;
  if j is not null then select * into r from cv.retos where dia = d and jugador_id = j; end if;
  return jsonb_build_object('dia', d, 'hoy', h, 'queda', extract(epoch from ((h + 1)::timestamp at time zone 'Europe/Madrid') - now())::int,
    'total', (select count(*) from cv.retos where dia = d and fin is not null), 'tabla', v,
    'yo', case when r.dia is null then null when r.fin is null then jsonb_build_object('acabado', false)
      else jsonb_build_object('acabado', true, 'p', r.puntos, 's', r.seg, 'j', r.jefe,
        'n', (select 1 + count(*) from cv.retos q where q.dia = d and q.fin is not null and (-q.puntos, q.seg, q.fin) < (-r.puntos, r.seg, r.fin))) end);
end $$;

revoke all on all functions in schema cv from public, anon, authenticated;
revoke all on function public.cv_reto_empezar(text,date), public.cv_reto_acabar(text,date,jsonb), public.cv_reto_tabla(date,text) from public;
grant execute on function public.cv_reto_empezar(text,date), public.cv_reto_acabar(text,date,jsonb), public.cv_reto_tabla(date,text) to anon, authenticated;
