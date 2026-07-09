import { History, X } from "lucide-react"
import styles from "./RecentSearches.module.css"

/**
 * Shows the user's recently searched cities as clickable chips.
 */
export default function RecentSearches({ searches = [], onSelect, onClear }) {
  if (searches.length === 0) return null

  return (
    <section className={styles.card} aria-label="Recent searches">
      <header className={styles.head}>
        <div className={styles.headLeft}>
          <History size={18} aria-hidden="true" />
          <h3 className={styles.title}>Recent Searches</h3>
        </div>
        <button type="button" className={styles.clear} onClick={onClear}>
          Clear all
        </button>
      </header>

      <div className={styles.chips}>
        {searches.map((city) => (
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
    </section>
  )
}
