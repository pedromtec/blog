import type { Root } from "mdast";
import { visit } from "unist-util-visit";
import { ContentError } from "../parse.ts";

export function remarkMermaidCaption() {
  return (tree: Root) => {
    visit(tree, "code", (node, index, parent) => {
      if (node.lang !== "mermaid" || parent == null || index == null) {
        return;
      }

      const previous = parent.children[index - 1];
      if (previous?.type !== "paragraph") {
        throw new ContentError(
          "Mermaid diagrams need a text description in the previous paragraph",
        );
      }
    });
  };
}
