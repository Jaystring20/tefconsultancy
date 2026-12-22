// Source: TEF Resources Hub Lovable prompts (Dec 10), Prompts 3, 4, 6, 7, 8 and 9. Wording as written.
// Strong lines that said "check again in 90 days" keep that wording, per the approved habit loop.
// Steps are PROPOSED and need approval.
import type { ResourceTool, Statement } from "../types";

function statements(prefix: string, texts: string[], groups: [string, number, number][]): Statement[] {
  return texts.map((text, i) => {
    const n = i + 1;
    const g = groups.find(([, from, to]) => n >= from && n <= to);
    return { id: `${prefix}${n}`, group: g ? g[0] : "A", text };
  });
}

export const salesHandover: ResourceTool = {
  slug: "sales-handover-toolkit",
  title: "Sales Handover Toolkit",
  headline: "Won the deal? Don't lose the promise.",
  promise: "Three minutes. Ten questions. See where promises slip between sales and delivery, and fix the first gap.",
  familiar: [
    "Clients repeat themselves after they have already signed.",
    "Delivery finds out what was promised only when the client complains.",
    "The first month feels like a letdown, and renewals suffer.",
  ],
  answerPrompt: "answer for most won deals, not your best one",
  time: "3 minutes",
  category: "Sales",
  groups: [
    { id: "A", name: "Information", firstAction: "Use a one-page handover form on your next won deal, completed within 24 hours.",
      steps: ["Start a one-page handover form and use it on your next won deal.", "Complete the form within 24 hours of every win for the next month.", "Check at day 30 that every won deal has a written handover."] },
    { id: "B", name: "People", firstAction: "Hold a 30-minute handover meeting before delivery starts, and name who contacts the client first.",
      steps: ["Hold a 30-minute handover meeting before delivery starts on your next win.", "Name who contacts the client first, and tell the client by day 7.", "Ask delivery at day 30 whether the promises they inherited were clear."] },
    { id: "C", name: "Follow-through", firstAction: "Check in with the client at day 7, 14 and 30, and log what you hear.",
      steps: ["Check in with the client at day 7, log what you hear, and act on one thing.", "Check in again at day 14 and log the answer.", "Check in at day 30 and review the log with leadership."] },
  ],
  statements: statements("h", [
    "We use a written handover form for every won deal.",
    "The form is completed within 24 hours of the win.",
    "A handover meeting happens before delivery starts.",
    "Verbal promises are written down and shared with delivery.",
    "Delivery can challenge a promise before the client hears it.",
    "The client is not asked to repeat what they told sales.",
    "Someone is named to contact the client first, within 24 hours.",
    "We check in with the client at day 7, day 14 and day 30.",
    "We record what went wrong in each handover and fix the process.",
    "Leadership sees handover results regularly.",
  ], [["A", 1, 4], ["B", 5, 7], ["C", 8, 10]]),
  resultLines: {
    strong: "Your handovers are reliable. Protect the process and measure it.",
    steady: "The basics are there. Close the gaps, starting with your lowest group.",
    attention: "Promises are likely being lost. Start with your first step on the next won deal.",
  },
  goDeeper: { label: "Want a handover process built for your team? Let's talk.", href: "/#contact" },
};

export const ownersDelegation: ResourceTool = {
  slug: "owners-delegation-toolkit",
  title: "Owner's Delegation Toolkit",
  headline: "Is your business waiting on you?",
  promise: "Three minutes. Ten questions. See how much depends on you, and the one task to hand off this week.",
  familiar: [
    "Decisions queue up until you are free.",
    "You are pulled into small tasks and can't step away.",
    "Work comes back half-done, so you end up doing it yourself.",
  ],
  answerPrompt: "answer for how things are today, not how you wish they were",
  time: "3 minutes",
  category: "Leadership",
  groups: [
    { id: "A", name: "How much waits on you", firstAction: "Pick one task you do every week and hand it over with a clear result, a standard and a deadline.",
      steps: ["Pick one task you do every week and write the result, standard and deadline for it.", "Hand that task over this week, and check the result at day 7.", "Pick a second task to hand over by day 30."] },
    { id: "B", name: "How you hand over", firstAction: "Tell your team which decisions they can make alone, using four levels: recommend, decide then check first, decide then inform, decide fully.",
      steps: ["Write the four decision levels and tell your team which level applies to each decision.", "Let one person decide alone this week, and review it at day 7.", "Review who decides what at day 30."] },
    { id: "C", name: "Follow-through and growth", firstAction: "Set a 15-minute weekly check-in, and stop taking tasks back in the meeting.",
      steps: ["Set a 15-minute weekly check-in with your most trusted person.", "Stop taking tasks back in the meeting for the next four weeks.", "Name one person who could take on more of your work, and tell them by day 30."] },
  ],
  statements: statements("o", [
    "Decisions are made without waiting for me most days.",
    "I can be away for a week and things keep moving.",
    "I spend most of my time on work only I can do.",
    "When I delegate, I explain the result I want, not just the task.",
    "People know which decisions they can make alone.",
    "I give people the authority as well as the responsibility.",
    "I check progress on a schedule, not by constantly asking.",
    "Work rarely comes back to me to be redone.",
    "I let people do it their own way if the result meets the standard.",
    "I have developed at least one person who could take on more of my work.",
  ], [["A", 1, 3], ["B", 4, 6], ["C", 7, 10]]),
  resultLines: {
    strong: "Your organisation is not waiting on you. Keep growing others.",
    steady: "Delegation works in places. Close the gaps, starting with your lowest group.",
    attention: "Too much depends on you. Start with one task this week.",
  },
  goDeeper: { label: "Want a team that does not wait on you? Let's build it together.", href: "/#contact" },
  softLink: { label: "Managing people day to day? See the Manager's Weekly Toolkit", href: "/resources/managers-weekly-toolkit" },
};

