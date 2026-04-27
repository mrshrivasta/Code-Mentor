"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Bookmark,
  Calendar,
  Code2,
  Compass,
  Dumbbell,
  Flame,
  GraduationCap,
  KeyRound,
  LayoutDashboard,
  LogIn,
  LogOut,
  Notebook,
  Rocket,
  Settings,
  Sparkles,
  Target,
  Trophy,
  UserCog,
  Users,
  Zap,
} from "lucide-react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { LANGUAGES } from "@/lib/learn"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange }: Props) {
  const router = useRouter()

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(true)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [onOpenChange])

  function go(href: string) {
    onOpenChange(false)
    router.push(href)
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search lessons, languages, or pages…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Workspace">
          <CommandItem onSelect={() => go("/dashboard")}>
            <LayoutDashboard className="h-4 w-4" />
            <span>Dashboard</span>
            <CommandShortcut>g d</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => go("/career")}>
            <Compass className="h-4 w-4" />
            <span>Career insights</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/challenges")}>
            <Sparkles className="h-4 w-4" />
            <span>Daily challenges</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/missions")}>
            <Target className="h-4 w-4" />
            <span>Missions (daily &amp; weekly)</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/streak")}>
            <Rocket className="h-4 w-4" />
            <span>Streak rewards</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Practice">
          <CommandItem onSelect={() => go("/practice")}>
            <Dumbbell className="h-4 w-4" />
            <span>Practice hub</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/practice/quiz")}>
            <Zap className="h-4 w-4" />
            <span>Quick quiz</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/practice/speed")}>
            <Flame className="h-4 w-4" />
            <span>Speed learning</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/practice/revision")}>
            <Notebook className="h-4 w-4" />
            <span>Revision flashcards</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/practice/mistakes")}>
            <Sparkles className="h-4 w-4" />
            <span>Mistake tracker</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/practice/weak-topics")}>
            <Target className="h-4 w-4" />
            <span>Weak topics</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Languages">
          {LANGUAGES.map((l) => (
            <CommandItem key={l.slug} onSelect={() => go(`/learn/${l.slug}`)}>
              <Code2 className="h-4 w-4" />
              <span>Learn {l.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Grow">
          <CommandItem onSelect={() => go("/achievements")}>
            <Trophy className="h-4 w-4" />
            <span>Achievements</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/leaderboard")}>
            <Users className="h-4 w-4" />
            <span>Leaderboard</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/calendar")}>
            <Calendar className="h-4 w-4" />
            <span>Learning calendar</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Personal">
          <CommandItem onSelect={() => go("/profile")}>
            <GraduationCap className="h-4 w-4" />
            <span>My profile</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/profile/edit")}>
            <UserCog className="h-4 w-4" />
            <span>Edit profile</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/profile/edit#change-password")}>
            <KeyRound className="h-4 w-4" />
            <span>Change password</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/notes")}>
            <Notebook className="h-4 w-4" />
            <span>My notes</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/bookmarks")}>
            <Bookmark className="h-4 w-4" />
            <span>Bookmarks</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/settings")}>
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Account">
          <CommandItem onSelect={() => go("/signin")}>
            <LogIn className="h-4 w-4" />
            <span>Sign in</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/signup")}>
            <Sparkles className="h-4 w-4" />
            <span>Create account</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/profile/edit")}>
            <LogOut className="h-4 w-4" />
            <span>Sign out</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
