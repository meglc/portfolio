import type { Education, Experience, SkillGroup } from "./types";

/**
 * Everything on the About page.
 *
 * Experience, education and skills come from your resume. The bio is a
 * starting draft: rewrite it in your own voice.
 */

/** Your story. Each string is one paragraph. */
export const bio = [
  "I'm a software engineer at Wells Fargo in New York, where I own an event-driven Python microservice that ingests more than 300 million records a day for the firm's market-risk systems.",
  "I like work where reliability really matters, and I like the detective work of tracking down a data-quality problem to its root cause. Before Wells Fargo, I interned at NASA, building test automation for the Launch Control System in support of the Artemis II mission.",
  "Lately I've been building AI agents, and two of those projects have won first place at competitions. I also serve as Professional Development Chair on Wells Fargo's Technology Analyst Leadership Committee, hosting monthly events for early-career engineers.",
];

/** Short facts shown beside your bio. */
export const facts = [
  { label: "Based in", value: "New York, NY" },
  { label: "Focus", value: "Data engineering & AI agents" },
  { label: "Currently", value: "Software Engineer at Wells Fargo" },
];

export const experience: Experience[] = [
  {
    role: "Software Engineer",
    organization: "Wells Fargo",
    period: "Aug 2025 — Present",
    location: "New York, NY",
    points: [
      "Delivered and now own an event-driven ETL Python microservice that ingests 300M+ records across global market cycles daily, reducing the storage footprint by 60% while preserving data fidelity.",
      "Engineered the JSON-to-Parquet transformation with control-file reconciliation, batched processing and thread caching to meet strict risk SLAs and stabilize the firm's regulatory Value-at-Risk engine.",
      "Eliminated roughly 15K daily SA-CCR exception kickouts by diagnosing and correcting missing values on netting-approved trades, resolving a major counterparty-credit data-quality incident.",
      "Oversaw a summer intern's Parquet Editor project, which replaced a manual Dremio load-and-query workflow and is now used by 10+ production support and QA engineers.",
      "Elected Professional Development Chair on the Technology Analyst Leadership Committee, leading a team of 3 to host monthly events for 80–100 early-career attendees.",
    ],
  },
  {
    role: "Software Engineer Intern",
    organization: "Wells Fargo",
    period: "Jul 2024 — Aug 2024",
    location: "New Brunswick, NJ",
    points: [
      "Automated a fully manual daily report with a Groovy script and SQL queries against a data warehouse, comparing requested, approved and executed securities for same-day visibility into client execution rates.",
      "Used execution follow-through as a loyalty signal to help the trading desk identify which client relationships to prioritize for trust-building and retention.",
    ],
  },
  {
    role: "Software Engineer Intern",
    organization: "NASA",
    period: "Aug 2023 — May 2024",
    location: "Merritt Island, FL",
    points: [
      "Developed a Python data ingestion pipeline that validates 50+ fracture points, edge cases and data processing scenarios to ensure reliable performance of the Launch Control System.",
      "Paired the pipeline with a VBA/Excel macro automation suite that eliminated manual test entry, cutting test cycle time by 90% in direct support of the Artemis II mission.",
    ],
  },
];

export const education: Education[] = [
  {
    school: "University of Central Florida",
    credential: "B.S. in Computer Science, Minor in Mathematics",
    period: "Graduated May 2025",
    details:
      "GPA 3.7 · SHPE · Tau Beta Pi Engineering Honor Society · INSPIRE Women's Leadership Program",
  },
];

export const skills: SkillGroup[] = [
  { category: "Languages", skills: ["Python", "Java", "C", "SQL", "MATLAB"] },
  { category: "Frameworks & Tools", skills: ["Flask", "React", "Node.js", "Streamlit", "Linux"] },
  {
    category: "Data & AI",
    skills: ["Google Agent Development Kit", "Gemini", "BigQuery", "Parquet"],
  },
];
