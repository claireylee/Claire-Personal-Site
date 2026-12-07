/**
 * Site copy lives here. Swap placeholders as you go —
 * components stay structural so design can evolve independently.
 */

export const site = {
  name: "Claire Lee",
  role: "Product Engineer",
  email: "hello@example.com",
  links: {
    github: "https://github.com/claireylee",
    linkedin: "https://linkedin.com/in/",
    // resume: "/resume.pdf",
  },
};

export const nav = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/work" },
  { label: "Hobbies", href: "/hobbies" },
  { label: "Contact", href: "/contact" },
] as const;

export const welcome = {
  heading: "Hi, I'm Claire",
  shakeCta: "Shake Me",
  // Shows once any animal is out; puts them all back into hiding.
  calmButton: "ok, that's a lot. shoo",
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

// Text in [square brackets] is a note for Claire to fill in; the pages
// show it as a dashed "to fill in" note so it's easy to spot.
export const projects = [
  {
    slug: "fettucine-fits",
    title: "Fettucine Fits",
    tagline: "Make your fire fit: a digital closet for building outfits",
    year: "2025–26",
    role: "Solo: design + engineering",
    stack: ["HTML/CSS", "Vanilla JS", "Canvas", "Claude API", "PHP + MySQL (v1)"],
    problem:
      "People struggle to decide what to wear, remember combinations that worked, keep track of what they own, and picture new outfits before getting dressed.",
    built:
      "A closet you fill with photos of your own clothes. Backgrounds are removed in the browser so each piece becomes a cut-out; you flip through slots, lock favourites, shuffle the rest, try outfits on a paper doll with your face, and save the ones you love into folders.",
    decision:
      "v1 was a PHP/MySQL app. For v2 I rebuilt it as a single static file with no build step, so the focus could be the interaction design, and gave the AI stylist a rule-based fallback so the button always works, even with no AI available.",
    outcome: "[What happened: who used it, what you learned, a number if you have one]",
    links: [
      { label: "Code", href: "https://github.com/claireylee/Fettucine-Fits" },
    ],
  },
  {
    slug: "what-tree-is-this",
    title: "What Tree Is This?",
    tagline: "Teaching a model to name a tree from a photo",
    year: "2025",
    role: "Team project (UVA DS 4002)",
    stack: ["Python", "PyTorch", "ResNet18", "Rivanna HPC"],
    problem:
      "Identifying a tree from a photo is hard for people and for computers: bark and leaves vary with season, light and angle.",
    built:
      "A pipeline that cleans and splits a labelled tree image dataset (70/20/10), then trains two ResNet18 classifiers: one from scratch and one pretrained on ImageNet.",
    decision:
      "We compared from-scratch against transfer learning instead of only tuning one model, to show how much pretraining actually buys on a small dataset.",
    outcome:
      "The pretrained model reached 92.2% accuracy, against 71.1% for the model trained from scratch. [Your part on the team]",
    links: [
      { label: "Code", href: "https://github.com/claireylee/What-tree-is-this-" },
    ],
  },
  {
    slug: "unread",
    title: "Unread",
    tagline: "A visual novel told through a chat that goes quiet",
    year: "2026",
    role: "Writing, art direction, scripting",
    stack: ["Ren'Py", "Python", "Video + audio"],
    problem:
      "[What you wanted players to feel or think about: the story behind the unread messages]",
    built:
      "An interactive story with Crystal, told through chat screenshots, outfits and video loops, where the tone you choose shapes how the conversation goes.",
    decision: "[One choice you made: about pacing, branching, or how the chat is shown]",
    outcome: "[How people reacted, or what you would change]",
    links: [{ label: "Code", href: "https://github.com/claireylee/Unread" }],
  },
  {
    slug: "inkypages",
    title: "InkyPages",
    tagline: "Small experiments in interactive fiction and games",
    year: "2026",
    role: "Solo",
    stack: ["Ink", "Ren'Py", "Godot / GDScript"],
    problem:
      "[Why you made these: what you were exploring about interactive stories]",
    built:
      "A collection of short pieces: branching stories in Ink and Ren'Py, and a little Godot game where you hop a frog around with the arrow keys.",
    decision: "[Something you tried that worked, or didn't]",
    outcome: "[What carried over into your later work]",
    links: [{ label: "Code", href: "https://github.com/claireylee/InkyPages" }],
  },
];

export const about = {
  heading: "About me",
  intro: "Under the willow",
  paragraphs: [
    "[Who you are as a product engineer, in a sentence or two: how you think about problems, users, and shipping.]",
    "I like building things people can poke at, which is why this page is full of hidden animals. My projects range from a digital closet with an AI stylist to a tree classifier and a visual novel. [Add a line about your background or school.]",
    "[What you're looking for next: the kind of team and problems you want to work on.]",
  ],
  currently: [
    { label: "building", value: "this website, one animal at a time" },
    { label: "learning", value: "[something you're learning]" },
    { label: "reading", value: "[a book or newsletter]" },
  ],
  skills: [
    "Product thinking",
    "Interaction design",
    "JavaScript / TypeScript",
    "React + Next.js",
    "Python",
    "PyTorch",
    "SQL",
    "Prototyping",
  ],
};

export const hobbies = {
  heading: "Hobbies",
  intro: "A cabinet of curiosities: hover a drawer to peek inside.",
  items: [
    {
      title: "Outfits",
      specimen: "Vestis ignea",
      emoji: "👗",
      description:
        "[Fashion clearly matters to you (you built Fettucine Fits). Say what you love about it.]",
    },
    {
      title: "Stories & games",
      specimen: "Fabula interactiva",
      emoji: "📖",
      description: "[What draws you to interactive stories and visual novels]",
    },
    {
      title: "Trees",
      specimen: "Salix babylonica",
      emoji: "🌳",
      description: "[Willows, apparently. Anything outdoors you love]",
    },
    {
      title: "Hobby four",
      specimen: "Curiositas",
      emoji: "✨",
      description: "[Something unexpected that shows personality]",
    },
  ],
};

export const contact = {
  heading: "Leave a note by the river",
  body: "Open to product engineering roles. Write me a note and it'll float my way, or reach me directly below.",
  sentMessage: "Your note is on its way down the river. Thank you!",
};
