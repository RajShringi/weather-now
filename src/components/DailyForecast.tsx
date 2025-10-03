import Image from "next/image";
import DayForecast from "./DayForecast";

export default function DailyForecast() {
  return (
    <div className="flex flex-col justify-end gap-4">
      <h5 className="font-bold">Daily forecast</h5>
      <div className="grid gap-4 grid-cols-3 lg:grid-cols-7">
        <DayForecast />
        <DayForecast />
        <DayForecast />
        <DayForecast />
        <DayForecast />
        <DayForecast />
        <DayForecast />
      </div>
    </div>
  );
}
