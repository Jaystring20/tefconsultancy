// The one list the hub reads. Adding a tool here adds its card on /resources.
// Each tool's content file is added here as it ships.
import type { ResourceTool } from "./types";

import { workforceCheckIn } from "./content/workforce-check-in";
import { teacherRetention } from "./content/teacher-retention";
import { schoolTrainingBrief } from "./content/school-training-brief";
import { salesHandover, ownersDelegation, teamLeaderAudit, managersWeekly, ninetyDayPlan, wellnessAudit } from "./content/phase2";

export const RESOURCE_TOOLS: ResourceTool[] = [
  workforceCheckIn,
  teacherRetention,
  schoolTrainingBrief,
  salesHandover,
  ownersDelegation,
  teamLeaderAudit,
  managersWeekly,
  ninetyDayPlan,
  wellnessAudit,
];

export const TOOL_CATEGORIES = ["Leadership", "Wellness", "Education", "Sales", "Operations"] as const;
