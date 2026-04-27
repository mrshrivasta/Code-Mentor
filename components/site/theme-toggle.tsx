"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Treat the resolved theme as unknown until after mount to keep the server
  // output and the first client render identical (avoids the React hydration
  // attribute mismatch warning on aria-label / title).
  const isDark = mounted ? resolvedTheme === "dark" : false
  const label = mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle theme"

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className="relative"
    >
      <Sun
        className={`h-5 w-5 transition-all ${
          mounted && isDark ? "scale-0 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"
        }`}
        aria-hidden="true"
      />
      <Moon
        className={`absolute h-5 w-5 transition-all ${
          mounted && isDark ? "scale-100 rotate-0 opacity-100" : "scale-0 -rotate-90 opacity-0"
        }`}
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
    </Button>
  )
}
