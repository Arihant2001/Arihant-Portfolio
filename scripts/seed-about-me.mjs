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
    "Missing SANITY_API_WRITE_TOKEN.\nCreate an Editor token at https://www.sanity.io/manage (Project -> API -> Tokens) and run:\n  $env:SANITY_API_WRITE_TOKEN='your_token'; node scripts/seed-about-me.mjs"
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

const aboutMe = {
  eyebrow: "About Me",
  headline:
    "Curious by nature. Calm under ambiguity. Obsessed with why things matter.",
  intro:
    "My main portfolio shows what I’ve shipped. This page is about how I think, where I came from, and the values I bring into an engineering or product room—the habits that shape how I collaborate, make trade-offs, and keep teams moving forward.",
  recruiterNote:
    "“The best engineers don’t just ask how fast a system can run—they ask whether we’re solving the right problem for the human on the other side.”",
  education: [
    {
      _key: "edu-pec",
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
      isCurrent: false,
    },
  ],
  journey: [
    {
      _key: "journey-01",
      phase: "01 · How It Started",
      title: "Falling in love with building things from a blank screen",
      body: "I got hooked on software the first time a few lines of logic turned into something real people could click and use. In college, I gravitated toward both sides of the table—spending late nights debugging algorithms and mornings rallying student teams to run campus hackathons and technical societies. That dual pull between deep technical craft and people never left me.",
    },
    {
      _key: "journey-02",
      phase: "02 · The Turning Point",
      title: "Learning to thrive when there is no textbook answer",
      body: "Stepping into research early on taught me humility and structured experimentation. When a problem has no Stack Overflow answer—when data is noisy, constraints compete, and your first three ideas fail—you learn to measure what actually matters, drop ego quickly, and iterate until the signal emerges.",
    },
    {
      _key: "journey-03",
      phase: "03 · How I Work Today",
      title: "Bridging engineering rigor with product empathy",
      body: "Working in high-stakes production environments taught me that great code is only half the story. What excites me most today is sitting at the intersection of systems, product decisions, and user trust—making complex workflows feel effortless and leaving every codebase and team healthier than I found it.",
    },
  ],
  enjoyBuilding: [
    {
      _key: "enjoy-01",
      title: "Clarity out of messy, high-stakes workflows",
      description:
        "I love taking processes that feel intimidating, error-prone, or fragmented and redesigning them—both in architecture and UX—so users make the right decision effortlessly.",
    },
    {
      _key: "enjoy-02",
      title: "Systems that stay calm when things go wrong",
      description:
        "Anyone can build for the happy path. I enjoy designing for the edge cases—clean retries, clear failure signals, and predictable behavior when real-world traffic spikes.",
    },
    {
      _key: "enjoy-03",
      title: "Small tools that give teams hours back",
      description:
        "Whether it’s an internal automation, an AI-assisted workflow, or a sharper debugging view, I get huge satisfaction from removing friction that slows smart people down.",
    },
    {
      _key: "enjoy-04",
      title: "Zero-to-one bets with sharp constraints",
      description:
        "Give me an ambiguous problem, a tight timeline, and a small team—figuring out what to cut, what to prototype, and how to prove value fast is where I feel most alive.",
    },
  ],
  beyondWork: [
    {
      _key: "beyond-01",
      title: "Mentoring & Community Leadership",
      companyValue: "Ownership & Team Multiplier",
      description:
        "I genuinely enjoy helping junior builders untangle tough problems and find their footing. Strong engineering cultures are built when people share context generously.",
    },
    {
      _key: "beyond-02",
      title: "Product Teardowns & Design Critique",
      companyValue: "Customer Obsession",
      description:
        "Outside work, I like dissecting everyday apps—asking why a flow feels intuitive or frustrating. It keeps my product instincts sharp even when I’m deep in backend work.",
    },
    {
      _key: "beyond-03",
      title: "Deliberate Fitness & Mental Hygiene",
      companyValue: "Sustainable High Performance",
      description:
        "High-ownership roles require stamina, not burnout. Consistent training and protecting quiet focus time keep my judgment steady during high-pressure releases.",
    },
    {
      _key: "beyond-04",
      title: "Writing & Explaining Complex Ideas Simply",
      companyValue: "Clear Communication",
      description:
        "If you can’t explain a technical trade-off cleanly in plain English, you don’t understand it well enough yet. I practice distilling hard concepts into crisp narratives.",
    },
  ],
  creatorProfiles: [
    {
      _key: "creator-instagram",
      platform: "instagram",
      title: "Instagram",
      url: "https://www.instagram.com/",
      visible: true,
    },
    {
      _key: "creator-x",
      platform: "x",
      title: "X",
      url: "https://x.com/",
      visible: true,
    },
  ],
};

async function run() {
  const doc = await client.fetch(`*[_type == "siteSettings"][0]{_id}`);
  const targetId = doc?._id || "siteSettings-main";
  await client.patch(targetId).set({ aboutMe }).commit();
  console.log(`Populated aboutMe on ${targetId} in Sanity (${dataset}).`);
}

run().catch((err) => {
  console.error("Failed to populate aboutMe:", err);
  process.exit(1);
});
