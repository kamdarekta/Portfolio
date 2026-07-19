export const hero = {
  name: "Ekta Kamdar",
  kicker: "Product Management Leader",
  headline: ["Ambiguous problems", "into products", "people love."],
  location: "Pune, India",
  linkedin: "https://www.linkedin.com/in/ektakamdar",
  github: "https://github.com/ektakamdar",
  shadowsGalore: "https://www.shadowsgalore.com",
  cv: "/assets/Ekta-Kamdar-CV.pdf",
  headshot: "/assets/ekta-headshot.jpg",
};

export const pillars = [
  {
    title: ["Human-centred", "product thinking"],
    body: "Start from the person, not the feature.",
  },
  {
    title: ["AI-native", "by practice"],
    body: "I still build the prototypes myself.",
  },
  {
    title: ["Impact-driven", "product culture"],
    body: "Teams that own outcomes, not output.",
  },
];

export const stats = [
  { value: "20", label: "Years in product" },
  { value: "3×", label: "PM orgs built from zero" },
  { value: "200+", label: "People led org-wide" },
  { value: "$150M+", label: "Platform scale led" },
];

export type ExperienceEntry = {
  number: string;
  role: string;
  company: string;
  period: string;
  summary: string;
};

export const experience: ExperienceEntry[] = [
  {
    number: "01",
    role: "Senior Director, PM",
    company: "Energy Exemplar",
    period: "2024 — Now",
    summary: "Leading the AI and cloud transformation of a global energy-simulation platform.",
  },
  {
    number: "02",
    role: "Director, PM",
    company: "Pluralsight",
    period: "2022 — 24",
    summary: "Built the India product team and led mobile-first learning flywheel and content growth.",
  },
  {
    number: "03",
    role: "Senior Manager, PM",
    company: "Mindbody",
    period: "2020 — 22",
    summary: "Led enterprise product for strategic accounts in wellness SaaS with AI/ML-driven retention.",
  },
  {
    number: "04",
    role: "Product Owner & Manager",
    company: "ADP",
    period: "2011 — 20",
    summary: "Nine years building ADP's global HCM portfolio.",
  },
  {
    number: "05",
    role: "Engineering",
    company: "TCS",
    period: "2006 — 10",
    summary: "Four years in enterprise engineering — the technical foundation.",
  },
];

export type EducationEntry = {
  title: string;
  institution: string;
};

export const degrees: EducationEntry[] = [
  { title: "MBA · PGPM (Marketing)", institution: "Great Lakes Institute of Management" },
  { title: "B.E. — Computer Science", institution: "DDIT Gujarat" },
];

export const executiveEducation: EducationEntry[] = [
  { title: "Building AI Products & Services", institution: "MIT xPRO" },
  { title: "Design Thinking: From Insights to Viability", institution: "Stanford University / Great Learning" },
  { title: "ICPM · Product Management", institution: "Institute of Product Leadership" },
];

export const awards: EducationEntry[] = [
  { title: "Exemplifier Leader Award", institution: "Energy Exemplar · company-wide leadership recognition" },
  { title: "Emerging Leader Award", institution: "Mindbody · product culture & delivery" },
  { title: "US Design Patent D882,625", institution: "USPTO · action-sequence illustration method" },
];

export const libraryTeasers = ["PRD Template", "Roadmap Kit", "Claude Skills for PMs", "Prioritization Kit"];

export const beyondRoadmap = {
  teaching: {
    kicker: "Beyond the roadmap",
    title: "I teach this craft",
    bodyHtml:
      'Mentoring product managers on design thinking and product leadership — with <strong>Stanford GSB (Great Learning)</strong> and the <strong>Upgrad × Duke CE</strong> PM program.',
  },
  offClock: {
    kicker: "Off the clock",
    title: "A life outside the backlog",
    bodyHtml: 'National-level table tennis, and travel photography &amp; films at <a href="https://www.shadowsgalore.com" target="_blank" class="link">shadowsgalore.com</a>.',
  },
};
