import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "./cx";
import styles from "./Callout.module.css";

export const calloutLabels = {
  note: "Nota",
  warning: "Atenção",
} as const;

export type CalloutKind = keyof typeof calloutLabels;

export type CalloutProps = {
  kind?: CalloutKind;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"aside">, "children">;

export function Callout({
  kind = "note",
  className,
  children,
  ...props
}: CalloutProps) {
  return (
    <aside
      className={cx(styles.callout, styles[kind], className)}
      {...props}
    >
      <strong className={styles.label}>{calloutLabels[kind]}</strong>
      <div className={styles.body}>{children}</div>
    </aside>
  );
}
