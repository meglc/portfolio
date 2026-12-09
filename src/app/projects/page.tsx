import type { Metadata } from "next";
import { projects, projectStatus } from "@/content/projects";
import type { ProjectStatus } from "@/content/types";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects I've built, am building, and plan to build.",
};

/** The order the status groups appear on the page. */
const statusOrder: ProjectStatus[] = ["in-progress", "completed", "planned"];

export default function ProjectsPage() {
  return (
    <div className="container">
      <PageHeader
        eyebrow="Projects"
        title="Things I've built"
        description="A closer look at my work: what each project does, how I built it, and what I learned along the way."
      />

      {statusOrder.map((status) => {
        const group = projects.filter((project) => project.status === status);
        if (group.length === 0) return null;

        return (
          <Section key={status} title={projectStatus[status].label}>
            <div className="card-grid">
              {group.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Section>
        );
      })}
    </div>
  );
}
