import Link from "next/link"
import { ArrowRight, Clock, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { nextSteps } from "@/lib/learner-data"
import { cn } from "@/lib/utils"

export function NextStepPanel() {
  return (
    <article
      aria-labelledby="next-step-heading"
      className="gradient-border rounded-2xl border border-border/60 bg-card/60 p-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 id="next-step-heading" className="text-base font-semibold">
            Your next step
          </h3>
          <p className="text-xs text-muted-foreground">Curated by AI based on your last 7 days of progress.</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 text-accent">
          <Sparkles className="h-4 w-4" />
        </span>
      </div>
      <ul className="mt-5 flex flex-col gap-3">
        {nextSteps.map((s) => (
          <li
            key={s.title}
            className={cn(
              "flex items-start justify-between gap-4 rounded-xl border p-4 transition-all hover:shadow-lg",
              s.primary
                ? "border-primary/40 bg-primary/5 shadow-md shadow-primary/10 hover:shadow-primary/20"
                : "border-border/60 bg-background/40 hover:border-primary/30 hover:bg-background/70 hover:shadow-primary/10",
            )}
          >
            <div className="flex-1">
              <h4 className="text-sm font-semibold leading-snug">{s.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.rationale}</p>
              <div className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>~{s.minutes} min</span>
              </div>
            </div>
            <Button asChild size="sm" variant={s.primary ? "default" : "outline"} className="shrink-0">
              <Link href={s.href}>
                Start <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </li>
        ))}
      </ul>
    </article>
  )
}
