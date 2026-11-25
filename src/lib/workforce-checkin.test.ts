import {
  calculateSectionScores,
  canShowTeamSummary,
  getScoreBand,
} from "./workforce-checkin";

function assertEqual<T>(actual: T, expected: T, message: string) {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${String(expected)}, received ${String(actual)}`);
  }
}

const answersWithThree = [5, 4, 3, null, null];
const clarityWithThree = calculateSectionScores(answersWithThree)[0];
assertEqual(clarityWithThree?.score, 4, "three answers should be averaged");
assertEqual(clarityWithThree?.band, "strong", "a score of 4 should be strong");

const answersWithTwo = [5, 4, null, null, null];
const clarityWithTwo = calculateSectionScores(answersWithTwo)[0];
assertEqual(clarityWithTwo?.score, null, "three skipped answers should hide the score");
assertEqual(clarityWithTwo?.band, "not-enough", "three skipped answers should be not enough");

assertEqual(getScoreBand(4), "strong", "4.0 begins the strong band");
assertEqual(getScoreBand(3), "steady", "3.0 begins the steady band");
assertEqual(getScoreBand(2.9), "attention", "scores below 3.0 need attention");

assertEqual(canShowTeamSummary(4), false, "four responses must stay hidden");
assertEqual(canShowTeamSummary(5), true, "five responses unlock a group summary");

console.log("Workforce Check-In rules verified.");