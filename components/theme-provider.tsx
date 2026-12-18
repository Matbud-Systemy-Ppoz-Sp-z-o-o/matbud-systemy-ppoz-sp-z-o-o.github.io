"use client"

import type { ReactNode } from "react"
import { createContext, useContext, useEffect, useState } from "react"

type Theme = "dark" | "light" | "system"

const themes: readonly string[] = ["light", "dark", "system"]

const ThemeContext = createContext<{ theme: Theme; setTheme: (theme: Theme) => void }>({
  theme: "dark",
  setTheme: () => {},
})

/**
 * Keeps the `light`/`dark` class on <html> in sync with the chosen theme (dark by default).
 * The inline script in app/layout.tsx applies the saved theme before first paint.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  // Read the stored theme synchronously on the client. No markup depends on
  // `theme` (the toggle uses `dark:` classes), so this can't cause a hydration mismatch.
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark"
    const stored = localStorage.getItem("theme")
    return stored && themes.includes(stored) ? (stored as Theme) : "dark"
  })

  useEffect(() => {
    // Wait for the next frame so the class change doesn't force a reflow mid-render.
    const frameId = requestAnimationFrame(() => {
      const resolved =
        theme === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : theme
      const root = document.documentElement
      root.classList.remove("light", "dark")
      root.classList.add(resolved)
    })
    return () => cancelAnimationFrame(frameId)
  }, [theme])

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
    localStorage.setItem("theme", newTheme)
  }

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
