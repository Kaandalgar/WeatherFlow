import { CalendarDays } from "lucide-react"
import { WeatherIcon, conditionLabel } from "../utils/weatherVisuals.jsx"
import styles from "./ForecastList.module.css"

/**
 * 7-day forecast. Each row shows the day, an icon + condition label,
 * and a min/max temperature bar for quick visual comparison.
 */
export default function ForecastList({ daily = [] }) {
  // Compute the overall temperature range so the mini range-bars are relative.
  const highs = daily.map((d) => d.high)
  const lows = daily.map((d) => d.low)
  const max = Math.max(...highs)
  const min = Math.min(...lows)
  const span = Math.max(max - min, 1)

  return (
    <section className={styles.card} aria-label="7-day forecast">
      <header className={styles.head}>
        <CalendarDays size={18} aria-hidden="true" />
        <h3 className={styles.title}>7-Day Forecast</h3>
      </header>

      <ul className={styles.list}>
        {daily.map((d, i) => {
          const left = ((d.low - min) / span) * 100
          const width = ((d.high - d.low) / span) * 100
          return (
            <li key={i} className={styles.row}>
              <span className={styles.day}>{d.day}</span>
              <span className={styles.condition}>
                <WeatherIcon condition={d.condition} size={22} className={styles.icon} />
                <span className={styles.condLabel}>{conditionLabel(d.condition)}</span>
              </span>
              <div className={styles.rangeWrap}>
                <span className={styles.low}>{d.low}°</span>
                <span className={styles.track}>
                  <span
                    className={styles.fill}
                    style={{ left: `${left}%`, width: `${width}%` }}
                  />
                </span>
                <span className={styles.high}>{d.high}°</span>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
