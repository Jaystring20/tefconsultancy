import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Handshake,
  Heart,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { BANK_DETAILS, EDITIONS } from "@/lib/bank-details";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/partnership")({
  head: () => ({
    meta: [
      {
        title:
          "Partner With The Grounded Educator Initiative | The Esther Festus Consultancy",
      },
      {
        name: "description",
        content:
          "Partner with The Grounded Educator Initiative to equip, honour and support public school teachers across Oyo State — financially, in products, or in kind.",
      },
      {
        property: "og:title",
        content:
          "Partner With The Grounded Educator Initiative | The Esther Festus Consultancy",
      },
      {
        property: "og:description",
        content:
          "Every great society is built in a classroom. Join us in celebrating and equipping the teachers who shape it.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PartnershipPage,
});

const PARTNERSHIP_WAYS = [
  {
    icon: Heart,
    title: "Financial sponsorship",
    body: "Sponsor an edition or a school with any amount. Your gift funds certificates, gift packs, refreshments, health checks and leadership training for the teachers.",
    cta: { label: "Sponsor a school", to: "/sponsor" },
  },
  {
    icon: Sparkles,
    title: "Products & gifts in kind",
    body: "Brands and businesses can provide souvenirs, teaching materials, wellness products or refreshments — items that make every educator feel genuinely honoured.",
    cta: { label: "Offer gifts in kind", whatsapp: true },
  },
  {
    icon: Building2,
    title: "Organizational partnership",
    body: "Companies, faith communities, alumni associations and NGOs can adopt a school, co-host an edition, or bring the initiative to their community.",
    cta: { label: "Start the conversation", whatsapp: true },
  },
  {
    icon: GraduationCap,
    title: "Skills & services",
    body: "Health professionals, trainers and creatives can volunteer their expertise — medical checks, workshops, media coverage and more.",
    cta: { label: "Volunteer with us", to: "/#grounded-educator" },
  },
];

const WHY_PARTNER = [
  {
    title: "You touch hundreds of lives at once",
    body: "One teacher shapes hundreds of students over a career. When you honour and equip a teacher, your impact multiplies through every child they will ever teach.",
  },
  {
    title: "It is school by school — and visible",
    body: "We work one school at a time, so you see exactly where your contribution goes. Sponsors receive a private link to track their school's status.",
  },
  {
    title: "Teachers rarely get celebrated",
    body: "Public school teachers give the most and are thanked the least. Your partnership tells them, in a tangible way, that their work matters.",
  },
  {
    title: "It builds the society we all share",
    body: "Strong classrooms build strong communities. Partnering with educators is one of the most direct investments in the future of our society.",
  },
];

function PartnershipPage() {
  return (
    <main>
      <div className="container mx-auto px-6 lg:px-12 pt-8">
        <Link
          to="/"
          className="text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-gold transition"
        >
          ← Back to home
        </Link>
      </div>
      {/* Hero */}
      <section className="relative py-20 lg:py-28 border-b border-border overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-full lg:w-3/4 bg-gradient-to-r from-secondary via-secondary/60 to-transparent pointer-events-none" />
        <div className="container mx-auto px-6 lg:px-12 relative">
          <div className="max-w-3xl">
            <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
              Partnership
            </span>
            <h1 className="font-display text-4xl lg:text-6xl mt-6 leading-[1.1]">
              Every great society is built in a classroom.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              The Grounded Educator Initiative celebrates, equips and supports
              public school teachers — school by school, across Oyo State.
              Whether you are an individual with a heart to give or an
              organization looking for meaningful impact, there is a place for
              you in this story.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/sponsor"
                onClick={() =>
                  trackEvent("partner_click", { kind: "partnership_hero" })
                }
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm uppercase tracking-[0.15em] hover:opacity-90 transition"
              >
                Sponsor a school <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`https://wa.me/${BANK_DETAILS.whatsapp}?text=${encodeURIComponent(
                  "Hello, I'd like to partner with The Grounded Educator Initiative."
                )}`}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent("partner_click", { kind: "partnership_whatsapp" })
                }
                className="inline-flex items-center gap-2 border border-border px-8 py-4 text-sm uppercase tracking-[0.15em] hover:bg-secondary transition"
              >
                <Handshake className="h-4 w-4" /> Talk to us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Ways to partner */}
      <section className="py-20 lg:py-28 border-b border-border">
        <div className="container mx-auto px-6 lg:px-12">
          <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
            Ways to Partner
          </span>
          <h2 className="font-display text-3xl lg:text-5xl mt-6 leading-[1.1] max-w-3xl">
            However you give, a teacher feels seen.
          </h2>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-10 mt-14">
            {PARTNERSHIP_WAYS.map((way) => (
              <div
                key={way.title}
                className="border border-border bg-card p-8 lg:p-10 flex flex-col"
              >
                <way.icon className="h-8 w-8 text-gold" />
                <h3 className="font-display text-2xl mt-6 leading-snug">
                  {way.title}
                </h3>
                <p className="mt-4 text-muted-foreground leading-relaxed flex-1">
                  {way.body}
                </p>
                <div className="mt-8">
                  {way.cta.to ? (
                    <Link
                      to={way.cta.to}
                      onClick={() =>
                        trackEvent("partner_click", { kind: way.title })
                      }
                      className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-gold hover:underline"
                    >
                      {way.cta.label} <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <a
                      href={`https://wa.me/${BANK_DETAILS.whatsapp}?text=${encodeURIComponent(
                        `Hello, I'd like to partner with The Grounded Educator Initiative through: ${way.title}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() =>
                        trackEvent("partner_click", { kind: way.title })
                      }
                      className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-gold hover:underline"
                    >
                      {way.cta.label} <ArrowRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why partner */}
      <section className="py-20 lg:py-28 border-b border-border bg-secondary/40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
                Why It Matters
              </span>
              <h2 className="font-display text-3xl lg:text-5xl mt-6 leading-[1.1]">
                When you lift a teacher, you lift a generation.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Upcoming editions:{" "}
                <span className="text-foreground">{EDITIONS.join(" · ")}</span>
              </p>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-8">
              {WHY_PARTNER.map((item) => (
                <div key={item.title} className="border-l-2 border-gold pl-6">
                  <h3 className="font-display text-xl leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed text-sm">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Assurance + CTA */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <ShieldCheck className="h-10 w-10 text-gold mx-auto" />
            <h2 className="font-display text-3xl lg:text-5xl mt-6 leading-[1.1]">
              Give with confidence.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Financial sponsorships are made by direct bank transfer to{" "}
              {BANK_DETAILS.accountName} ({BANK_DETAILS.bankName}), and every
              sponsor receives a private link to follow their school's status —
              no account needed. You can also give anonymously.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                to="/sponsor"
                onClick={() =>
                  trackEvent("partner_click", { kind: "partnership_footer" })
                }
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm uppercase tracking-[0.15em] hover:opacity-90 transition"
              >
                Become a sponsor <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${BANK_DETAILS.email}?subject=${encodeURIComponent(
                  "Partnership with The Grounded Educator Initiative"
                )}`}
                className="inline-flex items-center gap-2 border border-border px-8 py-4 text-sm uppercase tracking-[0.15em] hover:bg-secondary transition"
              >
                <Mail className="h-4 w-4" /> Email us
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
