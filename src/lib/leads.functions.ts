import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const leadSchema = z.object({
  email: z.string().email().max(255),
  name: z.string().max(100).optional().default(""),
  source: z.string().max(50).optional().default("hero"),
  interests: z.array(z.string().max(50)).optional().default([]),
});

export const saveLead = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    const { email, name, source, interests } = data;

    const { error } = await supabaseAdmin
      .from("leads")
      .insert({ email: email.toLowerCase().trim(), name: name.trim(), source, interests });

    if (error && error.code !== "23505") {
      console.error("Lead insert error:", error);
      return { success: false, error: "Unable to save. Please try again." };
    }

    return { success: true, error: null };
  });
