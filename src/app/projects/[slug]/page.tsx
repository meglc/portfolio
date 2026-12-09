import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects, projectStatus } from "@/content/projects";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { TagList } from "@/components/ui/TagList";
import styles from "./page.module.css";

/*
 * One page per project, e.g. /projects/market-activity-prediction.
 * The content comes from src/content/projects.ts; there's nothing to edit here
 * unless you want to change the layout of project pages.
 */

// Tells Next.js which project pages to build ahead of time.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const status = projectStatus[project.status];

  return (
    <div className="container">
      <Link href="/projects" className={styles.back}>
        <Icon name="arrowLeft" size={16} />
        All projects
      </Link>

      <PageHeader eyebrow={project.date} title={project.title} description={project.summary}>
        {(project.links?.live || project.links?.repo) && (
          <div className={styles.actions}>
            {project.links.live && (
              <ButtonLink href={project.links.live} icon="arrowUpRight">
                View live
              </ButtonLink>
            )}
            {project.links.repo && (
              <ButtonLink href={project.links.repo} variant="secondary" icon="arrowUpRight">
                Source code
              </ButtonLink>
            )}
          </div>
        )}
      </PageHeader>

      {project.image && (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={1600}
          height={900}
          className={styles.image}
          priority
        />
      )}

      <div className={styles.layout}>
        <article className={styles.content}>
          <h2>Overview</h2>
          {project.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {project.highlights && (
            <>
              <h2>Highlights</h2>
              <ul>
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </>
          )}
        </article>

        <aside className={styles.sidebar}>
          <dl className={styles.details}>
            <div>
              <dt>Status</dt>
              <dd>
                <Badge tone={status.tone}>{status.label}</Badge>
              </dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{project.date}</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>
                <TagList tags={project.tech} label="Technologies" />
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
