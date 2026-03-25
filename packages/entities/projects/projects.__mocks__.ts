import { faker as f } from "@faker-js/faker";
import { type Project } from "../projects";

export const mockProject = (props: Pick<Project, "team">): Project => {
  return {
    id: f.string.uuid() as Project["id"],

    status: "active",

    label: f.datatype.boolean()
      ? f.lorem.words({ min: 1, max: 3 })
      : f.lorem.sentence({ min: 1, max: 3 }),

    team: props.team,
    created: f.date.past().getTime(),
    updated: f.date.recent().getTime(),

    description: f.datatype.boolean()
      ? f.lorem.sentence({ min: 1, max: 3 })
      : f.lorem.paragraphs({ min: 4, max: 12 }),
  };
};
