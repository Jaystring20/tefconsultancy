import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { Json } from "@/integrations/supabase/types";
import {
  calculateGroupSectionScores,
  canShowTeamSummary,
  type CheckinAnswer,
  type SectionScore,
} from "@/lib/workforce-checkin";

const answerSchema = z.number().int().min(1).max(5).nullable();
const commentsSchema = z.object({
  working: z.string().trim().max(1200).default(""),
  change: z.string().trim().max(1200).default(""),
  support: z.string().trim().max(1200).default(""),
});

const submitSchema = z.object({
  answers: z.array(answerSchema).length(33),
  comments: commentsSchema.default({ working: "", change: "", support: "" }),
  consent: z.literal(true),
  teamToken: z.string().regex(/^[a-f0-9]{64}$/).optional(),
});

const createGroupSchema = z.object({
  organisation: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  consent: z.literal(true),
});

const leaderTokenSchema = z.object({
  token: z.string().regex(/^[a-f0-9]{64}$/),
});

function createToken() {
  const bytes = new Uint8Array(32);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashToken(token: string) {
  const digest = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

// Abuse limits are counted from rows already stored, so no extra table or IP logging is needed.
// Counts are read before each insert, so two requests landing at the same moment can overshoot slightly.
const WINDOW_MS = 60 * 60 * 1000;
const LIMITS = {
  teamResponsesPerHour: 200, // per team link
  anonymousResponsesPerHour: 100, // responses without a team link, all visitors combined
  teamsCreatedPerHour: 10, // new team links, all visitors combined
};

function windowStart() {
  return new Date(Date.now() - WINDOW_MS).toISOString();
}

const LIMITED_MESSAGE = "Too many requests right now. Please try again in a little while.";

function readStoredAnswers(value: Json): CheckinAnswer[] {
  if (!Array.isArray(value)) return Array.from({ length: 33 }, () => null);
  return Array.from({ length: 33 }, (_, index) => {
    const answer = value[index];
    return typeof answer === "number" && Number.isInteger(answer) && answer >= 1 && answer <= 5
      ? answer
      : null;
  });
}

function readStoredComment(value: Json, key: "working" | "change" | "support") {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return "";
  const comment = value[key];
  return typeof comment === "string" ? comment.slice(0, 1200) : "";
}

export const submitWorkforceCheckin = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => submitSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let groupId: string | null = null;

    if (data.teamToken) {
      const inviteHash = await hashToken(data.teamToken);
      const { data: group, error: groupError } = await supabaseAdmin
        .from("workforce_checkin_groups")
        .select("id")
        .eq("invite_token_hash", inviteHash)
        .maybeSingle();

      if (groupError || !group) {
        return { success: false as const, error: "This team link is no longer available." };
      }
      groupId = group.id;
    }

    const since = windowStart();
    const recentCount = groupId
      ? supabaseAdmin
          .from("workforce_checkin_responses")
          .select("id", { count: "exact", head: true })
          .eq("group_id", groupId)
          .gte("created_at", since)
      : supabaseAdmin
          .from("workforce_checkin_responses")
          .select("id", { count: "exact", head: true })
          .is("group_id", null)
          .gte("created_at", since);
    const { count, error: countError } = await recentCount;
    // Fail closed: if the count cannot be read, do not accept the write.
    if (countError) {
      console.error("Workforce check-in rate-limit count could not be read.");
      return { success: false as const, error: LIMITED_MESSAGE };
    }
    const limit = groupId ? LIMITS.teamResponsesPerHour : LIMITS.anonymousResponsesPerHour;
    if ((count ?? 0) >= limit) {
      return { success: false as const, error: LIMITED_MESSAGE };
    }

    const { error } = await supabaseAdmin.from("workforce_checkin_responses").insert({
      group_id: groupId,
      answers: data.answers as NonNullable<Json>,
      comments: data.comments as NonNullable<Json>,
    });

    if (error) {
      console.error("Workforce check-in response could not be saved.");
      return { success: false as const, error: "Your answers were not saved. Please try again." };
    }

    return { success: true as const, error: null };
  });

