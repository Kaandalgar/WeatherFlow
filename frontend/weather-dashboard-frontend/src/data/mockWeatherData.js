/**
 * Mock weather data for WeatherFlow.
 *
 * This file mimics the shape of a response you would later get from an
 * ASP.NET Core Web API. Keeping it isolated here means the rest of the app
 * only ever talks to `weatherService.js`, so swapping mock data for a real
 * API is a one-file change.
 *
 * Weather "condition" values are kept to a small, stable set so that UI
 * components can map them to icons and background themes reliably:
 *   "clear" | "clouds" | "rain" | "snow" | "thunderstorm" | "mist"
 */

function hoursFromNow(offset) {
    const d = new Date()
    d.setHours(d.getHours() + offset, 0, 0, 0)
    return d.toLocaleTimeString([], { hour: "numeric" })
}

function dayName(offset) {
    const d = new Date()
    d.setDate(d.getDate() + offset)
    return d.toLocaleDateString([], { weekday: "short" })
}

function buildHourly(baseTemp, conditions) {
    return Array.from({ length: 12 }).map((_, i) => ({
        time: i === 0 ? "Now" : hoursFromNow(i),
        temp: Math.round(baseTemp + Math.sin(i / 2) * 3 - i * 0.4),
        condition: conditions[i % conditions.length],
    }))
}

function buildDaily(baseHigh, conditions) {
    return Array.from({ length: 7 }).map((_, i) => {
        const high = Math.round(baseHigh - i * 0.8 + Math.sin(i) * 2)
        return {
            day: i === 0 ? "Today" : dayName(i),
            high,
            low: high - Math.round(6 + Math.random() * 3),
            condition: conditions[i % conditions.length],
        }
    })
}

