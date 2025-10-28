import React from "react";
import "../CurrentWeatherCard.css";

export default function CurrentWeatherCard({ weather, loading, error }) {
  if (loading) return <p style={{ textAlign: "center" }}>Fetching weather...</p>;
  if (error) return <p style={{ color: "red", textAlign: "center" }}>{error}</p>;
  if (!weather) return <p style={{ textAlign: "center" }}>Search for a city 🌍</p>;

  const { name, main, weather: weatherDetails, wind } = weather;
  const icon = weatherDetails[0].icon; // OpenWeather icon code
  const iconUrl = `http://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <div className="current-weather-card">
      <img src={iconUrl} alt={weatherDetails[0].description} className="current-weather-icon" />

      <div className="weather-info">
        <div className="weather-city">{name}</div>

        <div className="weather-temp">
          {Math.round(main.temp)}°C / {Math.round(main.temp * 9 / 5 + 32)}°F
        </div>

        <div className="weather-temp-range">
          Min: {Math.round(main.temp_min)}°C | Max: {Math.round(main.temp_max)}°C
        </div>

        <div className="weather-details">
          Humidity: {main.humidity}% | Wind: {wind.speed} m/s | {weatherDetails[0].description}
        </div>
      </div>
    </div>
  );
}
