create table public.access_request_notifications (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  attempts integer not null default 0 check (attempts >= 0),
  sent_at timestamptz,
  last_error text
);

alter table public.access_request_notifications enable row level security;
revoke all on table public.access_request_notifications from public, anon, authenticated;
grant select, update on table public.access_request_notifications to service_role;

create or replace function public.queue_access_request_notification()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.access_request_notifications (profile_id)
  values (new.id)
  on conflict (profile_id) do nothing;
  return new;
end;
$$;

revoke all on function public.queue_access_request_notification() from public, anon, authenticated;

create trigger on_profile_access_requested
  after insert on public.profiles
  for each row when (new.role = 'user' and new.status = 'pending')
  execute function public.queue_access_request_notification();
