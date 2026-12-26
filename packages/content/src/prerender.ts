import { defaultPostsDirectory, loadCatalogFromDirectory } from "./files.ts";
import { topicSlugs } from "./schema.ts";
import type { PostSummary } from "./types.ts";

export type PrerenderPage = {
  path: string;
};

export function prerenderParams(
  posts: readonly Pick<PostSummary, "slug" | "tags">[],
): PrerenderPage[] {
  return [
    ...posts.map((post) => ({ path: `/posts/${post.slug}` })),
    ...topicSlugs.map((tag) => ({ path: `/tags/${tag}` })),
  ];
}

export function loadPrerenderParams(
  directory = defaultPostsDirectory(),
): PrerenderPage[] {
  return prerenderParams(loadCatalogFromDirectory(directory).listPublishedPosts());
}
