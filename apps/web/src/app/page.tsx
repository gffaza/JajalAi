import type { Metadata } from "next";
import Link from "next/link";
import { Button, Badge } from "@project-lab/ui";
import { listLiveExperiments } from "@/lib/experiment-registry";

export const metadata: Metadata = {
  title: "Project Lab",
  description: "I turn random ideas into real products.",
};

export default function HomePage() {
  const featured = listLiveExperiments()[0];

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
          {featured ? (
            <Link href={`/experiments/${featured.slug}`}>
              <Button>Try {featured.name}</Button>
            </Link>
          ) : null}
          <Link href="/ideas">
            <Button variant="secondary">Submit an idea</Button>
          </Link>
        </div>
      </section>

      {featured ? (
        <section className="lab-section">
          <h2>Featured experiment</h2>
          <p>Start here — the newest live run.</p>
          <Link href={`/experiments/${featured.slug}`} className="lab-experiment-link">
            <Badge>{featured.status}</Badge>
            <h3>{featured.name}</h3>
            <p>{featured.description}</p>
          </Link>
        </section>
      ) : null}

      <section className="lab-section">
        <h2>Live experiments</h2>
        <p>Everything currently open to the public.</p>
        <div className="lab-grid">
          {listLiveExperiments().map((exp) => (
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
      </section>

      <section className="lab-section">
        <h2>Submit an idea</h2>
        <p>Community ideas can become the next experiment.</p>
        <Link href="/ideas">
          <Button>Give me your idea</Button>
        </Link>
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
