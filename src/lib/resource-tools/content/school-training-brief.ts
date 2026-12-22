// Source: TEF Resources Hub Lovable prompts (Dec 10), Prompt 5. Wording as written.
// Steps are PROPOSED and need approval.
import type { ResourceTool } from "../types";

export const schoolTrainingBrief: ResourceTool = {
  slug: "school-training-brief",
  title: "School Training Brief",
  headline: "Training that changes something starts with a brief.",
  promise: "Three minutes. Ten questions. See whether your school is ready to get real value from staff training, and what to settle first.",
  familiar: [
    "Staff attend training, nod, and nothing changes afterwards.",
    "The topic was chosen because it was popular, not because it was needed.",
    "No one follows up once the training day is over.",
  ],
  answerPrompt: "answer for how your school works today",
  time: "3 minutes",
  category: "Education",
  groups: [
    {
      id: "A",
      name: "Clarity",
      firstAction: "Write one sentence naming the problem, and one naming what staff will do differently afterwards.",
      steps: [
        "Write one sentence naming the problem training should solve, and share it with leaders.",
        "Ask staff what they need before the topic is chosen.",
        "Write down what staff should do differently afterwards, and check it with leaders by day 30.",
      ],
    },
    {
      id: "B",
      name: "Commitment",
      firstAction: "Confirm that leaders will attend the whole day, and name one person to own the follow-up.",
      steps: [
        "Confirm that leaders will attend the whole training day.",
        "Name one person who owns the follow-up, and tell staff by day 7.",
        "Protect the training time from other tasks in the diary.",
      ],
    },
    {
      id: "C",
      name: "Follow-through",
      firstAction: "Book check-ins at 30, 60 and 90 days before the training happens.",
      steps: [
        "Book check-ins at 30, 60 and 90 days before the training happens.",
        "Choose one thing you already track that will show whether training worked.",
        "Agree in advance which school barrier you will remove if staff raise one.",
      ],
    },
  ],
  statements: [
    { id: "s1", group: "A", text: "We can name the one problem we want training to solve." },
    { id: "s2", group: "A", text: "We have checked whether it is a skill, motivation or system problem." },
    { id: "s3", group: "A", text: "Staff were asked what they need before we chose the topic." },
    { id: "s4", group: "A", text: "We have written down what staff should do differently afterwards." },
    { id: "s5", group: "B", text: "Leadership will attend the whole training." },
    { id: "s6", group: "B", text: "The training time is protected from other tasks." },
    { id: "s7", group: "B", text: "Someone in the school owns the follow-up." },
    { id: "s8", group: "C", text: "We have a plan to check results at 30, 60 and 90 days." },
    { id: "s9", group: "C", text: "We will remove at least one school barrier if staff raise it." },
    { id: "s10", group: "C", text: "We can tell if the training worked, using something we already track." },
  ],
  resultLines: {
    strong: "You are ready to get real value from training. Book it.",
    steady: "You are close. Close the gaps in your lowest group first.",
    attention: "Training now would likely be wasted. Complete your first step before you book.",
  },
  goDeeper: { label: "Want a training plan built around your school's real need? Let's talk.", href: "/#contact" },
  softLink: { label: "Keeping your teachers? See the Teacher Retention Checklist", href: "/resources/teacher-retention-checklist" },
};
