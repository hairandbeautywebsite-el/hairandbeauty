import { describe, expect, it } from "vitest";

import { workstationCapacity, workstationPrices } from "@/lib/hub-content";

describe("workstation offers", () => {
  it("keeps the daily, weekly, and monthly prices from the brief", () => {
    expect(workstationPrices.map(({ period, price }) => [period, price])).toEqual([
      ["Daily", 250],
      ["Weekly", 1200],
      ["Monthly", 4500],
    ]);
  });

  it("keeps the Hub capacity at 15 workstations", () => {
    expect(workstationCapacity).toBe(15);
  });
});