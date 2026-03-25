import { faker as f } from "@faker-js/faker";
import { type Attachment } from "../attachments";

export const mockAttachment = (
  props: Pick<Attachment, "project">,
): Attachment => ({
  id: f.string.uuid() as Attachment["id"],
  url: f.image.urlPicsumPhotos(),
  filename: f.system.fileName(),
  blob: null,
  project: props.project,
  type: "image/png",
});
