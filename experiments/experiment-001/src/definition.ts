export type ExperimentStatus =
  | "draft"
  | "building"
  | "limited"
  | "live"
  | "maintenance"
  | "archived";

export interface ExperimentDefinition {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  status: ExperimentStatus;
  version: string;
  creatorId?: string;
  requestedByIdeaId?: string;
  launchAt?: string;
  visibility: "public" | "limited" | "private";
  requiresAuth: boolean;
  usesAI: boolean;
  usesPayments: boolean;
  dailyGlobalLimit?: number;
  builtInHours?: number;
}

export const experiment001Definition: ExperimentDefinition = {
  id: "exp-001",
  slug: "zombie-survival-odds",
  name: "Zombie Survival Odds",
  description:
    "Answer five chaotic questions. Find out if you'd survive a zombie apocalypse — and how gloriously you'd fail.",
  category: "fun",
  status: "live",
  version: "0.1.0",
  visibility: "public",
  requiresAuth: false,
  usesAI: false,
  usesPayments: false,
  builtInHours: 4,
};
