import Link from "next/link";
import type { Project } from "@/content/site";
import { TechChips } from "@/components/ui";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group border-border bg-surface hover:border-accent flex flex-col gap-4 rounded-xl border p-6 transition-colors"
    >
      <div className="space-y-2">
        <h3 className="font-display group-hover:text-accent text-lg font-semibold tracking-tight">
          {project.name}
        </h3>
        <p className="text-muted text-sm">{project.tagline}</p>
      </div>
      <div className="mt-auto space-y-4">
        <TechChips items={project.tech} />
        <span className="text-accent inline-flex items-center gap-1.5 text-sm">
          Read the case study
          <svg
            viewBox="0 0 24 24"
            className="size-4 transition-transform group-hover:translate-x-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
