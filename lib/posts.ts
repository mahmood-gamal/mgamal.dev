import "server-only";
import fs from "node:fs";
import path from "node:path";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  title: string;
  /** ISO date, e.g. "2026-01-15". */
  date: string;
  excerpt: string;
  tags?: string[];
};

export type PostListItem = PostMeta & {
  slug: string;
  dateLabel: string;
};

function formatDate(iso: string): string {
  // Fixed locale so the label is stable across environments.
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}

export async function getPostSlugs(): Promise<string[]> {
  "use cache";
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export async function getAllPosts(): Promise<PostListItem[]> {
  "use cache";
  const slugs = await getPostSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const mod = await import(`@/content/blog/${slug}.mdx`);
      const meta = mod.meta as PostMeta;
      return { slug, ...meta, dateLabel: formatDate(meta.date) };
    }),
  );
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getRecentPosts(limit: number): Promise<PostListItem[]> {
  const posts = await getAllPosts();
  return posts.slice(0, limit);
}

export async function getPostMeta(slug: string): Promise<PostMeta | null> {
  "use cache";
  try {
    const mod = await import(`@/content/blog/${slug}.mdx`);
    return mod.meta as PostMeta;
  } catch {
    return null;
  }
}
