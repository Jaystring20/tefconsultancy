import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { createSponsorship } from "@/lib/sponsorships.functions";
import { BANK_DETAILS, EDITIONS } from "@/lib/bank-details";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/sponsor/")({
  head: () => ({
    meta: [
      { title: "Sponsor a School | The Grounded Educator Initiative" },
      {
        name: "description",
        content:
          "Sponsor a school edition of The Grounded Educator Initiative. Give any amount by bank transfer, anonymously if you prefer, and follow your school's progress.",
      },
      { property: "og:title", content: "Sponsor a School | The Grounded Educator Initiative" },
      {
        property: "og:description",
        content:
          "Give any amount by bank transfer, anonymously if you prefer, and follow your school's progress.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://tefconsultancy.lovable.app/sponsor" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Sponsor a School | The Grounded Educator Initiative" },
      {
        name: "twitter:description",
        content: "Give any amount by bank transfer and follow your school's progress.",
      },
    ],
    links: [{ rel: "canonical", href: "https://tefconsultancy.lovable.app/sponsor" }],
  }),
  component: SponsorPage,
});

function SponsorPage() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [school, setSchool] = useState("");
  const [edition, setEdition] = useState(EDITIONS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  const inputClass =
    "w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    const value = Number(amount.replace(/[^\d.]/g, ""));
    if (!value || value <= 0) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    const res = await createSponsorship({
      data: {
        name: name.trim().slice(0, 100),
        email: email.trim().toLowerCase().slice(0, 255),
        organisation: organisation.trim().slice(0, 100),
        isAnonymous,
        school: school.trim().slice(0, 120),
        edition,
        amount: value,
      },
    });
    if (res.success && res.code) {
      trackEvent("partner_click", { kind: "sponsorship_started" });
      navigate({ to: "/sponsor/$code", params: { code: res.code } });
    } else {
      setStatus("error");
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link to="/" className="text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-gold transition">
          ← Back to home
        </Link>

        <span className="mt-10 block text-[11px] uppercase tracking-[0.3em] text-gold">
          The Grounded Educator Initiative
        </span>
        <h1 className="font-display text-3xl lg:text-5xl mt-4 leading-[1.1]">
          Sponsor a school.
        </h1>
        <p className="mt-6 text-muted-foreground leading-relaxed max-w-2xl">
          The initiative runs school by school, with leadership skills and wellness
          support and gifts for the teachers of one school at a time. Give any
          amount you wish by bank transfer. You will receive a private link to
          follow your school's status, and you may give anonymously.
        </p>

        <form onSubmit={submit} className="mt-12 border border-border bg-card p-8 lg:p-10 space-y-4">
          <label className="block text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            Amount ({BANK_DETAILS.currency})
          </label>
          <input
            type="text"
            inputMode="decimal"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder={`${BANK_DETAILS.currencySymbol} Any amount`}
            aria-label="Amount"
            className={inputClass}
          />
          <input
            type="text"
            maxLength={120}
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            placeholder="School you would like to support (optional)"
            aria-label="School"
            className={inputClass}
          />
          <select
            required
            value={edition}
            onChange={(e) => setEdition(e.target.value)}
            aria-label="Edition"
            className={inputClass}
          >
            {EDITIONS.map((ed) => (
              <option key={ed}>{ed}</option>
            ))}
          </select>
          <input
            type="text"
            maxLength={100}
            required={!isAnonymous}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={isAnonymous ? "Full name (optional)" : "Full name"}
            aria-label="Full name"
            className={inputClass}
          />
          <input
            type="email"
            required
            maxLength={255}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address (kept private)"
            aria-label="Email address"
            className={inputClass}
          />
          <input
            type="text"
            maxLength={100}
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            placeholder="Organisation (optional)"
            aria-label="Organisation"
            className={inputClass}
          />

          <label className="flex items-start gap-3 pt-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[var(--gold)]"
            />
            <span className="text-sm text-muted-foreground leading-relaxed">
              Give anonymously. Your name and organisation will never be shown
              publicly or in any report. We only use your email to match your
              transfer and send your private link.
            </span>
          </label>

          {status === "error" && (
            <p className="text-sm text-destructive">
              Please check the amount and your details, then try again.
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full bg-primary text-primary-foreground px-6 py-3 text-sm uppercase tracking-[0.15em] hover:opacity-90 transition disabled:opacity-60 inline-flex items-center justify-center gap-2"
          >
            {status === "loading" ? "Preparing…" : "Continue to payment"}
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="flex items-center gap-2 text-xs text-muted-foreground pt-2">
            <ShieldCheck className="h-4 w-4 text-gold" /> Your details stay
            private. Payment is by direct bank transfer.
          </p>
        </form>
      </div>
    </main>
  );
}
