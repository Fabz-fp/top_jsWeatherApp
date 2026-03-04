export async function fetchWeather(location) {
    const API_KEY = "9TU7BDYCJKBB885YQZ5VD4UAV";

    const response = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${API_KEY}`
    );

    if(!response.ok) {
        throw new Error("Location not found");
    }

    const data = await response.json();
    return data;
}