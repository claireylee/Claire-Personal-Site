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
  heading: "Hi, I'm Claire",
  shakeCta: "Shake Me",
  // Shows once any animal is out; puts them all back into hiding.
  calmButton: "sorry, overstimulating haha",
  calmButtonLabel: "Too much going on? Send the animals back into hiding.",
  // Willow leaves that fall when the trees are shaken. Each one links
  // to a page.
  leaves: [
    { label: "About Me", href: "/about" },
    { label: "Projects", href: "/work" },
    { label: "Hobbies", href: "/hobbies" },
    { label: "Contact", href: "/contact" },
  ],
  // Little secrets hidden around the scene. Each shows a hint first;
  // clicking the hint reveals the critter, clicking again pokes it.
  critters: [
    {
      id: "fish",
      hint: "something's swimming…",
      label: "Something is moving under the water. Take a look.",
      revealedLabel: "A little school of fish. Click to startle them.",
    },
    {
      id: "bird",
      hint: "who's singing?",
      label: "Something is singing in the willows. Find out who.",
      revealedLabel: "A bee-eater, flying around the willows. Click to send it on another loop.",
    },
    {
      id: "fawn",
      hint: "someone's wandering in the shade…",
      label: "Something is moving on the far lawn. Take a peek.",
      revealedLabel: "A fawn, wandering the bank. Click to make it hop.",
    },
    {
      id: "leafbug",
      hint: "is that leaf watching you?",
      label: "One of the leaves in the bush looks odd. Take a closer look.",
      revealedLabel: "A leaf insect. Click to make it sway.",
    },
    {
      id: "snail",
      hint: "something slow went by…",
      label: "Something left a trail in the grass. Follow it.",
      revealedLabel: "A snail. Click to give it a fright.",
    },
    {
      id: "ladybug",
      hint: "lucky spot",
      label: "There is a lucky spot on the tree trunk. Make a wish.",
      revealedLabel: "A ladybug. Click to make it twirl.",
    },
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
