import Link from "next/link"
import { ArrowRight, Compass, Layers, Map } from "lucide-react"

export function RoadmapsHero({
  domainCount,
  skillCount,
}: {
  domainCount: number
  skillCount: number
}) {
  return (
    <section
      className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-card via-card/60 to-background p-6 sm:p-10"
      aria-label="Roadmaps overview"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
        aria-hidden
      />

      <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1 text-[11px] font-medium text-muted-foreground">
            <Map className="h-3.5 w-3.5 text-primary" />
            Roadmaps
          </span>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Pick a path. Follow the nodes. Ship the projects.
          </h1>
          <p className="mt-3 max-w-2xl text-pretty text-sm text-muted-foreground sm:text-base">
            Every roadmap on CodeMentor is an opinionated, week-by-week plan for getting from where you
            are today to job-ready in a specific role. No more guessing what to learn next.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#browse"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-primary to-accent px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Browse roadmaps
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/roadmaps/custom"
              className="inline-flex items-center gap-2 rounded-xl border border-border/60 bg-card/40 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-card/70"
            >
              Build your own
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Stat icon={Compass} value={domainCount} label="Domain roadmaps" />
          <Stat icon={Layers} value={skillCount} label="Skill roadmaps" />
          <Stat icon={Map} value={`${domainCount + skillCount}+`} label="Curated paths" />
          <Stat icon={ArrowRight} value="Free" label="To follow, forever" />
        </div>
      </div>
    </section>
  )
}

function Stat({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof Compass
  value: string | number
  label: string
}) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card/40 p-4">
      <Icon className="h-4 w-4 text-primary" />
      <p className="mt-2 text-xl font-semibold tabular-nums text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
