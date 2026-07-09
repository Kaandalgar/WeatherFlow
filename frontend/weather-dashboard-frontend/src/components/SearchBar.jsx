import { useState } from "react"
import { Search, X } from "lucide-react"
import { popularCities } from "../data/mockWeatherData.js"
import styles from "./SearchBar.module.css"

/**
 * City search input with a submit button and quick suggestion chips.
 * Calls `onSearch(city)` when the user submits.
 */
export default function SearchBar({ onSearch, loading }) {
  const [value, setValue] = useState("")

  const submit = (e) => {
    e.preventDefault()
    // Ignore Enter fired while composing text with an IME (CJK input).
    if (e.nativeEvent?.isComposing || e.nativeEvent?.keyCode === 229) return
    const city = value.trim()
    if (!city) return
    onSearch(city)
  }

  const pickSuggestion = (city) => {
    setValue(city)
    onSearch(city)
  }

  return (
    <div className={styles.wrap}>
      <form className={styles.form} onSubmit={submit} role="search">
        <Search size={18} className={styles.searchIcon} aria-hidden="true" />
        <input
          className={styles.input}
          type="text"
          placeholder="Search for a city..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="City name"
          autoComplete="off"
        />
        {value && (
          <button
            type="button"
            className={styles.clear}
            onClick={() => setValue("")}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
        <button type="submit" className={styles.submit} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      <div className={styles.suggestions}>
        <span className={styles.suggestLabel}>Popular:</span>
        {popularCities.map((city) => (
          <button
            key={city}
            type="button"
            className={styles.chip}
            onClick={() => pickSuggestion(city)}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  )
}
