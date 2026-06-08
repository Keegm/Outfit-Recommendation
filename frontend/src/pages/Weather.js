// Outfit Recommender Project
// Weather JavaScript source code
//
// Author: Kyle Hong
// Version: 1.0
//

// AI (chatgpt) was used to help generate this page
// Prompt: How to make a weather page similar to 
// google weather with icons and animatics?

import { useState } from "react";
import "./Weather.css";
import { Link } from "react-router-dom";

export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = process.env.REACT_APP_WEATHER_KEY;

  const getWeather = async () => {
    if (!city.trim()) return;

    try {
      setError("");
      setWeather(null);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=imperial`
      );

      if (!response.ok) {
        setError("City not found.");
        return;
      }

      const data = await response.json();
      setWeather(data);

    } catch (err) {
      setError("Unable to fetch weather.");
    }
  };

  const getWeatherIcon = () => {
    if (!weather) return "";
    const condition = weather.weather[0].main.toLowerCase();

    if (condition.includes("cloud")) return "☁️";
    if (condition.includes("rain")) return "🌧️";
    if (condition.includes("clear")) return "☀️";
    if (condition.includes("snow")) return "❄️";
    if (condition.includes("storm")) return "⛈️";
    if (condition.includes("mist") || condition.includes("fog"))
      return "🌫️";

    return "🌡️";
  };

  return (
    <>
      <div className="WeatherPage">
        <Link to="/" className="BackButton">
          ← Back
        </Link>
        <h1 className="WeatherTitle">Weather</h1>

        <div className="WeatherSearchBox">
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="WeatherInput"
          />
          <button onClick={getWeather} className="WeatherButton">
            Search
          </button>
        </div>

        {error && <p className="Error">{error}</p>}

        {weather && (
          <div className="WeatherCard fadeIn">
            <div className="WeatherIcon">{getWeatherIcon()}</div>

            <h2 className="CityName">{weather.name}</h2>

            <div className="WeatherDetails">
              <p>Temperature: {weather.main.temp}°F</p>
              <p>Feels Like: {weather.main.feels_like}°F</p>
              <p>Humidity: {weather.main.humidity}%</p>
              <p>Condition: {weather.weather[0].description}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
