import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import {
  __resetEnvCacheForTests,
  isCapabilityEnabled,
  isFeatureEnabled,
  isKillSwitchActive,
} from "./index";

beforeEach(() => {
  __resetEnvCacheForTests();
  process.env.FEATURE_FLAGS = "idea.submission,experiment.enabled";
  process.env.KILL_SWITCHES = "ai";
});

describe("feature flags and kill switches", () => {
  it("reads feature flags from env", () => {
    assert.equal(isFeatureEnabled("idea.submission"), true);
    assert.equal(isFeatureEnabled("idea.voting"), false);
  });

  it("kill switch disables capability even if feature is on", () => {
    assert.equal(isKillSwitchActive("ai"), true);
    assert.equal(
      isCapabilityEnabled({
        feature: "experiment.ai_enabled",
        killSwitch: "ai",
      }),
      false,
    );
  });
});
