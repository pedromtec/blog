import { Slot } from "radix-ui";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./Text.module.css";

const sizeClass = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
  xl: styles.xl,
} as const;

const toneClass = {
  default: styles.default,
  muted: styles.muted,
  accent: styles.accent,
} as const;

type TextTag = "p" | "span" | "h1" | "h2" | "h3" | "h4" | "strong";

export type TextProps = {
  as?: TextTag;
  asChild?: boolean;
  size?: keyof typeof sizeClass;
  tone?: keyof typeof toneClass;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"p">, "children">;

export function Text({
  as: Tag = "p",
  asChild = false,
  size = "md",
  tone = "default",
  className,
  children,
  ...props
}: TextProps) {
  const Comp = asChild ? Slot.Root : Tag;

  return (
    <Comp
      className={[styles.text, sizeClass[size], toneClass[tone], className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </Comp>
  );
}
