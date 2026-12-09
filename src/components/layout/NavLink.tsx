"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { cx } from "@/lib/cx";
import styles from "./SiteHeader.module.css";

type NavLinkProps = { href: string; label: string };

/**
 * A header link that's highlighted when you're on its page (or a page under it,
 * so /projects/market-activity-prediction highlights "Projects").
 *
 * Next.js renders pages ahead of time, before it knows the current URL, so the
 * plain link in `fallback` is shown first and the highlighted one replaces it
 * in the browser.
 */
export function NavLink({ href, label }: NavLinkProps) {
  return (
    <Suspense
      fallback={
        <Link href={href} className={styles.navLink}>
          {label}
        </Link>
      }
    >
      <ActiveAwareLink href={href} label={label} />
    </Suspense>
  );
}

function ActiveAwareLink({ href, label }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={cx(styles.navLink, isActive && styles.active)}
      aria-current={isActive ? "page" : undefined}
    >
      {label}
    </Link>
  );
}
