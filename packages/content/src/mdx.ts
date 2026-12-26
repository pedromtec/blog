import remarkDirective from "remark-directive";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { rehypeFootnotesPt } from "./mdx/rehypeFootnotesPt.ts";
import { remarkCallouts } from "./mdx/remarkCallouts.ts";
import { remarkImageAlt } from "./mdx/remarkImageAlt.ts";
import { remarkMermaidCaption } from "./mdx/remarkMermaidCaption.ts";

export function remarkBlogPlugins() {
  return [
    remarkFrontmatter,
    remarkGfm,
    remarkDirective,
    remarkMath,
    remarkCallouts,
    remarkMermaidCaption,
    remarkImageAlt,
  ];
}

export function rehypeBlogPlugins() {
  return [rehypeFootnotesPt];
}

export { rehypeFootnotesPt } from "./mdx/rehypeFootnotesPt.ts";
export { remarkCallouts } from "./mdx/remarkCallouts.ts";
export { remarkImageAlt } from "./mdx/remarkImageAlt.ts";
export { remarkMermaidCaption } from "./mdx/remarkMermaidCaption.ts";
