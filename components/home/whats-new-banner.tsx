"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowRight, Sparkles, X } from "lucide-react"

const STORAGE_KEY = "codementor:whats-new:roadmaps:dismissed"

export function WhatsNewBanner() {
  // Default to false so the server and first client render match.
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    try {
      const dismissed = window.sessionStorage.getItem(STORAGE_KEY)
      if (!dismissed) setOpen(true)
    } catch {
      // sessionStorage can throw in private mode — fall back to showing it.
      setOpen(true)
    }
  }, [])

  function dismiss() {
    setOpen(false)
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1")
    } catch {
      /* ignore */
    }
  }

  if (!open) return null

  return (
    <div
      role="status"
      className="relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card/40 to-accent/10 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
        <Sparkles className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground">
          New: Roadmaps are live.
          <span className="ml-1 font-normal text-muted-foreground">
            Plan your path to any dev role with curated, step-by-step guides.
          </span>
        </p>
      </div>
      <Link
        href="/roadmaps"
        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
      >
        Explore roadmaps
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="absolute right-2 top-2 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-card hover:text-foreground sm:static sm:ml-2"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}
