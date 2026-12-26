import type { PhrasingContent, Root } from "mdast";
import { visit } from "unist-util-visit";
import { ContentError } from "../parse.ts";

function phrasingText(nodes: readonly PhrasingContent[]): string {
  return nodes
    .map((node) => {
      if ("value" in node && typeof node.value === "string") {
        return node.value;
      }
      if ("children" in node) {
        return phrasingText(node.children);
      }
      return "";
    })
    .join("")
    .trim();
}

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

      const caption = phrasingText(previous.children);
      node.data = {
        ...node.data,
        hProperties: {
          ...(node.data as { hProperties?: Record<string, string> } | undefined)
            ?.hProperties,
          dataCaption: caption,
        },
      };
    });
  };
}
