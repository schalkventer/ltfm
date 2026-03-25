import { type Member } from "../members";
import { type Project } from "../projects";
import { type Task } from "../tasks";
import { type Attachment } from "../attachments";
import { type Comment } from "../comments";

const OPERATION_ARRAY = ["add", "edit", "remove"] as const;

export type Operation = {
  id: (typeof OPERATION_ARRAY)[number];
  label: string;
  swatch: string;
};

export type Activity = {
  id: string & { __brand: "ACTIVITY_ID" };
  timestamp: number;
  operation: Operation["id"];
  member: Member["id"];

  target: {
    task?: Task["id"];
    project?: Project["id"];
    member?: Member["id"];
    comment?: Comment["id"];
    attachment?: Attachment["id"];
  };
};
