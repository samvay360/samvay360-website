import { defineField, defineType } from "sanity";
import { orderField } from "./shared";

export const client = defineType({
  name: "client",
  title: "Client",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "logo", type: "image", description: "Leave empty to show the name instead." }),
    defineField({ name: "onDark", title: "Logo needs a dark background", type: "boolean" }),
    orderField,
  ],
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", media: "logo" } },
});
