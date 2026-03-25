import type { Project } from "../projects";

const PRIORITY_ARRAY = ["low", "medium", "high"] as const;

export type TaskPriority = {
  id: (typeof PRIORITY_ARRAY)[number];
  label: string;
  swatch: string;
};

const STATUS_ARRAY = [
  "pending",
  "in-progress",
  "completed",
  "archived",
] as const;

export type Status = {
  id: (typeof STATUS_ARRAY)[number];
  label: string;
  swatch: string;
};

export type Task = {
  id: string & { __brand: "TASK_ID" };
  created: number;
  updated: number;
  status: Status["id"];
  priority: TaskPriority["id"];
  label: string;
  description: string;
  project: Project["id"];
};
