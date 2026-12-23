import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/ui";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on .NET, legacy modernization and leading engineering teams.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        title="Writing"
        intro="Notes on .NET, legacy modernization and leading engineering teams."
      />

      {posts.length === 0 ? (
        <p className="text-muted mt-10">No posts yet — check back soon.</p>
      ) : (
        <ul className="divide-border border-border mt-10 divide-y border-y">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block py-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h2 className="font-display group-hover:text-accent text-xl font-semibold tracking-tight">
                    {post.title}
                  </h2>
                  <time
                    dateTime={post.date}
                    className="text-muted font-mono text-xs"
                  >
                    {post.dateLabel}
                  </time>
                </div>
                <p className="text-muted mt-2 max-w-2xl">{post.excerpt}</p>
                {post.tags && post.tags.length > 0 ? (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border-border text-muted rounded-md border px-2 py-0.5 font-mono text-xs"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
