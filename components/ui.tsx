import Link from "next/link";
import { cn } from "@/lib/cn";

/** Section heading with a short accent rule. No all-caps eyebrow by design. */
export function SectionHeading({
  title,
  intro,
  className,
}: {
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <span
        className="bg-accent block h-1 w-10 rounded-full"
        aria-hidden="true"
      />
      <h2 className="mt-4 text-2xl sm:text-3xl">{title}</h2>
      {intro ? <p className="text-muted mt-3">{intro}</p> : null}
    </div>
  );
}

/** Monospace chips — used only for real tech/stack items, not decorative labels. */
export function TechChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li
          key={t}
          className="border-border bg-surface text-muted rounded-md border px-2 py-1 font-mono text-xs"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
  className,
}: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium transition-colors";
  const styles =
    variant === "primary"
      ? "bg-accent text-accent-contrast hover:bg-accent-strong"
      : "border border-border text-foreground hover:border-accent";

  const classes = cn(base, styles, className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

/** Honest initials avatar — no stock/fake photo. Swap for a real photo later. */
export function Avatar({
  initials,
  className,
}: {
  initials: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "border-border bg-surface-2 font-display text-accent inline-flex items-center justify-center rounded-2xl border font-semibold",
        className,
      )}
    >
      {initials}
    </span>
  );
}
