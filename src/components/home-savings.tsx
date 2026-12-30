import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import {
  estimateSolarSavings,
  maxMonthlyUnits,
  usageLimits,
  SOLAR_ASSUMPTIONS,
} from "@/lib/solar-estimates";

const format = (value: number) => value.toLocaleString("en-IN");
const tariff = SOLAR_ASSUMPTIONS.tariff;

export function HomeSavings() {
  const [byBill, setByBill] = useState(false);
  const [input, setInput] = useState("300");
  const amount = Number(input);
  const bill = byBill ? amount : amount * tariff;
  const estimate = bill <= 100000000 ? estimateSolarSavings(bill) : null;
  const max = byBill ? maxMonthlyUnits * tariff : maxMonthlyUnits;
  const label = byBill ? "Monthly electricity bill" : "Monthly units consumed";

  function switchMode(next: boolean) {
    if (next === byBill) return;
    if (input) setInput(String(next ? bill : bill / tariff));
    setByBill(next);
  }

  return (
    <section className="home-calculator brand-surface-band py-12 md:py-16">
      <div className="site-wrap grid gap-10 min-[641px]:max-w-[calc(100%-10rem)] lg:grid-cols-2 lg:gap-16">
        <div data-enter="left">
          <p className="eyebrow">Your solar savings</p>
          <h2 className="section-heading mt-5">Discover what solar could save you.</h2>
          <div
            role="group"
            aria-label="Estimate by"
            className="mt-7 grid grid-cols-2 rounded-xl bg-white p-1"
          >
            {["Monthly units consumed", "Monthly electricity bill"].map((text, i) => (
              <button
                key={text}
                type="button"
                aria-pressed={byBill === (i === 1)}
                onClick={() => switchMode(i === 1)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-brand-teal aria-pressed:bg-brand-teal aria-pressed:text-white"
              >
                {text}
              </button>
            ))}
          </div>
          <label className="field-label mt-6" htmlFor="home-usage">
            {label}
          </label>
          <div className="input-prefix mt-2">
            {byBill && <span>₹</span>}
            <input
              id="home-usage"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            {!byBill && <span>kWh</span>}
          </div>
          <input
            type="range"
            aria-label={`Adjust ${label.toLowerCase()}`}
            className="range-input"
            min={0}
            max={max}
            step={1}
            value={Math.max(0, Math.min(max, amount))}
            onChange={(e) => setInput(e.target.value)}
          />
          <div className="range-hints">
            <span>0</span>
            <span>{byBill ? "₹" + format(max) : format(max) + " kWh"}</span>
          </div>
          <div
            className="bill-presets"
            role="group"
            aria-label={byBill ? "Common bills" : "Monthly use in kWh"}
          >
            {(byBill ? usageLimits.map((limit) => limit * tariff) : usageLimits).map(
              (end, index) => (
                <button
                  key={end}
                  type="button"
                  className="rounded-md"
                  aria-pressed={
                    byBill
                      ? amount === end
                      : amount > (usageLimits[index - 1] ?? 0) && amount <= end
                  }
                  onClick={() => setInput(String(end))}
                >
                  {byBill ? "₹" + format(end) : `${usageLimits[index - 1] ?? 0}–${format(end)}`}
                </button>
              ),
            )}
          </div>
          <p className="text-xs leading-5 text-muted-foreground">
            {byBill
              ? "You can adjust the tariff in your personalized estimate."
              : "Choose a range to use its upper value, or enter your exact consumption."}
          </p>
        </div>
        <div className="estimate-panel !static rounded-2xl" data-enter="right">
          <p className="eyebrow eyebrow-light">Your solar snapshot</p>
          <div aria-live="polite" aria-atomic="true">
            <p className="mt-7 text-sm text-white/75">Recommended system size</p>
            <p className="mt-2 font-display text-5xl font-semibold">
              {estimate ? format(estimate.systemSizeKw) + " kW" : "—"}
            </p>
            <div className="estimate-divider" />
            <div className="estimate-result">
              {[
                ["Monthly consumption", bill > 0 ? format(bill / tariff) + " kWh" : null],
                ["Roof area needed", estimate?.roofLabel ?? null],
                ["Monthly generation", estimate && format(estimate.monthlyGenerationKwh) + " kWh"],
                [
                  "Potential annual savings",
                  estimate && "₹" + format(Math.round(estimate.annualSavingsInr)),
                ],
              ].map(([key, value]) => (
                <div key={key}>
                  <span>{key}</span>
                  <strong className="text-right">{value ?? "—"}</strong>
                </div>
              ))}
            </div>
            {!estimate && (
              <p className="mt-4 text-sm">
                {amount > max
                  ? "Above 800 units per month, request a site assessment for sizing."
                  : "Enter a positive monthly amount."}
              </p>
            )}
            {estimate?.provisional && (
              <p className="mt-4 text-sm text-brand-orange">
                Please confirm system size with a site survey.
              </p>
            )}
          </div>
          <p className="mt-6 text-xs leading-5 text-white/70">
            Estimates assume ₹{tariff} per kWh, {SOLAR_ASSUMPTIONS.monthlyKwhPerKw} kWh per kW each
            month and up to 80% bill savings. Actual output varies by site.
          </p>
          <Link
            to="/calculator"
            state={bill > 0 && bill <= 100000000 ? { bill } : null}
            className="admin-save !bg-brand-orange !text-brand-ink"
          >
            Personalize my estimate <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
