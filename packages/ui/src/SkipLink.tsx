import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./SkipLink.module.css";

export type SkipLinkProps = {
  href?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "children">;

export function SkipLink({
  href = "#conteudo",
  children = "Pular para o conteúdo",
  className,
  ...props
}: SkipLinkProps) {
  return (
    <a
      href={href}
      className={[styles.skip, className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </a>
  );
}
