import { topicLabel } from "@blog/content";
import { Link, Text } from "@blog/ui";
import { createFileRoute } from "@tanstack/react-router";
import { PostFeed } from "#/components/PostFeed";
import { TagFilter } from "#/components/TagFilter";
import { pageHead } from "#/lib/pageHead";
import { withBase } from "#/lib/publicPath";
import { loadPublishedTag } from "#/lib/publicContent";

export const Route = createFileRoute("/tags/$tag")({
  loader: ({ params }) => loadPublishedTag(params.tag),
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {};
    }

    return pageHead({
      title: topicLabel(loaderData.tag),
      description: `Posts publicados com a tag ${topicLabel(loaderData.tag)}.`,
      path: `/tags/${loaderData.tag}`,
    });
  },
  notFoundComponent: TagNotFound,
  component: TagPage,
});

function TagNotFound() {
  return (
    <>
      <Text as="h1" size="xl">
        Tag não encontrada
      </Text>
      <Text>Não há posts com essa tag.</Text>
      <Link href={withBase("/")}>Todos os posts</Link>
    </>
  );
}

function TagPage() {
  const { tag, posts, tags } = Route.useLoaderData();

  return (
    <>
      <Text as="h1" size="xl">
        {topicLabel(tag)}
      </Text>
      <TagFilter tags={tags} current={tag} />
      {posts.length === 0 ? (
        <>
          <Text tone="muted">Ainda não há posts neste assunto.</Text>
          <Link href={withBase("/")}>Ver todos os posts</Link>
        </>
      ) : (
        <PostFeed posts={posts} />
      )}
    </>
  );
}
