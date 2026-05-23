import { getWeather } from "./weatherService.js";
import { updateUI } from "./ui.js";
import { saveCity, getSavedCity } from "./storage.js";

const searchBtn =
    document.getElementById("searchBtn");

const cityInput =
    document.getElementById("cityInput");

searchBtn.addEventListener("click", async () => {

    const city = cityInput.value;

    if (!city) return;

    const data = await getWeather(city);

    updateUI(data);

    saveCity(city);
});

window.addEventListener("load", async () => {

    const savedCity = getSavedCity();

    if (savedCity) {

        const data = await getWeather(savedCity);

        updateUI(data);
    }
});