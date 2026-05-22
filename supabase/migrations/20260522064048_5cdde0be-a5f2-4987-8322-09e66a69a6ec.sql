drop policy if exists "Anyone can insert form events" on public.form_events;

create policy "Anyone can insert known form events"
  on public.form_events for insert
  to anon, authenticated
  with check (
    event_type in (
      'guide_view',
      'guide_submit',
      'guide_download',
      'consultation_click',
      'workshop_click',
      'speaking_click',
      'contact_submit',
      'instagram_click'
    )
    and length(event_type) <= 64
    and length(coalesce(session_id, '')) <= 64
    and length(coalesce(referrer, '')) <= 512
    and pg_column_size(metadata) <= 2048
  );