export function updateUI(data) {

    document.getElementById("cityName").innerText =
        data.name;

    document.getElementById("temperature").innerText =
        `Temperature: ${data.main.temp}°C`;

    document.getElementById("condition").innerText =
        `Condition: ${data.weather[0].main}`;

    document.getElementById("humidity").innerText =
        `Humidity: ${data.main.humidity}%`;

    document.getElementById("wind").innerText =
        `Wind Speed: ${data.wind.speed} km/h`;
}