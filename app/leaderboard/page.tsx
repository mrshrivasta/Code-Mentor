import type { Metadata } from "next"
import Link from "next/link"
import { Crown, Flame, Globe, Sparkles, Star, Trophy, Users } from "lucide-react"
import { PageHeader } from "@/components/site/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { leaderboard, learner } from "@/lib/learner-data"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Leaderboard",
  description: "See how you rank against learners worldwide. Compete weekly, monthly, and all-time.",
}

const friends = [
  { rank: 4, name: "Sara Kim", username: "sarak", level: 36, xp: 14210, streak: 33 },
  { rank: 7, name: "Leon Park", username: "leon", level: 31, xp: 11820, streak: 22 },
  { rank: 18, name: "Emma Russo", username: "emmar", level: 22, xp: 7840, streak: 14 },
  {
    rank: learner.rank,
    name: learner.name,
    username: learner.username,
    level: learner.level,
    xp: learner.xp,
    streak: learner.streak,
    isYou: true,
  },
]

const monthly = [
  { rank: 1, name: "Yuki Tanaka", username: "yuki", level: 38, xp: 28420, streak: 54 },
  { rank: 2, name: "Mira Patel", username: "mira", level: 42, xp: 26110, streak: 96 },
  { rank: 3, name: "Diego Alvarez", username: "diego", level: 39, xp: 22810, streak: 71 },
  { rank: 4, name: "Aisha Bello", username: "aisha", level: 33, xp: 19420, streak: 41 },
  { rank: 5, name: "Marcus Stone", username: "marcus", level: 35, xp: 18120, streak: 28 },
  { rank: 6, name: "Sara Kim", username: "sarak", level: 36, xp: 17420, streak: 33 },
  { rank: 7, name: "Leon Park", username: "leon", level: 31, xp: 16820, streak: 22 },
]

export default function LeaderboardPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 md:px-8 md:py-10">
      <PageHeader
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Leaderboard" }]}
        eyebrow="Compete and learn"
        title="Leaderboard"
        description="See how you rank against learners worldwide. Compete weekly, monthly, and all-time."
      />

      <section className="grid gap-4 sm:grid-cols-3">
        <PodiumCard rank={1} name="Mira Patel" xp={18420} streak={96} />
        <PodiumCard rank={2} name="Diego Alvarez" xp={16210} streak={71} />
        <PodiumCard rank={3} name="Yuki Tanaka" xp={15880} streak={54} />
      </section>

      <Tabs defaultValue="weekly" className="flex flex-col gap-6">
        <TabsList className="self-start">
          <TabsTrigger value="weekly" className="gap-2">
            <Sparkles className="h-3.5 w-3.5" /> This week
          </TabsTrigger>
          <TabsTrigger value="monthly" className="gap-2">
            <Trophy className="h-3.5 w-3.5" /> This month
          </TabsTrigger>
          <TabsTrigger value="friends" className="gap-2">
            <Users className="h-3.5 w-3.5" /> Friends
          </TabsTrigger>
          <TabsTrigger value="global" className="gap-2">
            <Globe className="h-3.5 w-3.5" /> Global
          </TabsTrigger>
        </TabsList>

        <TabsContent value="weekly">
          <BoardTable rows={leaderboard} youRank={learner.rank} />
        </TabsContent>
        <TabsContent value="monthly">
          <BoardTable rows={monthly} youRank={learner.rank + 5} />
        </TabsContent>
        <TabsContent value="friends">
          <BoardTable rows={friends} youRank={learner.rank} />
        </TabsContent>
        <TabsContent value="global">
          <div className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-8 text-center">
            <Globe className="mx-auto h-8 w-8 text-muted-foreground" />
            <h3 className="mt-3 text-base font-semibold">Global ranking</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              You&apos;re ranked <span className="font-medium text-foreground">#{learner.rank.toLocaleString()}</span>{" "}
              out of {learner.totalLearners.toLocaleString()} learners worldwide.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function PodiumCard({ rank, name, xp, streak }: { rank: number; name: string; xp: number; streak: number }) {
  const tone =
    rank === 1
      ? "from-chart-4/30 to-chart-4/5 border-chart-4/40"
      : rank === 2
        ? "from-chart-3/25 to-chart-3/5 border-chart-3/35"
        : "from-chart-1/25 to-chart-1/5 border-chart-1/35"
  return (
    <article
      className={cn(
        "gradient-border relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6",
        tone,
      )}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-card/60 text-2xl font-bold tabular-nums">
          {rank}
        </span>
        <div>
          <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted-foreground">
            <Crown className="h-3.5 w-3.5 text-chart-4" /> Rank {rank}
          </div>
          <p className="text-base font-semibold">{name}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="flex items-center gap-1">
          <Star className="h-4 w-4 text-chart-4" /> {xp.toLocaleString()} XP
        </span>
        <span className="flex items-center gap-1 text-muted-foreground">
          <Flame className="h-4 w-4 text-chart-4" /> {streak} days
        </span>
      </div>
    </article>
  )
}

function BoardTable({
  rows,
  youRank,
}: {
  rows: Array<{ rank: number; name: string; username: string; level: number; xp: number; streak: number; isYou?: boolean }>
  youRank: number
}) {
  return (
    <div className="gradient-border rounded-2xl border border-border/60 bg-card/40 p-2">
      <ul className="flex flex-col">
        {rows.map((r) => (
          <li
            key={r.username + r.rank}
            className={cn(
              "flex items-center justify-between gap-3 rounded-xl px-3 py-3",
              r.isYou ? "bg-primary/10 ring-1 ring-primary/40" : "hover:bg-muted/40",
            )}
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg text-sm font-semibold tabular-nums",
                  r.rank === 1 && "bg-chart-4/20 text-chart-4",
                  r.rank === 2 && "bg-chart-3/20 text-chart-3",
                  r.rank === 3 && "bg-chart-1/20 text-chart-1",
                  r.rank > 3 && "bg-muted/50 text-muted-foreground",
                )}
              >
                {r.rank}
              </span>
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-xs font-semibold text-primary-foreground">
                  {r.name
                    .split(" ")
                    .map((s) => s[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="text-sm font-medium">
                  {r.name} {r.isYou && <span className="text-xs text-primary">(you)</span>}
                </div>
                <div className="text-xs text-muted-foreground">
                  Lv {r.level} · @{r.username}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col items-end">
                <span className="flex items-center gap-1 text-sm font-medium">
                  <Star className="h-3.5 w-3.5 text-chart-4" />
                  {r.xp.toLocaleString()}
                </span>
                <span className="text-[11px] text-muted-foreground">XP</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="flex items-center gap-1 text-sm font-medium">
                  <Flame className="h-3.5 w-3.5 text-chart-4" />
                  {r.streak}
                </span>
                <span className="text-[11px] text-muted-foreground">streak</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="px-3 py-3 text-xs text-muted-foreground">
        You&apos;re currently ranked <span className="font-medium text-foreground">#{youRank.toLocaleString()}</span>
        <Link href="/learn" className="ml-2 text-primary hover:underline">
          Earn more XP
        </Link>
      </p>
    </div>
  )
}
