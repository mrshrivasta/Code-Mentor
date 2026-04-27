"use client"

import Link from "next/link"
import { Check, ChevronDown, ExternalLink } from "lucide-react"
import { useState } from "react"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"
import type { RoadmapNode as RoadmapNodeType } from "@/lib/roadmaps"

type Pill = "Beginner" | "Intermediate" | "Advanced" | "Project"

const PILL_CLASS: Record<Pill, string> = {
  Beginner: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  Intermediate: "bg-chart-1/15 text-chart-1 border-chart-1/20",
  Advanced: "bg-rose-500/10 text-rose-300 border-rose-500/20",
  Project: "bg-chart-2/15 text-chart-2 border-chart-2/20",
}

function pillLabelFor(node: RoadmapNodeType): Pill {
  if (node.type === "project") return "Project"
  return (node.level ?? "Beginner") as Pill
}

export function RoadmapNode({
  node,
  done,
  onToggle,
}: {
  node: RoadmapNodeType
  done: boolean
  onToggle: () => void
}) {
  const [open, setOpen] = useState(false)
  const summary = node.summary ?? node.note
  const hasResources = (node.resources?.length ?? 0) > 0
  const expandable = !!summary || hasResources || !!node.estMinutes || !!node.href
  const pill = pillLabelFor(node)

  return (
    <div
      className={cn(
        "rounded-xl border bg-card/40 transition-colors",
        done ? "border-emerald-500/30 bg-emerald-500/5" : "border-border/60",
      )}
    >
      <div className="flex items-start gap-3 p-3">
        <Checkbox
          id={`node-${node.id}`}
          checked={done}
          onCheckedChange={() => onToggle()}
          className={cn(
            "mt-0.5",
            done && "border-emerald-500 bg-emerald-500 text-emerald-50",
          )}
          aria-label={done ? `Mark ${node.title} as not done` : `Mark ${node.title} as done`}
        />
        <button
          type="button"
          onClick={() => expandable && setOpen((v) => !v)}
          className={cn(
            "flex-1 cursor-pointer text-left",
            !expandable && "cursor-default",
          )}
          aria-expanded={open}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "text-sm font-medium",
                done ? "text-foreground line-through decoration-emerald-500/60" : "text-foreground",
              )}
            >
              {node.title}
            </span>
            <span
              className={cn(
                "rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
                PILL_CLASS[pill],
              )}
            >
              {pill}
            </span>
            {node.estMinutes ? (
              <span className="text-[11px] text-muted-foreground">~{node.estMinutes} min</span>
            ) : null}
          </div>
          {!open && summary ? (
            <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{summary}</p>
          ) : null}
        </button>
        {expandable ? (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label={open ? "Collapse" : "Expand"}
          >
            <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
          </button>
        ) : null}
      </div>

      {open && expandable ? (
        <div className="space-y-3 border-t border-border/60 px-3 py-3">
          {summary ? <p className="text-sm text-muted-foreground">{summary}</p> : null}
          {node.href ? (
            <Link
              href={node.href}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-primary"
            >
              <ExternalLink className="h-3 w-3" />
              Open lesson
            </Link>
          ) : null}
          {hasResources ? (
            <ul className="flex flex-col gap-1.5">
              {node.resources!.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="inline-flex items-center gap-1.5 text-xs text-foreground hover:text-primary"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span className="font-medium">{r.label}</span>
                    <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                      {labelForKind(r.kind)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          {done ? (
            <p className="inline-flex items-center gap-1 text-[11px] text-emerald-300">
              <Check className="h-3 w-3" />
              Marked complete
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

function labelForKind(kind: NonNullable<RoadmapNodeType["resources"]>[number]["kind"]): string {
  switch (kind) {
    case "lesson":
      return "Lesson"
    case "video":
      return "Video"
    case "article":
      return "Article"
    case "exercise":
      return "Exercise"
    case "project":
      return "Project"
    case "external":
      return "External"
  }
}
