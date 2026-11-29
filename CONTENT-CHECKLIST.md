# Content checklist — fill before launch

The site is built, but the words and personal assets are **drafts and placeholders**.
I (the assistant) deliberately did not invent facts about Mahmoud. Everything below
needs a real value or a review. Most of it lives in [`content/site.ts`](./content/site.ts).

## Must replace (currently placeholder — do not launch with these)

- [ ] **Location** — `site.location` is `"TODO: City, Country"`.
- [ ] **Email** — `contact.email` is `hello@mahmoudgamal.dev`. Confirm this mailbox
      exists, or change it.
- [ ] **LinkedIn URL** — `contact.links` has `linkedin.com/in/TODO`.
- [ ] **GitHub handle** — prefilled as `github.com/mahmood-gamal` (the repo owner).
      Confirm it's the profile you want linked.
- [ ] **Experience timeline** — `experience[]` is entirely invented structure. Replace
      every role, company, date, and highlight with real history.
- [ ] **Projects** — `projects[]` are placeholders. Write 3–5 real case studies, each
      as problem → approach → outcome. Update `slug`, `name`, `tagline`, `tech`, and add
      `href` where there's a link.

## Review / edit (draft prose, generically true but in my words, not yours)

- [ ] **Hero headline + summary** — `hero.headline`, `hero.summary`. Rewrite in your voice.
- [ ] **Availability line** — `hero.availability`. Edit, or set to `null` to hide it.
- [ ] **About paragraphs** — `about.paragraphs`. The middle one is a `TODO` stub.
- [ ] **Focus areas** — `about.focus`. Confirm the three are accurate.
- [ ] **Stack / tools** — `stack[]`. These are reasonable defaults, **not verified**.
      Trim to what's actually true and replace the `"TODO"` entries.
- [ ] **First blog post** — `content/blog/modernizing-legacy-dotnet-without-a-rewrite.mdx`
      is a draft I wrote to exercise the blog. Edit it into your voice or replace it.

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
