-- Kiko - Juega y aprende: amigos.
-- Pégalo en Supabase → SQL Editor → New query → Run (después de league.sql).
-- Cada jugador con apodo tiene un código de amigo de 6 letras. Al agregar un código, los dos quedan como amigos.
-- Los amigos solo ven el apodo, la racha y el XP del otro (nunca el correo).

alter table public.profiles add column if not exists friend_code text;
create unique index if not exists profiles_friend_code_key on public.profiles (friend_code);

create table if not exists public.friendships (
  user_id uuid not null references auth.users (id) on delete cascade,
  friend_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, friend_id),
  check (user_id <> friend_id)
);
alter table public.friendships enable row level security;
drop policy if exists "Ver mis amigos" on public.friendships;
create policy "Ver mis amigos" on public.friendships for select to authenticated using (auth.uid() = user_id);
-- Solo las funciones de abajo agregan o quitan amigos
revoke insert, update, delete on public.friendships from anon, authenticated;

-- Mi código (se crea la primera vez). Hace falta tener apodo.
create or replace function public.my_friend_code() returns text
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  code text;
  abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; -- sin 0/O ni 1/I para no confundirse
begin
  if uid is null then raise exception 'sin sesión'; end if;
  select friend_code into code from profiles where user_id = uid;
  if not found then raise exception 'sin apodo'; end if;
  while code is null loop
    code := '';
    for i in 1..6 loop
      code := code || substr(abc, 1 + floor(random() * length(abc))::int, 1);
    end loop;
    begin
      update profiles set friend_code = code where user_id = uid;
    exception when unique_violation then
      code := null; -- ya existía: probar otro
    end;
  end loop;
  return code;
end $$;

-- Agregar a alguien por su código. Devuelve su apodo.
create or replace function public.add_friend(code text) returns text
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  fid uuid;
  nick text;
begin
  if uid is null then raise exception 'sin sesión'; end if;
  if not exists (select 1 from profiles where user_id = uid) then raise exception 'sin apodo'; end if;
  select user_id, nickname into fid, nick from profiles where friend_code = upper(trim(code));
  if fid is null then raise exception 'código no válido'; end if;
  if fid = uid then raise exception 'es tu propio código'; end if;
  if (select count(*) from friendships where user_id = uid) >= 50 then raise exception 'máximo 50 amigos'; end if;
  insert into friendships (user_id, friend_id) values (uid, fid), (fid, uid) on conflict do nothing;
  return nick;
end $$;

-- Quitar a un amigo (deja de verse en las dos listas)
create or replace function public.remove_friend(code text) returns void
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  fid uuid;
begin
  if uid is null then raise exception 'sin sesión'; end if;
  select user_id into fid from profiles where friend_code = upper(trim(code));
  if fid is null then return; end if;
  delete from friendships where (user_id = uid and friend_id = fid) or (user_id = fid and friend_id = uid);
end $$;

-- Mis amigos con su racha y su XP (de su progreso guardado en la nube)
create or replace function public.friends_list()
returns table (nickname text, friend_code text, streak int, last_active text, total_xp int, week_xp int)
language sql stable security definer set search_path = public as $$
  select p.nickname, p.friend_code,
    coalesce((pr.data->>'streak')::numeric, 0)::int,
    pr.data->>'lastActiveDay',
    coalesce((pr.data->>'xp')::numeric, 0)::int,
    coalesce(e.xp, 0)
  from friendships f
  join profiles p on p.user_id = f.friend_id
  left join progress pr on pr.user_id = f.friend_id
  left join league_entries e on e.user_id = f.friend_id and e.week = league_week()
  where f.user_id = auth.uid()
  order by coalesce(e.xp, 0) desc, p.nickname
$$;

revoke execute on function public.my_friend_code(), public.add_friend(text), public.remove_friend(text), public.friends_list() from anon, public;
grant execute on function public.my_friend_code(), public.add_friend(text), public.remove_friend(text), public.friends_list() to authenticated;
