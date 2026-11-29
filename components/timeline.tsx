import type { ExperienceEntry } from "@/content/site";

/** Vertical timeline — used because experience genuinely is a sequence. */
export function Timeline({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <ol className="border-border relative border-l">
      {entries.map((entry, i) => (
        <li key={i} className="relative ml-6 pb-10 last:pb-0">
          <span
            className="border-background bg-accent absolute top-1.5 -left-[1.6rem] size-3 rounded-full border-2"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-lg font-semibold tracking-tight">
              {entry.role}
            </h3>
            <span className="text-muted font-mono text-xs">{entry.period}</span>
          </div>
          <p className="text-accent mt-0.5 text-sm font-medium">
            {entry.company}
          </p>
          <p className="text-muted mt-3 text-sm">{entry.summary}</p>
          {entry.highlights.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {entry.highlights.map((h, j) => (
                <li key={j} className="flex gap-2.5 text-sm">
                  <span
                    className="bg-accent mt-2 size-1 shrink-0 rounded-full"
                    aria-hidden="true"
                  />
                  <span className="text-foreground/90">{h}</span>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}
