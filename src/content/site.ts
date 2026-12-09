/**
 * Site-wide settings: your name, intro, links and navigation.
 * This is the first file to edit. Search the project for "TODO" to find
 * every placeholder that still needs your real details.
 */

export const site = {
  name: "Megan Carlson",
  role: "Software Engineer",

  /** Used in search results and link previews (LinkedIn, Slack, etc.). */
  description:
    "Megan Carlson is a software engineer in New York who builds data systems and AI agents.",

  /** Large line under "Hi, I'm …" on the home page. */
  headline: "I build data systems and AI agents.",

  /** The intro on the home page. Each string is one paragraph. */
  intro: [
    "I'm a software engineer at Wells Fargo in New York, where I build and own data pipelines that feed the firm's market-risk systems, processing hundreds of millions of records every day.",
    "I also love building AI agents, and two of my agent projects have taken first place at competitions. Outside of work, I'm usually learning something new or making progress on a hobby.",
  ],

  /** Small status pill above your name on the home page. Set to "" to hide it. */
  availability: "Software Engineer at Wells Fargo",

  // TODO: replace with your real domain once the site is deployed (e.g. https://megancarlson.dev).
  url: "https://example.com",

  email: "megllcarlson@gmail.com",

  // To update your resume, replace public/resume.pdf (keep the exact name).
  resumeUrl: "/resume.pdf",

  /** The "get in touch" box at the bottom of the home page. */
  contact: {
    title: "Let's connect",
    text: "I'm always happy to talk about AI agents, data engineering, collaborations or anything software. The best way to reach me is by email.",
  },
};

/**
 * Social links, shown in the header, home page and footer.
 * `icon` must match a name in src/components/ui/Icons.tsx.
 */
export const socialLinks = [
  { label: "GitHub", href: "https://github.com/meglc", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/megan-li-yi-carlson/", icon: "linkedin" },
  { label: "Email", href: `mailto:${site.email}`, icon: "mail" },
] as const;

/** Header navigation. To add a page, create it in src/app/ and add it here. */
export const navigation = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Learning", href: "/learning" },
  { label: "Hobbies", href: "/hobbies" },
];
