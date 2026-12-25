import type { ReactNode } from "react";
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

export type TextProps = {
  as?: "p" | "span" | "h1" | "h2" | "h3" | "h4" | "strong";
  size?: keyof typeof sizeClass;
  tone?: keyof typeof toneClass;
  children: ReactNode;
};

export function Text({
  as: Tag = "p",
  size = "md",
  tone = "default",
  children,
}: TextProps) {
  return (
    <Tag className={`${styles.text} ${sizeClass[size]} ${toneClass[tone]}`}>
      {children}
    </Tag>
  );
}
