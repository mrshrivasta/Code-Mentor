"use client"

import Link from "next/link"
import { useState } from "react"
import {
  Bookmark,
  Flame,
  GraduationCap,
  KeyRound,
  LogIn,
  LogOut,
  Menu,
  Notebook,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Sparkles,
  Trophy,
  User,
  UserCog,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { ThemeToggle } from "./theme-toggle"
import { Notifications } from "./notifications"
import { CommandPalette } from "./command-palette"
import { learner } from "@/lib/learner-data"
import { useSupabaseUser } from "@/hooks/use-supabase-user"
import { signOutAction } from "@/app/auth/actions"

type Props = {
  onOpenMobileSidebar: () => void
  onToggleSidebar: () => void
  collapsed: boolean
}

export function Topbar({ onOpenMobileSidebar, onToggleSidebar, collapsed }: Props) {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [logoutOpen, setLogoutOpen] = useState(false)
  const { user } = useSupabaseUser()

  const displayName = (user?.user_metadata?.full_name as string | undefined) ?? learner.name
  const username =
    (user?.user_metadata?.username as string | undefined) ??
    (user?.email ? user.email.split("@")[0] : learner.username)

  const initials = displayName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-border/60 bg-background/70 px-3 backdrop-blur-xl md:px-6">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onOpenMobileSidebar}
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="hidden lg:inline-flex"
          onClick={onToggleSidebar}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-pressed={!collapsed}
        >
          {collapsed ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
        </Button>

        <button
          onClick={() => setPaletteOpen(true)}
          className="hidden h-9 max-w-md flex-1 items-center gap-2 rounded-md border border-border bg-card/40 px-3 text-sm text-muted-foreground transition-colors hover:bg-card/70 md:flex"
          aria-label="Open search"
        >
          <Search className="h-4 w-4" />
          <span className="flex-1 text-left">Search lessons, languages, pages…</span>
          <kbd className="hidden items-center gap-0.5 rounded border border-border bg-muted/40 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-flex">
            <span>⌘</span>K
          </kbd>
        </button>

        <div className="flex flex-1 items-center justify-end gap-1 md:flex-none">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Open search"
            onClick={() => setPaletteOpen(true)}
          >
            <Search className="h-5 w-5" />
          </Button>

          <Link
            href="/dashboard"
            className="group hidden items-center gap-2 overflow-hidden rounded-full border border-border/60 bg-card/40 pl-2 pr-3 text-xs font-medium transition-colors hover:bg-card/70 lg:inline-flex"
            aria-label={`Level ${learner.level}, ${learner.xp.toLocaleString()} XP`}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-[10px] font-semibold text-primary-foreground">
              {learner.level}
            </span>
            <span className="hidden text-muted-foreground xl:inline">Level</span>
            <span className="flex items-center gap-1">
              <Zap className="h-3 w-3 text-chart-2" />
              <span className="tabular-nums">{(learner.xp / 1000).toFixed(1)}k</span>
              <span className="hidden text-muted-foreground xl:inline">XP</span>
            </span>
            <span className="relative ml-1 hidden h-1 w-12 overflow-hidden rounded-full bg-muted xl:block">
              <span
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent"
                style={{ width: `${Math.min(100, Math.round((learner.xp / learner.xpToNext) * 100))}%` }}
              />
            </span>
          </Link>

          <div className="hidden items-center gap-1 rounded-full border border-border/60 bg-card/40 px-2.5 py-1 text-xs font-medium md:inline-flex">
            <Flame className="h-3.5 w-3.5 text-orange-400" />
            <span className="text-foreground">{learner.streak}</span>
            <span className="text-muted-foreground">day streak</span>
          </div>

          <Button asChild size="sm" variant="outline" className="hidden gap-2 lg:inline-flex">
            <Link href="/career">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Career insights
            </Link>
          </Button>

          <ThemeToggle />
          <Notifications />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="ml-1 flex items-center gap-2 rounded-full border border-border/60 p-0.5 pr-3 transition-colors hover:bg-muted/40"
                aria-label="Account menu"
              >
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-xs font-semibold text-primary-foreground">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden text-sm font-medium md:inline">{displayName.split(" ")[0]}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuLabel>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{displayName}</span>
                  <span className="text-xs text-muted-foreground">@{username}</span>
                  <div className="mt-2 flex items-center gap-1.5 text-xs">
                    <span className="rounded-md bg-primary/15 px-1.5 py-0.5 font-medium text-primary">
                      Lvl {learner.level}
                    </span>
                    <span className="text-muted-foreground">{learner.xp.toLocaleString()} XP</span>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile" className="gap-2">
                  <User className="h-4 w-4" />
                  My profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/profile/edit" className="gap-2">
                  <UserCog className="h-4 w-4" />
                  Edit profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/profile/edit#change-password" className="gap-2">
                  <KeyRound className="h-4 w-4" />
                  Change password
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard" className="gap-2">
                  <GraduationCap className="h-4 w-4" />
                  Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/achievements" className="gap-2">
                  <Trophy className="h-4 w-4" />
                  Achievements
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/notes" className="gap-2">
                  <Notebook className="h-4 w-4" />
                  My notes
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/bookmarks" className="gap-2">
                  <Bookmark className="h-4 w-4" />
                  Bookmarks
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/settings" className="gap-2">
                  <Settings className="h-4 w-4" />
                  Settings
                  <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
                </Link>
              </DropdownMenuItem>
              {user ? (
                <DropdownMenuItem
                  onSelect={(e) => {
                    e.preventDefault()
                    setLogoutOpen(true)
                  }}
                  className="gap-2 text-destructive focus:text-destructive"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem asChild>
                  <Link href="/signin" className="gap-2 text-primary focus:text-primary">
                    <LogIn className="h-4 w-4" />
                    Sign in
                  </Link>
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />

      <AlertDialog open={logoutOpen} onOpenChange={setLogoutOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Sign out of CodeMentor?</AlertDialogTitle>
            <AlertDialogDescription>
              You&apos;ll need to sign in again to continue your learning streak.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Stay signed in</AlertDialogCancel>
            <form action={signOutAction}>
              <AlertDialogAction type="submit">Sign out</AlertDialogAction>
            </form>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
