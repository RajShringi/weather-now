import Image from "next/image";

export default function DayForecast() {
  return (
    <div className="text-center p-2 rounded-lg bg-primary-800 ring ring-primary-600 flex gap-4 flex-col justify-between">
      <span>Tue</span>
      <div className="flex items-center justify-center">
        <Image
          src={"/images/icon-rain.webp"}
          alt="drizzle"
          width={50}
          height={50}
        />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs">20°</span>
        <span className="text-xs">14°</span>
      </div>
    </div>
  );
}
