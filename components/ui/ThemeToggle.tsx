"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { IconButton } from "@/components/ui/IconButton";

const styles = {
  sun: "hidden dark:block",
  moon: "block dark:hidden",
};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <IconButton
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun size={20} strokeWidth={1.5} className={styles.sun} />
      <Moon size={20} strokeWidth={1.5} className={styles.moon} />
    </IconButton>
  );
}
