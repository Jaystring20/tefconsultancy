import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ResourcePage } from "@/components/resource-page";
import { wellnessAudit } from "@/lib/resource-tools/content/phase2";

export const Route = createFileRoute("/resources/wellness-audit")({
  head: () => ({
    meta: [
      { title: "Wellness Audit, personal and team | The Esther Festus Consultancy" },
      { name: "description", content: "Three minutes. Pick your checklist: for you, or for your team. See where wellbeing is strong, and what to do first." },
      { property: "og:title", content: "Wellness Audit, personal and team | The Esther Festus Consultancy" },
      { property: "og:description", content: "Three minutes. Pick your checklist: for you, or for your team." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://tefconsultancy.vercel.app/resources/wellness-audit" }],
  }),
  component: WellnessAudit,
});

function WellnessAudit() {
  const [active, setActive] = useState(0);
  const variants = wellnessAudit.variants ?? [];
  return (
    <div>
      <div role="tablist" aria-label="Choose your checklist" className="mx-auto flex max-w-3xl gap-2 px-5 pt-16 sm:px-8 lg:pt-24">
        {variants.map((v, i) => (
          <button
            key={v.slug}
            type="button"
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={`border px-4 py-2 text-sm font-medium ${active === i ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-gold"}`}
          >
            {i === 0 ? "For me" : "For my team"}
          </button>
        ))}
      </div>
      <ResourcePage key={variants[active]?.slug} tool={variants[active] ?? wellnessAudit} />
    </div>
  );
}
