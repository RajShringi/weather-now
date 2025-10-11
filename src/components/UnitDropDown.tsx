"use client";
import UnitSection from "./UnitSection";
import { useApp } from "@/hooks/useApp";

export default function UnitDropDown() {
  const { unit, setUnit } = useApp();
  return (
    <div className="absolute z-10 top-9 pt-2 right-0 w-[200px]">
      <div className="text-sm flex flex-col gap-2 py-1 px-2 rounded-lg bg-primary-800 ring ring-primary-600">
        <button
          onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}
          className="py-2 px-2 text-left rounded-lg hover:bg-primary-700 cursor-pointer"
        >
          {unit === "metric" ? "Switch to Imperial" : "Switch to Metric"}
        </button>
        <div className="divide-y divide-primary-600 flex flex-col gap-2">
          <UnitSection
            title="Temperature"
            options={[
              { value: "Celsius (°C)", unit: "metric" },
              { value: "Fahrenheit (°F)", unit: "imperial" },
            ]}
            unit={unit}
          />

          <UnitSection
            title="Wind Speed"
            options={[
              { value: "Km/h", unit: "metric" },
              { value: "mph", unit: "imperial" },
            ]}
            unit={unit}
          />

          <UnitSection
            title="Precipitation"
            options={[
              { value: "Millimeters (mm)", unit: "metric" },
              { value: "Inches (in)", unit: "imperial" },
            ]}
            unit={unit}
          />
        </div>
      </div>
    </div>
  );
}
