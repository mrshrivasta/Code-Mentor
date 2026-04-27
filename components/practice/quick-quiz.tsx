"use client"

import { useEffect, useMemo, useState } from "react"
import { ArrowRight, Check, RefreshCw, Sparkles, Trophy, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import type { QuizQuestion } from "@/lib/practice-data"
import { CompletionCelebration } from "@/components/site/completion-celebration"

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function QuickQuiz({
  allQuestions,
  count = 5,
  durationSec = 180,
}: {
  allQuestions: QuizQuestion[]
  count?: number
  durationSec?: number
}) {
  const [seed, setSeed] = useState(0)
  const questions = useMemo(() => shuffle(allQuestions).slice(0, count), [allQuestions, count, seed])

  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [answers, setAnswers] = useState<{ correct: boolean; pickedIndex: number }[]>([])
  const [done, setDone] = useState(false)
  const [timeLeft, setTimeLeft] = useState(durationSec)
  const [celebrate, setCelebrate] = useState(false)

  useEffect(() => {
    if (done) return
    if (timeLeft <= 0) {
      setDone(true)
      return
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [timeLeft, done])

  const q = questions[index]
  const correct = answers.filter((a) => a.correct).length
  const score = Math.round((correct / questions.length) * 100)

  function submit() {
    if (picked === null || !q) return
    const isCorrect = picked === q.correctIndex
    const next = [...answers, { correct: isCorrect, pickedIndex: picked }]
    setAnswers(next)
  }

  function nextQ() {
    if (index + 1 >= questions.length) {
      setDone(true)
      const finalScore = Math.round((answers.filter((a) => a.correct).length / questions.length) * 100)
      if (finalScore >= 80) setCelebrate(true)
      return
    }
    setIndex((i) => i + 1)
    setPicked(null)
  }

  function reset() {
    setSeed((s) => s + 1)
    setIndex(0)
    setPicked(null)
    setAnswers([])
    setDone(false)
    setTimeLeft(durationSec)
  }

  if (done) {
    const passed = score >= 80
    const mins = Math.floor((durationSec - timeLeft) / 60)
    const secs = (durationSec - timeLeft) % 60
    return (
      <>
        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <div
            className={cn(
              "mx-auto flex h-14 w-14 items-center justify-center rounded-full",
              passed ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-400",
            )}
          >
            {passed ? <Trophy className="h-7 w-7" /> : <Sparkles className="h-7 w-7" />}
          </div>
          <h2 className="mt-4 text-2xl font-semibold">
            {passed ? "Great run!" : "Solid effort"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            You scored {correct}/{questions.length} ({score}%) in {mins}m {secs}s.
          </p>
          <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3">
            <Stat label="Score" value={`${score}%`} />
            <Stat label="Correct" value={`${correct}/${questions.length}`} tone="good" />
            <Stat
              label="Wrong"
              value={`${questions.length - correct}`}
              tone={questions.length - correct === 0 ? "good" : "warn"}
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <Button onClick={reset} className="gap-2">
              <RefreshCw className="h-4 w-4" />
              New quiz
            </Button>
            <Button asChild variant="outline" className="bg-transparent">
              <a href="/practice/mistakes">Review mistakes</a>
            </Button>
          </div>
        </div>
        <CompletionCelebration
          open={celebrate}
          onOpenChange={setCelebrate}
          title="Nice work!"
          description={`You scored ${score}% on the quick quiz.`}
          xp={50 + correct * 10}
        />
      </>
    )
  }

  const timePct = Math.round((timeLeft / durationSec) * 100)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-3">
          <Badge variant="secondary">{q.language}</Badge>
          <span className="text-xs text-muted-foreground">{q.topic}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-muted-foreground">
            Q {index + 1}/{questions.length}
          </span>
          <span
            className={cn(
              "rounded-md border px-2 py-0.5 font-mono text-xs",
              timeLeft <= 30 ? "border-destructive/40 text-destructive" : "border-border text-muted-foreground",
            )}
          >
            {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
            {String(timeLeft % 60).padStart(2, "0")}
          </span>
        </div>
      </div>

      <Progress value={timePct} className="h-1.5" />

      <div className="rounded-2xl border border-border bg-card p-6">
        <h3 className="text-lg font-semibold leading-relaxed">{q.prompt}</h3>
        <ul className="mt-5 grid gap-2">
          {q.choices.map((c, i) => {
            const isPicked = picked === i
            const submitted = answers.length > index
            const isCorrect = submitted && i === q.correctIndex
            const isWrongPick = submitted && isPicked && i !== q.correctIndex
            return (
              <li key={i}>
                <button
                  type="button"
                  disabled={submitted}
                  onClick={() => setPicked(i)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm transition-colors",
                    !submitted && isPicked
                      ? "border-primary bg-primary/10"
                      : "border-border bg-background/40 hover:border-primary/40",
                    isCorrect && "border-emerald-500/50 bg-emerald-500/10",
                    isWrongPick && "border-destructive/50 bg-destructive/10",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                      !submitted && isPicked && "border-primary text-primary",
                      isCorrect && "border-emerald-500 text-emerald-400",
                      isWrongPick && "border-destructive text-destructive",
                    )}
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="flex-1">{c}</span>
                  {isCorrect && <Check className="h-4 w-4 text-emerald-400" />}
                  {isWrongPick && <X className="h-4 w-4 text-destructive" />}
                </button>
              </li>
            )
          })}
        </ul>

        {answers.length > index && (
          <p className="mt-5 rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm leading-relaxed">
            <Sparkles className="mr-2 inline h-3.5 w-3.5 text-primary" />
            {q.explanation}
          </p>
        )}
      </div>

      <div className="flex items-center justify-end gap-2">
        {answers.length === index ? (
          <Button onClick={submit} disabled={picked === null} className="gap-2">
            Submit
          </Button>
        ) : (
          <Button onClick={nextQ} className="gap-2">
            {index + 1 >= questions.length ? "See results" : "Next question"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        )}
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
  value: string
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
