create or replace function public.queue_access_request_notification()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  worker_url text;
  worker_key text;
begin
  insert into public.access_request_notifications (profile_id)
  values (new.id)
  on conflict (profile_id) do nothing;

  if found then
    begin
      select decrypted_secret into worker_url
      from vault.decrypted_secrets where name = 'crous_worker_url';

      select decrypted_secret into worker_key
      from vault.decrypted_secrets where name = 'crous_worker_key';

      if nullif(worker_url, '') is not null and nullif(worker_key, '') is not null then
        perform net.http_post(
          url := rtrim(worker_url, '/') || '/functions/v1/crous-worker',
          headers := jsonb_build_object(
            'Content-Type', 'application/json',
            'apikey', worker_key,
            'Authorization', 'Bearer ' || worker_key,
            'x-worker-mode', 'access_requests'
          ),
          body := '{"mode":"access_requests"}'::jsonb,
          timeout_milliseconds := 10000
        );
      end if;
    exception when others then
      -- The queued row remains available for the scheduled retry.
      raise warning 'Could not schedule the access request notification (SQLSTATE %).', sqlstate;
    end;
  end if;

  return new;
end;
$$;
