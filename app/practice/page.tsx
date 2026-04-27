import type { Metadata } from "next"
import Link from "next/link"
import {
  AlertTriangle,
  ArrowRight,
  Brain,
  Flame,
  Gauge,
  Repeat,
  Target,
  Timer,
  Trophy,
  Zap,
} from "lucide-react"
import { PageHeader } from "@/components/site/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { practiceStats, weakTopics } from "@/lib/practice-data"

export const metadata: Metadata = {
  title: "Practice",
  description:
    "Sharpen your skills with mistake review, weak-topic drills, revision flashcards, quick quizzes, and timed speed runs.",
}

const modes = [
  {
    href: "/practice/mistakes",
    title: "Mistake tracker",
    desc: "Review every question you got wrong, with the explanation right next to your answer.",
    icon: AlertTriangle,
    accent: "from-rose-500/15 to-rose-500/5",
    badge: "Targeted",
  },
  {
    href: "/practice/weak-topics",
    title: "Weak topics",
    desc: "Topics where your accuracy dips. We surface them so you can shore them up.",
    icon: Target,
    accent: "from-amber-500/15 to-amber-500/5",
    badge: "Smart",
  },
  {
    href: "/practice/revision",
    title: "Revision mode",
    desc: "Calm, no-timer flashcards to refresh recently learned concepts.",
    icon: Repeat,
    accent: "from-emerald-500/15 to-emerald-500/5",
    badge: "Spaced",
  },
  {
    href: "/practice/quiz",
    title: "Quick quiz",
    desc: "Five mixed questions in three minutes. Great for a daily warm-up.",
    icon: Brain,
    accent: "from-sky-500/15 to-sky-500/5",
    badge: "5 questions",
  },
  {
    href: "/practice/speed",
    title: "Speed learning",
    desc: "Timed sprints that drill core vocabulary and patterns into muscle memory.",
    icon: Zap,
    accent: "from-violet-500/15 to-violet-500/5",
    badge: "60 seconds",
  },
  {
    href: "/challenges",
    title: "Daily challenge",
    desc: "Today's curated problem. Streak protection if you solve it before midnight.",
    icon: Flame,
    accent: "from-orange-500/15 to-orange-500/5",
    badge: "Today",
  },
]

export default function PracticePage() {
  return (
    <div className="container max-w-6xl py-8">
      <PageHeader
        eyebrow="Practice"
        title="Train smarter, not just longer"
        description="Pick a focused practice mode. Each one targets a different weakness so every minute pays off."
      >
        <Button asChild size="sm" className="gap-2">
          <Link href="/practice/quiz">
            <Brain className="h-4 w-4" />
            Start quick quiz
          </Link>
        </Button>
      </PageHeader>

      <section className="grid grid-cols-2 gap-3 pt-8 md:grid-cols-4">
        <StatTile icon={Gauge} label="Quiz accuracy" value={`${practiceStats.quizAccuracy}%`} />
        <StatTile icon={Flame} label="Practice streak" value={`${practiceStats.practiceStreakDays} days`} />
        <StatTile icon={Repeat} label="Revisions this week" value={practiceStats.revisionsThisWeek} />
        <StatTile icon={Trophy} label="Mistakes fixed" value={practiceStats.mistakesFixed} />
      </section>

      <section className="grid gap-4 pt-8 sm:grid-cols-2 lg:grid-cols-3">
        {modes.map((m) => {
          const Icon = m.icon
          return (
            <Link
              key={m.href}
              href={m.href}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <div
                aria-hidden
                className={`absolute inset-0 bg-gradient-to-br ${m.accent} opacity-60`}
              />
              <div className="relative flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background/60">
                    <Icon className="h-5 w-5 text-primary" />
                  </span>
                  <Badge variant="secondary" className="bg-background/80">
                    {m.badge}
                  </Badge>
                </div>
                <div>
                  <h3 className="text-base font-semibold">{m.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>
                </div>
                <div className="flex items-center gap-1 text-sm font-medium text-primary">
                  Open mode
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          )
        })}
      </section>

      <section className="grid gap-6 pt-10 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              Top weak topics this week
            </CardTitle>
            <CardDescription>Tap one to jump straight into focused practice.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-border">
              {weakTopics.slice(0, 4).map((w) => (
                <li key={w.id} className="flex items-center gap-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {w.topic} <span className="text-muted-foreground">· {w.language}</span>
                    </p>
                    <p className="truncate text-xs text-muted-foreground">{w.recommendation}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{w.accuracy}%</p>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">accuracy</p>
                  </div>
                  <Button asChild variant="outline" size="sm" className="bg-transparent">
                    <Link href={`/learn/${w.langSlug}/${w.topicSlug}`}>Practice</Link>
                  </Button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Timer className="h-4 w-4 text-primary" />
              Recommended next
            </CardTitle>
            <CardDescription>Personalized based on recent attempts.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <RecommendedRow
              title="Quick quiz"
              meta="5 questions · ~3 min"
              href="/practice/quiz"
              icon={Brain}
            />
            <RecommendedRow
              title="Speed sprint: Array methods"
              meta="JavaScript · 60 sec"
              href="/practice/speed"
              icon={Zap}
            />
            <RecommendedRow
              title="Revision: useEffect"
              meta="React · flashcards"
              href="/practice/revision"
              icon={Repeat}
            />
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

function StatTile({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string | number
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
    </div>
  )
}

function RecommendedRow({
  title,
  meta,
  href,
  icon: Icon,
}: {
  title: string
  meta: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-lg border border-border bg-background/40 p-3 transition-colors hover:border-primary/40"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{title}</p>
        <p className="truncate text-xs text-muted-foreground">{meta}</p>
      </div>
      <ArrowRight className="h-4 w-4 text-muted-foreground" />
    </Link>
  )
}
