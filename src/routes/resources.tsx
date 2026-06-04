import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ArrowLeft, Check, Sparkles, Star, Quote, ShoppingBag } from "lucide-react";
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
      { property: "og:url", content: "https://tefconsultancy.lovable.app/resources" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Leadership Resources — The Esther Festus Consultancy" },
      {
        name: "twitter:description",
        content:
          "Workbooks, books and guided resources from Esther Festus to help leaders build clarity, wellness and stronger teams.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://tefconsultancy.lovable.app/resources" },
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

type ResourceTestimonial = {
  type: string;
  quote: string;
  name: string;
  role: string;
};

const resourceTestimonials: ResourceTestimonial[] = [
  {
    type: "Workbook",
    quote:
      "The workbook gave me language for things I'd been feeling for years. After two weeks of using it, my team noticed I was calmer and more decisive.",
    name: "Femi Lawal",
    role: "Operations Manager, Ibadan",
  },
  {
    type: "Book",
    quote:
      "Reading this felt like having a conversation with a mentor. It rewired how I think about pressure, performance and people.",
    name: "Yohanna Musa",
    role: "Team Lead, Media & Communications",
  },
  {
    type: "Guide",
    quote:
      "Practical, no fluff. I used the exercises with my supervisors and within a month our guest reviews visibly improved.",
    name: "Michael Olaoluwa",
    role: "Hotel Operations Supervisor",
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

      <section className="border-t border-border/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              What readers are saying
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.1] max-w-3xl">
            Real words from leaders using these resources.
          </h2>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resourceTestimonials.map((t) => (
              <figure
                key={t.name}
                className="border border-border/70 rounded-sm p-8 bg-card flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gold">
                    {t.type}
                  </span>
                  <div className="flex gap-0.5 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" />
                    ))}
                  </div>
                </div>
                <Quote className="h-5 w-5 text-gold/60 mb-4" />
                <blockquote className="text-sm sm:text-base text-foreground/90 leading-relaxed flex-1">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 pt-6 border-t border-border/60">
                  <p className="font-display text-base">{t.name}</p>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mt-1">
                    {t.role}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-8">
                <span className="h-px w-10 bg-gold" />
                <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                  Selar Reviews
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl leading-[1.1]">
                Verified ratings from Selar customers.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Bought a resource? Your review helps other leaders find what
                they need. Ratings and reviews left on Selar will appear here.
              </p>
              <a
                href="https://selar.com/5819d69352"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-sm text-sm tracking-wide hover:opacity-90 transition"
              >
                <ShoppingBag className="h-4 w-4" /> Leave a review on Selar
              </a>
            </div>
            <div className="lg:col-span-7">
              <div className="border border-dashed border-border/70 rounded-sm p-10 bg-background text-center">
                <div className="flex justify-center gap-1 mb-6 text-gold/40">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="font-display text-2xl leading-snug">
                  Be the first to leave a Selar review.
                </p>
                <p className="mt-4 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                  Reviews and star ratings from verified Selar buyers will be
                  featured in this space as they come in.
                </p>
                <div className="mt-10 grid sm:grid-cols-3 gap-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div
                      key={i}
                      className="border border-border/60 rounded-sm p-5 text-left bg-card/40"
                    >
                      <div className="flex gap-0.5 text-gold/30 mb-3">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star key={j} className="h-3 w-3 fill-current" />
                        ))}
                      </div>
                      <div className="h-2 w-3/4 bg-muted rounded-sm mb-2" />
                      <div className="h-2 w-1/2 bg-muted rounded-sm" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}