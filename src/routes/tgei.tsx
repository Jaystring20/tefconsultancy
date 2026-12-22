import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Phone } from "lucide-react";

import audiencePhoto from "@/assets/tgei/audience.jpg";
import certificatesPhoto from "@/assets/tgei/certificates.jpg";
import leafletPhoto from "@/assets/tgei/leaflet.jpg";
import healthPhoto from "@/assets/tgei/healthcheck.jpg";

export const Route = createFileRoute("/tgei")({
  head: () => ({
    meta: [
      {
        title:
          "The Grounded Educator Initiative | The Esther Festus Consultancy",
      },
      {
        name: "description",
        content:
          "The Grounded Educator Initiative develops, equips and honours teachers across Oyo State: leadership training, wellness, appreciation and a school improvement challenge.",
      },
      {
        property: "og:title",
        content:
          "The Grounded Educator Initiative | The Esther Festus Consultancy",
      },
      {
        property: "og:description",
        content:
          "Honouring the teachers who shape every classroom, and the leaders those classrooms produce.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TgeiPage,
});

// Palette: cream base, sand, ink text, amber for actions, gold for hairlines.
// Ratio: about 60% cream and sand, 30% ink, 10% amber and gold.
const C = {
  cream: "bg-[#FBF6EC]",
  sand: "bg-[#F1E7D3]",
  ink: "bg-[#2A211B]",
  text: "text-[#2A211B]",
  muted: "text-[#6B5E52]",
  label: "text-[#8A6306]",
  onInk: "text-[#FBF6EC]",
  onInkMuted: "text-[#D9CDB8]",
  amber: "bg-[#D98E04] text-[#2A211B] hover:bg-[#C27E03]",
  gold: "border-[#B8860B]",
};


// Reveal on scroll: content is visible by default. Animation only starts once JS
// runs, and never when the visitor prefers reduced motion.
const REVEAL_CSS = `
.tgei-motion [data-reveal] { opacity: 0; transform: translateY(20px); transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
.tgei-motion [data-reveal].is-in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .tgei-motion [data-reveal] { opacity: 1; transform: none; transition: none; } }
`;

function useTgeiMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    root.classList.add("tgei-motion");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("tgei-motion");
    };
  }, []);
}

// Tile motif: a 4 by 2 block of quarter circles, half circles, triangles and squares.
// Decorative only, so it is hidden from screen readers. One block per section at most.
const TILE_COLORS = { amber: "#D98E04", gold: "#B8860B", sand: "#F1E7D3", cream: "#FBF6EC" };
const TILE_PATTERN: [string, string][] = [
  ["quarter", "amber"], ["square", "gold"], ["tri", "cream"], ["half", "sand"],
  ["half", "gold"], ["quarter", "amber"], ["square", "sand"], ["tri", "amber"],
];

function TileBlock({ className = "" }: { className?: string }) {
  const size = 80;
  return (
    <svg
      viewBox={`0 0 ${size * 4} ${size * 2}`}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {TILE_PATTERN.map(([shape, color], i) => {
        const x = (i % 4) * size;
        const y = Math.floor(i / 4) * size;
        const fill = TILE_COLORS[color as keyof typeof TILE_COLORS];
        let d = "";
        if (shape === "square") d = `M${x} ${y}h${size}v${size}h-${size}Z`;
        if (shape === "quarter") d = `M${x} ${y}h${size}A${size} ${size} 0 0 1 ${x} ${y + size}Z`;
        if (shape === "half") d = `M${x} ${y + size}A${size / 2} ${size / 2} 0 0 1 ${x + size} ${y + size}Z`;
        if (shape === "tri") d = `M${x} ${y + size}L${x + size / 2} ${y}L${x + size} ${y + size}Z`;
        return <path key={i} d={d} fill={fill} />;
      })}
    </svg>
  );
}

