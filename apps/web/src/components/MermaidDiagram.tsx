import { useEffect, useId, useState, type ComponentPropsWithoutRef } from "react";
import styles from "./MermaidDiagram.module.css";

export type MermaidDiagramProps = ComponentPropsWithoutRef<"pre"> & {
  "data-caption"?: string;
};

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

function isDarkScheme(): boolean {
  const theme = document.documentElement.dataset.theme;
  if (theme === "dark") {
    return true;
  }
  if (theme === "light") {
    return false;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function withReadableSize(svg: string): string {
  return svg.replace(/<svg\b([^>]*)>/, (full, attrs: string) => {
    const viewBox = /viewBox="([^"]+)"/.exec(attrs)?.[1];
    const width = viewBox?.trim().split(/\s+/)[2];
    if (width === undefined || width.length === 0) {
      return full;
    }

    const next = attrs.replace(/\swidth="[^"]*"/, "");
    return `<svg${next} width="${width}">`;
  });
}

function mermaidTheme() {
  const styles = getComputedStyle(document.documentElement);
  const background = styles.getPropertyValue("--color-bg").trim() || "#f4f4f1";
  const foreground = styles.getPropertyValue("--color-text").trim() || "#1a1b1e";
  const border = styles.getPropertyValue("--color-border").trim() || "#d4d5d1";
  const accent = styles.getPropertyValue("--color-accent").trim() || "#0b6b5b";

  return {
    background,
    primaryColor: background,
    primaryTextColor: foreground,
    primaryBorderColor: border,
    lineColor: foreground,
    secondaryColor: border,
    tertiaryColor: background,
    clusterBkg: background,
    clusterBorder: border,
    edgeLabelBackground: background,
    nodeTextColor: foreground,
    mainBkg: background,
    nodeBorder: accent,
  };
}

export function MermaidDiagram({
  children,
  className,
  "data-caption": caption,
  ...props
}: MermaidDiagramProps) {
  const reactId = useId().replaceAll(":", "");
  const [svg, setSvg] = useState<string>();
  const [dark, setDark] = useState(false);
  const code = textOf(children);
  const label = caption ? `Diagrama: ${caption}` : "Diagrama";

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      setDark(isDarkScheme());
    };
    sync();
    media.addEventListener("change", sync);
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      media.removeEventListener("change", sync);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    void import("mermaid").then(async ({ default: mermaid }) => {
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: dark ? "dark" : "neutral",
        themeVariables: mermaidTheme(),
      });
      const rendered = await mermaid.render(`mermaid-${reactId}`, code);
      if (!cancelled) {
        setSvg(withReadableSize(rendered.svg));
      }
    });

    return () => {
      cancelled = true;
    };
  }, [code, dark, reactId]);

  if (svg !== undefined) {
    return (
      <div
        className={[styles.diagram, className].filter(Boolean).join(" ")}
        role="img"
        aria-label={label}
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
