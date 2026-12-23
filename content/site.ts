/**
 * Single source of truth for all site copy and data.
 *
 * Content is drawn from Mahmoud's CV. Outcomes are described qualitatively —
 * there are no invented metrics; add real numbers where you have them. The
 * availability line is hidden by default (see `hero.availability`). The blog
 * post in content/blog/ is still a draft to review. See CONTENT-CHECKLIST.md.
 */

export const site = {
  name: "Mahmoud Gamal",
  role: "Backend Technical Lead",
  // Shown in the footer and contact section.
  location: "Cairo, Egypt",
  domain: "mahmoudgamal.dev",
  url: "https://mahmoudgamal.dev",
} as const;

/** "At a glance" card in the home hero: short label/value facts. */
export const glance = [
  { label: "Experience", value: "10+ years" },
  { label: "Core stack", value: ".NET · Node.js · Azure" },
  { label: "Roles", value: "Tech lead · Senior software" },
  { label: "Based in", value: site.location },
] as const;

/** Short positioning line used as the hero headline. */
export const hero = {
  headline:
    "I lead backend teams and keep long-lived systems shipping while we modernize them underneath.",
  summary:
    "Backend technical lead with 10+ years building and running .NET and Node.js systems. I spend most of my time where product pressure meets legacy code — migrating services, integrating payments, and shipping LLM-powered features while the platform keeps serving traffic. I hire, mentor, and set technical direction for the teams doing the work.",
  // Hidden by default (you're currently employed). Set a string to show a pill.
  availability: null,
} as const;

/** Contact + social links. */
export const contact = {
  email: "mahmoud.gamal.ebrahim@gmail.com",
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mahmoudn7",
    },
    {
      label: "GitHub",
      href: "https://github.com/mahmood-gamal",
    },
    {
      label: "Email",
      href: "mailto:mahmoud.gamal.ebrahim@gmail.com",
    },
  ],
  // CV download. Drop a real PDF at public/mahmoud-gamal-cv.pdf, then this works.
  // Until then the button links here and the file 404s — see the checklist.
  cv: "/mahmoud-gamal-cv.pdf",
} as const;

/** Longer bio for the About page. */
export const about = {
  paragraphs: [
    "I'm a backend technical lead based in Cairo. I lead backend teams across " +
      "products — owning the technical direction, the hiring, and the day-to-day " +
      "decisions that keep delivery predictable.",
    "I've been writing software for over ten years. I started in .NET " +
      "consultancies, building MVC and Web API apps and spending real time on " +
      "production support and L2/L3 issues — which is where I learned how systems " +
      "actually behave once they're live. That operational grounding still shapes " +
      "how I think about architecture.",
    "These days my work sits where legacy code meets new requirements: porting " +
      "services from .NET Framework to modern .NET, migrating backends to Node.js " +
      "and PostgreSQL, integrating payment gateways, and shipping LLM-powered " +
      "features — without taking the platform down. I also bring AI into how the " +
      "team works, from LLM features to AI-assisted code review.",
  ],
  // What you do, grouped.
  focus: [
    {
      title: "Legacy modernization",
      body:
        "Porting .NET Framework services to modern .NET and migrating backends to " +
        "Node.js and PostgreSQL, while keeping legacy WCF/SOAP integrations alive " +
        "through the transition.",
    },
    {
      title: "Backend architecture",
      body:
        "APIs, data design, and deploy pipelines across .NET and Node.js — built " +
        "so change stays cheap and the platform keeps serving traffic.",
    },
    {
      title: "Technical leadership",
      body:
        "Leading backend teams: hiring, mentoring, setting direction, and " +
        "translating between business priorities and engineering reality.",
    },
  ],
} as const;

/** Tools and areas, drawn from the CV. */
export const stack: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["C#", "TypeScript", "JavaScript", "SQL"] },
  {
    group: "Backend & APIs",
    items: [".NET", "ASP.NET Web API", "Node.js", "NestJS"],
  },
  {
    group: "Data & cloud",
    items: ["SQL Server", "PostgreSQL", "MongoDB", "Azure", "Google Cloud"],
  },
  {
    group: "Delivery & AI",
    items: ["Azure DevOps", "CI/CD", "OpenAI API", "Claude Code", "CodeRabbit"],
  },
];

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
};

