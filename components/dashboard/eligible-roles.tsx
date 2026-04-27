import Link from "next/link"
import { ArrowRight, Briefcase, DollarSign } from "lucide-react"
import { eligibleRoles } from "@/lib/learner-data"
import { cn } from "@/lib/utils"

const fitTone = (fit: number) => {
  if (fit >= 70) return "border-chart-3/40 bg-chart-3/10 text-chart-3"
  if (fit >= 50) return "border-chart-1/40 bg-chart-1/10 text-chart-1"
  return "border-chart-4/40 bg-chart-4/10 text-chart-4"
}

export function EligibleRoles() {
  return (
    <article
      aria-labelledby="eligible-roles-heading"
      className="gradient-border rounded-2xl border border-border/60 bg-card/60 p-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 id="eligible-roles-heading" className="text-base font-semibold">
            You are eligible for
          </h3>
          <p className="text-xs text-muted-foreground">Real roles your current skills already match.</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Briefcase className="h-4 w-4" />
        </span>
      </div>

      <ul className="mt-5 grid gap-3 md:grid-cols-3">
        {eligibleRoles.map((r) => (
          <li
            key={r.title}
            className="group flex flex-col gap-3 rounded-xl border border-border/60 bg-background/40 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-background/70 hover:shadow-lg hover:shadow-primary/10"
          >
            <div className="flex items-start justify-between gap-3">
              <h4 className="text-sm font-semibold leading-snug">{r.title}</h4>
              <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-medium", fitTone(r.fit))}>
                {r.fit}% fit
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <DollarSign className="h-3.5 w-3.5" />
              <span>{r.salary}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {r.basedOn.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-border/60 bg-card/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
            {r.href && (
              <Link
                href={r.href}
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                See full breakdown <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </article>
  )
}
