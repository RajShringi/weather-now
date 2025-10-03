import HourForecast from "./HourForecast";
import SelectDay from "./SelectDay";

export default function HourlyForecast() {
  return (
    <div className="grid grid-cols-1 gap-4 py-4 rounded-2xl bg-primary-800 ring ring-primary-600">
      <div className="flex items-center justify-between px-6">
        <h5 className="font-bold">Hourly forecast</h5>
        <SelectDay />
      </div>
      <div className="grid grid-cols-1 gap-4 px-6 max-h-[500px] overflow-y-auto">
        <HourForecast />
        <HourForecast />
        <HourForecast />
        <HourForecast />
        <HourForecast />
        <HourForecast />
        <HourForecast />
        <HourForecast />
        <HourForecast />
        <HourForecast />
        <HourForecast />
        <HourForecast />
        <HourForecast />
        <HourForecast />
        <HourForecast />
      </div>
    </div>
  );
}
