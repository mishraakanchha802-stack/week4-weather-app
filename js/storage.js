export function saveCity(city) {
    localStorage.setItem("lastCity", city);
}

export function getSavedCity() {
    return localStorage.getItem("lastCity");
}