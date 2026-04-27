import type { Metadata } from "next"
import Link from "next/link"
import { Calendar as CalendarIcon, CheckCircle2, Flame, Lock, Sparkles } from "lucide-react"
import { PageHeader } from "@/components/site/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { learner } from "@/lib/learner-data"
import { streakRewards } from "@/lib/missions-data"

export const metadata: Metadata = {
  title: "Streak rewards",
  description: "Daily streak rewards. Show up, earn XP, unlock milestones.",
}

export default function StreakPage() {
  const next = streakRewards.find((r) => !r.unlocked) ?? streakRewards[streakRewards.length - 1]
  const previousUnlocked = [...streakRewards].reverse().find((r) => r.unlocked)
  const baseDay = previousUnlocked?.day ?? 0
  const span = next.day - baseDay
  const elapsed = Math.min(span, learner.streak - baseDay)
  const pct = span > 0 ? Math.round((elapsed / span) * 100) : 100

  return (
    <div className="container max-w-5xl py-8">
      <PageHeader
        eyebrow="Gamification"
        title="Daily streak rewards"
        description="Show up every day. Each milestone unlocks a streak reward and a fat XP bonus."
      >
        <Button asChild size="sm" variant="outline" className="gap-2 bg-transparent">
          <Link href="/calendar">
            <CalendarIcon className="h-4 w-4" />
            View calendar
          </Link>
        </Button>
      </PageHeader>

      <Card className="mt-8 overflow-hidden">
        <div className="relative bg-gradient-to-br from-orange-500/15 via-card to-primary/10 p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 text-white shadow-lg shadow-orange-500/20">
                <Flame className="h-8 w-8" />
                <span className="absolute -right-1 -bottom-1 rounded-full border-2 border-background bg-background px-1.5 text-xs font-bold text-orange-400">
                  {learner.streak}
                </span>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Current streak</p>
                <p className="text-3xl font-semibold">
                  {learner.streak} <span className="text-base font-normal text-muted-foreground">days</span>
                </p>
                <p className="text-xs text-muted-foreground">Longest: {learner.longestStreak} days</p>
              </div>
            </div>
            <div className="space-y-2 sm:max-w-sm sm:flex-1">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  Next reward: <span className="text-foreground">Day {next.day}</span>
                </span>
                <span>{next.day - learner.streak} day{next.day - learner.streak === 1 ? "" : "s"} to go</span>
              </div>
              <Progress value={pct} className="h-2" />
              <p className="text-xs text-primary">
                <Sparkles className="mr-1 inline h-3 w-3" />
                {next.title} unlocks at day {next.day} (+{next.xp} XP)
              </p>
            </div>
          </div>
        </div>
      </Card>

      <section className="grid gap-4 pt-8 sm:grid-cols-2 lg:grid-cols-3">
        {streakRewards.map((r) => {
          const Icon = r.icon
          return (
            <Card
              key={r.day}
              className={cn(
                "relative overflow-hidden transition-colors",
                r.unlocked && "border-emerald-500/40 bg-emerald-500/5",
                r.current && "border-primary/40 bg-primary/5",
              )}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-xl",
                      r.unlocked
                        ? "bg-emerald-500/15 text-emerald-400"
                        : r.current
                        ? "bg-primary/15 text-primary"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {r.unlocked ? <CheckCircle2 className="h-5 w-5" /> : r.current ? <Icon className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
                  </div>
                  <Badge
                    variant="secondary"
                    className={cn(
                      r.current && "bg-primary/15 text-primary",
                      r.unlocked && "bg-emerald-500/15 text-emerald-300",
                    )}
                  >
                    Day {r.day}
                  </Badge>
                </div>
                <CardTitle className="text-base">{r.title}</CardTitle>
                <CardDescription>{r.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-primary">+{r.xp} XP</span>
                  {r.unlocked ? (
                    <span className="text-xs text-emerald-400">Claimed</span>
                  ) : r.current ? (
                    <span className="text-xs text-primary">In progress</span>
                  ) : (
                    <span className="text-xs text-muted-foreground">Locked</span>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </section>
    </div>
  )
}
