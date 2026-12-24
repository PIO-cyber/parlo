-- Kiko - Juega y aprende: recordatorio diario con la app cerrada (Web Push).
-- Pégalo en Supabase → SQL Editor → New query → Run.

create table if not exists public.push_subscriptions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  reminder_time text not null check (reminder_time ~ '^\d{2}:\d{2}$'),
  time_zone text not null default 'UTC',
  last_sent_day text,
  created_at timestamptz not null default now()
);
create index if not exists push_subscriptions_user on public.push_subscriptions (user_id);

-- Cada persona solo ve y cambia sus propias suscripciones
alter table public.push_subscriptions enable row level security;
create policy "Ver mis avisos" on public.push_subscriptions for select to authenticated using (auth.uid() = user_id);
create policy "Crear mis avisos" on public.push_subscriptions for insert to authenticated with check (auth.uid() = user_id);
create policy "Cambiar mis avisos" on public.push_subscriptions for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Borrar mis avisos" on public.push_subscriptions for delete to authenticated using (auth.uid() = user_id);
