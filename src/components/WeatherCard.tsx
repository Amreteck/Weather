import Image from "next/image";
import type { WeatherResult } from "@/lib/weather";

type Props = {
  city: string;
  result: WeatherResult;
};

export default function WeatherCard({ city, result }: Props) {
  if (!result.ok) {
    return (
      <section>
        <h2>{city}</h2>
        <p role="alert">Weather unavailable: {result.error}</p>
      </section>
    );
  }

  const w = result.data;

  return (
    <section>
      <h2>{city}</h2>
      <p>
        <Image src={w.iconUrl} alt="" width={64} height={64} /> {w.condition}
      </p>
      <dl>
        <dt>Temperature</dt>
        <dd>
          {w.tempF}°F ({w.tempC}°C)
        </dd>

        <dt>Feels like</dt>
        <dd>
          {w.feelsLikeF}°F ({w.feelsLikeC}°C)
        </dd>

        <dt>High / Low</dt>
        <dd>
          {w.highF}°F / {w.lowF}°F ({w.highC}°C / {w.lowC}°C)
        </dd>

        <dt>Chance of rain</dt>
        <dd>{w.chanceOfRain}%</dd>

        <dt>Humidity</dt>
        <dd>{w.humidity}%</dd>

        <dt>Wind</dt>
        <dd>
          {w.windMph} mph {w.windDir}
        </dd>

        <dt>Sunrise / Sunset</dt>
        <dd>
          {w.sunrise} / {w.sunset}
        </dd>

        <dt>Local time</dt>
        <dd>{w.localTime}</dd>

        <dt>Last updated (WeatherAPI)</dt>
        <dd>{w.lastUpdated}</dd>

        <dt>Fetched by this site</dt>
        <dd>
          <time dateTime={w.fetchedAt}>{w.fetchedAt}</time>
        </dd>
      </dl>
    </section>
  );
}
