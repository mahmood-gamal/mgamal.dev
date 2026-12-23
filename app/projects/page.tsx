import type { Metadata } from "next";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/ui";
import { WorkCard } from "@/components/work-card";
import { otherWork } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Companies, platforms, and products Mahmoud Gamal has worked on.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        title="Projects"
        intro="Companies, platforms, and products I've worked on."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {otherWork.map((w) => (
          <WorkCard key={w.href} work={w} />
        ))}
      </div>
    </Container>
  );
}
