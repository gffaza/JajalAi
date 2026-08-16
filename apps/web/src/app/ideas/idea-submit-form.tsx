"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  submitIdeaAction,
  type IdeaActionState,
} from "@/app/ideas/actions";

const initial: IdeaActionState = { ok: false, message: "" };

export function IdeaSubmitForm() {
  const [state, action, pending] = useActionState(submitIdeaAction, initial);

  return (
    <form action={action} className="lab-form">
      <Label htmlFor="idea-text">
        Build an app that…
        <Textarea
          id="idea-text"
          name="text"
          required
          minLength={8}
          maxLength={500}
          rows={4}
          placeholder="…tells me if my houseplant is judging me."
        />
      </Label>
      <Label htmlFor="idea-category">
        Category (optional)
        <select
          id="idea-category"
          name="category"
          defaultValue=""
          className="flex h-11 w-full rounded-[10px] border border-[color-mix(in_srgb,var(--lab-ink)_15%,transparent)] bg-[var(--lab-bg-elevated)] px-3 text-sm text-[var(--lab-ink)]"
        >
          <option value="">Pick one</option>
          <option value="fun">Fun</option>
          <option value="ai">AI</option>
          <option value="game">Mini game</option>
          <option value="utility">Utility</option>
          <option value="other">Other</option>
        </select>
      </Label>
      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Give me your idea"}
      </Button>
      {state.message ? (
        <p
          role="status"
          style={{
            color: state.ok ? "var(--lab-accent)" : "var(--lab-danger)",
          }}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
