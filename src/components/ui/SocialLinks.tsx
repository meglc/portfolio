import { socialLinks } from "@/content/site";
import { cx } from "@/lib/cx";
import { Icon } from "./Icons";
import { SmartLink } from "./SmartLink";
import styles from "./SocialLinks.module.css";

/** Icon links to GitHub, LinkedIn and email. Edit the list in src/content/site.ts. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul role="list" className={cx(styles.list, className)}>
      {socialLinks.map((link) => (
        <li key={link.label}>
          <SmartLink href={link.href} className={styles.link} aria-label={link.label} title={link.label}>
            <Icon name={link.icon} />
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
