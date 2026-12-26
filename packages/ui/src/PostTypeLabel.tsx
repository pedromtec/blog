import type { ComponentPropsWithoutRef } from "react";
import { cx } from "./cx";
import styles from "./PostTypeLabel.module.css";

export const postTypeLabels = {
  artigo: "Artigo",
  video: "Vídeo",
  nota: "Nota",
} as const;

export type PostTypeName = keyof typeof postTypeLabels;

export type PostTypeLabelProps = {
  type: PostTypeName;
} & Omit<ComponentPropsWithoutRef<"span">, "children">;

export function PostTypeLabel({
  type,
  className,
  ...props
}: PostTypeLabelProps) {
  return (
    <span
      className={cx(styles.label, className)}
      {...props}
    >
      {postTypeLabels[type]}
    </span>
  );
}
