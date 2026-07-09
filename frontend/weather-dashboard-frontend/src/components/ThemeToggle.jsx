import { Moon, Sun } from "lucide-react"
import styles from "./ThemeToggle.module.css"

/**
 * A compact icon button that switches between light and dark themes.
 */
export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={onToggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      <span className={styles.iconWrap} data-active={!isDark}>
        <Sun size={18} />
      </span>
      <span className={styles.iconWrap} data-active={isDark}>
        <Moon size={18} />
      </span>
    </button>
  )
}