const PARTNER_TIERS = [
  {
    name: "Lead Impact Partner",
    amount: "₦2,000,000",
    body: "Supports a significant portion of the programme, with prominent recognition across communications and event materials.",
  },
  {
    name: "Gold Partner",
    amount: "₦1,000,000",
    body: "Supports capacity building, veteran recognition or the joint event.",
  },
  {
    name: "Silver Partner",
    amount: "₦500,000",
    body: "Supports a specific component of the programme.",
  },
  {
    name: "Supporting Partner",
    amount: "₦250,000",
    body: "Contributes towards training, teacher appreciation or project recognition.",
  },
];

const PARTS = [
  {
    title: "Capacity training",
    body: "A training day in each school on AI for educators, leadership, practical technology in teaching, and solving problems in the school.",
  },
  {
    title: "Appreciation",
    body: "A joint Veteran Teachers' Appreciation and Innovation Day for teachers with over 20 years of service.",
  },
  {
    title: "Wellness",
    body: "Health checks for veteran teachers before the celebration, so recognition never costs anyone their health.",
  },
  {
    title: "School Improvement Challenge",
    body: "Each teacher identifies a real problem in their school, proposes a solution, and presents it at the final gathering.",
  },
];

const SDG_LINKS = [
  {
    goal: "SDG 4",
    name: "Quality education",
    body: "Trains teachers in leadership, AI and practical technology, and supports qualified teachers in every school.",
  },
  {
    goal: "SDG 3",
    name: "Good health and well-being",
    body: "Wellness support and health checks for teachers, including veterans.",
  },
  {
    goal: "SDG 8",
    name: "Decent work and economic growth",
    body: "Recognises and supports teachers' professional growth and wellbeing.",
  },
  {
    goal: "SDG 17",
    name: "Partnerships for the goals",
    body: "Brings government, business, foundations and communities together around schools.",
  },
];

