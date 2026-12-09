import Link from "next/link";
import { site, socialLinks } from "@/content/site";
import { getFeaturedProjects } from "@/content/projects";
import { learning, learningStatus } from "@/content/learning";
import { hobbies, hobbyStatus } from "@/content/hobbies";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { SocialLinks } from "@/components/ui/SocialLinks";
import styles from "./page.module.css";

/** Home page: intro, featured projects, what you're up to now, and contact. */
export default function HomePage() {
  const firstName = site.name.split(" ")[0];
  const featuredProjects = getFeaturedProjects();
  const currentLearning = learning.filter((item) => item.status !== "completed").slice(0, 3);
  const currentHobbies = hobbies.filter((hobby) => hobby.status !== "paused").slice(0, 3);
  const linkedIn = socialLinks.find((link) => link.icon === "linkedin");

  return (
    <div className="container">
      {/* ---- Hero ---------------------------------------------------------- */}
      <section className={styles.hero}>
        {site.availability && (
          <p className={styles.availability}>
            <span className={styles.availabilityDot} aria-hidden="true" />
            {site.availability}
          </p>
        )}

        <h1 className={styles.heroTitle}>
          Hi, I&apos;m {firstName}.
          <span className={styles.heroHeadline}>{site.headline}</span>
        </h1>

        <div className={styles.intro}>
          {site.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className={styles.heroActions}>
          <ButtonLink href="/projects" icon="arrowRight">
            View my work
          </ButtonLink>
          <ButtonLink href={site.resumeUrl} variant="secondary" icon="download">
            Resume
          </ButtonLink>
          <SocialLinks className={styles.heroSocials} />
        </div>
      </section>

      {/* ---- Featured projects --------------------------------------------- */}
      <Section
        title="Featured projects"
        description="A few things I've built or am building right now."
        action={{ label: "All projects", href: "/projects" }}
      >
        <div className="card-grid">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      {/* ---- Right now ----------------------------------------------------- */}
      <Section title="Right now" description="What I'm learning and what keeps me busy outside of work.">
        <div className={styles.nowGrid}>
          <Card>
            <div className={styles.nowHeader}>
              <h3>Learning</h3>
              <Link href="/learning" className={styles.nowLink}>
                See all <Icon name="arrowRight" size={14} />
              </Link>
            </div>
            <ul role="list" className={styles.nowList}>
              {currentLearning.map((item) => (
                <li key={item.title}>
                  <span>
                    {item.title}
                    <span className={styles.nowKind}>{item.kind}</span>
                  </span>
                  <Badge tone={learningStatus[item.status].tone}>
                    {learningStatus[item.status].label}
                  </Badge>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <div className={styles.nowHeader}>
              <h3>Outside of work</h3>
              <Link href="/hobbies" className={styles.nowLink}>
                See all <Icon name="arrowRight" size={14} />
              </Link>
            </div>
            <ul role="list" className={styles.nowList}>
              {currentHobbies.map((hobby) => (
                <li key={hobby.name}>
                  <span>
                    {hobby.name}
                    {hobby.current?.[0] && <span className={styles.nowKind}>{hobby.current[0]}</span>}
                  </span>
                  <Badge tone={hobbyStatus[hobby.status].tone}>{hobbyStatus[hobby.status].label}</Badge>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* ---- Contact ------------------------------------------------------- */}
      <section className={styles.contact} aria-labelledby="contact-heading">
        <h2 id="contact-heading">{site.contact.title}</h2>
        <p>{site.contact.text}</p>
        <div className={styles.contactActions}>
          <ButtonLink href={`mailto:${site.email}`} icon="mail">
            Email me
          </ButtonLink>
          {linkedIn && (
            <ButtonLink href={linkedIn.href} variant="secondary" icon="arrowUpRight">
              LinkedIn
            </ButtonLink>
          )}
        </div>
      </section>
    </div>
  );
}
