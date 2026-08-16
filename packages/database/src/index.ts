import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getEnv, isSupabaseConfigured } from "@project-lab/config";

export type {
  ContributionRow,
  ExperimentRow,
  ExperimentRunRow,
  ExperimentStatus,
  ExperimentVisibility,
  IdeaModerationStatus,
  IdeaRow,
  IdeaVoteRow,
  RewardRow,
  UserRow,
} from "./schema";

/**
 * Supabase JS expects the project origin only, e.g. https://xyz.supabase.co
 * Pasting /rest/v1 from the API docs causes "Invalid path specified in request URL".
 */
export function normalizeSupabaseUrl(raw: string): string {
  let url = raw.trim().replace(/\/+$/, "");
  if (url.toLowerCase().endsWith("/rest/v1")) {
    url = url.slice(0, -"/rest/v1".length).replace(/\/+$/, "");
  }
  return url;
}

export function createSupabaseClient(): SupabaseClient {
  const env = getEnv();
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }
  return createClient(
    normalizeSupabaseUrl(env.NEXT_PUBLIC_SUPABASE_URL),
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      auth: { persistSession: false, autoRefreshToken: false },
    },
  );
}

/** Service-role client for trusted server paths only. */
export function createSupabaseAdminClient(): SupabaseClient {
  const env = getEnv();
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error(
      "Supabase admin is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
    );
  }
  return createClient(
    normalizeSupabaseUrl(env.NEXT_PUBLIC_SUPABASE_URL),
    env.SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: { persistSession: false, autoRefreshToken: false },
    },
  );
}

export function createDatabaseClient() {
  return {
    isConfigured: () => isSupabaseConfigured(),
  };
}
