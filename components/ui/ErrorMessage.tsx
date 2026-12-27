import type { ReactNode } from "react";
import { AlertIcon } from "@/components/ui/icons";

/** Error box for failed requests. `role="alert"` makes screen readers announce it at once. */
export function ErrorMessage({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-lg border border-err bg-surface p-4"
    >
      <AlertIcon className="shrink-0 text-err" />
      <p>{children}</p>
    </div>
  );
}
