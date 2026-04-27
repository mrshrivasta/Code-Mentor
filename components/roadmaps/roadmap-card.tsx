"use client"

import Link from "next/link"
import { ArrowRight, Clock, GraduationCap, Layers } from "lucide-react"

import { cn } from "@/lib/utils"
import type { Roadmap } from "@/lib/roadmaps"
import { totalNodes } from "@/lib/roadmaps"
import { useAllRoadmapProgress } from "@/hooks/use-roadmap-progress"

export function RoadmapCard({ roadmap }: { roadmap: Roadmap }) {
  const { map, hydrated } = useAllRoadmapProgress()
  const total = totalNodes(roadmap)
  const done = (map[roadmap.slug] ?? []).filter((id) =>
    roadmap.sections.some((s) => s.nodes.some((n) => n.id === id)),
  ).length
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <Link
      href={`/roadmaps/${roadmap.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-5 transition-colors hover:border-border hover:bg-card/70"
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-80",
          roadmap.accent,
        )}
        aria-hidden
      />
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-base font-semibold text-primary-foreground",
            roadmap.accent,
          )}
        >
          {roadmap.icon}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-foreground">{roadmap.title}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{roadmap.tagline}</p>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{roadmap.description}</p>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
        {roadmap.level ? (
          <span className="inline-flex items-center gap-1">
            <GraduationCap className="h-3.5 w-3.5" />
            {roadmap.level}
          </span>
        ) : null}
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {roadmap.hours}h
        </span>
        <span className="inline-flex items-center gap-1">
          <Layers className="h-3.5 w-3.5" />
          {total} nodes
        </span>
      </div>

      {hydrated && done > 0 && (
        <div className="mt-3">
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span>{done} of {total} done</span>
            <span className="font-medium text-foreground">{pct}%</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className={cn("h-full bg-gradient-to-r", roadmap.accent)}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}

      <div className="mt-auto flex items-center justify-between pt-4 text-sm">
        <span className="text-xs capitalize text-muted-foreground">
          {roadmap.audience ?? `${roadmap.kind === "domain" ? "Career path" : "Skill deep-dive"}`}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground">
          Explore
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}
