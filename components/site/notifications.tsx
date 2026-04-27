"use client"

import { useState } from "react"
import { Bell, CheckCheck, Flame, Sparkles, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { learner } from "@/lib/learner-data"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

type Notification = {
  id: string
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
  title: string
  body: string
  time: string
  unread: boolean
}

const initial: Notification[] = [
  {
    id: "1",
    icon: Flame,
    iconColor: "text-orange-400",
    title: `${learner.streak}-day streak!`,
    body: "You showed up every day this week. Keep going.",
    time: "10 min ago",
    unread: true,
  },
  {
    id: "2",
    icon: Trophy,
    iconColor: "text-yellow-400",
    title: "New badge unlocked",
    body: "JavaScript Beginner — completed 8 of 12 lessons.",
    time: "2 hr ago",
    unread: true,
  },
  {
    id: "3",
    icon: Sparkles,
    iconColor: "text-primary",
    title: "Mentor tip",
    body: "Your weak area is loops. Try today's practice problem.",
    time: "Yesterday",
    unread: false,
  },
]

export function Notifications() {
  const [items, setItems] = useState(initial)
  const unread = items.filter((i) => i.unread).length

  function markAllRead() {
    setItems((prev) => prev.map((i) => ({ ...i, unread: false })))
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label={`Notifications, ${unread} unread`}>
          <Bell className="h-5 w-5" />
          {unread > 0 && (
            <span className="absolute right-2 top-2 flex h-2 w-2 rounded-full bg-primary pulse-ring" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b border-border/60 px-3 py-2.5">
          <div>
            <p className="text-sm font-semibold">Notifications</p>
            <p className="text-xs text-muted-foreground">{unread} unread</p>
          </div>
          {unread > 0 && (
            <Button size="sm" variant="ghost" className="h-7 gap-1.5 px-2 text-xs" onClick={markAllRead}>
              <CheckCheck className="h-3.5 w-3.5" />
              Mark all
            </Button>
          )}
        </div>
        <ul className="max-h-80 overflow-y-auto py-1 scrollbar-thin">
          {items.map((n) => {
            const Icon = n.icon
            return (
              <li key={n.id}>
                <button
                  onClick={() =>
                    setItems((prev) => prev.map((i) => (i.id === n.id ? { ...i, unread: false } : i)))
                  }
                  className={cn(
                    "group flex w-full items-start gap-3 px-3 py-2.5 text-left transition-colors hover:bg-muted/50",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted/40",
                      n.iconColor,
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-medium">{n.title}</p>
                      {n.unread && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">{n.body}</p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">{n.time}</p>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
