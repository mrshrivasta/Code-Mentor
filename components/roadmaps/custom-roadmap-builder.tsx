"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Plus,
  Sparkles,
  Target,
  Trash2,
  Wand2,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { Roadmap, RoadmapNode } from "@/lib/roadmaps"

type Step = 1 | 2 | 3

type PickedNode = {
  nodeId: string
  roadmapSlug: string
  title: string
  estMinutes: number
  type: RoadmapNode["type"]
}

type GeneratedWeek = {
  weekNumber: number
  hours: number
  items: PickedNode[]
}

const GOAL_PRESETS = [
  "Become a Frontend Developer",
  "Land my first internship",
  "Switch from QA to Backend",
  "Ship an AI side project",
  "Pass a FAANG interview",
  "Build a startup MVP",
]

export function CustomRoadmapBuilder({ roadmaps }: { roadmaps: Roadmap[] }) {
  const [step, setStep] = useState<Step>(1)
  const [goal, setGoal] = useState("")
  const [notes, setNotes] = useState("")
  const [weeklyHours, setWeeklyHours] = useState(8)
  const [deadlineWeeks, setDeadlineWeeks] = useState(16)
  const [picked, setPicked] = useState<PickedNode[]>([])
  const [activeRoadmap, setActiveRoadmap] = useState<string>(roadmaps[0]?.slug ?? "")
  const [generated, setGenerated] = useState<GeneratedWeek[] | null>(null)

  const currentRoadmap = roadmaps.find((r) => r.slug === activeRoadmap) ?? roadmaps[0]

  const totalMinutes = picked.reduce((n, p) => n + (p.estMinutes || 30), 0)
  const totalHours = Math.round(totalMinutes / 60)

  const pickedIds = useMemo(() => new Set(picked.map((p) => p.nodeId)), [picked])

  function togglePick(node: RoadmapNode, roadmap: Roadmap) {
    if (pickedIds.has(node.id)) {
      setPicked((p) => p.filter((x) => x.nodeId !== node.id))
      return
    }
    setPicked((p) => [
      ...p,
      {
        nodeId: node.id,
        roadmapSlug: roadmap.slug,
        title: node.title,
        estMinutes: node.estMinutes ?? 30,
        type: node.type ?? (node.level === "Advanced" ? "recommended" : "core"),
      },
    ])
  }

  function generatePlan() {
    const weeks: GeneratedWeek[] = []
    let buffer: PickedNode[] = []
    let bufferMinutes = 0
    const targetMinutes = weeklyHours * 60
    let weekNum = 1

    for (const node of picked) {
      buffer.push(node)
      bufferMinutes += node.estMinutes || 30
      if (bufferMinutes >= targetMinutes) {
        weeks.push({ weekNumber: weekNum++, hours: Math.round(bufferMinutes / 60), items: buffer })
        buffer = []
        bufferMinutes = 0
      }
    }
    if (buffer.length > 0) {
      weeks.push({ weekNumber: weekNum, hours: Math.round(bufferMinutes / 60), items: buffer })
    }
    setGenerated(weeks)
    setStep(3)
  }

  function reset() {
    setGoal("")
    setNotes("")
    setWeeklyHours(8)
    setDeadlineWeeks(16)
    setPicked([])
    setGenerated(null)
    setStep(1)
  }

  return (
    <div className="space-y-8 pb-16">
      <div>
        <Link
          href="/roadmaps"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All roadmaps
        </Link>
      </div>

      <header className="rounded-3xl border border-border/60 bg-gradient-to-br from-card via-card/60 to-background p-6 sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1 text-[11px] font-medium text-muted-foreground">
          <Wand2 className="h-3.5 w-3.5 text-primary" />
          Custom roadmap builder
        </span>
        <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Tell us where you want to go. We&apos;ll plan the road.
        </h1>
        <p className="mt-3 max-w-2xl text-pretty text-sm text-muted-foreground sm:text-base">
          Three quick steps. Set a goal, pick the topics you want to learn, then let us turn it into a
          week-by-week schedule that actually fits your life.
        </p>

        <Stepper step={step} />
      </header>

      {step === 1 ? (
        <StepGoal
          goal={goal}
          setGoal={setGoal}
          notes={notes}
          setNotes={setNotes}
          weeklyHours={weeklyHours}
          setWeeklyHours={setWeeklyHours}
          deadlineWeeks={deadlineWeeks}
          setDeadlineWeeks={setDeadlineWeeks}
          onNext={() => setStep(2)}
        />
      ) : null}

      {step === 2 ? (
        <StepPickNodes
          roadmaps={roadmaps}
          currentRoadmap={currentRoadmap}
          setActiveRoadmap={setActiveRoadmap}
          picked={picked}
          pickedIds={pickedIds}
          totalHours={totalHours}
          weeklyHours={weeklyHours}
          deadlineWeeks={deadlineWeeks}
          onTogglePick={togglePick}
          onRemovePick={(id) => setPicked((p) => p.filter((x) => x.nodeId !== id))}
          onClear={() => setPicked([])}
          onBack={() => setStep(1)}
          onGenerate={generatePlan}
        />
      ) : null}

      {step === 3 && generated ? (
        <StepPlan
          goal={goal}
          notes={notes}
          weeklyHours={weeklyHours}
          weeks={generated}
          totalHours={totalHours}
          onBack={() => setStep(2)}
          onReset={reset}
        />
      ) : null}
    </div>
  )
}

