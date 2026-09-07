CREATE TYPE public.sponsorship_status AS ENUM ('pending', 'confirmed', 'cancelled');

CREATE TABLE public.sponsorships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  public_code text NOT NULL UNIQUE,
  reference text NOT NULL UNIQUE,
  name text,
  email text NOT NULL,
  organisation text,
  is_anonymous boolean NOT NULL DEFAULT false,
  school text,
  edition text NOT NULL DEFAULT 'sept-2026',
  amount numeric(12,2) NOT NULL CHECK (amount > 0),
  currency text NOT NULL DEFAULT 'NGN',
  status public.sponsorship_status NOT NULL DEFAULT 'pending',
  note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX sponsorships_school_idx ON public.sponsorships (school);

GRANT SELECT, UPDATE ON public.sponsorships TO authenticated;
GRANT ALL ON public.sponsorships TO service_role;

ALTER TABLE public.sponsorships ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read sponsorships"
  ON public.sponsorships FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update sponsorships"
  ON public.sponsorships FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER update_sponsorships_updated_at
  BEFORE UPDATE ON public.sponsorships
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();