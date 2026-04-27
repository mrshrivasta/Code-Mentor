"use client"

import { ChevronDown } from "lucide-react"
import { useState } from "react"

import { cn } from "@/lib/utils"
import type { RoadmapSection as RoadmapSectionType } from "@/lib/roadmaps"
import { RoadmapNode } from "./roadmap-node"

export function RoadmapSection({
  section,
  index,
  completed,
  onToggle,
}: {
  section: RoadmapSectionType
  index: number
  completed: Set<string>
  onToggle: (id: string) => void
}) {
  const [open, setOpen] = useState(true)
  const total = section.nodes.length
  const done = section.nodes.filter((n) => completed.has(n.id)).length
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)
  const heading = section.title ?? section.kind
  const subtitle = section.description ?? section.summary

  return (
    <section
      id={`section-${index}`}
      className="rounded-2xl border border-border/60 bg-card/30"
      aria-label={heading}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start gap-4 rounded-2xl p-5 text-left transition-colors hover:bg-card/60"
        aria-expanded={open}
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-sm font-semibold text-primary-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="text-base font-semibold text-foreground sm:text-lg">{heading}</h2>
            <span className="text-xs text-muted-foreground">{total} nodes · {pct}% done</span>
          </div>
          {subtitle ? <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p> : null}
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent transition-[width] duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <ChevronDown
          className={cn(
            "mt-2 h-4 w-4 shrink-0 text-muted-foreground transition-transform",
            !open && "-rotate-90",
          )}
        />
      </button>

      {open ? (
        <div className="grid gap-2 border-t border-border/60 p-4 sm:grid-cols-2">
          {section.nodes.map((n) => (
            <RoadmapNode
              key={n.id}
              node={n}
              done={completed.has(n.id)}
              onToggle={() => onToggle(n.id)}
            />
          ))}
        </div>
      ) : null}
    </section>
  )
}
