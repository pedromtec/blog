import { useState, type ComponentPropsWithoutRef } from "react";
import { cx } from "./cx";
import { Icon } from "./Icon";
import { Link } from "./Link";
import styles from "./YouTube.module.css";

function isPlaceholderYouTubeId(id: string): boolean {
  return /^(.)\1{10}$/.test(id);
}

export type YouTubeProps = {
  id?: string;
  title: string;
  channelHref?: string;
} & Omit<ComponentPropsWithoutRef<"iframe">, "id" | "src" | "title">;

const caption = "O texto do post vale sem o vídeo.";

export function YouTube({
  id,
  title,
  channelHref,
  className,
  ...props
}: YouTubeProps) {
  const [loaded, setLoaded] = useState(false);
  const usable = id !== undefined && !isPlaceholderYouTubeId(id);

  if (!usable) {
    return (
      <figure className={cx(styles.embed, className)}>
        <div className={styles.unavailable}>
          <p>O player não está disponível. {caption}</p>
          {channelHref ? (
            <Link href={channelHref} rel="me" icon="youtube">
              Canal no YouTube
            </Link>
          ) : null}
        </div>
      </figure>
    );
  }

  if (!loaded) {
    return (
      <figure className={cx(styles.embed, className)}>
        <button
          type="button"
          className={styles.facade}
          aria-label={`Carregar ${title}`}
          onClick={() => {
            setLoaded(true);
          }}
        >
          <span className={styles.facadeLabel}>
            <Icon name="play" />
            Carregar vídeo
          </span>
        </button>
        <figcaption className={styles.caption}>
          <span>{caption}</span>{" "}
          <a className={styles.skip} href="#texto">
            Pular o vídeo
          </a>
        </figcaption>
      </figure>
    );
  }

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
        Player do YouTube. {caption}{" "}
        <a className={styles.skip} href="#texto">
          Pular o vídeo
        </a>
      </figcaption>
    </figure>
  );
}
