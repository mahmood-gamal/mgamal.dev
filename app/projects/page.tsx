import type { Metadata } from "next";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/ui";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects in .NET modernization, architecture and delivery.",
};

export default function ProjectsPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        title="Projects"
        intro="Case studies framed as problem, approach and outcome. Each one links to the details."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Container>
  );
}
