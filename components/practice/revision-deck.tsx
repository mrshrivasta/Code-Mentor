"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight, Check, RefreshCw, RotateCw, Sparkles, ThumbsDown, ThumbsUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import type { FlashCard } from "@/lib/practice-data"

export function RevisionDeck({ cards }: { cards: FlashCard[] }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [knowCount, setKnowCount] = useState(0)
  const [reviewCount, setReviewCount] = useState(0)
  const [done, setDone] = useState(false)

  const card = cards[index]
  const progress = Math.round(((index + (done ? 1 : 0)) / cards.length) * 100)

  function next(known: boolean) {
    if (known) setKnowCount((n) => n + 1)
    else setReviewCount((n) => n + 1)
    if (index + 1 >= cards.length) {
      setDone(true)
      return
    }
    setIndex((i) => i + 1)
    setFlipped(false)
  }

  function reset() {
    setIndex(0)
    setFlipped(false)
    setKnowCount(0)
    setReviewCount(0)
    setDone(false)
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <Check className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-xl font-semibold">Deck complete</h2>
        <p className="mt-1 text-sm text-muted-foreground">Spaced repetition wins again. Come back tomorrow.</p>
        <div className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-3">
          <div className="rounded-lg border border-border bg-background/40 p-3">
            <p className="text-2xl font-semibold text-emerald-400">{knowCount}</p>
            <p className="text-xs text-muted-foreground">Knew it</p>
          </div>
          <div className="rounded-lg border border-border bg-background/40 p-3">
            <p className="text-2xl font-semibold text-amber-400">{reviewCount}</p>
            <p className="text-xs text-muted-foreground">Review again</p>
          </div>
        </div>
        <Button onClick={reset} className="mt-6 gap-2">
          <RefreshCw className="h-4 w-4" />
          Run deck again
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">
          Card {index + 1} of {cards.length}
        </span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <ThumbsUp className="h-3.5 w-3.5" />
            {knowCount}
          </span>
          <span className="inline-flex items-center gap-1 text-amber-400">
            <ThumbsDown className="h-3.5 w-3.5" />
            {reviewCount}
          </span>
        </div>
      </div>
      <Progress value={progress} className="h-1.5" />

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className="group relative block w-full overflow-hidden rounded-2xl border border-border bg-card p-8 text-left transition-colors hover:border-primary/40"
        style={{ minHeight: 320 }}
        aria-label="Flip card"
      >
        <div className="flex items-start justify-between gap-3 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{card.language}</Badge>
            <span className="text-xs text-muted-foreground">{card.topic}</span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <RotateCw className="h-3.5 w-3.5" />
            Tap to flip
          </span>
        </div>

        <div
          className={cn(
            "rounded-xl border border-dashed border-border/60 p-6 transition-colors",
            flipped ? "border-primary/30 bg-primary/5" : "bg-background/40",
          )}
        >
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {flipped ? "Answer" : "Prompt"}
          </p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-base leading-relaxed">
            {flipped ? card.back : card.front}
          </pre>
        </div>

        {!flipped && (
          <p className="pt-4 text-xs text-muted-foreground">
            <Sparkles className="mr-1 inline h-3 w-3" />
            Try to recall before flipping — the effort is what cements the memory.
          </p>
        )}
      </button>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          className="gap-2 bg-transparent"
          disabled={index === 0}
          onClick={() => {
            setIndex((i) => Math.max(0, i - 1))
            setFlipped(false)
          }}
        >
          <ArrowLeft className="h-4 w-4" />
          Previous
        </Button>
        <div className="flex-1" />
        <Button variant="outline" className="gap-2 bg-transparent" onClick={() => next(false)}>
          <ThumbsDown className="h-4 w-4" />
          Review again
        </Button>
        <Button className="gap-2" onClick={() => next(true)}>
          <ThumbsUp className="h-4 w-4" />
          Knew it
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
