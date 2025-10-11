export function formatDay(dateString: Date | string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    weekday: "short",
  });
}

export function formatDate(dateString: Date | string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTime(dateString: Date | string) {
  return new Date(dateString).toLocaleTimeString("en-US", {
    hour: "numeric",
    hour12: true, // shows 12-hour format with AM/PM
  });
}

export function convertTemperature(value: number, unit: "metric" | "imperial") {
  if (unit === "imperial") return Math.round((value * 9) / 5 + 32); // °C → °F
  return Math.round(value); // °C (metric)
}

export function convertWindSpeed(value: number, unit: "metric" | "imperial") {
  if (unit === "imperial") return +(value / 1.609).toFixed(1); // km/h → mph
  return +value.toFixed(1); // km/h (metric)
}

export function convertPrecipitation(
  value: number,
  unit: "metric" | "imperial"
) {
  if (unit === "imperial") return +(value / 25.4).toFixed(2); // mm → in
  return +value.toFixed(2); // mm (metric)
}
