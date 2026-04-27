import Link from "next/link"
import { ArrowRight, Route } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { learningTracks } from "@/lib/learner-data"
import { getLanguage } from "@/lib/learn"
import { cn } from "@/lib/utils"

export function LearningTracks() {
  return (
    <article
      aria-labelledby="learning-tracks-heading"
      className="gradient-border rounded-2xl border border-border/60 bg-card/60 p-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 id="learning-tracks-heading" className="text-base font-semibold">
            Learning tracks
          </h3>
          <p className="text-xs text-muted-foreground">Career paths grouped from individual languages.</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Route className="h-4 w-4" />
        </span>
      </div>
      <ul className="mt-5 grid gap-3 md:grid-cols-2">
        {learningTracks.map((t) => (
          <li key={t.slug}>
            <Link
              href={t.href}
              className="group relative flex flex-col gap-3 overflow-hidden rounded-xl border border-border/60 bg-background/40 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-background/70 hover:shadow-lg hover:shadow-primary/10"
            >
              <div
                className={cn(
                  "pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r opacity-80",
                  t.accent,
                )}
                aria-hidden="true"
              />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="text-sm font-semibold leading-snug">{t.title}</h4>
                  <p className="mt-0.5 text-xs text-muted-foreground">{t.description}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
              <div className="flex items-center gap-1.5">
                {t.langs.map((slug) => {
                  const lang = getLanguage(slug)
                  if (!lang) return null
                  return (
                    <span
                      key={slug}
                      title={lang.name}
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br text-[10px] font-semibold text-primary-foreground ring-2 ring-card",
                        lang.accent,
                      )}
                    >
                      {lang.icon}
                    </span>
                  )
                })}
              </div>
              <div>
                <div className="mb-1.5 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>{t.progress}% complete</span>
                  <span>{100 - t.progress}% to go</span>
                </div>
                <Progress value={t.progress} className="h-1.5 bg-muted" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  )
}