export const teamLeaderAudit: ResourceTool = {
  slug: "team-leader-audit",
  title: "Team Leader Audit",
  headline: "How do you lead, and how does your team see it?",
  promise: "Three minutes. Ten statements. See your leadership strengths and blind spots, and one change to make this month.",
  familiar: [
    "Your team goes quiet in meetings.",
    "Good people keep asking for more clarity, or leave.",
    "You are not sure how your team really sees you.",
  ],
  answerPrompt: "answer for how you actually lead, based on the last month",
  time: "3 minutes",
  category: "Leadership",
  groups: [
    { id: "A", name: "Direction and communication", firstAction: "Write your team's goal and top three priorities on one page, and share it at your next meeting.",
      steps: ["Write your team's goal and top three priorities on one page.", "Share the page at your next meeting and ask one person to repeat it back.", "Check at day 30 that your team can still name the three priorities."] },
    { id: "B", name: "Trust and feedback", firstAction: "Ask your team, \"What is one thing I could start or stop to make work easier?\" and act on one answer.",
      steps: ["Ask your team, \"What is one thing I could start or stop to make work easier?\"", "Act on one answer and tell the team what you changed by day 7.", "Give one specific, honest piece of feedback each week for the next four weeks."] },
    { id: "C", name: "Delegation and recognition", firstAction: "Delegate one real task with a clear result, and thank someone specifically each day for a week.",
      steps: ["Delegate one real task with a clear result and a deadline.", "Thank someone specifically each day for the next week.", "Review the delegated task at day 30 and decide what to hand over next."] },
  ],
  statements: statements("l", [
    "My team can say what we are working toward and why it matters.",
    "Each person knows what is expected of them.",
    "I listen without interrupting or defending myself.",
    "I hold regular one-to-ones with each person.",
    "People can disagree with me without fear.",
    "I give specific, honest feedback soon after the event.",
    "I notice when someone is struggling, and check in.",
    "I hand over real responsibility, with the authority to match.",
    "I thank people specifically for good work.",
    "I own my mistakes openly.",
  ], [["A", 1, 4], ["B", 5, 7], ["C", 8, 10]]),
  resultLines: {
    strong: "You lead with clarity and care. Keep going, and ask your team what to sharpen.",
    steady: "You have a solid base. One focused change will lift your team.",
    attention: "There are blind spots worth looking at. Start with your first step this month.",
  },
  goDeeper: { label: "Your view is half the picture. Ask us about the anonymous team view, so you can see the gap between how you lead and how your team sees it.", href: "/#contact" },
};

