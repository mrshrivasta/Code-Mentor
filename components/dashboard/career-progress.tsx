import Link from "next/link"
import { ArrowRight, Compass, ListChecks } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { careerGoal } from "@/lib/learner-data"

export function CareerProgress() {
  return (
    <article
      aria-labelledby="career-progress-heading"
      className="gradient-border relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-accent/15 blur-3xl"
      />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Your career goal</p>
          <h3 id="career-progress-heading" className="mt-1 text-xl font-semibold tracking-tight">
            {careerGoal.title}
          </h3>
          <p className="text-xs text-muted-foreground">{careerGoal.description}</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
          <Compass className="h-4 w-4" />
        </span>
      </div>
      <div className="relative mt-5">
        <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
          <span>{careerGoal.progress}% complete</span>
          <span>Stage 3 of 5</span>
        </div>
        <Progress value={careerGoal.progress} className="h-2 bg-muted" />
      </div>
      <div className="relative mt-5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <ListChecks className="h-3.5 w-3.5" />
          <span>Remaining</span>
        </div>
        <ul className="mt-2 flex flex-col gap-1.5 text-sm">
          {careerGoal.remaining.map((r) => (
            <li key={r} className="flex items-center gap-2 text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
              {r}
            </li>
          ))}
        </ul>
      </div>
      <Link
        href="/career"
        className="relative mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
      >
        Open career planner <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  )
}
