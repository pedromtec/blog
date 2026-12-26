import { Text } from "@blog/ui";
import { createFileRoute } from "@tanstack/react-router";
import { PostFeed } from "#/components/PostFeed";
import { loadPublishedTag } from "#/lib/publicContent";

export const Route = createFileRoute("/tags/$tag")({
  loader: ({ params }) => loadPublishedTag(params.tag),
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {};
    }

    return {
      meta: [{ title: `${loaderData.tag} · Pedro Soares` }],
    };
  },
  component: TagPage,
});

function TagPage() {
  const { tag, posts } = Route.useLoaderData();

  return (
    <>
      <Text as="span" size="sm" tone="muted">
        Tag
      </Text>
      <Text as="h1" size="xl">
        {tag}
      </Text>
      <PostFeed posts={posts} />
    </>
  );
}
