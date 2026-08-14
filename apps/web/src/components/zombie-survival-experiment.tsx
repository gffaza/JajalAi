"use client";

import {
  questions,
  scoreAnswers,
  type AnswerId,
  type SurvivalResult,
} from "@project-lab/experiment-001";
import { Button, ResultCard } from "@project-lab/ui";
import { useMemo, useState, useTransition } from "react";

type Phase = "intro" | "quiz" | "result";

export function ZombieSurvivalExperiment({
  experimentId,
}: {
  experimentId: string;
}) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerId>>({});
  const [result, setResult] = useState<SurvivalResult | null>(null);
  const [pending, startTransition] = useTransition();

  const current = questions[index];
  const progress = useMemo(
    () => `${index + 1} / ${questions.length}`,
    [index],
  );

  function pick(optionId: AnswerId) {
    if (!current) return;
    const nextAnswers = { ...answers, [current.id]: optionId };
    setAnswers(nextAnswers);

    if (index + 1 >= questions.length) {
      startTransition(() => {
        const scored = scoreAnswers(nextAnswers);
        setResult(scored);
        setPhase("result");
        void fetch("/api/analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            event: "experiment_completed",
            properties: {
              experiment_id: experimentId,
              score: scored.score,
              title: scored.title,
            },
          }),
        });
      });
      return;
    }

    setIndex((i) => i + 1);
  }

  async function share() {
    if (!result) return;
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = result.shareText;
    try {
      if (navigator.share) {
        await navigator.share({ title: result.title, text, url });
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`);
      }
      void fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "experiment_shared",
          properties: { experiment_id: experimentId },
        }),
      });
    } catch {
      // user cancelled share — ignore
    }
  }

  function reset() {
    setPhase("intro");
    setIndex(0);
    setAnswers({});
    setResult(null);
  }

  if (phase === "intro") {
    return (
      <div className="lab-quiz">
        <p style={{ color: "var(--lab-muted)", margin: 0 }}>
          Five questions. Zero medical advice. Maximum chaos.
        </p>
        <Button
          type="button"
          onClick={() => {
            setPhase("quiz");
            void fetch("/api/analytics", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                event: "experiment_started",
                properties: { experiment_id: experimentId },
              }),
            });
          }}
        >
          Start
        </Button>
      </div>
    );
  }

  if (phase === "result" && result) {
    return (
      <div className="lab-quiz">
        <ResultCard title={result.title}>
          <p style={{ marginTop: 0 }}>{result.blurb}</p>
          <p style={{ color: "var(--lab-muted)" }}>
            Score {result.score}/{result.maxScore}
          </p>
        </ResultCard>
        <div className="lab-cta-row">
          <Button type="button" onClick={() => void share()} disabled={pending}>
            Share
          </Button>
          <Button type="button" variant="secondary" onClick={reset}>
            Try again
          </Button>
        </div>
      </div>
    );
  }

  if (!current) {
    return <p>Missing question.</p>;
  }

  return (
    <div className="lab-quiz">
      <p className="lab-progress">Question {progress}</p>
      <h2
        style={{
          fontFamily: "var(--lab-font-display)",
          fontSize: "1.5rem",
          margin: 0,
        }}
      >
        {current.prompt}
      </h2>
      <div className="lab-options" role="group" aria-label="Answers">
        {current.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className="lab-option"
            aria-pressed={answers[current.id] === opt.id}
            onClick={() => pick(opt.id)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
