import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isCapabilityEnabled } from "@project-lab/config";
import { track } from "@project-lab/analytics";
import { Badge } from "@/components/ui/badge";
import { getExperimentBySlug } from "@/lib/experiment-registry";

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
  if (
    !isCapabilityEnabled({
      feature: "experiment.enabled",
      killSwitch: "experiments",
    })
  ) {
    notFound();
  }

  const { slug } = await params;
  const exp = getExperimentBySlug(slug);
  if (!exp || exp.visibility === "private") notFound();

  track("experiment_viewed", {
    experiment_id: exp.id,
    slug: exp.slug,
  });

  return (
    <article
      className="lab-section"
      style={{ borderTop: "none", paddingTop: "1.5rem" }}
    >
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
      <p style={{ color: "var(--lab-muted)", marginTop: "1.5rem" }}>
        This experiment is registered. Its interactive UI ships with the
        experiment module — not the foundation shell.
      </p>
      <Link href="/ideas" style={{ color: "var(--lab-accent)" }}>
        Suggest the next experiment →
      </Link>
    </article>
  );
}
