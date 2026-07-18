export type LabProject = {
  slug: string;
  title: string;
  status: "Live" | "Prototype";
  cardBlurb: string;
  externalHref?: string;
  metaKicker: string;
  headline: string;
  meta: { label: string; value: string }[];
  problem: {
    kicker: string;
    title: string;
    paragraphs: string[];
  };
  moves: { number: string; title: string; body: string }[];
  learnings: string[];
  primaryCta: { label: string; href: string; external?: boolean };
};

export const labProjects: LabProject[] = [
  {
    slug: "flozeno",
    title: "Flozeno",
    status: "Live",
    cardBlurb: "An AI productivity companion that plans your day around what actually moves the needle.",
    externalHref: "#",
    metaKicker: "Consumer productivity · Solo build",
    headline:
      "An AI productivity companion that plans your day around what actually moves the needle — not just what's on the list.",
    meta: [
      { label: "Role", value: "Product & build" },
      { label: "Stage", value: "Live beta" },
      { label: "Stack", value: "LLM · Web" },
      { label: "Focus", value: "Daily planning" },
    ],
    problem: {
      kicker: "The problem",
      title: "Busy ≠ effective",
      paragraphs: [
        "Most task apps are faithful record-keepers of everything you said yes to. They're great at showing you a longer list — and terrible at telling you which three things actually matter today.",
        "Flozeno starts from your goals, reads your calendar and open tasks, and proposes a realistic plan for the day: what to do, in what order, and — just as important — what to drop.",
      ],
    },
    moves: [
      { number: "01", title: "Understand", body: "Pulls goals, calendar and tasks into one view and infers what each item is really for." },
      { number: "02", title: "Plan", body: "Proposes a time-boxed day weighted to high-leverage work, with a clear \"not today\" pile." },
      { number: "03", title: "Adapt", body: "Reflows the plan as things slip, so a missed hour never derails the whole day." },
    ],
    learnings: [
      "Trust is the whole product. People forgive a wrong suggestion far faster when they can see why it was made — so every plan explains its reasoning in one line.",
      "The \"what to drop\" list turned out to be the most valued feature — subtraction is harder than addition, and that's exactly where an assistant earns its keep.",
      "Shipping it myself kept the feedback loop to hours, not sprints — the fastest product education I've had in years.",
    ],
    primaryCta: { label: "Visit Flozeno ↗", href: "#", external: true },
  },
  {
    slug: "mock-user-testing",
    title: "Mock User Testing",
    status: "Prototype",
    cardBlurb: "Simulated user panels that stress-test a concept before you spend a sprint building it.",
    metaKicker: "Research tooling · Claude skill",
    headline:
      "Simulated user panels that stress-test a concept in an afternoon — before you spend a sprint building the wrong thing.",
    meta: [
      { label: "Role", value: "Product & prompts" },
      { label: "Stage", value: "Prototype" },
      { label: "Format", value: "Claude skill" },
      { label: "Focus", value: "Concept validation" },
    ],
    problem: {
      kicker: "The problem",
      title: "Feedback comes too late",
      paragraphs: [
        "Real user research is the right answer — and it's slow. By the time you've recruited a panel and run the sessions, the team has often already committed to a direction.",
        "Mock User Testing casts a panel of believable, distinct personas, interviews them against your concept, and hands back the themes and objections you'd have heard — early enough to still change course. It's a first pass, never a replacement for real users.",
      ],
    },
    moves: [
      { number: "01", title: "Cast", body: "Builds a diverse panel of personas from your target segment — each with goals, biases and a reason to say no." },
      { number: "02", title: "Interview", body: "Runs a non-leading script past each persona and lets them react to the concept in their own voice." },
      { number: "03", title: "Synthesize", body: "Clusters reactions into themes, surfaces the strongest objections, and flags what to test with real users next." },
    ],
    learnings: [
      "Personas are only useful when they can disagree with you. The first version was too agreeable — the fix was to give every persona an explicit reason the product might not fit.",
      "It's a divergence tool, not a verdict. Its best use is generating the questions and risks worth taking into real interviews — not deciding on its own.",
      "Packaging it as a repeatable skill mattered more than the model — the value is anyone on the team running it in ten minutes.",
    ],
    primaryCta: { label: "See the prompts →", href: "/prompt-library" },
  },
  {
    slug: "signal",
    title: "Signal",
    status: "Prototype",
    cardBlurb: "Clusters raw customer feedback into themes and scores them against RICE automatically.",
    metaKicker: "Feedback ops · Claude skill",
    headline:
      "Turns a firehose of raw customer feedback into ranked, RICE-scored themes — so the loudest request isn't automatically the next thing you build.",
    meta: [
      { label: "Role", value: "Product & build" },
      { label: "Stage", value: "Prototype" },
      { label: "Stack", value: "LLM · Sheets" },
      { label: "Focus", value: "Feedback triage" },
    ],
    problem: {
      kicker: "The problem",
      title: "Feedback is a firehose",
      paragraphs: [
        "Support tickets, sales calls, app reviews, Slack threads — feedback arrives faster than any team can read it, and the items that get acted on are usually just the ones shouted loudest or most recently.",
        "Signal ingests all of it, clusters it into themes, and scores each theme against RICE so prioritization starts from evidence instead of the last conversation you had.",
      ],
    },
    moves: [
      { number: "01", title: "Ingest", body: "Takes raw feedback from any source — pasted, exported or piped — and normalizes it into one list." },
      { number: "02", title: "Cluster", body: "Groups items into themes by underlying need — not keyword — and counts how many voices sit behind each." },
      { number: "03", title: "Score", body: "Applies RICE to each theme and returns a ranked table you can defend in a prioritization review." },
    ],
    learnings: [
      "Clustering by need beats clustering by wording. Two customers can ask for opposite features to solve the same underlying job — grouping on the job is where the insight lives.",
      "Confidence is the honest part of RICE. Signal shows its working for every score so a low-confidence theme reads as \"go learn more,\" not \"go build.\"",
      "The output is a starting point for a conversation, not the decision. It moves the debate from \"who remembers what\" to \"here's the evidence — now let's argue.\"",
    ],
    primaryCta: { label: "See the prompts →", href: "/prompt-library" },
  },
];

export function getLabProject(slug: string) {
  return labProjects.find((p) => p.slug === slug);
}

export function getNextLabProject(slug: string) {
  const idx = labProjects.findIndex((p) => p.slug === slug);
  return labProjects[(idx + 1) % labProjects.length];
}
