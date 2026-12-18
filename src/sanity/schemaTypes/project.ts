import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";
import { defineField, defineType } from "sanity";

export const projectType = defineType({
  name: "project",
  title: "Project",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "project" }),
    defineField({
      name: "visible",
      title: "Show Project on Portfolio",
      type: "boolean",
      initialValue: true,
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
      title: "Organization (Optional)",
      type: "string",
    }),
    defineField({
      name: "timeline",
      title: "Project Timeline (Optional)",
      description: "e.g. Jan 2025 – Mar 2025",
      type: "string",
    }),
    defineField({
      name: "liveUrl",
      title: "Live Project URL (Optional)",
      type: "url",
    }),
    defineField({
      name: "coverImage",
      title: "Inner Card Image (Optional)",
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
  ],
});
