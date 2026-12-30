import { describe, expect, it } from "vitest";

import { estimateSolarSavings, roofCapacity, roofRanges } from "@/lib/solar-estimates";

describe("solar savings estimate", () => {
  it("estimates an 80% bill offset for a ₹5,000 bill at ₹8 per kWh", () => {
    const estimate = estimateSolarSavings(5_000, 8);

    expect(estimate?.monthlyGenerationKwh).toBe(720);
    expect(estimate?.annualSavingsInr).toBe(48_000);
    expect(estimate?.systemSizeKw).toBe(6);
  });

  it.each([
    [100, 1],
    [101, 2],
    [200, 2],
    [300, 3],
    [301, 4],
    [450, 4],
    [451, 5],
    [600, 5],
    [601, 6],
    [700, 6],
    [701, 7],
    [800, 7],
    [201, 3],
    [550, 5],
  ])("sizes %i units at %i kW", (units, kw) => {
    const estimate = estimateSolarSavings(units * 8);
    expect(estimate?.systemSizeKw).toBe(kw);
    expect(estimate?.monthlyGenerationKwh).toBe(kw * 120);
  });

  it("matches the example roof and limits savings to actual generation on a smaller roof", () => {
    expect(estimateSolarSavings(2400)?.roofLabel).toBe("200–230 sq ft");
    expect(estimateSolarSavings(6000, 8, 100)).toMatchObject({
      systemSizeKw: 1,
      annualSavingsInr: 11520,
    });
    expect(estimateSolarSavings(2400, 8, 65)).toBeNull();
  });

  it.each([0, 609, 610, 611, 1000])("does not invent a band over 800 units at %i sq ft", (area) => {
    expect(estimateSolarSavings(801 * 8, 8, area)).toBeNull();
    expect(estimateSolarSavings(50000, 8, area)).toBeNull();
  });

  it("does not remove the roof constraint at 610 sq ft", () => {
    for (const area of [609, 610, 611]) {
      expect(estimateSolarSavings(6400, 8, area)?.systemSizeKw).toBe(7);
    }
  });

  it("uses the supplied roof minimums, including shared ranges", () => {
    expect(roofRanges).toEqual([
      [70, 80],
      [130, 150],
      [200, 230],
      [260, 300],
      [320, 350],
      [320, 350],
      [440, 470],
      [440, 470],
      [570, 610],
      [570, 610],
    ]);
    expect([69, 70, 130, 200, 260, 320, 440, 570, 610].map(roofCapacity)).toEqual([
      0, 1, 2, 3, 4, 6, 8, 10, 10,
    ]);
    expect(estimateSolarSavings(4800, 8, 320)?.systemSizeKw).toBe(5);
    expect(estimateSolarSavings(5600, 8, 320)?.systemSizeKw).toBe(6);
  });

  it("does not calculate for a missing bill or zero tariff", () => {
    expect(estimateSolarSavings(0, 8)).toBeNull();
    expect(estimateSolarSavings(5_000, 0)).toBeNull();
  });
});
