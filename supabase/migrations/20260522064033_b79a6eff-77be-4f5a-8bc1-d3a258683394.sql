create table public.form_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  metadata jsonb not null default '{}'::jsonb,
  session_id text,
  referrer text,
  created_at timestamptz not null default now()
);

create index form_events_event_type_idx on public.form_events(event_type);
create index form_events_created_at_idx on public.form_events(created_at desc);

alter table public.form_events enable row level security;

create policy "Anyone can insert form events"
  on public.form_events for insert
  to anon, authenticated
  with check (true);

create policy "Authenticated users can read form events"
  on public.form_events for select
  to authenticated
  using (true);