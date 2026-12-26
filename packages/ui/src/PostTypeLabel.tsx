import type { ComponentPropsWithoutRef } from "react";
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
      className={[styles.label, className].filter(Boolean).join(" ")}
      {...props}
    >
      {postTypeLabels[type]}
    </span>
  );
}
