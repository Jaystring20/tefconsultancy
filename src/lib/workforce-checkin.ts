export const CHECKIN_SECTIONS = [
  {
    title: "Clarity",
    questions: [
      "I know what is expected of me.",
      "I know what a good day's work looks like.",
      "I understand why my work matters.",
      "I know who to go to when I am stuck.",
      "My priorities stay clear from week to week.",
    ],
  },
  {
    title: "Capacity",
    questions: [
      "My workload fits within my working hours.",
      "I have the tools I need to do my work well.",
      "I have the training I need to do my work well.",
      "I get enough rest between workdays.",
      'I can say "I can\'t take more right now" and be heard.',
    ],
  },
  {
    title: "Wellbeing",
    questions: [
      "I have energy left for my life outside work.",
      "I feel physically safe at work.",
      "I feel calm at work more often than stressed.",
      "I can take a short break when I need one.",
      "I can take time off when I truly need it.",
    ],
  },
  {
    title: "Respect and belonging",
    questions: [
      "I am treated with respect at work.",
      "I feel I belong here.",
      "I can speak honestly without fear.",
      "The people I work with support me.",
      "When there is conflict, it is handled fairly.",
    ],
  },
  {
    title: "Leadership and communication",
    questions: [
      "I get the information I need in time.",
      "The person I report to listens to me.",
      "I receive feedback that is honest.",
      "I receive feedback that is given with care.",
      "Decisions that affect me are explained.",
    ],
  },
  {
    title: "Growth and recognition",
    questions: [
      "I am learning something new in my work.",
      "My good work is noticed.",
      "My good work is recognised.",
      "I can see a possible next step for myself.",
      "My strengths are used in my role.",
    ],
  },
] as const;

export const OUTLOOK_QUESTIONS = [
  "I see myself still working here in a year.",
  "I would recommend this as a place to work.",
  "I believe this check-in will lead to real changes.",
] as const;

export const QUESTION_COUNT = 33;
export const SECTION_QUESTION_COUNT = 5;
export const TEAM_SUMMARY_MIN_RESPONSES = 5;

export const FREQUENCY_SCALE = [
  "Never",
  "Rarely",
  "Sometimes",
  "Often",
  "Always",
] as const;

export const OUTLOOK_SCALE = [
  "Not at all true",
  "Slightly true",
  "Somewhat true",
  "Mostly true",
  "Completely true",
] as const;

export type CheckinAnswer = number | null;
export type ScoreBand = "strong" | "steady" | "attention" | "not-enough";

export type SectionScore = {
  title: string;
  score: number | null;
  answered: number;
  band: ScoreBand;
};

export function canShowTeamSummary(responseCount: number) {
  return responseCount >= TEAM_SUMMARY_MIN_RESPONSES;
}

export const SECTION_TIPS: Record<string, string> = {
  Clarity: "Agree on the three most important priorities for the week, then check that everyone can name them.",
  Capacity: "Choose one task or meeting to pause, simplify, or share before adding anything new.",
  Wellbeing: "Make one small recovery break possible during the working day and protect it together.",
  "Respect and belonging": "Ask whose voice has not been heard in a recent decision, then make room for it.",
  "Leadership and communication": "Share one decision early, explain why it was made, and leave time for questions.",
  "Growth and recognition": "Name one specific contribution you value and ask what skill the person wants to grow next.",
};

export function getScoreBand(score: number | null): ScoreBand {
  if (score === null || !Number.isFinite(score)) return "not-enough";
  if (score >= 4) return "strong";
  if (score >= 3) return "steady";
  return "attention";
}

function roundedAverage(values: number[]) {
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function validAnswers(values: CheckinAnswer[]) {
  return values.filter(
    (value): value is number =>
      typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 5,
  );
}

export function calculateSectionScores(answers: CheckinAnswer[]): SectionScore[] {
  return CHECKIN_SECTIONS.map((section, sectionIndex) => {
    const start = sectionIndex * SECTION_QUESTION_COUNT;
    const sectionAnswers = validAnswers(answers.slice(start, start + SECTION_QUESTION_COUNT));
    const score = sectionAnswers.length < 3 ? null : roundedAverage(sectionAnswers);
    return {
      title: section.title,
      score,
      answered: sectionAnswers.length,
      band: getScoreBand(score),
    };
  });
}

export function calculateOutlookScores(answers: CheckinAnswer[]) {
  return OUTLOOK_QUESTIONS.map((question, index) => {
    const value = answers[CHECKIN_SECTIONS.length * SECTION_QUESTION_COUNT + index];
    return {
      question,
      score: typeof value === "number" && value >= 1 && value <= 5 ? value : null,
    };
  });
}

export function needsWellbeingGuidance(score: number | null) {
  return score !== null && score <= 3;
}

export function calculateGroupSectionScores(answerSets: CheckinAnswer[][]): SectionScore[] {
  return CHECKIN_SECTIONS.map((section, sectionIndex) => {
    const start = sectionIndex * SECTION_QUESTION_COUNT;
    const individualScores = answerSets
      .map((answers) => {
        const values = validAnswers(answers.slice(start, start + SECTION_QUESTION_COUNT));
        return values.length < 3 ? null : roundedAverage(values);
      })
      .filter((score): score is number => score !== null);
    const score = roundedAverage(individualScores);
    return {
      title: section.title,
      score,
      answered: individualScores.length,
      band: getScoreBand(score),
    };
  });
}