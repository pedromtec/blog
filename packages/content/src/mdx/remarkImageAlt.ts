import type { Root } from "mdast";
import { visit } from "unist-util-visit";
import { ContentError } from "../parse.ts";

export function remarkImageAlt() {
  return (tree: Root) => {
    visit(tree, "image", (node) => {
      if (node.alt == null || node.alt.trim() === "") {
        throw new ContentError(
          `Image "${node.url}" is missing alt text`,
        );
      }
    });
  };
}
