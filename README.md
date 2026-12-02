# Today's Weather: New York City & Chicago

A one-page Next.js site that shows current conditions and today's forecast for New York City and Chicago, using [WeatherAPI.com](https://www.weatherapi.com/).

## Setup

1. Get a free API key at <https://www.weatherapi.com/signup.aspx>.
2. Copy `.env.example` to `.env.local` and set the key:

   ```
   WEATHER_API_KEY=your_key_here
   ```

3. Install and run:

   ```
   npm install
   npm run dev
   ```

   Open <http://localhost:3000>.

## Caching

Weather is fetched in `src/lib/weather.ts` inside a `"use cache"` function with `cacheLife({ revalidate: 600 })`. WeatherAPI is called at most once every 10 minutes per city, and all other requests are served from the cache. The page is prerendered with the cached data and refreshed in the background. If a request fails, the error is cached for only 1 minute.

Dev mode can bypass caches. To see the real caching behavior, run `npm run build && npm start`. Each card shows a "Fetched by this site" timestamp, and the server logs a `[weather] Fetching WeatherAPI…` line on every real API call.

## Adding a city

Add an entry to `CITIES` in `src/lib/weather.ts`.

## Deploying to Vercel

Import the GitHub repo in Vercel, then add `WEATHER_API_KEY` under **Project Settings → Environment Variables** (or `vercel env add WEATHER_API_KEY`) before the first deploy. The key must be available at build time, because the page is prerendered.