export const mockCities = {
    "san francisco": {
        city: "San Francisco",
        country: "US",
        condition: "clouds",
        description: "Partly cloudy",
        temp: 18,
        feelsLike: 17,
        humidity: 72,
        windSpeed: 14,
        pressure: 1014,
        hourly: buildHourly(18, ["clouds", "clear", "clouds", "mist"]),
        daily: buildDaily(20, ["clouds", "clear", "rain", "clouds", "clear", "clear", "rain"]),
    },
    "new york": {
        city: "New York",
        country: "US",
        condition: "clear",
        description: "Sunny",
        temp: 24,
        feelsLike: 25,
        humidity: 48,
        windSpeed: 11,
        pressure: 1019,
        hourly: buildHourly(24, ["clear", "clear", "clouds", "clear"]),
        daily: buildDaily(26, ["clear", "clear", "clouds", "rain", "clear", "clouds", "clear"]),
    },
    london: {
        city: "London",
        country: "GB",
        condition: "rain",
        description: "Light rain",
        temp: 12,
        feelsLike: 10,
        humidity: 88,
        windSpeed: 20,
        pressure: 1008,
        hourly: buildHourly(12, ["rain", "rain", "clouds", "mist"]),
        daily: buildDaily(14, ["rain", "clouds", "rain", "clouds", "clear", "rain", "clouds"]),
    },
    tokyo: {
        city: "Tokyo",
        country: "JP",
        condition: "thunderstorm",
        description: "Thunderstorms",
        temp: 27,
        feelsLike: 30,
        humidity: 79,
        windSpeed: 17,
        pressure: 1005,
        hourly: buildHourly(27, ["thunderstorm", "rain", "clouds", "rain"]),
        daily: buildDaily(29, ["thunderstorm", "rain", "clouds", "clear", "clear", "clouds", "rain"]),
    },
    reykjavik: {
        city: "Reykjavik",
        country: "IS",
        condition: "snow",
        description: "Light snow",
        temp: -2,
        feelsLike: -7,
        humidity: 90,
        windSpeed: 28,
        pressure: 998,
        hourly: buildHourly(-2, ["snow", "clouds", "snow", "mist"]),
        daily: buildDaily(0, ["snow", "snow", "clouds", "snow", "clear", "clouds", "snow"]),
    },
    dubai: {
        city: "Dubai",
        country: "AE",
        condition: "clear",
        description: "Clear sky",
        temp: 38,
        feelsLike: 41,
        humidity: 35,
        windSpeed: 9,
        pressure: 1010,
        hourly: buildHourly(38, ["clear", "clear", "clear", "clouds"]),
        daily: buildDaily(40, ["clear", "clear", "clear", "clouds", "clear", "clear", "clear"]),
    },
    sydney: {
        city: "Sydney",
        country: "AU",
        condition: "clouds",
        description: "Overcast",
        temp: 21,
        feelsLike: 21,
        humidity: 66,
        windSpeed: 15,
        pressure: 1016,
        hourly: buildHourly(21, ["clouds", "clear", "rain", "clouds"]),
        daily: buildDaily(23, ["clouds", "clear", "clear", "rain", "clouds", "clear", "clouds"]),
    },
    amsterdam: {
        city: "Amsterdam",
        country: "NL",
        condition: "mist",
        description: "Misty",
        temp: 9,
        feelsLike: 7,
        humidity: 94,
        windSpeed: 12,
        pressure: 1011,
        hourly: buildHourly(9, ["mist", "clouds", "mist", "rain"]),
        daily: buildDaily(11, ["mist", "clouds", "rain", "clouds", "clear", "mist", "clouds"]),
    },
    ankara: {
        city: "Ankara",
        country: "TR",
        condition: "clear",
        description: "Sunny",
        temp: 29,
        feelsLike: 30,
        humidity: 32,
        windSpeed: 10,
        pressure: 1016,
        hourly: buildHourly(29, ["clear", "clear", "clouds", "clear"]),
        daily: buildDaily(31, ["clear", "clear", "clouds", "clear", "clear", "clouds", "clear"]),
    },

    istanbul: {
        city: "Istanbul",
        country: "TR",
        condition: "clouds",
        description: "Partly cloudy",
        temp: 26,
        feelsLike: 27,
        humidity: 61,
        windSpeed: 18,
        pressure: 1013,
        hourly: buildHourly(26, ["clouds", "clear", "clouds", "rain"]),
        daily: buildDaily(28, ["clouds", "clear", "rain", "clouds", "clear", "clouds", "clear"]),
    },

    izmir: {
        city: "Izmir",
        country: "TR",
        condition: "clear",
        description: "Clear sky",
        temp: 33,
        feelsLike: 34,
        humidity: 39,
        windSpeed: 13,
        pressure: 1012,
        hourly: buildHourly(33, ["clear", "clear", "clear", "clouds"]),
        daily: buildDaily(35, ["clear", "clear", "clear", "clouds", "clear", "clear", "clear"]),
    },

    antalya: {
        city: "Antalya",
        country: "TR",
        condition: "clear",
        description: "Hot and sunny",
        temp: 36,
        feelsLike: 39,
        humidity: 47,
        windSpeed: 9,
        pressure: 1011,
        hourly: buildHourly(36, ["clear", "clear", "clear", "clear"]),
        daily: buildDaily(38, ["clear", "clear", "clear", "clear", "clouds", "clear", "clear"]),
    },

    burdur: {
        city: "Burdur",
        country: "TR",
        condition: "clear",
        description: "Sunny",
        temp: 31,
        feelsLike: 31,
        humidity: 35,
        windSpeed: 11,
        pressure: 1015,
        hourly: buildHourly(31, ["clear", "clear", "clouds", "clear"]),
        daily: buildDaily(33, ["clear", "clear", "clouds", "clear", "clear", "clear", "clouds"]),
    },
    ankara: {
        city: "Ankara",
        country: "TR",
        condition: "clear",
        description: "Sunny",
        temp: 29,
        feelsLike: 30,
        humidity: 32,
        windSpeed: 10,
        pressure: 1016,
        hourly: buildHourly(29, ["clear", "clear", "clouds", "clear"]),
        daily: buildDaily(31, ["clear", "clear", "clouds", "clear", "clear", "clouds", "clear"]),
    },

    istanbul: {
        city: "Istanbul",
        country: "TR",
        condition: "clouds",
        description: "Partly cloudy",
        temp: 26,
        feelsLike: 27,
        humidity: 61,
        windSpeed: 18,
        pressure: 1013,
        hourly: buildHourly(26, ["clouds", "clear", "clouds", "rain"]),
        daily: buildDaily(28, ["clouds", "clear", "rain", "clouds", "clear", "clouds", "clear"]),
    },

    izmir: {
        city: "Izmir",
        country: "TR",
        condition: "clear",
        description: "Clear sky",
        temp: 33,
        feelsLike: 34,
        humidity: 39,
        windSpeed: 13,
        pressure: 1012,
        hourly: buildHourly(33, ["clear", "clear", "clear", "clouds"]),
        daily: buildDaily(35, ["clear", "clear", "clear", "clouds", "clear", "clear", "clear"]),
    },

    antalya: {
        city: "Antalya",
        country: "TR",
        condition: "clear",
        description: "Hot and sunny",
        temp: 36,
        feelsLike: 39,
        humidity: 47,
        windSpeed: 9,
        pressure: 1011,
        hourly: buildHourly(36, ["clear", "clear", "clear", "clear"]),
        daily: buildDaily(38, ["clear", "clear", "clear", "clear", "clouds", "clear", "clear"]),
    },

    burdur: {
        city: "Burdur",
        country: "TR",
        condition: "clear",
        description: "Sunny",
        temp: 31,
        feelsLike: 31,
        humidity: 35,
        windSpeed: 11,
        pressure: 1015,
        hourly: buildHourly(31, ["clear", "clear", "clouds", "clear"]),
        daily: buildDaily(33, ["clear", "clear", "clouds", "clear", "clear", "clear", "clouds"]),
    },
}

/** The default city shown before the user searches for anything (optional). */
export const defaultCityKey = "san francisco"

/** A small starter list surfaced as suggestions in the UI. */
//export const popularCities = ["San Francisco", "New York", "London", "Tokyo", "Dubai", "Sydney"]
export const popularCities = [
    "Ankara",
    "Istanbul",
    "Izmir",
    "Antalya",
    "Burdur",
    "San Francisco", "New York", "London", "Tokyo", "Dubai", "Sydney"
]