import { useEffect, useId, useState, type ComponentPropsWithoutRef } from "react";
import styles from "./MermaidDiagram.module.css";

export type MermaidDiagramProps = ComponentPropsWithoutRef<"pre">;

function textOf(node: unknown): string {
  if (node == null || typeof node === "boolean") {
    return "";
  }
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(textOf).join("");
  }
  if (typeof node === "object" && node !== null && "props" in node) {
    return textOf((node as { props: { children?: unknown } }).props.children);
  }
  return "";
}

export function MermaidDiagram({ children, className, ...props }: MermaidDiagramProps) {
  const reactId = useId().replaceAll(":", "");
  const [svg, setSvg] = useState<string>();
  const code = textOf(children);

  useEffect(() => {
    let cancelled = false;

    void import("mermaid").then(async ({ default: mermaid }) => {
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: "neutral",
      });
      const rendered = await mermaid.render(`mermaid-${reactId}`, code);
      if (!cancelled) {
        setSvg(rendered.svg);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [code, reactId]);

  if (svg !== undefined) {
    return (
      <div
        className={[styles.diagram, className].filter(Boolean).join(" ")}
        role="img"
        aria-label="Diagrama"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    );
  }

  return (
    <pre className={[styles.fallback, className].filter(Boolean).join(" ")} {...props}>
      {children}
    </pre>
  );
}
