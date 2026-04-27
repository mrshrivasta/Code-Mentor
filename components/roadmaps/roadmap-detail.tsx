"use client"

import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Clock,
  GraduationCap,
  Layers,
  RotateCcw,
  Target,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useRoadmapProgress } from "@/hooks/use-roadmap-progress"
import type { Roadmap } from "@/lib/roadmaps"
import { totalNodes } from "@/lib/roadmaps"
import { RoadmapSection } from "./roadmap-section"

export function RoadmapDetail({ roadmap }: { roadmap: Roadmap }) {
  const { completed, toggle, reset, hydrated } = useRoadmapProgress(roadmap.slug)
  const total = totalNodes(roadmap)
  const done = completed.size
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <div className="space-y-10 pb-16">
      <div>
        <Link
          href="/roadmaps"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All roadmaps
        </Link>
      </div>

      <header
        className={cn(
          "relative overflow-hidden rounded-3xl border border-border/60 bg-card/30 p-6 sm:p-10",
        )}
      >
        <div
          className={cn(
            "pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-gradient-to-br opacity-25 blur-3xl",
            roadmap.accent,
          )}
          aria-hidden
        />

        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div>
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-lg font-semibold text-primary-foreground",
                  roadmap.accent,
                )}
              >
                {roadmap.icon}
              </div>
              <div>
                <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Roadmap
                </span>
                <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {roadmap.title}
                </h1>
              </div>
            </div>
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {roadmap.description}
            </p>

            <dl className="mt-6 grid gap-3 sm:grid-cols-3">
              {roadmap.level ? <Stat icon={GraduationCap} label="Level" value={roadmap.level} /> : null}
              <Stat icon={Clock} label="Estimated time" value={`${roadmap.hours}h`} />
              <Stat icon={Layers} label="Nodes" value={String(total)} />
              <Stat icon={Users} label="Sections" value={String(roadmap.sections.length)} />
              {roadmap.audience ? <Stat icon={Users} label="Audience" value={roadmap.audience} /> : null}
              {roadmap.outcomes && roadmap.outcomes.length > 0 ? (
                <Stat icon={Target} label="Outcomes" value={`${roadmap.outcomes.length} skills`} />
              ) : null}
              {roadmap.roles && roadmap.roles.length > 0 ? (
                <Stat icon={Briefcase} label="Roles" value={`${roadmap.roles.length} careers`} />
              ) : null}
            </dl>
          </div>

          <aside className="rounded-2xl border border-border/60 bg-card/40 p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Your progress
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <p className="text-3xl font-semibold tabular-nums text-foreground">{hydrated ? pct : 0}%</p>
              <p className="text-xs text-muted-foreground">
                {hydrated ? `${done} of ${total} nodes done` : "Loading…"}
              </p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className={cn("h-full bg-gradient-to-r transition-[width] duration-500", roadmap.accent)}
                style={{ width: `${hydrated ? pct : 0}%` }}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Button asChild size="sm">
                <Link href="#section-0">
                  {done === 0 ? "Start" : "Continue"}
                  <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={reset}
                disabled={done === 0}
                className="text-muted-foreground"
              >
                <RotateCcw className="mr-1 h-3.5 w-3.5" />
                Reset
              </Button>
            </div>

            {roadmap.prerequisites && roadmap.prerequisites.length > 0 ? (
              <div className="mt-5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Prerequisites
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {roadmap.prerequisites.map((p) => (
                    <li
                      key={p}
                      className="rounded-md border border-border/60 bg-card/40 px-2 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </header>

      {roadmap.outcomes?.length || roadmap.roles?.length || roadmap.tags?.length ? (
        <section className="grid gap-4 lg:grid-cols-3" aria-label="Outcomes and roles">
          {roadmap.outcomes && roadmap.outcomes.length > 0 ? (
            <Card title="What you'll be able to do">
              <ul className="grid gap-1.5 text-sm text-muted-foreground">
                {roadmap.outcomes.map((o) => (
                  <li key={o} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                    {o}
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
          {roadmap.roles && roadmap.roles.length > 0 ? (
            <Card title="Roles this unlocks">
              <ul className="flex flex-wrap gap-1.5">
                {roadmap.roles.map((r) => (
                  <li key={r} className="rounded-md bg-primary/10 px-2 py-0.5 text-xs text-primary">
                    {r}
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
          {roadmap.tags && roadmap.tags.length > 0 ? (
            <Card title="Topics covered">
              <ul className="flex flex-wrap gap-1.5">
                {roadmap.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-md border border-border/60 bg-card/40 px-2 py-0.5 text-xs text-muted-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
        </section>
      ) : null}

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">The path</h2>
        {roadmap.sections.map((s, i) => (
          <RoadmapSection
            key={`${s.kind}-${i}`}
            section={s}
            index={i}
            completed={completed}
            onToggle={toggle}
          />
        ))}
      </div>

      <section className="rounded-2xl border border-border/60 bg-card/30 p-6">
        <h2 className="text-lg font-semibold text-foreground">Make it yours</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Want to skip nodes you already know or add a topic that&apos;s not here? Open the custom
          builder and we&apos;ll spin up a personalised version of this roadmap.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/roadmaps/custom">
              Open the builder
              <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/roadmaps">Browse other roadmaps</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock
  label: string
  value: string
}) {
  return (
    <div className="rounded-xl border border-border/60 bg-card/40 p-3">
      <Icon className="h-4 w-4 text-primary" />
      <dt className="mt-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium text-foreground">{value}</dd>
    </div>
  )
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card/30 p-5">
      <h3 className="text-sm font-medium text-foreground">{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  )
}
