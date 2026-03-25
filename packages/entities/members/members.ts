import { type Team } from "../teams/teams";

const ROLES_ARRAY = ["owner", "editor", "viewer"] as const;

export type MemberRole = {
  id: (typeof ROLES_ARRAY)[number];
  label: string;
};

const STATUS_ARRAY = ["active", "invited", "disabled"] as const;

export type MemberStatus = {
  id: (typeof STATUS_ARRAY)[number];
  label: string;
};

export type Member = {
  id: string & { __brand: "MEMBER_ID" };
  role: MemberRole["id"];
  status: MemberStatus["id"];
  label: string;
  email: string;
  image: string;
  created: number;
  updated: number;
  active: number;
  team: Team["id"];
};
