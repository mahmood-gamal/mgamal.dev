import Link from "next/link";
import { site, contact, nav } from "@/content/site";
import { Container } from "@/components/container";

// Evaluated once at build time (avoids a render-time dynamic API under cacheComponents).
const YEAR = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="border-border mt-24 border-t">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold">
            {site.name}
            <span className="text-accent">.</span>
          </p>
          <p className="text-muted text-sm">
            {site.role} · {site.location}
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
          {contact.links
            .filter((l) => l.label !== "Email")
            .map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            ))}
        </nav>
      </Container>
      <Container className="pb-8">
        <p className="text-muted text-xs">
          © {YEAR} {site.name}
        </p>
      </Container>
    </footer>
  );
}
