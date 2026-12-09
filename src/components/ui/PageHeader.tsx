import type { ReactNode } from "react";
import styles from "./PageHeader.module.css";

type PageHeaderProps = {
  /** Small label above the title. */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Extra content under the description, e.g. buttons. */
  children?: ReactNode;
};

/** The title block at the top of every page except Home. */
export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <header className={styles.header}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h1 className={styles.title}>{title}</h1>
      {description && <p className={styles.description}>{description}</p>}
      {children}
    </header>
  );
}
