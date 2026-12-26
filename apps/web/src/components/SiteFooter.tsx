import { Link, ReadingFrame } from "@blog/ui";
import { youtubeUrl } from "#/lib/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <ReadingFrame as="footer" className={styles.footer}>
      <Link href="/about">Sobre</Link>
      <Link href="/rss.xml" type="application/rss+xml" icon="rss">
        RSS
      </Link>
      <Link href={youtubeUrl} rel="me" icon="youtube">
        YouTube
      </Link>
    </ReadingFrame>
  );
}
