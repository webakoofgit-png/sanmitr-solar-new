export const SOLAR_ASSUMPTIONS = {
  monthlyKwhPerKw: 120,
  tariff: 8,
  targetBillOffset: 0.8,
  estimatedInstalledCostPerKw: 55_000,
  estimatedGridEmissionsKgPerKwh: 0.7,
} as const;

// Inclusive upper limits. The supplied 300-unit example belongs to the 3 kW band.
const limits = [100, 200, 300, 450, 600, 700, 800];
const roofs = [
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
] as const;

export function estimateSolarSavings(
  monthlyBillInr: number,
  tariffInrPerKwh: number = SOLAR_ASSUMPTIONS.tariff,
  area = 0,
) {
  if (!Number.isFinite(monthlyBillInr) || monthlyBillInr <= 0) return null;
  if (!Number.isFinite(tariffInrPerKwh) || tariffInrPerKwh <= 0) return null;
  const monthlyUnits = monthlyBillInr / tariffInrPerKwh;
  const band = limits.findIndex((limit) => monthlyUnits <= limit);
  // Continue in 100-unit increments above the supplied table.
  const requestedKw = band < 0 ? Math.ceil(monthlyUnits / 100) - 1 : band + 1;
  const systemSizeKw =
    area > 0 && area < 610
      ? Math.min(requestedKw, roofs.filter(([min]) => min <= area).length)
      : requestedKw;
  if (!systemSizeKw) return null;
  const roof = roofs[systemSizeKw - 1];
  const monthlyGenerationKwh = systemSizeKw * SOLAR_ASSUMPTIONS.monthlyKwhPerKw;
  const annualSavingsInr =
    Math.min(
      monthlyGenerationKwh * tariffInrPerKwh,
      monthlyBillInr * SOLAR_ASSUMPTIONS.targetBillOffset,
    ) * 12;
  return {
    monthlyUnits,
    systemSizeKw,
    monthlyGenerationKwh,
    annualSavingsInr,
    roofLabel: roof ? `${roof[0]}–${roof[1]} sq ft` : "Site review",
    provisional: band < 0 || systemSizeKw >= 5,
    roofLimited: systemSizeKw < requestedKw,
    estimatedPaybackYears:
      (systemSizeKw * SOLAR_ASSUMPTIONS.estimatedInstalledCostPerKw) / annualSavingsInr,
    annualCarbonReductionKg:
      monthlyGenerationKwh * 12 * SOLAR_ASSUMPTIONS.estimatedGridEmissionsKgPerKwh,
  };
}
