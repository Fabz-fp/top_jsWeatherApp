import { fetchWeather } from "./api";

const form = document.getElementById("weather-form");
const input = document.getElementById("location-input");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const location = input.value;

    try {
        const data = await fetchWeather(location);
        console.log(data);
    } catch (error) {
        console.error(error);
    }   
});