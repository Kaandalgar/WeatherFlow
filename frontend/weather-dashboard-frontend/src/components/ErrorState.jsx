import { CloudOff, RotateCcw } from "lucide-react"
import styles from "./ErrorState.module.css"

/**
 * Friendly error state with an optional retry action.
 */
export default function ErrorState({ message, onRetry }) {
  return (
    <div className={styles.wrap} role="alert">
      <div className={styles.iconCircle}>
        <CloudOff size={40} aria-hidden="true" />
      </div>
      <h3 className={styles.title}>Something went wrong</h3>
      <p className={styles.message}>
        {message || "We couldn't load the weather data. Please try again."}
      </p>
      {onRetry && (
        <button type="button" className={styles.retry} onClick={onRetry}>
          <RotateCcw size={16} />
          Try again
        </button>
      )}
    </div>
  )
}
