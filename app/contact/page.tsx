import type { Metadata } from "next";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/ui";
import { site, contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container className="py-16 sm:py-24">
      <div className="max-w-2xl">
        <span
          className="bg-accent block h-1 w-10 rounded-full"
          aria-hidden="true"
        />
        <h1 className="mt-4 text-3xl sm:text-4xl">Get in touch</h1>
        <p className="text-muted mt-4 text-lg">
          The fastest way to reach me is email. I read everything and reply to
          most things within a couple of days.
        </p>

        <div className="mt-8">
          <ButtonLink href={`mailto:${contact.email}`}>
            {contact.email}
          </ButtonLink>
        </div>

        <ul className="divide-border border-border mt-12 divide-y border-y">
          {contact.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noreferrer noopener"
                    : undefined
                }
                className="hover:text-accent flex items-center justify-between py-4 transition-colors"
              >
                <span className="font-medium">{link.label}</span>
                <svg
                  viewBox="0 0 24 24"
                  className="text-muted size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>
            </li>
          ))}
        </ul>

        <div className="border-border bg-surface mt-12 rounded-xl border p-6">
          <h2 className="text-lg">Prefer my CV?</h2>
          <p className="text-muted mt-2 text-sm">
            Download a PDF summary of my experience.
          </p>
          <div className="mt-4">
            <ButtonLink href={contact.cv} variant="secondary">
              Download CV
            </ButtonLink>
          </div>
        </div>
      </div>
    </Container>
  );
}
