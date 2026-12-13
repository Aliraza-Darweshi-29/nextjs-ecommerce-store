"use client";

import { ThemeProvider as NextThemes } from "next-themes";
import type { ComponentProps } from "react";

export function ThemeProvider(props: ComponentProps<typeof NextThemes>) {
  // React 19 warns about the theme script on the client, where it only needs to exist in server HTML
  const scriptProps = typeof window === "undefined" ? undefined : { type: "application/json" };

  return <NextThemes {...props} scriptProps={scriptProps} />;
}