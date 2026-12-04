import { defineField, defineType } from "sanity";

export const filmDiscoveryBlock = defineType({
  name: "filmDiscoveryBlock",
  title: "Film Discovery",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      initialValue: "Discover films",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "showGenreFilter",
      title: "Show genre filter",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "showYearFilter",
      title: "Show release year filter",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "showSortControl",
      title: "Show sort control",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "defaultSort",
      title: "Default sort",
      type: "string",
      initialValue: "highest-rated",
      options: {
        layout: "radio",
        list: [
          { title: "Highest rated", value: "highest-rated" },
          { title: "Newest first", value: "newest" },
          { title: "Oldest first", value: "oldest" },
          { title: "Title (A–Z)", value: "title-asc" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "heading",
      subtitle: "defaultSort",
    },
  },
});
