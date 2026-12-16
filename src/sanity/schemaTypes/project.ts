import { defineField, defineType } from "sanity";

export const projectType = defineType({
  name: "project",
  title: "Project / Experience Card",
  type: "document",
  fields: [
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 1,
    }),
    defineField({
      name: "number",
      title: "Card Number (e.g. 01, 02)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
    }),
    defineField({
      name: "org",
      title: "Organization / Role",
      type: "string",
    }),
    defineField({
      name: "liveUrl",
      title: "Live Project URL (Optional)",
      type: "url",
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image (Optional)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "description",
      title: "Summary Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "highlights",
      title: "Architecture & Product Highlights",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "tags",
      title: "Tech & Skill Tags",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "impact",
      title: "Bottom Impact Line",
      type: "string",
    }),
  ],
});
