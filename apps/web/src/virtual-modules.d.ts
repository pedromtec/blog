declare module "virtual:blog-published-posts" {
  import type { Post } from "@blog/content";

  export const bundledPosts: Post[];
}