function Stepper({ step }: { step: Step }) {
  const steps = [
    { n: 1, label: "Set your goal" },
    { n: 2, label: "Pick your topics" },
    { n: 3, label: "Get your plan" },
  ]
  return (
    <ol className="mt-6 flex flex-wrap gap-2">
      {steps.map((s) => {
        const active = step === s.n
        const done = step > s.n
        return (
          <li
            key={s.n}
            className={cn(
              "flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium",
              active && "border-primary/40 bg-primary/10 text-primary",
              done && "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
              !active && !done && "border-border/60 bg-card/40 text-muted-foreground",
            )}
          >
            <span
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold",
                active && "bg-primary text-primary-foreground",
                done && "bg-emerald-500 text-emerald-950",
                !active && !done && "bg-muted text-muted-foreground",
              )}
            >
              {done ? <Check className="h-3 w-3" /> : s.n}
            </span>
            {s.label}
          </li>
        )
      })}
    </ol>
  )
}

/* ---------- Step 1 ---------- */

function StepGoal({
  goal,
  setGoal,
  notes,
  setNotes,
  weeklyHours,
  setWeeklyHours,
  deadlineWeeks,
  setDeadlineWeeks,
  onNext,
}: {
  goal: string
  setGoal: (v: string) => void
  notes: string
  setNotes: (v: string) => void
  weeklyHours: number
  setWeeklyHours: (v: number) => void
  deadlineWeeks: number
  setDeadlineWeeks: (v: number) => void
  onNext: () => void
}) {
  return (
    <section className="space-y-6 rounded-2xl border border-border/60 bg-card/30 p-6">
      <header className="flex items-start gap-3">
        <Target className="mt-0.5 h-5 w-5 text-primary" />
        <div>
          <h2 className="text-lg font-semibold text-foreground">What do you want to achieve?</h2>
          <p className="text-sm text-muted-foreground">
            Be specific — &ldquo;Get my first frontend job&rdquo; works better than &ldquo;Learn coding&rdquo;.
          </p>
        </div>
      </header>

      <div className="grid gap-3">
        <Label htmlFor="goal" className="text-sm">
          Your goal
        </Label>
        <Input
          id="goal"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="e.g. Become a Frontend Developer"
        />
        <div className="flex flex-wrap gap-2">
          {GOAL_PRESETS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGoal(g)}
              className="rounded-full border border-border/60 bg-card/40 px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-card/70 hover:text-foreground"
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3">
        <Label htmlFor="notes" className="text-sm">
          Anything we should know? <span className="text-muted-foreground">(optional)</span>
        </Label>
        <Textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="What's your background? What did you already try?"
          rows={3}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <SliderField
          icon={Clock}
          label="Hours per week"
          value={weeklyHours}
          min={2}
          max={30}
          onChange={setWeeklyHours}
          suffix="h"
          hint="Be honest — consistency beats binges."
        />
        <SliderField
          icon={Calendar}
          label="Target timeline"
          value={deadlineWeeks}
          min={4}
          max={52}
          onChange={setDeadlineWeeks}
          suffix=" weeks"
          hint="We'll fit your topics into this many weeks."
        />
      </div>

      <div className="flex justify-end">
        <Button onClick={onNext} disabled={!goal.trim()}>
          Pick topics
          <ArrowRight className="ml-1 h-3.5 w-3.5" />
        </Button>
      </div>
    </section>
  )
}

