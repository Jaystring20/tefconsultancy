import { supabase } from "@/integrations/supabase/client";

export type EventType =
  | "guide_view"
  | "guide_submit"
  | "guide_download"
  | "consultation_click"
  | "workshop_click"
  | "speaking_click"
  | "contact_submit"
  | "instagram_click"
  | "partner_click"
  | "lead_capture"
  | "resource_opened"
  | "resource_started"
  | "resource_half"
  | "resource_completed"
  | "resource_printed"
  | "resource_email_saved"
  | "resource_next_click"
  | "resource_whatsapp_click";

function getSessionId(): string {
  if (typeof window === "undefined") return "";
  try {
    let id = sessionStorage.getItem("ef_sid");
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem("ef_sid", id);
    }
    return id;
  } catch {
    return "";
  }
}

export async function trackEvent(
  event_type: EventType,
  metadata: Record<string, unknown> = {}
) {
  if (typeof window === "undefined") return;
  try {
    await supabase.from("form_events").insert({
      event_type,
      metadata: metadata as never,
      session_id: getSessionId(),
      referrer: document.referrer.slice(0, 512) || null,
    });
  } catch (e) {
    console.warn("trackEvent failed", e);
  }
}
