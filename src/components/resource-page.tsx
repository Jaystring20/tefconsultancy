import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Mail, Printer } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import type { Answer, ResourceTool } from "@/lib/resource-tools/types";
import { scoreAnswers, TOTAL_STATEMENTS, type Band } from "@/lib/resource-tools/scoring";
import { saveResourceResult } from "@/lib/resource-tools/results.functions";

// Check-ins after a result: 48 hours, day 7, day 30, day 90.
const CHECKINS = [
  { key: "48h", label: "48 hours", ms: 2 * 86_400_000, prompt: "Did you start your first step?" },
  { key: "7d", label: "Day 7", ms: 7 * 86_400_000, prompt: "Review steps one to three. What moved?" },
  { key: "30d", label: "Day 30", ms: 30 * 86_400_000, prompt: "Retake the checklist and compare." },
  { key: "90d", label: "Day 90", ms: 90 * 86_400_000, prompt: "Check back on the whole plan and your trend." },
];

// One shared page for every Resources hub tool. Wording comes from the tool's content file.
// Saved answers and the last score stay in this browser only. Email goes through /api/leads.

const STORAGE_PREFIX = "tef-resource:";
const CHOICES: { value: Answer; label: string; hint: string }[] = [
  { value: "yes", label: "Yes", hint: "" },
  { value: "partly", label: "Partly", hint: "It happens sometimes, or only in some places." },
  { value: "no", label: "Not yet", hint: "" },
];

const BAND_LABEL: Record<Band, string> = { strong: "Strong", steady: "Steady", attention: "Needs attention" };
const BAND_ICON: Record<Band, string> = { strong: "●", steady: "◐", attention: "○" };
// Identical on every page, as the Lovable prompts specify. Booking and WhatsApp targets are to be confirmed.
const NEXT_STEPS = [
  { label: "Talk to us", href: "/#contact", detail: "A free 30-minute conversation." },
  { label: "Train your team", href: "/schools", detail: "A workshop or training for your people." },
  { label: "Walk with us", href: "/partnership", detail: "Ongoing coaching or partnership with regular check-ins." },
];

type Saved = {
  answers: Partial<Record<string, Answer>>;
  steps: boolean[];
  last?: { points: number; available: number; band: Band; savedAt: string };
  history: number[];
  checkins?: Record<string, string>;
};

function readSaved(slug: string): Saved {
  const empty: Saved = { answers: {}, steps: [false, false, false], history: [], checkins: {} };
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + slug);
    return raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    return empty;
  }
}

function writeSaved(slug: string, data: Saved) {
  try {
    window.localStorage.setItem(STORAGE_PREFIX + slug, JSON.stringify(data));
  } catch {
    // Storage blocked: the checklist still works, and the page says progress will not be remembered.
  }
}

