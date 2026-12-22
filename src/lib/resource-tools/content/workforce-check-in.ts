// Source: TEF Resources Hub Lovable prompts (Dec 10), Prompt 1. Wording used as written except the Strong line,
// which follows the approved habit loop (check back at 90 days). Steps are PROPOSED and need approval.
import type { ResourceTool } from "../types";

export const workforceCheckIn: ResourceTool = {
  slug: "workforce-check-in",
  title: "Workforce Check-In",
  headline: "Is your team tired, or is it something deeper?",
  promise: "Three minutes. Ten questions. See where your workforce is strong, where it is quietly struggling, and what to do first.",
  familiar: [
    "Good people are leaving and you are not sure why.",
    "Deadlines slip, tempers flare, and the same problems keep coming back.",
    "You are working hard to fix things but don't know what to fix first.",
  ],
  answerPrompt: "answer for how things are today",
  time: "3 minutes",
  category: "Leadership",
  groups: [
    {
      id: "A",
      name: "Clarity and capacity",
      firstAction: "Write each role's top three priorities on one page, and review workloads with each team lead this week.",
      steps: [
        "Write the top three priorities for every role on one page, and share it with each person.",
        "Hold a 30-minute workload review with each team lead, and fix the most overloaded role first.",
        "Check priorities again at day 30 and note what still slips.",
      ],
    },
    {
      id: "B",
      name: "Wellbeing and respect",
      firstAction: "Hold a 20-minute listening session with your team and name one thing you will change.",
      steps: [
        "Hold a 20-minute listening session with your team and ask what gets in the way.",
        "Name one thing you will change and tell the team by day 7.",
        "Ask at day 30 whether staff now feel able to say they are overloaded.",
      ],
    },
    {
      id: "C",
      name: "Leadership and retention",
      firstAction: "Give each person one specific piece of feedback and one thank-you this week.",
      steps: [
        "Give each person one specific piece of feedback and one thank-you this week.",
        "Name one good piece of work in each team meeting for the next four weeks.",
        "Ask two people at day 30 what would make them stay another year.",
      ],
    },
  ],
  statements: [
    { id: "w1", group: "A", text: "Every person knows what is expected of them." },
    { id: "w2", group: "A", text: "Workloads fit within normal working hours." },
    { id: "w3", group: "A", text: "People have the tools and training to do their jobs well." },
    { id: "w4", group: "A", text: "Priorities stay clear from week to week." },
    { id: "w5", group: "B", text: 'Staff can say "I am overloaded" and be heard.' },
    { id: "w6", group: "B", text: "People feel physically safe and treated with respect." },
    { id: "w7", group: "B", text: "Conflict is dealt with fairly and quickly." },
    { id: "w8", group: "C", text: "Staff get honest feedback regularly." },
    { id: "w9", group: "C", text: "Good work is noticed and thanked." },
    { id: "w10", group: "C", text: "Most of my people would choose to stay another year." },
  ],
  resultLines: {
    strong: "Your workforce is in good shape. Protect what works and check back at 90 days.",
    steady: "The foundations are there. Fix your lowest group first and you will feel the difference.",
    attention: "Your people are carrying more than they should. Start with your first step this week.",
  },
  goDeeper: { label: "Want to see how your whole team feels? Run the full anonymous Workforce Check-In with us.", href: "/resources/workforce-check-in-full" },
};
