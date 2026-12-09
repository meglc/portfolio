/**
 * The shape of every piece of content on the site.
 *
 * If you add a new field to a project, hobby, etc., add it here first.
 * TypeScript will then point out every place that needs updating.
 */

/** Color of a status badge. The actual colors live in src/styles/theme.css. */
export type Tone = "accent" | "success" | "warning" | "neutral";

/** How a status value is displayed: its text and badge color. */
export type StatusDisplay = { label: string; tone: Tone };

/* ----------------------------------------------------------------------------
 * Projects (src/content/projects.ts)
 * ------------------------------------------------------------------------- */

export type ProjectStatus = "completed" | "in-progress" | "planned";

export type Project = {
  /** Used in the URL: /projects/<slug>. Lowercase words joined by dashes. */
  slug: string;
  title: string;
  /** One or two sentences, shown on project cards. */
  summary: string;
  /** Longer write-up for the project page. Each string is one paragraph. */
  description: string[];
  /** Bullet points shown under "Highlights" on the project page. */
  highlights?: string[];
  status: ProjectStatus;
  /** Free text, e.g. "2025" or "Fall 2026". */
  date: string;
  /** Technologies used, shown as tags. */
  tech: string[];
  links?: { live?: string; repo?: string };
  /** Optional screenshot. Put the file in public/projects/ and use "/projects/name.png". */
  image?: { src: string; alt: string };
  /** Featured projects appear on the home page. */
  featured?: boolean;
};

/* ----------------------------------------------------------------------------
 * Learning (src/content/learning.ts)
 * ------------------------------------------------------------------------- */

export type LearningStatus = "in-progress" | "planned" | "completed";

export type LearningItem = {
  title: string;
  /** What kind of learning this is, e.g. "Course", "Book", "Skill", "Certification". */
  kind: string;
  /** Who offers it, e.g. a school, platform or author. */
  provider?: string;
  status: LearningStatus;
  description: string;
  /** 0–100. Leave out to hide the progress bar. */
  progress?: number;
  /** Free text, e.g. "Started Jan 2027". */
  date?: string;
  /** Bullet points: goals, takeaways, or what you're working on. */
  notes?: string[];
  link?: string;
};

/* ----------------------------------------------------------------------------
 * Hobbies (src/content/hobbies.ts)
 * ------------------------------------------------------------------------- */

export type HobbyStatus = "active" | "getting-started" | "paused";

export type Hobby = {
  name: string;
  status: HobbyStatus;
  description: string;
  /** Free text, e.g. "Since 2024". */
  since?: string;
  /** What you're doing with it right now. */
  current?: string[];
};

/* ----------------------------------------------------------------------------
 * About page (src/content/about.ts)
 * ------------------------------------------------------------------------- */

export type Experience = {
  role: string;
  organization: string;
  /** Free text, e.g. "2024 — Present". */
  period: string;
  location?: string;
  points: string[];
};

export type Education = {
  school: string;
  credential: string;
  period: string;
  details?: string;
};

export type SkillGroup = {
  category: string;
  skills: string[];
};
