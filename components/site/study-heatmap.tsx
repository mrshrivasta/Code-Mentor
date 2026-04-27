import { studyHeatmap } from "@/lib/learner-data"

function levelClass(minutes: number) {
  if (minutes === 0) return "bg-muted/40"
  if (minutes < 15) return "bg-primary/20"
  if (minutes < 45) return "bg-primary/45"
  if (minutes < 75) return "bg-primary/70"
  return "bg-primary"
}

export function StudyHeatmap() {
  // Group into 13 weeks of 7 days
  const weeks: { date: string; minutes: number }[][] = []
  for (let i = 0; i < studyHeatmap.length; i += 7) {
    weeks.push(studyHeatmap.slice(i, i + 7))
  }

  return (
    <div className="flex flex-col gap-3" aria-label="Last 13 weeks of study activity">
      <div className="flex gap-1 overflow-x-auto pb-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((d) => (
              <span
                key={d.date}
                title={`${d.date}: ${d.minutes} min`}
                className={`h-3 w-3 rounded-sm ${levelClass(d.minutes)}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
        <span>13 weeks</span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          <span className="h-3 w-3 rounded-sm bg-muted/40" />
          <span className="h-3 w-3 rounded-sm bg-primary/20" />
          <span className="h-3 w-3 rounded-sm bg-primary/45" />
          <span className="h-3 w-3 rounded-sm bg-primary/70" />
          <span className="h-3 w-3 rounded-sm bg-primary" />
          <span>More</span>
        </div>
      </div>
    </div>
  )
}
