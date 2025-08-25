import React, { useState, useEffect } from "react";
import { IoWater } from "react-icons/io5";
import { FaWind } from "react-icons/fa";
import { motion } from "framer-motion";
import axios from "axios";

const WeatherCard = () => {
  const [unit, setUnit] = useState("°C");
  const [city, setCity] = useState("Lahore");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=27ae93d2ab80f43cd94070d5c483df2f&units=metric`
      );
      setWeather(response.data);
    } catch (error) {
      console.log(error);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const convertTemp = (temp) => {
    if (unit === "°F") {
      return ((temp * 9) / 5 + 32).toFixed(1);
    }
    return temp.toFixed(1);
  };

  return (
    <motion.div
      className="p-10 bg-white rounded-2xl shadow-2xl max-w-sm mx-auto text-center space-y-6 m-10"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-2xl font-bold text-gray-800">Weather Info</h1>

      {loading ? (
        <motion.p
          className="text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          Loading...
        </motion.p>
      ) : weather ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          <motion.img
            src={`/${weather.weather[0].icon}.png`}
            alt="weather icon"
            className="w-20 h-20"
            style={{ filter: "drop-shadow(0 5px 8px rgba(0, 0, 0, 0.2))" }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 150 }}
          />
          <p className="text-4xl font-semibold text-gray-700">
            {convertTemp(weather.main.temp)}
            {unit}
          </p>
          <p className="text-gray-500 text-lg capitalize">
            {weather.weather[0].description}
          </p>
        </motion.div>
      ) : (
        <p className="text-red-500">City not found</p>
      )}

      {/* Input Section */}
      <motion.div
        className="flex flex-col gap-2 justify-center items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-400"
          >
            <option value="°C">°C</option>
            <option value="°F">°F</option>
          </select>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          onClick={fetchWeather}
          className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white font-medium hover:opacity-90 transition duration-300 cursor-pointer my-2"
        >
          Get Weather
        </motion.button>
      </motion.div>

      {/* Extra Info */}
      {weather && (
        <motion.div
          className="grid grid-cols-2 gap-6 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <motion.div
            className="flex flex-col items-center bg-gray-50 p-4 rounded-lg shadow-md"
            whileHover={{ scale: 1.05 }}
          >
            <IoWater className="text-blue-500 text-3xl" />
            <h2 className="text-lg font-semibold text-gray-700 mt-2">
              Humidity
            </h2>
            <p className="text-gray-600 text-xl">{weather.main.humidity}%</p>
          </motion.div>

          <motion.div
            className="flex flex-col items-center bg-gray-50 p-4 rounded-lg shadow-md"
            whileHover={{ scale: 1.05 }}
          >
            <FaWind className="text-indigo-500 text-3xl" />
            <h2 className="text-lg font-semibold text-gray-700 mt-2">
              Wind Speed
            </h2>
            <p className="text-gray-600 text-xl">{weather.wind.speed} km/h</p>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default WeatherCard;
