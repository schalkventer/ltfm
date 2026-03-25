import type { Task } from "../tasks";
import type { Member } from "../members";

export type Comment = {
  id: string & { __brand: "COMMENT_ID" };
  content: string;
  member: Member["id"];
  timestamp: number;
  task: Task["id"];
};
