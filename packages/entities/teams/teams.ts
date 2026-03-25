import type { Member } from "../members";

export type Team = {
  id: string & { __brand: "TEAM_ID" };
  label: string;
  owner: Member["id"];
};
