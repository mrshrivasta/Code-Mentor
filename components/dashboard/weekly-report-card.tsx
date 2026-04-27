import { BookOpen, Clock, Target, TrendingUp } from "lucide-react"
import { weeklyReport } from "@/lib/learner-data"
import type { LucideIcon } from "lucide-react"

export function WeeklyReportCard() {
  return (
    <article
      aria-labelledby="weekly-report-heading"
      className="gradient-border relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/15 blur-3xl"
      />
      <div className="relative">
        <div className="flex items-center justify-between">
          <div>
            <h3 id="weekly-report-heading" className="text-base font-semibold">
              This week&apos;s report card
            </h3>
            <p className="text-xs text-muted-foreground">
              Your top language this week was{" "}
              <span className="font-medium text-foreground">{weeklyReport.topLanguage}</span>.
            </p>
          </div>
          <span className="rounded-full border border-chart-3/40 bg-chart-3/10 px-2.5 py-1 text-[11px] font-medium text-chart-3">
            +{weeklyReport.progressPct}% progress
          </span>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat
            icon={BookOpen}
            label="Lessons completed"
            value={`${weeklyReport.lessonsCompleted}`}
            sub={`+${weeklyReport.lessonsDelta} vs last week`}
          />
          <Stat icon={Target} label="Challenges solved" value={`${weeklyReport.challengesSolved}`} />
          <Stat
            icon={Clock}
            label="Study time"
            value={`${Math.floor(weeklyReport.studyMinutes / 60)}h ${weeklyReport.studyMinutes % 60}m`}
          />
          <Stat icon={TrendingUp} label="Skill growth" value={`+${weeklyReport.progressPct}%`} sub="across 4 tracks" />
        </div>
      </div>
    </article>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: LucideIcon
  label: string
  value: string
  sub?: string
}) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-border/60 bg-background/40 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md hover:shadow-primary/10">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />
        <span>{label}</span>
      </div>
      <div className="text-xl font-semibold tracking-tight tabular-nums">{value}</div>
      {sub && <div className="text-[11px] text-muted-foreground">{sub}</div>}
    </div>
  )
}
