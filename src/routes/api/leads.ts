import { createFileRoute } from "@tanstack/react-router";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export const Route = createFileRoute("/api/leads")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.json();
        const email = String(body.email || "").trim().toLowerCase();
        const name = String(body.name || "").trim().slice(0, 100);
        const source = String(body.source || "hero").trim().slice(0, 50);
        const interests = Array.isArray(body.interests)
          ? body.interests.slice(0, 20).map((s: unknown) => String(s).slice(0, 50))
          : [];

        // Same limits as saveLead in leads.functions.ts (server inserts bypass the database policy).
        if (!email || email.length > 255 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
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
