export type {
  ContributionRow,
  ExperimentRow,
  ExperimentRunRow,
  ExperimentStatus,
  ExperimentVisibility,
  IdeaModerationStatus,
  IdeaRow,
  IdeaVoteRow,
  PaymentRow,
  RewardRow,
  UserRow,
} from "./schema";

export interface DatabaseClient {
  /** True when Supabase (or other) credentials are configured. */
  isConfigured(): boolean;
}

/**
 * Foundation client: reports configuration state.
 * Real queries land in apps/web server actions using Supabase when env is set.
 * Ideas can also use an in-memory store for local foundation smoke tests.
 */
export function createDatabaseClient(): DatabaseClient {
  return {
    isConfigured() {
      return Boolean(
        process.env.NEXT_PUBLIC_SUPABASE_URL &&
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      );
    },
  };
}
