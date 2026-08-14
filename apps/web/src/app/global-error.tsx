"use client";

import { useEffect } from "react";
import { ErrorState, Button } from "@project-lab/ui";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ background: "#0f1a17", color: "#f2f7f4", padding: "2rem" }}>
        <ErrorState
          title="Lab malfunction"
          description="Something broke on our side. Try again in a moment."
        />
        <div style={{ marginTop: "1rem" }}>
          <Button type="button" onClick={reset}>
            Retry
          </Button>
        </div>
      </body>
    </html>
  );
}
