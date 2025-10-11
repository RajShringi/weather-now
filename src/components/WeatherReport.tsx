"use client";

import { useApp } from "@/hooks/useApp";
import CurrentWeather from "./CurrentWeather";
import DailyForecast from "./DailyForecast";
import HourlyForecast from "./HourlyForecast";

export default function WeatherReport() {
  // Here I have to show the error state
  const { citiesError, cities } = useApp();
  if (cities && cities.length === 0) {
    return (
      <div className="text-center">
        <h3 className="font-bold text-2xl">No search results found!</h3>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
      {/* left */}
      <div className="grid grid-cols-1 gap-6">
        <CurrentWeather />
        <DailyForecast />
      </div>
      {/* right */}
      <HourlyForecast />
    </div>
  );
}
