import { absoluteUrl } from "@blog/content";
import { Link } from "@blog/ui";
import { siteUrl, youtubeUrl } from "#/lib/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Link href={absoluteUrl(siteUrl, "/rss.xml")}>RSS</Link>
      <Link href={youtubeUrl} rel="me">
        YouTube
      </Link>
    </footer>
  );
}
