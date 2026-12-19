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
    { title: "Associate (SDE2) @ Deutsche Bank" },
    { title: "Product Management & SDLC" },
    { title: "CHANAKYA Fellow @ IIT Ropar" },
    { title: "DB Cloud Engineer (Distinction)" },
    { title: "Generative AI & Distributed Systems" },
    { title: "LeetCode 3★ · CodeChef 4★" },
  ],
  skillCategories: [
    {
      category: "Product Management & Delivery",
      skills: [
        "Product Management",
        "Agile Project Management",
        "Software Development Life Cycle (SDLC)",
        "Operational Efficiency",
        "Lead Time Reduction",
        "Team Leadership",
        "Leadership",
        "Jira",
        "Confluence",
        "Figma",
      ],
    },
    {
      category: "Backend & Distributed Systems",
      skills: [
        "Java",
        "Spring Boot",
        "Apache Kafka",
        "Node.js",
        "Express.js",
        "REST APIs",
        "GraphQL",
        "Object-Oriented Programming (OOP)",
      ],
    },
    {
      category: "Full-Stack & Web Engineering",
      skills: [
        "Full-Stack Development",
        "Web Development",
        "JavaScript",
        "Angular",
        "AngularJS",
      ],
    },
    {
      category: "Data, Databases & Reliability",
      skills: [
        "Oracle Database",
        "SQL",
        "MongoDB",
        "Large-scale Data Analysis",
        "Excel Automation",
        "DevOps",
        "Incident Response",
        "Git",
        "Bitbucket",
      ],
    },
    {
      category: "AI, Algorithms & Web3",
      skills: [
        "Generative AI",
        "Machine Learning",
        "Python",
        "C++",
        "Algorithmic Toolbox",
        "Blockchain",
        "NFT Marketplace",
        "web3.js",
      ],
    },
  ],
  profiles: [
    {
      platform: "leetcode",
      title: "LeetCode",
      url: "https://leetcode.com",
      visible: true,
    },
    {
      platform: "codechef",
      title: "CodeChef",
      url: "https://www.codechef.com",
      visible: true,
    },
    {
      platform: "geeksforgeeks",
      title: "GeeksforGeeks",
      url: "https://www.geeksforgeeks.org",
      visible: true,
    },
    {
      platform: "hackerrank",
      title: "HackerRank",
      url: "https://www.hackerrank.com",
      visible: true,
    },
    {
      platform: "github",
      title: "GitHub",
      url: "https://github.com/Arihant2001",
      visible: true,
    },
  ],
  workSectionSubtitle:
    "3.5+ years across Distributed Systems, Full-Stack Engineering, Product Management, Generative AI, and Technical Leadership.",
  footerHeading: "Let's connect & build.",
  footerDescription:
    "Open to connecting with recruiters, engineering leaders, and builders around Product Management, SDE-2 / Senior Software Engineer roles, Backend & Full-Stack Engineering, FinTech & Distributed Systems, and Generative AI.",
  email: "arihantjain0109@gmail.com",
  phoneNumber: "",
  linkedinUrl: "https://www.linkedin.com/in/arihant-jain-01",
  githubUrl: "https://github.com/Arihant2001",
  leetcodeUrl: "https://leetcode.com",
  codechefUrl: "https://www.codechef.com",
  gfgUrl: "https://www.geeksforgeeks.org",
  hackerrankUrl: "https://www.hackerrank.com",
  resumeUrl: "",
  showGithub: true,
  showLinkedIn: true,
  showEmail: true,
  showPhone: true,
  showLeetCode: true,
  showCodeChef: true,
  showGfg: true,
  showHackerRank: true,
  showResume: true,
  profileOrder: [
    "leetcode",
    "codechef",
    "geeksforgeeks",
    "hackerrank",
    "github",
    "resume",
  ],
  connectOrder: ["phone", "linkedin", "email"],
  floatingIcons: ["github", "linkedin", "email"],
  aboutMe: {
    eyebrow: "About Me",
    headline: "Curious by nature. Calm under ambiguity. Obsessed with why things matter.",
    intro:
      "My main portfolio shows what I’ve shipped. This page is about how I think, where I came from, and the values I bring into an engineering or product room—the habits that shape how I collaborate, make trade-offs, and keep teams moving forward.",
    recruiterNote:
      "“The best engineers don’t just ask how fast a system can run—they ask whether we’re solving the right problem for the human on the other side.”",
    education: [
      {
        institution: "Punjab Engineering College (PEC), Chandigarh",
        degree: "Bachelor of Technology — Computer Science & Engineering",
        period: "Jul 2019 – May 2023",
        honors: "PEC Institute Color · Technical & Leadership Distinction",
        description:
          "Four years that shaped my problem-solving rigor and taught me how to lead peers, organize large-scale technical events, and balance academic depth with real-world building.",
        highlights: [
          "Data Structures & Algorithms",
          "Operating Systems",
          "Database Systems",
          "Software Engineering",
        ],
      },
    ],
    journey: [
      {
        phase: "01 · How It Started",
        title: "Falling in love with building things from a blank screen",
        body: "I got hooked on software the first time a few lines of logic turned into something real people could click and use. In college, I gravitated toward both sides of the table—spending late nights debugging algorithms and mornings rallying student teams to run campus hackathons and technical societies. That dual pull between deep technical craft and people never left me.",
      },
      {
        phase: "02 · The Turning Point",
        title: "Learning to thrive when there is no textbook answer",
        body: "Stepping into research early on taught me humility and structured experimentation. When a problem has no Stack Overflow answer—when data is noisy, constraints compete, and your first three ideas fail—you learn to measure what actually matters, drop ego quickly, and iterate until the signal emerges.",
      },
      {
        phase: "03 · How I Work Today",
        title: "Bridging engineering rigor with product empathy",
        body: "Working in high-stakes production environments taught me that great code is only half the story. What excites me most today is sitting at the intersection of systems, product decisions, and user trust—making complex workflows feel effortless and leaving every codebase and team healthier than I found it.",
      },
    ],
    enjoyBuilding: [
      {
        title: "Clarity out of messy, high-stakes workflows",
        description:
          "I love taking processes that feel intimidating, error-prone, or fragmented and redesigning them—both in architecture and UX—so users make the right decision effortlessly.",
      },
      {
        title: "Systems that stay calm when things go wrong",
        description:
          "Anyone can build for the happy path. I enjoy designing for the edge cases—clean retries, clear failure signals, and predictable behavior when real-world traffic spikes.",
      },
      {
        title: "Small tools that give teams hours back",
        description:
          "Whether it’s an internal automation, an AI-assisted workflow, or a sharper debugging view, I get huge satisfaction from removing friction that slows smart people down.",
      },
      {
        title: "Zero-to-one bets with sharp constraints",
        description:
          "Give me an ambiguous problem, a tight timeline, and a small team—figuring out what to cut, what to prototype, and how to prove value fast is where I feel most alive.",
      },
    ],
    beyondWork: [
      {
        title: "Mentoring & Community Leadership",
        companyValue: "Ownership & Team Multiplier",
        description:
          "I genuinely enjoy helping junior builders untangle tough problems and find their footing. Strong engineering cultures are built when people share context generously.",
      },
      {
        title: "Product Teardowns & Design Critique",
        companyValue: "Customer Obsession",
        description:
          "Outside work, I like dissecting everyday apps—asking why a flow feels intuitive or frustrating. It keeps my product instincts sharp even when I’m deep in backend work.",
      },
      {
        title: "Deliberate Fitness & Mental Hygiene",
        companyValue: "Sustainable High Performance",
        description:
          "High-ownership roles require stamina, not burnout. Consistent training and protecting quiet focus time keep my judgment steady during high-pressure releases.",
      },
      {
        title: "Writing & Explaining Complex Ideas Simply",
        companyValue: "Clear Communication",
        description:
          "If you can’t explain a technical trade-off cleanly in plain English, you don’t understand it well enough yet. I practice distilling hard concepts into crisp narratives.",
      },
    ],
    creatorProfiles: [
      {
        platform: "instagram",
        title: "Instagram",
        url: "https://www.instagram.com/",
        visible: true,
      },
      {
        platform: "x",
        title: "X",
        url: "https://x.com/",
        visible: true,
      },
    ],
  },
};

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "deutsche-bank-systems",
    title: "Distributed FinTech & SDLC Execution",
    subtitle: "Backend Architecture · Full-Stack · Incident Response",
    org: "Deutsche Bank",
    description:
      "Architecting scalable services, event-driven pipelines, and user-centric interfaces in high-availability production banking—driving operational efficiency, lead time reduction, and end-to-end SDLC execution.",
    highlights: [
      "Backend & Distributed Systems: Built scalable services and event-driven pipelines with Java, Spring Boot, Apache Kafka, Node.js, REST APIs, and GraphQL.",
      "Full-Stack & Data: Delivered responsive interfaces (AngularJS, JavaScript, Figma) and optimized large-scale persistence across Oracle Database, SQL, and MongoDB.",
      "End-to-End Ownership: Agile Project Management, Jira/Confluence workflows, DevOps, Incident Response, and DB Cloud Engineer Program (With Distinction).",
    ],
    tags: ["Java", "Spring Boot", "Apache Kafka", "Oracle DB", "GraphQL"],
  },
  {
    id: "iit-ropar-research",
    title: "Generative AI, ML & Applied Research",
    subtitle: "Generative AI · Machine Learning · Computer Vision",
    org: "Applied AI & Prior Research",
    description:
      "Hands-on experience building with Generative AI and Machine Learning—combining LLM/AI workflow exploration with prior ML & computer vision research at CSIR-CSIO and IIT Ropar.",
    highlights: [
      "Generative AI: Actively building LLM-powered developer workflows, prompt-driven tooling, and applied AI prototypes.",
      "Prior Research (IIT Ropar & CSIR-CSIO): Engineered Fast-Moving Tiny Object Detection pipelines and ML models in Python.",
      "Bridging AI capabilities with production reliability and product-first problem framing.",
    ],
    tags: ["Generative AI", "Python", "Machine Learning", "Computer Vision"],
  },
  {
    id: "community-tech-leadership",
    title: "Product, Team Leadership & E-Summit",
    subtitle: "Head of Technology · PEC Institute Color",
    org: "PEC Chandigarh",
    description:
      "Combining Product Management and Team Leadership across large-scale student tech ecosystems—serving as Head of Technology for E-Summit, Core Committee at PEC ACM CSS, and organizer for CodeChef & PECFEST.",
    highlights: [
      "Head of Technology at E-Summit (EIC-PEC), bringing together entrepreneurs, investors, industry leaders, and student builders.",
      "Core Committee & Publicity/Marketing Head at PEC ACM CSS (3 yrs 9 mos) — awarded the prestigious PEC Institute Color.",
      "Organized fortnightly CodeChef PEC Chapter contests (problem setting & editorials) and designed PECFEST's homepage.",
    ],
    tags: ["Product Management", "Agile", "Node.js", "Team Leadership"],
  },
  {
    id: "algorithms-and-blockchain",
    title: "Web3 / NFT Marketplace & Competitive Coding",
    subtitle: "Blockchain Engineering & CS Fundamentals",
    org: "Flugelsoft",
    description:
      "Hands-on Blockchain and NFT Marketplace development using Python and web3.js at Flugelsoft Group of Companies, backed by strong OOP and algorithmic fundamentals.",
    highlights: [
      "Built Blockchain & NFT Marketplace workflows during an 8-month internship at Flugelsoft using Python and web3.js.",
      "Proficient in OOP and DSA: LeetCode 3 Star, CodeChef 4 Star, and HackerRank 5 Star (C++, Python, Problem Solving).",
      "Honors: JEE Advanced 2019, Electronica 3rd Prize, Code Rush 2.0 3rd Prize, and Hacktoberfest Winner.",
    ],
    tags: ["web3.js", "Blockchain", "C++", "Python", "OOP & DSA"],
  },
];
