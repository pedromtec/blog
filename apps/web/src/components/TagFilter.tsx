import { topicLabel } from "@blog/content";
import { Tag, tagTopics, type TagTopic } from "@blog/ui";
import { withBase } from "#/lib/publicPath";
import styles from "./TagFilter.module.css";

type TagFilterProps = {
  tags: readonly string[];
  current?: string;
};

function asTopic(tag: string): TagTopic | undefined {
  return tagTopics.find((topic) => topic === tag);
}

export function TagFilter({ tags, current }: TagFilterProps) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <nav className={styles.nav} aria-label="Filtrar por assunto">
      <ul className={styles.list}>
        <li>
          <Tag href={withBase("/")} current={current === undefined}>
            Todos
          </Tag>
        </li>
        {tags.map((tag) => (
          <li key={tag}>
            <Tag
              href={withBase(`/tags/${tag}`)}
              topic={asTopic(tag)}
              current={current === tag}
            >
              {topicLabel(tag)}
            </Tag>
          </li>
        ))}
      </ul>
    </nav>
  );
}
