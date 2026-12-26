import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "./cx";
import styles from "./Prose.module.css";

export type ProseProps = {
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"div">, "children">;

export function Prose({ className, children, ...props }: ProseProps) {
  return (
    <div
      className={cx(styles.prose, className)}
      {...props}
    >
      {children}
    </div>
  );
}
