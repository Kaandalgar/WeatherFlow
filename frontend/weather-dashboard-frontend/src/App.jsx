import Home from "./pages/Home.jsx"
import { useTheme } from "./hooks/useTheme.js"

export default function App() {
  const { isDark, toggleTheme } = useTheme()
  return <Home isDark={isDark} onToggleTheme={toggleTheme} />
}
