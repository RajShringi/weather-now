"use client";
import DayForecast from "./DayForecast";
import { useApp } from "@/hooks/useApp";

export default function DailyForecast() {
  const { weatherData, weatherDataLoading } = useApp();

  return (
    <div className="flex flex-col justify-end gap-4">
      <h5 className="font-bold">Daily forecast</h5>
      <div className="grid gap-4 grid-cols-3 lg:grid-cols-7">
        {weatherDataLoading
          ? Array.from({ length: 7 }).map((_, i) => {
              return <DayForecast key={i} loading />;
            })
          : weatherData?.daily?.time.map((t, index) => {
              return (
                <DayForecast
                  key={t ? String(t) : index}
                  code={weatherData.daily.weather_code![index]}
                  min={weatherData.daily.temperature_min![index]}
                  max={weatherData.daily.temperature_max![index]}
                  time={weatherData.daily.time![index]}
                />
              );
            })}
      </div>
    </div>
  );
}
