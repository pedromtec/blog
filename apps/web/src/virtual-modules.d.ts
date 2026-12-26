declare module "virtual:blog-published-posts" {
  import type { Post } from "@blog/content";

  export const bundledPosts: Post[];
}

declare module "virtual:blog-published-mdx" {
  import type { ComponentType } from "react";

  export const publishedMdx: Record<string, ComponentType>;
}

declare module "*.mdx" {
  import type { ComponentType } from "react";

  const content: ComponentType;
  export default content;
}
