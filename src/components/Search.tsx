"use client";

import Image from "next/image";
import { useState } from "react";

export default function Search() {
  const [place, setPlace] = useState("");
  return (
    <div className="flex flex-col gap-8 sm:items-center justify-center">
      <h1 className="text-5xl text-center">How's the sky looking today?</h1>
      <form className="flex flex-col gap-4 items-center sm:justify-center w-auto sm:w-xl sm:flex-row">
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
        </div>
        <button className="w-full sm:w-auto p-3 px-6 bg-secondary-500 rounded-xl focus:outline-2 outline-secondary-500 outline-offset-2 hover:bg-secondary-700 cursor-pointer">
          Search
        </button>
      </form>
    </div>
  );
}
