import Image from "next/image";

export default function CurrentWeather() {
  return (
    <div className="grid grid-cols-1 gap-6">
      <div
        className={
          "bg-[url('/images/bg-today-small.svg')] lg:bg-[url('/images/bg-today-large.svg')] w-full h-[280px] bg-cover rounded-2xl bg-center bg-no-repeat flex flex-col lg:flex-row items-center lg:justify-between gap-4 p-4"
        }
      >
        <div className="flex flex-col gap-1 text-center lg:text-left">
          <h3 className="text-3xl font-bold">Berlin, Germany</h3>
          <span className="text-primary-200">Tuesday, Aug 5, 2025</span>
        </div>
        <div className="flex items-center sm:gap-6">
          <Image
            src={"/images/icon-sunny.webp"}
            alt="sunny"
            width={120}
            height={120}
          />
          <span className="text-7xl sm:text-8xl font-bold italic">20°</span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="flex flex-col justify-between gap-2 p-4 rounded-lg bg-primary-800 ring ring-primary-600">
          <span className="text-primary-300 text-sm">Feels Like</span>
          <span className="text-2xl font-light">18°</span>
        </div>

        <div className="flex flex-col justify-between gap-2 p-4 rounded-lg bg-primary-800 ring ring-primary-600">
          <span className="text-primary-300 text-sm">Humidity</span>
          <span className="text-2xl font-light">46%</span>
        </div>

        <div className="flex flex-col justify-between gap-2 p-4 rounded-lg bg-primary-800 ring ring-primary-600">
          <span className="text-primary-300 text-sm">Wind</span>
          <span className="text-2xl font-light">40 Km/h</span>
        </div>

        <div className="flex flex-col justify-between gap-2 p-4 rounded-lg bg-primary-800 ring ring-primary-600">
          <span className="text-primary-300 text-sm">Precipitation</span>
          <span className="text-2xl font-light">0 mm</span>
        </div>
      </div>
    </div>
  );
}
