import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Check, School } from "lucide-react";
import { listSchools } from "@/lib/schools.functions";

export const Route = createFileRoute("/schools")({
  head: () => ({
    meta: [
      { title: "School Dashboard — The Grounded Educator Initiative" },
      {
        name: "description",
        content:
          "Track every school in The Grounded Educator Initiative: sponsors, funds confirmed, and edition status.",
      },
      { property: "og:title", content: "School Dashboard — The Grounded Educator Initiative" },
      {
        property: "og:description",
        content:
          "See which schools are funded, in progress, or still awaiting sponsors for the next edition.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SchoolsPage,
});

const money = (n: number, currency: string) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: currency || "NGN",
    maximumFractionDigits: 0,
  }).format(n);

const statusLabel: Record<string, string> = {
  funded: "Fully funded",
  "in-progress": "In progress",
  awaiting: "Awaiting transfer",
};

function SchoolsPage() {
  const fetchSchools = useServerFn(listSchools);
  const { data, isLoading } = useQuery({
    queryKey: ["schools-dashboard"],
    queryFn: () => fetchSchools(),
  });

  const rows = data ?? [];
  const totalConfirmed = rows.reduce((s, r) => s + r.confirmed, 0);
  const totalSponsors = rows.reduce((s, r) => s + r.sponsors, 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition"
        >
          <ArrowLeft className="h-4 w-4" /> Back home
        </Link>

        <span className="mt-10 block text-[11px] uppercase tracking-[0.3em] text-gold">
          School Dashboard
        </span>
        <h1 className="font-display text-3xl lg:text-5xl mt-6 leading-[1.1]">
          School by school, teacher by teacher.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
          The Grounded Educator Initiative runs one school at a time. This
          dashboard shows the schools already adopted, the support confirmed,
          and the schools still waiting for a sponsor.
        </p>

        <div className="grid sm:grid-cols-3 gap-6 mt-12">
          {[
            { l: "Schools", v: String(rows.length) },
            { l: "Sponsors", v: String(totalSponsors) },
            { l: "Confirmed support", v: money(totalConfirmed, "NGN") },
          ].map((s) => (
            <div key={s.l} className="border border-border bg-card p-6">
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {s.l}
              </p>
              <p className="font-display text-2xl mt-2">{s.v}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 border border-border bg-card">
          {isLoading && (
            <p className="p-8 text-muted-foreground">Loading schools...</p>
          )}
          {!isLoading && rows.length === 0 && (
            <div className="p-10">
              <School className="h-6 w-6 text-gold" />
              <p className="font-display text-2xl mt-4">
                No school has been adopted yet.
              </p>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Be the first sponsor and your school will appear here.
              </p>
            </div>
          )}
          {rows.map((r) => (
            <div
              key={`${r.school}-${r.edition}`}
              className="border-b border-border last:border-0 p-6 lg:p-8 grid md:grid-cols-4 gap-4 items-center"
            >
              <div className="md:col-span-2">
                <p className="font-display text-xl">{r.school}</p>
                <p className="text-sm text-muted-foreground mt-1">{r.edition}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  Confirmed
                </p>
                <p className="mt-1">{money(r.confirmed, r.currency)}</p>
                {r.pending > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {money(r.pending, r.currency)} awaiting transfer
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 text-sm">
                {r.status === "funded" && <Check className="h-4 w-4 text-gold" />}
                <span
                  className={
                    r.status === "awaiting" ? "text-muted-foreground" : "text-foreground"
                  }
                >
                  {statusLabel[r.status]}
                </span>
                <span className="text-muted-foreground">
                  · {r.sponsors} sponsor{r.sponsors === 1 ? "" : "s"}
                </span>
              </div>
            </div>
          ))}
        </div>

        <Link
          to="/sponsor"
          className="mt-12 inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-4 text-sm uppercase tracking-[0.15em] hover:opacity-90 transition"
        >
          Sponsor a School <ArrowRight className="h-4 w-4" />
        </Link>
        <p className="mt-6 text-sm text-muted-foreground">
          Thank you for giving to humanity and improving our society.
        </p>
      </div>
    </div>
  );
}
