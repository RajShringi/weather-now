"use client";
import { useApp } from "@/hooks/useApp";
import HourForecast from "./HourForecast";
import SelectDay from "./SelectDay";
import { useEffect, useMemo, useState } from "react";

export default function HourlyForecast() {
  const { weatherData, weatherDataLoading } = useApp();
  const uniqueDays = useMemo(() => {
    if (!weatherData?.hourly?.time) return [];
    return [
      ...new Set(
        weatherData.hourly.time.map((t) =>
          t.toLocaleDateString("en-US", { weekday: "long" })
        )
      ),
    ];
  }, [weatherData?.hourly?.time]);

  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (!selected && uniqueDays.length > 0) {
      setSelected(uniqueDays[0]);
    }
  }, [uniqueDays, selected]);

  type FilterDataType = {
    time: Date[];
    temperature: number[];
    weather_code: number[];
  };

  const filterByDayHourlyForecast =
    weatherData?.hourly.time &&
    weatherData.hourly.time.reduce<FilterDataType>(
      (acc, time, index) => {
        const day = new Date(time).toLocaleDateString("en-US", {
          weekday: "long",
        });
        if (day === selected) {
          acc.time.push(time);
          acc.temperature.push(weatherData?.hourly?.temperature![index]);
          acc.weather_code.push(weatherData?.hourly?.weather_code![index]);
        }
        return acc;
      },
      { time: [], temperature: [], weather_code: [] }
    );

  return (
    <div className="grid grid-cols-1 gap-4 py-4 rounded-2xl bg-primary-800 ring ring-primary-600">
      <div className="flex items-center justify-between px-6">
        <h5 className="font-bold">Hourly forecast</h5>
        <SelectDay
          weatherDataLoading={weatherDataLoading}
          uniqueDays={uniqueDays}
          selected={selected}
          setSelected={setSelected}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 px-6 max-h-[500px] overflow-y-auto">
        {weatherDataLoading || !filterByDayHourlyForecast
          ? Array.from({ length: 7 }).map((_, i) => {
              return <HourForecast key={i} loading />;
            })
          : filterByDayHourlyForecast.time.map((t, index) => {
              return (
                <HourForecast
                  key={t ? String(t) : index}
                  temp={filterByDayHourlyForecast.temperature![index]}
                  time={filterByDayHourlyForecast.time[index]}
                  code={filterByDayHourlyForecast.weather_code![index]}
                />
              );
            })}
      </div>
    </div>
  );
}
