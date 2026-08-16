import {
  assertProductionPersistenceReady,
  getEnv,
  isSupabaseConfigured,
} from "@project-lab/config";
import {
  createSupabaseAdminClient,
  type IdeaModerationStatus,
  type IdeaRow,
} from "@project-lab/database";
import { randomUUID } from "node:crypto";
import { logger } from "@/lib/logger";

export interface IdeasRepository {
  readonly kind: "memory" | "supabase";
  submitIdea(input: {
    text: string;
    category?: string;
    source?: string;
    anonymousId?: string | null;
    authorUserId?: string | null;
  }): Promise<IdeaRow>;
  listApprovedIdeas(): Promise<IdeaRow[]>;
}

/** Explicit local/mock store — development and test only. */
class MemoryIdeasRepository implements IdeasRepository {
  readonly kind = "memory" as const;
  private readonly ideas = new Map<string, IdeaRow>();

  async submitIdea(input: {
    text: string;
    category?: string;
    source?: string;
    anonymousId?: string | null;
    authorUserId?: string | null;
  }): Promise<IdeaRow> {
    const now = new Date().toISOString();
    const row: IdeaRow = {
      id: randomUUID(),
      author_user_id: input.authorUserId ?? null,
      anonymous_id: input.anonymousId ?? null,
      source: input.source ?? "web",
      text: input.text.trim(),
      normalized_text: input.text.trim().toLowerCase(),
      category: input.category ?? null,
      vote_count: 0,
      status: "PENDING" satisfies IdeaModerationStatus,
      selected_experiment_id: null,
      created_at: now,
      updated_at: now,
    };
    this.ideas.set(row.id, row);
    return row;
  }

  async listApprovedIdeas(): Promise<IdeaRow[]> {
    return [...this.ideas.values()]
      .filter((i) => i.status === "APPROVED")
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  }
}

/**
 * Server-only ideas access via service role.
 * Anon key + RLS cannot RETURNING a PENDING row when SELECT policy is APPROVED-only.
 * Validation stays in Server Actions; never expose service role to the browser.
 */
class SupabaseIdeasRepository implements IdeasRepository {
  readonly kind = "supabase" as const;

  async submitIdea(input: {
    text: string;
    category?: string;
    source?: string;
    anonymousId?: string | null;
    authorUserId?: string | null;
  }): Promise<IdeaRow> {
    const supabase = createSupabaseAdminClient();
    const payload = {
      author_user_id: input.authorUserId ?? null,
      anonymous_id: input.anonymousId ?? null,
      source: input.source ?? "web",
      text: input.text.trim(),
      normalized_text: input.text.trim().toLowerCase(),
      category: input.category ?? null,
      status: "PENDING" as const,
    };
    const { data, error } = await supabase
      .from("ideas")
      .insert(payload)
      .select("*")
      .single();
    if (error || !data) {
      logger.error("supabase_idea_insert_failed", { error: error?.message });
      throw new Error("Failed to persist idea");
    }
    return data as IdeaRow;
  }

  async listApprovedIdeas(): Promise<IdeaRow[]> {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("ideas")
      .select("*")
      .eq("status", "APPROVED")
      .order("created_at", { ascending: false });
    if (error) {
      logger.error("supabase_idea_list_failed", { error: error.message });
      throw new Error("Failed to list ideas");
    }
    return (data ?? []) as IdeaRow[];
  }
}

let memorySingleton: MemoryIdeasRepository | null = null;

function canUseSupabaseIdeas(): boolean {
  return (
    isSupabaseConfigured() && Boolean(getEnv().SUPABASE_SERVICE_ROLE_KEY)
  );
}

/**
 * Resolves ideas persistence.
 * - Production: requires Supabase service role (fail-fast); never memory.
 * - Development: Supabase when URL+anon+service_role set; otherwise explicit memory mock.
 */
export function getIdeasRepository(): IdeasRepository {
  assertProductionPersistenceReady();

  if (canUseSupabaseIdeas()) {
    return new SupabaseIdeasRepository();
  }

  if (isSupabaseConfigured() && !getEnv().SUPABASE_SERVICE_ROLE_KEY) {
    logger.warn("ideas_supabase_missing_service_role", {
      hint: "Set SUPABASE_SERVICE_ROLE_KEY for server-side inserts under RLS",
    });
  }

  const isProdRuntime =
    process.env.NODE_ENV === "production" &&
    process.env.NEXT_PHASE !== "phase-production-build";

  if (isProdRuntime) {
    throw new Error(
      "In-memory ideas store is forbidden in production. Configure Supabase including SUPABASE_SERVICE_ROLE_KEY.",
    );
  }

  logger.warn("ideas_using_memory_repository", {
    reason: "supabase_not_fully_configured",
    nodeEnv: process.env.NODE_ENV,
  });
  memorySingleton ??= new MemoryIdeasRepository();
  return memorySingleton;
}
