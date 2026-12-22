// Run with: bun src/lib/resource-tools/scoring.test.ts
import { bandFor, scoreAnswers, MIN_ANSWERS_FOR_RESULT } from "./scoring";
import type { Statement, Answer } from "./types";

function assertEqual<T>(actual: T, expected: T, message: string) {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${String(expected)}, received ${String(actual)}`);
  }
}

// Ten statements: A has 4, B has 3, C has 3, as in the PRD's Workforce Check-In layout.
const statements: Statement[] = [
  ...["a1", "a2", "a3", "a4"].map((id) => ({ id, group: "A", text: id })),
  ...["b1", "b2", "b3"].map((id) => ({ id, group: "B", text: id })),
  ...["c1", "c2", "c3"].map((id) => ({ id, group: "C", text: id })),
];
const order = ["A", "B", "C"];

function answersFor(values: Record<string, Answer>) {
  return values;
}

// All rows answered, every Yes: 20 out of 20, Strong.
{
  const all: Record<string, Answer> = Object.fromEntries(statements.map((s) => [s.id, "yes"]));
  const r = scoreAnswers(statements, answersFor(all), order);
  assertEqual(r.points, 20, "all yes points");
  assertEqual(r.available, 20, "all yes available");
  assertEqual(r.band, "strong", "all yes band");
  assertEqual(r.canShowResult, true, "all yes shows result");
}

// All rows answered, every Not yet: 0 to 9, Needs attention.
{
  const all: Record<string, Answer> = Object.fromEntries(statements.map((s) => [s.id, "no"]));
  const r = scoreAnswers(statements, answersFor(all), order);
  assertEqual(r.points, 0, "all no points");
  assertEqual(r.band, "attention", "all no band");
}

// Band boundaries on a full set: 16 of 20 is exactly 80% (Strong); 15 of 20 is 75% (Steady); 10 of 20 is 50% (Steady); 9 of 20 is 45% (Needs attention).
{
  assertEqual(bandFor(16, 20), "strong", "16/20 is strong");
  assertEqual(bandFor(15, 20), "steady", "15/20 is steady");
  assertEqual(bandFor(10, 20), "steady", "10/20 is steady");
  assertEqual(bandFor(9, 20), "attention", "9/20 is attention");
}

// Skipped rows: 8 answered is enough to show a result, and the score is out of the points available.
{
  const answers: Record<string, Answer> = {};
  ["a1", "a2", "a3", "a4", "b1", "b2", "b3", "c1"].forEach((id) => (answers[id] = "yes"));
  const r = scoreAnswers(statements, answers, order);
  assertEqual(r.answered, 8, "eight answered");
  assertEqual(r.available, 16, "available counts answered rows only");
  assertEqual(r.points, 16, "16 of 16 points");
  assertEqual(r.canShowResult, true, "eight answered shows result");
  assertEqual(r.band, "strong", "skipped rows do not drag a full score down");
}

// Seven answered is not enough for a result.
{
  const answers: Record<string, Answer> = {};
  ["a1", "a2", "a3", "a4", "b1", "b2", "b3"].forEach((id) => (answers[id] = "yes"));
  const r = scoreAnswers(statements, answers, order);
  assertEqual(r.answered, 7, "seven answered");
  assertEqual(r.canShowResult, false, "seven answered hides result");
  assertEqual(r.band, null, "no band below the minimum");
  assertEqual(MIN_ANSWERS_FOR_RESULT, 8, "minimum is eight");
}

// Lowest group uses percentage, not total: A has 4 rows, so 4 points out of 8 (50%) is not below B's 3 out of 6 (50%). Tie goes to the earlier group, A.
{
  const answers: Record<string, Answer> = {
    a1: "partly", a2: "partly", a3: "partly", a4: "partly", // A: 4 of 8 = 50%
    b1: "partly", b2: "partly", b3: "partly",                // B: 3 of 6 = 50%
    c1: "yes", c2: "yes", c3: "yes",                        // C: 6 of 6 = 100%
  };
  const r = scoreAnswers(statements, answers, order);
  assertEqual(r.lowestGroup, "A", "tie goes to the earlier group");
}

// Lowest group is chosen by percentage even when its raw total is higher.
{
  const answers: Record<string, Answer> = {
    a1: "yes", a2: "yes", a3: "yes", a4: "yes",  // A: 8 of 8 = 100%
    b1: "no", b2: "no", b3: "partly",             // B: 1 of 6 = 16%
    c1: "yes", c2: "partly", c3: "no",            // C: 3 of 6 = 50%
  };
  const r = scoreAnswers(statements, answers, order);
  assertEqual(r.lowestGroup, "B", "lowest by percentage");
}

// A group with no answers is excluded from the lowest-group check.
{
  const answers: Record<string, Answer> = {
    a1: "yes", a2: "yes", a3: "yes", a4: "yes",
    b1: "yes", b2: "yes", b3: "yes",
  };
  const r = scoreAnswers(statements, answers, order);
  assertEqual(r.groups[2].percent, null, "unanswered group has no percent");
  assertEqual(r.lowestGroup, "A", "earliest answered group wins when all are 100%");
}

console.log("scoring tests passed");
