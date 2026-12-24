-- Kiko - Juega y aprende: límites de la liga contra trampas.
-- Pégalo en Supabase → SQL Editor → New query → Run (después de league.sql).
-- · Máximo 60 XP por suma (lo más que da una partida o una lección)
-- · Al menos 15 segundos entre una suma y la siguiente
-- · Máximo 500 XP por día (hora UTC) en la liga

alter table public.league_entries add column if not exists day date;
alter table public.league_entries add column if not exists day_xp int not null default 0;
alter table public.league_entries add column if not exists last_add timestamptz;

drop function if exists public.add_league_xp(int);
create function public.add_league_xp(amount int) returns json
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  t int;
  e public.league_entries;
  today date := (now() at time zone 'utc')::date;
  room int;
begin
  if uid is null then raise exception 'sin sesión'; end if;
  amount := least(greatest(coalesce(amount, 0), 0), 60);
  if amount = 0 then return json_build_object('added', 0); end if;
  perform public.league_rollover();
  select tier into t from public.profiles where user_id = uid;
  if t is null then return json_build_object('added', 0); end if; -- sin apodo todavía no compite

  insert into public.league_entries (user_id, week, tier, xp, day, day_xp)
    values (uid, league_week(), t, 0, today, 0)
    on conflict (user_id, week) do nothing;
  select * into e from public.league_entries where user_id = uid and week = league_week() for update;

  if e.last_add is not null and now() - e.last_add < interval '15 seconds' then
    return json_build_object('added', 0, 'wait', ceil(extract(epoch from (e.last_add + interval '15 seconds' - now()))));
  end if;
  if e.day is distinct from today then e.day_xp := 0; end if;
  room := greatest(500 - e.day_xp, 0);
  amount := least(amount, room);

  update public.league_entries
    set xp = xp + amount, day = today, day_xp = e.day_xp + amount, last_add = now()
    where user_id = uid and week = league_week();
  return json_build_object('added', amount, 'daily_left', room - amount);
end $$;

revoke execute on function public.add_league_xp(int) from anon, public;
grant execute on function public.add_league_xp(int) to authenticated;
