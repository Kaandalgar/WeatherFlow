import { useEffect, useState } from "react"

const STORAGE_KEY = "weatherflow-theme"

/**
 * Small theme hook that toggles between "light" and "dark".
 * Persists the choice and respects the user's OS preference on first load.
 * The active theme is written to <html data-theme="..."> so CSS variables
 * in global.css can react to it.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light"
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === "light" || saved === "dark") return saved
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    return prefersDark ? "dark" : "light"
  })

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"))

  return { theme, toggleTheme, isDark: theme === "dark" }
}
