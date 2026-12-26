"use client";

import { ErrorScreen } from "@/components/ui/ErrorScreen";

// Shown when a page throws, for example when the API is down.
// retry fetches the page again; reset would only render the same error once more.
export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <ErrorScreen
      code="!?"
      title="The supplier stopped answering."
      retry={retry}
    >
      Something broke on our end. <br />
      Try again, or talk to the manager!
    </ErrorScreen>
  );
}
