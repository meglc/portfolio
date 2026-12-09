import type { ReactNode } from "react";
import type { Tone } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./Badge.module.css";

type BadgeProps = {
  tone?: Tone;
  children: ReactNode;
};

/** A small colored label, used for statuses like "In progress" or "Shipped". */
export function Badge({ tone = "neutral", children }: BadgeProps) {
  return <span className={cx(styles.badge, styles[tone])}>{children}</span>;
}
