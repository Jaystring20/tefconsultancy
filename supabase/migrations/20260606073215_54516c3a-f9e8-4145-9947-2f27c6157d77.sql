-- Tighten permissive RLS on public.leads INSERT policy.
-- Server-side inserts use the service role (supabaseAdmin) and bypass RLS,
-- so we keep anon/authenticated inserts allowed but with strict validation
-- instead of WITH CHECK (true).
DROP POLICY IF EXISTS "Anyone can insert leads" ON public.leads;

CREATE POLICY "Anyone can insert validated leads"
ON public.leads
FOR INSERT
TO anon, authenticated
WITH CHECK (
  email IS NOT NULL
  AND length(email) BETWEEN 3 AND 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND length(COALESCE(name, '')) <= 100
  AND length(COALESCE(source, '')) <= 50
  AND COALESCE(array_length(interests, 1), 0) <= 20
);
