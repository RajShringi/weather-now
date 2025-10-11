"use client";

import { createContext, useState } from "react";
import useDebounce from "@/hooks/useDebounce";
import { useQuery } from "@tanstack/react-query";
import { fetchCities } from "@/lib/api/cities";
import { fetchWeather } from "@/lib/api/weather";

type AppContextType = {
  place: string;
  setPlace: (name: string) => void;
  cities: CityType[] | null;
  citiesLoading: boolean;
  citiesError: unknown;
  weatherData: WeatherDataType | undefined;
  weatherDataError: unknown;
  weatherDataLoading: boolean;
  selectedCity: CityType | null;
  setSelectedCity: (city: CityType) => void;
  unit: "metric" | "imperial";
  setUnit: (unit: "metric" | "imperial") => void;
};

export type CityType = {
  id: number;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  admin1: string;
};

export type WeatherDataType = {
  current: {
    time: Date;
    wind_speed: number;
    precipitation: number;
    weather_code: number;
    humidity: number;
    feelsLike: number;
    temperature: number;
  };
  hourly: {
    time: Date[];
    temperature: Float32Array | null;
    weather_code: Float32Array | null;
  };
  daily: {
    time: Date[];
    weather_code: Float32Array | null;
    temperature_max: Float32Array | null;
    temperature_min: Float32Array | null;
  };
};

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const defaultCity: CityType = {
    id: 1273294,
    name: "Delhi",
    latitude: 28.65195,
    longitude: 77.23149,
    country: "India",
    admin1: "Delhi",
  };
  const [place, setPlace] = useState("");
  const [selectedCity, setSelectedCity] = useState<CityType>(defaultCity);
  const debouncePlace = useDebounce(place);
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");

  const {
    data,
    error: citiesError,
    isLoading: citiesLoading,
  } = useQuery({
    queryKey: ["cities", debouncePlace],
    queryFn: () => fetchCities(debouncePlace),
    enabled: !!debouncePlace,
  });
  const cities: CityType[] = data?.results || null;

  const {
    data: weatherData,
    error: weatherDataError,
    isLoading: weatherDataLoading,
  } = useQuery({
    queryKey: ["weather", selectedCity],
    queryFn: () => {
      const lat = selectedCity?.latitude ?? 28.65195;
      const lon = selectedCity?.longitude ?? 77.23149;
      return fetchWeather(lat, lon);
    },
  });

  return (
    <AppContext.Provider
      value={{
        place,
        setPlace,
        cities,
        citiesLoading,
        citiesError,
        setSelectedCity,
        selectedCity,
        weatherData,
        weatherDataError,
        weatherDataLoading,
        unit,
        setUnit,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
