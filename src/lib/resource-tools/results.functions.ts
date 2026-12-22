import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

// Email and score for one Resources hub result. Two writes, one handler:
// 1. resource_results: the separate results table (email, tool, band, score, lowest group, consent time).
// 2. leads: the shared list, tagged with the tool slug as its source, so it joins the mailing list.
// Only the email and score are stored. Nothing else from the visitor is sent.

const resultSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(255),
  consent: z.literal(true),
  tool: z.string().regex(/^[a-z0-9-]{1,50}$/),
  points: z.number().int().min(0).max(20),
  available: z.number().int().min(0).max(20),
  band: z.enum(["strong", "steady", "attention"]),
  lowestGroup: z.string().max(5).optional(),
});

export const saveResourceResult = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => resultSchema.parse(data))
  .handler(async ({ data }) => {
    const { error: resultError } = await supabaseAdmin.from("resource_results").insert({
      email: data.email,
      tool: data.tool,
      points: data.points,
      available: data.available,
      band: data.band,
      lowest_group: data.lowestGroup ?? null,
    });
    if (resultError) {
      console.error("Resource result insert error:", resultError);
      return { success: false, error: "Unable to save. Please try again." };
    }

    const { error: leadError } = await supabaseAdmin.from("leads").insert({
      email: data.email,
      name: "",
      source: data.tool,
      interests: [`score:${data.points}/${data.available}`, `band:${data.band}`, `group:${data.lowestGroup ?? "none"}`],
    });
    // A duplicate lead (23505) is fine: the result is still saved.
    if (leadError && leadError.code !== "23505") {
      console.error("Lead insert error:", leadError);
      return { success: false, error: "Unable to save. Please try again." };
    }

    return { success: true, error: null as string | null };
  });
