import type { Metadata } from "next";
import { EmptyState } from "@project-lab/ui";
import { listApprovedIdeas } from "@/lib/ideas-store";
import { IdeaSubmitForm } from "./idea-submit-form";

export const metadata: Metadata = {
  title: "Ideas",
  description: "Submit and browse community experiment ideas.",
};

export default function IdeasPage() {
  const approved = listApprovedIdeas();

  return (
    <div>
      <section className="lab-section" style={{ borderTop: "none", paddingTop: "1.5rem" }}>
        <h1 style={{ fontFamily: "var(--lab-font-display)", fontSize: "2rem", margin: "0 0 0.35rem" }}>
          Give me your idea.
        </h1>
        <p style={{ color: "var(--lab-muted)", marginTop: 0 }}>
          Short, weird, useful — all welcome. Moderation happens before public display.
        </p>
        <IdeaSubmitForm />
      </section>

      <section className="lab-section">
        <h2>Approved ideas</h2>
        <p>Ideas that passed light moderation show up here for voting later.</p>
        {approved.length === 0 ? (
          <EmptyState
            title="Nothing public yet"
            description="Submit something. If it’s not illegal or cruel, it might get built."
          />
        ) : (
          <ul className="lab-grid" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {approved.map((idea) => (
              <li key={idea.id} className="lab-experiment-link">
                <h3>Build an app that…</h3>
                <p>{idea.text}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
