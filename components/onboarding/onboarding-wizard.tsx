"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Briefcase,
  CheckCircle2,
  Code2,
  Database,
  FileType2,
  Globe,
  Lightbulb,
  Rocket,
  Sparkles,
  Target,
  Wand2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Goal = "first-job" | "career-switch" | "hobby" | "improve" | "side-project"
type Level = "complete-beginner" | "some-experience" | "intermediate" | "advanced"
type Lang = "python" | "javascript" | "html" | "react" | "sql" | "typescript"

const GOAL_OPTIONS: { id: Goal; title: string; description: string; icon: typeof Briefcase }[] = [
  { id: "first-job", title: "Get my first dev job", description: "Become job-ready end-to-end.", icon: Briefcase },
  { id: "career-switch", title: "Switch careers into tech", description: "Move from your current field.", icon: Rocket },
  { id: "hobby", title: "Learn for fun", description: "Code as a creative hobby.", icon: Sparkles },
  { id: "improve", title: "Improve my current skills", description: "Sharpen what you already know.", icon: Target },
  { id: "side-project", title: "Build a side project", description: "Ship something this month.", icon: Wand2 },
]

const LEVEL_OPTIONS: { id: Level; title: string; description: string }[] = [
  { id: "complete-beginner", title: "Complete beginner", description: "I've never written code." },
  { id: "some-experience", title: "Some experience", description: "I've done a few tutorials." },
  { id: "intermediate", title: "Intermediate", description: "I've built small projects." },
  { id: "advanced", title: "Advanced", description: "I write code professionally." },
]

const LANG_OPTIONS: {
  id: Lang
  title: string
  description: string
  hours: string
  icon: typeof Code2
  accent: string
}[] = [
  { id: "python", title: "Python", description: "Friendly syntax, used everywhere.", hours: "~26 hrs", icon: Code2, accent: "from-primary/30 to-accent/15" },
  { id: "javascript", title: "JavaScript", description: "Power the modern web.", hours: "~28 hrs", icon: Globe, accent: "from-yellow-500/25 to-emerald-500/15" },
  { id: "html", title: "HTML & CSS", description: "Build your first webpages.", hours: "~14 hrs", icon: FileType2, accent: "from-orange-500/25 to-rose-500/15" },
  { id: "react", title: "React", description: "Component-based UIs.", hours: "~22 hrs", icon: Atom, accent: "from-cyan-500/25 to-blue-500/15" },
  { id: "sql", title: "SQL", description: "Talk fluently to databases.", hours: "~12 hrs", icon: Database, accent: "from-emerald-500/25 to-teal-500/15" },
  { id: "typescript", title: "TypeScript", description: "Type-safe JavaScript.", hours: "~18 hrs", icon: Lightbulb, accent: "from-blue-500/25 to-violet-500/15" },
]

