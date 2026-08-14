import Link from "next/link";
import { EmptyState, Button } from "@project-lab/ui";

export default function NotFound() {
  return (
    <section className="lab-section" style={{ borderTop: "none" }}>
      <EmptyState
        title="Experiment not found"
        description="That slug isn’t in the registry — or it’s still private."
      />
      <div style={{ marginTop: "1rem" }}>
        <Link href="/experiments">
          <Button>Browse experiments</Button>
        </Link>
      </div>
    </section>
  );
}
