import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  NEXT_PUBLIC_APP_URL: z.string().default("http://localhost:3000"),
  NEXT_PUBLIC_APP_NAME: z.string().default("Project Lab"),

  NEXT_PUBLIC_SUPABASE_URL: z.string().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),

  NEXT_PUBLIC_POSTHOG_KEY: z.string().optional(),
  NEXT_PUBLIC_POSTHOG_HOST: z.string().optional(),

  OPENAI_API_KEY: z.string().optional(),
  OPENAI_BASE_URL: z.string().optional(),
  OPENAI_MODEL: z.string().optional(),

  MAX_AI_REQUESTS_PER_USER: z.coerce.number().int().positive().default(10),
  MAX_AI_REQUESTS_PER_DAY: z.coerce.number().int().positive().default(50),
  MAX_GLOBAL_AI_REQUESTS_PER_DAY: z.coerce
    .number()
    .int()
    .positive()
    .default(1000),
  MAX_PAYLOAD_BYTES: z.coerce.number().int().positive().default(65_536),
  MAX_EXPERIMENT_CONCURRENCY: z.coerce.number().int().positive().default(20),
  MAX_EXPENSIVE_ACTIONS_PER_SESSION: z.coerce
    .number()
    .int()
    .positive()
    .default(5),
  ANON_EXPENSIVE_ACTIONS_PER_DAY: z.coerce.number().int().positive().default(3),
  REGISTERED_EXPENSIVE_ACTIONS_PER_DAY: z.coerce
    .number()
    .int()
    .positive()
    .default(10),

  FEATURE_FLAGS: z.string().default("experiment.enabled,idea.submission"),
  /** Comma-separated kill switches, e.g. "ai,ideas,experiments" */
  KILL_SWITCHES: z.string().optional(),

  SENTRY_DSN: z.string().optional(),
});

export type AppEnv = z.infer<typeof envSchema>;

let cached: AppEnv | null = null;

function readRawEnv(): Record<string, string | undefined> {
  return {
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || undefined,
    NEXT_PUBLIC_SUPABASE_ANON_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || undefined,
    SUPABASE_SERVICE_ROLE_KEY:
      process.env.SUPABASE_SERVICE_ROLE_KEY || undefined,
    NEXT_PUBLIC_POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY || undefined,
    NEXT_PUBLIC_POSTHOG_HOST: process.env.NEXT_PUBLIC_POSTHOG_HOST || undefined,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY || undefined,
    OPENAI_BASE_URL: process.env.OPENAI_BASE_URL || undefined,
    OPENAI_MODEL: process.env.OPENAI_MODEL || undefined,
    MAX_AI_REQUESTS_PER_USER: process.env.MAX_AI_REQUESTS_PER_USER,
    MAX_AI_REQUESTS_PER_DAY: process.env.MAX_AI_REQUESTS_PER_DAY,
    MAX_GLOBAL_AI_REQUESTS_PER_DAY: process.env.MAX_GLOBAL_AI_REQUESTS_PER_DAY,
    MAX_PAYLOAD_BYTES: process.env.MAX_PAYLOAD_BYTES,
    MAX_EXPERIMENT_CONCURRENCY: process.env.MAX_EXPERIMENT_CONCURRENCY,
    MAX_EXPENSIVE_ACTIONS_PER_SESSION:
      process.env.MAX_EXPENSIVE_ACTIONS_PER_SESSION,
    ANON_EXPENSIVE_ACTIONS_PER_DAY: process.env.ANON_EXPENSIVE_ACTIONS_PER_DAY,
    REGISTERED_EXPENSIVE_ACTIONS_PER_DAY:
      process.env.REGISTERED_EXPENSIVE_ACTIONS_PER_DAY,
    FEATURE_FLAGS: process.env.FEATURE_FLAGS,
    KILL_SWITCHES: process.env.KILL_SWITCHES || undefined,
    SENTRY_DSN: process.env.SENTRY_DSN || undefined,
  };
}

export function getEnv(): AppEnv {
  if (cached) return cached;
  const parsed = envSchema.safeParse(readRawEnv());
  if (!parsed.success) {
    throw new Error(
      `Invalid environment: ${parsed.error.issues
        .map((i) => `${i.path.join(".")}: ${i.message}`)
        .join("; ")}`,
    );
  }
  cached = parsed.data;
  return cached;
}

/**
 * Production runtime requires Supabase. Development may omit it (local mock).
 * Skips Next.js `phase-production-build` so `next build` can succeed without secrets;
 * live production requests still fail fast.
 */
export function assertProductionPersistenceReady(): void {
  if (process.env.NEXT_PHASE === "phase-production-build") return;

  const env = getEnv();
  if (env.NODE_ENV !== "production") return;

  const missing: string[] = [];
  if (!env.NEXT_PUBLIC_SUPABASE_URL) missing.push("NEXT_PUBLIC_SUPABASE_URL");
  if (!env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    missing.push("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  if (!env.SUPABASE_SERVICE_ROLE_KEY)
    missing.push("SUPABASE_SERVICE_ROLE_KEY");

  if (missing.length > 0) {
    throw new Error(
      `Production requires Supabase. Missing: ${missing.join(", ")}. ` +
        "In-memory persistence is not allowed in production.",
    );
  }
}

export function isSupabaseConfigured(): boolean {
  const env = getEnv();
  return Boolean(
    env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export function __resetEnvCacheForTests(): void {
  cached = null;
}
