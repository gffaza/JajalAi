import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import {
  __resetQuotaStoreForTests,
  checkAndConsumeQuota,
} from "./index";

beforeEach(() => {
  __resetQuotaStoreForTests();
});

describe("checkAndConsumeQuota", () => {
  it("allows anonymous users up to daily limit then blocks", () => {
    const identity = "anon-1";
    for (let i = 0; i < 3; i++) {
      const r = checkAndConsumeQuota({
        action: "expensive",
        identity,
        tier: "anonymous",
      });
      assert.equal(r.allowed, true);
    }
    const blocked = checkAndConsumeQuota({
      action: "expensive",
      identity,
      tier: "anonymous",
    });
    assert.equal(blocked.allowed, false);
    assert.equal(blocked.remaining, 0);
  });
});
