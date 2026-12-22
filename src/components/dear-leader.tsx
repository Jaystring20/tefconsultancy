import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Printer, RotateCcw } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

// Dear Leader daily practice (Lovable prompt 10). Ticks are saved in this browser only, keyed by the visitor's own date and week.
const DAILY = [
  "I read today's lesson.",
  "I reflected on the question or verse.",
  "I chose one action for today.",
  "I did it before the day ended.",
  "I noted one thing I learned.",
  "I shared the lesson with one person.",
];
const WEEKLY = [
  "I looked back over this week's lessons.",
  "I chose one lesson to keep living out next week.",
  "I thanked or encouraged someone on my team.",
  "I rested and took time to reset.",
];
const KEY = "tef-dear-leader";
const NEXT = [
  { label: "Talk to us", href: "/#contact", detail: "A free 30-minute conversation." },
  { label: "Train your team", href: "/schools", detail: "A workshop or training for your people." },
  { label: "Walk with us", href: "/partnership", detail: "Ongoing coaching or partnership with regular check-ins." },
];

type Store = { days: Record<string, boolean[]>; weeks: Record<string, boolean[]> };

function todayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function weekKey(d = new Date()) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

function read(): Store {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { days: {}, weeks: {}, ...JSON.parse(raw) } : { days: {}, weeks: {} };
  } catch {
    return { days: {}, weeks: {} };
  }
}

function write(store: Store) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    // Storage blocked: ticks still work for this visit.
  }
}

export function DearLeader() {
  const [store, setStore] = useState<Store>({ days: {}, weeks: {} });
  const [loaded, setLoaded] = useState(false);
  const day = todayKey();
  const week = weekKey();

  useEffect(() => {
    setStore(read());
    setLoaded(true);
    trackEvent("resource_opened", { tool: "dear-leader" });
  }, []);

  const daily = store.days[day] ?? DAILY.map(() => false);
  const weekly = store.weeks[week] ?? WEEKLY.map(() => false);
  const doneToday = daily.filter(Boolean).length + weekly.filter(Boolean).length;

  function tick(list: "day" | "week", index: number) {
    const key = list === "day" ? day : week;
    const current = list === "day" ? daily : weekly;
    const nextList = current.map((v, i) => (i === index ? !v : v));
    const next: Store = list === "day"
      ? { ...store, days: { ...store.days, [key]: nextList } }
      : { ...store, weeks: { ...store.weeks, [key]: nextList } };
    setStore(next);
    write(next);
    trackEvent("resource_started", { tool: "dear-leader" });
  }

  function reset() {
    const next: Store = { days: { ...store.days, [day]: DAILY.map(() => false) }, weeks: { ...store.weeks, [week]: WEEKLY.map(() => false) } };
    setStore(next);
    write(next);
  }

  async function share() {
    const url = `${window.location.origin}/resources/dear-leader`;
    const text = `A daily leadership lesson to start your day. Two minutes. One action. ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-3xl px-5 pb-10 pt-16 sm:px-8 lg:pt-24">
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">2 minutes a day · Leadership</p>
        <h1 className="font-display mt-5 text-4xl leading-[1.1] sm:text-5xl">A daily leadership lesson to start your day.</h1>
        <p className="mt-5 text-lg text-muted-foreground">Two minutes. One action.</p>
        <ul className="mt-6 space-y-2 text-muted-foreground">
          <li>Leaders run on empty without a daily anchor.</li>
          <li>Good intentions fade without a small daily habit.</li>
          <li>One lesson, one action, one day at a time.</li>
        </ul>
      </section>

      <section aria-labelledby="practice" className="mx-auto max-w-3xl px-5 py-8 sm:px-8">
        <h2 id="practice" className="font-display text-2xl">Daily Practice</h2>
        <p className="mt-2 text-sm text-muted-foreground" role="status" aria-live="polite">
          {loaded ? `You completed ${doneToday} of 10 today and this week.` : "Loading your practice…"} Keep going, one tick at a time.
        </p>

        <fieldset className="mt-6">
          <legend className="font-medium">Today</legend>
          <ul className="mt-3 space-y-3">
            {DAILY.map((item, i) => (
              <li key={item}>
                <label className="flex cursor-pointer gap-3">
                  <input type="checkbox" checked={!!daily[i]} onChange={() => tick("day", i)} className="mt-1 h-5 w-5" />
                  <span className={daily[i] ? "text-muted-foreground line-through" : ""}>{item}</span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>

        <fieldset className="mt-8">
          <legend className="font-medium">This week</legend>
          <ul className="mt-3 space-y-3">
            {WEEKLY.map((item, i) => (
              <li key={item}>
                <label className="flex cursor-pointer gap-3">
                  <input type="checkbox" checked={!!weekly[i]} onChange={() => tick("week", i)} className="mt-1 h-5 w-5" />
                  <span className={weekly[i] ? "text-muted-foreground line-through" : ""}>{item}</span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>

        <div className="mt-8 flex flex-wrap gap-3 print:hidden">
          <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 border border-foreground px-5 py-3 text-sm font-medium hover:bg-secondary">
            <Printer className="h-4 w-4" aria-hidden="true" /> Print or save as PDF
          </button>
          <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-3 py-3 text-sm underline">
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset my ticks
          </button>
          <button type="button" onClick={share} className="border border-border px-4 py-3 text-sm hover:bg-secondary">Share today's lesson</button>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">A self-check to help you reflect and act. It is not a rating or a medical assessment.</p>
      </section>

      <section aria-labelledby="next" className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
        <h2 id="next" className="font-display text-2xl">Ready for more than a checklist?</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {NEXT.map((n) => (
            <a key={n.label} href={n.href} className="block border border-border p-5 hover:bg-secondary">
              <span className="block font-medium">{n.label}</span>
              <span className="mt-2 block text-sm text-muted-foreground">{n.detail}</span>
            </a>
          ))}
        </div>
        <p className="mt-6 text-sm">
          Want to turn daily lessons into lasting change in your team? Let's talk.{" "}
          <Link to="/resources" className="inline-flex items-center gap-1 underline underline-offset-4">Back to all tools <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
        </p>
      </section>
    </main>
  );
}
