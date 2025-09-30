"use client";
import Image from "next/image";
import UnitDropDown from "./UnitDropDown";
import { useState } from "react";

export default function Navbar() {
  const [show, setShow] = useState(false);
  return (
    <div className="py-4 sm:py-8 flex items-center justify-between">
      <Image
        src="/images/logo.svg"
        alt="logo"
        width={160}
        height={40}
        className="h-auto w-40 md:w-48"
        priority
      />

      <div className="relative">
        <button
          onClick={() => setShow((prev) => !prev)}
          className="flex items-center gap-2 bg-primary-800 px-3 py-2 rounded-lg cursor-pointer hover:bg-primary-700"
        >
          <Image
            src={"/images/icon-units.svg"}
            alt="icon-unit"
            width="14"
            height="14"
            className="w-auto h-auto"
          />
          <span className="text-sm">Units</span>
          <Image
            src={"/images/icon-dropdown.svg"}
            alt="icon-dropdown"
            width="10"
            height="10"
            className="w-auto h-auto"
          />
        </button>

        {show && <UnitDropDown />}
      </div>
    </div>
  );
}
