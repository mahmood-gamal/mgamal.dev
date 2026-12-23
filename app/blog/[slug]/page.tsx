import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { getPostSlugs, getPostMeta } from "@/lib/posts";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const meta = await getPostMeta(slug);
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: meta.title,
      description: meta.excerpt,
      publishedTime: meta.date,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;

  let Post: React.ComponentType;
  let meta: { title: string; date: string; excerpt?: string };
  try {
    const mod = await import(`@/content/blog/${slug}.mdx`);
    Post = mod.default;
    meta = mod.meta;
  } catch {
    notFound();
  }

  return (
    <Container className="py-16 sm:py-20">
      <article className="mx-auto max-w-2xl">
        <Link
          href="/blog"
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
          All writing
        </Link>

        <header className="border-border mt-6 border-b pb-8">
          <time dateTime={meta.date} className="text-muted font-mono text-xs">
            {formatDate(meta.date)}
          </time>
          <h1 className="mt-3 text-3xl sm:text-4xl">{meta.title}</h1>
          {meta.excerpt ? (
            <p className="text-muted mt-4 text-lg">{meta.excerpt}</p>
          ) : null}
        </header>

        <div className="prose prose-site mt-10 max-w-none">
          <Post />
        </div>
      </article>
    </Container>
  );
}
