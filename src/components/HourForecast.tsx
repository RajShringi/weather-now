"use client";
import { convertTemperature, formatTime } from "@/lib/utils";
import WeatherCode from "./WeatherCode";
import { useApp } from "@/hooks/useApp";

interface HourForecastProps {
  time?: Date;
  temp?: number;
  code?: number;
  loading?: boolean;
}

export default function HourForecast({
  time,
  temp,
  code,
  loading = false,
}: HourForecastProps) {
  const { unit } = useApp();
  if (loading) {
    return (
      <div className="animate-pulse flex items-center justify-between px-2 py-2 bg-primary-700 rounded-lg">
        <div className="flex items-center gap-2">
          <div className="h-12 w-12 bg-primary-600 rounded-full mx-auto"></div>
          <div className="h-4 w-8 bg-primary-600 rounded"></div>
        </div>
        <div className="h-4 w-8 bg-primary-600 rounded"></div>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-between px-2 py-1 bg-primary-700 rounded-lg">
      <div className="flex items-center">
        {code !== undefined && <WeatherCode code={code} />}
        <div>{time ? formatTime(time) : " "}</div>
      </div>
      {temp !== null ? <span>{convertTemperature(temp!, unit)}°</span> : " "}
    </div>
  );
}
