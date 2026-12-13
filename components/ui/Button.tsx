import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
};

const styles = {
  base: "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium transition duration-150 ease-soft active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-45",
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary: "border border-line-strong text-ink hover:bg-raised",
  ghost: "text-ink hover:bg-raised",
  danger: "border border-danger text-danger hover:bg-raised",
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

export function Button({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
  return <button className={[styles.base, styles[variant], styles[size], className].join(" ")} {...props} />;
}
