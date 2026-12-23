# mahmoudgamal.dev

The personal website and portfolio of **Mahmoud Gamal**, a backend technical lead.

Built with Next.js (App Router, TypeScript), Tailwind CSS v4, and MDX for the blog.

## Status

Early setup. The site structure, pages, and blog are in place; the written content
and personal assets are **drafts and placeholders** pending review. See
[`CONTENT-CHECKLIST.md`](./CONTENT-CHECKLIST.md) for everything that still needs real
values before launch.

## Tech

- **Framework:** Next.js 16 (App Router, React Server Components)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, with a light/dark theme
- **Content:** MDX blog posts in `content/blog/`, with syntax highlighting
- **Hosting:** Vercel (Hobby plan)

## Getting started

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

### Scripts

| Command                | What it does                  |
| ---------------------- | ----------------------------- |
| `npm run dev`          | Start the dev server          |
| `npm run build`        | Production build              |
| `npm run start`        | Serve the production build    |
| `npm run lint`         | ESLint                        |
| `npm run typecheck`    | TypeScript, no emit           |
| `npm run format`       | Format with Prettier          |
| `npm run format:check` | Check formatting (used in CI) |

## Project structure

```
app/            Routes (home, about, projects, blog, contact) + SEO files
components/     Shared UI (header, footer, theme toggle, cards, timeline)
content/        site.ts (all copy/data) and blog/*.mdx (posts)
lib/            Helpers (blog reading, class-name util)
public/         Static assets (drop the CV PDF and any images here)
```

## Editing content

Almost all copy and data lives in **[`content/site.ts`](./content/site.ts)** — name,
role, hero text, about, experience timeline, projects, and contact links. Blog posts
are MDX files in `content/blog/`; each exports a `meta` object (title, date, excerpt,
tags) and new files appear automatically in the blog list and sitemap.

## Deployment

Import the repository into Vercel (Hobby plan). Pushes to `main` deploy to production;
pull requests get preview deployments. Set the production domain to `mahmoudgamal.dev`
once DNS is configured.

## Workflow note

Issues in Linear (team **MAH**) labelled `claude` are intended to be picked up by an
automated agent and turned into draft pull requests. This repository was bootstrapped
from that project.
