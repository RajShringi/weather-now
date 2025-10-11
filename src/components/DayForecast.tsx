"use client";
import { convertTemperature, formatDay } from "@/lib/utils";
import WeatherCode from "./WeatherCode";
import { useApp } from "@/hooks/useApp";

interface DayForecastProps {
  loading?: boolean;
  time?: Date;
  min?: number;
  max?: number;
  code?: number;
}

export default function DayForecast({
  loading = false,
  time,
  min,
  max,
  code,
}: DayForecastProps) {
  const { unit } = useApp();
  if (loading) {
    return (
      <div className="animate-pulse text-center p-2 rounded-lg bg-primary-800 ring ring-primary-600 flex gap-4 flex-col justify-between">
        <div className="h-4 bg-primary-700 rounded w-1/2 mx-auto"></div>
        <div className="h-12 w-12 bg-primary-700 rounded-full mx-auto"></div>
        <div className="flex justify-between">
          <div className="h-4 w-8 bg-primary-700 rounded"></div>
          <div className="h-4 w-8 bg-primary-700 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center p-2 rounded-lg bg-primary-800 ring ring-primary-600 flex gap-4 flex-col justify-between">
      <span>{time ? formatDay(time) : " "}</span>
      <div className="flex items-center justify-center">
        {code !== undefined && <WeatherCode code={code} />}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm">{convertTemperature(max!, unit)}°</span>
        <span className="text-sm">{convertTemperature(min!, unit)}°</span>
      </div>
    </div>
  );
}
