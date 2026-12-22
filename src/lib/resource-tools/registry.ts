// The one list the hub reads. Adding a tool here adds its card on /resources.
// Each tool's content file is added here as it ships; Phase 0 ships with none.
import type { ResourceTool } from "./types";

export const RESOURCE_TOOLS: ResourceTool[] = [];

export const TOOL_CATEGORIES = ["Leadership", "Wellness", "Education", "Sales", "Operations"] as const;
