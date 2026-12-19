import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Portfolio Settings & Copy",
  type: "document",
  groups: [
    { name: "general", title: "Hero & Sections" },
    { name: "profiles", title: "Profiles" },
    { name: "connect", title: "Connect" },
    { name: "floatingBar", title: "Floating Bar" },
    { name: "aboutMe", title: "About Me" },
  ],
  fieldsets: [
    {
      name: "profilesSection",
      title: "Profiles Section",
      options: { collapsible: true, collapsed: false },
    },
    {
      name: "connectSection",
      title: "Connect Section",
      options: { collapsible: true, collapsed: false },
    },
    {
      name: "floatingBarSection",
      title: "Floating Bar",
      options: { collapsible: true, collapsed: false },
    },
    {
      name: "aboutMeSection",
      title: "About Me Page",
      options: { collapsible: true, collapsed: false },
    },
  ],
  fields: [
    defineField({
      name: "fullName",
      title: "Full Name (Header & Hero)",
      type: "string",
      group: "general",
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
              name: "employmentType",
              title: "Employment Type (Optional)",
              type: "string",
              options: {
                list: [
                  { title: "Full-time", value: "Full-time" },
                  { title: "Part-time", value: "Part-time" },
                  { title: "Internship", value: "Internship" },
                  { title: "Contract", value: "Contract" },
                  { title: "Freelance", value: "Freelance" },
                ],
              },
            },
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
      name: "skillCategories",
      title: "Skills (By Category)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "category",
              title: "Category Name",
              type: "string",
            },
            {
              name: "skills",
              title: "Skills (Comma-separated)",
              description: "e.g. Java, Spring Boot, Apache Kafka, Node.js",
              type: "text",
              rows: 2,
            },
          ],
        },
      ],
    }),
    defineField({
      name: "profiles",
      title: "Additional Custom Profiles",
      type: "array",
      group: "profiles",
      fieldset: "profilesSection",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "platform",
              title: "Platform Logo",
              type: "string",
              options: {
                list: [
                  { title: "LeetCode", value: "leetcode" },
                  { title: "CodeChef", value: "codechef" },
                  { title: "GeeksforGeeks", value: "geeksforgeeks" },
                  { title: "HackerRank", value: "hackerrank" },
                  { title: "GitHub", value: "github" },
                  { title: "LinkedIn", value: "linkedin" },
                  { title: "Other", value: "other" },
                ],
              },
              initialValue: "leetcode",
            },
            {
              name: "title",
              title: "Profile Title",
              type: "string",
            },
            {
              name: "url",
              title: "Profile URL",
              type: "string",
            },
            {
              name: "visible",
              title: "Show Profile on Portfolio",
              type: "boolean",
              initialValue: true,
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
      group: "general",
    }),
    defineField({
      name: "footerHeading",
      title: "Footer Heading",
      type: "string",
      group: "connect",
      fieldset: "connectSection",
    }),
    defineField({
      name: "footerDescription",
      title: "Footer Description",
      type: "text",
      rows: 3,
      group: "connect",
      fieldset: "connectSection",
    }),
    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
      group: "connect",
      fieldset: "connectSection",
    }),
    defineField({
      name: "phoneNumber",
      title: "Mobile Number (Optional — for Call button)",
      type: "string",
      group: "connect",
      fieldset: "connectSection",
    }),
    defineField({
      name: "linkedinUrl",
      title: "LinkedIn URL",
      type: "url",
      group: "connect",
      fieldset: "connectSection",
    }),
    defineField({
      name: "githubUrl",
      title: "GitHub URL",
      type: "string",
      group: "profiles",
      fieldset: "profilesSection",
    }),
    defineField({
      name: "leetcodeUrl",
      title: "LeetCode URL",
      type: "string",
      group: "profiles",
      fieldset: "profilesSection",
    }),
    defineField({
      name: "codechefUrl",
      title: "CodeChef URL",
      type: "string",
      group: "profiles",
      fieldset: "profilesSection",
    }),
    defineField({
      name: "gfgUrl",
      title: "GeeksforGeeks URL",
      type: "string",
      group: "profiles",
      fieldset: "profilesSection",
    }),
    defineField({
      name: "hackerrankUrl",
      title: "HackerRank URL",
      type: "string",
      group: "profiles",
      fieldset: "profilesSection",
    }),
    defineField({
      name: "resumeFile",
      title: "Resume PDF (Upload)",
      description: "Upload your Resume PDF directly, or paste an external link below.",
      type: "file",
      options: {
        accept: ".pdf",
      },
      group: "profiles",
      fieldset: "profilesSection",
    }),
    defineField({
      name: "resumeUrl",
      title: "Resume URL (Optional Fallback)",
      description: "Used if no Resume PDF is uploaded above.",
      type: "string",
      group: "profiles",
      fieldset: "profilesSection",
    }),
    defineField({
      name: "showLeetCode",
      title: "Show LeetCode in Profiles",
      type: "boolean",
      initialValue: true,
      group: "profiles",
      fieldset: "profilesSection",
    }),
    defineField({
      name: "showCodeChef",
      title: "Show CodeChef in Profiles",
      type: "boolean",
      initialValue: true,
      group: "profiles",
      fieldset: "profilesSection",
    }),
    defineField({
      name: "showGfg",
      title: "Show GeeksforGeeks in Profiles",
      type: "boolean",
      initialValue: true,
      group: "profiles",
      fieldset: "profilesSection",
    }),
    defineField({
      name: "showHackerRank",
      title: "Show HackerRank in Profiles",
      type: "boolean",
      initialValue: true,
      group: "profiles",
      fieldset: "profilesSection",
    }),
    defineField({
      name: "showGithub",
      title: "Show GitHub in Profiles",
      type: "boolean",
      initialValue: true,
      group: "profiles",
      fieldset: "profilesSection",
    }),
    defineField({
      name: "showResume",
      title: "Show Resume in Profiles",
      type: "boolean",
      initialValue: true,
      group: "profiles",
      fieldset: "profilesSection",
    }),
    defineField({
      name: "showLinkedIn",
      title: "Show LinkedIn in Connect",
      type: "boolean",
      initialValue: true,
      group: "connect",
      fieldset: "connectSection",
    }),
    defineField({
      name: "showEmail",
      title: "Show Email Button in Connect",
      type: "boolean",
      initialValue: true,
      group: "connect",
      fieldset: "connectSection",
    }),
    defineField({
      name: "showPhone",
      title: "Show Call Button in Connect",
      type: "boolean",
      initialValue: true,
      group: "connect",
      fieldset: "connectSection",
    }),
    defineField({
      name: "profileOrder",
      title: "Coding Profiles Order (Drag to Reorder)",
      description:
        "Add and drag to set the exact display order in the Profiles section.",
      type: "array",
      group: "profiles",
      fieldset: "profilesSection",
      of: [
        {
          type: "string",
          options: {
            list: [
              { title: "LeetCode", value: "leetcode" },
              { title: "CodeChef", value: "codechef" },
              { title: "GeeksforGeeks", value: "geeksforgeeks" },
              { title: "HackerRank", value: "hackerrank" },
              { title: "GitHub", value: "github" },
              { title: "Resume", value: "resume" },
            ],
          },
        },
      ],
      initialValue: [
        "leetcode",
        "codechef",
        "geeksforgeeks",
        "hackerrank",
        "github",
        "resume",
      ],
    }),
    defineField({
      name: "connectOrder",
      title: "Connect Profiles Order (Drag to Reorder)",
      description:
        "Add and drag to set the exact display order in the Connect section.",
      type: "array",
      group: "connect",
      fieldset: "connectSection",
      of: [
        {
          type: "string",
          options: {
            list: [
              { title: "Call (Mobile)", value: "phone" },
              { title: "LinkedIn", value: "linkedin" },
              { title: "Email (Gmail)", value: "email" },
            ],
          },
        },
      ],
      initialValue: ["phone", "linkedin", "email"],
    }),
    defineField({
      name: "floatingIcons",
      title: "Floating Dock Icons (Drag to Reorder)",
      description:
        "Add and drag to set which icons from Coding & Connect Profiles appear in the bottom-right floating dock.",
      type: "array",
      group: "floatingBar",
      fieldset: "floatingBarSection",
      of: [
        {
          type: "string",
          options: {
            list: [
              { title: "GitHub", value: "github" },
              { title: "LeetCode", value: "leetcode" },
              { title: "CodeChef", value: "codechef" },
              { title: "GeeksforGeeks", value: "geeksforgeeks" },
              { title: "HackerRank", value: "hackerrank" },
              { title: "Resume", value: "resume" },
              { title: "LinkedIn", value: "linkedin" },
              { title: "Email (Gmail)", value: "email" },
              { title: "Call (Mobile)", value: "phone" },
            ],
          },
        },
      ],
      initialValue: ["github", "linkedin", "email"],
    }),
    defineField({
      name: "aboutMe",
      title: "About Me Page Content",
      type: "object",
      group: "aboutMe",
      fieldset: "aboutMeSection",
      fields: [
        {
          name: "eyebrow",
          title: "Page Eyebrow",
          type: "string",
          initialValue: "About Me",
        },
        {
          name: "headline",
          title: "Headline",
          type: "text",
          rows: 3,
        },
        {
          name: "intro",
          title: "Intro Thesis",
          type: "text",
          rows: 3,
        },
        {
          name: "recruiterNote",
          title: "How I Operate (Optional Callout)",
          type: "text",
          rows: 2,
        },
        {
          name: "education",
          title: "Education Timeline",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                { name: "institution", title: "Institution", type: "string" },
                { name: "degree", title: "Degree / Program", type: "string" },
                { name: "period", title: "Period (e.g. Jul 2019 – May 2023)", type: "string" },
                { name: "honors", title: "Honors / Distinction (Optional)", type: "string" },
                { name: "description", title: "Description (Optional)", type: "text", rows: 2 },
                {
                  name: "highlights",
                  title: "Coursework / Highlights",
                  type: "array",
                  of: [{ type: "string" }],
                },
                {
                  name: "isCurrent",
                  title: "Currently Studying?",
                  type: "boolean",
                  initialValue: false,
                },
              ],
            },
          ],
        },
        {
          name: "journey",
          title: "My Journey (Chapters)",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                { name: "phase", title: "Phase / Timeline", type: "string" },
                { name: "title", title: "Chapter Title", type: "string" },
                { name: "body", title: "Narrative", type: "text", rows: 3 },
              ],
            },
          ],
        },
        {
          name: "enjoyBuilding",
          title: "What I Enjoy Building",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                { name: "title", title: "Title", type: "string" },
                { name: "description", title: "Description", type: "text", rows: 3 },
                {
                  name: "tags",
                  title: "Tags",
                  type: "array",
                  of: [{ type: "string" }],
                },
              ],
            },
          ],
        },
        {
          name: "beyondWork",
          title: "Beyond Work (Values-Aligned Interests)",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                { name: "title", title: "Interest / Activity", type: "string" },
                { name: "companyValue", title: "Why It Matters at Work", type: "string" },
                { name: "description", title: "Description", type: "text", rows: 3 },
              ],
            },
          ],
        },
        {
          name: "creatorProfiles",
          title: "Social Media & Creator Profiles",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "platform",
                  title: "Platform",
                  type: "string",
                  options: {
                    list: [
                      { title: "LinkedIn", value: "linkedin" },
                      { title: "GitHub", value: "github" },
                      { title: "Instagram", value: "instagram" },
                      { title: "YouTube", value: "youtube" },
                      { title: "X (Twitter)", value: "x" },
                      { title: "Medium", value: "medium" },
                      { title: "Substack", value: "substack" },
                      { title: "Other", value: "other" },
                    ],
                  },
                  initialValue: "linkedin",
                },
                { name: "title", title: "Display Title", type: "string" },
                { name: "handleOrRole", title: "Handle / Focus (Optional)", type: "string" },
                { name: "url", title: "Profile URL", type: "string" },
                {
                  name: "visible",
                  title: "Show on About Page",
                  type: "boolean",
                  initialValue: true,
                },
              ],
            },
          ],
        },
      ],
    }),
  ],
});
