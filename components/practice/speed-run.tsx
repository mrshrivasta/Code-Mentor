"use client"

import { useEffect, useRef, useState } from "react"
import { Check, RefreshCw, Sparkles, Timer, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import type { SpeedDrill } from "@/lib/practice-data"
import { CompletionCelebration } from "@/components/site/completion-celebration"

type Phase = "ready" | "running" | "done"

export function SpeedRun({ drills }: { drills: SpeedDrill[] }) {
  const [drillId, setDrillId] = useState(drills[0].id)
  const drill = drills.find((d) => d.id === drillId) ?? drills[0]

  const [phase, setPhase] = useState<Phase>("ready")
  const [stepIndex, setStepIndex] = useState(0)
  const [value, setValue] = useState("")
  const [correct, setCorrect] = useState(0)
  const [wrong, setWrong] = useState(0)
  const [timeLeft, setTimeLeft] = useState(drill.durationSec)
  const [feedback, setFeedback] = useState<"none" | "right" | "wrong">("none")
  const [celebrate, setCelebrate] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (phase !== "running") return
    if (timeLeft <= 0) {
      setPhase("done")
      return
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [timeLeft, phase])

  function start(id?: string) {
    const targetId = id ?? drillId
    const target = drills.find((d) => d.id === targetId) ?? drill
    setDrillId(target.id)
    setPhase("running")
    setStepIndex(0)
    setValue("")
    setCorrect(0)
    setWrong(0)
    setFeedback("none")
    setTimeLeft(target.durationSec)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  function reset() {
    setPhase("ready")
    setStepIndex(0)
    setValue("")
    setCorrect(0)
    setWrong(0)
    setFeedback("none")
    setTimeLeft(drill.durationSec)
  }

  function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault()
    if (phase !== "running") return
    const step = drill.steps[stepIndex]
    const isRight = value.trim().toLowerCase() === step.answer.trim().toLowerCase()
    if (isRight) {
      setCorrect((c) => c + 1)
      setFeedback("right")
    } else {
      setWrong((w) => w + 1)
      setFeedback("wrong")
    }
    setValue("")
    if (stepIndex + 1 >= drill.steps.length) {
      // Loop the drill until time runs out, but if user gets all right and 5+ pts, finish.
      setStepIndex(0)
    } else {
      setStepIndex((i) => i + 1)
    }
    setTimeout(() => setFeedback("none"), 350)
  }

  if (phase === "done") {
    const total = correct + wrong
    const accuracy = total === 0 ? 0 : Math.round((correct / total) * 100)
    if (accuracy >= 80 && correct >= 5 && !celebrate) {
      setCelebrate(true)
    }
    return (
      <>
        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-violet-500/15 text-violet-400">
            <Zap className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-2xl font-semibold">Time!</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {drill.language} · {drill.topic}
          </p>
          <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3">
            <Stat label="Correct" value={correct} tone="good" />
            <Stat label="Wrong" value={wrong} tone={wrong === 0 ? "good" : "warn"} />
            <Stat label="Accuracy" value={`${accuracy}%`} />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <Button onClick={() => start()} className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Run again
            </Button>
            <Button variant="outline" className="bg-transparent" onClick={reset}>
              Pick another drill
            </Button>
          </div>
        </div>
        <CompletionCelebration
          open={celebrate}
          onOpenChange={setCelebrate}
          title="Speed demon!"
          description={`${correct} correct in ${drill.durationSec}s — ${accuracy}% accuracy.`}
          xp={75 + correct * 5}
        />
      </>
    )
  }

  if (phase === "ready") {
    return (
      <div className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {drills.map((d) => (
            <button
              key={d.id}
              onClick={() => setDrillId(d.id)}
              className={cn(
                "rounded-xl border p-4 text-left transition-colors",
                d.id === drillId ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40",
              )}
            >
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{d.language}</Badge>
                <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Timer className="h-3.5 w-3.5" />
                  {d.durationSec}s
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold">{d.topic}</p>
              <p className="mt-1 text-xs text-muted-foreground">{d.steps.length} prompts in the loop</p>
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 text-center">
          <p className="text-sm text-muted-foreground">Selected drill</p>
          <p className="mt-1 text-lg font-semibold">
            {drill.language} · {drill.topic}
          </p>
          <Button onClick={() => start()} size="lg" className="mt-4 gap-2">
            <Zap className="h-4 w-4" />
            Start {drill.durationSec}-second sprint
          </Button>
        </div>
      </div>
    )
  }

  const step = drill.steps[stepIndex]
  const timePct = Math.round((timeLeft / drill.durationSec) * 100)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{drill.language}</Badge>
          <span className="text-xs text-muted-foreground">{drill.topic}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-emerald-400">+{correct}</span>
          <span className="text-destructive">-{wrong}</span>
          <span
            className={cn(
              "rounded-md border px-2 py-0.5 font-mono text-xs",
              timeLeft <= 10 ? "border-destructive/40 text-destructive" : "border-border text-muted-foreground",
            )}
          >
            {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
            {String(timeLeft % 60).padStart(2, "0")}
          </span>
        </div>
      </div>

      <Progress value={timePct} className="h-1.5" />

      <form
        onSubmit={handleSubmit}
        className={cn(
          "rounded-2xl border bg-card p-8 transition-colors",
          feedback === "right" && "border-emerald-500/50",
          feedback === "wrong" && "border-destructive/50",
          feedback === "none" && "border-border",
        )}
      >
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Prompt</p>
        <p className="mt-2 text-xl font-semibold leading-relaxed">{step.prompt}</p>
        {step.hint && (
          <p className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3" />
            {step.hint}
          </p>
        )}
        <div className="mt-6 flex items-center gap-2">
          <Input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Type your answer and press Enter"
            className={cn(
              "h-11 text-base",
              feedback === "right" && "border-emerald-500/50",
              feedback === "wrong" && "border-destructive/50",
            )}
            autoFocus
            autoComplete="off"
            spellCheck={false}
          />
          <Button type="submit" className="gap-1">
            <Check className="h-4 w-4" />
            Go
          </Button>
        </div>
      </form>

      <div className="flex items-center justify-end">
        <Button variant="ghost" size="sm" onClick={() => setPhase("done")}>
          End early
        </Button>
      </div>
    </div>
  )
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string
  value: string | number
  tone?: "good" | "warn"
}) {
  const toneClass =
    tone === "good" ? "text-emerald-400" : tone === "warn" ? "text-amber-400" : "text-foreground"
  return (
    <div className="rounded-lg border border-border bg-background/40 p-3">
      <p className={cn("text-2xl font-semibold", toneClass)}>{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
