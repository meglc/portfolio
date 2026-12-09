import Link from "next/link";
import { navigation, site } from "@/content/site";
import { cx } from "@/lib/cx";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { NavLink } from "./NavLink";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./SiteHeader.module.css";

const initials = site.name
  .split(" ")
  .map((word) => word[0])
  .join("");

/** The bar at the top of every page. Nav links come from src/content/site.ts. */
export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={cx("container", styles.inner)}>
        <Link href="/" className={styles.brand}>
          <span className={styles.monogram} aria-hidden="true">
            {initials}
          </span>
          <span className={styles.brandName}>{site.name}</span>
        </Link>

        <nav aria-label="Main" className={styles.nav}>
          <ul role="list" className={styles.navList}>
            {navigation.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} label={item.label} />
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <SocialLinks className={styles.socials} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
