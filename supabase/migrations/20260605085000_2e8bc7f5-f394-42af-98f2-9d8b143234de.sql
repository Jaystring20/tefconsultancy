
-- Blog categories as enum
CREATE TYPE public.blog_category AS ENUM ('leadership', 'wellness', 'culture', 'growth');

CREATE TABLE public.blog_posts (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  category public.blog_category NOT NULL,
  cover_image text,
  author text NOT NULL DEFAULT 'Esther Festus',
  read_minutes integer NOT NULL DEFAULT 5,
  published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX blog_posts_published_at_idx ON public.blog_posts (published_at DESC) WHERE published = true;
CREATE INDEX blog_posts_category_idx ON public.blog_posts (category) WHERE published = true;

GRANT SELECT ON public.blog_posts TO anon;
GRANT SELECT ON public.blog_posts TO authenticated;
GRANT ALL ON public.blog_posts TO service_role;

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Published posts are viewable by everyone"
  ON public.blog_posts
  FOR SELECT
  USING (published = true);

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER update_blog_posts_updated_at
BEFORE UPDATE ON public.blog_posts
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Seed 8 articles (2 per category)
INSERT INTO public.blog_posts (slug, title, excerpt, content, category, read_minutes, published, published_at) VALUES
(
  'leading-without-burnout',
  'Leading Without Burnout: A Framework for Sustainable Executive Performance',
  'Burnout is not a badge of honor. Here is the practical framework I use with CEOs and founders to protect their energy while still delivering results.',
  E'## The hidden cost of always-on leadership\n\nMost executives I work with arrive at our first session quietly exhausted. They have built impressive companies and teams, but the cost has been their health, relationships, and clarity. Sustainable leadership is not about doing less — it is about leading from a different internal place.\n\n## The four pillars of sustainable performance\n\n**1. Clarity.** A leader who knows what truly matters spends energy on the right things. We start every engagement by defining the three outcomes that will move the business in the next 90 days. Everything else becomes a no, a later, or a delegate.\n\n**2. Recovery rhythms.** High performers are not the ones who push the hardest; they are the ones who recover fastest. Build a non-negotiable weekly rhythm: protected deep work, real time off, and weekly reflection.\n\n**3. Emotional regulation.** Pressure exposes the leader you actually are. Most teams do not need a calmer culture — they need a calmer leader. Practice naming what you feel before you react.\n\n**4. Honest support.** No leader builds anything significant alone. A coach, a peer group, or a therapist is not a luxury; it is operational infrastructure.\n\n## What to try this week\n\nBlock one 90-minute window for deep work, end one meeting ten minutes early, and write down one decision you have been avoiding. Burnout shrinks when clarity grows.',
  'leadership', 6, true, now() - interval '2 days'
),
(
  'executive-presence-quiet-leaders',
  'Executive Presence for Quiet Leaders: You Do Not Have to Be the Loudest Voice',
  'Executive presence is not volume. It is conviction, clarity, and care — and quiet leaders are uniquely positioned to lead with all three.',
  E'## Rethinking executive presence\n\nFor years, executive presence has been confused with charisma, height, or how loudly someone speaks in a room. The leaders I respect most are rarely the loudest. They earn presence through three things: conviction in their values, clarity in their thinking, and care for the people in front of them.\n\n## Conviction\n\nQuiet leaders often hesitate to take strong positions in fear of conflict. But teams cannot follow a leader who will not stand for anything. Define your three non-negotiables, write them down, and say them out loud in your next leadership meeting.\n\n## Clarity\n\nThe ability to take a complex situation and explain it in plain language is one of the most underrated leadership skills. When you speak, do not rush to fill silence — pause, gather your point, and say it cleanly.\n\n## Care\n\nPeople trust leaders they believe see them. Look up from your screen in one-on-ones. Ask a real question. Remember an answer.\n\nQuiet does not mean invisible. Done well, it is one of the most magnetic forms of leadership there is.',
  'leadership', 5, true, now() - interval '5 days'
),
(
  'recovery-is-strategy',
  'Recovery Is a Strategy: Why Rest Is the Most Underrated Leadership Skill',
  'High-performing leaders do not rest because they are tired. They rest because rest is what allows them to keep performing at a high level.',
  E'## Performance is a function of recovery\n\nElite athletes know that recovery is half of the training plan. Leaders rarely apply the same logic to themselves. The result is a slow erosion of judgment, patience, and creativity — the exact qualities the role demands.\n\n## What real recovery looks like\n\nReal recovery is not scrolling on your phone after a long day. It is sleep, time outdoors, time with people who do not need anything from you, and moments where your nervous system is allowed to settle. Build at least three of these into every week and protect them like client meetings.\n\n## A simple weekly check\n\nAt the end of each week, ask: Did I rest enough to lead next week well? If the answer is no, something in the next week has to change.',
  'wellness', 4, true, now() - interval '8 days'
),
(
  'signs-of-leadership-burnout',
  'Seven Early Signs of Leadership Burnout (and What to Do About Each)',
  'Burnout rarely arrives suddenly. It accumulates. Here are the seven signals to watch for in yourself and your senior team — and a small intervention for each.',
  E'## Catch it early\n\nBy the time burnout becomes obvious, the cost is already steep. Most of the leaders I coach can name the moment they should have intervened — usually months before they did.\n\n## The seven signs\n\n**1. Cynicism.** You roll your eyes at things you used to care about. Try: write down three things still worth doing this quarter.\n\n**2. Decision fatigue.** Small choices feel heavy. Try: pre-decide your week on Sunday evening.\n\n**3. Shortened patience.** You snap at people who do not deserve it. Try: a daily ten-minute walk, alone, without your phone.\n\n**4. Sleep changes.** Trouble falling asleep, or waking at 3 a.m. Try: no work after 9 p.m. for two weeks.\n\n**5. Numb wins.** Hitting a target no longer registers. Try: write one paragraph at the end of each week about what went well.\n\n**6. Withdrawal from your people.** You cancel on friends and family. Try: keep one weekly commitment to someone you love, no exceptions.\n\n**7. A persistent low-grade feeling that something is wrong.** Try: tell one trusted person, out loud, this week.\n\nBurnout is not weakness. It is feedback. The leaders who recover fastest are the ones who listen first.',
  'wellness', 7, true, now() - interval '12 days'
),
(
  'culture-is-what-you-tolerate',
  'Culture Is What You Tolerate: Three Hard Conversations Most Leaders Avoid',
  'Your culture is not what you say in town halls. It is what you allow to happen on a Tuesday afternoon. Here are three conversations worth having this quarter.',
  E'## Culture is built in small moments\n\nEvery culture is the cumulative outcome of thousands of small decisions about what is allowed. Strong cultures are not the loudest — they are the most consistent.\n\n## Three conversations to have this quarter\n\n**1. With the high performer behaving badly.** Talent without character costs you more than it earns. Be specific, be direct, and be clear about the bar.\n\n**2. With the senior leader who is coasting.** Quiet quitting in senior leadership is contagious. Name what you see, ask what they need, and define what good looks like next quarter.\n\n**3. With yourself.** Where have you stopped holding the standard? Culture leaks from the top.\n\nA healthy culture is not the absence of hard conversations. It is the presence of leaders willing to have them.',
  'culture', 5, true, now() - interval '15 days'
),
(
  'building-psychological-safety',
  'Building Psychological Safety Without Lowering the Bar',
  'Psychological safety is not the absence of pressure. It is the presence of trust. Here is how high-performing teams hold both.',
  E'## A common misunderstanding\n\nMany leaders worry that creating psychological safety will lower the performance bar. The opposite is true. The highest performing teams I work with combine high standards with deep safety. People feel free to disagree, surface bad news early, and admit mistakes — which is exactly why they hit ambitious goals.\n\n## What it looks like in practice\n\n- Disagreements happen openly in the meeting, not afterwards in a Slack DM.\n- Bad news travels up as fast as good news.\n- Mistakes are surfaced quickly and analyzed without shame.\n- Standards are clear, repeated, and modeled by leadership.\n\n## What to try\n\nAt the end of your next team meeting, ask: "What did we not say in this meeting that we should have?" Then sit with the silence until someone speaks.',
  'culture', 6, true, now() - interval '20 days'
),
(
  'clarity-is-a-superpower',
  'Clarity Is a Superpower: How to Think Clearly When Everything Is on Fire',
  'When pressure is high, clarity becomes scarce — and valuable. Here is a simple practice to recover it in five minutes.',
  E'## When the noise rises\n\nIn high-pressure seasons, leaders often confuse activity with progress. The antidote is not more work; it is more clarity.\n\n## A five-minute practice\n\nTake out a blank page. Write the answers to four questions, in this order:\n\n1. What is actually true right now?\n2. What is mine to carry?\n3. What is the next right step?\n4. Who do I need to talk to?\n\nDo this whenever you feel scattered. Most decisions get easier once these four answers are on paper in front of you.',
  'growth', 4, true, now() - interval '25 days'
),
(
  'identity-beyond-role',
  'Who Are You When You Are Not Leading? Building an Identity Beyond the Role',
  'Leaders who are only their role become brittle. The ones who endure have a self that exists outside the title — and it makes them better at the title.',
  E'## A quiet risk of senior leadership\n\nThe higher you climb, the more your identity can collapse into your role. CEO. Founder. Director. It feels like clarity, but it is fragility. A role you cannot separate from is a role that owns you.\n\n## Rebuilding the wider self\n\nAsk: Who am I when I am not in a meeting? What did I love before this job? Who knew me before this title? Make space, weekly, for at least one of those answers. A garden, a community, a faith practice, a craft — anything that is not measured in revenue.\n\nThe leaders I admire most carry their work seriously and themselves lightly. That balance is built outside the office.',
  'growth', 5, true, now() - interval '30 days'
);