export const createWorkforceTeam = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => createGroupSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { count, error: countError } = await supabaseAdmin
      .from("workforce_checkin_groups")
      .select("id", { count: "exact", head: true })
      .gte("created_at", windowStart());
    // Fail closed: if the count cannot be read, do not create the team.
    if (countError) {
      console.error("Workforce team rate-limit count could not be read.");
      return { success: false as const, participantToken: null, leaderToken: null, error: LIMITED_MESSAGE };
    }
    if ((count ?? 0) >= LIMITS.teamsCreatedPerHour) {
      return { success: false as const, participantToken: null, leaderToken: null, error: LIMITED_MESSAGE };
    }

    const participantToken = createToken();
    const leaderToken = createToken();

    const { error } = await supabaseAdmin.from("workforce_checkin_groups").insert({
      organisation_name: data.organisation,
      leader_email: data.email.toLowerCase(),
      invite_token_hash: await hashToken(participantToken),
      leader_token_hash: await hashToken(leaderToken),
    });

    if (error) {
      console.error("Workforce team link could not be created.");
      return { success: false as const, participantToken: null, leaderToken: null };
    }

    return { success: true as const, participantToken, leaderToken };
  });

type GroupCommentSet = { working: string[]; change: string[]; support: string[] };

export type WorkforceTeamSummary = {
  organisation: string;
  responseCount: number;
  minimumResponses: number;
  ready: boolean;
  summary: null | {
    sections: SectionScore[];
    strengths: SectionScore[];
    priorities: SectionScore[];
    comments: GroupCommentSet;
  };
};

// POST keeps the leader token out of the request URL (GET puts inputs in the query string).
export const getWorkforceTeamSummary = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => leaderTokenSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const tokenHash = await hashToken(data.token);
    const { data: group, error: groupError } = await supabaseAdmin
      .from("workforce_checkin_groups")
      .select("id, organisation_name")
      .eq("leader_token_hash", tokenHash)
      .maybeSingle();

    if (groupError || !group) return null;

    const { count, error: countError } = await supabaseAdmin
      .from("workforce_checkin_responses")
      .select("id", { count: "exact", head: true })
      .eq("group_id", group.id);

    if (countError) {
      console.error("Workforce team response count could not be read.");
      return null;
    }

    const responseCount = count ?? 0;
    const ready = canShowTeamSummary(responseCount);
    const response = {
      organisation: group.organisation_name,
      responseCount,
      minimumResponses: 5,
      ready,
      summary: null,
    } satisfies WorkforceTeamSummary;

    if (!ready) return response;

    const { data: rows, error: responseError } = await supabaseAdmin
      .from("workforce_checkin_responses")
      .select("answers, comments")
      .eq("group_id", group.id)
      .order("created_at", { ascending: true })
      .limit(5000);

    if (responseError || !rows) {
      console.error("Workforce team summary could not be read.");
      return null;
    }

    // Never show a summary built from part of the responses: the read is capped, so refuse rather than mislead.
    if (rows.length < responseCount) {
      console.error("Workforce team summary is too large to read in one request.");
      return null;
    }

    const answerSets = rows.map((row) => readStoredAnswers(row.answers));
    const sections = calculateGroupSectionScores(answerSets);
    const ranked = sections.filter((section) => section.score !== null);
    const strengths = [...ranked]
      .sort((left, right) => (right.score ?? 0) - (left.score ?? 0))
      .slice(0, 2);
    const priorities = [...ranked]
      .sort((left, right) => (left.score ?? 0) - (right.score ?? 0))
      .slice(0, 2);
    const comments: GroupCommentSet = { working: [], change: [], support: [] };

    for (const row of rows) {
      for (const key of ["working", "change", "support"] as const) {
        const comment = readStoredComment(row.comments, key).trim();
        if (comment) comments[key].push(comment);
      }
    }

    return {
      ...response,
      summary: { sections, strengths, priorities, comments },
    } satisfies WorkforceTeamSummary;
  });