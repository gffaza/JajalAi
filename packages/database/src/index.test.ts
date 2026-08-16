import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { normalizeSupabaseUrl } from "./index";

describe("normalizeSupabaseUrl", () => {
  it("strips /rest/v1 and trailing slashes", () => {
    assert.equal(
      normalizeSupabaseUrl("https://abc.supabase.co/rest/v1/"),
      "https://abc.supabase.co",
    );
    assert.equal(
      normalizeSupabaseUrl("https://abc.supabase.co/"),
      "https://abc.supabase.co",
    );
  });
});
