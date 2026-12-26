import { Link, PostTypeLabel, Prose, Text } from "@blog/ui";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { getPost } from "@blog/content";
import { formatDate } from "#/lib/formatDate";
import styles from "./slug.module.css";

export const Route = createFileRoute("/posts/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) {
      throw notFound();
    }
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {};
    }

    return {
      meta: [
        { title: `${loaderData.post.title} · Pedro Soares` },
        { name: "description", content: loaderData.post.description },
      ],
    };
  },
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();

  return (
    <>
      <div className={styles.meta}>
        <PostTypeLabel type={post.type} />
        <Text as="span" size="sm" tone="muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </Text>
      </div>
      <Text as="h1" size="xl">
        {post.title}
      </Text>
      <Text>{post.description}</Text>
      {post.tags.length > 0 ? (
        <ul className={styles.tags} aria-label="Tags">
          {post.tags.map((tag) => (
            <li key={tag}>
              <Link href={`/tags/${tag}`}>{tag}</Link>
            </li>
          ))}
        </ul>
      ) : null}
      <Prose>{post.body}</Prose>
    </>
  );
}
