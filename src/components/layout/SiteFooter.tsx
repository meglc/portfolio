import Link from "next/link";
import { navigation, site } from "@/content/site";
import { cx } from "@/lib/cx";
import { SocialLinks } from "@/components/ui/SocialLinks";
import styles from "./SiteFooter.module.css";

/** The footer at the bottom of every page. */
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={cx("container", styles.inner)}>
        <div className={styles.about}>
          <p className={styles.name}>{site.name}</p>
          <p className={styles.role}>{site.role}</p>
        </div>

        <nav aria-label="Footer">
          <ul role="list" className={styles.links}>
            <li>
              <Link href="/">Home</Link>
            </li>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinks />
      </div>

      <div className="container">
        <p className={styles.bottom}>© {site.name}. Built with Next.js.</p>
      </div>
    </footer>
  );
}
