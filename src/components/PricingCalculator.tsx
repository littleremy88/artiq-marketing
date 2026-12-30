import { useState } from "react";
import { PLATFORM_FEE_PERCENT, formatUsd, platformFeeOn } from "@/lib/fees";

const CM_PER_INCH = 2.54;

const inputClass =
  "mt-1.5 w-full rounded-lg border border-ivory/15 bg-charcoal px-3 py-2.5 text-base text-ivory outline-none transition focus:border-gold";

function NumberField({
  label,
  value,
  onChange,
  step = "1",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  step?: string;
}) {
  return (
    <label className="block text-sm text-ivory/60">
      {label}
      <input
        type="number"
        inputMode="decimal"
        min="0"
        step={step}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass}
      />
    </label>
  );
}

const toNumber = (value: string): number => {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

const roundToFive = (amount: number): number => Math.round(amount / 5) * 5;

function Result({ label, price }: { label: string; price: number }) {
  return (
    <div className="rounded-xl border border-ivory/10 bg-charcoal p-5">
      <p className="text-sm text-ivory/55">{label}</p>
      <p className="mt-1 font-display text-4xl font-semibold text-gold">
        {price > 0 ? formatUsd(price) : "—"}
      </p>
      {price > 0 && (
        <p className="mt-2 text-sm leading-relaxed text-ivory/55">
          Sold on Artiq at this price, the {PLATFORM_FEE_PERCENT}% commission is{" "}
          {formatUsd(platformFeeOn(price))} and {formatUsd(price - platformFeeOn(price))} is
          yours.
        </p>
      )}
    </div>
  );
}

/** Two common pricing formulas side by side: by size, and by time plus materials. */
export default function PricingCalculator() {
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const [width, setWidth] = useState("16");
  const [height, setHeight] = useState("20");
  const [rate, setRate] = useState("2.5");
  const [hours, setHours] = useState("12");
  const [hourly, setHourly] = useState("30");
  const [materials, setMaterials] = useState("60");

  const toInches = unit === "cm" ? 1 / CM_PER_INCH : 1;
  const squareInches = toNumber(width) * toInches * toNumber(height) * toInches;
  const sizePrice = roundToFive(squareInches * toNumber(rate));
  const timePrice = roundToFive(toNumber(hours) * toNumber(hourly) + toNumber(materials));

  return (
    <div className="rounded-2xl border border-ivory/10 bg-charcoal-lift/40 p-5 md:p-7">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="font-display text-xl font-semibold text-ivory">Price by size</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <NumberField label={`Width (${unit})`} value={width} onChange={setWidth} />
            <NumberField label={`Height (${unit})`} value={height} onChange={setHeight} />
            <NumberField
              label="Rate per square inch ($)"
              value={rate}
              onChange={setRate}
              step="0.25"
            />
            <label className="block text-sm text-ivory/60">
              Units
              <select
                value={unit}
                onChange={(event) => setUnit(event.target.value === "cm" ? "cm" : "in")}
                className={inputClass}
              >
                <option value="in">Inches</option>
                <option value="cm">Centimeters</option>
              </select>
            </label>
          </div>
          <div className="mt-4">
            <Result label="Size-based price" price={sizePrice} />
          </div>
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold text-ivory">
            Price by time and materials
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <NumberField label="Hours worked" value={hours} onChange={setHours} step="0.5" />
            <NumberField label="Hourly rate ($)" value={hourly} onChange={setHourly} />
            <div className="col-span-2">
              <NumberField
                label="Materials and framing ($)"
                value={materials}
                onChange={setMaterials}
              />
            </div>
          </div>
          <div className="mt-4">
            <Result label="Time-based price" price={timePrice} />
          </div>
        </div>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-ivory/45">
        Results are rounded to the nearest $5. Treat them as a starting point and adjust for
        your sales history and what comparable artists charge.
      </p>
    </div>
  );
}
