import { fetchWeather } from "./api";

const location = "California";

try {
    const data = await fetchWeather(location);
    console.log(data);
} catch (error) {
    console.error(error);
}