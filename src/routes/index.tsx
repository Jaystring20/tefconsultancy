import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { saveLead } from "@/lib/leads.functions";
import {
  ArrowRight,
  Calendar,
  Mic,
  Users,
  Compass,
  Sparkles,
  Mail,
  MessageCircle,
  Quote,
  Download,
  BookOpen,
  Check,
} from "lucide-react";
import estherImg from "@/assets/esther.jpg";
import heroConsultationImg from "@/assets/hero-consultation.jpg";
const heroImg = heroConsultationImg;
import speakingImg from "@/assets/speaking-new.png";
import teacherImg from "@/assets/teacher.jpg";
import coachingImg from "@/assets/coaching.png";
import logoImg from "@/assets/logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Esther Festus Consultancy — Leadership & Wellness" },
      {
        name: "description",
        content:
          "Helping CEOs, founders and organizations build healthy leadership cultures, improve team performance, and lead without burnout.",
      },
      { property: "og:title", content: "The Esther Festus Consultancy — Leadership & Wellness" },
      {
        property: "og:description",
        content:
          "Helping CEOs, founders and organizations build healthy leadership cultures, improve team performance, and lead without burnout.",
      },
      { property: "og:url", content: "https://tefconsultancy.lovable.app/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "The Esther Festus Consultancy — Leadership & Wellness" },
      {
        name: "twitter:description",
        content:
          "Helping CEOs, founders and organizations build healthy leadership cultures, improve team performance, and lead without burnout.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://tefconsultancy.lovable.app/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "The Esther Festus Consultancy",
          url: "https://tefconsultancy.lovable.app/",
          logo: "https://tefconsultancy.lovable.app/favicon.ico",
          description:
            "Leadership and wellness consulting for CEOs, founders and organizations.",
          founder: { "@type": "Person", name: "Esther Festus" },
          sameAs: ["https://instagram.com/theestherfestus"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Leadership and Wellness Consulting",
          provider: {
            "@type": "Organization",
            name: "The Esther Festus Consultancy",
            url: "https://tefconsultancy.lovable.app/",
          },
          areaServed: "Global",
          description:
            "Executive coaching, leadership workshops, team development programs, leadership retreats, and speaking engagements designed to build healthier leadership cultures and prevent burnout.",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Engagements",
            itemListElement: [
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Executive Coaching" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Leadership Workshops" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Team Development Programs" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Leadership Retreats" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Speaking Engagements" } },
            ],
          },
        }),
      },
    ],
  }),
  component: Home,
});

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <img
            src={logoImg}
            alt="The Esther Festus Consultancy logo"
            width={36}
            height={36}
            className="h-9 w-9 object-contain"
          />
          <span className="font-display text-lg tracking-tight">&nbsp;The Esther Festus</span>
          <span className="hidden sm:inline text-[10px] uppercase tracking-[0.25em] text-muted-foreground border-l border-border pl-2 ml-1">
            Consultancy
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#problem" className="hover:text-foreground transition">Approach</a>
          <a href="#services" className="hover:text-foreground transition">Services</a>
          <a href="#about" className="hover:text-foreground transition">About</a>
          <a href="/blog" className="hover:text-foreground transition">Journal</a>
          <a href="/resources" className="hover:text-foreground transition">Resources</a>
          <a href="#contact" className="hover:text-foreground transition">Contact</a>
        </nav>
        <a
          href="#contact"
          onClick={() => trackEvent("consultation_click", { source: "nav" })}
          className="inline-flex items-center gap-2 text-sm bg-primary text-primary-foreground px-4 py-2 rounded-sm hover:opacity-90 transition"
        >
          Book Consultation <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}

function HeroLeadForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source: "hero", interests: ["consultation", "workshop"] }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        trackEvent("lead_capture", { source: "hero" });
      } else {
        setError(data.error || "Something went wrong.");
      }
    } catch {
      setError("Unable to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="mt-8 p-4 border border-gold/40 rounded-sm bg-gold/5">
        <p className="text-sm text-foreground">
          <span className="font-medium">Thank you.</span> You will receive updates on consultations and workshops.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
        Get consultation & workshop updates
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value.slice(0, 255))}
          maxLength={255}
          placeholder="you@company.com"
          className="flex-1 min-w-0 bg-transparent border-b border-border focus:border-gold outline-none py-2.5 text-foreground placeholder:text-muted-foreground text-sm"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-sm text-sm tracking-wide hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
        >
          {loading ? "Saving..." : "Stay Updated"}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
      <p className="mt-2 text-[11px] text-muted-foreground/60 leading-relaxed">
        One email when it matters. No sequences. Unsubscribe any time.
      </p>
    </form>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-end overflow-hidden">
      <img
        src={heroImg}
        alt="Esther Festus in consultation"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover object-[20%_30%] lg:object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
      <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-background/60 via-background/20 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pb-20 pt-32 w-full">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              Leadership · Wellness · Impact
            </span>
          </div>
          <h1 className="font-display text-[2.5rem] sm:text-5xl lg:text-[4.25rem] leading-[1.05] text-foreground">
            Great leadership is not built on pressure.
            <span className="block italic text-foreground/80">
              It is built on clarity, wellness, and structure.
            </span>
          </h1>
          <p className="mt-8 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
            We help leaders and organizations build healthier leadership cultures that
            improve performance, strengthen teams, and prevent burnout.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#contact"
              onClick={() => trackEvent("consultation_click", { source: "hero" })}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-sm text-sm tracking-wide hover:opacity-90 transition"
            >
              Book a Consultation <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 border border-foreground/30 text-foreground px-6 py-3.5 rounded-sm text-sm tracking-wide hover:bg-foreground hover:text-background transition"
            >
              Explore Services
            </a>
          </div>
          <HeroLeadForm />
        </div>
      </div>
    </section>
  );
}

