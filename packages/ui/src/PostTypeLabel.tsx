import type { ComponentPropsWithoutRef } from "react";
import { cx } from "./cx";
import { Icon, type IconName } from "./Icon";
import styles from "./PostTypeLabel.module.css";

export const postTypeLabels = {
  artigo: "Artigo",
  video: "Vídeo",
  nota: "Nota",
} as const;

export type PostTypeName = keyof typeof postTypeLabels;

const postTypeIcons: Record<PostTypeName, IconName> = {
  artigo: "article",
  video: "play",
  nota: "note",
};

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
      aria-label={`Tipo: ${postTypeLabels[type]}`}
    >
      <Icon name={postTypeIcons[type]} />
      {postTypeLabels[type]}
    </span>
  );
}
