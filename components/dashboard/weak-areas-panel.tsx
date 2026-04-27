import Link from "next/link"
import { AlertTriangle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { weakAreas } from "@/lib/learner-data"
import { getLanguage } from "@/lib/learn"
import { cn } from "@/lib/utils"

export function WeakAreasPanel() {
  return (
    <article
      aria-labelledby="weak-areas-heading"
      className="gradient-border rounded-2xl border border-border/60 bg-card/60 p-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 id="weak-areas-heading" className="text-base font-semibold">
            Weak areas
          </h3>
          <p className="text-xs text-muted-foreground">
            Topics where your accuracy is below 65%. A 10-minute refresher fixes most of them.
          </p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-chart-4/15 text-chart-4">
          <AlertTriangle className="h-4 w-4" />
        </span>
      </div>
      <ul className="mt-5 flex flex-col gap-3">
        {weakAreas.map((w) => {
          const lang = getLanguage(w.langSlug)
          const tone =
            w.accuracy >= 60
              ? "text-chart-1"
              : w.accuracy >= 45
                ? "text-chart-4"
                : "text-destructive"
          return (
            <li
              key={`${w.langSlug}-${w.topic}`}
              className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/40 p-3 transition-colors hover:bg-background/70"
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-[11px] font-semibold text-primary-foreground",
                  lang?.accent ?? "from-primary to-accent",
                )}
              >
                {lang?.icon ?? "?"}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-medium">{w.topic}</p>
                  <span className={cn("text-xs font-medium tabular-nums", tone)}>{w.accuracy}%</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <Progress value={w.accuracy} className="h-1 flex-1 bg-muted" />
                  <span className="text-[11px] text-muted-foreground">{w.attempts} tries</span>
                </div>
              </div>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="shrink-0 border-chart-4/30 text-chart-4 hover:bg-chart-4/10 hover:text-chart-4"
              >
                <Link href={`/learn/${w.langSlug}/${w.topicSlug}`}>
                  Improve <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Link>
              </Button>
            </li>
          )
        })}
      </ul>
    </article>
  )
}
