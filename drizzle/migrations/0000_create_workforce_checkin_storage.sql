CREATE TABLE public.workforce_checkin_groups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organisation_name text NOT NULL,
  leader_email text NOT NULL,
  invite_token_hash text NOT NULL UNIQUE,
  leader_token_hash text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT workforce_checkin_groups_organisation_length CHECK (char_length(organisation_name) BETWEEN 1 AND 120),
  CONSTRAINT workforce_checkin_groups_email_length CHECK (char_length(leader_email) BETWEEN 3 AND 255)
);
REVOKE ALL ON TABLE public.workforce_checkin_groups FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.workforce_checkin_groups TO service_role;
ALTER TABLE public.workforce_checkin_groups ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.workforce_checkin_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id uuid REFERENCES public.workforce_checkin_groups(id),
  answers jsonb NOT NULL,
  comments jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT workforce_checkin_responses_answers_shape CHECK (jsonb_typeof(answers) = 'array' AND jsonb_array_length(answers) = 33),
  CONSTRAINT workforce_checkin_responses_comments_shape CHECK (jsonb_typeof(comments) = 'object')
);
REVOKE ALL ON TABLE public.workforce_checkin_responses FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.workforce_checkin_responses TO service_role;
ALTER TABLE public.workforce_checkin_responses ENABLE ROW LEVEL SECURITY;

CREATE INDEX workforce_checkin_responses_group_id_idx ON public.workforce_checkin_responses (group_id);