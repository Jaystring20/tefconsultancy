import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ArrowLeft } from "lucide-react";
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
};

const resources: Resource[] = [
  {
    title: "Leadership Workbook",
    type: "Workbook",
    description:
      "A practical companion designed to help leaders reflect, reset, and build healthier rhythms of leadership. Available on Selar.",
    href: "https://selar.com/5819d69352",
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

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-12">
        <div className="flex items-center gap-3 mb-8">
          <span className="h-px w-10 bg-gold" />
          <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Leadership Resources
          </span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] max-w-3xl">
          Tools to help you lead with clarity and wellness.
        </h1>
        <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Workbooks and books crafted from years of consulting with leaders, teams
          and organizations. Each resource is designed to be practical, reflective
          and immediately useful in your leadership journey.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-32">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((r) => (
            <a
              key={r.title}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-border/70 rounded-sm p-8 flex flex-col hover:border-foreground/40 transition bg-card"
            >
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="h-5 w-5 text-gold" />
                <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  {r.type}
                </span>
              </div>
              <h2 className="font-display text-2xl leading-tight">{r.title}</h2>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-1">
                {r.description}
              </p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm text-foreground group-hover:gap-3 transition-all">
                Get on Selar <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}