import type { ComponentProps } from "react";

const styles = {
  base: "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
};

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={[styles.base, className].join(" ")} {...props} />;
}