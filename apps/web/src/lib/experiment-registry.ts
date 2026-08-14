import type { ExperimentDefinition } from "@project-lab/experiment-001/definition";
import { experiment001Definition } from "@project-lab/experiment-001/definition";

/** Canonical registry — add new experiments here as they ship. */
export const experimentRegistry: ExperimentDefinition[] = [
  experiment001Definition,
];

export function getExperimentBySlug(
  slug: string,
): ExperimentDefinition | undefined {
  return experimentRegistry.find((e) => e.slug === slug);
}

export function listLiveExperiments(): ExperimentDefinition[] {
  return experimentRegistry.filter(
    (e) =>
      (e.status === "live" || e.status === "limited") &&
      e.visibility !== "private",
  );
}
