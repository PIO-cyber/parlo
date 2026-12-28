-- Kiko - Juega y aprende: planes pagados con dinero real (Wompi).
-- Pégalo en Supabase → SQL Editor → New query → Run.
--
-- Los planes que se compran con gemas siguen en el progreso. Los planes pagados viven SOLO aquí:
-- la app puede leer el suyo, pero nadie puede escribir desde la app. Solo la función
-- payment-webhook (con la service role key) los activa, después de comprobar la firma de Wompi.

-- Plan pagado vigente de cada persona
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users (id) on delete cascade,
  tier text not null check (tier in ('plata', 'oro', 'diamante')),
  paid_until timestamptz not null,
  updated_at timestamptz not null default now()
);

-- Cada pago aprobado, una sola vez (el id es el de la transacción en Wompi)
create table if not exists public.payments (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  tier text not null check (tier in ('plata', 'oro', 'diamante')),
  amount_cop int not null,
  status text not null,
  created_at timestamptz not null default now()
);
create index if not exists payments_user on public.payments (user_id, created_at desc);

alter table public.subscriptions enable row level security;
alter table public.payments enable row level security;

drop policy if exists "ver mi plan pagado" on public.subscriptions;
create policy "ver mi plan pagado" on public.subscriptions for select to authenticated using (user_id = auth.uid());
drop policy if exists "ver mis pagos" on public.payments;
create policy "ver mis pagos" on public.payments for select to authenticated using (user_id = auth.uid());

-- Nadie escribe desde la app
revoke insert, update, delete on public.subscriptions from anon, authenticated;
revoke insert, update, delete on public.payments from anon, authenticated;

-- Registra un pago aprobado y suma 30 días. Si ese pago ya estaba, no hace nada.
-- Si compra otro plan mientras tiene uno vigente, cambia al nuevo y conserva los días que le quedaban.
-- Devuelve true si el pago era nuevo.
create or replace function public.grant_paid_plan(p_id text, p_user uuid, p_tier text, p_amount int, p_status text)
returns boolean
language plpgsql security definer set search_path = public as $$
declare
  inserted int;
begin
  insert into payments (id, user_id, tier, amount_cop, status)
    values (p_id, p_user, p_tier, p_amount, p_status)
    on conflict (id) do nothing;
  get diagnostics inserted = row_count;
  if inserted = 0 then return false; end if;
  insert into subscriptions (user_id, tier, paid_until, updated_at)
    values (p_user, p_tier, now() + interval '30 days', now())
    on conflict (user_id) do update set
      tier = excluded.tier,
      paid_until = greatest(subscriptions.paid_until, now()) + interval '30 days',
      updated_at = now();
  return true;
end $$;
revoke execute on function public.grant_paid_plan(text, uuid, text, int, text) from anon, authenticated, public;
