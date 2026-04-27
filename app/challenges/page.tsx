import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Calendar, CheckCircle2, Clock, Flame, Star, Target, Trophy, Users } from "lucide-react"
import { PageHeader } from "@/components/site/page-header"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Coding challenges",
  description: "Daily and weekly coding challenges to keep your skills sharp.",
}

type Challenge = {
  slug: string
  title: string
  blurb: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  language: string
  langSlug: string
  topicSlug: string
  xp: number
  minutes: number
  participants: number
  done?: boolean
}

const today: Challenge = {
  slug: "two-sum",
  title: "Two sum (in 5 minutes)",
  blurb: "Given an array of numbers and a target, return the indices of the two numbers that add up to the target.",
  difficulty: "Beginner",
  language: "JavaScript",
  langSlug: "javascript",
  topicSlug: "arrays",
  xp: 50,
  minutes: 12,
  participants: 4810,
}

const daily: Challenge[] = [
  {
    slug: "fizz-buzz",
    title: "Fizz Buzz, your way",
    blurb: "Print numbers 1-100, replacing multiples of 3 with Fizz, 5 with Buzz, and 15 with FizzBuzz.",
    difficulty: "Beginner",
    language: "Python",
    langSlug: "python",
    topicSlug: "loops",
    xp: 30,
    minutes: 8,
    participants: 12420,
    done: true,
  },
  {
    slug: "palindrome",
    title: "Detect a palindrome",
    blurb: "Write a function that returns true if a string reads the same forwards and backwards.",
    difficulty: "Beginner",
    language: "JavaScript",
    langSlug: "javascript",
    topicSlug: "functions",
    xp: 35,
    minutes: 10,
    participants: 8420,
  },
  {
    slug: "anagram",
    title: "Anagram check",
    blurb: "Two strings are anagrams if they contain the same characters in any order.",
    difficulty: "Intermediate",
    language: "Python",
    langSlug: "python",
    topicSlug: "objects",
    xp: 60,
    minutes: 18,
    participants: 5210,
  },
  {
    slug: "valid-html",
    title: "Validate this form",
    blurb: "Add the right input types and attributes so this form passes accessibility checks.",
    difficulty: "Beginner",
    language: "HTML",
    langSlug: "html",
    topicSlug: "forms",
    xp: 40,
    minutes: 12,
    participants: 3820,
  },
]

const weekly: Challenge[] = [
  {
    slug: "cli-todo",
    title: "Build a CLI to-do app",
    blurb: "Add, complete, list, and delete todos from the command line. Persist to a JSON file.",
    difficulty: "Intermediate",
    language: "Python",
    langSlug: "python",
    topicSlug: "projects",
    xp: 250,
    minutes: 90,
    participants: 1820,
  },
  {
    slug: "tic-tac-toe",
    title: "Tic-tac-toe in the browser",
    blurb: "Build a tic-tac-toe game with React state and a tasteful win animation.",
    difficulty: "Intermediate",
    language: "React",
    langSlug: "react",
    topicSlug: "projects",
    xp: 300,
    minutes: 120,
    participants: 2410,
  },
  {
    slug: "rest-api",
    title: "Tiny REST API",
    blurb: "Spin up a Node.js API with 4 endpoints for a notes service. Tests included.",
    difficulty: "Advanced",
    language: "Node.js",
    langSlug: "nodejs",
    topicSlug: "apis",
    xp: 400,
    minutes: 180,
    participants: 980,
  },
]

const difficultyTone: Record<string, string> = {
  Beginner: "border-chart-3/40 bg-chart-3/10 text-chart-3",
  Intermediate: "border-chart-1/40 bg-chart-1/10 text-chart-1",
  Advanced: "border-chart-4/40 bg-chart-4/10 text-chart-4",
}

