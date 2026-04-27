import { cn } from "@/lib/utils"
import type { Badge } from "@/lib/learner-data"

const rarityRing: Record<Badge["rarity"], string> = {
  common: "ring-muted-foreground/20",
  rare: "ring-chart-1/40",
  epic: "ring-chart-2/50",
  legendary: "ring-chart-4/60",
}

const rarityGlow: Record<Badge["rarity"], string> = {
  common: "from-muted-foreground/10 to-transparent",
  rare: "from-chart-1/25 to-transparent",
  epic: "from-chart-2/30 to-transparent",
  legendary: "from-chart-4/40 to-transparent",
}

const rarityLabel: Record<Badge["rarity"], string> = {
  common: "Common",
  rare: "Rare",
  epic: "Epic",
  legendary: "Legendary",
}

export function BadgeTile({ badge, compact = false }: { badge: Badge; compact?: boolean }) {
  const Icon = badge.icon
  return (
    <article
      className={cn(
        "group relative flex flex-col items-center gap-2 overflow-hidden rounded-xl border border-border/60 bg-card/50 p-4 text-center ring-1 transition-colors",
        rarityRing[badge.rarity],
        !badge.earned && "opacity-55",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity group-hover:opacity-100",
          rarityGlow[badge.rarity],
        )}
      />
      <span
        className={cn(
          "relative flex h-12 w-12 items-center justify-center rounded-xl border border-border/60",
          badge.earned ? "bg-primary/15 text-primary" : "bg-muted/40 text-muted-foreground",
        )}
      >
        <Icon className="h-5 w-5" />
      </span>
      <div className="relative">
        <h3 className="text-sm font-semibold">{badge.name}</h3>
        {!compact && <p className="mt-0.5 text-xs text-muted-foreground">{badge.description}</p>}
      </div>
      <span className="relative inline-flex items-center gap-1 rounded-full border border-border/60 bg-background/50 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
        {rarityLabel[badge.rarity]}
        {badge.earned && badge.earnedOn && <span className="text-[10px] normal-case">· {badge.earnedOn}</span>}
      </span>
    </article>
  )
}
