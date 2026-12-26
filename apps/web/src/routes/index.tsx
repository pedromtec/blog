import { Text } from "@blog/ui";
import { createFileRoute } from "@tanstack/react-router";
import { PostFeed } from "#/components/PostFeed";
import { loadPublishedFeed } from "#/lib/publicContent";

export const Route = createFileRoute("/")({
  loader: () => loadPublishedFeed(),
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