export default function ChallengesPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-8 md:py-10">
      <PageHeader
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Challenges" }]}
        eyebrow="Sharpen your skills"
        title="Coding challenges"
        description="Daily problems to keep your reflexes sharp and weekly builds that turn into portfolio pieces."
      >
        <Button asChild variant="outline">
          <Link href="/leaderboard">View leaderboard</Link>
        </Button>
      </PageHeader>

      {/* Today's challenge hero */}
      <section className="gradient-border relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-primary/15 via-card/60 to-accent/15 p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-primary/20 blur-3xl"
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-chart-4/40 bg-chart-4/10 px-3 py-1 text-xs font-medium text-chart-4">
              <Flame className="h-3.5 w-3.5" /> Today&apos;s challenge
            </span>
            <h2 className="text-2xl font-semibold tracking-tight">{today.title}</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{today.blurb}</p>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
              <span className={cn("rounded-full border px-2 py-0.5 font-medium", difficultyTone[today.difficulty])}>
                {today.difficulty}
              </span>
              <span className="rounded-full border border-border/60 bg-background/40 px-2 py-0.5 text-muted-foreground">
                {today.language}
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <Star className="h-3.5 w-3.5 text-chart-4" /> {today.xp} XP
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-3.5 w-3.5" /> ~{today.minutes} min
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <Users className="h-3.5 w-3.5" /> {today.participants.toLocaleString()} solving
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" className="border-border/60 bg-background/40 hover:bg-background/70">
              <Link href={`/learn/${today.langSlug}/${today.topicSlug}`}>Refresh the topic</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-95"
            >
              <Link href={`/learn/${today.langSlug}/${today.topicSlug}`} className="gap-2">
                Start challenge <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Stat icon={Trophy} label="Solved this month" value="14" tone="text-chart-2" />
        <Stat icon={Flame} label="Challenge streak" value="9 days" tone="text-chart-4" />
        <Stat icon={Target} label="Weekly goal" value="3 / 5" tone="text-primary" progress={60} />
      </section>

      <Tabs defaultValue="daily" className="flex flex-col gap-6">
        <TabsList className="self-start">
          <TabsTrigger value="daily" className="gap-2">
            <Calendar className="h-3.5 w-3.5" /> Daily
          </TabsTrigger>
          <TabsTrigger value="weekly" className="gap-2">
            <Trophy className="h-3.5 w-3.5" /> Weekly builds
          </TabsTrigger>
        </TabsList>
        <TabsContent value="daily">
          <ChallengeGrid challenges={daily} />
        </TabsContent>
        <TabsContent value="weekly">
          <ChallengeGrid challenges={weekly} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ChallengeGrid({ challenges }: { challenges: Challenge[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {challenges.map((c) => (
        <article
          key={c.slug}
          className="gradient-border group flex flex-col gap-3 rounded-2xl border border-border/60 bg-card/50 p-5 transition-colors hover:bg-card/80"
        >
          <div className="flex items-center justify-between">
            <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-medium", difficultyTone[c.difficulty])}>
              {c.difficulty}
            </span>
            {c.done && (
              <span className="flex items-center gap-1 text-[11px] font-medium text-chart-3">
                <CheckCircle2 className="h-3.5 w-3.5" /> Solved
              </span>
            )}
          </div>
          <div>
            <h3 className="text-base font-semibold leading-snug">{c.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.blurb}</p>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="rounded-full border border-border/60 bg-background/40 px-2 py-0.5">{c.language}</span>
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 text-chart-4" /> {c.xp} XP
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> ~{c.minutes} min
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" /> {c.participants.toLocaleString()}
            </span>
          </div>
          <Button
            asChild
            variant="outline"
            className="mt-1 w-full justify-between border-border/60 bg-background/40 hover:bg-background/70"
          >
            <Link href={`/learn/${c.langSlug}/${c.topicSlug}`}>
              {c.done ? "Review" : "Start"} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </article>
      ))}
    </div>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
  tone,
  progress,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  tone: string
  progress?: number
}) {
  return (
    <article className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6">
      <div className="flex items-center gap-3">
        <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl bg-muted/40", tone)}>
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
          <p className="text-2xl font-semibold tracking-tight">{value}</p>
        </div>
      </div>
      {progress !== undefined && <Progress value={progress} className="mt-4 h-1.5 bg-muted" />}
    </article>
  )
}
