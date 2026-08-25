import { defineField, defineType } from "sanity";

export const component = defineType({
  name: "component",
  title: "Component",
  type: "object",
  fields: [
    defineField({
      name: "contentType",
      title: "Content type",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "props",
      title: "Component data",
      type: "json",
      description: "Data passed to the matching UI component.",
    }),
  ],
  preview: {
    select: { title: "contentType" },
    prepare: ({ title }) => ({ title: title || "Untitled component" }),
  },
});
