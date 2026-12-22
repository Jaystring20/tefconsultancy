// Client-safe scoring for every Resources hub tool. Rules from the TEF Resources Hub PRD (Decisions).
// Yes = 2, Partly = 1, Not yet = 0. Skipped rows count for nothing.
// Score is points out of the points available for answered rows (16 to 20 is the Strong band when all rows are answered).
// Bands use the percentage of available points: 80% and above Strong, 50% to 79% Steady, below 50% Needs attention.
// A result needs at least 8 of 10 rows answered. The lowest group is the one with the lowest percentage; ties go to the earlier group.

import type { Answer, Statement } from "./types";

export const POINTS: Record<Answer, number> = { yes: 2, partly: 1, no: 0 };
export const MIN_ANSWERS_FOR_RESULT = 8;
export const TOTAL_STATEMENTS = 10;

export type Band = "strong" | "steady" | "attention";

export type GroupScore = {
  id: string;
  points: number;
  available: number;
  // Whole-number percentage, or null when no rows in the group were answered.
  percent: number | null;
};

export type ScoreResult = {
  answered: number;
  total: number;
  points: number;
  available: number;
  canShowResult: boolean;
  band: Band | null;
  groups: GroupScore[];
  lowestGroup: string | null;
};

// Integer-only band test, so 80% and 50% boundaries never suffer float error.
export function bandFor(points: number, available: number): Band {
  if (available === 0) return "attention";
  if (points * 100 >= 80 * available) return "strong";
  if (points * 100 >= 50 * available) return "steady";
  return "attention";
}

export function scoreAnswers(
  statements: Statement[],
  answers: Partial<Record<string, Answer | undefined>>,
  groupOrder: string[],
): ScoreResult {
  const groups: GroupScore[] = groupOrder.map((id) => ({ id, points: 0, available: 0, percent: null }));
  const byId = new Map(groups.map((g) => [g.id, g]));
  let answered = 0;
  let points = 0;
  let available = 0;

  for (const statement of statements) {
    const answer = answers[statement.id];
    if (!answer) continue;
    const value = POINTS[answer];
    answered += 1;
    points += value;
    available += 2;
    const group = byId.get(statement.group);
    if (group) {
      group.points += value;
      group.available += 2;
    }
  }

  for (const group of groups) {
    group.percent = group.available === 0 ? null : Math.floor((group.points * 100) / group.available);
  }

  // Lowest percentage among answered groups. A strict "<" keeps the earlier group on a tie.
  let lowest: GroupScore | null = null;
  for (const group of groups) {
    if (group.percent === null) continue;
    if (lowest === null || group.percent < (lowest.percent as number)) lowest = group;
  }

  const canShowResult = answered >= MIN_ANSWERS_FOR_RESULT;
  return {
    answered,
    total: statements.length,
    points,
    available,
    canShowResult,
    band: canShowResult ? bandFor(points, available) : null,
    groups,
    lowestGroup: lowest ? lowest.id : null,
  };
}
