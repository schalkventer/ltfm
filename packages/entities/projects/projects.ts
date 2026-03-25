import type { Team } from "../teams";

const STATUS_ARRAY = ["active", "disabled", "archived"] as const;

export type ProjectStatus = {
  id: (typeof STATUS_ARRAY)[number];
  label: string;
  swatch: string;
};

export type Project = {
  id: string & { __brand: "PROJECT_ID" };
  label: string;
  description: string;
  created: number;
  updated: number;
  status: ProjectStatus["id"];
  team: Team["id"];
};
