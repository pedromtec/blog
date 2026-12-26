import { publishedMdx } from "virtual:blog-published-mdx";

export function getPostContent(slug: string) {
  return publishedMdx[slug];
}
