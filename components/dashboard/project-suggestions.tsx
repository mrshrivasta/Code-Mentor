"use client"

import Link from "next/link"
import { useState } from "react"
import { ArrowRight, Clock, Hammer } from "lucide-react"
import { projectIdeas, type ProjectIdea } from "@/lib/learner-data"
import { getLanguage } from "@/lib/learn"
import { cn } from "@/lib/utils"

const tabs: ProjectIdea["level"][] = ["Beginner", "Intermediate", "Job-ready"]

const levelTone: Record<ProjectIdea["level"], string> = {
  Beginner: "border-chart-3/40 bg-chart-3/10 text-chart-3",
  Intermediate: "border-chart-1/40 bg-chart-1/10 text-chart-1",
  "Job-ready": "border-chart-2/40 bg-chart-2/10 text-chart-2",
}

export function ProjectSuggestions() {
  const [active, setActive] = useState<ProjectIdea["level"]>("Beginner")
  const items = projectIdeas.filter((p) => p.level === active)

  return (
    <article
      aria-labelledby="project-suggestions-heading"
      className="gradient-border rounded-2xl border border-border/60 bg-card/60 p-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 id="project-suggestions-heading" className="text-base font-semibold">
            Project ideas
          </h3>
          <p className="text-xs text-muted-foreground">
            Real-world builds that turn lessons into a portfolio.
          </p>
        </div>
        <div className="flex rounded-lg border border-border/60 bg-card/40 p-0.5">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                active === t
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
              aria-pressed={active === t}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {items.map((p) => {
          const lang = getLanguage(p.langSlug)
          return (
            <li key={p.title}>
              <Link
                href={lang ? `/learn/${lang.slug}/projects` : "/learn"}
                className="group flex h-full flex-col gap-3 rounded-xl border border-border/60 bg-background/40 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-background/70 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br text-[11px] font-semibold text-primary-foreground",
                      lang?.accent ?? "from-primary to-accent",
                    )}
                  >
                    {lang?.icon ?? <Hammer className="h-4 w-4" />}
                  </span>
                  <span className={cn("rounded-full border px-2 py-0.5 text-[10px] font-medium", levelTone[p.level])}>
                    {p.level}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold leading-snug">{p.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.description}</p>
                </div>
                <div className="mt-auto flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> ~{p.hours} hours
                  </span>
                  <span className="inline-flex items-center gap-1 text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Build it <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </article>
  )
}
