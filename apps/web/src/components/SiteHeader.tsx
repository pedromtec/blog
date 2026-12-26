import { absoluteUrl } from "@blog/content";
import { Link } from "@blog/ui";
import { siteUrl, youtubeUrl } from "#/lib/site";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        Pedro Soares
      </Link>
      <nav className={styles.nav} aria-label="Principal">
        <Link href="/">Início</Link>
        <Link href="/about">Sobre</Link>
        <Link href={youtubeUrl} rel="me">
          YouTube
        </Link>
        <Link href={absoluteUrl(siteUrl, "/rss.xml")}>RSS</Link>
      </nav>
    </header>
  );
}
