import type { ComponentProps } from "react";

type IconButtonProps = ComponentProps<"button"> & {
  "aria-label": string;
};

const styles = {
  base: "inline-flex size-11 items-center justify-center rounded-full border border-line text-ink transition duration-150 ease-soft hover:bg-raised active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-45",
};

export function IconButton(props: IconButtonProps) {
  return <button type="button" className={styles.base} {...props} />;
}