import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "./cx";
import styles from "./ReadingFrame.module.css";

const frameTags = {
  div: "div",
  header: "header",
  main: "main",
  footer: "footer",
} as const;

type FrameTag = keyof typeof frameTags;

export type ReadingFrameProps = {
  as?: FrameTag;
  wide?: boolean;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"div">, "children">;

export function ReadingFrame({
  as = "div",
  wide = false,
  className,
  children,
  ...props
}: ReadingFrameProps) {
  const Tag = frameTags[as];

  return (
    <Tag className={cx(styles.frame, wide && styles.wide, className)} {...props}>
      {children}
    </Tag>
  );
}
