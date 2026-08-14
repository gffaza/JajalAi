export type FeatureFlag =
  | "experiment.enabled"
  | "experiment.public"
  | "experiment.ai_enabled"
  | "experiment.payments_enabled"
  | "idea.submission"
  | "idea.voting";

export interface RateLimitConfig {
  maxAiRequestsPerUser: number;
  maxAiRequestsPerDay: number;
  maxGlobalAiRequestsPerDay: number;
  maxPayloadBytes: number;
  maxExperimentConcurrency: number;
  maxExpensiveActionsPerSession: number;
  anonExpensiveActionsPerDay: number;
  registeredExpensiveActionsPerDay: number;
}

function intEnv(name: string, fallback: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) ? n : fallback;
}

export function getRateLimitConfig(): RateLimitConfig {
  return {
    maxAiRequestsPerUser: intEnv("MAX_AI_REQUESTS_PER_USER", 10),
    maxAiRequestsPerDay: intEnv("MAX_AI_REQUESTS_PER_DAY", 50),
    maxGlobalAiRequestsPerDay: intEnv("MAX_GLOBAL_AI_REQUESTS_PER_DAY", 1000),
    maxPayloadBytes: intEnv("MAX_PAYLOAD_BYTES", 65_536),
    maxExperimentConcurrency: intEnv("MAX_EXPERIMENT_CONCURRENCY", 20),
    maxExpensiveActionsPerSession: intEnv("MAX_EXPENSIVE_ACTIONS_PER_SESSION", 5),
    anonExpensiveActionsPerDay: intEnv("ANON_EXPENSIVE_ACTIONS_PER_DAY", 3),
    registeredExpensiveActionsPerDay: intEnv(
      "REGISTERED_EXPENSIVE_ACTIONS_PER_DAY",
      10,
    ),
  };
}

export function getEnabledFeatureFlags(): Set<string> {
  const raw = process.env.FEATURE_FLAGS ?? "experiment.enabled,idea.submission";
  return new Set(
    raw
      .split(",")
      .map((f) => f.trim())
      .filter(Boolean),
  );
}

export function isFeatureEnabled(flag: FeatureFlag | string): boolean {
  return getEnabledFeatureFlags().has(flag);
}

export function getAppConfig() {
  return {
    name: process.env.NEXT_PUBLIC_APP_NAME ?? "Project Lab",
    url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  };
}
