import { Link, PostTypeLabel, SeriesNav, Text, YouTube } from "@blog/ui";
import { createFileRoute } from "@tanstack/react-router";
import { createElement } from "react";
import { MdxContent } from "#/components/MdxContent";
import { formatDate } from "#/lib/formatDate";
import { pageHead } from "#/lib/pageHead";
import { getPostContent } from "#/lib/postContent";
import { loadPublishedPost } from "#/lib/publicContent";
import styles from "./slug.module.css";

export const Route = createFileRoute("/posts/$slug")({
  loader: ({ params }) => loadPublishedPost(params.slug),
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {};
    }

    return pageHead({
      title: loaderData.post.title,
      description: loaderData.post.description,
      path: `/posts/${loaderData.post.slug}`,
      type: "article",
    });
  },
  component: PostPage,
});

function PostPage() {
  const { post, series } = Route.useLoaderData();
  const Content = getPostContent(post.slug);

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
      {post.youtube ? (
        <YouTube id={post.youtube} title={`Vídeo: ${post.title}`} />
      ) : null}
      {post.tags.length > 0 ? (
        <ul className={styles.tags} aria-label="Tags">
          {post.tags.map((tag) => (
            <li key={tag}>
              <Link href={`/tags/${tag}`}>{tag}</Link>
            </li>
          ))}
        </ul>
      ) : null}
      {Content ? <MdxContent>{createElement(Content)}</MdxContent> : null}
      {series ? (
        <SeriesNav
          posts={series.posts}
          previous={series.previous}
          next={series.next}
          currentSlug={post.slug}
        />
      ) : null}
    </>
  );
}
