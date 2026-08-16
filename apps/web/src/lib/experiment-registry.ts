import type { ExperimentDefinition } from "@project-lab/config";

/**
 * Canonical experiment registry.
 * Starts empty — add definitions only when an approved experiment ships.
 */
export const experimentRegistry: ExperimentDefinition[] = [];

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
