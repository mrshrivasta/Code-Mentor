"use client"

import { useEffect, useMemo } from "react"
import { Sparkles, Trophy, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  xp?: number
  badgeName?: string
  primaryAction?: { label: string; href?: string; onClick?: () => void }
}

const PIECE_COUNT = 28
const COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--accent))",
  "#10b981",
  "#f59e0b",
  "#f43f5e",
  "#3b82f6",
]

type Piece = {
  left: number
  delay: number
  duration: number
  size: number
  color: string
  rotate: number
  drift: number
}

export function CompletionCelebration({
  open,
  onOpenChange,
  title = "Lesson complete!",
  description = "Another step closer to leveling up.",
  xp = 50,
  badgeName,
  primaryAction,
}: Props) {
  const pieces: Piece[] = useMemo(() => {
    return Array.from({ length: PIECE_COUNT }).map(() => ({
      left: Math.random() * 100,
      delay: Math.random() * 0.4,
      duration: 1.4 + Math.random() * 1.2,
      size: 6 + Math.round(Math.random() * 8),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotate: Math.random() * 360,
      drift: (Math.random() - 0.5) * 80,
    }))
  }, [open])

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => onOpenChange(false), 5000)
    return () => clearTimeout(t)
  }, [open, onOpenChange])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden sm:max-w-md">
        <ConfettiBurst pieces={pieces} active={open} />
        <DialogHeader className="items-center text-center">
          <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg shadow-primary/30">
            <Trophy className="h-8 w-8" />
            <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-background bg-emerald-500 text-[10px] font-bold text-emerald-950">
              <Sparkles className="h-3 w-3" />
            </span>
          </div>
          <DialogTitle className="text-2xl">{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <div className="mx-auto grid max-w-xs grid-cols-2 gap-3">
          <div className="rounded-lg border border-border bg-card/60 p-3 text-center">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">XP earned</p>
            <p className="mt-1 text-2xl font-semibold text-primary">+{xp}</p>
          </div>
          <div className="rounded-lg border border-border bg-card/60 p-3 text-center">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Streak</p>
            <p className="mt-1 text-2xl font-semibold text-amber-400">+1</p>
          </div>
        </div>

        {badgeName && (
          <div className="mx-auto rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-center text-sm">
            <Sparkles className="mr-1.5 inline h-3.5 w-3.5 text-primary" />
            New badge: <span className="font-semibold">{badgeName}</span>
          </div>
        )}

        <DialogFooter className="sm:justify-center">
          {primaryAction ? (
            <Button onClick={primaryAction.onClick} className="gap-2">
              <Sparkles className="h-4 w-4" />
              {primaryAction.label}
            </Button>
          ) : (
            <Button onClick={() => onOpenChange(false)} className="gap-2">
              <Sparkles className="h-4 w-4" />
              Keep going
            </Button>
          )}
          <Button variant="ghost" onClick={() => onOpenChange(false)} className="gap-1">
            <X className="h-4 w-4" />
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function ConfettiBurst({ pieces, active }: { pieces: Piece[]; active: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        active ? "opacity-100" : "opacity-0",
      )}
    >
      {pieces.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 block animate-confetti rounded-sm"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.4,
            backgroundColor: p.color,
            transform: `rotate(${p.rotate}deg)`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            // @ts-expect-error custom property
            "--confetti-x": `${p.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
