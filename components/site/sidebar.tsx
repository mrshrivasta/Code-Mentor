"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useState } from "react"
import {
  Beaker,
  Bookmark,
  Calendar as CalendarIcon,
  ChevronDown,
  Code2,
  Compass,
  Dumbbell,
  Flame,
  GraduationCap,
  Heart,
  LayoutDashboard,
  Mail,
  Map,
  Notebook,
  Rocket,
  Settings,
  Sparkles,
  Target,
  Trophy,
  Users,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { LANGUAGES, languagesByCategory } from "@/lib/learn"
import type { LanguageCategory, LanguageMeta } from "@/lib/learn"
import { learner } from "@/lib/learner-data"

type NavItem = {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
}

const mainNav: NavItem[] = [
  { href: "/", label: "Home", icon: Sparkles },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/editor", label: "Code editor", icon: Code2, badge: "New" },
  { href: "/roadmaps", label: "Roadmaps", icon: Map, badge: "New" },
  { href: "/career", label: "Career insights", icon: Compass },
  { href: "/labs", label: "Features lab", icon: Beaker, badge: "Beta" },
  { href: "/challenges", label: "Daily challenges", icon: Flame },
]

const practiceNav: NavItem[] = [
  { href: "/practice", label: "Practice hub", icon: Dumbbell },
  { href: "/missions", label: "Missions", icon: Target },
  { href: "/streak", label: "Streak rewards", icon: Rocket },
]

const growNav: NavItem[] = [
  { href: "/achievements", label: "Achievements", icon: Trophy },
  { href: "/leaderboard", label: "Leaderboard", icon: Users },
  { href: "/calendar", label: "Calendar", icon: CalendarIcon },
]

const personalNav: NavItem[] = [
  { href: "/profile", label: "Profile", icon: GraduationCap },
  { href: "/notes", label: "My notes", icon: Notebook },
  { href: "/bookmarks", label: "Bookmarks", icon: Bookmark },
]

const supportNav: NavItem[] = [
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/contact", label: "Contact", icon: Mail },
  { href: "/developer", label: "Developers", icon: Heart },
]

export function Sidebar({
  mobileOpen,
  onCloseMobile,
  collapsed,
}: {
  mobileOpen: boolean
  onCloseMobile: () => void
  collapsed: boolean
}) {
  const pathname = usePathname()

  return (
    <TooltipProvider delayDuration={120}>
      <div
        aria-hidden={!mobileOpen}
        onClick={onCloseMobile}
        className={cn(
          "fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
          "transition-opacity duration-200",
        )}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground",
          "transition-[transform,width] duration-300 ease-out",
          collapsed ? "w-20" : "w-64",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0",
        )}
        aria-label="Primary"
        data-collapsed={collapsed}
      >
        <div
          className={cn(
            "flex h-16 items-center justify-between border-b border-sidebar-border",
            collapsed ? "px-3" : "px-5",
          )}
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 overflow-hidden"
            onClick={onCloseMobile}
            aria-label="CodeMentor home"
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/20">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </span>
            {!collapsed && (
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-semibold tracking-tight">CodeMentor</span>
                <span className="gradient-text text-xs font-medium">AI Platform</span>
              </span>
            )}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <nav className={cn("flex-1 overflow-y-auto py-4 scrollbar-thin", collapsed ? "px-2" : "px-3")}>
          <SidebarGroup
            label="Workspace"
            items={mainNav}
            pathname={pathname}
            onNavigate={onCloseMobile}
            collapsed={collapsed}
          />
          <SidebarGroup
            label="Practice"
            items={practiceNav}
            pathname={pathname}
            onNavigate={onCloseMobile}
            collapsed={collapsed}
            className="mt-5"
          />
          <SidebarLanguages pathname={pathname} onNavigate={onCloseMobile} collapsed={collapsed} />
          <SidebarGroup
            label="Grow"
            items={growNav}
            pathname={pathname}
            onNavigate={onCloseMobile}
            collapsed={collapsed}
            className="mt-5"
          />
          <SidebarGroup
            label="Personal"
            items={personalNav}
            pathname={pathname}
            onNavigate={onCloseMobile}
            collapsed={collapsed}
            className="mt-5"
          />
          <SidebarGroup
            label="Support"
            items={supportNav}
            pathname={pathname}
            onNavigate={onCloseMobile}
            collapsed={collapsed}
            className="mt-5"
          />
        </nav>

        {!collapsed && (
          <div className="border-t border-sidebar-border p-4">
            <div className="gradient-border relative overflow-hidden rounded-xl bg-card/60 p-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Flame className="h-4 w-4 text-orange-400" />
                {learner.streak}-day streak
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                You&apos;re on a roll. Finish today&apos;s lesson to keep it alive.
              </p>
              <Link
                href="/streak"
                onClick={onCloseMobile}
                className="mt-2 inline-flex text-xs font-medium text-primary hover:underline"
              >
                View streak rewards →
              </Link>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="flex flex-col items-center gap-2 border-t border-sidebar-border p-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href="/streak"
                  onClick={onCloseMobile}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-card/60 text-orange-400 hover:bg-card"
                  aria-label="View streak"
                >
                  <Flame className="h-4 w-4" />
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">Streak rewards</TooltipContent>
            </Tooltip>
          </div>
        )}
      </aside>
    </TooltipProvider>
  )
}

