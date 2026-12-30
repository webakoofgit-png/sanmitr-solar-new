import { describe, expect, it } from "vitest";

import { estimateSolarSavings } from "@/lib/solar-estimates";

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
    [801, 8],
    [1000, 9],
    [1100, 10],
  ])("sizes %i units at %i kW", (units, kw) => {
    const estimate = estimateSolarSavings(units * 8);
    expect(estimate?.systemSizeKw).toBe(kw);
    expect(estimate?.monthlyGenerationKwh).toBe(kw * 120);
  });

  it("matches the example roof and limits savings to actual generation on a smaller roof", () => {
    expect(estimateSolarSavings(2400)?.roofLabel).toBe("200–230 sq ft");
    expect(estimateSolarSavings(10000, 8, 100)).toMatchObject({
      systemSizeKw: 1,
      annualSavingsInr: 11520,
    });
    expect(estimateSolarSavings(2400, 8, 65)).toBeNull();
  });

  it("does not calculate for a missing bill or zero tariff", () => {
    expect(estimateSolarSavings(0, 8)).toBeNull();
    expect(estimateSolarSavings(5_000, 0)).toBeNull();
  });
});
