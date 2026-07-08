export const hero = {
  name: "Ekta Kamdar",
  title: "Product Management Leader",
  tagline:
    "15+ years leading product teams with a human-centric, design-thinking approach — and a hands-on habit of building with AI.",
};

export const about = {
  summary:
    "I lead product organizations through discovery, strategy, and execution using agile methodology and design thinking. My focus is growing product usability and footprint through proven analytical rigor paired with genuine curiosity about the people using what we build.",
  needsReview: true,
};

export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  summary: string;
  needsReview?: boolean;
};

export const experience: ExperienceEntry[] = [
  {
    company: "MINDBODY",
    role: "Product Manager",
    period: "2020 — Present",
    summary: "Role details and highlights to be added.",
    needsReview: true,
  },
  {
    company: "ADP",
    role: "Product Manager",
    period: "2011 — 2020",
    summary: "Role details and highlights to be added.",
    needsReview: true,
  },
  {
    company: "Extra Space Storage",
    role: "Product Manager",
    period: "2016",
    summary: "Role details and highlights to be added.",
    needsReview: true,
  },
  {
    company: "Tata Consultancy Services (TCS)",
    role: "Product / Technical Consultant",
    period: "2006 — 2010",
    summary: "Role details and highlights to be added.",
    needsReview: true,
  },
];

export type EducationEntry = {
  institution: string;
  credential: string;
};

export const education: EducationEntry[] = [
  { institution: "Stanford", credential: "Design Thinking" },
  { institution: "Institute of Product Leadership", credential: "ICPM" },
  { institution: "Great Lakes Institute of Management", credential: "PGPM" },
  { institution: "Dharmsinh Desai Institute of Technology (DDIT)", credential: "B.E., Computer Science" },
];

export type CaseStudyEntry = {
  slug: string;
  title: string;
  year: string;
  status: "coming-soon" | "published";
  teaser: string;
};

export const caseStudies: CaseStudyEntry[] = [
  {
    slug: "extra",
    title: "Extra",
    year: "2018",
    status: "coming-soon",
    teaser: "Full case study write-up coming soon.",
  },
  {
    slug: "bloom",
    title: "Bloom",
    year: "2017",
    status: "coming-soon",
    teaser: "Full case study write-up coming soon.",
  },
];

export const contact = {
  email: "ektakamdar@gmail.com",
};
