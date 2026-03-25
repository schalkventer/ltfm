import { faker as f } from "@faker-js/faker";
import type { Task } from "../tasks";
import type { Attachment } from "../attachments";
import type { Member } from "../members";
import type { Project } from "../projects";

export const mockTask = (props: {
  project: Project["id"];
  members: Member["id"][];
}): Task => {
  return {
    id: f.string.uuid() as Task["id"],
    created: f.date.past().getTime(),
    updated: f.date.recent().getTime(),

    description: f.datatype.boolean(0.75)
      ? f.lorem.paragraphs({ min: 1, max: 3 })
      : f.lorem.paragraphs({ min: 7, max: 12 }),

    status: f.helpers.arrayElement([
      "pending",
      "in-progress",
      "completed",
      "archived",
    ]),

    project: props.project,

    priority: f.helpers.arrayElement(["low", "medium", "high"]),
    label: f.datatype.boolean(0.75)
      ? f.lorem.words({ min: 1, max: 9 })
      : f.lorem.sentences({ min: 1, max: 3 }),
  };
};
