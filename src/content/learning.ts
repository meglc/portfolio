import type { LearningItem, LearningStatus, StatusDisplay } from "./types";

/**
 * Courses, books and skills you're working on, shown on /learning and
 * previewed on the home page. Items are grouped by status automatically.
 *
 * TODO: update the AI course once you've chosen one, and replace the
 * sample skills with your own.
 */
export const learning: LearningItem[] = [
  {
    title: "AI Development Course",
    kind: "Course",
    provider: "Provider to be announced",
    status: "planned",
    description:
      "I'm enrolling in an AI development course to learn how to design, build and ship applications powered by large language models.",
    notes: [
      "Build applications on top of LLM APIs",
      "Prompt design, retrieval and evaluation",
      "Ship a complete AI-powered project by the end of the course",
    ],
  },
  {
    title: "Advanced TypeScript",
    kind: "Skill",
    status: "in-progress",
    description:
      "Going deeper into the type system: generics, type inference and designing APIs that are hard to misuse.",
    progress: 60,
  },
  {
    title: "System Design Fundamentals",
    kind: "Book",
    status: "in-progress",
    description:
      "Studying how large systems are designed: scaling, caching, queues and the trade-offs between them.",
    progress: 35,
  },
];

/** How each status is labeled and colored. The order here is the order of sections on /learning. */
export const learningStatus: Record<LearningStatus, StatusDisplay> = {
  "in-progress": { label: "In progress", tone: "accent" },
  planned: { label: "Up next", tone: "warning" },
  completed: { label: "Completed", tone: "success" },
};
