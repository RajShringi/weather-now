import CurrentWeather from "./CurrentWeather";
import DailyForecast from "./DailyForecast";
import HourlyForecast from "./HourlyForecast";

export default function WeatherReport() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
      {/* left */}
      <div className="grid grid-cols-1 gap-6">
        <CurrentWeather />
        <DailyForecast />
      </div>
      {/* right */}
      <HourlyForecast />
    </div>
  );
}
