import { defaultPostsDirectory, loadPostsFromDirectory } from "./files.ts";

export const publishedPostsVirtualId = "virtual:blog-published-posts";

const resolvedId = `\0${publishedPostsVirtualId}`;

export function blogContentPlugin() {
  return {
    name: "blog-published-posts",
    resolveId(id: string) {
      if (id === publishedPostsVirtualId) {
        return resolvedId;
      }
    },
    load(id: string) {
      if (id !== resolvedId) {
        return;
      }

      const posts = loadPostsFromDirectory(defaultPostsDirectory()).filter(
        (post) => !post.draft,
      );

      return `export const bundledPosts = ${JSON.stringify(posts)};`;
    },
  };
}
