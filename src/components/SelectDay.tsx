"use client";
import Image from "next/image";
import { useState } from "react";

export default function SelectDay({
  weatherDataLoading,
  uniqueDays,
  selected,
  setSelected,
}: {
  weatherDataLoading: boolean;
  uniqueDays: string[];
  selected: string | null;
  setSelected: (day: string) => void;
}) {
  if (weatherDataLoading) {
    return (
      <div>
        <div
          onClick={() => setShow((prev) => !prev)}
          className="flex items-center gap-6 bg-primary-600 rounded-lg px-3 py-2 text-sm relative cursor-pointer"
        >
          <Image
            src={"/images/icon-dropdown.svg"}
            alt="dropdown"
            width={10}
            height={10}
          />
          -
        </div>
      </div>
    );
  }

  const [show, setShow] = useState(false);

  return (
    <div>
      <div
        onClick={() => setShow((prev) => !prev)}
        className="flex items-center gap-2 bg-primary-600 rounded-lg px-3 py-2 text-sm relative cursor-pointer"
      >
        <span>{selected}</span>
        <Image
          src={"/images/icon-dropdown.svg"}
          alt="dropdown"
          width={10}
          height={10}
        />
        {show && (
          <div className="absolute z-20 top-12 right-0 w-[180px] flex flex-col justify-start py-1 px-2 rounded-lg bg-primary-800 ring ring-primary-600">
            {uniqueDays.map((day) => (
              <button
                onClick={() => setSelected(day)}
                key={day}
                className={`text-left py-2 px-2 rounded-lg hover:bg-primary-700 cursor-pointer ${
                  selected === day ? "bg-primary-700" : ""
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