function SidebarGroup({
  label,
  items,
  pathname,
  onNavigate,
  collapsed,
  className,
}: {
  label: string
  items: NavItem[]
  pathname: string
  onNavigate: () => void
  collapsed: boolean
  className?: string
}) {
  return (
    <div className={className}>
      {!collapsed && (
        <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
      )}
      {collapsed && <div className="mx-2 mb-2 h-px bg-sidebar-border/60" aria-hidden />}
      <ul className="flex flex-col gap-0.5">
        {items.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href
          const link = (
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group relative flex items-center rounded-lg text-sm transition-colors",
                collapsed ? "h-10 w-full justify-center" : "gap-3 px-3 py-2",
                active
                  ? "bg-sidebar-accent text-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-primary to-accent" />
              )}
              <Icon className={cn("h-4 w-4 shrink-0", active && "text-primary")} />
              {!collapsed && (
                <>
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge && (
                    <span className="rounded-md bg-primary/15 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </Link>
          )

          return (
            <li key={item.href}>
              {collapsed ? (
                <Tooltip>
                  <TooltipTrigger asChild>{link}</TooltipTrigger>
                  <TooltipContent side="right">{item.label}</TooltipContent>
                </Tooltip>
              ) : (
                link
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function SidebarLanguages({
  pathname,
  onNavigate,
  collapsed,
}: {
  pathname: string
  onNavigate: () => void
  collapsed: boolean
}) {
  const groups = languagesByCategory()
  const initialOpen: Record<string, boolean> = {}
  for (const g of groups) initialOpen[g.category] = g.category === "Languages" || g.category === "Web"
  const [openMap, setOpenMap] = useState<Record<string, boolean>>(initialOpen)

  if (collapsed) {
    return (
      <div className="mt-5">
        <div className="mx-2 mb-2 h-px bg-sidebar-border/60" aria-hidden />
        <ul className="flex flex-col gap-0.5">
          {LANGUAGES.map((l) => (
            <SidebarLanguageItem
              key={l.slug}
              language={l}
              pathname={pathname}
              onNavigate={onNavigate}
              collapsed
            />
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="mt-5">
      <div className="flex items-center justify-between px-3 pb-2">
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Learn</p>
        <span className="text-[10px] text-muted-foreground/80">{LANGUAGES.length}</span>
      </div>
      <div className="flex flex-col gap-1">
        {groups.map((g) => {
          const isOpen = openMap[g.category] ?? false
          return (
            <div key={g.category} className="flex flex-col">
              <button
                type="button"
                onClick={() => setOpenMap((m) => ({ ...m, [g.category]: !m[g.category] }))}
                className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground hover:bg-sidebar-accent/40 hover:text-foreground"
                aria-expanded={isOpen}
              >
                <ChevronDown
                  className={cn("h-3 w-3 transition-transform", !isOpen && "-rotate-90")}
                />
                <span className="flex-1 text-left">{labelForCategory(g.category)}</span>
                <span className="text-[10px] text-muted-foreground/70">{g.items.length}</span>
              </button>
              {isOpen && (
                <ul className="flex flex-col gap-0.5 pl-1">
                  {g.items.map((l) => (
                    <SidebarLanguageItem
                      key={l.slug}
                      language={l}
                      pathname={pathname}
                      onNavigate={onNavigate}
                      collapsed={false}
                    />
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function labelForCategory(c: LanguageCategory): string {
  switch (c) {
    case "Languages":
      return "Programming Languages"
    case "Web":
      return "Web Development"
    case "Backend":
      return "Backend & Systems"
    case "Data & AI":
      return "Data & AI"
    case "Databases":
      return "Databases"
    case "DevOps":
      return "DevOps & Tools"
    case "Special":
      return "Special / Bonus"
  }
}

function SidebarLanguageItem({
  language: l,
  pathname,
  onNavigate,
  collapsed,
}: {
  language: LanguageMeta
  pathname: string
  onNavigate: () => void
  collapsed: boolean
}) {
  const href = `/learn/${l.slug}`
  const active = pathname === href || pathname.startsWith(`${href}/`)
  const link = (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative flex items-center rounded-lg text-sm transition-colors",
        collapsed ? "h-10 w-full justify-center" : "gap-3 px-3 py-2",
        active
          ? "bg-sidebar-accent text-foreground"
          : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
      )}
    >
      {active && (
        <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-primary to-accent" />
      )}
      <span
        className={cn(
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br text-[10px] font-semibold text-primary-foreground",
          l.accent,
        )}
      >
        {l.icon}
      </span>
      {!collapsed && (
        <>
          <span className="flex-1 truncate">{l.name}</span>
          {l.popular && (
            <span className="rounded-md bg-primary/15 px-1.5 py-0.5 text-[10px] font-medium text-primary">
              Hot
            </span>
          )}
          {l.new && !l.popular && (
            <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-300">
              New
            </span>
          )}
        </>
      )}
    </Link>
  )

  return (
    <li>
      {collapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>{link}</TooltipTrigger>
          <TooltipContent side="right">{l.name}</TooltipContent>
        </Tooltip>
      ) : (
        link
      )}
    </li>
  )
}
