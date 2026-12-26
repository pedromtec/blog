import { Slot } from "radix-ui";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "./cx";
import { Icon, type IconName } from "./Icon";
import styles from "./Link.module.css";

export type LinkProps = {
  asChild?: boolean;
  quiet?: boolean;
  icon?: IconName;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"a">, "children">;

export function Link({
  asChild = false,
  quiet = false,
  icon,
  className,
  children,
  ...props
}: LinkProps) {
  const classNames = cx(
    styles.link,
    quiet && styles.quiet,
    icon && !asChild && styles.withIcon,
    className,
  );

  if (asChild) {
    return (
      <Slot.Root className={classNames} {...props}>
        {children}
      </Slot.Root>
    );
  }

  return (
    <a className={classNames} {...props}>
      {icon ? <Icon name={icon} /> : null}
      {children}
    </a>
  );
}
