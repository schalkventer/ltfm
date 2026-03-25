import { faker as f } from "@faker-js/faker";
import type { Comment } from "../comments";

export const mockComment = (
  props: Pick<Comment, "member" | "task">,
): Comment => {
  const { member } = props;

  return {
    id: f.string.uuid() as Comment["id"],
    member,
    task: props.task,

    timestamp: f.datatype.boolean()
      ? f.date.recent().getTime()
      : f.date.past().getTime(),

    content: f.datatype.boolean(0.75)
      ? f.lorem.sentences({ min: 1, max: 3 })
      : f.lorem.paragraphs({ min: 1, max: 4 }),
  };
};
