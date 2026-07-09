import { Droplets, Wind, Gauge, Thermometer, Star, MapPin } from "lucide-react"
import { WeatherIcon, heroGradient } from "../utils/weatherVisuals.jsx"
import styles from "./CurrentWeatherCard.module.css"

/**
 * The main "hero" card showing current conditions for the selected city.
 * Background gradient adapts to both the weather condition and the theme.
 */
export default function CurrentWeatherCard({ weather, isDark, isFavorite, onToggleFavorite }) {
  const {
    city,
    country,
    temp,
    feelsLike,
    condition,
    description,
    humidity,
    windSpeed,
    pressure,
  } = weather

  const stats = [
    { icon: Thermometer, label: "Feels like", value: `${feelsLike}°` },
    { icon: Droplets, label: "Humidity", value: `${humidity}%` },
    { icon: Wind, label: "Wind", value: `${windSpeed} km/h` },
    { icon: Gauge, label: "Pressure", value: `${pressure} hPa` },
  ]

  return (
    <section
      className={styles.card}
      style={{ backgroundImage: heroGradient(condition, isDark) }}
      aria-label={`Current weather in ${city}`}
    >
      <div className={styles.header}>
        <div className={styles.location}>
          <MapPin size={18} aria-hidden="true" />
          <h2 className={styles.city}>
            {city}
            <span className={styles.country}>, {country}</span>
          </h2>
        </div>
        <button
          type="button"
          className={styles.favBtn}
          onClick={() => onToggleFavorite(city)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Star size={18} fill={isFavorite ? "currentColor" : "none"} />
          {isFavorite ? "Saved" : "Save"}
        </button>
      </div>

      <div className={styles.main}>
        <div className={styles.tempBlock}>
          <span className={styles.temp}>{temp}°</span>
          <span className={styles.description}>{description}</span>
        </div>
        <div className={styles.bigIcon} aria-hidden="true">
          <WeatherIcon condition={condition} size={92} />
        </div>
      </div>

      <div className={styles.stats}>
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className={styles.stat}>
            <Icon size={18} className={styles.statIcon} aria-hidden="true" />
            <div className={styles.statText}>
              <span className={styles.statLabel}>{label}</span>
              <span className={styles.statValue}>{value}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
