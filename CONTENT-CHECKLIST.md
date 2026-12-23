# Content checklist — fill before launch

The site is built, but the words and personal assets are **drafts and placeholders**.
I (the assistant) deliberately did not invent facts about Mahmoud. Everything below
needs a real value or a review. Most of it lives in [`content/site.ts`](./content/site.ts).

## Must replace (currently placeholder — do not launch with these)

- [x] **Location** — Cairo, Egypt.
- [x] **Email** — `contact.email` is `mahmoud.gamal.ebrahim@gmail.com`.
- [x] **LinkedIn URL** — `linkedin.com/in/mahmoudn7`.
- [x] **GitHub handle** — `github.com/mahmood-gamal`, confirmed.
- [x] **Experience timeline** — `experience[]` filled from the CV (5 roles, Extend →
      Link Development). Add metrics, or trim the older roles, if you like.
- [x] **Projects** — `projects[]` are three real case studies from the CV (SADAD
      gateway, LLM market analysis, Node.js/PostgreSQL migration). Add a `href` or
      real numbers if you have them.

## Review / edit (drafted from your CV — check the wording is how you'd say it)

- [x] **Hero headline + summary** — written from the CV. Tweak the voice if you want.
- [x] **Availability line** — `hero.availability` set to `null` (hidden) since you're
      employed. Set a string to show the "open to roles" pill.
- [x] **About paragraphs** — written from the CV.
- [x] **Focus areas** — `about.focus`: Legacy modernization / Backend architecture /
      Technical leadership.
- [x] **Stack / tools** — `stack[]` rebuilt from the CV. Frontend frameworks (Angular,
      React, jQuery) were left off the backend-focused panel — add them back if you
      want them shown.
- [ ] **First blog post** — `content/blog/modernizing-legacy-dotnet-without-a-rewrite.mdx`
      is still a generic draft. It lines up with your real SADAD .NET 10 work — worth
      rewriting around that story, or replace it.

## Personal assets (not created — would be fabricated otherwise)

- [ ] **CV PDF** — drop a real file at `public/mahmoud-gamal-cv.pdf`. Until then the
      "Download CV" buttons point to a 404. (MAH-10)
- [ ] **Profile photo** — the About page uses an honest "MG" initials avatar. Swap in a
      real optimized photo if you want one (`components/ui.tsx` → `Avatar`, About page). (MAH-10)

## External setup (your accounts — I can't and shouldn't do these)

- [ ] Create the website's own GitHub repo and push (this is a fresh project; the
      existing `mahmoudgamal.dev` repo holds the Godot game). (MAH-5, MAH-6)
- [ ] Connect to Vercel, set `mahmoudgamal.dev` as the domain, confirm HTTPS. (MAH-6, MAH-18)
- [ ] Turn on Vercel Web Analytics. (MAH-19)
- [ ] Run Lighthouse on the deployed URL and address anything below target. (MAH-17)
- [ ] Announce (LinkedIn, GitHub profile, CV). (MAH-20)
