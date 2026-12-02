import "server-only";
import { cacheLife } from "next/cache";

/** Cities shown on the page. Add an entry here to show another city. */
export const CITIES = [
  { name: "New York City", query: "New York" },
  { name: "Chicago", query: "Chicago" },
] as const;

export type CityWeather = {
  location: string;
  localTime: string;
  lastUpdated: string;
  fetchedAt: string;
  condition: string;
  iconUrl: string;
  tempF: number;
  tempC: number;
  feelsLikeF: number;
  feelsLikeC: number;
  highF: number;
  lowF: number;
  highC: number;
  lowC: number;
  humidity: number;
  windMph: number;
  windDir: string;
  chanceOfRain: number;
  sunrise: string;
  sunset: string;
};

export type WeatherResult =
  | { ok: true; data: CityWeather }
  | { ok: false; error: string };

/** The subset of WeatherAPI's forecast.json response that we use. */
type ForecastResponse = {
  location: { name: string; region: string; localtime: string };
  current: {
    last_updated: string;
    temp_f: number;
    temp_c: number;
    feelslike_f: number;
    feelslike_c: number;
    humidity: number;
    wind_mph: number;
    wind_dir: string;
    condition: { text: string; icon: string };
  };
  forecast: {
    forecastday: {
      day: {
        maxtemp_f: number;
        mintemp_f: number;
        maxtemp_c: number;
        mintemp_c: number;
        daily_chance_of_rain: number;
      };
      astro: { sunrise: string; sunset: string };
    }[];
  };
};

const API_URL = "https://api.weatherapi.com/v1/forecast.json";

/**
 * Today's weather for one city.
 *
 * Cached per city: WeatherAPI is called at most once every 10 minutes and
 * every other request is served from the cache. Failures are returned (not
 * thrown) and cached for only 1 minute so the page recovers quickly.
 */
export async function getCityWeather(query: string): Promise<WeatherResult> {
  "use cache";

  const result = await fetchCityWeather(query);

  if (result.ok) {
    cacheLife({ stale: 300, revalidate: 600, expire: 3600 });
  } else {
    cacheLife({ stale: 30, revalidate: 60, expire: 300 });
  }

  return result;
}

async function fetchCityWeather(query: string): Promise<WeatherResult> {
  const apiKey = process.env.WEATHER_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      error: "WEATHER_API_KEY is not set. Add it to .env.local and restart.",
    };
  }

  const url = new URL(API_URL);
  url.search = new URLSearchParams({
    key: apiKey,
    q: query,
    days: "1",
    aqi: "no",
    alerts: "no",
  }).toString();

  try {
    console.log(`[weather] Fetching WeatherAPI for "${query}"`);
    const res = await fetch(url);
    const body = await res.json();

    if (!res.ok) {
      const message = body?.error?.message ?? res.statusText;
      return { ok: false, error: `WeatherAPI error (${res.status}): ${message}` };
    }

    const { location, current, forecast } = body as ForecastResponse;
    const today = forecast.forecastday[0];

    return {
      ok: true,
      data: {
        location: `${location.name}, ${location.region}`,
        localTime: location.localtime,
        lastUpdated: current.last_updated,
        fetchedAt: new Date().toISOString(),
        condition: current.condition.text,
        iconUrl: `https:${current.condition.icon}`,
        tempF: current.temp_f,
        tempC: current.temp_c,
        feelsLikeF: current.feelslike_f,
        feelsLikeC: current.feelslike_c,
        highF: today.day.maxtemp_f,
        lowF: today.day.mintemp_f,
        highC: today.day.maxtemp_c,
        lowC: today.day.mintemp_c,
        humidity: current.humidity,
        windMph: current.wind_mph,
        windDir: current.wind_dir,
        chanceOfRain: today.day.daily_chance_of_rain,
        sunrise: today.astro.sunrise,
        sunset: today.astro.sunset,
      },
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, error: `Could not reach WeatherAPI: ${message}` };
  }
}
