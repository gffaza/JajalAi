import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { questions, scoreAnswers } from "./index";

describe("scoreAnswers", () => {
  it("returns max title for best answers", () => {
    const answers = Object.fromEntries(
      questions.map((q) => {
        const best = q.options.reduce((a, b) => (b.score > a.score ? b : a));
        return [q.id, best.id];
      }),
    ) as Record<string, "a" | "b" | "c" | "d">;

    const result = scoreAnswers(answers);
    assert.equal(result.score, result.maxScore);
    assert.match(result.title, /Competence|Survivor|Extra|Buffet/);
    assert.ok(result.shareText.includes(result.title));
  });
});
