import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const createSchema = z.object({
  name: z.string().max(100).optional().default(""),
  email: z.string().email().max(255),
  organisation: z.string().max(100).optional().default(""),
  isAnonymous: z.boolean().optional().default(false),
  school: z.string().max(120).optional().default(""),
  edition: z.string().max(60),
  amount: z.number().positive().max(1_000_000_000),
});

function randomCode(len: number) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(len);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
}

export const createSponsorship = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => createSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const public_code = `${randomCode(8)}${randomCode(8)}`.toLowerCase();
    const reference = `TGEI-${randomCode(6)}`;

    const { error } = await supabaseAdmin.from("sponsorships").insert({
      public_code,
      reference,
      name: data.name.trim() || null,
      email: data.email.trim().toLowerCase(),
      organisation: data.organisation.trim() || null,
      is_anonymous: data.isAnonymous,
      school: data.school.trim() || null,
      edition: data.edition,
      amount: data.amount,
    });

    if (error) {
      console.error("Sponsorship insert error:", error);
      return { success: false as const, code: null, error: "Unable to save. Please try again." };
    }

    return { success: true as const, code: public_code, error: null };
  });

export const getSponsorship = createServerFn({ method: "GET" })
  .inputValidator((data: unknown) => z.object({ code: z.string().min(8).max(64) }).parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: row, error } = await supabaseAdmin
      .from("sponsorships")
      .select("reference, name, organisation, is_anonymous, school, edition, amount, currency, status, note, created_at")
      .eq("public_code", data.code)
      .maybeSingle();

    if (error) console.error("Sponsorship read error:", error);
    if (!row) return null;

    return {
      reference: row.reference,
      displayName: row.is_anonymous ? "Anonymous sponsor" : row.name || "Sponsor",
      organisation: row.is_anonymous ? null : row.organisation,
      school: row.school,
      edition: row.edition,
      amount: Number(row.amount),
      currency: row.currency,
      status: row.status,
      note: row.note,
      createdAt: row.created_at,
    };
  });
