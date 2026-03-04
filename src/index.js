import "./style.css";
import { fetchWeather } from "./api";
import { processWeatherData } from "./utils";
import { renderWeather } from "./dom";

const loading = document.getElementById("loading");
const form = document.getElementById("weather-form");
const input = document.getElementById("location-input");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    loading.classList.remove("hidden");

    const location = input.value;

    try {
        const rawData = await fetchWeather(location);
        const weather = processWeatherData(rawData);
        renderWeather(weather);
        console.log(weather);
    } catch (error) {
        console.error(error);
    } finally {
        loading.classList.add("hidden");
    }
});