function SliderField({
  icon: Icon,
  label,
  value,
  min,
  max,
  onChange,
  suffix,
  hint,
}: {
  icon: typeof Clock
  label: string
  value: number
  min: number
  max: number
  onChange: (v: number) => void
  suffix: string
  hint?: string
}) {
  return (
    <div className="rounded-xl border border-border/60 bg-card/40 p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
          <Icon className="h-4 w-4 text-primary" />
          {label}
        </span>
        <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs font-medium tabular-nums text-foreground">
          {value}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-1 w-full appearance-none rounded-full bg-muted accent-primary"
        aria-label={label}
      />
      {hint ? <p className="mt-2 text-[11px] text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

/* ---------- Step 2 ---------- */

function StepPickNodes({
  roadmaps,
  currentRoadmap,
  setActiveRoadmap,
  picked,
  pickedIds,
  totalHours,
  weeklyHours,
  deadlineWeeks,
  onTogglePick,
  onRemovePick,
  onClear,
  onBack,
  onGenerate,
}: {
  roadmaps: Roadmap[]
  currentRoadmap?: Roadmap
  setActiveRoadmap: (slug: string) => void
  picked: PickedNode[]
  pickedIds: Set<string>
  totalHours: number
  weeklyHours: number
  deadlineWeeks: number
  onTogglePick: (node: RoadmapNode, roadmap: Roadmap) => void
  onRemovePick: (id: string) => void
  onClear: () => void
  onBack: () => void
  onGenerate: () => void
}) {
  const targetHours = weeklyHours * deadlineWeeks
  const fitPct = Math.min(100, Math.round((totalHours / targetHours) * 100))
  const isOverBudget = totalHours > targetHours

  return (
    <section className="grid gap-6 lg:grid-cols-[2fr_1fr]" aria-label="Pick topics">
      <div className="space-y-4">
        <div className="rounded-2xl border border-border/60 bg-card/30 p-5">
          <h2 className="text-lg font-semibold text-foreground">Pick the topics you want to learn</h2>
          <p className="text-sm text-muted-foreground">
            Browse any CodeMentor roadmap and tap a node to add it to your plan.
          </p>

          <div className="mt-4 -mx-1 flex gap-2 overflow-x-auto pb-1">
            {roadmaps.map((r) => (
              <button
                key={r.slug}
                type="button"
                onClick={() => setActiveRoadmap(r.slug)}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  currentRoadmap?.slug === r.slug
                    ? "border-foreground bg-foreground text-background"
                    : "border-border/60 bg-card/40 text-muted-foreground hover:bg-card/70 hover:text-foreground",
                )}
              >
                <span className="mr-1">{r.icon}</span>
                {r.title}
              </button>
            ))}
          </div>
        </div>

        {currentRoadmap ? (
          <div className="space-y-4">
            {currentRoadmap.sections.map((s, sIdx) => (
              <div key={`${s.kind}-${sIdx}`} className="rounded-2xl border border-border/60 bg-card/30">
                <div className="border-b border-border/60 p-4">
                  <h3 className="text-sm font-semibold text-foreground">{s.title ?? s.kind}</h3>
                  {s.description ?? s.summary ? (
                    <p className="text-xs text-muted-foreground">{s.description ?? s.summary}</p>
                  ) : null}
                </div>
                <ul className="grid gap-2 p-3 sm:grid-cols-2">
                  {s.nodes.map((n) => {
                    const isPicked = pickedIds.has(n.id)
                    return (
                      <li key={n.id}>
                        <button
                          type="button"
                          onClick={() => onTogglePick(n, currentRoadmap)}
                          className={cn(
                            "flex w-full items-start gap-2 rounded-xl border p-3 text-left transition-colors",
                            isPicked
                              ? "border-primary/40 bg-primary/10"
                              : "border-border/60 bg-card/40 hover:bg-card/70",
                          )}
                          aria-pressed={isPicked}
                        >
                          <span
                            className={cn(
                              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border",
                              isPicked
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-card",
                            )}
                          >
                            {isPicked ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3 text-muted-foreground" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium text-foreground">{n.title}</span>
                            {(n.summary ?? n.note) ? (
                              <span className="mt-0.5 line-clamp-1 block text-xs text-muted-foreground">
                                {n.summary ?? n.note}
                              </span>
                            ) : null}
                            <span className="mt-1 inline-flex items-center gap-2 text-[11px] text-muted-foreground">
                              <span className="capitalize">{n.type ?? n.level ?? "Core"}</span>
                              {n.estMinutes ? <span>{`\u00B7 ~${n.estMinutes} min`}</span> : null}
                            </span>
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <aside className="lg:sticky lg:top-20 lg:h-fit">
        <div className="rounded-2xl border border-border/60 bg-card/40 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Your picks</h3>
            <span className="rounded-md bg-muted px-1.5 py-0.5 text-[11px] tabular-nums text-foreground">
              {picked.length}
            </span>
          </div>

          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span>{totalHours}h of {targetHours}h target</span>
              <span className={cn("font-medium", isOverBudget ? "text-amber-300" : "text-foreground")}>
                {fitPct}%
              </span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className={cn(
                  "h-full bg-gradient-to-r",
                  isOverBudget ? "from-amber-500 to-rose-500" : "from-primary to-accent",
                )}
                style={{ width: `${fitPct}%` }}
              />
            </div>
            {isOverBudget ? (
              <p className="mt-2 text-[11px] text-amber-300">
                You&apos;re over budget — either trim picks or extend the timeline.
              </p>
            ) : null}
          </div>

          <ul className="mt-4 max-h-72 space-y-1.5 overflow-y-auto pr-1">
            {picked.length === 0 ? (
              <li className="rounded-lg border border-dashed border-border/60 p-3 text-center text-xs text-muted-foreground">
                Tap nodes on the left to add them here.
              </li>
            ) : (
              picked.map((p) => (
                <li
                  key={p.nodeId}
                  className="flex items-start gap-2 rounded-lg border border-border/60 bg-card/30 p-2 text-xs"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium text-foreground">{p.title}</span>
                    <span className="text-[10px] text-muted-foreground">~{p.estMinutes} min</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemovePick(p.nodeId)}
                    className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label={`Remove ${p.title}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </li>
              ))
            )}
          </ul>

          <div className="mt-4 flex flex-col gap-2">
            <Button onClick={onGenerate} disabled={picked.length === 0}>
              Generate plan
              <Sparkles className="ml-1 h-3.5 w-3.5" />
            </Button>
            <div className="flex justify-between text-xs">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-3 w-3" />
                Back
              </button>
              <button
                type="button"
                onClick={onClear}
                disabled={picked.length === 0}
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground disabled:opacity-50"
              >
                <Trash2 className="h-3 w-3" />
                Clear all
              </button>
            </div>
          </div>
        </div>
      </aside>
    </section>
  )
}

/* ---------- Step 3 ---------- */

function StepPlan({
  goal,
  notes,
  weeklyHours,
  weeks,
  totalHours,
  onBack,
  onReset,
}: {
  goal: string
  notes: string
  weeklyHours: number
  weeks: GeneratedWeek[]
  totalHours: number
  onBack: () => void
  onReset: () => void
}) {
  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-border/60 bg-card/30 p-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
          <Check className="h-3.5 w-3.5" />
          Plan generated
        </span>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
          {goal || "Your custom roadmap"}
        </h2>
        {notes ? <p className="mt-1 text-sm text-muted-foreground">{notes}</p> : null}

        <dl className="mt-4 grid gap-3 sm:grid-cols-3">
          <Stat label="Weeks" value={String(weeks.length)} />
          <Stat label="Hours per week" value={`${weeklyHours}h`} />
          <Stat label="Total time" value={`${totalHours}h`} />
        </dl>

        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={onBack} variant="ghost">
            <ArrowLeft className="mr-1 h-3.5 w-3.5" />
            Back to topics
          </Button>
          <Button onClick={onReset} variant="ghost" className="text-muted-foreground">
            Start over
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {weeks.map((w) => (
          <div key={w.weekNumber} className="rounded-2xl border border-border/60 bg-card/30 p-5">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-base font-semibold text-foreground">
                Week {String(w.weekNumber).padStart(2, "0")}
              </h3>
              <span className="text-xs text-muted-foreground">{w.hours}h · {w.items.length} items</span>
            </div>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {w.items.map((it) => (
                <li
                  key={it.nodeId}
                  className="rounded-xl border border-border/60 bg-card/40 p-3 text-sm"
                >
                  <p className="font-medium text-foreground">{it.title}</p>
                  <p className="mt-1 text-[11px] capitalize text-muted-foreground">
                    {it.type} · ~{it.estMinutes} min
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card/40 p-3">
      <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="text-base font-medium text-foreground">{value}</dd>
    </div>
  )
}
