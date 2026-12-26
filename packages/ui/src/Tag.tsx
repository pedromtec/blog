import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "./cx";
import { Link } from "./Link";
import styles from "./Tag.module.css";

export const tagTopics = [
  "frontend",
  "system-design",
  "ia",
  "computacao",
  "engenharia-de-software",
] as const;

export type TagTopic = (typeof tagTopics)[number];

export type TagProps = {
  href: string;
  current?: boolean;
  topic?: TagTopic;
  children: ReactNode;
} & Omit<
  ComponentPropsWithoutRef<"a">,
  "href" | "children" | "aria-current"
>;

export function Tag({
  href,
  current = false,
  topic,
  className,
  children,
  ...props
}: TagProps) {
  return (
    <Link
      href={href}
      className={cx(styles.tag, current && styles.current, className)}
      aria-current={current ? "page" : undefined}
      data-topic={topic}
      {...props}
    >
      {children}
    </Link>
  );
}
