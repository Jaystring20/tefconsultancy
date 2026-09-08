DROP POLICY IF EXISTS "Anyone can insert known form events" ON public.form_events;

CREATE POLICY "Anyone can insert known form events"
  ON public.form_events FOR INSERT TO anon, authenticated
  WITH CHECK (
    (event_type = ANY (ARRAY['guide_view','guide_submit','guide_download','consultation_click','workshop_click','speaking_click','contact_submit','instagram_click','partner_click','lead_capture']))
    AND (length(event_type) <= 64)
    AND (length(COALESCE(session_id, '')) <= 64)
    AND (length(COALESCE(referrer, '')) <= 512)
    AND (pg_column_size(metadata) <= 2048)
  );