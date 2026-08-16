import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { listLiveExperiments } from "@/lib/experiment-registry";

export const metadata: Metadata = {
  title: "Project Lab",
  description: "I turn random ideas into real products.",
};

export default function HomePage() {
  const live = listLiveExperiments();

  return (
    <div>
      <section className="lab-hero">
        <Badge>Public experiment factory</Badge>
        <h1>Project Lab</h1>
        <p>
          I turn random ideas into real products. Try an experiment, share the
          result, suggest the next one.
        </p>
        <div className="lab-cta-row">
          <Button asChild>
            <Link href="/ideas">Submit an idea</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/experiments">Browse experiments</Link>
          </Button>
        </div>
      </section>

      <section className="lab-section">
        <h2>Live experiments</h2>
        <p>Everything currently open to the public.</p>
        {live.length === 0 ? (
          <Card>
            <p
              style={{
                fontFamily: "var(--lab-font-display)",
                margin: 0,
                fontSize: "1.15rem",
              }}
            >
              No live experiments yet
            </p>
            <p style={{ color: "var(--lab-muted)", marginBottom: 0 }}>
              The registry is empty until the first approved experiment ships.
            </p>
          </Card>
        ) : (
          <div className="lab-grid">
            {live.map((exp) => (
              <Link
                key={exp.id}
                href={`/experiments/${exp.slug}`}
                className="lab-experiment-link"
              >
                <Badge>{exp.category}</Badge>
                <h3>{exp.name}</h3>
                <p>{exp.description}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="lab-section">
        <h2>Submit an idea</h2>
        <p>Community ideas can become the next experiment.</p>
        <Button asChild>
          <Link href="/ideas">Give me your idea</Link>
        </Button>
      </section>

      <section className="lab-section">
        <h2>About the Lab</h2>
        <p>
          Build small. Measure. Decide: kill, maintain, iterate, or scale. See{" "}
          <Link href="/about" style={{ color: "var(--lab-accent)" }}>
            how it works
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
