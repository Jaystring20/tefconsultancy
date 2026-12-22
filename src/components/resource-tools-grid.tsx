import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { RESOURCE_TOOLS, TOOL_CATEGORIES } from "@/lib/resource-tools/registry";

// Hub cards for the self-check tools. Renders nothing while the registry is empty.
export function ResourceToolsGrid() {
  const [filter, setFilter] = useState<string>("All");
  if (RESOURCE_TOOLS.length === 0) return null;
  const visible = RESOURCE_TOOLS.filter((t) => filter === "All" || t.category === filter);
  return (
    <section aria-labelledby="tools-title" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <h2 id="tools-title" className="font-display text-3xl">Free tools to help you lead well and live well.</h2>
      <p className="mt-3 text-muted-foreground">Short, practical checklists from Esther Festus. Three minutes each. Real results.</p>
      <div role="group" aria-label="Filter tools" className="mt-6 flex flex-wrap gap-2">
        {["All", ...TOOL_CATEGORIES].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`border px-4 py-2 text-sm ${filter === c ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-gold"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((t) => (
          <li key={t.slug} className="flex flex-col border border-border bg-card p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.time} · {t.category}</p>
            <h3 className="font-display mt-3 text-xl">{t.title}</h3>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">{t.promise}</p>
            <Link
              to={`/resources/${t.slug}` as "/"}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
            >
              Start <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-12 border border-gold/50 bg-card p-6 sm:p-8">
        <p className="font-display text-xl">Want help turning your results into change?</p>
        <a href="/#contact" className="mt-4 inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
          Book a free 30-minute conversation <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
