import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ArrowLeft, Check, Clock3, Sparkles, Star, Quote, ShoppingBag } from "lucide-react";
import logoImg from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { ResourceToolsGrid } from "@/components/resource-tools-grid";

export const Route = createFileRoute("/resources/")({
  head: () => ({
    meta: [
      { title: "Free Resources | The Esther Festus Consultancy" },
      {
        name: "description",
        content:
          "Free tools from The Esther Festus for leaders, teams and families. Practical resources, ready in minutes.",
      },
      { property: "og:title", content: "Free Resources | The Esther Festus Consultancy" },
      {
        property: "og:description",
        content:
          "Free tools from The Esther Festus for leaders, teams and families. Practical resources, ready in minutes.",
      },
      { property: "og:url", content: "https://tefconsultancy.vercel.app/resources" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Free Resources | The Esther Festus Consultancy" },
      {
        name: "twitter:description",
        content:
          "Free tools from The Esther Festus for leaders, teams and families. Practical resources, ready in minutes.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://tefconsultancy.vercel.app/resources" },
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
      "A practical, guided companion for leaders who want to reset, reflect, and build healthier rhythms, without the burnout. Designed to be used in 20 minutes a day.",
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

type FreeResource = {
  title: string;
  description: string;
  time: string;
  category: string;
  buttonLabel?: string;
  href?: "/resources/workforce-check-in-full";
};

const freeResources: FreeResource[] = [
  {
    title: "Workforce Check-In (full team check)",
    description: "A 15-minute, anonymous check-in on how work is really going for you and your people.",
    time: "15 minutes",
    category: "Leadership and Wellness",
    buttonLabel: "Start the check-in",
    href: "/resources/workforce-check-in-full",
  },
  {
    title: "New leadership resource",
    description: "A practical tool to support your next step is on its way.",
    time: "Coming soon",
    category: "Leadership",
  },
  {
    title: "New wellbeing resource",
    description: "A simple resource for healthier work and life is on its way.",
    time: "Coming soon",
    category: "Wellness",
  },
];

function Resources() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <ResourceToolsGrid />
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

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-12 sm:pt-24">
        <div className="flex items-center gap-3 mb-7">
          <span className="h-px w-10 bg-gold" />
          <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Free resources</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] max-w-4xl">
          Free tools to help you lead well and live well.
        </h1>
        <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Practical resources from The Esther Festus for leaders, teams and families. Free to use, ready in minutes.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {freeResources.map((resource) => (
            <article key={resource.title} className={`flex min-h-72 flex-col border border-border/70 rounded-sm p-6 sm:p-7 ${resource.href ? "bg-card" : "bg-secondary/40 text-muted-foreground opacity-70"}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <span className="text-[10px] uppercase tracking-[0.18em]">{resource.category}</span>
                <span className="inline-flex items-center gap-1.5 text-xs"><Clock3 className="h-3.5 w-3.5" />{resource.time}</span>
              </div>
              <h2 className="mt-8 font-display text-2xl leading-tight">{resource.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed">{resource.description}</p>
              {resource.href ? (
                <Button asChild className="mt-7 h-11 w-full rounded-sm">
                  <Link to={resource.href} search={{ team: undefined, leader: undefined }}>{resource.buttonLabel ?? "Open resource"} <ArrowRight /></Link>
                </Button>
              ) : (
                <Button disabled className="mt-7 h-11 w-full rounded-sm">Coming soon</Button>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-16">
        <div className="mb-8 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.25em] text-gold">More from Esther</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">Books and workbooks for going deeper.</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Practical workbooks and books for leaders who want healthier rhythms and stronger teams.</p>
        </div>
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
      <section className="border-t border-border">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center lg:px-10">
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">Want help turning your results into change?</h2>
          <Button asChild size="lg" className="mt-7 min-h-12 h-auto max-w-full whitespace-normal rounded-sm px-5 py-3">
            <Link to="/" hash="contact">Book a free 30-minute conversation <ArrowRight /></Link>
          </Button>
        </div>
      </section>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl justify-between px-6 py-6 text-xs text-muted-foreground lg:px-10">
          <Link to="/" className="hover:text-foreground">The Esther Festus Consultancy</Link>
          <Link to="/privacy" className="hover:text-foreground">Privacy Notice</Link>
        </div>
      </footer>
    </main>
  );
}