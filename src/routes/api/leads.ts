import { createFileRoute } from "@tanstack/react-router";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export const Route = createFileRoute("/api/leads")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.json();
        const email = String(body.email || "").trim().toLowerCase();
        const name = String(body.name || "").trim();
        const source = String(body.source || "hero").trim();
        const interests = Array.isArray(body.interests) ? body.interests.map((s: unknown) => String(s).slice(0, 50)) : [];

        if (!email || !email.includes("@")) {
          return Response.json({ success: false, error: "Valid email is required." }, { status: 400 });
        }

        const { error } = await supabaseAdmin
          .from("leads")
          .insert({ email, name, source, interests });

        if (error && error.code !== "23505") {
          console.error("Lead insert error:", error);
          return Response.json({ success: false, error: "Unable to save. Please try again." }, { status: 500 });
        }

        return Response.json({ success: true, error: null });
      },
    },
  },
});
