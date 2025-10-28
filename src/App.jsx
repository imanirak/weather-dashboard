import React, { useState, useEffect } from "react";
import WeatherAppBar from "./components/AppBar";
import CurrentWeatherCard from "./components/CurrentWeatherCard";
import { Box } from "@mui/material";
import axios from "axios";

function App({ mode, setMode }) {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  const handleSearch = async (city) => {
    if (!city || !apiKey) {
      setError("City or API key is missing");
      return;
    }

    setError("");
    setWeather(null);
    setLoading(true);

    try {
      console.log("Searching city:", city);

      // 1️⃣ Get latitude & longitude
      const geoRes = await axios.get("https://api.openweathermap.org/geo/1.0/direct", {
        params: { q: city, limit: 1, appid: apiKey },
      });

      if (!geoRes.data || geoRes.data.length === 0) {
        setError("City not found");
        setLoading(false);
        return;
      }

      const { lat, lon, name } = geoRes.data[0];
      console.log("Geo params:", { lat, lon, apiKey });

      if (!lat || !lon) {
        setError("Invalid coordinates");
        setLoading(false);
        return;
      }

      // 2️⃣ Get current weather
      const weatherRes = await axios.get("https://api.openweathermap.org/data/2.5/weather", {
        params: { lat, lon, units: "metric", appid: apiKey },
      });

      console.log("Weather data:", weatherRes.data);

      setWeather({ ...weatherRes.data, name });
    } catch (err) {
      console.error("Error fetching weather:", err.response?.data || err.message);
      setError("Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  // Optional: load a default city
  useEffect(() => {
    handleSearch("New York");
  }, []);

  return (
    <>
      <WeatherAppBar mode={mode} setMode={setMode} onSearch={handleSearch} />
      <Box sx={{ mt: 8, p: 2 }}>
        <CurrentWeatherCard weather={weather} loading={loading} error={error} />
      </Box>
    </>
  );
}

export default App;
