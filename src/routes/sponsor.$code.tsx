import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy, MessageCircle, Clock } from "lucide-react";
import { getSponsorship } from "@/lib/sponsorships.functions";
import { BANK_DETAILS } from "@/lib/bank-details";

export const Route = createFileRoute("/sponsor/$code")({
  head: () => ({
    meta: [
      { title: "Your sponsorship — The Grounded Educator Initiative" },
      {
        name: "description",
        content:
          "Private sponsorship page with bank transfer details and the current status of your sponsored school.",
      },
      { property: "og:title", content: "Your sponsorship — The Grounded Educator Initiative" },
      {
        property: "og:description",
        content: "Bank transfer details and the current status of your sponsored school.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Your sponsorship" },
      { name: "twitter:description", content: "Bank transfer details and your school's status." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  loader: async ({ params }) => {
    const data = await getSponsorship({ data: { code: params.code } });
    if (!data) throw notFound();
    return data;
  },
  errorComponent: () => (
    <Fallback title="Something went wrong." body="Please refresh the page or contact us." />
  ),
  notFoundComponent: () => (
    <Fallback title="Sponsorship not found." body="This link may be incorrect or expired." />
  ),
  component: SponsorStatusPage,
});

function Fallback({ title, body }: { title: string; body: string }) {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="font-display text-3xl">{title}</h1>
        <p className="mt-3 text-muted-foreground">{body}</p>
        <Link to="/sponsor" className="mt-6 inline-block text-sm uppercase tracking-[0.2em] text-gold">
          Start a sponsorship
        </Link>
      </div>
    </main>
  );
}

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border py-4">
      <div>
        <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{label}</p>
        <p className="mt-1 text-base">{value}</p>
      </div>
      <button
        type="button"
        aria-label={`Copy ${label}`}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          } catch {
            /* clipboard unavailable */
          }
        }}
        className="shrink-0 inline-flex items-center gap-2 border border-border px-3 py-2 text-xs uppercase tracking-[0.15em] hover:bg-secondary transition"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-gold" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

function SponsorStatusPage() {
  const s = Route.useLoaderData();
  const confirmed = s.status === "confirmed";
  const amountText = `${BANK_DETAILS.currencySymbol}${s.amount.toLocaleString()}`;
  const waText = encodeURIComponent(
    `Hello, I have sent my sponsorship transfer for The Grounded Educator Initiative. Reference: ${s.reference}. Amount: ${amountText}.`,
  );

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link to="/" className="text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-gold transition">
          ← Back to home
        </Link>

        <span className="mt-10 block text-[11px] uppercase tracking-[0.3em] text-gold">
          Your sponsorship
        </span>
        <h1 className="font-display text-3xl lg:text-4xl mt-4 leading-tight">
          Thank you for giving to humanity and improving our society.
        </h1>

        <div className="mt-8 inline-flex items-center gap-2 border border-border px-4 py-2 text-sm">
          {confirmed ? (
            <>
              <Check className="h-4 w-4 text-gold" /> Transfer confirmed
            </>
          ) : (
            <>
              <Clock className="h-4 w-4 text-gold" /> Awaiting your transfer
            </>
          )}
        </div>

        <section className="mt-10 border border-border bg-card p-8 lg:p-10">
          <h2 className="font-display text-2xl">Bank transfer details</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Please include the reference below on your transfer so we can match
            your gift.
          </p>
          <div className="mt-6">
            <CopyRow label="Reference" value={s.reference} />
            <CopyRow label="Account name" value={BANK_DETAILS.accountName} />
            <CopyRow label="Account number" value={BANK_DETAILS.accountNumber} />
            <CopyRow label="Bank" value={BANK_DETAILS.bankName} />
            <CopyRow label="Amount" value={amountText} />
          </div>
          <a
            href={`https://wa.me/${BANK_DETAILS.whatsapp}?text=${waText}`}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm uppercase tracking-[0.15em] hover:opacity-90 transition"
          >
            <MessageCircle className="h-4 w-4" /> Send proof of payment
          </a>
        </section>

        <section className="mt-8 border border-border bg-card p-8 lg:p-10">
          <h2 className="font-display text-2xl">Your school</h2>
          <dl className="mt-6 text-sm">
            <Row label="Sponsor" value={s.displayName} />
            {s.organisation ? <Row label="Organisation" value={s.organisation} /> : null}
            <Row label="School" value={s.school || "To be assigned"} />
            <Row label="Edition" value={s.edition} />
            <Row label="Amount pledged" value={amountText} />
            <Row label="Status" value={confirmed ? "Confirmed" : "Awaiting transfer"} />
          </dl>
          {s.note ? (
            <p className="mt-6 text-muted-foreground leading-relaxed border-t border-border pt-6">
              {s.note}
            </p>
          ) : null}
        </section>

        <p className="mt-8 text-sm text-muted-foreground">
          Save this page — it is your private link. Questions? Email{" "}
          <a className="text-gold" href={`mailto:${BANK_DETAILS.email}`}>
            {BANK_DETAILS.email}
          </a>
          .
        </p>
      </div>
    </main>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6 border-b border-border py-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  );
}
