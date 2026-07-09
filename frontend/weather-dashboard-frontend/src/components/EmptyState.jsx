import { CloudSun, Search } from "lucide-react"
import { popularCities } from "../data/mockWeatherData.js"
import styles from "./EmptyState.module.css"

/**
 * Shown before the user has selected any city.
 */
export default function EmptyState({ onSelect }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.iconCircle}>
        <CloudSun size={44} aria-hidden="true" />
      </div>
      <h3 className={styles.title}>Search for a city to get started</h3>
      <p className={styles.message}>
        Get current conditions, an hourly outlook, and a 7-day forecast for
        anywhere in the world.
      </p>

      <div className={styles.suggest}>
        <Search size={14} aria-hidden="true" />
        <span>Try one of these:</span>
      </div>
      <div className={styles.chips}>
        {popularCities.map((city) => (
          <button
            key={city}
            type="button"
            className={styles.chip}
            onClick={() => onSelect(city)}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  )
}
