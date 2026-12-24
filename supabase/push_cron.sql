-- Kiko - Juega y aprende: ejecutar send-reminders cada 15 minutos.
-- Antes: Database → Extensions → activa pg_cron y pg_net.
-- Cambia TU_CRON_SECRET por el mismo valor que guardaste como secreto CRON_SECRET.

select cron.unschedule('kiko-send-reminders') where exists (select 1 from cron.job where jobname = 'kiko-send-reminders');
select cron.schedule(
  'kiko-send-reminders',
  '*/15 * * * *',
  $$
  select net.http_post(
    url := 'https://unscjplftrpwwdwjlsej.supabase.co/functions/v1/send-reminders',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret', 'TU_CRON_SECRET'),
    body := '{}'::jsonb
  );
  $$
);
