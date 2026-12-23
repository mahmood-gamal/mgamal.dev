import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { WorkCard } from "@/components/work-card";
import { site, hero, about, otherWork, contact } from "@/content/site";
import { getRecentPosts } from "@/lib/posts";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const featured = otherWork.slice(0, 3);
  const posts = await getRecentPosts(2);

  return (
    <>
      {/* ---- Hero ---- */}
      <section className="border-border border-b">
        <Container className="grid gap-12 py-10 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            {hero.availability ? (
              <p className="border-border bg-surface text-muted inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
                <span className="relative flex size-2">
                  <span className="bg-accent absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:hidden" />
                  <span className="bg-accent relative inline-flex size-2 rounded-full" />
                </span>
                {hero.availability}
              </p>
            ) : null}

            <p className="text-muted text-sm sm:mt-6">
              {site.name}, {site.role}
            </p>
            <h1 className="mt-2 text-[2rem] leading-[1.05] sm:text-5xl md:text-[3.4rem]">
              {hero.headline}
            </h1>
            <p className="text-muted mt-5 max-w-xl text-base sm:mt-6 sm:text-lg">
              {hero.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <ButtonLink href="/projects">View projects</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Get in touch
              </ButtonLink>
              <ButtonLink href={contact.cv} variant="secondary">
                Download CV
              </ButtonLink>
            </div>
          </div>

          {/* "Spec sheet" readout — structure without the big-number cliché. */}
          <dl className="border-border bg-surface rounded-xl border p-6">
            <div className="border-border flex items-center gap-2 border-b pb-4">
              <span
                className="bg-accent size-2 rounded-full"
                aria-hidden="true"
              />
              <span className="text-muted font-mono text-xs">at a glance</span>
            </div>
            <div className="divide-border divide-y">
              {about.focus.map((f) => (
                <div
                  key={f.title}
                  className="flex items-baseline justify-between gap-4 py-3"
                >
                  <dt className="text-muted text-sm">{f.title}</dt>
                  <dd
                    className="bg-accent size-1.5 rounded-full"
                    aria-hidden="true"
                  />
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-muted text-sm">Based in</dt>
                <dd className="font-mono text-xs">{site.location}</dd>
              </div>
            </div>
          </dl>
        </Container>
      </section>

      {/* ---- Selected work ---- */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              title="Selected work"
              intro="A few of the companies, platforms, and products I've worked on."
            />
            <Link
              href="/projects"
              className="text-accent text-sm hover:underline"
            >
              All work
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((w) => (
              <WorkCard key={w.href} work={w} />
            ))}
          </div>
        </Container>
      </section>

      {/* ---- About teaser ---- */}
      <section className="border-border bg-surface/40 border-y py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <SectionHeading title="About" />
          <div className="text-muted space-y-4">
            <p className="text-foreground text-lg">{about.paragraphs[0]}</p>
            <Link
              href="/about"
              className="text-accent inline-block text-sm hover:underline"
            >
              More about how I work
            </Link>
          </div>
        </Container>
      </section>

      {/* ---- Writing teaser ---- */}
      {posts.length > 0 && (
        <section className="py-16 sm:py-20">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading title="Writing" />
              <Link
                href="/blog"
                className="text-accent text-sm hover:underline"
              >
                All posts
              </Link>
            </div>
            <ul className="divide-border border-border mt-10 divide-y border-y">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-accent flex flex-col gap-1 py-5 transition-colors sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <span className="font-display text-lg font-medium">
                      {post.title}
                    </span>
                    <time
                      dateTime={post.date}
                      className="text-muted font-mono text-xs"
                    >
                      {post.dateLabel}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* ---- Contact band ---- */}
      <section className="pb-24">
        <Container>
          <div className="border-border bg-surface rounded-2xl border p-8 sm:p-12">
            <h2 className="max-w-xl text-2xl sm:text-3xl">
              Working on a .NET system that needs to move forward?
            </h2>
            <p className="text-muted mt-3 max-w-xl">
              I&apos;m happy to talk through modernization, architecture, or
              leadership challenges.
            </p>
            <div className="mt-6">
              <ButtonLink href="/contact">Start a conversation</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
