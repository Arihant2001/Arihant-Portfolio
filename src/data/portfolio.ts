import { ProjectItem, SiteSettings } from "@/types/portfolio";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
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
      company: "Deutsche Bank",
      description:
        "3.5+ years in production FinTech—architecting distributed credit & lending platforms, event-driven Kafka pipelines, and leading end-to-end SDLC, incident response, and lead-time optimization.",
      roles: [
        {
          title: "Associate",
          period: "Mar 2026 – Present",
          description:
            "Architecting distributed FinTech systems, event-driven pipelines, and leading end-to-end SDLC and incident response.",
          skills: ["Java", "Generative AI", "Spring Boot", "Apache Kafka", "GraphQL"],
          isCurrent: true,
        },
        {
          title: "Senior Analyst",
          period: "Oct 2024 – Feb 2026",
          description:
            "Scaled backend services and full-stack banking workflows across distributed databases.",
          skills: ["Java", "MongoDB", "AngularJS", "Node.js", "Oracle DB"],
        },
        {
          title: "Graduate Analyst",
          period: "Jul 2023 – Oct 2024",
          award: "DB Cloud Engineer Program (With Distinction)",
          skills: ["Large-scale Data Analysis", "SQL", "SDLC"],
        },
      ],
    },
    {
      company: "Indian Institute of Technology, Ropar",
      roles: [
        {
          title: "Junior Research Fellow",
          period: "Nov 2022 – Jun 2023",
          award: "CHANAKYA Fellowship",
          skills: ["Machine Learning", "Python", "Computer Vision"],
        },
      ],
    },
  ],
  credentials: [
    "Associate (SDE2) @ Deutsche Bank",
    "3.5+ Yrs Production FinTech",
    "Product Management & SDLC",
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

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "deutsche-bank-systems",
    number: "01",
    title: "Distributed FinTech & SDLC Execution",
    subtitle: "Backend Architecture · Full-Stack · Incident Response",
    org: "Deutsche Bank · Associate (3.5+ yrs)",
    image: "/projects/credit-risk.jpg",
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
    id: "iit-ropar-research",
    number: "02",
    title: "Generative AI, ML & Applied Research",
    subtitle: "Generative AI · Machine Learning · Computer Vision",
    org: "Applied AI & Prior Research",
    image: "/projects/tiny-object.jpg",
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
    id: "community-tech-leadership",
    number: "03",
    title: "Product, Team Leadership & E-Summit",
    subtitle: "Head of Technology · PEC Institute Color",
    org: "PEC Chandigarh · ACM & EIC-PEC",
    image: "/projects/pecfest-tech.jpg",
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
    id: "algorithms-and-blockchain",
    number: "04",
    title: "Web3 / NFT Marketplace & Competitive Coding",
    subtitle: "Blockchain Engineering & CS Fundamentals",
    org: "Flugelsoft · LeetCode 3★ · CodeChef 4★",
    image: "/projects/fintech-ux.jpg",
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
