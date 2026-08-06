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

export const nav = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Hobbies", href: "/hobbies" },
  { label: "Contact", href: "/contact" },
] as const;

export const welcome = {
  heading: "Welcome!",
  stars: [
    { label: "About Me", href: "/about", corner: "top-left" },
    { label: "Projects", href: "/work", corner: "top-right" },
    { label: "Hobbies", href: "/hobbies", corner: "bottom-left" },
    { label: "Contact", href: "/contact", corner: "bottom-right" },
  ],
} as const;

export const projects = [
  {
    slug: "project-one",
    title: "Project One",
    summary: "One-line outcome. What changed for users or the business?",
    role: "Product Engineer",
    stack: ["TypeScript", "React", "Node"],
    href: "#",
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
  heading: "About me",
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

export const hobbies = {
  heading: "Hobbies",
  intro:
    "Things I enjoy outside of work. Replace these with real interests — they help people see you as a whole person.",
  items: [
    {
      title: "Hobby one",
      description: "Placeholder. What you do and why it matters to you.",
    },
    {
      title: "Hobby two",
      description: "Placeholder. A creative outlet, sport, or side curiosity.",
    },
    {
      title: "Hobby three",
      description: "Placeholder. Something unexpected that shows personality.",
    },
  ],
};

export const contact = {
  heading: "Let's talk",
  body: "Open to product engineering roles. Reach out — happy to share more work or chat.",
};
