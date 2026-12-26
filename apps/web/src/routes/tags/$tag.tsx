import { Text } from "@blog/ui";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { listPostsByTag } from "@blog/content";
import { PostFeed } from "#/components/PostFeed";

export const Route = createFileRoute("/tags/$tag")({
  loader: ({ params }) => {
    const posts = listPostsByTag(params.tag);
    if (posts.length === 0) {
      throw notFound();
    }
    return { tag: params.tag, posts };
  },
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
