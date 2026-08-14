import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@project-lab/ui";
import { track } from "@project-lab/analytics";
import { getExperimentBySlug } from "@/lib/experiment-registry";
import { ZombieSurvivalExperiment } from "@/components/zombie-survival-experiment";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const exp = getExperimentBySlug(slug);
  if (!exp) return { title: "Experiment not found" };
  return {
    title: exp.name,
    description: exp.description,
    openGraph: {
      title: exp.name,
      description: exp.description,
    },
  };
}

export default async function ExperimentPage({ params }: Props) {
  const { slug } = await params;
  const exp = getExperimentBySlug(slug);
  if (!exp || exp.visibility === "private") notFound();

  track("experiment_viewed", {
    experiment_id: exp.id,
    slug: exp.slug,
  });

  return (
    <article className="lab-section" style={{ borderTop: "none", paddingTop: "1.5rem" }}>
      <Badge>{exp.category}</Badge>
      <h1
        style={{
          fontFamily: "var(--lab-font-display)",
          fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
          margin: "0.5rem 0 0.35rem",
        }}
      >
        {exp.name}
      </h1>
      <p style={{ color: "var(--lab-muted)", maxWidth: "48ch" }}>
        {exp.description}
      </p>

      <div style={{ marginTop: "1.5rem" }}>
        {exp.slug === "zombie-survival-odds" ? (
          <ZombieSurvivalExperiment experimentId={exp.id} />
        ) : (
          <p>This experiment shell is registered but not wired yet.</p>
        )}
      </div>

      <section style={{ marginTop: "2.5rem" }}>
        <h2 style={{ fontFamily: "var(--lab-font-display)", fontSize: "1.25rem" }}>
          Why this exists
        </h2>
        <p style={{ color: "var(--lab-muted)" }}>
          Built in: {exp.builtInHours ?? "?"} hours · Requested by: self-initiated
        </p>
        <p style={{ color: "var(--lab-muted)" }}>
          Goal: test reach and sharing with a Tier S viral/fun experiment.
        </p>
        <Link href="/ideas" style={{ color: "var(--lab-accent)" }}>
          Suggest the next experiment →
        </Link>
      </section>
    </article>
  );
}
