"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(
      JSON.stringify({
        level: "error",
        message: "global_error",
        context: { digest: error.digest, name: error.name },
        ts: new Date().toISOString(),
      }),
    );
  }, [error]);

  return (
    <html lang="en">
      <body style={{ background: "#0f1a17", color: "#f2f7f4", padding: "2rem" }}>
        <Card>
          <p
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "1.25rem",
              margin: 0,
            }}
          >
            Lab malfunction
          </p>
          <p style={{ color: "#9bb5ab" }}>
            Something broke on our side. Try again in a moment.
          </p>
          <Button type="button" onClick={reset}>
            Retry
          </Button>
        </Card>
      </body>
    </html>
  );
}
