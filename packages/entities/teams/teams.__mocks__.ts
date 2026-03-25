import { faker as f } from "@faker-js/faker";
import { type Team } from "../teams";

export const mockTeam = (props: Pick<Team, "owner">): Team => {
  return {
    id: f.string.uuid() as Team["id"],

    label: f.datatype.boolean()
      ? f.lorem.words({ min: 1, max: 3 })
      : f.lorem.sentence({ min: 1, max: 3 }),

    owner: props.owner,
  };
};
