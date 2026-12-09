import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Card.module.css";

type CardProps = {
  children: ReactNode;
  /** If set, the whole card is a link to this page. */
  href?: string;
  className?: string;
};

/** A bordered box that groups related content. The base for every card on the site. */
export function Card({ children, href, className }: CardProps) {
  if (href) {
    return (
      <Link href={href} className={cx(styles.card, styles.interactive, className)}>
        {children}
      </Link>
    );
  }

  return <div className={cx(styles.card, className)}>{children}</div>;
}
