import type { IdeaModerationStatus, IdeaRow } from "@project-lab/database";
import { randomUUID } from "node:crypto";

/**
 * In-memory idea store for foundation / local smoke tests.
 * When Supabase is configured, swap this for real persistence.
 */
const ideas = new Map<string, IdeaRow>();

export function submitIdea(input: {
  text: string;
  category?: string;
  source?: string;
  anonymousId?: string | null;
  authorUserId?: string | null;
}): IdeaRow {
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
  ideas.set(row.id, row);
  return row;
}

export function listApprovedIdeas(): IdeaRow[] {
  return [...ideas.values()]
    .filter((i) => i.status === "APPROVED")
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export function listPendingIdeas(): IdeaRow[] {
  return [...ideas.values()]
    .filter((i) => i.status === "PENDING")
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export function moderateIdea(
  id: string,
  status: IdeaModerationStatus,
): IdeaRow | null {
  const row = ideas.get(id);
  if (!row) return null;
  const updated = {
    ...row,
    status,
    updated_at: new Date().toISOString(),
  };
  ideas.set(id, updated);
  return updated;
}

export function countIdeas(): number {
  return ideas.size;
}
