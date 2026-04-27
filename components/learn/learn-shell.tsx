"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LearnSidebar } from "./learn-sidebar"
import type { LanguageMeta } from "@/lib/learn"
import { cn } from "@/lib/utils"

export function LearnShell({
  language,
  activeTopic,
  children,
}: {
  language: LanguageMeta
  activeTopic?: string
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="mx-auto flex w-full max-w-7xl gap-0 px-0 lg:gap-6 lg:px-6">
      {/* Mobile toggle bar */}
      <div className="sticky top-16 z-20 flex w-full items-center justify-between gap-2 border-b border-border/60 bg-background/70 px-4 py-2 backdrop-blur-xl lg:hidden">
        <Button variant="outline" size="sm" className="gap-2" onClick={() => setOpen(true)}>
          <Menu className="h-4 w-4" />
          {language.name} topics
        </Button>
        <span className="text-xs text-muted-foreground">{activeTopic ?? "Overview"}</span>
      </div>

      {/* Mobile sidebar */}
      <div
        aria-hidden={!open}
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
          "transition-opacity",
        )}
      />
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] border-r border-border/60 bg-background pt-3 transition-transform lg:hidden",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="mb-2 flex items-center justify-end px-3">
          <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close topics">
            <X className="h-4 w-4" />
          </Button>
        </div>
        <LearnSidebar language={language} activeTopic={activeTopic} onNavigate={() => setOpen(false)} />
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:sticky lg:top-16 lg:block lg:h-[calc(100dvh-4rem)] lg:py-6">
        <LearnSidebar language={language} activeTopic={activeTopic} />
      </div>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}
