import styles from "./LoadingState.module.css"

/**
 * Skeleton loading placeholder shown while weather data is being fetched.
 * Mirrors the layout of the real content to avoid layout shift.
 */
export default function LoadingState() {
  return (
    <div className={styles.wrap} role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }}>
        Loading weather data
      </span>

      <div className={`${styles.block} ${styles.hero}`} />

      <div className={styles.row}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={`${styles.block} ${styles.chip}`} />
        ))}
      </div>

      <div className={`${styles.block} ${styles.list}`} />
    </div>
  )
}
