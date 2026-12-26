import { labelFromSlug, topicLabel, type PostSummary } from "@blog/content";
import { Link, PostTypeLabel, Tag, tagTopics, Text } from "@blog/ui";
import { formatDate } from "#/lib/formatDate";
import { withBase } from "#/lib/publicPath";
import styles from "./PostFeed.module.css";

type PostFeedProps = {
  posts: readonly PostSummary[];
};

export function PostFeed({ posts }: PostFeedProps) {
  if (posts.length === 0) {
    return (
      <>
        <Text tone="muted">Ainda não há posts publicados.</Text>
        <Link href={withBase("/about")}>Sobre o blog</Link>
      </>
    );
  }

  return (
    <ol className={styles.list}>
      {posts.map((post) => (
        <li key={post.slug} className={styles.item}>
          <div className={styles.meta}>
            <PostTypeLabel type={post.type} />
            <Text as="span" size="sm" tone="muted">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </Text>
          </div>
          <Text as="h2" size="lg">
            <Link href={withBase(`/posts/${post.slug}`)} quiet className={styles.title}>
              {post.title}
            </Link>
          </Text>
          <Text>{post.description}</Text>
          {post.series ? (
            <Text size="sm" tone="muted">
              Série: {labelFromSlug(post.series)}
            </Text>
          ) : null}
          {post.tags.length > 0 ? (
            <ul className={styles.tags} aria-label="Assuntos">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Tag
                    href={withBase(`/tags/${tag}`)}
                    topic={tagTopics.find((topic) => topic === tag)}
                  >
                    {topicLabel(tag)}
                  </Tag>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
