import Image from "next/image";
import type { Project } from "@/content/types";
import { projectStatus } from "@/content/projects";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icons";
import { TagList } from "@/components/ui/TagList";
import styles from "./cards.module.css";

/** A project preview that links to its full page. */
export function ProjectCard({ project }: { project: Project }) {
  const status = projectStatus[project.status];

  return (
    <Card href={`/projects/${project.slug}`}>
      {project.image && (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={1200}
          height={675}
          className={styles.image}
        />
      )}

      <div className={styles.meta}>
        <Badge tone={status.tone}>{status.label}</Badge>
        <span>{project.date}</span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>
          {project.title}
          <Icon name="arrowUpRight" size={16} className={styles.titleIcon} />
        </h3>
        <p className={styles.description}>{project.summary}</p>
      </div>

      <div className={styles.footer}>
        <TagList tags={project.tech} limit={4} label="Technologies" />
      </div>
    </Card>
  );
}
