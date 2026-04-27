"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Flame, RefreshCw, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { learner } from "@/lib/learner-data"
import { motivationMessages, getMotivationOfTheDay } from "@/lib/missions-data"

function getGreeting() {
  const h = new Date().getHours()
  if (h < 5) return "Still up"
  if (h < 12) return "Good morning"
  if (h < 17) return "Good afternoon"
  if (h < 21) return "Good evening"
  return "Good night"
}

export function Greeting({ name = learner.name.split(" ")[0] }: { name?: string }) {
  const [greeting, setGreeting] = useState("Welcome back")
  const [quote, setQuote] = useState<string>(() => getMotivationOfTheDay())

  useEffect(() => {
    setGreeting(getGreeting())
  }, [])

  function shuffleQuote() {
    if (motivationMessages.length < 2) return
    let next = quote
    while (next === quote) {
      next = motivationMessages[Math.floor(Math.random() * motivationMessages.length)]
    }
    setQuote(next)
  }

  return (
    <section
      className="gradient-border relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-6 md:p-8"
      aria-labelledby="greeting-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-12 h-56 w-56 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-300">
            <Flame className="h-3.5 w-3.5" />
            {learner.streak}-day streak
          </span>
          <h2 id="greeting-heading" className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
            {greeting}, <span className="gradient-text">{name}</span>
          </h2>
          <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            Ready to continue your learning journey? You&apos;re 64% through your current Python module.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-end">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-95"
          >
            <Link href="/learn/python" className="flex items-center gap-2">
              Continue Learning <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/dashboard">View Dashboard</Link>
          </Button>
        </div>
      </div>

      {/* Quote of the day */}
      <div className="relative mt-6 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary sparkle">
          <Sparkles className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium uppercase tracking-wider text-primary">Quote of the day</p>
          <p className="mt-0.5 text-pretty text-sm leading-relaxed text-foreground/90">{quote}</p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Show another quote"
          onClick={shuffleQuote}
          className="shrink-0 text-muted-foreground hover:text-foreground"
        >
          <RefreshCw className="h-4 w-4" />
        </Button>
      </div>
    </section>
  )
}
