import type { Project, ProjectStatus, StatusDisplay } from "./types";

/**
 * Your projects. Each one gets a card on /projects and its own page at
 * /projects/<slug>. Set `featured: true` to also show it on the home page.
 * Newest first.
 */
export const projects: Project[] = [
  {
    slug: "hardware-optimization-agent",
    title: "Hardware Optimization Agent",
    summary:
      "An AI agent that unifies four siloed infrastructure data sources and found $2.9M in projected monthly savings for a single application.",
    description: [
      "Understanding where infrastructure money goes usually means pulling together data that lives in separate systems: infrastructure costs, server utilization, storage and memory, and operational telemetry.",
      "I engineered an agent that unifies those four sources and analyzes them together. For a single application, it identified $2.9M in projected monthly savings, turning work that would take years by hand into a near-instant analysis.",
      "The agent was built at Wells Fargo using the firm's internal tools.",
    ],
    highlights: [
      "1st place at the CIBT AI Summit, out of 282",
      "Unifies 4 siloed data sources into one analysis",
      "$2.9M in projected monthly savings identified for a single application",
    ],
    status: "completed",
    date: "May 2026",
    tech: ["AI agents", "Wells Fargo internal tools"],
    featured: true,
  },
  {
    slug: "market-activity-prediction",
    title: "Market Activity Prediction Agentic System",
    summary:
      "A Gemini-powered multi-agent system that turns historical and real-time market data into confidence-scored volatility predictions.",
    description: [
      "Financial forecasting is often static and siloed. This project replaces that with a three-stage, multi-agent analysis pipeline built with Google's Agent Development Kit.",
      "The agents combine historical data stored in BigQuery with real-time signals to produce confidence-scored, event-driven volatility predictions, presented through a Streamlit interface.",
    ],
    highlights: [
      "1st place, Global Google Agent Development Kit Hackathon",
      "Three-stage multi-agent analysis pipeline",
      "Confidence-scored, event-driven volatility predictions",
    ],
    status: "completed",
    date: "Dec 2025",
    tech: ["Python", "Google ADK", "Gemini", "BigQuery", "Streamlit"],
    featured: true,
  },
];

/** How each status is labeled and colored. */
export const projectStatus: Record<ProjectStatus, StatusDisplay> = {
  completed: { label: "Completed", tone: "success" },
  "in-progress": { label: "In progress", tone: "accent" },
  planned: { label: "Planned", tone: "neutral" },
};

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}
