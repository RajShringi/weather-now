"use client";

import Image from "next/image";
import { useApp } from "@/hooks/useApp";

export default function Search() {
  const { place, setPlace, cities, isLoading, error } = useApp();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="flex flex-col gap-8 sm:items-center justify-center">
      <h1 className="text-5xl text-center">How's the sky looking today?</h1>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 items-center sm:justify-center w-auto sm:w-xl sm:flex-row relative"
      >
        <div className="relative w-full sm:flex-1">
          <div className="absolute top-1/2 left-4 -translate-y-1/2">
            <Image
              src={"/images/icon-search.svg"}
              alt="icon-search"
              height={18}
              width={18}
            />
          </div>
          <input
            type="text"
            name="place"
            value={place}
            placeholder="search for a place..."
            onChange={(e) => setPlace(e.target.value)}
            className="w-full pl-12 p-3 bg-primary-800 rounded-lg outline-primary-0 focus:outline-2 hover:bg-primary-700"
          ></input>

          {cities.length > 0 && (
            <div className="absolute w-full top-15 bg-primary-800 rounded-xl p-4">
              {cities.map((city: any) => (
                <div
                  key={city.id}
                  className="py-2 px-3 cursor-pointer hover:ring ring-primary-600 hover:bg-primary-700 rounded-xl"
                >
                  {city.name}, {city.admin1}, {city.country}
                </div>
              ))}
            </div>
          )}

          {isLoading && (
            <div className="absolute w-full top-15 bg-primary-800 rounded-xl p-4">
              <div className="flex gap-2 items-center">
                <Image
                  src={"/images/icon-loading.svg"}
                  alt="loading"
                  width={15}
                  height={15}
                  className="animate-spin"
                />
                <span>Search in progress</span>
              </div>
            </div>
          )}
        </div>
        <button className="w-full sm:w-auto p-3 px-6 bg-secondary-500 rounded-xl focus:outline-2 outline-secondary-500 outline-offset-2 hover:bg-secondary-700 cursor-pointer">
          Search
        </button>
      </form>
    </div>
  );
}
