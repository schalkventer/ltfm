import { faker as f } from "@faker-js/faker";
import type { Member } from "../members";

export const mockMember = (props: Pick<Member, "team">): Member => {
  return {
    id: f.string.uuid() as Member["id"],
    label: f.person.fullName(),
    email: f.internet.email(),
    active: Date.now(),
    created: f.date.past().getTime(),
    updated: f.date.recent().getTime(),
    image: f.image.avatar(),
    role: f.helpers.arrayElement(["owner", "editor", "viewer"]),
    status: f.helpers.arrayElement(["active", "invited", "disabled"]),
    team: props.team,
  };
};