export const managersWeekly: ResourceTool = {
  slug: "managers-weekly-toolkit",
  title: "Manager's Weekly Toolkit",
  headline: "Managers don't need more time. They need a rhythm.",
  promise: "Three minutes. Ten questions. See how steady your weekly management rhythm is, and get a simple week to follow.",
  familiar: [
    "Your week is eaten by urgent things, and your team gets what is left.",
    "People wait for answers, and small problems grow.",
    "You are not sure whether you are managing or just firefighting.",
  ],
  answerPrompt: "answer for a typical week",
  time: "3 minutes",
  category: "Leadership",
  groups: [
    { id: "A", name: "Plan", firstAction: "Block 30 minutes every Monday, and write each person's top three priorities.",
      steps: ["Block 30 minutes every Monday and write each person's top three priorities.", "Keep a simple list of tasks, owners and deadlines from this week.", "Review the Monday plan at day 30 and fix the weakest part."] },
    { id: "B", name: "Connect", firstAction: "Book a 20-minute one-to-one with each person this week, and start with \"What is blocking you?\"",
      steps: ["Book a 20-minute one-to-one with each person this week.", "Start each one-to-one with \"What is blocking you?\" and act on one answer.", "Run a short weekly team huddle from day 7 onward."] },
    { id: "C", name: "Review", firstAction: "Block 15 minutes every Friday to review wins and blockers, and thank one person by name.",
      steps: ["Block 15 minutes every Friday to review wins and blockers.", "Thank one person by name each Friday.", "Review the week at day 30 and note what to change."] },
  ],
  statements: statements("m", [
    "I set each person's top three priorities every week.",
    "I protect 30 minutes a week to plan my team's work.",
    "I keep a simple list of tasks, owners and deadlines.",
    "I hold a one-to-one with each person every week or two.",
    "I ask \"What is blocking you?\" and act on the answer.",
    "I give specific feedback within a week.",
    "I run a short weekly team huddle.",
    "I thank someone for a specific result every week.",
    "I deal with small problems before they grow.",
    "I review the week on Friday and note what to change.",
  ], [["A", 1, 3], ["B", 4, 7], ["C", 8, 10]]),
  resultLines: {
    strong: "You have a steady weekly rhythm. Keep it, and teach it to the next manager.",
    steady: "You have the habits. Make the weakest one a fixed slot in your diary.",
    attention: "Your week is running you. Start with the rhythm below.",
  },
  goDeeper: { label: "Want your managers trained in this rhythm? Ask us about a manager training programme.", href: "/#contact" },
  rhythm: {
    title: "Your weekly rhythm",
    lines: [
      "Monday, 15 minutes: set the top three priorities with each person.",
      "Tuesday to Thursday: one-to-ones of 20 minutes each, and remove blockers.",
      "Friday, 15 minutes: review wins and blockers, thank someone, and plan next week.",
    ],
  },
};

export const ninetyDayPlan: ResourceTool = {
  slug: "90-day-plan",
  title: "90-Day Plan",
  headline: "Ninety days. One goal. Three priorities.",
  promise: "Three minutes. Ten questions. See whether you are ready to start a 90-day plan for a leadership handover or for growth, and what to settle first.",
  familiar: [
    "The goal is so big that nothing actually starts.",
    "Everything is a priority, so nothing gets finished.",
    "Reviews are planned, then skipped when the week gets busy.",
  ],
  answerPrompt: "answer for how things are today, not how you hope they will be",
  time: "3 minutes",
  category: "Leadership",
  groups: [
    { id: "A", name: "Clarity", firstAction: "Write your one goal and your one number on a single line.",
      steps: ["Write your one goal and your one number on a single line.", "Name your three priorities and no more.", "Share the goal with the people involved by day 7."] },
    { id: "B", name: "Commitment", firstAction: "Name your three priorities, your accountability partner, and one thing you will stop doing.",
      steps: ["Name your accountability partner and agree a weekly check-in with them.", "Write down the one thing you will stop doing, and stop it.", "Block time in the calendar for the three priorities."] },
    { id: "C", name: "Rhythm", firstAction: "Put a 30-minute weekly review in the diary for 13 weeks, and set the day-90 date.",
      steps: ["Put a 30-minute weekly review in the diary for 13 weeks.", "Name the three biggest risks and what to do about each.", "Set the day-90 review date in the diary now."] },
  ],
  statements: statements("n", [
    "I can state the one goal for the next 90 days in one sentence.",
    "I can name three priorities, and no more than three.",
    "I have one number that will show whether we succeeded.",
    "Someone other than me will hold me accountable.",
    "I know what we will stop doing to make room for the plan.",
    "The people involved know the plan and their part in it.",
    "I have blocked time in the calendar for the priorities.",
    "I have named the three biggest risks and what to do about each.",
    "A weekly review is already in the diary.",
    "I know the date of the day-90 review.",
  ], [["A", 1, 3], ["B", 4, 7], ["C", 8, 10]]),
  resultLines: {
    strong: "You are ready to start. Begin on day 1.",
    steady: "You are close. Close the gaps in your lowest group first.",
    attention: "Settle your first step before you start, so the plan has a chance.",
  },
  goDeeper: { label: "Want a thinking partner for your next 90 days? Let's talk.", href: "/#contact" },
  trackCards: [
    { label: "Succession", detail: "Handing over or stepping into a leadership role" },
    { label: "Growth", detail: "Growing revenue, reach, quality or capacity" },
  ],
  trackNote: "Doing both? One plan covers both.",
};

