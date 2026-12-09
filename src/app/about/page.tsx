import type { Metadata } from "next";
import { site } from "@/content/site";
import { bio, education, experience, facts, skills } from "@/content/about";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/TagList";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: background, experience, education and skills.`,
};

/** About page. All content comes from src/content/about.ts. */
export default function AboutPage() {
  return (
    <div className="container">
      <PageHeader eyebrow="About" title="A bit about me" />

      {/* ---- Bio + quick facts ---------------------------------------------- */}
      <div className={styles.intro}>
        <div className={styles.bio}>
          {bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <aside className={styles.facts}>
          <dl>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href={site.resumeUrl} variant="secondary" icon="download">
            Download resume
          </ButtonLink>
        </aside>
      </div>

      {/* ---- Experience ------------------------------------------------------ */}
      <Section title="Experience">
        <ol role="list" className={styles.timeline}>
          {experience.map((job) => (
            <li key={`${job.role}-${job.organization}`} className={styles.entry}>
              <p className={styles.period}>{job.period}</p>
              <div className={styles.entryBody}>
                <h3>{job.role}</h3>
                <p className={styles.organization}>
                  {job.organization}
                  {job.location && ` · ${job.location}`}
                </p>
                <ul className={styles.points}>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---- Education ------------------------------------------------------- */}
      <Section title="Education">
        <ol role="list" className={styles.timeline}>
          {education.map((item) => (
            <li key={item.school} className={styles.entry}>
              <p className={styles.period}>{item.period}</p>
              <div className={styles.entryBody}>
                <h3>{item.credential}</h3>
                <p className={styles.organization}>{item.school}</p>
                {item.details && <p className={styles.details}>{item.details}</p>}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---- Skills ---------------------------------------------------------- */}
      <Section
        title="Skills"
        description="Tools and technologies I use regularly."
        action={{ label: "What I'm learning", href: "/learning" }}
      >
        <div className={styles.skills}>
          {skills.map((group) => (
            <div key={group.category} className={styles.skillGroup}>
              <h3>{group.category}</h3>
              <TagList tags={group.skills} label={group.category} />
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