export function ResourcePage({ tool }: { tool: ResourceTool }) {
  const [answers, setAnswers] = useState<Partial<Record<string, Answer>>>({});
  const [steps, setSteps] = useState<boolean[]>([false, false, false]);
  const [saved, setSaved] = useState<Saved | null>(null);
  const [storageOk, setStorageOk] = useState(true);
  const [ready, setReady] = useState(false);
  const [emailState, setEmailState] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const startedRef = useRef(false);
  const halfRef = useRef(false);
  const doneRef = useRef(false);

  const groupOrder = useMemo(() => tool.groups.map((g) => g.id), [tool]);
  const result = useMemo(() => scoreAnswers(tool.statements, answers, groupOrder), [tool, answers, groupOrder]);
  const lowest = tool.groups.find((g) => g.id === result.lowestGroup) ?? null;

  // Load saved state once, on the device only.
  useEffect(() => {
    try {
      window.localStorage.setItem("tef-probe", "1");
      window.localStorage.removeItem("tef-probe");
    } catch {
      setStorageOk(false);
    }
    const data = readSaved(tool.slug);
    setSaved(data);
    trackEvent("resource_opened", { tool: tool.slug });
    setReady(true);
  }, [tool.slug]);

  function persist(next: { answers?: typeof answers; steps?: boolean[] }) {
    const data: Saved = {
      answers: next.answers ?? answers,
      steps: next.steps ?? steps,
      last: saved?.last,
      history: saved?.history ?? [],
      checkins: saved?.checkins ?? {},
    };
    writeSaved(tool.slug, data);
  }

  function choose(statementId: string, value: Answer) {
    const nextAnswers = { ...answers, [statementId]: value };
    setAnswers(nextAnswers);
    persist({ answers: nextAnswers });
    const count = Object.values(nextAnswers).filter(Boolean).length;
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("resource_started", { tool: tool.slug });
    }
    if (!halfRef.current && count >= TOTAL_STATEMENTS / 2) {
      halfRef.current = true;
      trackEvent("resource_half", { tool: tool.slug });
    }
    const nowScore = scoreAnswers(tool.statements, nextAnswers, groupOrder);
    if (nowScore.canShowResult && !doneRef.current) {
      doneRef.current = true;
      trackEvent("resource_completed", { tool: tool.slug, band: nowScore.band, lowest_group: nowScore.lowestGroup });
      const data: Saved = {
        answers: nextAnswers,
        steps,
        history: [...(saved?.history ?? []), nowScore.points].slice(-5),
        checkins: saved?.checkins ?? {},
        last: {
          points: nowScore.points,
          available: nowScore.available,
          band: nowScore.band as Band,
          savedAt: new Date().toISOString(),
        },
      };
      writeSaved(tool.slug, data);
      setSaved(data);
      setTimeout(() => resultRef.current?.focus(), 50);
    }
  }

  function toggleStep(index: number) {
    const next = steps.map((v, i) => (i === index ? !v : v));
    setSteps(next);
    persist({ steps: next });
  }

  function startAgain() {
    setAnswers({});
    setSteps([false, false, false]);
    startedRef.current = false;
    halfRef.current = false;
    doneRef.current = false;
    writeSaved(tool.slug, { answers: {}, steps: [false, false, false], last: saved?.last, history: saved?.history ?? [], checkins: saved?.checkins ?? {} });
  }

  async function saveByEmail(e: FormEvent) {
    e.preventDefault();
    if (!result.band || !consent) return;
    setEmailState("saving");
    try {
      const res = await saveResourceResult({
        data: {
          email: email.trim().toLowerCase(),
          consent: true,
          tool: tool.slug,
          points: result.points,
          available: result.available,
          band: result.band,
          lowestGroup: result.lowestGroup ?? undefined,
        },
      });
      if (!res.success) throw new Error("save failed");
      setEmailState("done");
      trackEvent("resource_email_saved", { tool: tool.slug, band: result.band });
    } catch {
      setEmailState("error");
    }
  }

  function markCheckin(key: string) {
    const data: Saved = {
      answers,
      steps,
      last: saved?.last,
      history: saved?.history ?? [],
      checkins: { ...(saved?.checkins ?? {}), [key]: new Date().toISOString() },
    };
    writeSaved(tool.slug, data);
    setSaved(data);
  }

  async function shareTool() {
    const url = `${window.location.origin}/resources/${tool.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const hasProgress = Object.values(answers).some(Boolean);
  const resumeBanner = ready && saved && !result.canShowResult && Object.values(saved.answers).some(Boolean) && !hasProgress;
  const lastScore = saved?.last;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-3xl px-5 pb-10 pt-16 sm:px-8 lg:pt-24">
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{tool.time} · {tool.category}</p>
        <h1 className="font-display mt-5 text-4xl leading-[1.1] sm:text-5xl">{tool.headline}</h1>
        <p className="mt-5 text-lg text-muted-foreground">{tool.promise}</p>
        <a
          href="#checklist"
          className="mt-8 inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Start the 3-minute checklist <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-8 sm:px-8" aria-labelledby="familiar">
        <h2 id="familiar" className="font-display text-2xl">Sound familiar?</h2>
        <ul className="mt-4 space-y-3 text-muted-foreground">
          {tool.familiar.map((line) => (
            <li key={line} className="flex gap-3">
              <Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="checklist" className="mx-auto max-w-3xl scroll-mt-6 px-5 py-8 sm:px-8" aria-labelledby="checklist-title">
        {tool.trackCards && (
          <div className="mt-6">
            <p className="text-sm text-muted-foreground">Choose your track</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {tool.trackCards.map((c) => (
                <div key={c.label} className="border border-border bg-card p-4">
                  <p className="font-medium">{c.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{c.detail}</p>
                </div>
              ))}
            </div>
            {tool.trackNote && <p className="mt-3 text-sm">{tool.trackNote}</p>}
          </div>
        )}
        <h2 id="checklist-title" className="font-display text-2xl">
          The checklist <span className="text-base font-normal text-muted-foreground">({tool.answerPrompt})</span>
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">No right answers. Answer for how things are today. Nothing leaves your device.</p>
        {!storageOk && (
          <p role="status" className="mt-3 text-sm text-muted-foreground">
            Your browser is not saving progress, so this checklist will not be remembered if you leave.
          </p>
        )}
        {resumeBanner && (
          <div role="status" className="mt-4 flex flex-wrap items-center gap-3 border border-gold/50 bg-card p-4 text-sm">
            <span>Continue where you left off, or start again.</span>
            <button type="button" className="underline" onClick={() => setAnswers(saved!.answers)}>Continue where you left off</button>
            <button type="button" className="underline" onClick={startAgain}>Start again</button>
          </div>
        )}
        <div className="mt-6">
          <div className="flex items-center justify-between text-sm">
            <span>{result.answered} of {TOTAL_STATEMENTS} answered</span>
          </div>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={TOTAL_STATEMENTS}
            aria-valuenow={result.answered}
            aria-label="Checklist progress"
            className="mt-2 h-2 w-full bg-secondary"
          >
            <div className="h-2 bg-gold transition-all" style={{ width: `${(result.answered / TOTAL_STATEMENTS) * 100}%` }} />
          </div>
        </div>

        <ol className="mt-8 space-y-6">
          {tool.statements.map((statement, index) => (
            <li key={statement.id} className="border-b border-border pb-6">
              <p className="text-base leading-relaxed">
                <span className="mr-2 text-muted-foreground">{index + 1}.</span>
                {statement.text}
              </p>
              <div role="group" aria-label={`Answer for statement ${index + 1}`} className="mt-4 grid grid-cols-3 gap-2">
                {CHOICES.map((choice) => {
                  const pressed = answers[statement.id] === choice.value;
                  return (
                    <button
                      key={choice.value}
                      type="button"
                      aria-pressed={pressed}
                      title={choice.hint || undefined}
                      onClick={() => choose(statement.id, choice.value)}
                      className={`min-h-[48px] border px-3 py-3 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        pressed ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-gold"
                      }`}
                    >
                      {choice.label}
                    </button>
                  );
                })}
              </div>
              {answers[statement.id] === "partly" && (
                <p className="mt-2 text-xs text-muted-foreground">{CHOICES[1].hint}</p>
              )}
            </li>
          ))}
        </ol>
        {Object.keys(answers).length > 0 && !result.canShowResult && (
          <p className="mt-4 text-sm text-muted-foreground">Answer a few more to see your result.</p>
        )}
        <p className="mt-6 text-xs text-muted-foreground">A self-check to help you reflect and act. It is not a rating or a medical assessment.</p>
      </section>

      {result.canShowResult && result.band && (
        <section className="resource-print mx-auto max-w-3xl px-5 py-8 sm:px-8" aria-labelledby="result-title">
          <div className="border-2 border-gold bg-card p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Your result</p>
            <h2 id="result-title" ref={resultRef} tabIndex={-1} className="font-display mt-3 text-3xl outline-none">
              <span aria-hidden="true" className="mr-2">{BAND_ICON[result.band]}</span>
              {BAND_LABEL[result.band]}
            </h2>
            <p className="mt-2 text-2xl font-semibold">{result.points} out of {result.available}</p>
            <p className="mt-3 leading-relaxed">{tool.resultLines[result.band]}</p>

            {lastScore && (
              <p className="mt-3 text-sm text-muted-foreground">
                Last time you scored {lastScore.points}. Retake it to see your progress.
              </p>
            )}

            <div className="mt-6 space-y-3">
              {tool.groups.map((g) => {
                const score = result.groups.find((x) => x.id === g.id);
                const pct = score?.percent ?? 0;
                return (
                  <div key={g.id}>
                    <div className="flex justify-between text-sm">
                      <span>{g.name}</span>
                      <span>{score?.percent === null ? "Not answered" : `${pct}%`}</span>
                    </div>
                    <div className="mt-1 h-2 bg-secondary" aria-hidden="true">
                      <div className={`h-2 ${g.id === result.lowestGroup ? "bg-primary" : "bg-gold"}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {lowest && (
              <div className="mt-8 border-l-4 border-gold pl-4">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Do this first</p>
                <p className="mt-2 leading-relaxed">{lowest.firstAction}</p>
              </div>
            )}

            {lowest?.steps && (
              <div className="mt-8">
                <p className="font-display text-xl">Your next 30 days</p>
                <ul className="mt-3 space-y-2">
                  {lowest.steps.map((step, i) => (
                    <li key={step}>
                      <label className="flex cursor-pointer gap-3">
                        <input type="checkbox" checked={steps[i]} onChange={() => toggleStep(i)} className="mt-1 h-4 w-4" />
                        <span className={steps[i] ? "text-muted-foreground line-through" : ""}>{step}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {lastScore && (
              <div className="mt-8 border-t border-border pt-6 print:hidden">
                <p className="font-display text-xl">Your check-ins</p>
                <ul className="mt-3 space-y-3">
                  {CHECKINS.map((c) => {
                    const due = new Date(new Date(lastScore.savedAt).getTime() + c.ms);
                    const done = saved?.checkins?.[c.key];
                    const isDue = !done && Date.now() >= due.getTime();
                    return (
                      <li key={c.key} className="flex flex-wrap items-center justify-between gap-3 text-sm">
                        <span>
                          <span className="font-medium">{c.label}</span>{" "}
                          <span className="text-muted-foreground">{c.prompt}</span>
                          <span className="block text-xs text-muted-foreground">
                            {done ? `Done ${new Date(done).toLocaleDateString()}` : isDue ? "Due now" : `Due ${due.toLocaleDateString()}`}
                          </span>
                        </span>
                        {!done && (
                          <button type="button" onClick={() => markCheckin(c.key)} className="border border-border px-3 py-2 hover:bg-secondary">
                            Mark done
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <p className="mt-8 text-sm text-muted-foreground">Retake this in 30 days.</p>
            {tool.rhythm && (
              <div className="rhythm-card mt-8 border border-dashed border-foreground/40 p-5">
                <p className="font-display text-lg">{tool.rhythm.title}</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {tool.rhythm.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            )}
            {tool.safetyLine && <p className="mt-6 text-xs text-muted-foreground">{tool.safetyLine}</p>}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 print:hidden">
            <button
              type="button"
              disabled={emailState !== "done"}
              onClick={() => {
                trackEvent("resource_printed", { tool: tool.slug });
                window.print();
              }}
              className="inline-flex items-center gap-2 border border-foreground px-5 py-3 text-sm font-medium hover:bg-secondary"
            >
              <Printer className="h-4 w-4" aria-hidden="true" /> Download my result as an A4 PDF
            </button>
            {tool.rhythm && (
              <button
                type="button"
                onClick={() => {
                  document.body.dataset.print = "rhythm";
                  window.print();
                  delete document.body.dataset.print;
                }}
                className="inline-flex items-center gap-2 border border-foreground px-5 py-3 text-sm font-medium hover:bg-secondary"
              >
                <Printer className="h-4 w-4" aria-hidden="true" /> Print or save the weekly rhythm
              </button>
            )}
            {emailState !== "done" && (
              <p className="self-center text-sm text-muted-foreground">Save your result by email below to unlock the PDF.</p>
            )}
            <button type="button" onClick={startAgain} className="px-3 py-3 text-sm underline">Retake this check</button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
            <span className="text-sm text-muted-foreground">Share this tool, not your result:</span>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${tool.title}: ${tool.promise} ${typeof window !== "undefined" ? window.location.origin : ""}/resources/${tool.slug}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border px-4 py-2 text-sm hover:bg-secondary"
            >
              Share on WhatsApp
            </a>
            <button type="button" onClick={shareTool} className="border border-border px-4 py-2 text-sm hover:bg-secondary">
              {copied ? "Link copied" : "Copy link"}
            </button>
            <button type="button" onClick={shareTool} className="border border-border px-4 py-2 text-sm hover:bg-secondary">
              Send to a colleague
            </button>
          </div>

          <form onSubmit={saveByEmail} className="mt-8 border border-border bg-card p-6 print:hidden" aria-labelledby="email-title">
            <h3 id="email-title" className="font-display text-xl">Email me my result</h3>
            <p className="mt-2 text-sm text-muted-foreground">We store only your email and score. You can ask us to delete them through the contact details on our privacy page.</p>
            <label className="mt-4 block text-sm font-medium" htmlFor="result-email">Email address</label>
            <input
              id="result-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full border border-border bg-background px-3 py-3"
              autoComplete="email"
            />
            <label className="mt-4 flex gap-3 text-sm">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4" required />
              <span>I agree that TEF may store my email and this score. <Link to="/privacy" className="underline">Read our privacy page</Link>.</span>
            </label>
            <button
              type="submit"
              disabled={!consent || emailState === "saving" || emailState === "done"}
              className="mt-5 inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground disabled:opacity-50"
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> Save my result by email
            </button>
            {emailState === "done" && <p role="status" className="mt-3 text-sm">Saved. We will be in touch about your result.</p>}
            {emailState === "error" && <p role="alert" className="mt-3 text-sm">We could not save that just now. Please try again.</p>}
          </form>
        </section>
      )}

      <section className="mx-auto max-w-3xl px-5 py-10 sm:px-8" aria-labelledby="next-title">
        <h2 id="next-title" className="font-display text-2xl">Ready for more than a checklist?</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {NEXT_STEPS.map((step) => (
            <a
              key={step.label}
              href={step.href}
              onClick={() => trackEvent("resource_next_click", { tool: tool.slug, option: step.label, band: result.band })}
              className="block border border-border p-5 hover:bg-secondary"
            >
              <span className="block font-medium">{step.label}</span>
              <span className="mt-2 block text-sm text-muted-foreground">{step.detail}</span>
            </a>
          ))}
        </div>
        <a
          href="https://wa.me/2347034747571"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("resource_whatsapp_click", { tool: tool.slug })}
          className="mt-5 inline-flex items-center gap-2 border border-foreground px-5 py-3 text-sm font-medium hover:bg-secondary"
        >
          Chat with TEF on WhatsApp
        </a>
        {tool.softLink && (
          <p className="mt-4 text-sm">
            <Link to={tool.softLink.href as "/"} className="underline underline-offset-4">{tool.softLink.label}</Link>
          </p>
        )}
        {tool.goDeeper && (
          <p className="mt-6 text-sm">
            <Link to={tool.goDeeper.href as "/"} className="underline underline-offset-4">{tool.goDeeper.label}</Link>
          </p>
        )}
      </section>
      {tool.safetyLine && (
        <footer className="mx-auto max-w-3xl px-5 pb-12 pt-4 text-xs text-muted-foreground sm:px-8">{tool.safetyLine}</footer>
      )}
    </main>
  );
}
