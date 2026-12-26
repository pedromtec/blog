import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./Prose.module.css";

export type ProseProps = {
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"div">, "children">;

export function Prose({ className, children, ...props }: ProseProps) {
  return (
    <div
      className={[styles.prose, className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
