import { useEffect, useState } from "react";

// Edition Two is due in March 2027. The exact day is not yet confirmed, so the countdown
// runs to the start of 1 March 2027 (Lagos time, UTC+1). Update EDITION_TWO_START when the date is set.
export const EDITION_TWO_START = "2027-03-01T00:00:00+01:00";

function remaining(target: number, now: number) {
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  return { days, hours, minutes };
}

// Client-only countdown: renders nothing until mounted, so server and browser never disagree.
export function EditionCountdown({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (now === null) return null;
  const { days, hours, minutes } = remaining(Date.parse(EDITION_TWO_START), now);
  const cells: [number, string][] = [
    [days, "days"],
    [hours, "hours"],
    [minutes, "minutes"],
  ];

  return (
    <div className={`flex gap-3 ${className}`} aria-live="off" aria-label={`${days} days, ${hours} hours and ${minutes} minutes until Edition Two`}>
      {cells.map(([value, label]) => (
        <div key={label} className="min-w-[4.5rem] border border-current/20 px-3 py-2 text-center">
          <span className="block font-display text-2xl font-bold tabular-nums">{value}</span>
          <span className="block text-[10px] uppercase tracking-[0.2em] opacity-70">{label}</span>
        </div>
      ))}
    </div>
  );
}
