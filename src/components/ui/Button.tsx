import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Icon, type IconName } from "./Icons";
import { SmartLink } from "./SmartLink";
import styles from "./Button.module.css";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  /** Optional icon shown after the text. */
  icon?: IconName;
};

/** A link styled as a button. Works for internal pages, external sites, email and files. */
export function ButtonLink({ href, children, variant = "primary", icon }: ButtonLinkProps) {
  return (
    <SmartLink href={href} className={cx(styles.button, styles[variant])}>
      {children}
      {icon && <Icon name={icon} size={16} className={styles.icon} />}
    </SmartLink>
  );
}
