"use client";

import useDebounce from "@/hooks/useDebounce";
import { useQuery } from "@tanstack/react-query";
import { createContext, useContext, useState } from "react";

type AppContextType = {
  place: string;
  setPlace: (name: string) => void;
  cities: City[];
  isLoading: boolean;
  error: unknown;
};

type City = {
  id: number;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  admin1: string;
};

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [place, setPlace] = useState("");
  const debouncePlace = useDebounce(place);

  const fetchCities = async (city: string) => {
    try {
      const responses = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=5&language=en&format=json`
      );
      if (!responses.ok) throw new Error("Failed to fetch cities");
      return await responses.json();
    } catch (error) {
      throw new Error("Failed to fetch cities");
    }
  };

  const { data, error, isLoading } = useQuery({
    queryKey: ["cities", debouncePlace],
    queryFn: () => fetchCities(debouncePlace),
    enabled: !!debouncePlace,
  });
  const cities: City[] = data?.results || [];

  return (
    <AppContext.Provider value={{ place, setPlace, cities, isLoading, error }}>
      {children}
    </AppContext.Provider>
  );
};
