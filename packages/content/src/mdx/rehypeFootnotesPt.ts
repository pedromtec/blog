import { visit } from "unist-util-visit";

type HastText = {
  type: "text";
  value: string;
};

type HastElement = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: Array<HastText | HastElement>;
};

function firstText(node: HastElement): HastText | undefined {
  return node.children?.find(
    (child): child is HastText => child.type === "text",
  );
}

function stripSrOnly(properties: Record<string, unknown>) {
  const className = properties.className;
  if (Array.isArray(className)) {
    const next = className.filter((name) => name !== "sr-only");
    if (next.length === 0) {
      delete properties.className;
      return;
    }
    properties.className = next;
    return;
  }
  if (typeof className === "string") {
    const next = className
      .split(/\s+/)
      .filter((name) => name !== "sr-only")
      .join(" ");
    if (next === "") {
      delete properties.className;
      return;
    }
    properties.className = next;
  }
}

export function rehypeFootnotesPt() {
  return (tree: HastElement) => {
    visit(tree, "element", (node: HastElement) => {
      if (node.tagName === "h2") {
        const text = firstText(node);
        const isFootnotes =
          text?.value === "Footnotes" ||
          node.properties?.id === "footnote-label";
        if (isFootnotes && text) {
          text.value = "Notas de rodapé";
        }
        if (isFootnotes && node.properties) {
          stripSrOnly(node.properties);
        }
        return;
      }

      if (node.tagName !== "a" || node.properties == null) {
        return;
      }

      const backref =
        node.properties.dataFootnoteBackref ??
        node.properties["data-footnote-backref"];
      if (backref == null) {
        return;
      }

      const label = node.properties.ariaLabel ?? node.properties["aria-label"];
      if (typeof label === "string") {
        const translated = label.replace(
          "Back to reference",
          "Voltar à referência",
        );
        node.properties.ariaLabel = translated;
        node.properties["aria-label"] = translated;
      }
    });
  };
}
