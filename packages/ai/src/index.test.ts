import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import {
  AIError,
  NoopAIProvider,
  OpenAICompatibleProvider,
  __resetAiCostLogForTests,
  getAiCostRecords,
  recordAiCost,
} from "./index";

beforeEach(() => {
  __resetAiCostLogForTests();
});

describe("NoopAIProvider", () => {
  it("returns echo text and records zero cost", async () => {
    const ai = new NoopAIProvider();
    const out = await ai.generateText({
      prompt: "hello lab",
      experimentId: "exp-test",
    });
    assert.match(out.text, /hello lab/);
    assert.equal(out.provider, "noop");
    const records = getAiCostRecords();
    assert.equal(records.length, 1);
    assert.equal(records[0]?.experimentId, "exp-test");
    assert.equal(records[0]?.estimatedCostUsd, 0);
  });
});

describe("OpenAICompatibleProvider", () => {
  it("rejects oversized prompts before fetch", async () => {
    const ai = new OpenAICompatibleProvider(
      "test-key",
      "https://example.invalid/v1",
      "gpt-4o-mini",
    );
    await assert.rejects(
      () => ai.generateText({ prompt: "x".repeat(5_000) }),
      (err: unknown) =>
        err instanceof AIError && err.code === "input_too_large",
    );
  });
});

describe("recordAiCost", () => {
  it("stores provider model and cost", () => {
    recordAiCost({
      experimentId: "e1",
      provider: "openai-compatible",
      model: "gpt-4o-mini",
      estimatedCostUsd: 0.001,
    });
    assert.equal(getAiCostRecords()[0]?.model, "gpt-4o-mini");
  });
});
