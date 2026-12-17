import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Portfolio Settings & Copy",
  type: "document",
  fields: [
    defineField({
      name: "fullName",
      title: "Full Name (Header & Hero)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroTagline",
      title: "Hero Tagline (Below Name)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroRole",
      title: "Hero Role @ Company",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "section1Eyebrow",
      title: "Scroll Section 1 — Eyebrow",
      type: "string",
    }),
    defineField({
      name: "section1Heading",
      title: "Scroll Section 1 — Heading",
      type: "string",
    }),
    defineField({
      name: "section1Body",
      title: "Scroll Section 1 — Body",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "section2Eyebrow",
      title: "Scroll Section 2 — Eyebrow",
      type: "string",
    }),
    defineField({
      name: "section2Heading",
      title: "Scroll Section 2 — Heading",
      type: "string",
    }),
    defineField({
      name: "section2Body",
      title: "Scroll Section 2 — Body",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "experiences",
      title: "Experience Timeline (Grouped by Company)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "company", title: "Company / Organization", type: "string" },
            {
              name: "totalDuration",
              title: "Total Duration (Auto-calculated for multi-role companies)",
              description: "Leave blank when adding multiple roles—calculated automatically.",
              type: "string",
            },
            {
              name: "description",
              title: "Company Overview / Description (Optional — shown on ↗ click)",
              type: "text",
              rows: 3,
            },
            {
              name: "roles",
              title: "Roles at this Company",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    { name: "title", title: "Role Title", type: "string" },
                    {
                      name: "period",
                      title: "Start – End Month (e.g. Mar 2026 – Present)",
                      description:
                        "Write only start and end month (e.g. Jul 2023 – Sep 2024). Duration is appended automatically.",
                      type: "string",
                    },
                    {
                      name: "award",
                      title: "Distinction / Award (Optional)",
                      type: "string",
                    },
                    {
                      name: "description",
                      title: "Short Description (Optional)",
                      type: "text",
                      rows: 2,
                    },
                    {
                      name: "skills",
                      title: "Skills",
                      type: "array",
                      of: [{ type: "string" }],
                    },
                    {
                      name: "isCurrent",
                      title: "Current Role?",
                      type: "boolean",
                      initialValue: false,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    }),
    defineField({
      name: "credentials",
      title: "Achievements",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "title",
              title: "Achievement Title",
              type: "string",
            },
            {
              name: "url",
              title: "Link / Certificate URL (Optional)",
              description: "Optional link (e.g. https://...)",
              type: "string",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "workSectionSubtitle",
      title: "Work Section Subtitle",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "footerHeading",
      title: "Footer Heading",
      type: "string",
    }),
    defineField({
      name: "footerDescription",
      title: "Footer Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
    }),
    defineField({
      name: "linkedinUrl",
      title: "LinkedIn URL",
      type: "url",
    }),
    defineField({
      name: "githubUrl",
      title: "GitHub URL",
      type: "url",
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram URL",
      type: "url",
    }),
    defineField({
      name: "showGithub",
      title: "Show GitHub Icon",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "showLinkedIn",
      title: "Show LinkedIn Icon",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "showInstagram",
      title: "Show Instagram Icon",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "showEmail",
      title: "Show Email Button",
      type: "boolean",
      initialValue: true,
    }),
  ],
});
