import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  AIError,
  NoopAIProvider,
  OpenAICompatibleProvider,
} from "./index";

describe("NoopAIProvider", () => {
  it("returns echo text without calling a network", async () => {
    const ai = new NoopAIProvider();
    const out = await ai.generateText({ prompt: "hello lab" });
    assert.match(out.text, /hello lab/);
    assert.equal(out.model, "noop");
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
