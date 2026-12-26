-- Kiko - Juega y aprende: límite diario de mensajes con Kiko IA.
-- Pégalo en Supabase → SQL Editor → New query → Run.
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default (now() at time zone 'utc')::date,
  count int not null default 0,
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;
drop policy if exists "Ver mi uso de IA" on public.ai_usage;
create policy "Ver mi uso de IA" on public.ai_usage for select to authenticated using (auth.uid() = user_id);
revoke insert, update, delete on public.ai_usage from anon, authenticated;

-- Gasta un mensaje del día. Devuelve cuántos quedan, o -1 si ya no quedan.
create or replace function public.use_ai_turn(max_per_day int default 40) returns int
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  n int;
begin
  if uid is null then raise exception 'sin sesión'; end if;
  insert into ai_usage (user_id) values (uid) on conflict do nothing;
  update ai_usage set count = count + 1
    where user_id = uid and day = (now() at time zone 'utc')::date and count < least(max_per_day, 40)
    returning count into n;
  if n is null then return -1; end if;
  return least(max_per_day, 40) - n;
end $$;
revoke execute on function public.use_ai_turn(int) from anon, public;
grant execute on function public.use_ai_turn(int) to authenticated;
