import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ArrowLeft, Check, Sparkles, Star } from "lucide-react";
import logoImg from "@/assets/logo.png";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Leadership Resources — The Esther Festus Consultancy" },
      {
        name: "description",
        content:
          "Workbooks, books and guided resources from Esther Festus to help leaders build clarity, wellness and stronger teams.",
      },
      { property: "og:title", content: "Leadership Resources — The Esther Festus Consultancy" },
      {
        property: "og:description",
        content:
          "Workbooks, books and guided resources from Esther Festus to help leaders build clarity, wellness and stronger teams.",
      },
      { property: "og:url", content: "https://whole-leadership-hub.lovable.app/resources" },
    ],
    links: [
      { rel: "canonical", href: "https://whole-leadership-hub.lovable.app/resources" },
    ],
  }),
  component: Resources,
});

type Resource = {
  title: string;
  type: string;
  description: string;
  href: string;
  highlights?: string[];
  badge?: string;
};

const resources: Resource[] = [
  {
    title: "Leadership Workbook",
    type: "Workbook",
    description:
      "A practical, guided companion for leaders who want to reset, reflect, and build healthier rhythms — without the burnout. Designed to be used in 20 minutes a day.",
    href: "https://selar.com/5819d69352",
    badge: "Most Loved",
    highlights: [
      "Guided prompts for clarity & focus",
      "Frameworks to lead without burnout",
      "Team & communication exercises",
      "Instant download after purchase",
    ],
  },
];

function Resources() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logoImg}
              alt="The Esther Festus Consultancy logo"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
            <span className="font-display text-lg tracking-tight">&nbsp;The Esther Festus</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Home
          </Link>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-16">
        <div className="flex items-center gap-3 mb-8">
          <span className="h-px w-10 bg-gold" />
          <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Leadership Resources
          </span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] max-w-3xl">
          Lead better.{" "}
          <span className="italic text-foreground/80">Without the burnout.</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Practical workbooks and books distilled from years of coaching CEOs,
          founders and teams. Use them in your own time — and start seeing
          clarity, confidence and healthier rhythms within weeks.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <Check className="h-3.5 w-3.5 text-gold" /> Instant download
          </span>
          <span className="inline-flex items-center gap-2">
            <Check className="h-3.5 w-3.5 text-gold" /> Secure checkout via Selar
          </span>
          <span className="inline-flex items-center gap-2">
            <Check className="h-3.5 w-3.5 text-gold" /> Trusted by 13+ organizations
          </span>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((r) => (
            <a
              key={r.title}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative border border-border/70 rounded-sm p-8 flex flex-col hover:border-gold/60 hover:shadow-[0_10px_40px_-20px_rgba(0,0,0,0.4)] transition bg-card"
            >
              {r.badge && (
                <span className="absolute top-4 right-4 inline-flex items-center gap-1 bg-gold/15 text-gold text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-sm">
                  <Sparkles className="h-3 w-3" /> {r.badge}
                </span>
              )}
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="h-5 w-5 text-gold" />
                <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  {r.type}
                </span>
              </div>
              <h2 className="font-display text-2xl leading-tight">{r.title}</h2>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                {r.description}
              </p>
              {r.highlights && (
                <ul className="mt-6 space-y-2.5 flex-1">
                  {r.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-foreground/80">
                      <Check className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
              <span className="mt-8 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-sm text-sm tracking-wide group-hover:opacity-90 transition">
                Get it on Selar <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          ))}

          <div className="border border-dashed border-border/70 rounded-sm p-8 flex flex-col justify-between bg-secondary/30">
            <div>
              <Sparkles className="h-5 w-5 text-gold mb-6" />
              <h3 className="font-display text-2xl leading-tight">More resources on the way</h3>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                New workbooks and books are released regularly. Want to be the
                first to know when the next one drops?
              </p>
            </div>
            <Link
              to="/"
              hash="contact"
              className="mt-8 inline-flex items-center gap-2 text-sm text-foreground hover:gap-3 transition-all"
            >
              Get notified <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 py-20 text-center">
          <div className="flex justify-center gap-1 mb-6 text-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <p className="font-display text-xl sm:text-2xl leading-relaxed text-foreground/90">
            "What stood out for me was how practical the sessions were. Within
            weeks, I noticed better staff accountability, clearer communication,
            and improved productivity."
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Jane Emmanuel · Founder, Business Owner
          </p>
          <Link
            to="/"
            hash="contact"
            className="mt-10 inline-flex items-center gap-2 border border-foreground/30 text-foreground px-6 py-3.5 rounded-sm text-sm tracking-wide hover:bg-foreground hover:text-background transition"
          >
            Work directly with Esther <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}