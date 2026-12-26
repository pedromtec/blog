import { MDXProvider } from "@mdx-js/react";
import { Callout, CodeBlock, Link, Prose } from "@blog/ui";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { withBase } from "#/lib/publicPath";
import { MermaidDiagram } from "./MermaidDiagram";

type MdxPreProps = ComponentPropsWithoutRef<"pre"> & {
  "data-language"?: string;
  "data-caption"?: string;
};

type MdxAsideProps = ComponentPropsWithoutRef<"aside"> & {
  "data-callout"?: string;
};

function MdxPre({
  "data-language": language,
  "data-caption": caption,
  ...props
}: MdxPreProps) {
  if (language === "mermaid") {
    return (
      <MermaidDiagram
        data-language={language}
        data-caption={caption}
        {...props}
      />
    );
  }

  return (
    <CodeBlock>
      <pre data-language={language} {...props} />
    </CodeBlock>
  );
}

function MdxAside({ "data-callout": callout, ...props }: MdxAsideProps) {
  if (callout === "note" || callout === "warning") {
    return <Callout kind={callout}>{props.children}</Callout>;
  }

  return <aside data-callout={callout} {...props} />;
}

function MdxAnchor({ href, children, ...props }: ComponentPropsWithoutRef<"a">) {
  return (
    <Link href={withBase(href ?? "#")} {...props}>
      {children}
    </Link>
  );
}

const components = {
  a: MdxAnchor,
  aside: MdxAside,
  pre: MdxPre,
};

export function MdxContent({ children }: { children: ReactNode }) {
  return (
    <Prose id="texto">
      <MDXProvider components={components}>{children}</MDXProvider>
    </Prose>
  );
}
