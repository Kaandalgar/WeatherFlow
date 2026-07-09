import {
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudFog,
} from "lucide-react"

/**
 * Maps a weather "condition" string to a lucide-react icon component.
 * Keeping this in one place means every card, forecast row, and hourly
 * chip renders consistent icons.
 */
const ICONS = {
  clear: Sun,
  clouds: Cloud,
  rain: CloudRain,
  snow: CloudSnow,
  thunderstorm: CloudLightning,
  mist: CloudFog,
}

export function WeatherIcon({ condition, size = 24, ...props }) {
  const Icon = ICONS[condition] || Cloud
  return <Icon size={size} strokeWidth={2} {...props} />
}

/**
 * Human-friendly label for a condition key.
 */
export function conditionLabel(condition) {
  const labels = {
    clear: "Clear",
    clouds: "Cloudy",
    rain: "Rain",
    snow: "Snow",
    thunderstorm: "Storm",
    mist: "Mist",
  }
  return labels[condition] || "Cloudy"
}

/**
 * Returns a CSS gradient string used as the hero/current-weather background,
 * tuned per weather condition. Values differ subtly for dark mode so text
 * stays readable.
 */
export function heroGradient(condition, isDark) {
  const light = {
    clear: "linear-gradient(135deg, #f59e0b 0%, #0ea5e9 100%)",
    clouds: "linear-gradient(135deg, #64748b 0%, #38bdf8 100%)",
    rain: "linear-gradient(135deg, #334155 0%, #0ea5e9 100%)",
    snow: "linear-gradient(135deg, #64748b 0%, #93c5fd 100%)",
    thunderstorm: "linear-gradient(135deg, #1e293b 0%, #6366f1 100%)",
    mist: "linear-gradient(135deg, #94a3b8 0%, #cbd5e1 100%)",
  }
  const dark = {
    clear: "linear-gradient(135deg, #b45309 0%, #0369a1 100%)",
    clouds: "linear-gradient(135deg, #334155 0%, #0c4a6e 100%)",
    rain: "linear-gradient(135deg, #1e293b 0%, #075985 100%)",
    snow: "linear-gradient(135deg, #334155 0%, #1e3a8a 100%)",
    thunderstorm: "linear-gradient(135deg, #0f172a 0%, #3730a3 100%)",
    mist: "linear-gradient(135deg, #334155 0%, #475569 100%)",
  }
  const set = isDark ? dark : light
  return set[condition] || set.clouds
}