export function OnboardingWizard() {
  const router = useRouter()
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [goal, setGoal] = useState<Goal | null>(null)
  const [level, setLevel] = useState<Level | null>(null)
  const [lang, setLang] = useState<Lang | null>(null)

  function next() {
    if (step === 1 && goal) setStep(2)
    else if (step === 2 && level) setStep(3)
  }

  function back() {
    if (step === 3) setStep(2)
    else if (step === 2) setStep(1)
  }

  function finish() {
    if (!lang) return
    try {
      window.localStorage.setItem(
        "codementor:onboarding",
        JSON.stringify({ goal, level, lang, completedAt: new Date().toISOString() }),
      )
    } catch {
      /* ignore quota / private mode */
    }
    router.push(`/learn/${lang}`)
  }

  return (
    <div className="flex flex-col gap-6">
      <ProgressBar current={step} total={3} />

      <div className="rounded-2xl border border-border/60 bg-card/50 p-6 shadow-lg shadow-black/10 md:p-8">
        {step === 1 && (
          <StepShell title="What's your goal?" subtitle="Pick the one that fits you best — you can change this later.">
            <div className="grid gap-3 sm:grid-cols-2">
              {GOAL_OPTIONS.map((g) => {
                const Icon = g.icon
                const selected = goal === g.id
                return (
                  <RadioCard
                    key={g.id}
                    selected={selected}
                    onSelect={() => setGoal(g.id)}
                    label={g.title}
                    name="onboarding-goal"
                    value={g.id}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                        selected ? "bg-primary/20 text-primary" : "bg-card text-muted-foreground",
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold text-foreground">{g.title}</span>
                      <span className="text-xs text-muted-foreground">{g.description}</span>
                    </span>
                  </RadioCard>
                )
              })}
            </div>
          </StepShell>
        )}

        {step === 2 && (
          <StepShell title="How much have you coded before?" subtitle="We'll start at the right depth — no skipping fundamentals if you don't want to.">
            <div className="grid gap-3 sm:grid-cols-2">
              {LEVEL_OPTIONS.map((l) => {
                const selected = level === l.id
                return (
                  <RadioCard
                    key={l.id}
                    selected={selected}
                    onSelect={() => setLevel(l.id)}
                    label={l.title}
                    name="onboarding-level"
                    value={l.id}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                        selected ? "bg-primary/20 text-primary" : "bg-card text-muted-foreground",
                      )}
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold text-foreground">{l.title}</span>
                      <span className="text-xs text-muted-foreground">{l.description}</span>
                    </span>
                  </RadioCard>
                )
              })}
            </div>
          </StepShell>
        )}

        {step === 3 && (
          <StepShell title="Pick your first language" subtitle="You can always add more later. We recommend sticking with one until it clicks.">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {LANG_OPTIONS.map((l) => {
                const Icon = l.icon
                const selected = lang === l.id
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLang(l.id)}
                    aria-pressed={selected}
                    className={cn(
                      "group relative flex flex-col gap-3 overflow-hidden rounded-xl border p-4 text-left transition-all",
                      selected
                        ? "border-primary bg-card shadow-md shadow-primary/10"
                        : "border-border/60 bg-card/40 hover:-translate-y-0.5 hover:border-border hover:bg-card/80",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br opacity-50 blur-2xl",
                        l.accent,
                      )}
                    />
                    <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 bg-background/40">
                      <Icon className="h-5 w-5 text-foreground" aria-hidden="true" />
                    </span>
                    <span className="relative flex flex-col gap-1">
                      <span className="text-sm font-semibold text-foreground">{l.title}</span>
                      <span className="text-xs text-muted-foreground">{l.description}</span>
                      <span className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                        {l.hours}
                      </span>
                    </span>
                    {selected && (
                      <CheckCircle2 className="absolute right-3 top-3 h-4 w-4 text-primary" aria-hidden="true" />
                    )}
                  </button>
                )
              })}
            </div>
          </StepShell>
        )}

        <div className="mt-8 flex flex-col-reverse items-center justify-between gap-3 border-t border-border/40 pt-6 sm:flex-row">
          <Button
            type="button"
            variant="ghost"
            onClick={back}
            disabled={step === 1}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </Button>

          <div className="flex items-center gap-3">
            <Button asChild variant="link" className="text-xs text-muted-foreground">
              <Link href="/dashboard">Skip for now</Link>
            </Button>

            {step < 3 ? (
              <Button
                type="button"
                onClick={next}
                disabled={(step === 1 && !goal) || (step === 2 && !level)}
                className="gap-2 bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-95"
              >
                Continue
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={finish}
                disabled={!lang}
                className="gap-2 bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-95"
              >
                Start learning
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = (current / total) * 100
  return (
    <div className="flex flex-col gap-2" aria-label={`Step ${current} of ${total}`}>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Step <span className="font-semibold text-foreground">{current}</span> of {total}
        </span>
        <span className="tabular-nums">{Math.round(pct)}%</span>
      </div>
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

function StepShell({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-balance text-xl font-semibold tracking-tight md:text-2xl">{title}</h2>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {children}
    </div>
  )
}

function RadioCard({
  selected,
  onSelect,
  children,
  label,
  name,
  value,
}: {
  selected: boolean
  onSelect: () => void
  children: React.ReactNode
  label: string
  name: string
  value: string
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all",
        selected
          ? "border-primary bg-primary/5 shadow-sm shadow-primary/10"
          : "border-border/60 bg-card/40 hover:border-border hover:bg-card/80",
      )}
    >
      <input
        type="radio"
        className="sr-only"
        name={name}
        value={value}
        checked={selected}
        onChange={onSelect}
        aria-label={label}
      />
      {children}
    </label>
  )
}
