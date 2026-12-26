import {
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cx } from "./cx";
import styles from "./CodeBlock.module.css";

export type CodeBlockProps = {
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"div">, "children">;

function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") {
    return "";
  }
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(textOf).join("");
  }
  if (typeof node === "object" && "props" in node) {
    const props = node.props as { children?: ReactNode };
    return textOf(props.children);
  }
  return "";
}

export function CodeBlock({ className, children, ...props }: CodeBlockProps) {
  const statusId = useId();
  const [copied, setCopied] = useState(false);
  const code = textOf(children);

  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
  }

  return (
    <div className={cx(styles.block, className)} {...props}>
      <button type="button" className={styles.copy} onClick={copy}>
        Copiar código
      </button>
      {children}
      <p id={statusId} role="status" className={styles.status} aria-live="polite">
        {copied ? "Código copiado" : ""}
      </p>
    </div>
  );
}
