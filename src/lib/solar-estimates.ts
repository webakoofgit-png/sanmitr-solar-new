export const SOLAR_ASSUMPTIONS = {
  monthlyKwhPerKw: 120,
  tariff: 8,
  targetBillOffset: 0.8,
  estimatedInstalledCostPerKw: 55_000,
  estimatedGridEmissionsKgPerKwh: 0.7,
} as const;

// Inclusive upper limits. The supplied 300-unit example belongs to the 3 kW band.
export const usageLimits = [100, 200, 300, 450, 600, 700, 800] as const;
export const roofRanges = [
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

export const maxMonthlyUnits = usageLimits[usageLimits.length - 1]!;
export function roofCapacity(area: number) {
  return roofRanges.filter(([minimum]) => area >= minimum).length;
}

export function estimateSolarSavings(
  monthlyBillInr: number,
  tariffInrPerKwh: number = SOLAR_ASSUMPTIONS.tariff,
  area = 0,
) {
  if (!Number.isFinite(monthlyBillInr) || monthlyBillInr <= 0) return null;
  if (!Number.isFinite(tariffInrPerKwh) || tariffInrPerKwh <= 0) return null;
  const monthlyUnits = monthlyBillInr / tariffInrPerKwh;
  if (!Number.isFinite(area) || area < 0) return null;
  const requestedKw = usageLimits.findIndex((limit) => monthlyUnits <= limit) + 1;
  if (!requestedKw) return null;
  const systemSizeKw = area > 0 ? Math.min(requestedKw, roofCapacity(area)) : requestedKw;
  const roof = roofRanges[systemSizeKw - 1];
  if (!roof) return null;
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
    roofLabel: `${roof[0]}–${roof[1]} sq ft`,
    provisional: systemSizeKw >= 5,
    roofLimited: systemSizeKw < requestedKw,
    estimatedPaybackYears:
      (systemSizeKw * SOLAR_ASSUMPTIONS.estimatedInstalledCostPerKw) / annualSavingsInr,
    annualCarbonReductionKg:
      monthlyGenerationKwh * 12 * SOLAR_ASSUMPTIONS.estimatedGridEmissionsKgPerKwh,
  };
}
