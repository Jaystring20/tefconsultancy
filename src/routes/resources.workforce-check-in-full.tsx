import { useCallback, useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardList,
  Copy,
  HeartHandshake,
  LockKeyhole,
  RefreshCw,
  UsersRound,
} from "lucide-react";
import logoImg from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import {
  createWorkforceTeam,
  getWorkforceTeamSummary,
  submitWorkforceCheckin,
  type WorkforceTeamSummary,
} from "@/lib/workforce-checkin.functions";
import {
  calculateOutlookScores,
  calculateSectionScores,
  CHECKIN_SECTIONS,
  FREQUENCY_SCALE,
  OUTLOOK_QUESTIONS,
  OUTLOOK_SCALE,
  QUESTION_COUNT,
  SECTION_TIPS,
  needsWellbeingGuidance,
  type CheckinAnswer,
  type ScoreBand,
  type SectionScore,
} from "@/lib/workforce-checkin";

export const Route = createFileRoute("/resources/workforce-check-in-full")({
  validateSearch: (search: Record<string, unknown>) => ({
    team: typeof search["team"] === "string" ? search["team"] : undefined,
    leader: typeof search["leader"] === "string" ? search["leader"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Workforce Check-In | The Esther Festus Consultancy" },
      {
        name: "description",
        content:
          "Take a free, anonymous 15-minute check-in on clarity, capacity, wellbeing, belonging, leadership, and growth at work.",
      },
      { property: "og:title", content: "Workforce Check-In | The Esther Festus Consultancy" },
      {
        property: "og:description",
        content: "A free, anonymous check-in to help people and teams understand how work is really going.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: WorkforceCheckinPage,
});

type PageView = "overview" | "intro" | "questions" | "results" | "leader-form" | "leader-links";
type WrittenAnswers = { working: string; change: string; support: string };

const emptyWrittenAnswers: WrittenAnswers = { working: "", change: "", support: "" };

const scoreClasses: Record<ScoreBand, string> = {
  strong: "border-score-strong/40 bg-score-strong/10 text-score-strong",
  steady: "border-score-steady/40 bg-score-steady/10 text-score-steady",
  attention: "border-score-attention/40 bg-score-attention/10 text-score-attention",
  "not-enough": "border-border bg-secondary/60 text-muted-foreground",
};

const scoreLabels: Record<ScoreBand, string> = {
  strong: "Strong",
  steady: "Steady",
  attention: "Needs attention",
  "not-enough": "Not enough answers",
};

function PageHeader() {
  return (
    <header className="border-b border-border/70">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2 text-foreground">
          <img src={logoImg} alt="The Esther Festus Consultancy" width={36} height={36} className="h-9 w-9 object-contain" />
          <span className="font-display text-base sm:text-lg">The Esther Festus</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link to="/resources" className="hover:text-foreground">Resources</Link>
          <Link to="/privacy" className="hidden hover:text-foreground sm:inline">Privacy</Link>
        </nav>
      </div>
    </header>
  );
}

function WorkforceCheckinPage() {
  const { team, leader } = Route.useSearch();
  if (leader) return <LeaderResults token={leader} />;
  return <CheckinExperience key={team ?? "individual"} teamToken={team} />;
}

function CheckinExperience({ teamToken }: { teamToken: string | undefined }) {
  const submitCheckin = useServerFn(submitWorkforceCheckin);
  const createTeam = useServerFn(createWorkforceTeam);
  const [view, setView] = useState<PageView>("overview");
  const [sectionIndex, setSectionIndex] = useState(0);
  const [answers, setAnswers] = useState<CheckinAnswer[]>(() => Array.from({ length: QUESTION_COUNT }, () => null));
  const [written, setWritten] = useState<WrittenAnswers>(emptyWrittenAnswers);
  const [consent, setConsent] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveNote, setSaveNote] = useState("");
  const [reportEmail, setReportEmail] = useState("");
  const [reportConsent, setReportConsent] = useState(false);
  const [organisation, setOrganisation] = useState("");
  const [leaderEmail, setLeaderEmail] = useState("");
  const [leaderConsent, setLeaderConsent] = useState(false);
  const [creatingTeam, setCreatingTeam] = useState(false);
  const [leaderError, setLeaderError] = useState("");
  const [participantToken, setParticipantToken] = useState("");
  const [leaderToken, setLeaderToken] = useState("");
  const [copied, setCopied] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const heading = document.querySelector<HTMLElement>("main h1");
    heading?.setAttribute("tabindex", "-1");
    heading?.focus({ preventScroll: true });
  }, [view, sectionIndex]);

  const setAnswer = (questionNumber: number, value: number | null) => {
    setAnswers((current) => current.map((answer, index) => (index === questionNumber - 1 ? value : answer)));
  };

  const completeCheckin = async () => {
    setSaving(true);
    setSaveNote("");
    try {
      const result = await submitCheckin({
        data: {
          answers,
          comments: written,
          consent: true,
          ...(teamToken ? { teamToken } : {}),
        },
      });
      if (!result.success) setSaveNote(result.error);
    } catch {
      setSaveNote("Your results are ready, but we could not save this response securely.");
    } finally {
      setSaving(false);
      setView("results");
    }
  };

  const submitTeamRequest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!leaderConsent) return;
    setCreatingTeam(true);
    setLeaderError("");
    try {
      const result = await createTeam({
        data: { organisation, email: leaderEmail, consent: true },
      });
      if (result.success && result.participantToken && result.leaderToken) {
        setParticipantToken(result.participantToken);
        setLeaderToken(result.leaderToken);
        setView("leader-links");
      } else {
        setLeaderError("We could not create your team links. Please try again.");
      }
    } catch {
      setLeaderError("We could not create your team links. Please try again.");
    } finally {
      setCreatingTeam(false);
    }
  };

  const shareUrl = (token: string, key: "team" | "leader") => {
    if (typeof window === "undefined") return "";
    const url = new URL("/resources/workforce-check-in-full", window.location.origin);
    url.searchParams.set(key, token);
    return url.toString();
  };

  const copyLink = async (url: string, name: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(name);
    } catch {
      setCopied("Copy is unavailable in this browser. Select and copy the link instead.");
    }
  };

  if (view === "intro") {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <PageHeader />
        <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
          <Button variant="ghost" type="button" onClick={() => setView("overview")} className="mb-8 px-0 text-muted-foreground">
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Before you begin</p>
          <h1 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">A quiet check-in with yourself.</h1>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            This is not a test, and there are no right answers. It takes about 15 minutes. Your answers are anonymous. Results are only shown for groups of 5 or more. You can skip any question. This is not a medical or counselling tool. Please answer for how work has been over the last month.
          </p>
          <div className="mt-8 rounded-sm border border-border bg-card p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <Checkbox id="checkin-consent" checked={consent} onCheckedChange={(checked) => setConsent(checked === true)} aria-labelledby="checkin-consent-label" className="mt-1" />
              <Label id="checkin-consent-label" htmlFor="checkin-consent" className="text-sm leading-relaxed text-foreground">
                I understand how my answers will be used. Read the{" "}
                <Link to="/privacy" className="text-gold underline underline-offset-4">Privacy Notice</Link>.
              </Label>
            </div>
          </div>
          <Button onClick={() => setView("questions")} disabled={!consent} size="lg" className="mt-7 h-12 rounded-sm px-7">
            Begin <ArrowRight />
          </Button>
        </section>
      </main>
    );
  }

  if (view === "questions") {
    const currentSection = CHECKIN_SECTIONS[sectionIndex];
    const isOutlook = sectionIndex === CHECKIN_SECTIONS.length;
    const questions: readonly string[] = isOutlook ? OUTLOOK_QUESTIONS : currentSection?.questions ?? [];
    const scale: readonly string[] = isOutlook ? OUTLOOK_SCALE : FREQUENCY_SCALE;
    const startQuestion = isOutlook ? 31 : sectionIndex * 5 + 1;
    const title = isOutlook ? "Looking ahead" : currentSection?.title ?? "Check-in";
    return (
      <main className="min-h-screen bg-background text-foreground">
        <PageHeader />
        <section className="mx-auto max-w-4xl px-5 py-9 sm:px-8 sm:py-12">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Section {sectionIndex + 1} of 7</p>
            <p className="text-sm text-muted-foreground">You can skip any question</p>
          </div>
          <Progress value={((sectionIndex + 1) / 7) * 100} aria-label={`Section ${sectionIndex + 1} of 7`} className="mt-4 h-2" />
          <h1 className="mt-8 font-display text-3xl leading-tight sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {isOutlook ? "Choose the answer that feels closest to true for you." : "Over the last month, how often has this been true for you?"}
          </p>
          <p className="mt-5 rounded-sm bg-secondary/60 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
            {scale.map((label, index) => `${index + 1} ${label}`).join("   ·   ")}
          </p>
          <div className="mt-4 divide-y divide-border border-y border-border">
            {questions.map((question, index) => {
              const questionNumber = startQuestion + index;
              return (
                <QuestionRow
                  key={questionNumber}
                  number={questionNumber}
                  text={question}
                  scale={scale}
                  value={answers[questionNumber - 1] ?? null}
                  onChange={(value) => setAnswer(questionNumber, value)}
                />
              );
            })}
          </div>
          {isOutlook && (
            <div className="mt-10 space-y-7">
              <div>
                <Label htmlFor="comment-working" className="text-base leading-relaxed">What is working best for you right now?</Label>
                <p className="mt-1 text-xs text-muted-foreground">Optional. Please do not include names or details that could identify you or someone else.</p>
                <Textarea id="comment-working" maxLength={1200} value={written.working} onChange={(event) => setWritten((current) => ({ ...current, working: event.target.value }))} className="mt-3 min-h-24 rounded-sm" />
              </div>
              <div>
                <Label htmlFor="comment-change" className="text-base leading-relaxed">What is one change that would help you most?</Label>
                <p className="mt-1 text-xs text-muted-foreground">Optional. Please do not include names or identifying details.</p>
                <Textarea id="comment-change" maxLength={1200} value={written.change} onChange={(event) => setWritten((current) => ({ ...current, change: event.target.value }))} className="mt-3 min-h-24 rounded-sm" />
              </div>
              <div>
                <Label htmlFor="comment-support" className="text-base leading-relaxed">What support would you want in the next 90 days?</Label>
                <p className="mt-1 text-xs text-muted-foreground">Optional. Please do not include names or identifying details.</p>
                <Textarea id="comment-support" maxLength={1200} value={written.support} onChange={(event) => setWritten((current) => ({ ...current, support: event.target.value }))} className="mt-3 min-h-24 rounded-sm" />
              </div>
            </div>
          )}
          <div className="mt-9 flex flex-wrap justify-between gap-3">
            <Button variant="outline" onClick={() => (sectionIndex === 0 ? setView("intro") : setSectionIndex((index) => index - 1))} className="h-12 rounded-sm px-5">
              <ArrowLeft /> Back
            </Button>
            {sectionIndex < 6 ? (
              <Button onClick={() => setSectionIndex((index) => index + 1)} className="h-12 rounded-sm px-6">Next <ArrowRight /></Button>
            ) : (
              <Button onClick={() => void completeCheckin()} disabled={saving} className="h-12 rounded-sm px-6">
                {saving ? "Saving your answers…" : "See my results"} <ArrowRight />
              </Button>
            )}
          </div>
        </section>
      </main>
    );
  }

  if (view === "results") {
    const sectionScores = calculateSectionScores(answers);
    const outlookScores = calculateOutlookScores(answers);
    const wellbeingScore = sectionScores[2]?.score ?? null;
    const answeredSections = sectionScores.filter((section) => section.score !== null);
    const strengths = [...answeredSections].sort((a, b) => (b.score ?? 0) - (a.score ?? 0)).slice(0, 2);
    const priorities = [...answeredSections].sort((a, b) => (a.score ?? 0) - (b.score ?? 0)).slice(0, 2);
    return (
      <main className="min-h-screen bg-background text-foreground">
        <PageHeader />
        <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Your check-in</p>
          <h1 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">A clearer picture of work, today.</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">These scores are a starting point for a thoughtful conversation, not a judgement of you or your team.</p>
          {saveNote && <p role="status" className="mt-5 border-l-2 border-score-steady pl-4 text-sm text-muted-foreground">{saveNote}</p>}
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sectionScores.map((section) => <ScoreCard key={section.title} section={section} tip={SECTION_TIPS[section.title]} />)}
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <section><h2 className="font-display text-2xl">Strengths to protect</h2><p className="mt-3 text-sm text-muted-foreground">{strengths.map((section) => section.title).join(" · ") || "Answer at least three questions in an area to see your strengths."}</p></section>
            <section><h2 className="font-display text-2xl">Priorities to act on first</h2><p className="mt-3 text-sm text-muted-foreground">{priorities.map((section) => section.title).join(" · ") || "Answer at least three questions in an area to see your priorities."}</p></section>
          </div>
          <section className="mt-12">
            <h2 className="font-display text-2xl sm:text-3xl">Looking ahead</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {outlookScores.map((item, index) => (
                <article key={item.question} className="border border-border bg-card p-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Question {index + 31}</p>
                  <p className="mt-3 text-sm leading-relaxed">{item.question}</p>
                  <p className="mt-4 font-display text-2xl">{item.score === null ? "Skipped" : `${item.score} / 5`}</p>
                </article>
              ))}
            </div>
          </section>
          {needsWellbeingGuidance(wellbeingScore) && (
            <p className="mt-10 border-l-2 border-score-attention pl-4 text-sm leading-relaxed text-muted-foreground">
              If you are struggling, please talk to someone you trust or a health professional. If something is urgent, contact your local emergency number.
            </p>
          )}
          <section className="mt-12 border-y border-border py-9">
            <div className="grid gap-8 md:grid-cols-[1fr_0.9fr] md:items-center">
              <div>
                <h2 className="font-display text-2xl leading-snug sm:text-3xl">Want a deeper look? Leave your email for your full report.</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Your email is optional and is not included with your anonymous answers.</p>
              </div>
              <div className="space-y-4">
                <Label htmlFor="report-email">Email address (optional)</Label>
                <Input id="report-email" type="email" autoComplete="email" value={reportEmail} onChange={(event) => setReportEmail(event.target.value)} maxLength={255} className="h-12 rounded-sm" />
                <div className="flex items-start gap-3">
                  <Checkbox id="report-consent" checked={reportConsent} onCheckedChange={(checked) => setReportConsent(checked === true)} aria-labelledby="report-consent-label" className="mt-1" />
                  <Label id="report-consent-label" htmlFor="report-consent" className="text-sm leading-relaxed text-muted-foreground">
                    I agree to receive my full report by email. See the <Link to="/privacy" className="text-gold underline underline-offset-4">Privacy Notice</Link>.
                  </Label>
                </div>
                <Button disabled className="h-11 w-full rounded-sm">Email my full report</Button>
                <p className="text-xs leading-relaxed text-muted-foreground">Email delivery is not available yet. Your address will not be sent or saved from this page until a sender domain is set up.</p>
              </div>
            </div>
          </section>
          <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
            <Button asChild size="lg" className="min-h-12 h-auto max-w-full whitespace-normal rounded-sm px-5 py-3"><Link to="/" hash="contact">Book a free 30-minute conversation <ArrowRight /></Link></Button>
            <Link to="/resources" className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">Back to free resources</Link>
          </div>
        </section>
      </main>
    );
  }

  if (view === "leader-form") {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <PageHeader />
        <section className="mx-auto max-w-2xl px-5 py-12 sm:px-8 sm:py-16">
          <Button variant="ghost" onClick={() => setView("overview")} className="mb-7 px-0 text-muted-foreground"><ArrowLeft /> Back to the check-in</Button>
          <p className="text-xs uppercase tracking-[0.2em] text-gold">For leaders</p>
          <h1 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">Invite your team to check in.</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">Add your organisation and email. We’ll create a team invitation and a separate private link for your results.</p>
          <form onSubmit={(event) => void submitTeamRequest(event)} className="mt-8 space-y-6">
            <div>
              <Label htmlFor="team-organisation">Organisation name</Label>
              <Input id="team-organisation" required maxLength={120} value={organisation} onChange={(event) => setOrganisation(event.target.value)} className="mt-2 h-12 rounded-sm" />
            </div>
            <div>
              <Label htmlFor="team-leader-email">Your email</Label>
              <Input id="team-leader-email" type="email" autoComplete="email" required maxLength={255} value={leaderEmail} onChange={(event) => setLeaderEmail(event.target.value)} className="mt-2 h-12 rounded-sm" />
            </div>
            <div className="flex items-start gap-3">
              <Checkbox id="leader-consent" checked={leaderConsent} onCheckedChange={(checked) => setLeaderConsent(checked === true)} aria-labelledby="leader-consent-label" className="mt-1" />
              <Label id="leader-consent-label" htmlFor="leader-consent" className="text-sm leading-relaxed text-muted-foreground">
                I agree to use these details to create my team check-in and receive its group results. Read the <Link to="/privacy" className="text-gold underline underline-offset-4">Privacy Notice</Link>.
              </Label>
            </div>
            {leaderError && <p role="alert" className="text-sm text-destructive">{leaderError}</p>}
            <Button type="submit" disabled={creatingTeam || !leaderConsent} className="h-12 rounded-sm px-6">
              {creatingTeam ? "Creating links…" : "Create my team links"} <ArrowRight />
            </Button>
          </form>
        </section>
      </main>
    );
  }

  if (view === "leader-links") {
    const participantUrl = shareUrl(participantToken, "team");
    const resultsUrl = shareUrl(leaderToken, "leader");
    return (
      <main className="min-h-screen bg-background text-foreground">
        <PageHeader />
        <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-score-strong/10 text-score-strong"><Check className="h-6 w-6" /></div>
          <h1 className="mt-6 font-display text-3xl leading-tight sm:text-4xl">Your team links are ready.</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">Share the first link with staff. Keep the second link private; it opens your team results when at least five people have responded.</p>
          <LinkBox title="Staff invitation link" href={participantUrl} onCopy={() => void copyLink(participantUrl, "Staff invitation link copied.")} />
          <LinkBox title="Private results link" href={resultsUrl} onCopy={() => void copyLink(resultsUrl, "Private results link copied.")} />
          {copied && <p role="status" className="mt-3 text-sm text-muted-foreground">{copied}</p>}
          <p className="mt-6 border-l-2 border-score-steady pl-4 text-sm leading-relaxed text-muted-foreground">Email delivery is not available yet. The links are shown here so you can copy them; leader notifications will need a sender domain.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild className="h-12 rounded-sm px-6"><Link to="/resources/workforce-check-in-full" search={{ team: participantToken, leader: undefined }}>Open the staff check-in <ArrowRight /></Link></Button>
            <Button asChild variant="outline" className="h-12 rounded-sm px-6"><Link to="/resources/workforce-check-in-full" search={{ team: undefined, leader: leaderToken }}>View private results <ArrowRight /></Link></Button>
          </div>
        </section>
      </main>
    );
  }

  const startCheckin = () => {
    setConsent(false);
    setView("intro");
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageHeader />
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Free resource · Leadership and Wellness</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">Is your team tired, or is it something deeper?</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">Take the free 15-minute Workforce Check-In. Anonymous. Results straight away.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button onClick={startCheckin} size="lg" className="h-12 rounded-sm px-7">Start the check-in <ArrowRight /></Button>
            <span className="text-sm text-muted-foreground">No right answers. Skip any question.</span>
          </div>
          <Button variant="link" type="button" onClick={() => setView("leader-form")} className="mt-8 h-auto max-w-full whitespace-normal p-0 text-left text-gold underline underline-offset-4 hover:text-foreground">
            <UsersRound className="h-4 w-4" /> I am a leader and want to invite my team
          </Button>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-3">
        <div className="md:col-span-1">
          <p className="text-xs uppercase tracking-[0.2em] text-gold">How it works</p>
          <h2 className="mt-4 font-display text-3xl leading-tight">Small steps. A clearer picture.</h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-3 md:col-span-2">
          {[
            { icon: ClipboardList, title: "Answer 33 short questions", body: "About 10 minutes. Skip anything you do not want to answer." },
            { icon: Check, title: "See your results by section", body: "Each area comes with one practical tip you can try." },
            { icon: UsersRound, title: "Invite your team", body: "Leaders can share a link and view a group summary." },
          ].map((step, index) => (
            <article key={step.title} className="border-t border-border pt-5">
              <step.icon className="h-6 w-6 text-gold" aria-hidden="true" />
              <p className="mt-5 text-xs uppercase tracking-[0.18em] text-muted-foreground">Step 0{index + 1}</p>
              <h3 className="mt-2 font-display text-xl leading-snug">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold">Who it is for</p>
            <h2 className="mt-4 font-display text-3xl leading-tight">For anyone who works.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">For anyone who works, from the shop floor to the boardroom. If you lead people, you can invite your team.</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold">What you get</p>
            <h2 className="mt-4 font-display text-3xl leading-tight">A useful place to begin.</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <li className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> A clear picture across six areas: Clarity, Capacity, Wellbeing, Respect and belonging, Leadership and communication, Growth and recognition.</li>
              <li className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> Your strengths to protect and your priorities to act on first.</li>
              <li className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> One realistic next step for each area.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex items-start gap-4 border-l-2 border-gold pl-5">
          <LockKeyhole className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">Your answers are anonymous. Group results are only shown when 5 or more people respond. This is a check-in, not a medical or counselling tool. Please do not include names or details that could identify anyone in written answers.</p>
        </div>
      </section>

      <section className="border-t border-border bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14 sm:px-8 sm:py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold-soft">Ready?</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">It takes about 15 minutes.</h2>
          </div>
          <Button onClick={startCheckin} size="lg" variant="secondary" className="h-12 rounded-sm px-7">Start the check-in <ArrowRight /></Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <p className="text-sm text-muted-foreground">A small check-in can open an honest conversation.</p>
        <Button onClick={() => setView("leader-form")} variant="outline" className="mt-4 min-h-11 h-auto max-w-full whitespace-normal rounded-sm py-3"><HeartHandshake /> I am a leader and want to invite my team</Button>
      </section>
    </main>
  );
}

function QuestionRow({
  number,
  text,
  scale,
  value,
  onChange,
}: {
  number: number;
  text: string;
  scale: readonly string[];
  value: CheckinAnswer;
  onChange: (value: number | null) => void;
}) {
  return (
    <fieldset className="py-5">
      <legend className="w-full text-sm font-medium leading-relaxed sm:text-base">
        <span className="mr-3 font-sans text-xs text-gold">{String(number).padStart(2, "0")}</span>{text}
      </legend>
      <div className="mt-4 grid grid-cols-5 gap-2 sm:max-w-md">
        {scale.map((label, index) => (
          <label key={`${number}-${label}`} className="relative cursor-pointer">
            <input className="peer sr-only" type="radio" name={`question-${number}`} value={index + 1} checked={value === index + 1} onChange={() => onChange(index + 1)} aria-label={`${index + 1} ${label}`} />
            <span className="flex h-12 w-full items-center justify-center rounded-sm border border-border bg-background text-sm font-medium text-foreground transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-ring">{index + 1}</span>
          </label>
        ))}
      </div>
      <Button type="button" variant="link" onClick={() => onChange(null)} className="mt-2 h-8 px-0 text-xs text-muted-foreground">{value === null ? "Skipped" : "Skip this question"}</Button>
    </fieldset>
  );
}

function ScoreCard({ section, tip }: { section: SectionScore; tip?: string }) {
  return (
    <article className="border border-border bg-card p-5 sm:p-6">
      <h3 className="font-display text-xl leading-snug">{section.title}</h3>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="font-display text-3xl">{section.score === null ? "n/a" : section.score.toFixed(1)}<span className="ml-1 text-sm text-muted-foreground">/ 5</span></p>
        <span className={`rounded-sm border px-2.5 py-1.5 text-xs font-medium ${scoreClasses[section.band]}`}>{scoreLabels[section.band]}</span>
      </div>
      {tip && <p className="mt-5 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground"><span className="font-medium text-foreground">Try this:</span> {tip}</p>}
    </article>
  );
}

function LinkBox({ title, href, onCopy }: { title: string; href: string; onCopy: () => void }) {
  return (
    <div className="mt-7 border-t border-border pt-6">
      <h2 className="font-medium">{title}</h2>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <Input readOnly value={href} aria-label={title} onFocus={(event) => event.currentTarget.select()} className="h-11 rounded-sm text-xs" />
        <Button type="button" variant="outline" onClick={onCopy} className="h-11 shrink-0 rounded-sm"><Copy /> Copy link</Button>
      </div>
    </div>
  );
}

function LeaderResults({ token }: { token: string }) {
  const fetchSummary = useServerFn(getWorkforceTeamSummary);
  const [summary, setSummary] = useState<WorkforceTeamSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  // Keep the secret out of the address bar and browser history once it has been read.
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("leader")) {
        url.searchParams.delete("leader");
        window.history.replaceState(window.history.state, "", url.toString());
      }
    } catch {
      // Stripping the URL is best-effort; the token stays in memory either way.
    }
  }, []);
  const refresh = useCallback(async () => {
    setLoading(true);
    setLoadError(false);
    try {
      const result = await fetchSummary({ data: { token } });
      setSummary(result);
      if (!result) setLoadError(true);
    } catch {
      setSummary(null);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, [fetchSummary, token]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageHeader />
      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Private team summary</p>
        {loading && <p className="mt-6 text-muted-foreground">Checking for responses…</p>}
        {!loading && loadError && <div className="mt-6"><h1 className="font-display text-3xl">This private results link could not be opened.</h1><p className="mt-3 text-muted-foreground">Check the link and try again.</p></div>}
        {!loading && summary && (
          <>
            <h1 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">{summary.organisation}</h1>
            <p className="mt-3 text-muted-foreground">{summary.responseCount} response{summary.responseCount === 1 ? "" : "s"} received</p>
            {!summary.ready && <div className="mt-8 border-l-2 border-gold pl-5"><p className="font-display text-2xl">{summary.responseCount} of 5 responses needed.</p><p className="mt-2 text-sm text-muted-foreground">Group results stay hidden until at least five people have responded.</p></div>}
            {summary.ready && summary.summary && (
              <>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {summary.summary.sections.map((section) => <ScoreCard key={section.title} section={section} />)}
                </div>
                <div className="mt-10 grid gap-8 md:grid-cols-2">
                  <section>
                    <h2 className="font-display text-2xl">Strengths to protect</h2>
                    <ul className="mt-4 space-y-3">
                      {summary.summary.strengths.map((section) => <li key={section.title} className="flex items-start justify-between gap-4 border-t border-border pt-3"><span>{section.title}</span><span className="font-medium">{section.score?.toFixed(1)} / 5</span></li>)}
                      {summary.summary.strengths.length === 0 && <li className="text-sm text-muted-foreground">Not enough answers to identify strengths yet.</li>}
                    </ul>
                  </section>
                  <section>
                    <h2 className="font-display text-2xl">Priorities to act on</h2>
                    <ul className="mt-4 space-y-3">
                      {summary.summary.priorities.map((section) => <li key={section.title} className="flex items-start justify-between gap-4 border-t border-border pt-3"><span>{section.title}</span><span className="font-medium">{section.score?.toFixed(1)} / 5</span></li>)}
                      {summary.summary.priorities.length === 0 && <li className="text-sm text-muted-foreground">Not enough answers to identify priorities yet.</li>}
                    </ul>
                  </section>
                </div>
                <section className="mt-12 border-t border-border pt-8">
                  <h2 className="font-display text-2xl">What people shared</h2>
                  <p className="mt-2 text-sm text-muted-foreground">Written answers are combined and shown only after five or more responses. Please keep them private.</p>
                  {([
                    ["working", "What is working best"],
                    ["change", "One change that would help"],
                    ["support", "Support wanted in the next 90 days"],
                  ] as const).map(([key, title]) => (
                    <div key={key} className="mt-7">
                      <h3 className="font-medium">{title}</h3>
                      {summary.summary?.comments[key].length ? (
                        <ul className="mt-3 space-y-3">
                          {summary.summary.comments[key].map((comment, index) => <li key={`${key}-${index}`} className="border-l-2 border-border pl-4 text-sm leading-relaxed text-muted-foreground">{comment}</li>)}
                        </ul>
                      ) : <p className="mt-2 text-sm text-muted-foreground">No written answers were shared.</p>}
                    </div>
                  ))}
                </section>
                <p className="mt-10 border-l-2 border-score-steady pl-4 text-sm leading-relaxed text-muted-foreground">Email notifications are not available yet. Your summary is ready here; a sender domain is needed before we can email it.</p>
              </>
            )}
          </>
        )}
        <div className="mt-10 flex flex-wrap gap-4">
          <Button onClick={() => void refresh()} disabled={loading} variant="outline" className="h-11 rounded-sm"><RefreshCw /> Refresh results</Button>
          <Button asChild variant="ghost" className="h-11 rounded-sm"><Link to="/resources/workforce-check-in-full" search={{ team: undefined, leader: undefined }}>Back to check-in</Link></Button>
        </div>
      </section>
    </main>
  );
}