function Problem() {
  const items = [
    "Burnout",
    "Poor communication",
    "Culture misalignment",
    "Emotional pressure",
    "Lack of clarity in expectations",
    "Weak team structure",
  ];
  return (
    <section id="problem" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <span className="text-[11px] uppercase tracking-[0.3em] text-gold">01 — The Reality</span>
          <h2 className="font-display lg:text-5xl mt-6 leading-[1.1] text-3xl">
            Most leadership problems are not skill problems.
          </h2>
        </div>
        <div className="lg:col-span-7 lg:pl-10 lg:border-l border-border">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Most organizations struggle not because their leaders are incompetent.
            They struggle because the weight beneath the role is rarely addressed.
          </p>
          <ul className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-5">
            {items.map((item, i) => (
              <li key={item} className="flex items-baseline gap-4 py-3 border-b border-border/70">
                <span className="text-xs text-gold tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Solution() {
  const focus = [
    "Leadership development",
    "Team culture transformation",
    "Executive coaching",
    "Organizational alignment",
    "Leadership wellness systems",
  ];
  return (
    <section className="relative py-28 lg:py-36 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl">
          <span className="text-[11px] uppercase tracking-[0.3em] text-gold-soft">
            02 — The Approach
          </span>
          <h2 className="font-display lg:text-5xl mt-6 leading-[1.1] text-3xl">
            A healthier way to lead and grow organizations.
          </h2>
          <p className="mt-8 text-lg text-primary-foreground/70 leading-relaxed">
            The Esther Festus Consultancy helps leaders build systems that improve
            both performance and wellbeing so growth is sustainable, and culture is
            something people actually want to belong to.
          </p>
        </div>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-primary-foreground/10">
          {focus.map((f) => (
            <div
              key={f}
              className="bg-primary p-8 hover:bg-primary-foreground/5 transition group"
            >
              <Sparkles className="h-5 w-5 text-gold mb-6 opacity-80" />
              <h3 className="font-display text-xl leading-snug">{f}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      title: "Executive Coaching",
      desc: "For leaders who want clarity, confidence, and emotional stability.",
      icon: Compass,
    },
    {
      title: "Leadership Workshops",
      desc: "For organizations building strong leadership culture.",
      icon: Users,
    },
    {
      title: "Team Development Programs",
      desc: "For improving collaboration and performance.",
      icon: Users,
    },
    {
      title: "Leadership Retreats",
      desc: "For deep transformation and alignment.",
      icon: Sparkles,
    },
    {
      title: "Speaking Engagements",
      desc: "For conferences, churches, and corporate events.",
      icon: Mic,
    },
    {
      title: "Leadership Resources",
      desc: "Workbooks and books to help you lead with clarity anywhere, anytime.",
      icon: BookOpen,
      href: "/resources",
    },
  ];
  return (
    <section id="services" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
              03 — Services
            </span>
            <h2 className="font-display lg:text-5xl mt-6 leading-[1.1] text-3xl">
              Engagements built around the leader and the system around them.
            </h2>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {services.map((s) => {
            const Icon = s.icon;
            const linkHref = (s as { href?: string }).href ?? "#contact";
            const linkLabel = (s as { href?: string }).href ? "Browse resources" : "Inquire";
            return (
              <article
                key={s.title}
                className="bg-background p-10 group hover:bg-secondary/60 transition"
              >
                <Icon className="h-6 w-6 text-gold mb-8" strokeWidth={1.25} />
                <h3 className="font-display text-2xl mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                <a
                  href={linkHref}
                  className="mt-8 inline-flex items-center gap-2 text-sm text-foreground opacity-0 group-hover:opacity-100 transition"
                >
                  {linkLabel} <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </article>
            );
          })}
          <div className="bg-secondary/40 p-10 flex flex-col justify-between">
            <p className="font-display leading-snug text-xl">
              "If leadership is heavy, it may be time for a different approach."
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 text-sm text-foreground"
            >
              Start a conversation <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-28 lg:py-36 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={estherImg}
              alt="Esther Festus, leadership and wellness consultant"
              width={1024}
              height={1280}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/80 to-transparent">
              <p className="font-display text-lg">Esther Festus</p>
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mt-1">
                Managing Director
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
            04 — About
          </span>
          <h2 className="font-display lg:text-5xl mt-6 leading-[1.1] text-3xl">
            Leadership begins with the leader.
          </h2>
          <div className="mt-8 space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p className="text-gold font-medium tracking-wide">
              Leadership · Wellness · Impact
            </p>
            <p>
              Her work sits at the intersection of executive performance and human
              wholeness, equipping CEOs, founders, and organizations with the
              structure, language, and inner steadiness required to lead well over time.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { k: "5+", v: "Years guiding leaders" },
              { k: "13+", v: "Organizations served" },
              { k: "100%", v: "Confidential engagements" },
            ].map((s) => (
              <div key={s.v}>
                <p className="font-display text-3xl text-foreground">{s.k}</p>
                <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mt-2">
                  {s.v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    {
      q: "Before working with The Esther Festus Consultancy, I was constantly exhausted trying to lead my team while managing my personal responsibilities. Esther helped me build healthier leadership habits, improve communication with my staff, and become more intentional about my wellbeing. The transformation in my confidence, structure, and effectiveness has been remarkable.",
      a: "Operations Manager, Ibadan",
      role: "FEMI LAWAL",
    },
    {
      q: "What stood out for me was how practical the sessions were. This was not just motivational speaking. TEF helped me identify leadership gaps affecting my business growth and team culture. Within weeks, I noticed better staff accountability, clearer communication, and improved productivity",
      a: "Founder, Business Owner",
      role: "JANE EMMANUEL",
    },
    {
      q: "Our hotel needed more than staff training; we needed a leadership culture shift, although we didn't know it at the time. Esther brought clarity, professionalism, and wellness-focused leadership strategies that helped our supervisors manage people more effectively without burnout. The impact was visible almost immediately. Our guests review improved and we have more returning guests than before all within 3 months.",
      a: "Hotel Operations Supervisor",
      role: "MICHAEL OLAOLUWA",
    },
    {
      q: "I struggled with confidence, structure, and consistency as a young leader. Working with The Esther Festus Consultancy helped me understand leadership beyond titles. I became more disciplined, emotionally aware, and intentional in the way I lead and relate with people. Esther has a way of helping me through my issues and bring up solutions I did not know I was capable of. She is always calm, understanding and helpful with strategic solutions while guiding me through implementation.",
      a: "Team Lead, Media & Communications",
      role: "YOHANNA MUSA",
    },
    {
      q: "As a growing church, we thought we knew how to lead effectively until Esther using her unique ability helped us combine leadership development with personal wellness and emotional intelligence. Our team became more united, more self-aware, and more committed after the workshop. It sparked conversations and changes we genuinely needed as leaders. She helped train our church leaders and guided us and now we have better relationships amongst church leadership and the congregation. The congregation celebrates the change and is impressed by the leadership sudden change.",
      a: "Church Media Coordinator",
      role: "JOHN IREOLUWA AJAGBE",
    },
    {
      q: "The leadership workshop organized by The Esther Festus Consultancy was one of the most impactful sessions I've attended in years. It was practical, deeply reflective, and professionally delivered. Esther created an atmosphere where leaders could honestly evaluate themselves, improve communication, and learn how to lead without losing themselves in the process. Our team left with clarity, renewed motivation, and actionable strategies. The improvement was reflected in our team even months after the workshop.",
      a: "Senior Administrative Officer",
      role: "IKECHUKWU OBINNA",
    },
  ];
  return (
    <section className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
            05 — Impact
          </span>
          <h2 className="font-display lg:text-5xl mt-6 leading-[1.1] text-3xl">
            Outcomes leaders confidently describe.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-px bg-border">
          {items.map((t) => (
            <figure key={t.q} className="bg-background p-10">
              <Quote className="h-6 w-6 text-gold mb-6" strokeWidth={1.25} />
              <blockquote className="font-display leading-snug text-lg font-normal">
                {t.q}
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-border text-sm">
                <span className="text-foreground">{t.a}</span>
                <span className="block text-muted-foreground text-xs uppercase tracking-[0.2em] mt-1">
                  {t.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-16 grid md:grid-cols-2 gap-px bg-border">
          <img
            src={speakingImg}
            alt="Esther speaking at a leadership conference"
            width={1280}
            height={896}
            loading="lazy"
            className="w-full h-72 object-cover"
          />
          <img
            src={coachingImg}
            alt="One-on-one executive coaching session"
            width={1280}
            height={896}
            loading="lazy"
            className="w-full h-72 object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-28 lg:py-36 bg-primary text-primary-foreground">
      <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <span className="text-[11px] uppercase tracking-[0.3em] text-gold-soft">
          06 — Next Step
        </span>
        <h2 className="font-display text-4xl lg:text-6xl mt-6 leading-[1.05]">
          If leadership is heavy, it may be time for a different approach.
        </h2>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <a
            href="#contact"
            onClick={() => trackEvent("consultation_click", { source: "cta_section" })}
            className="inline-flex items-center gap-2 bg-gold text-primary px-6 py-3.5 rounded-sm text-sm tracking-wide hover:opacity-90 transition"
          >
            <Calendar className="h-4 w-4" /> Book a Consultation
          </a>
          <a
            href="#contact"
            onClick={() => trackEvent("speaking_click", { source: "cta_section" })}
            className="inline-flex items-center gap-2 border border-primary-foreground/40 px-6 py-3.5 rounded-sm text-sm tracking-wide hover:bg-primary-foreground hover:text-primary transition"
          >
            <Mic className="h-4 w-4" /> Invite The Esther Festus to Speak
          </a>
          <a
            href="#contact"
            onClick={() => trackEvent("workshop_click", { source: "cta_section" })}
            className="inline-flex items-center gap-2 border border-primary-foreground/40 px-6 py-3.5 rounded-sm text-sm tracking-wide hover:bg-primary-foreground hover:text-primary transition"
          >
            <Users className="h-4 w-4" /> Request a Workshop
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
            07 — Contact
          </span>
          <h2 className="font-display text-4xl lg:text-5xl mt-6 leading-[1.1]">
            Begin a quiet conversation.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Share a few details about your organization or the season you are leading
            through. Every enquiry is read personally and answered within two business
            days.
          </p>
          <div className="mt-10 space-y-5 text-sm">
            <a href="mailto:theestherfestus@gmail.com" className="flex items-center gap-3 text-foreground/90 hover:text-foreground">
              <Mail className="h-4 w-4 text-gold" />
              <span>theestherfestus@gmail.com</span>
            </a>
            <a href="https://wa.me/2347034747571" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-foreground/90 hover:text-foreground">
              <svg className="h-4 w-4 text-gold" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span>+2347034747571</span>
            </a>
            <a href="#" className="flex items-center gap-3 text-foreground/90 hover:text-foreground">
              <Calendar className="h-4 w-4 text-gold" />
              <span>Open booking calendar</span>
            </a>
            <a href="https://instagram.com/theestherfestus" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("instagram_click")} className="flex items-center gap-3 text-foreground/90 hover:text-foreground">
              <svg className="h-4 w-4 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>theestherfestus</span>
            </a>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            trackEvent("contact_submit");
            setSent(true);
          }}
          className="lg:col-span-7 bg-card border border-border p-8 lg:p-10 space-y-6"
        >
          <div className="grid sm:grid-cols-2 gap-6">
            <Field label="Name" name="name" required />
            <Field label="Email" name="email" type="email" required />
          </div>
          <Field label="Organization" name="org" />
          <div>
            <label htmlFor="contact-message" className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-2 text-foreground resize-none"
              placeholder="What are you leading through right now?"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-sm text-sm tracking-wide hover:opacity-90 transition"
          >
            {sent ? "Thank you — we’ll be in touch" : "Send & Request Booking"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-2 text-foreground"
      />
    </div>
  );
}

function Footer() {
  return footerEl();
}

function LeadMagnet() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    const el = document.getElementById("guide");
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trackEvent("guide_view");
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const bullets = [
    "Audit your own clarity, energy, and emotional bandwidth",
    "Replace pressure with structure that scales",
    "Build a culture people actually want to belong to",
    "Protect leadership wellness as a strategic discipline",
  ];

  return (
    <section id="guide" className="py-28 lg:py-36 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="lg:col-span-6">
          <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
            Complimentary Guide
          </span>
          <h2 className="font-display text-4xl lg:text-5xl mt-6 leading-[1.1]">
            Leading From Wholeness.
            <span className="block italic text-foreground/70">
              A quiet handbook for executives.
            </span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed max-w-lg">
            A five-part guide drawn from years of coaching CEOs and founders. This
            is a practical framework for sustainable performance, healthier teams,
            and leadership that does not cost you your wellbeing.
          </p>
          <ul className="mt-8 space-y-3 max-w-lg">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-foreground/90">
                <Check className="h-4 w-4 text-gold mt-0.5 shrink-0" strokeWidth={1.75} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="bg-background border border-border p-8 lg:p-10 relative">
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="h-5 w-5 text-gold" strokeWidth={1.5} />
              <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                Free PDF · 6 pages
              </span>
            </div>

            {submitted ? (
              <div className="py-6">
                <h3 className="font-display text-2xl mb-3">Your guide is ready.</h3>
                <p className="text-muted-foreground mb-8">
                  We have also sent a copy to {email}. Read it slowly — it is meant to
                  be returned to.
                </p>
                <a
                  href="/leadership-wellness-guide.pdf"
                  download
                  onClick={() => trackEvent("guide_download", { source: "post_submit" })}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-sm text-sm tracking-wide hover:opacity-90 transition"
                >
                  <Download className="h-4 w-4" />
                  <span>Download the Guide</span>
                </a>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!email.trim() || !consent) return;
                  trackEvent("guide_submit");
                  trackEvent("guide_download", { source: "auto" });
                  setSubmitted(true);
                  if (typeof window !== "undefined") {
                    const link = document.createElement("a");
                    link.href = "/leadership-wellness-guide.pdf";
                    link.download = "leadership-wellness-guide.pdf";
                    link.click();
                  }
                }}
                className="space-y-5"
              >
                <h3 className="font-display text-2xl leading-snug">
                  Receive the guide.
                </h3>
                <div>
                  <label htmlFor="lm-name" className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    Name
                  </label>
                  <input
                    id="lm-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value.slice(0, 100))}
                    maxLength={100}
                    className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-2 text-foreground"
                  />
                </div>
                <div>
                  <label htmlFor="lm-email" className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    Email
                  </label>
                  <input
                    id="lm-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value.slice(0, 255))}
                    maxLength={255}
                    placeholder="you@company.com"
                    className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-2 text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <label className="flex items-start gap-3 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-primary"
                  />
                  <span className="text-xs text-muted-foreground leading-relaxed">
                    I agree to receive this guide and understand my data will be handled according to the privacy notice below.
                  </span>
                </label>
                <button
                  type="submit"
                  disabled={!consent}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-sm text-sm tracking-wide hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Download className="h-4 w-4" />
                  <span>Send Me the Guide</span>
                </button>
                <p className="text-xs text-muted-foreground/70 pt-1 leading-relaxed">
                  Your information is kept confidential. We collect only your name and email to deliver the guide. You may unsubscribe at any time. We do not share your data with third parties.
                </p>
                <p className="text-xs text-muted-foreground pt-1">
                  One email. No follow-up sequences. Unsubscribe any time.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function footerEl() {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-wrap items-center justify-between gap-6 text-sm text-muted-foreground">
        <div>
          <p className="font-display text-foreground text-lg">The Esther Festus Consultancy</p>
          <p className="text-xs mt-1">Leadership · Wellness · Impact</p>
        </div>
        <p className="text-xs">© {new Date().getFullYear()} The Esther Festus Consultancy. All rights reserved.</p>
      </div>
    </footer>
  );
}

function WhatsApp() {
  return (
    <a
      href="https://wa.me/2347034747571"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-105 transition"
    >
      <MessageCircle className="h-5 w-5" />
    </a>
  );
}

function GroundedEducator() {
  const pillars = [
    {
      icon: Users,
      t: "Leadership Skills",
      d: "Practical classroom and team leadership training that helps teachers lead with confidence beyond the blackboard.",
    },
    {
      icon: Sparkles,
      t: "Wellness & Health Checks",
      d: "Free health checks, emotional strength and burnout-prevention tools — because teachers who are well raise students who thrive.",
    },
    {
      icon: BookOpen,
      t: "Gifts, Souvenirs & Refreshments",
      d: "Souvenir packs with food and hygiene essentials, plus refreshments — reminders that every teacher is seen, valued, and celebrated.",
    },
  ];
  return (
    <section id="grounded-educator" className="py-28 lg:py-36 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
            06 — Social Impact
          </span>
          <h2 className="font-display lg:text-5xl mt-6 leading-[1.1] text-3xl">
            The Grounded Educator Initiative.
          </h2>
          <div className="mt-8 space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Our social project dedicated to the teachers who shape the
              future. The Grounded Educator Initiative appreciates, equips,
              and celebrates public school educators — helping them lead from
              wholeness, not exhaustion.
            </p>
            <p>
              When one teacher is grounded, an entire classroom feels it.
              When a school of teachers is grounded, a whole community rises.
              Every edition multiplies outward — into calmer classrooms,
              stronger families, and a healthier society.
            </p>
            <p>
              Held three to four times a year with the backing of the{" "}
              <span className="text-foreground font-medium">
                Ministry of Education, Oyo State
              </span>
              , each edition combines leadership training, wellness support
              and free health checks, gifts and souvenir packs, and
              refreshments that make every teacher feel truly seen.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              {[
                { d: "September 22, 2026", l: "Next edition" },
                { d: "January 2027", l: "Following edition" },
              ].map((e) => (
                <div
                  key={e.d}
                  className="border border-gold/40 bg-card px-5 py-4 flex items-center gap-4"
                >
                  <Calendar className="h-5 w-5 text-gold" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                      {e.l}
                    </p>
                    <p className="font-display text-lg mt-1">{e.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 grid sm:grid-cols-3 gap-8">
            {pillars.map((p) => (
              <div key={p.t}>
                <p.icon className="h-5 w-5 text-gold" />
                <p className="font-display text-lg mt-3">{p.t}</p>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 order-1 lg:order-2">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={teacherImg}
              alt="A public school teacher celebrated with a certificate and gift pack while colleagues enjoy refreshments and a health check"
              width={1024}
              height={1024}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/80 to-transparent">
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                3–4 editions a year · Oyo State
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-12 grid lg:grid-cols-3 gap-10 lg:gap-12 mt-4">
          <div className="border border-border bg-card p-8 lg:p-10">
            <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
              Partner With Us
            </span>
            <h3 className="font-display text-2xl lg:text-3xl mt-4 leading-snug">
              Sponsor an edition of the initiative.
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We welcome partnerships from individuals and organizations.
              Support can be financial, in products, or in refreshments for
              the teachers — every contribution helps an educator feel seen
              and equipped.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://wa.me/2347034747571?text=Hello%2C%20I%27d%20like%20to%20partner%20with%20The%20Grounded%20Educator%20Initiative."
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("partner_click")}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm uppercase tracking-[0.15em] hover:opacity-90 transition"
              >
                Become a Partner <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="mailto:theestherfestus@gmail.com?subject=Partnership%20with%20The%20Grounded%20Educator%20Initiative"
                className="inline-flex items-center gap-2 border border-border px-6 py-3 text-sm uppercase tracking-[0.15em] hover:bg-secondary transition"
              >
                <Mail className="h-4 w-4" /> Email Us
              </a>
            </div>
          </div>
          <VolunteerForm />
          <RsvpForm />
        </div>
      </div>
    </section>
  );
}

function VolunteerForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [skills, setSkills] = useState("");
  const [team, setTeam] = useState("Logistics & Coordination");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    const res = await saveLead({
      data: {
        name: name.trim().slice(0, 100),
        email: email.trim().toLowerCase().slice(0, 255),
        source: "grounded-educator",
        interests: [
          "volunteer",
          `wa:${whatsapp.trim().slice(0, 30)}`,
          `skills:${skills.trim().slice(0, 44)}`,
          `team:${team.slice(0, 40)}`,
        ],
      },
    });
    if (res.success) {
      trackEvent("lead_capture");
      setStatus("done");
    } else {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="border border-border bg-card p-8 lg:p-10 flex flex-col justify-center">
        <Check className="h-8 w-8 text-gold" />
        <h3 className="font-display text-2xl mt-4">Thank you for volunteering.</h3>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          We have received your registration and will reach out before the
          next edition of The Grounded Educator Initiative.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="border border-border bg-card p-8 lg:p-10"
    >
      <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
        Volunteer
      </span>
      <h3 className="font-display text-2xl lg:text-3xl mt-4 leading-snug">
        Join us at the next edition.
      </h3>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        Give your time and presence. Register below and we will be in touch
        with details of upcoming editions.
      </p>
      <div className="mt-8 space-y-4">
        <input
          type="text"
          required
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          aria-label="Full name"
          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition"
        />
        <input
          type="email"
          required
          maxLength={255}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          aria-label="Email address"
          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition"
        />
        <input
          type="tel"
          required
          maxLength={20}
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          placeholder="WhatsApp number"
          aria-label="WhatsApp number"
          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition"
        />
        <input
          type="text"
          required
          maxLength={44}
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          placeholder="Your skills (e.g. photography, nursing, logistics)"
          aria-label="Your skills"
          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition"
        />
        <select
          required
          value={team}
          onChange={(e) => setTeam(e.target.value)}
          aria-label="Preferred team"
          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition"
        >
          <option>Logistics & Coordination</option>
          <option>Training & Facilitation</option>
          <option>Wellness & Health Checks</option>
          <option>Media & Storytelling</option>
          <option>Gifts & Refreshments</option>
        </select>
        {status === "error" && (
          <p className="text-sm text-red-400">
            Something went wrong. Please try again.
          </p>
        )}
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full bg-primary text-primary-foreground px-6 py-3 text-sm uppercase tracking-[0.15em] hover:opacity-90 transition disabled:opacity-60"
        >
          {status === "loading" ? "Registering..." : "Register as a Volunteer"}
        </button>
      </div>
    </form>
  );
}

function RsvpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [organization, setOrganization] = useState("");
  const [school, setSchool] = useState("");
  const [edition, setEdition] = useState("September 22, 2026");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    const res = await saveLead({
      data: {
        name: name.trim().slice(0, 100),
        email: email.trim().toLowerCase().slice(0, 255),
        source: "grounded-educator-rsvp",
        interests: [
          "rsvp",
          "sponsor",
          `wa:${whatsapp.trim().slice(0, 30)}`,
          `org:${organization.trim().slice(0, 40)}`,
          `school:${school.trim().slice(0, 40)}`,
          `edition:${edition.slice(0, 30)}`,
        ],
      },
    });
    if (res.success) {
      trackEvent("lead_capture");
      setStatus("done");
    } else {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="border border-border bg-card p-8 lg:p-10 flex flex-col justify-center">
        <Check className="h-8 w-8 text-gold" />
        <h3 className="font-display text-2xl mt-4">Your sponsorship is reserved.</h3>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Thank you for committing to the {edition} edition. We will confirm
          the school details and send your reminders by email and WhatsApp as
          the date approaches.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="border border-border bg-card p-8 lg:p-10"
    >
      <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
        RSVP — Sponsors
      </span>
      <h3 className="font-display text-2xl lg:text-3xl mt-4 leading-snug">
        Sponsor a school edition.
      </h3>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        The initiative runs school by school. RSVP as a sponsor to commit to
        an upcoming edition, tell us which school you would like to support,
        and we will confirm the details by email and WhatsApp.
      </p>
      <div className="mt-8 space-y-4">
        <input
          type="text"
          required
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          aria-label="Full name"
          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition"
        />
        <input
          type="email"
          required
          maxLength={255}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          aria-label="Email address"
          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition"
        />
        <input
          type="text"
          maxLength={40}
          value={organization}
          onChange={(e) => setOrganization(e.target.value)}
          placeholder="Organization (optional)"
          aria-label="Organization"
          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition"
        />
        <input
          type="tel"
          required
          maxLength={20}
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          placeholder="WhatsApp number"
          aria-label="WhatsApp number"
          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition"
        />
        <input
          type="text"
          maxLength={40}
          value={school}
          onChange={(e) => setSchool(e.target.value)}
          placeholder="School to sponsor (optional)"
          aria-label="School to sponsor"
          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition"
        />
        <select
          required
          value={edition}
          onChange={(e) => setEdition(e.target.value)}
          aria-label="Edition"
          className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition"
        >
          <option>September 22, 2026</option>
          <option>January 2027</option>
        </select>
        {status === "error" && (
          <p className="text-sm text-red-400">
            Something went wrong. Please try again.
          </p>
        )}
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full bg-primary text-primary-foreground px-6 py-3 text-sm uppercase tracking-[0.15em] hover:opacity-90 transition disabled:opacity-60"
        >
          {status === "loading" ? "Reserving..." : "RSVP as a Sponsor"}
        </button>
      </div>
    </form>
  );
}

function Home() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Services />
        <About />
        <Testimonials />
        <GroundedEducator />
        <CTASection />
        <LeadMagnet />
        <Contact />
      </main>
      <Footer />
      <WhatsApp />
    </div>
  );
}
