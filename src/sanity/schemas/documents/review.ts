import { defineField, defineType } from "sanity";

const isHalfStep = (value: number) =>
  Number.isInteger(value * 2) || "Rating must be in 0.5 increments.";

export const review = defineType({
  name: "review",
  title: "Review",
  type: "document",
  fields: [
    defineField({
      name: "film",
      title: "Film",
      type: "reference",
      to: [{ type: "film" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "reviewerName",
      title: "Reviewer name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "storyRating",
      title: "Story rating",
      type: "number",
      validation: (rule) =>
        rule.min(0).max(5).custom((value) => value === undefined || isHalfStep(value)),
    }),
    defineField({
      name: "performancesRating",
      title: "Performances rating",
      type: "number",
      validation: (rule) =>
        rule.min(0).max(5).custom((value) => value === undefined || isHalfStep(value)),
    }),
    defineField({
      name: "visualsRating",
      title: "Visuals rating",
      type: "number",
      validation: (rule) =>
        rule.min(0).max(5).custom((value) => value === undefined || isHalfStep(value)),
    }),
    defineField({
      name: "overallRatingOverride",
      title: "Overall rating override",
      type: "number",
      description:
        "Optional. When omitted, the overall score is the rounded mean of the provided sub-ratings.",
      validation: (rule) =>
        rule.min(0).max(5).custom((value) => value === undefined || isHalfStep(value)),
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "text",
      rows: 8,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "spoilerContent",
      title: "Spoiler content",
      type: "text",
      rows: 5,
      description: "Optional hidden analysis revealed by the Show spoilers toggle.",
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "headline",
      subtitle: "reviewerName",
    },
  },
});
