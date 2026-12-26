declare module "virtual:blog-published-posts" {
  import type { Post } from "./types";

  export const bundledPosts: Post[];
}
