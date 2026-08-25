import { defineField, defineType } from "sanity";

export const textContentWithLink = defineType({
  name: "textContentWithLink",
  title: "Text Content with Link",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: 'The title for this content item (e.g., "Address", "Email")',
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "string",
      description: "The main content (e.g., the actual address, email, or phone number)",
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "string",
      description: "Optional URL for this content item (e.g., for email or telephone link)",
    }),
  ],
});
