/**
 * Single source of truth for all site copy and data.
 *
 * ⚠️ DRAFT CONTENT — EDIT BEFORE LAUNCH
 * Everything marked `TODO` is a placeholder written without real information
 * about Mahmoud. Replace the placeholders with real values and trim/adjust the
 * draft prose so it is accurate. See CONTENT-CHECKLIST.md for the full list.
 *
 * Nothing here should be treated as factual until you have reviewed it.
 */

export const site = {
  name: "Mahmoud Gamal",
  role: ".NET Technical Lead",
  // TODO: confirm — shown in the footer and contact section.
  location: "TODO: City, Country",
  domain: "mahmoudgamal.dev",
  url: "https://mahmoudgamal.dev",
} as const;

/** Short positioning line used as the hero headline. Draft — edit to taste. */
export const hero = {
  // The one sentence a visitor should remember. Generically true of the focus
  // areas in the brief (.NET, legacy modernization, team leadership). Edit.
  headline:
    "I modernize legacy .NET systems — and keep them shipping while the work happens.",
  // One supporting paragraph. Draft; rewrite in your own voice.
  summary:
    "Technical lead focused on bringing long-lived .NET codebases up to date: untangling monoliths, paying down risk, and giving teams an architecture they can move fast in. I care as much about the people doing the work as the code itself.",
  // TODO: confirm availability line, or set `null` to hide it.
  availability: "Open to technical lead and staff-level roles",
} as const;

/** Contact + social links. All TODO — confirm every value before launch. */
export const contact = {
  // TODO: real address. Placeholder on the owned domain; confirm it exists.
  email: "hello@mahmoudgamal.dev",
  links: [
    {
      label: "LinkedIn",
      // TODO: real profile URL
      href: "https://www.linkedin.com/in/TODO",
    },
    {
      label: "GitHub",
      // TODO: confirm handle (repo owner is github.com/mahmood-gamal)
      href: "https://github.com/mahmood-gamal",
    },
    {
      label: "Email",
      href: "mailto:hello@mahmoudgamal.dev",
    },
  ],
  // CV download. Drop a real PDF at public/mahmoud-gamal-cv.pdf, then this works.
  // Until then the button links here and the file 404s — see the checklist.
  cv: "/mahmoud-gamal-cv.pdf",
} as const;

/** Longer bio for the About page. Draft — rewrite with real history. */
export const about = {
  paragraphs: [
    "I'm a .NET technical lead. Most of my work sits where old systems meet new " +
      "requirements: keeping business-critical software running while reshaping it " +
      "into something teams can maintain and extend.",
    "TODO: Add your real story here — where you started, what you've built, and " +
      "what you're known for. Keep it specific; specifics are what make a portfolio " +
      "credible.",
    "Beyond the code, I lead teams: setting technical direction, mentoring engineers, " +
      "and making the kind of boring, deliberate decisions that keep delivery predictable.",
  ],
  // What you do, grouped. Edit to match reality; remove anything that isn't true.
  focus: [
    {
      title: "Legacy modernization",
      body:
        "Incremental rewrites, strangler-fig migrations, and risk reduction on " +
        "codebases that can't stop shipping.",
    },
    {
      title: "Architecture",
      body:
        "Pragmatic service boundaries, testability, and build/deploy pipelines " +
        "that make change cheap.",
    },
    {
      title: "Technical leadership",
      body:
        "Setting direction, growing engineers, and translating between business " +
        "goals and engineering reality.",
    },
  ],
} as const;

/**
 * Tools and areas. These are DRAFT defaults aligned to the brief, not a verified
 * list. Trim to what is actually true of you before launch.
 */
export const stack: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["C#", "TypeScript", "SQL", "TODO"] },
  {
    group: "Platform",
    items: [".NET", "ASP.NET Core", "Entity Framework Core", "TODO"],
  },
  { group: "Cloud & data", items: ["Azure", "SQL Server", "Docker", "TODO"] },
  { group: "Practices", items: ["CI/CD", "Testing", "DDD", "TODO"] },
];

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
};

/**
 * Experience timeline. ⚠️ ALL PLACEHOLDER. Do not launch with these — they are
 * invented structure, not real roles. Replace every field.
 */
export const experience: ExperienceEntry[] = [
  {
    role: "TODO: Technical Lead",
    company: "TODO: Company",
    period: "TODO: 20XX — Present",
    summary:
      "TODO: One line on your remit here — team size, domain, what you owned.",
    highlights: [
      "TODO: A concrete outcome (what changed, and the effect).",
      "TODO: Another highlight — prefer specifics over adjectives.",
    ],
  },
  {
    role: "TODO: Senior Software Engineer",
    company: "TODO: Company",
    period: "TODO: 20XX — 20XX",
    summary: "TODO: What you were responsible for.",
    highlights: ["TODO: Highlight.", "TODO: Highlight."],
  },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  tech: string[];
  featured: boolean;
  /** Optional external link (repo, case study, live site). */
  href?: string;
  problem: string;
  approach: string;
  outcome: string;
};

/**
 * Featured projects. ⚠️ ALL PLACEHOLDER. Replace with 3–5 real projects, each
 * framed as problem → approach → outcome. Remove `href` if there's no link.
 */
export const projects: Project[] = [
  {
    slug: "legacy-platform-modernization",
    name: "TODO: Legacy platform modernization",
    tagline: "TODO: One line — what it was and why it mattered.",
    tech: [".NET", "C#", "Azure", "TODO"],
    featured: true,
    problem:
      "TODO: What was broken or at risk? Set the stakes in a sentence or two.",
    approach:
      "TODO: What you did and why — the key technical and team decisions.",
    outcome:
      "TODO: The result. Numbers if you have them; honest qualitative outcomes if not.",
  },
  {
    slug: "service-extraction",
    name: "TODO: Service extraction",
    tagline: "TODO: One line.",
    tech: ["ASP.NET Core", "SQL Server", "TODO"],
    featured: true,
    problem: "TODO.",
    approach: "TODO.",
    outcome: "TODO.",
  },
  {
    slug: "delivery-pipeline",
    name: "TODO: Delivery pipeline overhaul",
    tagline: "TODO: One line.",
    tech: ["CI/CD", "Docker", "TODO"],
    featured: true,
    problem: "TODO.",
    approach: "TODO.",
    outcome: "TODO.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Primary navigation. */
export const nav: { label: string; href: string }[] = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
