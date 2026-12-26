import { Text } from "@blog/ui";
import { createFileRoute } from "@tanstack/react-router";
import { listPublishedPosts } from "@blog/content";
import { PostFeed } from "#/components/PostFeed";

export const Route = createFileRoute("/")({
  loader: () => ({ posts: listPublishedPosts() }),
  component: Home,
});

function Home() {
  const { posts } = Route.useLoaderData();

  return (
    <>
      <Text as="h1" size="xl">
        Pedro Soares
      </Text>
      <Text tone="muted">
        Artigos, resumos das aulas e notas auxiliares. O texto vale sozinho.
      </Text>
      <PostFeed posts={posts} />
    </>
  );
}
