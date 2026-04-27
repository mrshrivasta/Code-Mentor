"use client"

import { useState } from "react"
import { RefreshCw, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motivationMessages, getMotivationOfTheDay } from "@/lib/missions-data"

export function MotivationBanner({ className }: { className?: string }) {
  const [message, setMessage] = useState<string>(() => getMotivationOfTheDay())

  function shuffle() {
    let next = message
    while (next === message && motivationMessages.length > 1) {
      next = motivationMessages[Math.floor(Math.random() * motivationMessages.length)]
    }
    setMessage(next)
  }

  return (
    <div
      className={
        "relative overflow-hidden rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 via-background to-accent/10 p-4 sm:p-5 " +
        (className ?? "")
      }
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary sparkle">
          <Sparkles className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wider text-primary">Today&apos;s nudge</p>
          <p className="mt-1 text-pretty text-sm leading-relaxed">{message}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Show another quote"
          onClick={shuffle}
          className="shrink-0 text-muted-foreground hover:text-foreground"
        >
          <RefreshCw className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
