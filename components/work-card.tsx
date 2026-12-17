import type { WorkLink } from "@/content/site";

/** External link card for a company, platform or product. */
export function WorkCard({ work }: { work: WorkLink }) {
  return (
    <a
      href={work.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group border-border bg-surface hover:border-accent flex flex-col gap-3 rounded-xl border p-6 transition-colors"
    >
      <h3 className="font-display group-hover:text-accent text-base font-semibold tracking-tight">
        {work.name}
      </h3>
      <p className="text-muted text-sm">{work.description}</p>
      <span className="text-accent mt-auto inline-flex items-center gap-1.5 pt-1 text-sm">
        Visit site
        <svg
          viewBox="0 0 24 24"
          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 17L17 7M9 7h8v8" />
        </svg>
      </span>
    </a>
  );
}
