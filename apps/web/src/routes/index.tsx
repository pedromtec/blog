import { Text } from "@blog/ui";
import { createFileRoute } from "@tanstack/react-router";
import { PostFeed } from "#/components/PostFeed";
import { pageHead } from "#/lib/pageHead";
import { loadPublishedFeed } from "#/lib/publicContent";
import { siteDescription, siteName } from "#/lib/site";

export const Route = createFileRoute("/")({
  loader: () => loadPublishedFeed(),
  head: () =>
    pageHead({
      title: siteName,
      description: siteDescription,
      path: "/",
    }),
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
