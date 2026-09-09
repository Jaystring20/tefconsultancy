import { createServerFn } from "@tanstack/react-start";

export type SchoolRow = {
  school: string;
  edition: string;
  sponsors: number;
  confirmed: number;
  pending: number;
  currency: string;
  status: "funded" | "in-progress" | "awaiting";
};

export const listSchools = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const { data, error } = await supabaseAdmin
    .from("sponsorships")
    .select("school, edition, amount, currency, status")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("School dashboard read error:", error);
    return [] as SchoolRow[];
  }

  const map = new Map<string, SchoolRow>();
  for (const row of data ?? []) {
    const school = (row.school || "School to be assigned").trim();
    const edition = row.edition || "Upcoming edition";
    const key = `${school}__${edition}`;
    const entry =
      map.get(key) ??
      ({
        school,
        edition,
        sponsors: 0,
        confirmed: 0,
        pending: 0,
        currency: row.currency || "NGN",
        status: "awaiting",
      } as SchoolRow);
    entry.sponsors += 1;
    const amount = Number(row.amount) || 0;
    if (row.status === "confirmed") entry.confirmed += amount;
    else entry.pending += amount;
    entry.status =
      entry.confirmed > 0 ? (entry.pending > 0 ? "in-progress" : "funded") : "awaiting";
    map.set(key, entry);
  }

  return Array.from(map.values()).sort((a, b) => b.confirmed - a.confirmed);
});
