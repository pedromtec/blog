import type { Root } from "mdast";
import { visit } from "unist-util-visit";
import { ContentError } from "../parse.ts";
import type {} from "mdast-util-directive";

const calloutKinds = ["note", "warning"] as const;

type CalloutKind = (typeof calloutKinds)[number];

function isCalloutKind(name: string): name is CalloutKind {
  return (calloutKinds as readonly string[]).includes(name);
}

export function remarkCallouts() {
  return (tree: Root) => {
    visit(tree, (node) => {
      if (node.type !== "containerDirective") {
        return;
      }

      if (!isCalloutKind(node.name)) {
        throw new ContentError(
          `Unknown directive "${node.name}". Use :::note or :::warning.`,
        );
      }

      node.data = {
        ...node.data,
        hName: "aside",
        hProperties: { "data-callout": node.name },
      } as typeof node.data & {
        hName: string;
        hProperties: { "data-callout": CalloutKind };
      };
    });
  };
}
