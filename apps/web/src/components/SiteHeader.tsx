import { Link, ReadingFrame } from "@blog/ui";
import { SiteThemeToggle } from "./SiteThemeToggle";
import styles from "./SiteHeader.module.css";

type SiteHeaderProps = {
  pathname?: string;
};

export function SiteHeader({ pathname = "/" }: SiteHeaderProps) {
  const onHome = pathname === "/";
  const onAbout = pathname === "/about";

  return (
    <ReadingFrame as="header" className={styles.header}>
      <Link
        href="/"
        className={styles.brand}
        aria-current={onHome ? "page" : undefined}
      >
        Pedro Soares
      </Link>
      <nav className={styles.nav} aria-label="Principal">
        <Link href="/about" aria-current={onAbout ? "page" : undefined}>
          Sobre
        </Link>
      </nav>
      <SiteThemeToggle className={styles.theme} />
    </ReadingFrame>
  );
}
