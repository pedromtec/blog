import { useId, type ReactNode } from "react";
import { cx } from "./cx";
import { Link } from "./Link";
import { Text } from "./Text";
import styles from "./SeriesNav.module.css";

export type SeriesNavItem = {
  slug: string;
  title: string;
};

export type SeriesNavProps = {
  posts: readonly SeriesNavItem[];
  previous: SeriesNavItem | null;
  next: SeriesNavItem | null;
  currentSlug: string;
  className?: string;
};

function neighborLink(prefix: string, item: SeriesNavItem): ReactNode {
  return (
    <Link href={`/posts/${item.slug}`}>{`${prefix}: ${item.title}`}</Link>
  );
}

export function SeriesNav({
  posts,
  previous,
  next,
  currentSlug,
  className,
}: SeriesNavProps) {
  const headingId = useId();

  return (
    <nav className={cx(styles.nav, className)} aria-labelledby={headingId}>
      <Text as="h2" size="sm" id={headingId}>
        Nesta série
      </Text>
      <ol className={styles.index}>
        {posts.map((post) => (
          <li key={post.slug}>
            {post.slug === currentSlug ? (
              <span aria-current="page">{post.title}</span>
            ) : (
              <Link href={`/posts/${post.slug}`}>{post.title}</Link>
            )}
          </li>
        ))}
      </ol>
      {previous || next ? (
        <p className={styles.neighbors}>
          {previous ? neighborLink("Anterior", previous) : null}
          {next ? neighborLink("Próximo", next) : null}
        </p>
      ) : null}
    </nav>
  );
}
