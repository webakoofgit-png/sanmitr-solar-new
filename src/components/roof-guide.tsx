import {
  roofCapacity,
  roofRanges,
  SOLAR_ASSUMPTIONS,
  maxMonthlyUnits,
} from "@/lib/solar-estimates";

export function RoofGuide({ area }: { area: number }) {
  const capacity = roofCapacity(area);
  return (
    <div className="mt-3 text-sm leading-6">
      {area > 0 && (
        <p aria-live="polite">
          {capacity
            ? "Largest listed size that meets the minimum area: " + capacity + " kW."
            : "The smallest listed system needs at least 70 sq ft."}
        </p>
      )}
      <details className="mt-3 rounded-lg border border-border px-4">
        <summary className="cursor-pointer py-3 font-semibold text-brand-teal">
          Roof area and monthly generation by system size
        </summary>
        <table className="mb-3 w-full text-left text-xs leading-5">
          <thead>
            <tr>
              <th>System</th>
              <th>Roof (sq ft)</th>
              <th>kWh/month</th>
            </tr>
          </thead>
          <tbody>
            {roofRanges.map(([min, max], i) => (
              <tr key={min + "-" + i} className="border-t border-border">
                <th scope="row" className="py-1.5">
                  {i + 1} kW
                </th>
                <td>
                  {min}–{max}
                </td>
                <td>{(i + 1) * SOLAR_ASSUMPTIONS.monthlyKwhPerKw}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="pb-4 text-xs leading-5 text-muted-foreground">
          The calculator uses the minimum area for each size. A site survey confirms the layout. For
          consumption above {maxMonthlyUnits} units per month, request a custom assessment.
        </p>
      </details>
    </div>
  );
}
