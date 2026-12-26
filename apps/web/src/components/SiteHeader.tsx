import { Link } from "@blog/ui";
import styles from "./SiteHeader.module.css";

const youtubeUrl = "https://www.youtube.com/@pedrossoares";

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
      </nav>
    </header>
  );
}
