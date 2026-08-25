import { defineField, defineType } from "sanity";

export const hero = defineType({
  name: "hero",
  title: "Hero",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      description: "Main page image",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
    }),
    defineField({
      name: "ctas",
      title: "Call to action (optional cta)",
      type: "array",
      of: [{ type: "cta" }],
      validation: (rule) => rule.max(2),
    }),
  ],
  preview: {
    select: {
      title: "heading",
      subtitle: "subtitle",
      media: "image",
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title,
        subtitle: subtitle || "",
        media: media,
      };
    },
  },
});
