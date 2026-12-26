import { Link, PostTypeLabel, Text } from "@blog/ui";
import type { PostSummary } from "@blog/content";
import { formatDate } from "#/lib/formatDate";
import styles from "./PostFeed.module.css";

type PostFeedProps = {
  posts: readonly PostSummary[];
};

export function PostFeed({ posts }: PostFeedProps) {
  if (posts.length === 0) {
    return <Text tone="muted">Nenhum post publicado.</Text>;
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
            <Link href={`/posts/${post.slug}`}>{post.title}</Link>
          </Text>
          <Text>{post.description}</Text>
        </li>
      ))}
    </ol>
  );
}
