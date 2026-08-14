export const ANON_COOKIE_NAME = "lab_anon";
export const ANON_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365; // 1 year

export interface LabIdentity {
  userId: string | null;
  anonymousId: string;
  tier: "anonymous" | "registered" | "supporter";
}

export function createAnonymousId(): string {
  return crypto.randomUUID();
}

export function resolveTier(userId: string | null): LabIdentity["tier"] {
  return userId ? "registered" : "anonymous";
}

export function buildIdentity(
  anonymousId: string,
  userId: string | null = null,
): LabIdentity {
  return {
    userId,
    anonymousId,
    tier: resolveTier(userId),
  };
}

/** Quota / vote identity key — prefer user when present. */
export function identityKey(identity: LabIdentity): string {
  return identity.userId ? `user:${identity.userId}` : `anon:${identity.anonymousId}`;
}

/**
 * Hash a value for rate-limit bucketing. Never store raw IPs.
 * Uses Web Crypto when available (Edge/Node 20+).
 */
export async function hashForRateLimit(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 32);
}
