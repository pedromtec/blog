import { Slot } from "radix-ui";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "./cx";
import styles from "./Link.module.css";

export type LinkProps = {
  asChild?: boolean;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"a">, "children">;

export function Link({
  asChild = false,
  className,
  children,
  ...props
}: LinkProps) {
  const Comp = asChild ? Slot.Root : "a";

  return (
    <Comp
      className={cx(styles.link, className)}
      {...props}
    >
      {children}
    </Comp>
  );
}
