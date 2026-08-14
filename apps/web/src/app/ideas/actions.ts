"use server";

import { track } from "@project-lab/analytics";
import { isFeatureEnabled } from "@project-lab/config";
import { assertPayloadSize } from "@project-lab/rate-limit";
import { revalidatePath } from "next/cache";
import { getOrCreateIdentity } from "@/lib/identity";
import { submitIdea } from "@/lib/ideas-store";

export type IdeaActionState = {
  ok: boolean;
  message: string;
};

export async function submitIdeaAction(
  _prev: IdeaActionState,
  formData: FormData,
): Promise<IdeaActionState> {
  if (!isFeatureEnabled("idea.submission")) {
    return { ok: false, message: "Idea submission is temporarily disabled." };
  }

  const text = String(formData.get("text") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim() || undefined;

  if (text.length < 8) {
    return { ok: false, message: "Give me a bit more — at least a short sentence." };
  }
  if (text.length > 500) {
    return { ok: false, message: "Keep it under 500 characters." };
  }

  assertPayloadSize(new TextEncoder().encode(text).byteLength);

  const identity = await getOrCreateIdentity();
  const idea = submitIdea({
    text,
    category,
    anonymousId: identity.anonymousId,
    authorUserId: identity.userId,
  });

  track("idea_submitted", {
    idea_id: idea.id,
    category: category ?? null,
    distinct_id: identity.userId ?? identity.anonymousId,
  });

  revalidatePath("/ideas");
  return {
    ok: true,
    message:
      "Got it. Your idea is pending moderation before it shows publicly.",
  };
}
