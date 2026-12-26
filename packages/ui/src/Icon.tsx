import type { LucideIcon, LucideProps } from "lucide-react";
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Info,
  Monitor,
  Moon,
  Play,
  Rss,
  StickyNote,
  Sun,
  TriangleExclamationPoint,
  TvMinimalPlay,
} from "lucide-react";
import { cx } from "./cx";
import styles from "./Icon.module.css";

export const iconNames = [
  "sun",
  "moon",
  "system",
  "article",
  "play",
  "note",
  "copy",
  "check",
  "rss",
  "youtube",
  "external",
  "info",
  "warning",
] as const;

export type IconName = (typeof iconNames)[number];

export type IconProps = {
  name: IconName;
} & Omit<LucideProps, "children">;

const marks: Record<IconName, LucideIcon> = {
  sun: Sun,
  moon: Moon,
  system: Monitor,
  article: FileText,
  play: Play,
  note: StickyNote,
  copy: Copy,
  check: Check,
  rss: Rss,
  youtube: TvMinimalPlay,
  external: ExternalLink,
  info: Info,
  warning: TriangleExclamationPoint,
};

export function Icon({ name, className, ...props }: IconProps) {
  const Mark = marks[name];

  return (
    <Mark
      className={cx(styles.icon, className)}
      aria-hidden="true"
      focusable="false"
      data-icon={name}
      strokeWidth={1.75}
      {...props}
    />
  );
}
