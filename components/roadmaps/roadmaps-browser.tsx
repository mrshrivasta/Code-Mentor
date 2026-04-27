"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import type { Roadmap } from "@/lib/roadmaps"
import { RoadmapCard } from "./roadmap-card"

type Tab = "domain" | "skill"

export function RoadmapsBrowser({
  domainRoadmaps,
  skillRoadmaps,
}: {
  domainRoadmaps: Roadmap[]
  skillRoadmaps: Roadmap[]
}) {
  const [tab, setTab] = useState<Tab>("domain")
  const [query, setQuery] = useState("")

  const list = tab === "domain" ? domainRoadmaps : skillRoadmaps

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return list
    return list.filter((r) => {
      const haystack = [r.title, r.tagline, r.description, ...(r.tags ?? [])]
        .join(" ")
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [list, query])

  return (
    <section id="browse" aria-label="Browse roadmaps" className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Browse roadmaps</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Pick a role-based path or zoom in on a single skill.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roadmaps"
              aria-label="Search roadmaps"
              className="w-full pl-9 sm:w-64"
            />
          </div>

          <div className="inline-flex items-center rounded-xl border border-border/60 bg-card/40 p-1">
            <TabButton active={tab === "domain"} onClick={() => setTab("domain")}>
              Domain ({domainRoadmaps.length})
            </TabButton>
            <TabButton active={tab === "skill"} onClick={() => setTab("skill")}>
              Skills ({skillRoadmaps.length})
            </TabButton>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border/60 bg-card/30 p-10 text-center text-sm text-muted-foreground">
          No roadmaps match{query ? ` "${query}"` : ""}. Try a different keyword.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <RoadmapCard key={r.slug} roadmap={r} />
          ))}
        </div>
      )}
    </section>
  )
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
        active
          ? "bg-foreground text-background"
          : "text-muted-foreground hover:bg-card/70 hover:text-foreground",
      )}
      aria-pressed={active}
    >
      {children}
    </button>
  )
}
