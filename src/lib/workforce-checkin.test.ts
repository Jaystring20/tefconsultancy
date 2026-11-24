import { describe, expect, it } from "bun:test";
import {
  calculateSectionScores,
  canShowTeamSummary,
  getScoreBand,
} from "./workforce-checkin";

describe("Workforce Check-In scoring", () => {
  it("shows a section score when exactly three of five answers are present", () => {
    const answers = [5, 4, 3, null, null];
    const [clarity] = calculateSectionScores(answers);

    expect(clarity?.score).toBe(4);
    expect(clarity?.band).toBe("strong");
  });

  it("marks a section not enough when more than two of five answers are skipped", () => {
    const answers = [5, 4, null, null, null];
    const [clarity] = calculateSectionScores(answers);

    expect(clarity?.score).toBeNull();
    expect(clarity?.band).toBe("not-enough");
  });

  it("uses the requested score bands at their exact boundaries", () => {
    expect(getScoreBand(4)).toBe("strong");
    expect(getScoreBand(3)).toBe("steady");
    expect(getScoreBand(2.9)).toBe("attention");
  });

  it("withholds group summaries until five responses are received", () => {
    expect(canShowTeamSummary(4)).toBe(false);
    expect(canShowTeamSummary(5)).toBe(true);
  });
});