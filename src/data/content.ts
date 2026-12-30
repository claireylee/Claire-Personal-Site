/**
 * Site copy lives here. Swap placeholders as you go —
 * components stay structural so design can evolve independently.
 */

export const site = {
  name: "Claire Lee",
  email: "claireylee1@gmail.com",
  links: {
    github: "https://github.com/claireylee",
    linkedin: "https://www.linkedin.com/in/claireylee1",
    // resume: "/resume.pdf",
  },
};

export const nav = [
  { label: "About me", href: "/about" },
  { label: "Projects", href: "/work" },
  { label: "Hobbies", href: "/hobbies" },
] as const;

export const welcome = {
  heading: "Hi, I'm Claire",
  shakeCta: "Shake Me",
  // Shows once any animal is out; puts them all back into hiding.
  calmButton: "Ok, that's a lot. shoo",
  calmButtonLabel: "Too much going on? Send the animals back into hiding.",
  // Willow leaves that fall when the trees are shaken. Each one links
  // to a page.
  leaves: [
    { label: "About Me", href: "/about" },
    { label: "Projects", href: "/work" },
    { label: "Hobbies", href: "/hobbies" },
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
    role: "Solo: Design + Engineering",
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
      "We compared from-scratch training against transfer learning instead of only tuning one model, to show how much pretraining actually buys on a small dataset.",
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
      "An interactive story with Crystal, told through chat screenshots, outfits, and video loops, where the tone you choose shapes how the conversation goes.",
    decision: "[One choice you made: about pacing, branching, or how the chat is shown]",
    //outcome: "[How people reacted, or what you would change]",
    links: [{ label: "Code", href: "https://github.com/claireylee/Unread" }],
  },
];

export const about = {
  heading: "About me",
  // intro: "Under the willow",
  // A few paragraphs, shown in order. Text in [brackets] is a note to
  // replace with your own words.
  paragraphs: [
    "[Hi, I'm Claire. I am interested in building products people are comfortable with and enjoy using. Currently, I am a Data and AI Analyst at Accenture Federal Services, where I am turning policy into usable experiences for consumers on a national health insurance marketplace. Outside of work, I have been enjoying creating projects of all different kinds: a digital closet that helps you put outfits together, a model that can identify a tree species from a photo, and a visual novel about the consequences of miscommunication.]",
    "[I am working towards moving into design engineering or product engineering, where I can go from figuring out what to build, to how it should feel, to the code that makes it come to life.]",
    "[In my free time, I have been trying to figure out the art of DJ mixing (big emphasis on trying), clay making, and more!]",
  ],
  currently: [
    { label: "Building", value: "This website, one animal at a time" },
    { label: "Learning", value: "[something you're learning]" },
    { label: "Reading", value: "[a book or newsletter]" },
    { label: "Watching", value: "[]"},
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
  intro: "Hung from the willows. Step under one to light it up.",
  items: [
    {
      title: "DJing",
      specimen: "[]",
      emoji: "[]",
      description:
        "[]",
    },
    {
     // title: "Fishing",
      specimen: "[]",
      emoji: "[]",
      description: "[]",
    },
    {
      title: "[]",
      specimen: "[]",
      emoji: "[]",
      description: "[]",
    },
    {
      title: "[]",
      specimen: "[]",
      emoji: "[]",
      description: "[]",
    },
  ],
};

export const contact = {
  heading: "Leave a note by the river",
  body: "Open to design and product roles. Write a note and set it on the water, or reach me directly.",
  sentMessage: "Your note is on its way down the river. Thank you!",
};
