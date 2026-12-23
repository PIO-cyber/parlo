-- Kiko - Juega y aprende: liga semanal.
-- Pégalo en Supabase → SQL Editor → New query → Run (después de schema.sql).
-- Ligas: 0 Bronce · 1 Plata · 2 Oro · 3 Zafiro · 4 Diamante.
-- Cada semana (de lunes a domingo, hora UTC) los 3 primeros de cada liga suben y,
-- si la liga tiene 8 jugadores o más, los 3 últimos bajan.

-- ── Perfil público: solo el apodo y la liga (nunca el correo) ──────────────
create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  nickname text not null check (nickname ~ '^[A-Za-z0-9_áéíóúÁÉÍÓÚñÑüÜ]{3,20}$'),
  tier int not null default 0 check (tier between 0 and 4),
  tier_week date,
  created_at timestamptz not null default now()
);
create unique index if not exists profiles_nickname_key on public.profiles (lower(nickname));

alter table public.profiles enable row level security;
create policy "Ver apodos" on public.profiles for select to authenticated using (true);
create policy "Crear mi perfil" on public.profiles for insert to authenticated with check (auth.uid() = user_id);
create policy "Cambiar mi apodo" on public.profiles for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- La liga solo la cambia el servidor: el jugador solo puede escribir su apodo
revoke insert, update on public.profiles from anon, authenticated;
grant insert (user_id, nickname) on public.profiles to authenticated;
grant update (nickname) on public.profiles to authenticated;

-- ── XP de cada jugador por semana ────────────────────────────────────────
create table if not exists public.league_entries (
  user_id uuid not null references auth.users (id) on delete cascade,
  week date not null,
  tier int not null,
  xp int not null default 0,
  primary key (user_id, week)
);
create index if not exists league_entries_board on public.league_entries (week, tier, xp desc);

alter table public.league_entries enable row level security;
create policy "Ver la liga" on public.league_entries for select to authenticated using (true);
-- Sin permisos de escritura: solo las funciones de abajo suman XP
revoke insert, update, delete on public.league_entries from anon, authenticated;

create or replace function public.league_week() returns date
language sql stable as $$ select date_trunc('week', now() at time zone 'utc')::date $$;

-- Al empezar una semana nueva: sube o baja de liga según el puesto de la semana anterior.
-- Devuelve el cambio para que la app lo muestre (null si no hubo cierre que procesar).
create or replace function public.league_rollover() returns json
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  prof public.profiles;
  last public.league_entries;
  pos int;
  total int;
  new_tier int;
begin
  if uid is null then raise exception 'sin sesión'; end if;
  select * into prof from public.profiles where user_id = uid;
  if not found or prof.tier_week = league_week() then return null; end if;

  select * into last from public.league_entries
    where user_id = uid and week < league_week() order by week desc limit 1;
  new_tier := prof.tier;
  if found and (prof.tier_week is null or last.week >= prof.tier_week) then
    select count(*) into total from public.league_entries where week = last.week and tier = last.tier;
    select count(*) + 1 into pos from public.league_entries
      where week = last.week and tier = last.tier and xp > last.xp;
    if pos <= 3 and last.xp > 0 then new_tier := least(prof.tier + 1, 4);
    elsif total >= 8 and pos > total - 3 then new_tier := greatest(prof.tier - 1, 0);
    end if;
  end if;

  update public.profiles set tier = new_tier, tier_week = league_week() where user_id = uid;
  if last.week is null then return null; end if;
  return json_build_object('old_tier', prof.tier, 'new_tier', new_tier, 'position', pos, 'players', total);
end $$;

-- Suma XP a la semana actual (máximo 100 por llamada y 20 000 por semana)
create or replace function public.add_league_xp(amount int) returns void
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  t int;
begin
  if uid is null then raise exception 'sin sesión'; end if;
  amount := least(greatest(coalesce(amount, 0), 0), 100);
  if amount = 0 then return; end if;
  perform public.league_rollover();
  select tier into t from public.profiles where user_id = uid;
  if t is null then return; end if; -- sin apodo todavía no compite
  insert into public.league_entries (user_id, week, tier, xp)
    values (uid, league_week(), t, amount)
    on conflict (user_id, week) do update set xp = least(public.league_entries.xp + excluded.xp, 20000);
end $$;

-- Tabla de la liga del jugador esta semana (hasta 50 puestos)
create or replace function public.league_board()
returns table (nickname text, xp int, is_me boolean, tier int)
language sql stable security definer set search_path = public as $$
  select p.nickname, e.xp, e.user_id = auth.uid(), e.tier
  from public.league_entries e
  join public.profiles p on p.user_id = e.user_id
  where e.week = league_week()
    and e.tier = (select tier from public.profiles where user_id = auth.uid())
  order by e.xp desc, p.nickname
  limit 50
$$;

revoke execute on function public.league_rollover(), public.add_league_xp(int), public.league_board() from anon, public;
grant execute on function public.league_rollover(), public.add_league_xp(int), public.league_board() to authenticated;
