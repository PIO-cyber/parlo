-- Kiko - Juega y aprende: progreso guardado en la nube.
-- Pégalo en Supabase → SQL Editor → New query → Run.

create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Cada persona solo puede ver y cambiar su propio progreso
alter table public.progress enable row level security;

create policy "Leer mi progreso" on public.progress
  for select using (auth.uid() = user_id);

create policy "Crear mi progreso" on public.progress
  for insert with check (auth.uid() = user_id);

create policy "Actualizar mi progreso" on public.progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Borrar mi progreso" on public.progress
  for delete using (auth.uid() = user_id);
