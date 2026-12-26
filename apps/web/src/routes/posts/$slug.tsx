import { labelFromSlug, topicLabel } from "@blog/content";
import { PostTypeLabel, SeriesNav, Tag, tagTopics, Text, YouTube } from "@blog/ui";
import { createFileRoute } from "@tanstack/react-router";
import { createElement } from "react";
import { MdxContent } from "#/components/MdxContent";
import { formatDate } from "#/lib/formatDate";
import { pageHead } from "#/lib/pageHead";
import { getPostContent } from "#/lib/postContent";
import { withBase } from "#/lib/publicPath";
import { loadPublishedPost } from "#/lib/publicContent";
import { youtubeUrl } from "#/lib/site";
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
  const seriesIndex =
    series !== undefined
      ? series.posts.findIndex((entry) => entry.slug === post.slug) + 1
      : 0;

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
      {series ? (
        <Text size="sm" tone="muted">
          Série: {labelFromSlug(series.series)} · {seriesIndex} de{" "}
          {series.posts.length}
        </Text>
      ) : null}
      {post.type === "video" ? (
        <YouTube
          id={post.youtube}
          title={`Vídeo: ${post.title}`}
          channelHref={youtubeUrl}
        />
      ) : null}
      {Content ? <MdxContent>{createElement(Content)}</MdxContent> : null}
      {post.tags.length > 0 ? (
        <nav className={styles.topics} aria-labelledby="assuntos">
          <Text as="h2" size="sm" id="assuntos">
            Assuntos
          </Text>
          <ul className={styles.tags}>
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
        </nav>
      ) : null}
      {series ? (
        <SeriesNav
          posts={series.posts}
          previous={series.previous}
          next={series.next}
          currentSlug={post.slug}
          postHref={(slug) => withBase(`/posts/${slug}`)}
        />
      ) : null}
    </>
  );
}
