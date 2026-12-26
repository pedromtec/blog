import { Link } from "@blog/ui";
import { youtubeUrl } from "#/lib/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Link href="/rss.xml" type="application/rss+xml">
        RSS
      </Link>
      <Link href={youtubeUrl} rel="me">
        YouTube
      </Link>
    </footer>
  );
}
