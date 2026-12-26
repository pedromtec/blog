import type { ComponentPropsWithoutRef } from "react";
import { cx } from "./cx";
import styles from "./YouTube.module.css";

export type YouTubeProps = {
  id: string;
  title: string;
} & Omit<ComponentPropsWithoutRef<"iframe">, "id" | "src" | "title">;

export function YouTube({ id, title, className, ...props }: YouTubeProps) {
  return (
    <figure className={cx(styles.embed, className)}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        {...props}
      />
      <figcaption className={styles.caption}>
        Player do YouTube. O texto do post vale sem o vídeo.
      </figcaption>
    </figure>
  );
}
