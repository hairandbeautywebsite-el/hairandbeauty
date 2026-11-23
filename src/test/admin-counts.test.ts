import { describe, expect, it } from "vitest";

import { parsePostgrestCount } from "@/lib/admin-counts";

describe("administrator enquiry totals", () => {
  it("parses an exact total from a ranged PostgREST response", () => {
    expect(parsePostgrestCount("0-0/37")).toBe(37);
  });

  it("supports an empty result set", () => {
    expect(parsePostgrestCount("*/0")).toBe(0);
  });

  it("rejects missing or non-exact totals", () => {
    expect(() => parsePostgrestCount(null)).toThrow();
    expect(() => parsePostgrestCount("0-0/*")).toThrow();
    expect(() => parsePostgrestCount("0-0/not-a-number")).toThrow();
  });
});
