import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@project-lab/ui";
import { listLiveExperiments } from "@/lib/experiment-registry";

export const metadata: Metadata = {
  title: "Experiments",
  description: "Live and limited experiments in Project Lab.",
};

export default function ExperimentsPage() {
  const experiments = listLiveExperiments();

  return (
    <section className="lab-section" style={{ borderTop: "none", paddingTop: "1.5rem" }}>
      <h1 style={{ fontFamily: "var(--lab-font-display)", fontSize: "2rem", margin: "0 0 0.35rem" }}>
        Live experiments
      </h1>
      <p style={{ color: "var(--lab-muted)" }}>
        Small products. Fast launches. Honest kill criteria.
      </p>
      <div className="lab-grid">
        {experiments.map((exp) => (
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
  );
}
