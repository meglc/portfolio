import type { Hobby, HobbyStatus, StatusDisplay } from "./types";

/**
 * What you do outside of work, shown on /hobbies and previewed on the home page.
 * The first item in `current` also appears under the hobby's name on the home page.
 */
export const hobbies: Hobby[] = [
  {
    name: "Crocheting",
    status: "active",
    description:
      "This season I'm crocheting scarves and other winter wear to give to family and friends for Christmas.",
    current: ["Scarves and winter wear as Christmas gifts"],
  },
  {
    name: "Sewing",
    status: "active",
    description:
      "I sew mostly to tailor my own clothes, taking in pieces that are currently too big for me so they fit just right.",
    current: ["Tailoring clothes that are too big"],
  },
  {
    name: "Golf",
    status: "getting-started",
    description: "I'm learning how to golf. Fun fact: I'm a lefty.",
    current: ["Learning to golf left-handed"],
  },
];

/** How each status is labeled and colored. */
export const hobbyStatus: Record<HobbyStatus, StatusDisplay> = {
  active: { label: "Active", tone: "success" },
  "getting-started": { label: "Just started", tone: "accent" },
  paused: { label: "On pause", tone: "neutral" },
};
