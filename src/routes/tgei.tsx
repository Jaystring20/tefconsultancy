import { useEffect, type CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, Mail, Phone } from "lucide-react";
import { SiteNav, MobileTabBar } from "@/components/site-nav";
import { EditionCountdown } from "@/components/edition-countdown";

import audiencePhoto from "@/assets/tgei/audience.jpg";
import certificatesPhoto from "@/assets/tgei/certificates.jpg";
import leafletPhoto from "@/assets/tgei/leaflet.jpg";
import healthPhoto from "@/assets/tgei/healthcheck.jpg";

export const Route = createFileRoute("/tgei")({
  head: () => ({
    meta: [
      { title: "The Grounded Educator Initiative | The Esther Festus Consultancy" },
      {
        name: "description",
        content:
          "The Grounded Educator Initiative develops, equips and honours teachers across Oyo State: leadership training, wellness, appreciation and a school improvement challenge.",
      },
      { property: "og:title", content: "The Grounded Educator Initiative | The Esther Festus Consultancy" },
      {
        property: "og:description",
        content: "Honouring the teachers who shape every classroom, and the leaders those classrooms produce.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700;800&family=Hanken+Grotesk:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: TgeiPage,
});

// Palette, from the updated brochure. Teal is the main colour. Navy is an accent only.
// Gold stays distinct and is used for numbers, frames and buttons.
const PALETTE = {
  "--teal": "#0E1B36",
  "--teal-deep": "#16294F",
  "--teal-ink": "#0E1B36",
  "--cream": "#FBF8F1",
  "--sand": "#EFE4CE",
  "--gold": "#D4A437",
  "--gold-text": "#7A5600",
  "--navy": "#0E1B36",
  "--muted": "#4A5670",
  "--navy-2": "#16294F",
  "--body": "#D7DCE8",
} as const;

const DISPLAY = "'Bricolage Grotesque', system-ui, sans-serif";

// Reveal on scroll: content is visible by default. Animation only starts once JS runs,
// and never when the visitor prefers reduced motion.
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

// Tile motif from the Ogun site: a 4 by 2 block of quarter circles, half circles,
// triangles and squares. Decorative only, hidden from screen readers. One per section at most.
const TILE_COLORS = { gold: "#D4A437", navy: "#0E1B36", sand: "#EFE4CE", cream: "#FBF8F1", navy2: "#16294F" };
const TILE_PATTERN: [string, string][] = [
  ["quarter", "gold"], ["square", "navy2"], ["tri", "cream"], ["half", "sand"],
  ["half", "gold"], ["quarter", "navy"], ["square", "sand"], ["tri", "gold"],
];

function TileBlock({ className = "" }: { className?: string }) {
  const size = 80;
  return (
    <svg viewBox={`0 0 ${size * 4} ${size * 2}`} className={className} aria-hidden="true" focusable="false">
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

// Photo with a gold frame set behind it, as on the Ogun site.
function ArchPhoto({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden="true" className="absolute left-4 top-4 h-full w-full bg-[var(--gold)]" />
      <img
        src={src}
        alt={alt}
        className="relative h-full w-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

const PARTS = [
  {
    n: "01",
    title: "Capacity training",
    body: "A training day in every school: AI for educators, leadership and practical technology.",
  },
  {
    n: "02",
    title: "Appreciation",
    body: "A joint day that honours teachers with over 20 years of service.",
  },
  {
    n: "03",
    title: "Wellness",
    body: "Health checks for veteran teachers before the celebration begins.",
  },
  {
    n: "04",
    title: "School Improvement Challenge",
    body: "Each teacher solves a real problem in their school and presents it.",
  },
];

const CHAIN = [
  { step: "Teachers", body: "Gain leadership and technology skills, feel recognised, look after their health." },
  { step: "Classrooms", body: "Better teaching reaches every student, every term." },
  { step: "Schools", body: "Teachers propose and deliver practical improvements in their own schools." },
  { step: "Communities", body: "Better-led schools help students learn and strengthen the communities around them." },
];

// Five levels, as in the updated partnership brochure. Levels are suggestions, not fixed fees.
const PARTNER_TIERS = [
  {
    name: "Lead Impact Partner",
    amount: "₦2,000,000",
    slots: "Exclusive",
    body: "Presents Edition Two across all five schools, with the highest visibility at every moment.",
  },
  {
    name: "Gold Partner",
    amount: "₦1,000,000",
    slots: "Up to 3",
    body: "Owns one component: the training days, the grand ceremony or the appreciation packages.",
  },
  {
    name: "Silver Partner",
    amount: "₦500,000",
    slots: "One per school",
    body: "Stands behind one school's training day and improvement projects, and is named there.",
  },
  {
    name: "Supporting Partner",
    amount: "₦250,000",
    slots: "Open to all",
    body: "Contributes to training, teacher appreciation or project recognition.",
  },
  {
    name: "Honour a Teacher",
    amount: "₦50,000",
    slots: "Up to 30 places",
    body: "Honours one veteran teacher by name, with an award and appreciation package.",
  },
];

const SDG_LINKS = [
  { goal: "SDG 4", name: "Quality education", body: "Trains teachers in leadership, AI and practical technology use." },
  { goal: "SDG 3", name: "Good health and well-being", body: "Wellness support and health checks for teachers, including veterans." },
  { goal: "SDG 8", name: "Decent work and economic growth", body: "Recognises and supports teachers' professional growth and wellbeing." },
  { goal: "SDG 17", name: "Partnerships for the goals", body: "Brings government, business, foundations and communities together around schools." },
];

function TgeiPage() {
  useTgeiMotion();
  return (
    <main
      className="min-h-screen bg-[var(--cream)] text-[var(--navy)]"
      style={{ ...(PALETTE as CSSProperties), fontFamily: "'Hanken Grotesk', system-ui, sans-serif" }}
    >
      <style>{REVEAL_CSS}</style>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--gold)] focus:text-[var(--navy)] focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <header
        className="sticky top-0 z-50 bg-[var(--cream)] text-[var(--navy)] border-b border-[var(--gold)]/30"
        style={{
          ["--nav-panel" as string]: "var(--cream)",
          ["--nav-ink" as string]: "var(--teal-ink)",
          ["--nav-accent" as string]: "var(--gold)",
          ["--nav-accent-ink" as string]: "var(--teal-ink)",
        }}
      >
        <SiteNav
          brand={
            <Link to="/" className="text-base font-semibold sm:text-lg" style={{ fontFamily: DISPLAY }}>
              The Esther Festus Consultancy
            </Link>
          }
          bookHref="/tgei#partner"
          bookLabel="Partner"
        />
      </header>
      <MobileTabBar />

      <div id="main">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-12 lg:pb-28 lg:pt-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-text)]">
              A leadership development and appreciation programme
            </p>
            <h1
              className="mt-5 text-4xl font-bold leading-[1.05] text-[var(--navy)] sm:text-5xl lg:text-6xl"
              style={{ fontFamily: DISPLAY }}
            >
              Honouring the teachers who shape every classroom.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">
              The Grounded Educator Initiative develops, equips and honours teachers, so that schools improve and communities grow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#partner"
                className="inline-flex items-center gap-2 rounded-sm bg-[var(--gold)] px-6 py-3 font-semibold text-[var(--navy)] hover:brightness-95"
              >
                Partner with us <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#downloads"
                className="inline-flex items-center gap-2 rounded-sm border-2 border-[var(--gold)] px-6 py-3 font-semibold text-[var(--navy)] hover:bg-[var(--sand)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" /> Download the brochure
              </a>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-2 gap-6 border-t border-[var(--gold)]/40 pt-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-text)]">Edition One</dt>
                <dd className="mt-1 text-sm">22 September 2026, two schools in Ibadan</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-text)]">Edition Two</dt>
                <dd className="mt-1 text-sm">March 2027, five schools, 30 veteran teachers</dd>
              </div>
            </dl>
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-text)]">Countdown to Edition Two</p>
              <EditionCountdown className="mt-3 text-[var(--navy)]" />
            </div>
          </div>
          <ArchPhoto
            src={audiencePhoto}
            alt="Teachers and guests seated in a school hall during a Grounded Educator Initiative session"
            className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          />
        </section>

        {/* The chain: the one navy band */}
        <section className="bg-[var(--navy-2)] text-[var(--cream)]">
          <div className="relative overflow-hidden mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <TileBlock className="pointer-events-none absolute right-5 top-10 w-40 sm:right-8 sm:w-56" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">The case</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl" style={{ fontFamily: DISPLAY }}>
              When teachers grow, classrooms, schools and communities grow with them.
            </h2>
            <ol data-reveal className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {CHAIN.map((c, i) => (
                <li key={c.step} className="border-t-2 border-[var(--gold)] pt-6">
                  <span className="text-5xl font-bold text-[var(--gold)]" style={{ fontFamily: DISPLAY }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-xl font-bold" style={{ fontFamily: DISPLAY }}>{c.step}</h3>
                  <p className="mt-3 leading-relaxed text-[var(--body)]">{c.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Problem */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-text)]">The problem</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-[var(--navy)] sm:text-4xl lg:text-5xl" style={{ fontFamily: DISPLAY }}>
            Teachers hold every school together. Few are invested in.
          </h2>
          <div data-reveal className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              ["01", "Leadership", "Little structured training that treats teachers as leaders."],
              ["02", "Recognition", "Decades of service, rarely honoured in public."],
              ["03", "Wellness", "Pressure that builds quietly and is read as a personal failing."],
            ].map(([n, title, body]) => (
              <div key={title} className="border-t border-[var(--gold)] pt-6">
                <span className="text-4xl font-bold text-[var(--gold-text)]" style={{ fontFamily: DISPLAY }}>{n}</span>
                <h3 className="mt-3 text-xl font-bold" style={{ fontFamily: DISPLAY }}>{title}</h3>
                <p className="mt-3 leading-relaxed text-[var(--muted)]">{body}</p>
              </div>
            ))}
          </div>
          <figure className="mt-16 max-w-4xl bg-[var(--navy-2)] p-10 text-[var(--cream)] sm:p-14">
            <span aria-hidden="true" className="block text-7xl font-bold leading-none text-[var(--gold)]" style={{ fontFamily: DISPLAY }}>&ldquo;</span>
            <blockquote className="mt-2 text-2xl font-semibold leading-snug sm:text-3xl" style={{ fontFamily: DISPLAY }}>
              Burnout is not weakness. It is what happens when people give for years and nobody gives back.
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 text-sm text-[var(--body)]">
              <span aria-hidden="true" className="h-px w-12 bg-[var(--gold)]" />
              From the Initiative&rsquo;s concept note
            </figcaption>
          </figure>
        </section>

        {/* Programme */}
        <section id="programme" className="scroll-mt-6 bg-[var(--sand)]">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-28">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-text)]">The programme</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-[var(--navy)] sm:text-4xl" style={{ fontFamily: DISPLAY }}>
                Four parts, rooted in the school itself.
              </h2>
              <ArchPhoto
                src={certificatesPhoto}
                alt="Four educators holding certificates of participation in front of a TEF Consultancy banner"
                className="mt-12 aspect-[4/3] w-full max-w-md"
              />
            </div>
            <div data-reveal className="grid content-start gap-10 sm:grid-cols-2">
              {PARTS.map((p) => (
                <div key={p.title} className="border-t border-[var(--gold)] pt-5">
                  <span className="text-4xl font-bold text-[var(--gold-text)]" style={{ fontFamily: DISPLAY }}>{p.n}</span>
                  <h3 className="mt-3 text-xl font-bold" style={{ fontFamily: DISPLAY }}>{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-[var(--muted)]">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Editions */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div data-reveal className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-text)]">Edition One · 22 September 2026</p>
              <h2 className="mt-4 text-3xl font-bold text-[var(--navy)] sm:text-4xl" style={{ fontFamily: DISPLAY }}>
                Edition One ran in two Ibadan schools.
              </h2>
              <dl className="mt-8 grid grid-cols-3 gap-6">
                {[
                  ["2", "schools"],
                  ["5", "parts on the day"],
                  ["2", "hours, after school"],
                ].map(([f, l]) => (
                  <div key={l}>
                    <dt className="text-4xl font-bold text-[var(--gold-text)]" style={{ fontFamily: DISPLAY }}>{f}</dt>
                    <dd className="mt-1 text-sm text-[var(--muted)]">{l}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 leading-relaxed text-[var(--muted)]">
                Tuesday 22 September 2026, 2pm to 4pm, after school hours at the Ministry's request. Wesley College of Science and Methodist Secondary Grammar School, Elekuro.
              </p>
              <ArchPhoto
                src={leafletPhoto}
                alt="Participants at a Grounded Educator Initiative session holding the programme's focus leaflet"
                className="mt-10 aspect-[4/3] w-full max-w-md"
              />
            </div>
            <div className="bg-[var(--navy-2)] p-8 text-[var(--cream)] sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">Edition Two · March 2027</p>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl" style={{ fontFamily: DISPLAY }}>
                We will honour 30 veteran teachers across five schools.
              </h2>
              <dl className="mt-8 grid grid-cols-3 gap-6">
                {[
                  ["5", "schools"],
                  ["30", "veteran teachers"],
                  ["20+", "years in the classroom, each"],
                ].map(([f, l]) => (
                  <div key={l}>
                    <dt className="text-5xl font-bold text-[var(--gold)]" style={{ fontFamily: DISPLAY }}>{f}</dt>
                    <dd className="mt-1 text-sm text-[var(--body)]">{l}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-8 space-y-4 leading-relaxed text-[var(--body)]">
                <li><strong className="text-[var(--cream)]">Celebrate.</strong> A grand ceremony with dignitaries, livestreamed, then a party with families and former students.</li>
                <li><strong className="text-[var(--cream)]">Train.</strong> Capacity training for all teachers in the five schools, with a school project each.</li>
                <li><strong className="text-[var(--cream)]">Care.</strong> Health checks for the veterans on the day, before the event begins.</li>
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
        <section className="border-t-4 border-[var(--gold)] bg-[var(--cream)]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <h2 className="text-3xl font-bold text-[var(--navy)] sm:text-4xl" style={{ fontFamily: DISPLAY }}>
              Supports the Sustainable Development Goals
            </h2>
            <dl data-reveal className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {SDG_LINKS.map((s) => (
                <div key={s.goal} className="border-t-2 border-[var(--gold)] pt-5">
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold-text)]">{s.goal}</dt>
                  <dd className="mt-2">
                    <span className="block text-xl font-bold" style={{ fontFamily: DISPLAY }}>{s.name}</span>
                    <span className="mt-3 block leading-relaxed text-[var(--muted)]">{s.body}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Partner */}
        <section id="partner" className="scroll-mt-6 bg-[var(--cream)] text-[var(--navy)]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-text)]">Partner</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl" style={{ fontFamily: DISPLAY }}>
              Five ways to partner, from one teacher to the full programme.
            </h2>
            <div data-reveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {PARTNER_TIERS.map((tier, i) => (
                <article
                  key={tier.name}
                  className={`flex flex-col gap-3 p-6 ${
                    i === 0 ? "bg-[var(--gold)] text-[var(--navy)]" : "bg-[var(--navy-2)] text-[var(--cream)]"
                  }`}
                >
                  <h3 className={`text-xs font-semibold uppercase tracking-[0.14em] ${i === 0 ? "text-[var(--navy)]" : "text-[var(--gold)]"}`}>
                    {tier.name}
                  </h3>
                  <p className="text-3xl font-bold" style={{ fontFamily: DISPLAY }}>{tier.amount}</p>
                  <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${i === 0 ? "text-[var(--navy)]" : "text-[var(--body)]"}`}>
                    {tier.slots}
                  </p>
                  <p className={`leading-relaxed ${i === 0 ? "text-[var(--cream)]" : "text-[var(--body)]"}`}>{tier.body}</p>
                </article>
              ))}
            </div>
            <p className="mt-8 text-sm text-[var(--muted)]">
              Suggested levels, not fixed fees. Gifts in kind and media support are welcome and credited at market value.
            </p>

            <div className="mt-16 grid gap-10 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold" style={{ fontFamily: DISPLAY }}>Other ways to come in</h3>
                <ul className="mt-6 space-y-4 leading-relaxed text-[var(--muted)]">
                  <li><strong className="text-[var(--navy)]">Fund</strong> an event, a school or a single teacher.</li>
                  <li><strong className="text-[var(--navy)]">Give in kind</strong>, such as souvenirs, food and refreshments.</li>
                  <li><strong className="text-[var(--navy)]">Open a door</strong> to a school, a brand, an alumni group or a dignitary.</li>
                  <li><strong className="text-[var(--navy)]">Honour a teacher</strong> who shaped you.</li>
                </ul>
              </div>
              <div className="border border-[var(--gold)]/40 p-8 text-[var(--navy)]">
                <h3 className="text-2xl font-bold text-[var(--navy)]" style={{ fontFamily: DISPLAY }}>Start a conversation</h3>
                <p className="mt-3 leading-relaxed text-[var(--muted)]">
                  Bank details are shared directly with each partner, so please get in touch first.
                </p>
                <div className="mt-6 space-y-3 font-semibold">
                  <a href="mailto:theestherfestus@gmail.com" className="flex items-center gap-3 hover:underline">
                    <Mail className="h-4 w-4" aria-hidden="true" /> theestherfestus@gmail.com
                  </a>
                  <a href="tel:+2347034747571" className="flex items-center gap-3 hover:underline">
                    <Phone className="h-4 w-4" aria-hidden="true" /> +234 703 474 7571
                  </a>
                </div>
                <a
                  href="mailto:theestherfestus@gmail.com?subject=The%20Grounded%20Educator%20Initiative"
                  className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[var(--gold)] px-6 py-3 font-semibold text-[var(--navy)] hover:brightness-95"
                >
                  Write to us about partnering <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Downloads */}
        <section id="downloads" className="scroll-mt-6 bg-[var(--cream)]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-text)]">Brochures</p>
            <h2 className="mt-4 text-3xl font-bold text-[var(--navy)] sm:text-4xl" style={{ fontFamily: DISPLAY }}>
              Read more, and share it.
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Programme brochure",
                  body: "What the programme is, the editions and how it works.",
                  pdf: "/downloads/tgei-programme-brochure.pdf",
                  ppt: "/downloads/tgei-programme-brochure.pptx",
                },
                {
                  title: "Partnership brochure",
                  body: "Partner levels, what partners gain and how to give.",
                  pdf: "/downloads/tgei-partnership-brochure.pdf",
                  ppt: "/downloads/tgei-partnership-brochure.pptx",
                },
              ].map((b) => (
                <div key={b.title} className="flex flex-col gap-4 border-2 border-[var(--gold)] p-6 text-[var(--navy)]">
                  <div>
                    <p className="text-lg font-bold" style={{ fontFamily: DISPLAY }}>{b.title}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{b.body}</p>
                  </div>
                  <a
                    href={b.pdf}
                    download
                    className="inline-flex items-center justify-center gap-2 bg-[var(--gold)] px-5 py-3 font-semibold text-[var(--navy)] hover:brightness-95"
                  >
                    <Download className="h-5 w-5" aria-hidden="true" /> Download PDF
                  </a>
                  <a href={b.ppt} download className="self-start text-sm font-medium text-[var(--navy)] underline underline-offset-4 hover:text-[var(--gold-text)]">
                    Or download the PowerPoint version
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <footer className="bg-[var(--navy-2)] text-[var(--body)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>The Grounded Educator Initiative, a leadership development and appreciation programme of The Esther Festus Consultancy.</p>
          <Link to="/" className="font-semibold underline underline-offset-4 hover:text-[var(--cream)]">
            Back to the consultancy
          </Link>
        </div>
      </footer>
    </main>
  );
}
