import type { Metadata } from "next";
import { Container } from "@/components/container";
import { SectionHeading, Avatar, TechChips } from "@/components/ui";
import { Timeline } from "@/components/timeline";
import { site, about, experience, stack } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, ${site.role}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <Container className="py-16 sm:py-20">
      {/* Intro */}
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
        <div className="flex items-center gap-5 lg:flex-col lg:items-start">
          <Avatar
            initials="MG"
            className="size-20 text-2xl lg:size-28 lg:text-4xl"
          />
          <div>
            <h1 className="text-3xl sm:text-4xl">About</h1>
            <p className="text-muted mt-1">
              {site.name}, {site.role}
            </p>
          </div>
        </div>
        <div className="text-muted space-y-4">
          {about.paragraphs.map((p, i) => (
            <p
              key={i}
              className={i === 0 ? "text-foreground text-lg" : undefined}
            >
              {p}
            </p>
          ))}
        </div>
      </div>

      {/* Focus areas */}
      <div className="mt-20">
        <SectionHeading title="What I do" />
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {about.focus.map((f) => (
            <div
              key={f.title}
              className="border-border bg-surface rounded-xl border p-6"
            >
              <h3 className="font-display text-lg font-semibold tracking-tight">
                {f.title}
              </h3>
              <p className="text-muted mt-2 text-sm">{f.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Experience timeline */}
      <div className="mt-20">
        <SectionHeading title="Experience" />
        <div className="mt-8 max-w-2xl">
          <Timeline entries={experience} />
        </div>
      </div>

      {/* Stack */}
      <div className="mt-20">
        <SectionHeading title="Tools I work with" />
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((group) => (
            <div key={group.group} className="space-y-3">
              <h3 className="text-sm font-medium">{group.group}</h3>
              <TechChips items={group.items} />
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
