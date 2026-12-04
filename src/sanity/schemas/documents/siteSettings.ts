import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "siteTitle",
      title: "Site title",
      type: "string",
      initialValue: "Second Take",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "navItems",
      title: "Navigation items",
      type: "array",
      of: [
        {
          type: "object",
          name: "navItem",
          title: "Navigation item",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "href",
              title: "Href",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "href",
            },
          },
        },
      ],
    }),
    defineField({
      name: "defaultDescription",
      title: "Default description",
      type: "text",
      rows: 3,
    }),
  ],
  preview: {
    select: {
      title: "siteTitle",
    },
  },
});
