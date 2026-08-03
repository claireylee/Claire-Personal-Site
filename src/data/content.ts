/**
 * Site copy lives here. Swap placeholders as you go —
 * components stay structural so design can evolve independently.
 */

export const site = {
  name: "Claire Lee",
  role: "Product Engineer",
  email: "hello@example.com",
  links: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/in/",
    // resume: "/resume.pdf",
  },
};

export const hero = {
  headline: "I build products end to end.",
  subhead:
    "Placeholder: one sentence on what you care about — craft, systems, users, shipping.",
  primaryCta: { label: "See work", href: "#work" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
};

export const projects = [
  {
    slug: "project-one",
    title: "Project One",
    summary:
      "One-line outcome. What changed for users or the business?",
    role: "Product Engineer",
    stack: ["TypeScript", "React", "Node"],
    href: "#", // case study page or external link later
  },
  {
    slug: "project-two",
    title: "Project Two",
    summary:
      "One-line outcome. Constraint you navigated, or metric you moved.",
    role: "Full-stack",
    stack: ["Next.js", "Postgres"],
    href: "#",
  },
  {
    slug: "project-three",
    title: "Project Three",
    summary:
      "One-line outcome. Side project, open source, or school build that shows judgment.",
    role: "Builder",
    stack: ["Python", "APIs"],
    href: "#",
  },
];

export const about = {
  paragraphs: [
    "Placeholder bio paragraph one. Who you are as a product engineer — how you think about problems, users, and shipping.",
    "Placeholder bio paragraph two. Background, what you're aiming for next year, and the kinds of teams you want to join.",
  ],
  skills: [
    "Product thinking",
    "Full-stack TypeScript",
    "System design",
    "User research → ship",
    "Collaboration",
  ],
};

export const contact = {
  heading: "Let's talk",
  body: "Open to product engineering roles. Reach out — happy to share more work or chat.",
};
