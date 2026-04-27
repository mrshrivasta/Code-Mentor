"use client"

import { ChevronDown, HelpCircle } from "lucide-react"
import { useState } from "react"

import { cn } from "@/lib/utils"
import type { RoadmapFAQ } from "@/lib/roadmaps"

export function RoadmapsFAQ({ items }: { items: RoadmapFAQ[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section aria-label="Frequently asked questions" className="space-y-5">
      <div>
        <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-foreground">
          <HelpCircle className="h-5 w-5 text-primary" />
          Frequently asked questions
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Everything you might wonder before starting a roadmap.
        </p>
      </div>

      <ul className="divide-y divide-border/60 overflow-hidden rounded-2xl border border-border/60 bg-card/30">
        {items.map((it, i) => {
          const open = openIdx === i
          return (
            <li key={it.q}>
              <button
                type="button"
                onClick={() => setOpenIdx(open ? null : i)}
                className="flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-card/60"
                aria-expanded={open}
              >
                <span className="mt-0.5 text-xs font-medium tabular-nums text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-sm font-medium text-foreground">{it.q}</span>
                <ChevronDown
                  className={cn(
                    "mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform",
                    open && "rotate-180",
                  )}
                  aria-hidden
                />
              </button>
              {open ? (
                <div className="px-4 pb-4 pl-12 text-sm leading-relaxed text-muted-foreground">
                  {it.a}
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
