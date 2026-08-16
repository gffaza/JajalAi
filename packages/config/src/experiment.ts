export type ExperimentStatus =
  | "draft"
  | "building"
  | "limited"
  | "live"
  | "maintenance"
  | "archived";

export type ExperimentVisibility = "public" | "limited" | "private";

/**
 * Minimal experiment contract. Extend fields as real experiments need them.
 * No plugin loaders or dynamic module systems.
 */
export interface ExperimentDefinition {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  status: ExperimentStatus;
  version: string;
  visibility: ExperimentVisibility;
  requiresAuth?: boolean;
  usesAI?: boolean;
  dailyGlobalLimit?: number;
}
