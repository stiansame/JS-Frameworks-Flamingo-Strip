"use client";

import { useTheme } from "next-themes";
import { ComputerIcon, FlamingoIcon } from "@/components/ui/icons";

/**
 * Button that switches between Strip and Office mode.
 * Strip shows the computer (go to Office), Office shows the flamingo (go back to Strip).
 */
export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // CSS picks icon and label with office:, so server and client render the same HTML.
  return (
    <button
      type="button"
      className="icon-button"
      onClick={() => setTheme(resolvedTheme === "office" ? "strip" : "office")}
    >
      <ComputerIcon className="office:hidden" />
      <FlamingoIcon className="hidden office:block" />
      <span className="sr-only office:hidden">Switch to Office mode</span>
      <span className="sr-only hidden office:inline">Switch to Strip mode</span>
    </button>
  );
}
