import {
  assertProductionPersistenceReady,
  getEnv,
  isSupabaseConfigured,
  __resetEnvCacheForTests,
  type AppEnv,
} from "./env";

export type {
  ExperimentDefinition,
  ExperimentStatus,
  ExperimentVisibility,
} from "./experiment";
export {
  assertProductionPersistenceReady,
  getEnv,
  isSupabaseConfigured,
  __resetEnvCacheForTests,
  type AppEnv,
};

export type FeatureFlag =
  | "experiment.enabled"
  | "experiment.public"
  | "experiment.ai_enabled"
  | "idea.submission"
  | "idea.voting";

export type KillSwitch = "ai" | "ideas" | "experiments" | "analytics";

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

export function getRateLimitConfig(): RateLimitConfig {
  const env = getEnv();
  return {
    maxAiRequestsPerUser: env.MAX_AI_REQUESTS_PER_USER,
    maxAiRequestsPerDay: env.MAX_AI_REQUESTS_PER_DAY,
    maxGlobalAiRequestsPerDay: env.MAX_GLOBAL_AI_REQUESTS_PER_DAY,
    maxPayloadBytes: env.MAX_PAYLOAD_BYTES,
    maxExperimentConcurrency: env.MAX_EXPERIMENT_CONCURRENCY,
    maxExpensiveActionsPerSession: env.MAX_EXPENSIVE_ACTIONS_PER_SESSION,
    anonExpensiveActionsPerDay: env.ANON_EXPENSIVE_ACTIONS_PER_DAY,
    registeredExpensiveActionsPerDay: env.REGISTERED_EXPENSIVE_ACTIONS_PER_DAY,
  };
}

export function getEnabledFeatureFlags(): Set<string> {
  return new Set(
    getEnv()
      .FEATURE_FLAGS.split(",")
      .map((f) => f.trim())
      .filter(Boolean),
  );
}

export function getKillSwitches(): Set<string> {
  const raw = getEnv().KILL_SWITCHES ?? "";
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

export function isKillSwitchActive(switchName: KillSwitch | string): boolean {
  return getKillSwitches().has(switchName);
}

/** Combined gate: kill switch wins over feature flags. */
export function isCapabilityEnabled(options: {
  feature?: FeatureFlag | string;
  killSwitch?: KillSwitch | string;
}): boolean {
  if (options.killSwitch && isKillSwitchActive(options.killSwitch)) {
    return false;
  }
  if (options.feature && !isFeatureEnabled(options.feature)) {
    return false;
  }
  return true;
}

export function getAppConfig() {
  const env = getEnv();
  return {
    name: env.NEXT_PUBLIC_APP_NAME,
    url: env.NEXT_PUBLIC_APP_URL,
    nodeEnv: env.NODE_ENV,
  };
}
