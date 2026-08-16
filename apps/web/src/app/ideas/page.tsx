import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { getIdeasRepository } from "@/lib/ideas-store";
import { logger } from "@/lib/logger";
import { IdeaSubmitForm } from "./idea-submit-form";

export const metadata: Metadata = {
  title: "Ideas",
  description: "Submit and browse community experiment ideas.",
};

export const dynamic = "force-dynamic";

export default async function IdeasPage() {
  let approved: Awaited<
    ReturnType<ReturnType<typeof getIdeasRepository>["listApprovedIdeas"]>
  > = [];
  let listError: string | null = null;

  try {
    approved = await getIdeasRepository().listApprovedIdeas();
  } catch (err) {
    listError =
      err instanceof Error ? err.message : "Failed to load approved ideas";
    logger.error("ideas_page_list_failed", { error: listError });
  }

  return (
    <div>
      <section
        className="lab-section"
        style={{ borderTop: "none", paddingTop: "1.5rem" }}
      >
        <h1
          style={{
            fontFamily: "var(--lab-font-display)",
            fontSize: "2rem",
            margin: "0 0 0.35rem",
          }}
        >
          Give me your idea.
        </h1>
        <p style={{ color: "var(--lab-muted)", marginTop: 0 }}>
          Short, weird, useful — all welcome. Moderation happens before public
          display.
        </p>
        <IdeaSubmitForm />
      </section>

      <section className="lab-section">
        <h2>Approved ideas</h2>
        <p>Ideas that passed light moderation show up here for voting later.</p>
        {listError ? (
          <Card>
            <p
              style={{
                fontFamily: "var(--lab-font-display)",
                margin: 0,
                fontSize: "1.15rem",
              }}
            >
              Couldn’t load ideas
            </p>
            <p style={{ color: "var(--lab-muted)", marginBottom: 0 }}>
              Check Supabase URL/keys and that the foundation migration has been
              applied. Detail: {listError}
            </p>
          </Card>
        ) : approved.length === 0 ? (
          <Card>
            <p
              style={{
                fontFamily: "var(--lab-font-display)",
                margin: 0,
                fontSize: "1.15rem",
              }}
            >
              Nothing public yet
            </p>
            <p style={{ color: "var(--lab-muted)", marginBottom: 0 }}>
              Submit something. If it’s not illegal or cruel, it might get
              built.
            </p>
          </Card>
        ) : (
          <ul
            className="lab-grid"
            style={{ listStyle: "none", padding: 0, margin: 0 }}
          >
            {approved.map((idea) => (
              <li key={idea.id}>
                <Card>
                  <h3
                    style={{
                      fontFamily: "var(--lab-font-display)",
                      margin: "0 0 0.35rem",
                    }}
                  >
                    Build an app that…
                  </h3>
                  <p style={{ color: "var(--lab-muted)", margin: 0 }}>
                    {idea.text}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
