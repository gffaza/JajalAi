import {
  ANON_COOKIE_NAME,
  buildIdentity,
  createAnonymousId,
  type LabIdentity,
} from "@project-lab/auth";
import { cookies } from "next/headers";

/**
 * Read Lab identity. Anonymous cookie is created in middleware when missing.
 */
export async function getOrCreateIdentity(): Promise<LabIdentity> {
  const jar = await cookies();
  const anonymousId = jar.get(ANON_COOKIE_NAME)?.value ?? createAnonymousId();
  return buildIdentity(anonymousId, null);
}
