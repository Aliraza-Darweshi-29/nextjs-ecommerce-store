import type { ReactNode } from "react";

type BadgeProps = {
  variant: "new" | "lowStock" | "soldOut";
  children: ReactNode;
};

const styles = {
  base: "inline-flex h-6 items-center rounded-full border px-2.5 text-xs font-medium",
  new: "border-accent bg-surface text-accent",
  lowStock: "border-warning bg-surface text-warning",
  soldOut: "border-transparent bg-raised text-muted",
};

export function Badge({ variant, children }: BadgeProps) {
  return <span className={[styles.base, styles[variant]].join(" ")}>{children}</span>;
}