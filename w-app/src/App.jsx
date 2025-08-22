import "./index.css";
import { useState } from "react";
import axios from "axios";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const API_KEY = "ecddb1682e21afc1a990a6fa8998bbcc";

  const fetchWeather = async () => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
      );
      setWeather(response.data);
    } catch (error) {
      console.error("Error fetching weather:", error);
      setWeather(null);
    }
  };
  const handleChange = (e) => {
    setCity(e.target.value);
  };

  return (
    <div className=" min-h-screen flex flex-col items-center justify-center bg-sky-400" >
      <h1 className="text-4xl font-bold text-black mb-7">Weather App</h1>
      <input
        value={city}
        onChange={handleChange}
        type="text"
        className="border px-4 py-2 rounded-md border-2"
        placeholder="Enter a city name"
        name="city"

      />
      <button
        onClick={fetchWeather}
        className=" mt-2 p-2 rounded-md bg-lime-500 font-bold"
      >
        Get Weather
      </button>

      <div className="mt-2 w-72 shadow-md border-2 rounded text-center bg-white p-6">
        {weather && (
          <>
            <h2 className="text-xl font-bold mb-2">{weather.name}</h2>
            <p className="font-bold">
              Temperature: {Math.round(weather.main.temp - 273.15)}°C
            </p>
            <p className="font-bold">
              Weather: {weather.weather[0].description}
            </p>
            <p className="font-bold">Wind : {weather.wind.speed} km/h</p>
            <p className="font-bold">Humidity: {weather.main.humidity}%</p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
