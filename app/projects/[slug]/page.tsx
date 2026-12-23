import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { ButtonLink, TechChips } from "@/components/ui";
import { projects, getProject } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
    alternates: { canonical: `/projects/${slug}` },
  };
}

const SECTIONS: { key: "problem" | "approach" | "outcome"; label: string }[] = [
  { key: "problem", label: "The problem" },
  { key: "approach", label: "The approach" },
  { key: "outcome", label: "The outcome" },
];

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <Container className="py-16 sm:py-20">
      <Link
        href="/projects"
        className="text-muted hover:text-foreground inline-flex items-center gap-1.5 text-sm transition-colors"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
        All projects
      </Link>

      <header className="mt-6 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl">{project.name}</h1>
        <p className="text-muted mt-3 text-lg">{project.tagline}</p>
        <div className="mt-6">
          <TechChips items={project.tech} />
        </div>
        {project.href ? (
          <div className="mt-6">
            <ButtonLink href={project.href} variant="secondary" external>
              Visit project
            </ButtonLink>
          </div>
        ) : null}
      </header>

      <div className="mt-14 max-w-2xl space-y-12">
        {SECTIONS.map((s) => (
          <section key={s.key}>
            <h2 className="flex items-center gap-3 text-xl">
              <span
                className="bg-accent h-1 w-6 rounded-full"
                aria-hidden="true"
              />
              {s.label}
            </h2>
            <p className="text-muted mt-3">{project[s.key]}</p>
          </section>
        ))}
      </div>
    </Container>
  );
}
