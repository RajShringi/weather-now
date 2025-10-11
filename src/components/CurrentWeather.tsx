"use client";
import { useApp } from "@/hooks/useApp";
import {
  convertPrecipitation,
  convertTemperature,
  convertWindSpeed,
  formatDate,
} from "@/lib/utils";
import WeatherCode from "./WeatherCode";

export default function CurrentWeather() {
  const { weatherData, weatherDataLoading, selectedCity, unit } = useApp();

  return (
    <div className="grid grid-cols-1 gap-6">
      {weatherDataLoading ? (
        <Loading />
      ) : (
        <div
          className={
            "bg-[url('/images/bg-today-small.svg')] lg:bg-[url('/images/bg-today-large.svg')] w-full h-[280px] bg-cover rounded-2xl bg-center bg-no-repeat flex flex-col lg:flex-row items-center lg:justify-between gap-4 p-4"
          }
        >
          <div className="flex flex-col gap-1 text-center lg:text-left">
            <h3 className="text-3xl font-bold">
              {selectedCity && selectedCity.name},{" "}
              {selectedCity && selectedCity.country}
            </h3>
            <span className="text-primary-200">
              {weatherData && formatDate(weatherData.current.time)}
            </span>
          </div>
          <div className="flex items-center sm:gap-6">
            {weatherData?.current !== undefined && (
              <WeatherCode
                code={weatherData?.current.weather_code}
                width={120}
                height={120}
              />
            )}
            <span className="text-7xl sm:text-8xl font-bold italic">
              {weatherData &&
                convertTemperature(weatherData.current.temperature, unit)}
              °
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="flex flex-col justify-between gap-2 p-4 rounded-lg bg-primary-800 ring ring-primary-600">
          <span className="text-primary-300 text-sm">Feels Like</span>
          {weatherDataLoading && <span className="text-2xl font-light">-</span>}
          {weatherData && (
            <span className="text-2xl font-light">
              {convertTemperature(weatherData.current.feelsLike, unit)}°
            </span>
          )}
        </div>

        <div className="flex flex-col justify-between gap-2 p-4 rounded-lg bg-primary-800 ring ring-primary-600">
          <span className="text-primary-300 text-sm">Humidity</span>
          {weatherDataLoading && <span className="text-2xl font-light">-</span>}
          {weatherData && (
            <span className="text-2xl font-light">
              {weatherData.current.humidity}%
            </span>
          )}
        </div>

        <div className="flex flex-col justify-between gap-2 p-4 rounded-lg bg-primary-800 ring ring-primary-600">
          <span className="text-primary-300 text-sm">Wind</span>
          {weatherDataLoading && <span className="text-2xl font-light">-</span>}
          {weatherData && (
            <span className="text-2xl font-light">
              {convertWindSpeed(weatherData.current.wind_speed, unit)}{" "}
              {unit === "metric" ? "km/h" : "mph"}
            </span>
          )}
        </div>

        <div className="flex flex-col justify-between gap-2 p-4 rounded-lg bg-primary-800 ring ring-primary-600">
          <span className="text-primary-300 text-sm">Precipitation</span>
          {weatherDataLoading && <span className="text-2xl font-light">-</span>}
          {weatherData && (
            <span className="text-2xl font-light">
              {convertPrecipitation(weatherData.current.precipitation, unit)}{" "}
              {unit === "metric" ? "mm" : "in"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function Loading() {
  return (
    <div
      className={
        "w-full h-[280px] rounded-2xl  flex items-center justify-center bg-primary-800"
      }
    >
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center justify-center gap-1">
          <div className="w-4 h-4 rounded-full bg-primary-200 animate-bounce [animation-delay:0ms]"></div>
          <div className="w-4 h-4 rounded-full bg-primary-200 animate-bounce [animation-delay:150ms]"></div>
          <div className="w-4 h-4 rounded-full bg-primary-200 animate-bounce [animation-delay:300ms]"></div>
        </div>
        <div className="text-primary-200">Loading...</div>
      </div>
    </div>
  );
}
