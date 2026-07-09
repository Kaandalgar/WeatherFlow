import { useEffect, useState } from "react"
import { Star, X } from "lucide-react"
import { WeatherIcon } from "../utils/weatherVisuals.jsx"
import { getWeatherSummary } from "../services/weatherService.js"
import styles from "./FavoriteCities.module.css"

/**
 * Displays small weather cards for each favorite city.
 * Summaries are loaded from the weather service (mock for now).
 * Clicking a card selects that city; the X removes it from favorites.
 */
export default function FavoriteCities({ favorites = [], onSelect, onRemove }) {
  const [summaries, setSummaries] = useState({})

  useEffect(() => {
    let active = true
    async function load() {
      const results = {}
      await Promise.all(
        favorites.map(async (city) => {
          try {
            results[city] = await getWeatherSummary(city)
          } catch {
            results[city] = null
          }
        }),
      )
      if (active) setSummaries(results)
    }
    if (favorites.length) load()
    return () => {
      active = false
    }
  }, [favorites])

  return (
    <section className={styles.card} aria-label="Favorite cities">
      <header className={styles.head}>
        <Star size={18} aria-hidden="true" />
        <h3 className={styles.title}>Favorite Cities</h3>
      </header>

      {favorites.length === 0 ? (
        <p className={styles.empty}>
          No favorites yet. Tap the star on any city to save it here.
        </p>
      ) : (
        <div className={styles.grid}>
          {favorites.map((city) => {
            const s = summaries[city]
            return (
              <div key={city} className={styles.item}>
                <button
                  type="button"
                  className={styles.selectBtn}
                  onClick={() => onSelect(city)}
                  aria-label={`View weather for ${city}`}
                >
                  <div className={styles.itemTop}>
                    <span className={styles.cityName}>{s?.city || city}</span>
                    {s && (
                      <WeatherIcon
                        condition={s.condition}
                        size={24}
                        className={styles.itemIcon}
                      />
                    )}
                  </div>
                  {s ? (
                    <>
                      <span className={styles.itemTemp}>{s.temp}°</span>
                      <span className={styles.itemDesc}>{s.description}</span>
                    </>
                  ) : (
                    <span className={styles.itemDesc}>Loading…</span>
                  )}
                </button>
                <button
                  type="button"
                  className={styles.remove}
                  onClick={() => onRemove(city)}
                  aria-label={`Remove ${city} from favorites`}
                >
                  <X size={14} />
                </button>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
