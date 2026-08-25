import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "siteTitle",
      title: "Site Title",
      type: "string",
      description: "Site title (displayed in browser)",
    }),
    defineField({
      name: "logo",
      title: "Site Logo",
      type: "image",
      description: "Site Logo",
    }),

    // Header Section
    defineField({
      name: "headerSection",
      title: "Header Section",
      type: "object",
      fields: [
        defineField({
          name: "cta",
          title: "Call to action",
          type: "cta",
          description: "Call to action displayed in the header.",
        }),
        defineField({
          name: "headerLogo",
          title: "Header Logo",
          type: "image",
          description: "Logo for the header section",
        }),
      ],
    }),

    // Footer
    defineField({
      name: "footerText",
      title: "Footer Text",
      description: "Footer title",
      type: "string",
    }),
    defineField({
      name: "footerLinksTitle",
      title: "Footer Links Text",
      description: "Footer links title",
      type: "string",
    }),
    defineField({
      name: "footerLinks",
      title: "Footer Links",
      description: "Internal or external links",
      type: "array",
      of: [{ type: "cta" }],
    }),
    defineField({
      name: "footerLogo",
      title: "Footer Logo",
      type: "image",
      description: "Logo for the header section",
    }),

    // Fields for Address, Email, Telephone, Opening Hours, and Copyright Notice

    defineField({
      name: "email",
      title: "Email",
      type: "array",
      description: "Email contact (with optional link)",
      of: [{ type: "textContentWithLink" }],
    }),

    // defineField({
    //   name: "telephone",
    //   title: "Telephone",
    //   type: "array",
    //   description: "Telephone numbers (with optional link)",
    //   of: [{ type: "textContentWithLink" }],
    // }),

    defineField({
      name: "copyrightNotice",
      title: "Copyright Notice",
      type: "string",
      description:
        "The copyright notice to display (e.g., © 2024 Studio Monox Ltd. All Rights Reserved)",
    }),
  ],
  preview: {
    select: {
      title: "siteTitle",
      media: "logo",
    },
    prepare({ title, media }) {
      return {
        title: title || "Site Settings",
        media: media,
      };
    },
  },
});