function TgeiPage() {
  useTgeiMotion();
  return (
    <main className={`min-h-screen ${C.cream} ${C.text} font-sans`}>
      <style>{REVEAL_CSS}</style>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#FBF6EC] focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Link to="/" className="font-display text-base sm:text-lg">
          The Esther Festus Consultancy
        </Link>
        <nav aria-label="Initiative" className="flex items-center gap-3 text-sm">
          <a href="#programme" className="hidden hover:underline sm:inline">
            Programme
          </a>
          <a href="#partner" className="hidden hover:underline sm:inline">
            Partner
          </a>
          <a
            href="#partner"
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-sm px-4 py-2 font-medium ${C.amber}`}
          >
            Partner
          </a>
        </nav>
      </header>

      <div id="main">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-12 lg:pb-28 lg:pt-16">
          <div className="lg:col-span-7">
            <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${C.label}`}>
              A leadership development and appreciation programme
            </p>
            <h1 className="font-display mt-5 text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
              Honouring the teachers who shape every classroom.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">
              The Grounded Educator Initiative develops, equips and honours
              teachers, so that schools improve and communities grow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#partner"
                className={`inline-flex items-center gap-2 rounded-sm px-6 py-3 font-medium ${C.amber}`}
              >
                Partner with us <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#programme"
                className="inline-flex items-center gap-2 rounded-sm border border-[#B8860B] px-6 py-3 font-medium hover:bg-[#F1E7D3]"
              >
                See how it works
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={audiencePhoto}
              alt="Teachers and guests seated in a school hall during a Grounded Educator Initiative session"
              className="aspect-[4/5] w-full object-cover"
              loading="eager"
            />
          </div>
        </section>

        {/* Chain: the one dark band */}
        <section className={`${C.ink} ${C.onInk}`}>
          <div className="relative overflow-hidden mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <TileBlock className="pointer-events-none absolute right-5 top-10 w-40 sm:right-8 sm:w-56" />
            <h2 className="font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
              When teachers grow, classrooms change.
            </h2>
            <ol data-reveal className="mt-12 grid gap-px bg-[#B8860B]/40 sm:grid-cols-2 lg:grid-cols-4">
              {["Teachers grow", "Classrooms change", "Communities grow", "Nations flourish"].map(
                (step, i) => (
                  <li key={step} className={`${C.ink} p-6`}>
                    <span className="block text-xs tracking-[0.2em] text-[#D9CDB8]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display mt-3 block text-2xl">{step}</span>
                  </li>
                ),
              )}
            </ol>
            <p className={`mt-10 max-w-2xl text-lg leading-relaxed ${C.onInkMuted}`}>
              A programme that invests in teachers reaches every student, every
              term, without waiting for a new building.
            </p>
          </div>
        </section>

        {/* Problem */}
        <section className={`mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28`}>
          <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${C.label}`}>
            The problem
          </p>
          <h2 className="font-display mt-4 max-w-3xl text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Teachers shape every classroom. Few are ever equipped, honoured or invested in.
          </h2>
          <div data-reveal className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              ["Leadership", "Teachers rarely receive structured leadership development, so their influence stays inside one classroom."],
              ["Recognition", "Long years of service go unspoken, and veteran teachers are seldom honoured in public."],
              ["Wellbeing", "Pressure builds quietly, and burnout is too often read as a personal weakness."],
            ].map(([title, body]) => (
              <div key={title} className={`border-t-2 ${C.gold} pt-6`}>
                <h3 className="font-display text-xl">{title}</h3>
                <p className={`mt-3 leading-relaxed ${C.muted}`}>{body}</p>
              </div>
            ))}
          </div>
          <blockquote className={`font-display mt-16 max-w-3xl border-l-4 ${C.gold} pl-6 text-2xl italic leading-snug sm:text-3xl`}>
            Burnout is not weakness. It is what happens when people give for years and nobody gives back.
          </blockquote>
        </section>

        {/* Programme */}
        <section id="programme" className={`${C.sand} scroll-mt-6`}>
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
            <div>
              <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${C.label}`}>
                What the programme does
              </p>
              <h2 className="font-display mt-4 text-3xl leading-tight sm:text-4xl">
                Four connected parts, built around the school.
              </h2>
              <img
                src={certificatesPhoto}
                alt="Four educators holding certificates of participation in front of a TEF Consultancy banner"
                className="mt-10 aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div data-reveal className="grid content-start gap-8 sm:grid-cols-2">
              {PARTS.map((part) => (
                <div key={part.title} className={`border-t-2 ${C.gold} pt-5`}>
                  <h3 className="font-display text-xl">{part.title}</h3>
                  <p className={`mt-3 leading-relaxed ${C.muted}`}>{part.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Editions */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div data-reveal className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${C.label}`}>
                Edition One · September 2026
              </p>
              <h2 className="font-display mt-4 text-3xl sm:text-4xl">The pilot in Ibadan.</h2>
              <p className={`mt-5 leading-relaxed ${C.muted}`}>
                On Tuesday 22 September 2026, from 2pm to 4pm, after school hours at the
                Ministry's request, the pilot ran at Wesley College of Science and
                Methodist Secondary Grammar School, Elekuro.
              </p>
              <p className={`mt-4 leading-relaxed ${C.muted}`}>
                It brought together health checks, leadership training, awards and
                certification, appreciation packages, and refreshments, games and gifts.
              </p>
              <img
                src={leafletPhoto}
                alt="Participants at a Grounded Educator Initiative session holding the programme's focus leaflet"
                className="mt-8 aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${C.label}`}>
                Edition Two · March 2027
              </p>
              <h2 className="font-display mt-4 text-3xl sm:text-4xl">Five schools. Thirty veteran teachers.</h2>
              <dl className="mt-8 grid grid-cols-3 gap-6">
                {[
                  ["5", "schools"],
                  ["30", "veteran teachers"],
                  ["20+", "years of service each"],
                ].map(([figure, label]) => (
                  <div key={label}>
                    <dt className="font-display text-4xl sm:text-5xl">{figure}</dt>
                    <dd className={`mt-1 text-sm ${C.muted}`}>{label}</dd>
                  </div>
                ))}
              </dl>
              <ul className={`mt-8 space-y-4 leading-relaxed ${C.muted}`}>
                <li>
                  <strong className={C.text}>Celebrate:</strong> a grand ceremony with dignitaries,
                  livestreamed, and a party with families and former students.
                </li>
                <li>
                  <strong className={C.text}>Train:</strong> capacity training for all teachers, and a
                  school improvement project for each.
                </li>
                <li>
                  <strong className={C.text}>Care:</strong> health checks for the veterans before the
                  party begins.
                </li>
              </ul>
              <img
                src={healthPhoto}
                alt="A health worker checking a participant's blood sugar at a screening table"
                className="mt-8 aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* SDGs */}
        <section className={`border-y ${C.gold} ${C.sand}`}>
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <h2 className="font-display text-3xl sm:text-4xl">How it connects to the Sustainable Development Goals</h2>
            <dl data-reveal className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {SDG_LINKS.map((sdg) => (
                <div key={sdg.goal} className={`border-t-2 ${C.gold} pt-5`}>
                  <dt className={`text-xs font-semibold uppercase tracking-[0.2em] ${C.label}`}>{sdg.goal}</dt>
                  <dd className="mt-2">
                    <span className="font-display block text-xl">{sdg.name}</span>
                    <span className={`mt-3 block leading-relaxed ${C.muted}`}>{sdg.body}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Partner */}
        <section id="partner" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-20 sm:px-8 lg:py-28">
          <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${C.label}`}>Partner</p>
          <h2 className="font-display mt-4 max-w-3xl text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Four ways to partner, from one school to the full programme.
          </h2>
          <div data-reveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNER_TIERS.map((tier, i) => (
              <article
                key={tier.name}
                className={`flex flex-col gap-4 border p-7 ${
                  i === 0 ? `${C.ink} ${C.onInk} border-[#2A211B]` : `${C.cream} border-[#CBBB9B]`
                }`}
              >
                <h3 className={`text-xs font-semibold uppercase tracking-[0.16em] ${i === 0 ? "text-[#D98E04]" : C.label}`}>
                  {tier.name}
                </h3>
                <p className="font-display text-3xl">{tier.amount}</p>
                <p className={`leading-relaxed ${i === 0 ? C.onInkMuted : C.muted}`}>{tier.body}</p>
              </article>
            ))}
          </div>
          <p className={`mt-8 text-sm ${C.muted}`}>
            Suggested contribution levels, not fixed fees. Recognition is agreed with each partner.
          </p>

          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-2xl">Other ways to come in</h3>
              <ul className={`mt-6 space-y-4 leading-relaxed ${C.muted}`}>
                <li><strong className={C.text}>Fund:</strong> sponsor the event, a school, or a single teacher. Gifts from ₦5,000 count.</li>
                <li><strong className={C.text}>Give in kind:</strong> souvenirs, food items and refreshments, credited at market value.</li>
                <li><strong className={C.text}>Open a door:</strong> introduce us to a school, a brand, an alumni group or a dignitary.</li>
                <li><strong className={C.text}>Honour a teacher:</strong> nominate or honour the teacher who shaped you.</li>
              </ul>
            </div>
            <div className={`${C.sand} p-8`}>
              <h3 className="font-display text-2xl">Start a conversation</h3>
              <p className={`mt-3 leading-relaxed ${C.muted}`}>
                Bank details are shared directly with each partner, so please get in touch first.
              </p>
              <div className="mt-6 space-y-3">
                <a href="mailto:theestherfestus@gmail.com" className="flex items-center gap-3 font-medium hover:underline">
                  <Mail className="h-4 w-4" aria-hidden="true" /> theestherfestus@gmail.com
                </a>
                <a href="tel:+2347034747571" className="flex items-center gap-3 font-medium hover:underline">
                  <Phone className="h-4 w-4" aria-hidden="true" /> +234 703 4747 571
                </a>
              </div>
              <a
                href="mailto:theestherfestus@gmail.com?subject=The%20Grounded%20Educator%20Initiative"
                className={`mt-8 inline-flex items-center gap-2 rounded-sm px-6 py-3 font-medium ${C.amber}`}
              >
                Write to us about partnering <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </div>

      <footer className={`${C.ink} ${C.onInkMuted}`}>
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>The Grounded Educator Initiative, a leadership development and appreciation programme of The Esther Festus Consultancy.</p>
          <Link to="/" className="underline underline-offset-4 hover:text-[#FBF6EC]">
            Back to the consultancy
          </Link>
        </div>
      </footer>
    </main>
  );
}
