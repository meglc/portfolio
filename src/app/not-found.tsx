import { ButtonLink } from "@/components/ui/Button";
import styles from "./not-found.module.css";

/** Shown for any URL that doesn't match a page. */
export default function NotFound() {
  return (
    <div className={`container ${styles.wrapper}`}>
      <p className={styles.code}>404</p>
      <h1>Page not found</h1>
      <p className={styles.text}>The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <ButtonLink href="/" icon="arrowRight">
        Back to home
      </ButtonLink>
    </div>
  );
}
