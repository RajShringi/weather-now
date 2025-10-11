import Image from "next/image";
import React from "react";

const weatherIconMap: Record<number, { src: string; alt: string }> = {
  // 0
  0: { src: "/images/icon-sunny.webp", alt: "Clear sky" },

  // 1, 2, 3
  1: {
    src: "/images/icon-sunny.webp",
    alt: "Mainly clear, partly cloudy, or overcast",
  },
  2: {
    src: "/images/icon-partly-cloudy.webp",
    alt: "Mainly clear, partly cloudy, or overcast",
  },
  3: {
    src: "/images/icon-overcast.webp",
    alt: "Mainly clear, partly cloudy, or overcast",
  },

  // 45, 48
  45: { src: "/images/icon-fog.webp", alt: "Fog or depositing rime fog" },
  48: { src: "/images/icon-fog.webp", alt: "Fog or depositing rime fog" },

  // 51, 53, 55
  51: { src: "/images/icon-drizzle.webp", alt: "Light drizzle" },
  53: { src: "/images/icon-drizzle.webp", alt: "Moderate drizzle" },
  55: { src: "/images/icon-drizzle.webp", alt: "Dense drizzle" },

  // 56, 57
  56: {
    src: "/images/icon-drizzle.webp",
    alt: "Light freezing drizzle",
  },
  57: {
    src: "/images/icon-drizzle.webp",
    alt: "Dense freezing drizzle",
  },

  // 61, 63, 65
  61: { src: "/images/icon-rain.webp", alt: "Slight rain" },
  63: { src: "/images/icon-rain.webp", alt: "Moderate rain" },
  65: { src: "/images/icon-rain.webp", alt: "Heavy rain" },

  // 66, 67
  66: { src: "/images/icon-rain.webp", alt: "Light freezing rain" },
  67: { src: "/images/icon-rain.webp", alt: "Heavy freezing rain" },

  // 71, 73, 75
  71: { src: "/images/icon-snow.webp", alt: "Slight snowfall" },
  73: { src: "/images/icon-snow.webp", alt: "Moderate snowfall" },
  75: { src: "/images/icon-snow.webp", alt: "Heavy snowfall" },

  // 77
  77: { src: "/images/icon-snow.webp", alt: "Snow grains" },

  // 80, 81, 82
  80: { src: "/images/icon-rain.webp", alt: "Slight rain showers" },
  81: { src: "/images/icon-rain.webp", alt: "Moderate rain showers" },
  82: { src: "/images/icon-rain.webp", alt: "Violent rain showers" },

  // 85, 86
  85: { src: "/images/icon-snow.webp", alt: "Slight snow showers" },
  86: { src: "/images/icon-snow.webp", alt: "Heavy snow showers" },

  // 95, 96, 99
  95: {
    src: "/images/icon-storm.webp",
    alt: "Thunderstorm: slight or moderate",
  },
  96: {
    src: "/images/icon-storm.webp",
    alt: "Thunderstorm with slight hail",
  },
  99: {
    src: "/images/icon-storm.webp",
    alt: "Thunderstorm with heavy hail",
  },
};

export default function WeatherCode({
  code,
  width = 50,
  height = 50,
}: {
  code: number;
  width?: number;
  height?: number;
}) {
  const weather = weatherIconMap[code] || {
    src: "/images/icon-unknown.webp",
    alt: "Unknown weather condition",
  };

  return (
    <Image src={weather.src} alt={weather.alt} width={width} height={height} />
  );
}
