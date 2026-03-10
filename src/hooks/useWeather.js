import { useEffect, useState } from "react";
import { fetchMetar } from "../services/weatherService";

export default function useWeather(airports) {
  const [weatherData, setWeatherData] = useState({});

  useEffect(() => {
    async function loadWeather() {
      const results = {};

      await Promise.all(
        airports.map(async (airport) => {
          try {
            const data = await fetchMetar(airport.code);
            results[airport.code] = data;
          } catch (err) {
            console.error("Weather error:", err);
          }
        }),
      );

      setWeatherData(results);
    }

    loadWeather();
  }, [airports]);

  return weatherData;
}
