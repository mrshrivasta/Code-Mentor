"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowRight, Search, Sparkles, Trophy } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { ButtonGroup } from "@/components/ui/button-group"
import { PageHeader } from "@/components/site/page-header"
import { BadgeTile } from "@/components/site/badge-tile"
import { badges, learner } from "@/lib/learner-data"
import { cn } from "@/lib/utils"

type Filter = "all" | "earned" | "locked" | "common" | "rare" | "epic" | "legendary"

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "earned", label: "Earned" },
  { value: "locked", label: "Locked" },
  { value: "common", label: "Common" },
  { value: "rare", label: "Rare" },
  { value: "epic", label: "Epic" },
  { value: "legendary", label: "Legendary" },
]

export default function AchievementsPage() {
  const [filter, setFilter] = useState<Filter>("all")
  const [query, setQuery] = useState("")

  const earned = badges.filter((b) => b.earned).length
  const total = badges.length
  const pct = Math.round((earned / total) * 100)

  const visible = useMemo(() => {
    return badges.filter((b) => {
      if (filter === "earned" && !b.earned) return false
      if (filter === "locked" && b.earned) return false
      if (filter !== "all" && filter !== "earned" && filter !== "locked" && b.rarity !== filter) return false
      if (query) {
        const q = query.toLowerCase()
        return b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)
      }
      return true
    })
  }, [filter, query])

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-8 md:py-10">
      <PageHeader
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Achievements" }]}
        eyebrow="Trophy room"
        title="Achievements"
        description="Every badge you have earned and the ones still waiting for you. Keep going to unlock the rare ones."
      >
        <Button asChild variant="outline">
          <Link href="/leaderboard">View leaderboard</Link>
        </Button>
      </PageHeader>

      <section className="grid gap-4 sm:grid-cols-3">
        <article className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Trophy className="h-5 w-5" />
            </span>
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Badges earned</div>
              <p className="text-2xl font-semibold tracking-tight">
                {earned} <span className="text-sm font-medium text-muted-foreground">/ {total}</span>
              </p>
            </div>
          </div>
          <Progress value={pct} className="mt-4 h-2 bg-muted" />
          <p className="mt-2 text-xs text-muted-foreground">{pct}% complete</p>
        </article>

        <article className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-2/15 text-chart-2">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Rarest badge</div>
              <p className="text-base font-semibold">Polyglot</p>
              <p className="text-xs text-muted-foreground">Only 4% of learners have this</p>
            </div>
          </div>
        </article>

        <article className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-4/15 text-chart-4">
              <Trophy className="h-5 w-5" />
            </span>
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Next badge</div>
              <p className="text-base font-semibold">Python Pro</p>
              <p className="text-xs text-muted-foreground">14% to go in Python track</p>
            </div>
          </div>
          <Button asChild size="sm" className="mt-4 w-full gap-2">
            <Link href="/learn/python">
              Continue Python <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </article>
      </section>

      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <InputGroup className="sm:max-w-md">
          <InputGroupAddon>
            <Search className="h-4 w-4 text-muted-foreground" />
          </InputGroupAddon>
          <InputGroupInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search achievements"
            aria-label="Search achievements"
          />
        </InputGroup>
        <ButtonGroup className="overflow-x-auto">
          {filters.map((f) => (
            <Button
              key={f.value}
              variant={filter === f.value ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(f.value)}
              className={cn(
                filter === f.value && "bg-gradient-to-br from-primary to-accent text-primary-foreground",
              )}
            >
              {f.label}
            </Button>
          ))}
        </ButtonGroup>
      </section>

      <section>
        {visible.length === 0 ? (
          <div className="rounded-2xl border border-border/60 bg-card/40 p-10 text-center">
            <p className="text-sm text-muted-foreground">No achievements match.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((b) => (
              <BadgeTile key={b.id} badge={b} />
            ))}
          </div>
        )}
      </section>

      <section className="gradient-border rounded-2xl border border-border/60 bg-gradient-to-br from-primary/10 via-card/60 to-accent/10 p-8">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Keep going, {learner.name.split(" ")[0]}</p>
            <h3 className="mt-1 text-lg font-semibold">You&apos;re {total - earned} badges away from completing the set.</h3>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground">
              The Centurion (Legendary) badge is unlocked at 100 lessons completed. You&apos;re at 83.
            </p>
          </div>
          <Button asChild className="bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-95">
            <Link href="/dashboard" className="gap-2">
              Plan today <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