/** Experience timeline, most recent first. */
export const experience: ExperienceEntry[] = [
  {
    role: "Backend Technical Lead",
    company: "Extend — The Ad Network",
    period: "Jan 2022 — Present",
    summary:
      "Lead backend teams across multiple products — owning technical direction, hiring, and delivery, and working with product and business to prioritize.",
    highlights: [
      "Led the SADAD payment gateway integration, porting the related services from .NET Framework 4.8 to .NET 10 while keeping the existing WCF/SOAP integrations working.",
      "Led the design and delivery of an LLM-powered market analysis feature that turns aggregated ad data into insights.",
      "Drove the backend migration to Node.js/NestJS and PostgreSQL.",
      "Introduced AI-assisted code review (CodeRabbit) into the PR workflow, and own hiring, performance reviews, and career plans for the team.",
    ],
  },
  {
    role: "Senior Backend Developer",
    company: "Extend — The Ad Network",
    period: "Sep 2020 — Jan 2022",
    summary:
      "Backend development on .NET Core APIs and Azure, focused on data design and delivery automation.",
    highlights: [
      "Designed SQL Server schemas to fit business needs and documented Web APIs with Swagger for frontend integration.",
      "Built time-triggered and queue-based Azure Functions, and set up CI/CD pipelines in Azure DevOps.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Sumerge",
    period: "May 2019 — Sep 2020",
    summary:
      "Production support and internal tooling on .NET and Angular systems.",
    highlights: [
      "Resolved L2/L3 production issues within SLA and ran root-cause analysis with weekly reporting.",
      "Built internal tools to cut daily workload, trained newcomers, and wrote knowledge-base documentation.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Turn Digital",
    period: "Sep 2018 — May 2019",
    summary:
      "Full-stack development on .NET MVC, Web API, and Angular in an Agile team.",
    highlights: [],
  },
  {
    role: "Solution Developer",
    company: "Link Development",
    period: "Sep 2016 — Aug 2018",
    summary:
      "Delivered .NET MVC and Web API solutions, with some work on Azure, in an Agile team.",
    highlights: [],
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
 * Featured projects, framed as problem → approach → outcome. Outcomes are
 * qualitative — add real numbers where you have them, and a `href` if a link
 * exists.
 */
export const projects: Project[] = [
  {
    slug: "sadad-payment-gateway",
    name: "SADAD payment gateway integration",
    tagline:
      "Integrated a payment gateway while porting its services from .NET Framework 4.8 to .NET 10 — without breaking legacy integrations.",
    tech: [".NET 10", ".NET Framework 4.8", "WCF/SOAP", "C#"],
    featured: true,
    problem:
      "Extend needed to integrate the SADAD payment gateway, but the services that would own it still ran on .NET Framework 4.8 and were wired into legacy WCF/SOAP integrations that other systems depended on.",
    approach:
      "I led the integration and used it as the opening for modernization — porting the relevant services from .NET Framework 4.8 to .NET 10, while keeping the existing WCF/SOAP contracts working so nothing downstream had to change at the same time.",
    outcome:
      "The payment gateway shipped on a modern .NET runtime, and the legacy integrations kept running throughout — turning a feature deadline into a step off old framework debt.",
  },
  {
    slug: "llm-market-analysis",
    name: "LLM-powered market analysis",
    tagline: "Turned aggregated ad-network data into usable market insight.",
    tech: ["OpenAI API", ".NET", "LLM"],
    featured: true,
    problem:
      "Extend sits on a lot of aggregated advertising data, but turning it into insight anyone could act on meant slow, manual analysis.",
    approach:
      "I led the design and delivery of a feature that runs aggregated data through an LLM to produce market analysis, building the prompts and pipeline around the data the network already collects.",
    outcome:
      "Aggregated data now surfaces as market insights directly in the product.",
  },
  {
    slug: "nodejs-postgres-migration",
    name: "Backend migration to Node.js & PostgreSQL",
    tagline:
      "Moved backend services onto Node.js, NestJS, and PostgreSQL while the platform kept shipping.",
    tech: ["Node.js", "NestJS", "PostgreSQL", "TypeScript"],
    featured: true,
    problem:
      "The team decided to standardize its backend on Node.js and PostgreSQL, which meant migrating existing services without pausing delivery.",
    approach:
      "I drove the migration — setting the target architecture on NestJS and PostgreSQL, and moving services over incrementally so product work could continue in parallel.",
    outcome:
      "Backend services moved onto the new stack while the platform stayed in production.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export type WorkLink = {
  name: string;
  description: string;
  href: string;
};

/**
 * Companies, platforms, and products Mahmoud has worked on — shown as a linked
 * list under the case studies. Descriptions state what each site/product is;
 * they do not claim a specific personal role. Add a line per item if you want
 * to promote any of these into a full case study in `projects` above.
 */
export const otherWork: WorkLink[] = [
  {
    name: "Extend — Ad Platform",
    description:
      "The advertising platform run by Extend, the ad network where I led backend.",
    href: "https://platform.extendad.com/",
  },
  {
    name: "Saudi Ministry of HR & Social Development",
    description:
      "Government portal and digital services for Saudi Arabia's labour and social-development ministry.",
    href: "https://www.hrsd.gov.sa/en",
  },
  {
    name: "Presidency of Egypt",
    description:
      "Official web portal of the Presidency of the Arab Republic of Egypt.",
    href: "https://www.presidency.eg/en/",
  },
  {
    name: "Platraw",
    description:
      "B2B wholesale platform for premium food and beverage supply, based in Saudi Arabia.",
    href: "https://www.platraw.com/ar",
  },
  {
    name: "Link Development",
    description:
      "Digital-transformation software house building enterprise and government platforms across Egypt and the Gulf.",
    href: "https://linkdevelopment.com/",
  },
  {
    name: "A15",
    description:
      "Venture capital firm and builder backing early-stage technology startups across MENA.",
    href: "https://www.a15.com/",
  },
];

/** Primary navigation. */
export const nav: { label: string; href: string }[] = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
