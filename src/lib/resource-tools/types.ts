// Content types for the Resources hub tools. Wording is supplied per tool as data, never hard-coded in the shared page.

export type Answer = "yes" | "partly" | "no";

export type Statement = {
  id: string;
  group: string;
  text: string;
};

export type GroupContent = {
  id: string;
  name: string;
  firstAction: string;
  // The Lovable prompts give a "Do this first" per group but no 30-day steps. Steps stay optional until they are supplied.
  steps?: [string, string, string];
};

export type ResourceTool = {
  slug: string;
  title: string;
  headline: string;
  promise: string;
  familiar: [string, string, string];
  answerPrompt: string;
  time: string;
  category: "Leadership" | "Wellness" | "Education" | "Sales" | "Operations";
  groups: GroupContent[];
  statements: Statement[];
  resultLines: Record<"strong" | "steady" | "attention", string>;
  goDeeper?: { label: string; href: string };
  softLink?: { label: string; href: string };
  // Wellness Audit has two checklists on one page; each is its own tool, and the hub lists the group.
  variants?: ResourceTool[];
  safetyLine?: string;
  // 90-Day Plan: two track cards above the checklist. Display only; the score does not change.
  trackCards?: { label: string; detail: string }[];
  trackNote?: string;
  // Manager's Weekly: a printable rhythm card under the result.
  rhythm?: { title: string; lines: string[] };
};
