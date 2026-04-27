import { Hammer } from "lucide-react"

import { cn } from "@/lib/utils"
import type { RoadmapProjectIdea } from "@/lib/roadmaps"

const LEVEL_PILL: Record<RoadmapProjectIdea["level"], string> = {
  Beginner: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  Intermediate: "bg-chart-1/10 text-chart-1 border-chart-1/20",
  Advanced: "bg-rose-500/10 text-rose-300 border-rose-500/20",
}

export function RoadmapProjects({ ideas }: { ideas: RoadmapProjectIdea[] }) {
  return (
    <section aria-label="Project ideas" className="space-y-5">
      <div>
        <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-foreground">
          <Hammer className="h-5 w-5 text-primary" />
          Project ideas across roadmaps
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Each roadmap ends with a capstone — these are extra ideas to keep your portfolio loud.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ideas.map((p) => (
          <article
            key={p.title}
            className="flex h-full flex-col rounded-2xl border border-border/60 bg-card/40 p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-sm font-semibold text-foreground">{p.title}</h3>
              <span
                className={cn(
                  "rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
                  LEVEL_PILL[p.level],
                )}
              >
                {p.level}
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{p.blurb}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-border/60 bg-card/40 px-1.5 py-0.5 text-[10px] text-muted-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
            <p className="mt-auto pt-3 text-xs text-muted-foreground">~{p.hours}h to ship</p>
          </article>
        ))}
      </div>
    </section>
  )
}
