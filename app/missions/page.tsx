import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Calendar, CheckCircle2, Sparkles, Sun } from "lucide-react"
import { PageHeader } from "@/components/site/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MotivationBanner } from "@/components/site/motivation-banner"
import { dailyMissions, weeklyMissions, type Mission } from "@/lib/missions-data"

export const metadata: Metadata = {
  title: "Missions",
  description: "Daily and weekly missions to keep your learning focused.",
}

function timeLeftToday() {
  const now = new Date()
  const end = new Date(now)
  end.setHours(24, 0, 0, 0)
  const diff = end.getTime() - now.getTime()
  const h = Math.floor(diff / 3_600_000)
  const m = Math.floor((diff % 3_600_000) / 60_000)
  return `${h}h ${m}m left`
}

function timeLeftWeek() {
  const now = new Date()
  const day = now.getDay() === 0 ? 6 : now.getDay() - 1
  const daysLeft = 7 - day - 1
  return `${daysLeft} day${daysLeft === 1 ? "" : "s"} left`
}

export default function MissionsPage() {
  const dailyDone = dailyMissions.filter((m) => m.progress >= m.goal).length
  const weeklyDone = weeklyMissions.filter((m) => m.progress >= m.goal).length
  const dailyXp = dailyMissions.reduce((s, m) => s + m.xp, 0)
  const weeklyXp = weeklyMissions.reduce((s, m) => s + m.xp, 0)

  return (
    <div className="container max-w-6xl py-8">
      <PageHeader
        eyebrow="Gamification"
        title="Missions"
        description="Daily missions reset every midnight, weekly missions reset on Sundays. Complete them for big XP boosts."
      />

      <div className="pt-6">
        <MotivationBanner />
      </div>

      <section className="grid gap-6 pt-8 lg:grid-cols-2">
        <MissionGroup
          icon={Sun}
          title="Daily missions"
          subtitle={timeLeftToday()}
          missions={dailyMissions}
          done={dailyDone}
          totalXp={dailyXp}
          tone="text-amber-400"
        />
        <MissionGroup
          icon={Calendar}
          title="Weekly missions"
          subtitle={timeLeftWeek()}
          missions={weeklyMissions}
          done={weeklyDone}
          totalXp={weeklyXp}
          tone="text-primary"
        />
      </section>

      <section className="pt-10">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              How missions work
            </CardTitle>
            <CardDescription>Quick rules of the road.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="grid gap-3 sm:grid-cols-2">
              <RuleRow text="Daily missions reset every midnight in your local timezone." />
              <RuleRow text="Weekly missions reset Sunday night." />
              <RuleRow text="Completing missions awards XP and protects your streak." />
              <RuleRow text="Bonus XP if you finish all daily missions in the same day." />
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

function MissionGroup({
  icon: Icon,
  title,
  subtitle,
  missions,
  done,
  totalXp,
  tone,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  subtitle: string
  missions: Mission[]
  done: number
  totalXp: number
  tone: string
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Icon className={`h-4 w-4 ${tone}`} />
              {title}
            </CardTitle>
            <CardDescription>{subtitle}</CardDescription>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">
              {done}/{missions.length}
            </p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">complete</p>
          </div>
        </div>
        <div className="flex items-center gap-2 pt-2">
          <Progress value={(done / missions.length) * 100} className="h-1.5 flex-1" />
          <span className="text-xs font-medium text-primary">{totalXp} XP available</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {missions.map((m) => (
          <MissionRow key={m.id} mission={m} />
        ))}
      </CardContent>
    </Card>
  )
}

function MissionRow({ mission }: { mission: Mission }) {
  const Icon = mission.icon
  const completed = mission.progress >= mission.goal
  const pct = Math.min(100, Math.round((mission.progress / mission.goal) * 100))

  return (
    <div
      className={`flex items-center gap-3 rounded-lg border bg-background/40 p-3 transition-colors ${
        completed ? "border-emerald-500/40 bg-emerald-500/5" : "border-border"
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
          completed ? "bg-emerald-500/15 text-emerald-400" : "bg-primary/10 text-primary"
        }`}
      >
        {completed ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate text-sm font-medium">{mission.title}</p>
          <Badge variant="secondary" className="bg-background/80 text-[10px]">
            {mission.category}
          </Badge>
        </div>
        <p className="truncate text-xs text-muted-foreground">{mission.description}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <Progress value={pct} className="h-1 flex-1" />
          <span className="text-[11px] font-medium tabular-nums text-muted-foreground">
            {mission.progress}/{mission.goal}
          </span>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold text-primary">+{mission.xp}</p>
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">XP</p>
      </div>
      <Button asChild size="sm" variant={completed ? "outline" : "default"} className={completed ? "bg-transparent" : ""}>
        <Link href={mission.href} className="gap-1">
          {completed ? "Done" : "Go"}
          {!completed && <ArrowRight className="h-3.5 w-3.5" />}
        </Link>
      </Button>
    </div>
  )
}

function RuleRow({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2 rounded-lg border border-border bg-background/40 p-3 text-sm">
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <span className="leading-relaxed">{text}</span>
    </li>
  )
}
