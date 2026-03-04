export function renderWeather(data) {
    const container = document.getElementById("weather-container");

    const iconUrl = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/main/PNG/4th%20Set%20-%20Color/${data.icon}.png`;

    container.innerHTML = `
        <h2>${data.location}</h2>
        <div class="weather-info">
            <img src="${iconUrl}" alt="{data.conditions}" class="weather-icon" />
            <p>Temperature: <span class="temperature">${data.temp}°</span></p>
        </div>
        <p>Conditions: ${data.conditions}</p>
    `;
}