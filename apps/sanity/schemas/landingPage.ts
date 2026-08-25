import { defineField, defineType } from "sanity";

import { pageComponents } from "./page-components";

export const landingPage = defineType({
  name: "landingPage",
  title: "Landing Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "hero",
      title: "Hero",
      type: "hero",
    }),
    defineField({
      name: "components",
      title: "Components",
      type: "array",
      of: pageComponents,
    }),
  ],
});
