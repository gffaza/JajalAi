export type IdeaModerationStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "FLAGGED"
  | "ARCHIVED";

export type ExperimentStatus =
  | "draft"
  | "building"
  | "limited"
  | "live"
  | "maintenance"
  | "archived";

export type ExperimentVisibility = "public" | "limited" | "private";

export interface UserRow {
  id: string;
  username: string | null;
  display_name: string | null;
  email: string | null;
  created_at: string;
  updated_at: string;
}

export interface IdeaRow {
  id: string;
  author_user_id: string | null;
  anonymous_id: string | null;
  source: string;
  text: string;
  normalized_text: string | null;
  category: string | null;
  vote_count: number;
  status: IdeaModerationStatus;
  selected_experiment_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface IdeaVoteRow {
  id: string;
  idea_id: string;
  user_id: string | null;
  anonymous_id: string | null;
  created_at: string;
}

export interface ExperimentRow {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  status: ExperimentStatus;
  version: string;
  source_idea_id: string | null;
  creator_user_id: string | null;
  visibility: ExperimentVisibility;
  requires_auth: boolean;
  uses_ai: boolean;
  uses_payments: boolean;
  daily_global_limit: number | null;
  launched_at: string | null;
  archived_at: string | null;
  config: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface ExperimentRunRow {
  id: string;
  experiment_id: string;
  user_id: string | null;
  session_id: string;
  started_at: string;
  completed_at: string | null;
  outcome: Record<string, unknown> | null;
}

export interface ContributionRow {
  id: string;
  user_id: string;
  type: string;
  related_idea_id: string | null;
  related_experiment_id: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface RewardRow {
  id: string;
  user_id: string;
  type: string;
  reference: string | null;
  granted_at: string;
}

export interface PaymentRow {
  id: string;
  user_id: string | null;
  experiment_id: string | null;
  product_id: string;
  provider_reference: string | null;
  amount: number;
  currency: string;
  status: string;
  created_at: string;
}
