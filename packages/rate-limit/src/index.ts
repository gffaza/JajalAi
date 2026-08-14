import { getRateLimitConfig } from "@project-lab/config";

export type AccessTier = "anonymous" | "registered" | "supporter";

export interface QuotaKey {
  action: string;
  identity: string;
  day?: string;
}

export interface QuotaResult {
  allowed: boolean;
  remaining: number;
  limit: number;
  tier: AccessTier;
}

/** In-memory store for foundation; swap for Redis/DB when scale requires it. */
const counters = new Map<string, number>();

function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

function keyOf(parts: QuotaKey): string {
  return `${parts.action}:${parts.identity}:${parts.day ?? todayUtc()}`;
}

export function dailyLimitForTier(tier: AccessTier): number {
  const cfg = getRateLimitConfig();
  switch (tier) {
    case "supporter":
      return cfg.registeredExpensiveActionsPerDay * 5;
    case "registered":
      return cfg.registeredExpensiveActionsPerDay;
    default:
      return cfg.anonExpensiveActionsPerDay;
  }
}

export function checkAndConsumeQuota(options: {
  action: string;
  identity: string;
  tier: AccessTier;
  cost?: number;
}): QuotaResult {
  const limit = dailyLimitForTier(options.tier);
  const cost = options.cost ?? 1;
  const k = keyOf({ action: options.action, identity: options.identity });
  const used = counters.get(k) ?? 0;

  if (used + cost > limit) {
    return { allowed: false, remaining: Math.max(0, limit - used), limit, tier: options.tier };
  }

  counters.set(k, used + cost);
  return {
    allowed: true,
    remaining: Math.max(0, limit - used - cost),
    limit,
    tier: options.tier,
  };
}

export function peekQuota(options: {
  action: string;
  identity: string;
  tier: AccessTier;
}): QuotaResult {
  const limit = dailyLimitForTier(options.tier);
  const k = keyOf({ action: options.action, identity: options.identity });
  const used = counters.get(k) ?? 0;
  return {
    allowed: used < limit,
    remaining: Math.max(0, limit - used),
    limit,
    tier: options.tier,
  };
}

export function assertPayloadSize(byteLength: number): void {
  const max = getRateLimitConfig().maxPayloadBytes;
  if (byteLength > max) {
    throw new Error(`Payload exceeds MAX_PAYLOAD_BYTES (${max})`);
  }
}

/** Test helper */
export function __resetQuotaStoreForTests(): void {
  counters.clear();
}
