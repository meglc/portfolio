import type { ReactNode } from "react";
import { Icon } from "./Icons";
import { SmartLink } from "./SmartLink";
import styles from "./Section.module.css";

type SectionProps = {
  title: string;
  description?: string;
  /** Optional link shown beside the title, e.g. "All projects →". */
  action?: { label: string; href: string };
  children: ReactNode;
};

/** A titled block of content within a page. Pages are built from a stack of these. */
export function Section({ title, description, action, children }: SectionProps) {
  const headingId = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={styles.header}>
        <div className={styles.text}>
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        {action && (
          <SmartLink href={action.href} className={styles.action}>
            {action.label}
            <Icon name="arrowRight" size={16} />
          </SmartLink>
        )}
      </div>
      {children}
    </section>
  );
}
