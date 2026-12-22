// Source: TEF Resources Hub Lovable prompts (Dec 10), Prompt 2. Wording as written except the Strong line,
// which follows the approved habit loop (check back at 90 days). Steps are PROPOSED and need approval.
import type { ResourceTool } from "../types";

export const teacherRetention: ResourceTool = {
  slug: "teacher-retention-checklist",
  title: "Teacher Retention Checklist",
  headline: "Losing teachers is costing your students.",
  promise: "Three minutes. Ten questions. See what keeps teachers and what pushes them out, and what to fix first.",
  familiar: [
    "Teachers leave mid-year and classes go without a teacher.",
    "New hires keep leaving before they settle in.",
    "Students lose continuity, and parents notice.",
  ],
  answerPrompt: "answer for how your school runs today",
  time: "3 minutes",
  category: "Education",
  groups: [
    {
      id: "A",
      name: "Pay and workload",
      firstAction: "Publish a clear pay calendar, list every extra duty, and share them out by rotation.",
      steps: [
        "Write down how teacher pay is worked out and share it with every teacher by day 7.",
        "List every extra duty and share them out by rotation this month.",
        "Ask teachers at day 30 whether their workload now feels fair.",
      ],
    },
    {
      id: "B",
      name: "Support and respect",
      firstAction: "Hold a 30-minute listening session with teachers and agree one visible change.",
      steps: [
        "Hold a 30-minute listening session with teachers and ask what makes them leave.",
        "Agree one visible change with the teachers and tell them by day 7.",
        "Assign a named colleague to guide every new hire for their first term.",
      ],
    },
    {
      id: "C",
      name: "Growth and recognition",
      firstAction: "Give each teacher one specific thank-you and one development conversation this month.",
      steps: [
        "Give each teacher one specific thank-you this month.",
        "Book one development conversation with each teacher before the end of the term.",
        "Hold an honest exit conversation with the next teacher who leaves, and act on one thing they say.",
      ],
    },
  ],
  statements: [
    { id: "t1", group: "A", text: "Teachers are paid on time and understand how their pay is worked out." },
    { id: "t2", group: "A", text: "Teaching loads and extra duties are shared fairly." },
    { id: "t3", group: "A", text: "Teachers have protected time to plan and mark." },
    { id: "t4", group: "B", text: "Teachers can raise a concern with leadership without fear." },
    { id: "t5", group: "B", text: "Leadership backs teachers when a student behaves badly." },
    { id: "t6", group: "B", text: "New teachers get a proper welcome and a named colleague to guide them." },
    { id: "t7", group: "B", text: "Teachers have the basic materials they need." },
    { id: "t8", group: "C", text: "Every teacher has had a development opportunity this year." },
    { id: "t9", group: "C", text: "Good teaching is thanked in specific, regular ways." },
    { id: "t10", group: "C", text: "We hold an honest exit conversation when a teacher leaves, and act on it." },
  ],
  resultLines: {
    strong: "Your school is a place teachers want to stay. Keep it up and check back at 90 days.",
    steady: "You are close. Fix your lowest group before next term.",
    attention: "Your teachers may be at risk of leaving. Act on your first step this week.",
  },
  goDeeper: { label: "Want the full picture from your teachers? Run the anonymous teacher version with us.", href: "/#contact" },
  softLink: { label: "Training for your staff? See the School Training Brief", href: "/resources/school-training-brief" },
};
