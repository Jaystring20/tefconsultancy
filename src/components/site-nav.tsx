import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Briefcase, CalendarCheck, ChevronDown, HeartHandshake, House, Menu, X } from "lucide-react";

type Item = { label: string; to: string };
type Group = { label: string; items: Item[] };

// Groups keep the header short. Hash links point at the homepage, so they work from any page.
export const NAV_GROUPS: Group[] = [
  {
    label: "Services",
    items: [
      { label: "Executive Coaching", to: "/#services" },
      { label: "Leadership Workshops", to: "/#services" },
      { label: "Team Development", to: "/#services" },
      { label: "Leadership Retreats", to: "/#services" },
      { label: "Speaking Engagements", to: "/#services" },
    ],
  },
  {
    label: "Initiatives",
    items: [
      { label: "The Grounded Educator Initiative", to: "/tgei" },
      { label: "Sponsor a School", to: "/sponsor" },
      { label: "Partner with us", to: "/partnership" },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Free Resources", to: "/resources" },
      { label: "Workforce Check-In", to: "/resources/workforce-check-in" },
      { label: "Journal", to: "/blog" },
    ],
  },
  {
    label: "About",
    items: [
      { label: "About Esther Festus", to: "/#about" },
      { label: "Our Approach", to: "/#problem" },
      { label: "Contact", to: "/#contact" },
    ],
  },
];

function NavItem({ item, onNavigate }: { item: Item; onNavigate?: () => void }) {
  const className = "block rounded-sm px-3 py-2 hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-offset-2";
  if (item.to.startsWith("/#")) {
    return (
      <a href={item.to} className={className} onClick={onNavigate}>
        {item.label}
      </a>
    );
  }
  return (
    <Link to={item.to as "/"} className={className} onClick={onNavigate}>
      {item.label}
    </Link>
  );
}

// Desktop dropdown. Opens on click, closes on outside click or Escape.
function DesktopGroup({ group }: { group: Group }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 rounded-sm px-2 py-2 font-medium hover:underline focus-visible:outline-2"
      >
        {group.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute left-0 top-full z-50 mt-2 min-w-[17rem] rounded-sm border border-current/15 bg-[inherit] p-2 shadow-lg"
          style={{ backgroundColor: "var(--nav-panel, #FBF8F1)", color: "var(--nav-ink, #0B2F31)" }}
        >
          {group.items.map((item) => (
            <div key={item.label} role="none">
              <NavItem item={item} onNavigate={() => setOpen(false)} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Phone menu: a full-width panel with each group as an expandable section.
function MobileMenu({ bookHref, bookLabel, onBookClick }: { bookHref: string; bookLabel: string; onBookClick?: () => void }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="site-mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => (open ? close() : setOpen(true))}
        className="inline-flex h-10 w-10 items-center justify-center rounded-sm hover:bg-current/10 focus-visible:outline-2"
      >
        {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
      </button>
      {open && (
        <div
          id="site-mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto px-5 pb-10 pt-4"
          style={{ backgroundColor: "var(--nav-panel, #FBF8F1)", color: "var(--nav-ink, #0B2F31)" }}
        >
          <a
            href={bookHref}
            onClick={() => {
              close();
              onBookClick?.();
            }}
            className="mb-6 flex items-center justify-center rounded-sm px-5 py-3 font-semibold"
            style={{ backgroundColor: "var(--nav-accent, #D4A437)", color: "var(--nav-accent-ink, #0B2F31)" }}
          >
            {bookLabel}
          </a>
          <ul className="divide-y divide-current/15 border-y border-current/15">
            {NAV_GROUPS.map((group) => {
              const isOpen = expanded === group.label;
              return (
                <li key={group.label}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? null : group.label)}
                    className="flex w-full items-center justify-between py-4 text-left text-lg font-semibold"
                  >
                    {group.label}
                    <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  {isOpen && (
                    <div className="pb-4 pl-2">
                      {group.items.map((item) => (
                        <NavItem key={item.label} item={item} onNavigate={close} />
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export function SiteNav({
  bookHref = "/#contact",
  bookLabel = "Book Consultation",
  brand,
  onBookClick,
}: {
  bookHref?: string;
  bookLabel?: string;
  brand: ReactNode;
  onBookClick?: () => void;
}) {
  return (
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-10">
      <div className="flex items-center">{brand}</div>
      <nav aria-label="Main" className="hidden items-center gap-1 text-sm md:flex">
        {NAV_GROUPS.map((group) => (
          <DesktopGroup key={group.label} group={group} />
        ))}
        <a
          href={bookHref}
          onClick={onBookClick}
          className="ml-3 inline-flex items-center whitespace-nowrap rounded-sm px-4 py-2 font-semibold"
          style={{ backgroundColor: "var(--nav-accent, #D4A437)", color: "var(--nav-accent-ink, #0B2F31)" }}
        >
          {bookLabel}
        </a>
      </nav>
      <MobileMenu bookHref={bookHref} bookLabel={bookLabel} onBookClick={onBookClick} />
    </div>
  );
}

// Phone tab bar: five key destinations, fixed to the bottom like an installed app.
// Hidden from md up, where the header dropdowns take over.
const TABS = [
  { label: "Home", to: "/", icon: House, match: (p: string) => p === "/" },
  { label: "Services", to: "/#services", icon: Briefcase, match: () => false },
  { label: "Initiative", to: "/tgei", icon: HeartHandshake, match: (p: string) => p.startsWith("/tgei") },
  { label: "Resources", to: "/resources", icon: BookOpen, match: (p: string) => p.startsWith("/resources") || p.startsWith("/blog") },
  { label: "Book", to: "/#contact", icon: CalendarCheck, match: () => false },
] as const;

export function MobileTabBar({ onBookClick }: { onBookClick?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-current/15 bg-[var(--nav-panel,#FBF8F1)] pb-[env(safe-area-inset-bottom)] md:hidden"
      style={{ color: "var(--nav-ink, #0B2F31)" }}
    >
      <ul className="mx-auto grid h-16 max-w-md grid-cols-5">
        {TABS.map((tab) => {
          const active = tab.match(pathname);
          const Icon = tab.icon;
          const isBook = tab.label === "Book";
          const inner = (
            <span className="flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium">
              <Icon className="h-5 w-5" aria-hidden="true" />
              {tab.label}
            </span>
          );
          const cls = `block h-full min-h-[44px] ${active ? "font-semibold underline underline-offset-4" : ""} ${
            isBook ? "bg-[var(--nav-accent,#D4A437)] text-[var(--nav-accent-ink,#0B2F31)]" : ""
          }`;
          return (
            <li key={tab.label}>
              {tab.to.startsWith("/#") ? (
                <a href={tab.to} className={cls} aria-current={active ? "page" : undefined} onClick={isBook ? onBookClick : undefined}>
                  {inner}
                </a>
              ) : (
                <Link to={tab.to as "/"} className={cls} aria-current={active ? "page" : undefined}>
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
