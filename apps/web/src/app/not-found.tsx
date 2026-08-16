import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function NotFound() {
  return (
    <section className="lab-section" style={{ borderTop: "none" }}>
      <Card>
        <p
          style={{
            fontFamily: "var(--lab-font-display)",
            fontSize: "1.25rem",
            margin: 0,
          }}
        >
          Experiment not found
        </p>
        <p style={{ color: "var(--lab-muted)" }}>
          That slug isn’t in the registry — or it’s still private.
        </p>
        <Button asChild>
          <Link href="/experiments">Browse experiments</Link>
        </Button>
      </Card>
    </section>
  );
}
