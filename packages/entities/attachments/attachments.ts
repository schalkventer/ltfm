import type { Team } from "../teams/teams";
import type { Project } from "../projects/projects";

export type Attachment = {
  id: string & { __brand: "ATTACHMENT_ID" };
  url: string | null;
  filename: string;
  type: `${string}/${string}`;
  project: Project["id"];
  blob: Blob | null;
};
