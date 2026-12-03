"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";
import type { ReactNode } from "react";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemeProvider
      attribute="data-mode"
      themes={["strip", "office"]}
      defaultTheme="strip"
      enableSystem={false}
    >
      {children}
    </NextThemeProvider>
  );
}
