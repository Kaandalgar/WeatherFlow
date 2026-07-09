import { Clock } from "lucide-react"
import { WeatherIcon } from "../utils/weatherVisuals.jsx"
import styles from "./HourlyForecast.module.css"

/**
 * Horizontally scrollable list of hourly forecast chips.
 */
export default function HourlyForecast({ hourly = [] }) {
  return (
    <section className={styles.card} aria-label="Hourly forecast">
      <header className={styles.head}>
        <Clock size={18} aria-hidden="true" />
        <h3 className={styles.title}>Hourly Forecast</h3>
      </header>

      <div className={styles.scroller}>
        {hourly.map((hour, i) => (
          <div key={i} className={styles.hour}>
            <span className={styles.time}>{hour.time}</span>
            <WeatherIcon condition={hour.condition} size={26} className={styles.icon} />
            <span className={styles.temp}>{hour.temp}°</span>
          </div>
        ))}
      </div>
    </section>
  )
}
