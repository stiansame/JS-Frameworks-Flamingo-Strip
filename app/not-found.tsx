import type { Metadata } from "next";
import { ErrorScreen } from "@/components/ui/ErrorScreen";

export const metadata: Metadata = { title: "Page not found" };

// Shown with status 404 for unknown addresses and unknown product IDs.
export default function NotFound() {
  return (
    <ErrorScreen code="404" title="This deal doesn't exist.">
      Either the product sold out, or it was never here. <br />
      We don&apos;t keep records.
    </ErrorScreen>
  );
}
