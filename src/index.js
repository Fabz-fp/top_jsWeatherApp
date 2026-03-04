import { fetchWeather } from "./api";
import { processWeatherData } from "./utils";

const form = document.getElementById("weather-form");
const input = document.getElementById("location-input");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const location = input.value;

    try {
        const rawData = await fetchWeather(location);
        const weather = processWeatherData(rawData);
        console.log(weather);
    } catch (error) {
        console.error(error);
    }   
});