import { Link } from "@blog/ui";
import { youtubeUrl } from "#/lib/site";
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
        <Link href="/rss.xml" type="application/rss+xml">
          RSS
        </Link>
      </nav>
    </header>
  );
}
