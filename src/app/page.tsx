import WeatherCard from "@/components/WeatherCard";
import { CITIES, getCityWeather } from "@/lib/weather";

export default async function Home() {
  const results = await Promise.all(
    CITIES.map((city) => getCityWeather(city.query)),
  );

  return (
    <main>
      <h1>Today&apos;s Weather</h1>
      {CITIES.map((city, i) => (
        <WeatherCard key={city.query} city={city.name} result={results[i]} />
      ))}
      <p>
        Data from <a href="https://www.weatherapi.com/">WeatherAPI.com</a>,
        refreshed at most every 10 minutes.
      </p>
    </main>
  );
}
