"use client";

import { Button } from "@project-lab/ui";
import { useActionState } from "react";
import {
  submitIdeaAction,
  type IdeaActionState,
} from "@/app/ideas/actions";

const initial: IdeaActionState = { ok: false, message: "" };

export function IdeaSubmitForm() {
  const [state, action, pending] = useActionState(submitIdeaAction, initial);

  return (
    <form action={action} className="lab-form">
      <label>
        Build an app that…
        <textarea
          name="text"
          required
          minLength={8}
          maxLength={500}
          rows={4}
          placeholder="…tells me if my houseplant is judging me."
        />
      </label>
      <label>
        Category (optional)
        <select name="category" defaultValue="">
          <option value="">Pick one</option>
          <option value="fun">Fun</option>
          <option value="ai">AI</option>
          <option value="game">Mini game</option>
          <option value="utility">Utility</option>
          <option value="other">Other</option>
        </select>
      </label>
      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Give me your idea"}
      </Button>
      {state.message ? (
        <p role="status" style={{ color: state.ok ? "var(--lab-accent)" : "var(--lab-danger)" }}>
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