const wellnessSafety = "This is a self-reflection tool, not a medical or mental health assessment. If you are struggling, please speak to a health professional or someone you trust. If it is urgent, contact your local emergency number.";
const wellnessResult = {
  strong: "Wellbeing is a real strength. Protect it and check back at 90 days.",
  steady: "You have good foundations. Strengthen your lowest group first.",
  attention: "Wellbeing needs care now. Start with one small step this week.",
};
const wellnessGoDeeper = { label: "Want wellbeing built into how your team works? Ask us about wellness coaching and team programmes.", href: "/#contact" };
const wellnessFamiliar: [string, string, string] = [
  "You finish the day with nothing left for the people you love.",
  "Rest always feels like something you will do later.",
  "Your team is tired, and nobody says so.",
];

export const wellnessMe: ResourceTool = {
  slug: "wellness-audit-me",
  title: "Wellness Audit: for me",
  headline: "Feel well. Work well.",
  promise: "Three minutes. Pick your checklist: for you, or for your team. See where wellbeing is strong, and what to do first.",
  familiar: wellnessFamiliar,
  answerPrompt: "answer for the last month",
  time: "3 minutes",
  category: "Wellness",
  groups: [
    { id: "A", name: "Body and rest", firstAction: "Pick one: a fixed bedtime, a real lunch break or a 20-minute walk, and keep it for 7 days.",
      steps: ["Pick one: a fixed bedtime, a real lunch break or a 20-minute walk.", "Keep your pick every day for 7 days.", "Choose a second habit from this group by day 30."] },
    { id: "B", name: "Mind and boundaries", firstAction: "Choose one thing to say no to this week, and set a time to switch off each evening.",
      steps: ["Choose one thing to say no to this week.", "Set a time to switch off each evening, and keep it for 7 days.", "Notice at day 30 when you are getting stressed, and respond early."] },
    { id: "C", name: "People and joy", firstAction: "Plan one conversation with someone you trust, and one thing you enjoy, this week.",
      steps: ["Plan one conversation with someone you trust this week.", "Plan one thing you enjoy this week, and do it.", "Take your rest days and leave at day 30, and note how it felt."] },
  ],
  statements: statements("e", [
    "I sleep enough most nights to feel rested.",
    "I take real breaks during the working day.",
    "I eat regular meals and drink enough water.",
    "I move my body most days.",
    "I can switch off from work in the evenings.",
    "I say no when I am overloaded.",
    "I notice early when I am getting stressed or tired, and respond.",
    "I have at least one person I can talk to honestly.",
    "I make time each week for something I enjoy.",
    "I take my rest days and leave.",
  ], [["A", 1, 4], ["B", 5, 7], ["C", 8, 10]]),
  resultLines: wellnessResult,
  goDeeper: wellnessGoDeeper,
  safetyLine: wellnessSafety,
};

export const wellnessTeam: ResourceTool = {
  ...wellnessMe,
  slug: "wellness-audit-team",
  title: "Wellness Audit: for my team",
  answerPrompt: "answer for how your team works today",
  groups: [
    { id: "A", name: "Workload and rest", firstAction: "Review workloads with each person, and protect breaks and leave.",
      steps: ["Review workloads with each person and protect their breaks.", "Make leave easy to take, and say so to the team.", "Check at day 30 that people are taking breaks and leave."] },
    { id: "B", name: "Safety and voice", firstAction: "Ask \"What is one thing that would make work easier?\" and act on one answer.",
      steps: ["Ask \"What is one thing that would make work easier?\" in your next team meeting.", "Act on one answer and tell the team by day 7.", "Ask again at day 30 whether people feel able to raise problems."] },
    { id: "C", name: "Care and recognition", firstAction: "Check in on each person's wellbeing every week, and thank someone specifically each day.",
      steps: ["Check in on each person's wellbeing every week.", "Thank someone specifically each day for the next week.", "Share where staff can get support, and remind the team at day 30."] },
  ],
  statements: statements("t", [
    "Workloads are realistic for most people.",
    "People take breaks and leave without guilt.",
    "Hours and overtime are fair and predictable.",
    'People can say "I am overloaded" and be heard.',
    "The workplace is physically safe and fit for use.",
    "People can raise problems or disagree without fear.",
    "Leaders model healthy habits, such as not sending work messages at night.",
    "Someone checks in on how people are doing, not only what they deliver.",
    "Staff know where to get support if they are struggling.",
    "Good work is thanked in specific ways.",
  ], [["A", 1, 4], ["B", 5, 7], ["C", 8, 10]]),
  resultLines: wellnessResult,
  goDeeper: wellnessGoDeeper,
  safetyLine: wellnessSafety,
};

export const wellnessAudit: ResourceTool = {
  ...wellnessMe,
  slug: "wellness-audit",
  variants: [wellnessMe, wellnessTeam],
};
