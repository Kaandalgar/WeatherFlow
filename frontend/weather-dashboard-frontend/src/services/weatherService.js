const API_BASE = import.meta.env.VITE_API_BASE_URL

function getErrorMessage(city) {
    return `We couldn't find weather data for "${city}".`
}

export async function getWeatherByCity(city) {
    if (!city || !city.trim()) {
        throw new Error("Please enter a city name.")
    }

    const url = `${API_BASE}/api/weather?city=${encodeURIComponent(city.trim())}`

    const response = await fetch(url)

    if (!response.ok) {
        throw new Error(getErrorMessage(city.trim()))
    }

    return await response.json()
}

export async function getWeatherSummary(city) {
    const data = await getWeatherByCity(city)

    return {
        city: data.city,
        country: data.country,
        temp: data.temp,
        condition: data.condition,
        description: data.description,
        high: data.daily?.[0]?.high,
        low: data.daily?.[0]?.low,
    }
}

export function getKnownCities() {
    return ["Ankara", "Istanbul", "Izmir", "Antalya", "Burdur", "London"]
}