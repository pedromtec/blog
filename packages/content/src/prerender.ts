import { defaultPostsDirectory, loadCatalogFromDirectory } from "./files.ts";
import type { PostSummary } from "./types.ts";

export type PrerenderPage = {
  path: string;
};

export function prerenderParams(
  posts: readonly Pick<PostSummary, "slug" | "tags">[],
): PrerenderPage[] {
  const tags = [...new Set(posts.flatMap((post) => post.tags))].toSorted((left, right) =>
    left.localeCompare(right),
  );

  return [
    ...posts.map((post) => ({ path: `/posts/${post.slug}` })),
    ...tags.map((tag) => ({ path: `/tags/${tag}` })),
  ];
}

export function loadPrerenderParams(
  directory = defaultPostsDirectory(),
): PrerenderPage[] {
  return prerenderParams(loadCatalogFromDirectory(directory).listPublishedPosts());
}
