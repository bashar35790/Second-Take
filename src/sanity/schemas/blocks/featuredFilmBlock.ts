import { defineField, defineType } from "sanity";

export const featuredFilmBlock = defineType({
  name: "featuredFilmBlock",
  title: "Featured Film / Editor's Pick",
  type: "object",
  fields: [
    defineField({
      name: "eyebrowLabel",
      title: "Eyebrow label",
      type: "string",
      initialValue: "EDITOR'S PICK",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "film",
      title: "Film",
      type: "reference",
      to: [{ type: "film" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "ctaLabel",
      title: "CTA label",
      type: "string",
      initialValue: "Read reviews",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "film.title",
      subtitle: "eyebrowLabel",
    },
  },
});
