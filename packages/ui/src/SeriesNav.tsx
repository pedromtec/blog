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
  postHref?: (slug: string) => string;
  className?: string;
};

function defaultPostHref(slug: string) {
  return `/posts/${slug}`;
}

function neighborLink(
  prefix: string,
  item: SeriesNavItem,
  postHref: (slug: string) => string,
): ReactNode {
  return (
    <Link href={postHref(item.slug)}>{`${prefix}: ${item.title}`}</Link>
  );
}

export function SeriesNav({
  posts,
  previous,
  next,
  currentSlug,
  postHref = defaultPostHref,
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
              <Link href={postHref(post.slug)}>{post.title}</Link>
            )}
          </li>
        ))}
      </ol>
      {previous || next ? (
        <p className={styles.neighbors}>
          {previous ? neighborLink("Anterior", previous, postHref) : null}
          {next ? neighborLink("Próximo", next, postHref) : null}
        </p>
      ) : null}
    </nav>
  );
}
