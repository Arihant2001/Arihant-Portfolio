import fs from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    const val = line.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvLocal();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local");
  process.exit(1);
}

if (!token) {
  console.error(
    "Missing SANITY_API_WRITE_TOKEN.\nCreate an Editor token at https://www.sanity.io/manage (Project -> API -> Tokens) and add SANITY_API_WRITE_TOKEN=... to .env.local (or pass it inline)."
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-01-01",
  token,
  useCdn: false,
});

async function uploadImage(relativePath) {
  const fullPath = path.resolve(process.cwd(), "public", relativePath.replace(/^\//, ""));
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Image not found: ${fullPath}`);
  }
  const stream = fs.createReadStream(fullPath);
  const asset = await client.assets.upload("image", stream, {
    filename: path.basename(fullPath),
  });
  return {
    _type: "image",
    asset: {
      _type: "reference",
      _ref: asset._id,
    },
  };
}

async function seed() {
  console.log(`Seeding Sanity project "${projectId}" (dataset: "${dataset}")...`);

  const siteSettingsDoc = {
    _id: "siteSettings-main",
    _type: "siteSettings",
    fullName: "Arihant Jain",
    heroTagline:
      "Software Engineer · Distributed Systems · Product Management · Generative AI",
    heroRole: "Associate (SDE2) @ Deutsche Bank",
    section1Eyebrow: "Engineering With Purpose",
    section1Heading: "I build systems designed to scale.",
    section1Body:
      "3.5+ years in production FinTech at Deutsche Bank—working across Java, Spring Boot, Apache Kafka, GraphQL, and end-to-end SDLC. I care about shipping systems that are reliable, maintainable, and efficient.",
    section2Eyebrow: "Engineering × Product × Leadership",
    section2Heading: "I connect technology with the bigger picture.",
    section2Body:
      "Engineering in high-availability FinTech has taught me to work at the intersection of technology, business, and innovation—combining Agile, Product Management, Generative AI, and team leadership. Great products need more than great code; they need the right problems solved.",
    experiences: [
      {
        _key: "exp-db",
        company: "Deutsche Bank",
        totalDuration: "3 yrs 6 mos",
        roles: [
          {
            _key: "role-associate",
            title: "Associate",
            period: "Mar 2026 – Present · 10 mos",
            description:
              "Architecting distributed FinTech systems, event-driven pipelines, and leading end-to-end SDLC and incident response.",
            skills: ["Java", "Generative AI", "Spring Boot", "Apache Kafka", "GraphQL"],
            isCurrent: true,
          },
          {
            _key: "role-senior-analyst",
            title: "Senior Analyst",
            period: "Oct 2024 – Feb 2026 · 1 yr 5 mos",
            description:
              "Scaled backend services and full-stack banking workflows across distributed databases.",
            skills: ["Java", "MongoDB", "AngularJS", "Node.js", "Oracle DB"],
            isCurrent: false,
          },
          {
            _key: "role-grad-analyst",
            title: "Graduate Analyst",
            period: "Jul 2023 – Oct 2024 · 1 yr 4 mos",
            award: "DB Cloud Engineer Program (With Distinction)",
            skills: ["Large-scale Data Analysis", "SQL", "SDLC"],
            isCurrent: false,
          },
        ],
      },
      {
        _key: "exp-iitrpr",
        company: "Indian Institute of Technology, Ropar",
        roles: [
          {
            _key: "role-jrf",
            title: "Junior Research Fellow",
            period: "Nov 2022 – Jun 2023 · 8 mos",
            award: "CHANAKYA Fellowship",
            skills: ["Machine Learning", "Python", "Computer Vision"],
            isCurrent: false,
          },
        ],
      },
    ],
    credentials: [
      "Associate (SDE2) @ Deutsche Bank",
      "Product Management & SDLC",
      "CHANAKYA Fellow @ IIT Ropar",
      "DB Cloud Engineer (Distinction)",
      "Generative AI & Distributed Systems",
      "LeetCode 3★ · CodeChef 4★",
    ],
    workSectionSubtitle:
      "3.5+ years across Distributed Systems, Full-Stack Engineering, Product Management, Generative AI, and Technical Leadership.",
    footerHeading: "Let's connect & build.",
    footerDescription:
      "Open to connecting with recruiters, engineering leaders, and builders around Product Management, SDE-2 / Senior Software Engineer roles, Backend & Full-Stack Engineering, FinTech & Distributed Systems, and Generative AI.",
    email: "arihantjain0109@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/arihant-jain-01",
    githubUrl: "https://github.com/Arihant2001",
  };

  await client.createOrReplace(siteSettingsDoc);
  console.log("✓ Seeded Portfolio Settings & Copy (siteSettings-main)");

  const projectsData = [
    {
      _id: "project-01",
      order: 1,
      number: "01",
      title: "Distributed FinTech & SDLC Execution",
      subtitle: "Backend Architecture · Full-Stack · Incident Response",
      org: "Deutsche Bank · Associate (3.5+ yrs)",
      imagePath: "projects/credit-risk.jpg",
      description:
        "Architecting scalable services, event-driven pipelines, and user-centric interfaces in high-availability production banking—driving operational efficiency, lead time reduction, and end-to-end SDLC execution.",
      highlights: [
        "Backend & Distributed Systems: Built scalable services and event-driven pipelines with Java, Spring Boot, Apache Kafka, Node.js, REST APIs, and GraphQL.",
        "Full-Stack & Data: Delivered responsive interfaces (AngularJS, JavaScript, Figma) and optimized large-scale persistence across Oracle Database, SQL, and MongoDB.",
        "End-to-End Ownership: Agile Project Management, Jira/Confluence workflows, DevOps, Incident Response, and DB Cloud Engineer Program (With Distinction).",
      ],
      tags: ["Java", "Spring Boot", "Apache Kafka", "Oracle DB", "GraphQL"],
      impact: "Associate (SDE2) · High-Availability FinTech",
    },
    {
      _id: "project-02",
      order: 2,
      number: "02",
      title: "Generative AI, ML & Applied Research",
      subtitle: "Generative AI · Machine Learning · Computer Vision",
      org: "Applied AI & Prior Research",
      imagePath: "projects/tiny-object.jpg",
      description:
        "Hands-on experience building with Generative AI and Machine Learning—combining LLM/AI workflow exploration with prior ML & computer vision research at CSIR-CSIO and IIT Ropar.",
      highlights: [
        "Generative AI: Actively building LLM-powered developer workflows, prompt-driven tooling, and applied AI prototypes.",
        "Prior Research (IIT Ropar & CSIR-CSIO): Engineered Fast-Moving Tiny Object Detection pipelines and ML models in Python.",
        "Bridging AI capabilities with production reliability and product-first problem framing.",
      ],
      tags: ["Generative AI", "Python", "Machine Learning", "Computer Vision"],
      impact: "Applied Generative AI & ML",
    },
    {
      _id: "project-03",
      order: 3,
      number: "03",
      title: "Product, Team Leadership & E-Summit",
      subtitle: "Head of Technology · PEC Institute Color",
      org: "PEC Chandigarh · ACM & EIC-PEC",
      imagePath: "projects/pecfest-tech.jpg",
      description:
        "Combining Product Management and Team Leadership across large-scale student tech ecosystems—serving as Head of Technology for E-Summit, Core Committee at PEC ACM CSS, and organizer for CodeChef & PECFEST.",
      highlights: [
        "Head of Technology at E-Summit (EIC-PEC), bringing together entrepreneurs, investors, industry leaders, and student builders.",
        "Core Committee & Publicity/Marketing Head at PEC ACM CSS (3 yrs 9 mos) — awarded the prestigious PEC Institute Color.",
        "Organized fortnightly CodeChef PEC Chapter contests (problem setting & editorials) and designed PECFEST's homepage.",
      ],
      tags: ["Product Management", "Agile", "Node.js", "Team Leadership"],
      impact: "PEC Institute Color · 3.5+ yrs Leadership",
    },
    {
      _id: "project-04",
      order: 4,
      number: "04",
      title: "Web3 / NFT Marketplace & Competitive Coding",
      subtitle: "Blockchain Engineering & CS Fundamentals",
      org: "Flugelsoft · LeetCode 3★ · CodeChef 4★",
      imagePath: "projects/fintech-ux.jpg",
      description:
        "Hands-on Blockchain and NFT Marketplace development using Python and web3.js at Flugelsoft Group of Companies, backed by strong OOP and algorithmic fundamentals.",
      highlights: [
        "Built Blockchain & NFT Marketplace workflows during an 8-month internship at Flugelsoft using Python and web3.js.",
        "Proficient in OOP and DSA: LeetCode 3 Star, CodeChef 4 Star, and HackerRank 5 Star (C++, Python, Problem Solving).",
        "Honors: JEE Advanced 2019, Electronica 3rd Prize, Code Rush 2.0 3rd Prize, and Hacktoberfest Winner.",
      ],
      tags: ["web3.js", "Blockchain", "C++", "Python", "OOP & DSA"],
      impact: "LeetCode 3★ · CodeChef 4★ · HackerRank 5★",
    },
  ];

  for (const item of projectsData) {
    const { imagePath, ...fields } = item;
    const coverImage = await uploadImage(imagePath);
    await client.createOrReplace({
      _type: "project",
      ...fields,
      coverImage,
    });
    console.log(`✓ Seeded Project ${item.number}: ${item.title}`);
  }

  console.log("\nDone! Refresh http://localhost:3000/studio to edit your content.");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
