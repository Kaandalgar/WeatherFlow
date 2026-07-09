import { useCallback, useEffect, useState } from "react"
import { CloudSun } from "lucide-react"

import SearchBar from "../components/SearchBar.jsx"
import CurrentWeatherCard from "../components/CurrentWeatherCard.jsx"
import HourlyForecast from "../components/HourlyForecast.jsx"
import ForecastList from "../components/ForecastList.jsx"
import FavoriteCities from "../components/FavoriteCities.jsx"
import RecentSearches from "../components/RecentSearches.jsx"
import ThemeToggle from "../components/ThemeToggle.jsx"
import LoadingState from "../components/LoadingState.jsx"
import ErrorState from "../components/ErrorState.jsx"
import EmptyState from "../components/EmptyState.jsx"

import { getWeatherByCity } from "../services/weatherService.js"
import styles from "./Home.module.css"

const FAV_KEY = "weatherflow-favorites"
const RECENT_KEY = "weatherflow-recent"
const MAX_RECENT = 6

// Small helper to read a persisted array (favorites / recent searches).
function readStored(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export default function Home({ isDark, onToggleTheme }) {
  const [weather, setWeather] = useState(null)
  const [status, setStatus] = useState("idle") // idle | loading | success | error
  const [error, setError] = useState("")
  const [lastQuery, setLastQuery] = useState("")

  const [favorites, setFavorites] = useState(() => readStored(FAV_KEY))
  const [recent, setRecent] = useState(() => readStored(RECENT_KEY))

  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem(RECENT_KEY, JSON.stringify(recent))
  }, [recent])

  const addRecent = useCallback((cityName) => {
    setRecent((prev) => {
      const filtered = prev.filter((c) => c.toLowerCase() !== cityName.toLowerCase())
      return [cityName, ...filtered].slice(0, MAX_RECENT)
    })
  }, [])

  const search = useCallback(
    async (city) => {
      setStatus("loading")
      setError("")
      setLastQuery(city)
      try {
        const data = await getWeatherByCity(city)
        setWeather(data)
        setStatus("success")
        addRecent(data.city)
      } catch (err) {
        setWeather(null)
        setError(err.message)
        setStatus("error")
      }
    },
    [addRecent],
  )

  const toggleFavorite = useCallback((city) => {
    setFavorites((prev) =>
      prev.some((c) => c.toLowerCase() === city.toLowerCase())
        ? prev.filter((c) => c.toLowerCase() !== city.toLowerCase())
        : [...prev, city],
    )
  }, [])

  const removeFavorite = useCallback((city) => {
    setFavorites((prev) => prev.filter((c) => c.toLowerCase() !== city.toLowerCase()))
  }, [])

  const isFavorite =
    weather && favorites.some((c) => c.toLowerCase() === weather.city.toLowerCase())

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <span className={styles.logo} aria-hidden="true">
            <CloudSun size={22} />
          </span>
          <div>
            <span className={styles.brandName}>WeatherFlow</span>
            <span className={styles.brandTag}>Your daily weather dashboard</span>
          </div>
        </div>
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </header>

      <main className={styles.main}>
        <SearchBar onSearch={search} loading={status === "loading"} />

        <div className={styles.layout}>
          <div className={styles.primary}>
            {status === "loading" && <LoadingState />}

            {status === "error" && (
              <ErrorState message={error} onRetry={() => search(lastQuery)} />
            )}

            {status === "idle" && <EmptyState onSelect={search} />}

            {status === "success" && weather && (
              <div className={styles.results}>
                <CurrentWeatherCard
                  weather={weather}
                  isDark={isDark}
                  isFavorite={isFavorite}
                  onToggleFavorite={toggleFavorite}
                />
                <HourlyForecast hourly={weather.hourly} />
                <ForecastList daily={weather.daily} />
              </div>
            )}
          </div>

          <aside className={styles.sidebar}>
            <FavoriteCities
              favorites={favorites}
              onSelect={search}
              onRemove={removeFavorite}
            />
            <RecentSearches
              searches={recent}
              onSelect={search}
              onClear={() => setRecent([])}
            />
          </aside>
        </div>
      </main>

      <footer className={styles.footer}>
        <p>
                  WeatherFlow — real-time weather dashboard powered by ASP.NET Core Web API and Open-Meteo.
        </p>
      </footer>
    </div>
  )
}
