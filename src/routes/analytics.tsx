import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session } from "@supabase/supabase-js";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics | The Esther Festus Consultancy" },
      {
        name: "description",
        content:
          "Private analytics dashboard for tracking form events and conversions on The Esther Festus Consultancy website.",
      },
      { property: "og:title", content: "Analytics | The Esther Festus Consultancy" },
      {
        property: "og:description",
        content:
          "Private analytics dashboard for tracking form events and conversions.",
      },
      { property: "og:url", content: "https://tefconsultancy.lovable.app/analytics" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [
      { rel: "canonical", href: "https://tefconsultancy.lovable.app/analytics" },
    ],
  }),
  component: AnalyticsPage,
});

type EventRow = { event_type: string; created_at: string; session_id: string | null };

function AnalyticsPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [rows, setRows] = useState<EventRow[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) return;
    supabase
      .from("form_events")
      .select("event_type, created_at, session_id")
      .order("created_at", { ascending: false })
      .limit(1000)
      .then(({ data, error }) => {
        if (error) setErr(error.message);
        else setRows(data as EventRow[]);
      });
  }, [session]);

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    const fn = mode === "signin"
      ? supabase.auth.signInWithPassword({ email, password })
      : supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/analytics` } });
    const { error } = await fn;
    if (error) setErr(error.message);
    setBusy(false);
  }

  if (!session) {
    return (
      <main className="min-h-screen flex items-center justify-center px-6 bg-background">
        <form onSubmit={handleAuth} className="w-full max-w-sm bg-card border border-border p-8 space-y-5">
          <h1 className="font-display text-2xl">Analytics access</h1>
          <p className="text-sm text-muted-foreground">Sign in to view event data.</p>
          <input aria-label="Email" className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-2 placeholder:text-muted-foreground" type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <input aria-label="Password" className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-2 placeholder:text-muted-foreground" type="password" placeholder="Password" minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} />
          {err && <p className="text-xs text-destructive">{err}</p>}
          <button disabled={busy} className="w-full bg-primary text-primary-foreground py-3 text-sm rounded-sm disabled:opacity-50">
            {busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
          </button>
          <button type="button" className="text-xs text-muted-foreground underline" onClick={() => setMode(mode === "signin" ? "signup" : "signin")}>
            {mode === "signin" ? "Need an account? Sign up" : "Have an account? Sign in"}
          </button>
        </form>
      </main>
    );
  }

  const counts: Record<string, number> = {};
  const uniqueSessions: Record<string, Set<string>> = {};
  (rows ?? []).forEach((r) => {
    counts[r.event_type] = (counts[r.event_type] ?? 0) + 1;
    if (r.session_id) {
      (uniqueSessions[r.event_type] ??= new Set()).add(r.session_id);
    }
  });

  const guideViews = uniqueSessions["guide_view"]?.size ?? 0;
  const guideSubmits = uniqueSessions["guide_submit"]?.size ?? 0;
  const consultClicks = uniqueSessions["consultation_click"]?.size ?? 0;
  const workshopClicks = uniqueSessions["workshop_click"]?.size ?? 0;
  const contactSubs = uniqueSessions["contact_submit"]?.size ?? 0;
  const sessionsWithGuide = uniqueSessions["guide_submit"] ?? new Set<string>();
  const guideToConsult = [...sessionsWithGuide].filter((s) => uniqueSessions["consultation_click"]?.has(s)).length;
  const guideToWorkshop = [...sessionsWithGuide].filter((s) => uniqueSessions["workshop_click"]?.has(s)).length;

  const pct = (n: number, d: number) => (d > 0 ? `${((n / d) * 100).toFixed(1)}%` : "n/a");

  return (
    <main className="min-h-screen bg-background py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h1 className="font-display text-3xl">Form Analytics</h1>
          <button onClick={() => supabase.auth.signOut()} className="text-xs text-muted-foreground underline">Sign out</button>
        </div>
        {err && <p className="text-sm text-destructive mb-4">{err}</p>}
        {!rows ? (
          <p className="text-muted-foreground">Loading…</p>
        ) : (
          <>
            <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border mb-12">
              {[
                ["Guide views", guideViews],
                ["Guide downloads", guideSubmits],
                ["Consultation clicks", consultClicks],
                ["Workshop clicks", workshopClicks],
                ["Contact submissions", contactSubs],
                ["Total events", rows.length],
              ].map(([label, val]) => (
                <div key={label as string} className="bg-card p-6">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{label}</p>
                  <p className="font-display text-3xl mt-2">{val as number}</p>
                </div>
              ))}
            </section>

            <section className="mb-12">
              <h2 className="font-display text-xl mb-4">Conversion rates</h2>
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-border"><td className="py-3">Guide view → download</td><td className="text-right text-gold">{pct(guideSubmits, guideViews)}</td></tr>
                  <tr className="border-b border-border"><td className="py-3">Guide download → consultation click</td><td className="text-right text-gold">{pct(guideToConsult, guideSubmits)}</td></tr>
                  <tr className="border-b border-border"><td className="py-3">Guide download → workshop click</td><td className="text-right text-gold">{pct(guideToWorkshop, guideSubmits)}</td></tr>
                  <tr className="border-b border-border"><td className="py-3">Consultation click → contact submit</td><td className="text-right text-gold">{pct(contactSubs, consultClicks)}</td></tr>
                </tbody>
              </table>
            </section>

            <section className="mb-12">
              <h2 className="font-display text-xl mb-4">Event counts</h2>
              <table className="w-full text-sm">
                <tbody>
                  {Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([k, v]) => (
                    <tr key={k} className="border-b border-border"><td className="py-2">{k}</td><td className="text-right tabular-nums">{v}</td></tr>
                  ))}
                </tbody>
              </table>
            </section>

            <Sponsorships />
          </>
        )}
      </div>
    </main>
  );
}

type SponsorshipRow = {
  id: string;
  reference: string;
  name: string | null;
  email: string;
  organisation: string | null;
  is_anonymous: boolean;
  school: string | null;
  edition: string;
  amount: number;
  currency: string;
  status: string;
  created_at: string;
};

function Sponsorships() {
  const [rows, setRows] = useState<SponsorshipRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from("sponsorships")
      .select("id, reference, name, email, organisation, is_anonymous, school, edition, amount, currency, status, created_at")
      .order("created_at", { ascending: false })
      .limit(500)
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else setRows(data as unknown as SponsorshipRow[]);
      });
  }, []);

  async function setStatus(id: string, status: "confirmed" | "pending") {
    setBusyId(id);
    const { error } = await supabase.from("sponsorships").update({ status }).eq("id", id);
    if (error) setError(error.message);
    else setRows((prev) => (prev ?? []).map((r) => (r.id === id ? { ...r, status } : r)));
    setBusyId(null);
  }

  const total = (rows ?? [])
    .filter((r) => r.status === "confirmed")
    .reduce((sum, r) => sum + Number(r.amount), 0);

  return (
    <section>
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="font-display text-xl">Sponsorships</h2>
        <p className="text-sm text-muted-foreground">
          Confirmed total: <span className="text-gold tabular-nums">{total.toLocaleString()}</span>
        </p>
      </div>
      {error && <p className="text-sm text-destructive mb-3">{error}</p>}
      {!rows ? (
        <p className="text-muted-foreground text-sm">Loading…</p>
      ) : rows.length === 0 ? (
        <p className="text-muted-foreground text-sm">No sponsorships yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                <th className="py-2">Reference</th>
                <th className="py-2">Sponsor</th>
                <th className="py-2">School / Edition</th>
                <th className="py-2 text-right">Amount</th>
                <th className="py-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-border align-top">
                  <td className="py-3 tabular-nums">{r.reference}</td>
                  <td className="py-3">
                    <div>{r.is_anonymous ? "Anonymous" : r.name || "Not given"}</div>
                    <div className="text-xs text-muted-foreground">{r.email}</div>
                    {r.organisation && (
                      <div className="text-xs text-muted-foreground">{r.organisation}</div>
                    )}
                  </td>
                  <td className="py-3">
                    <div>{r.school || "To be assigned"}</div>
                    <div className="text-xs text-muted-foreground">{r.edition}</div>
                  </td>
                  <td className="py-3 text-right tabular-nums">
                    {r.currency} {Number(r.amount).toLocaleString()}
                  </td>
                  <td className="py-3 text-right">
                    <button
                      disabled={busyId === r.id}
                      onClick={() => setStatus(r.id, r.status === "confirmed" ? "pending" : "confirmed")}
                      className="border border-border px-3 py-1.5 text-xs uppercase tracking-[0.15em] hover:bg-secondary transition disabled:opacity-50"
                    >
                      {r.status === "confirmed" ? "Confirmed" : "Mark as received"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
