import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cx } from "./cx";
import { Icon, type IconName } from "./Icon";
import styles from "./Callout.module.css";

export const calloutLabels = {
  note: "Observação",
  warning: "Atenção",
} as const;

export type CalloutKind = keyof typeof calloutLabels;

const calloutIcons: Record<CalloutKind, IconName> = {
  note: "info",
  warning: "warning",
};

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
  const labelId = useId();

  return (
    <aside
      className={cx(styles.callout, styles[kind], className)}
      {...props}
      aria-labelledby={labelId}
    >
      <p className={styles.label} id={labelId}>
        <Icon name={calloutIcons[kind]} data-testid="callout-icon" />
        {calloutLabels[kind]}
      </p>
      <div className={styles.body}>{children}</div>
    </aside>
  );
}
