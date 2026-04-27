import type { Metadata } from "next"
import Link from "next/link"
import {
  Award,
  Calendar,
  Edit,
  Flame,
  Github,
  Globe,
  Linkedin,
  MapPin,
  Twitter,
  Zap,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHeader } from "@/components/site/page-header"
import { StudyHeatmap } from "@/components/site/study-heatmap"
import { BadgeTile } from "@/components/site/badge-tile"
import {
  badges,
  learner,
  progressByLanguage,
  studyHeatmap,
} from "@/lib/learner-data"
import { LANGUAGES, getLanguage } from "@/lib/learn"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Profile",
  description: "Your public learner profile, badges, and language progress.",
}

export default function ProfilePage() {
  const earned = badges.filter((b) => b.earned)
  const tracked = LANGUAGES.filter((l) => progressByLanguage[l.slug]).slice(0, 6)
  const xpPct = Math.round((learner.xp / learner.xpToNext) * 100)
  const totalMinutes = studyHeatmap.reduce((acc, d) => acc + d.minutes, 0)
  const studyHours = Math.round(totalMinutes / 60)

  const stats = [
    { label: "Total XP", value: learner.xp.toLocaleString(), icon: Zap },
    { label: "Day streak", value: learner.streak.toString(), icon: Flame },
    { label: "Achievements", value: `${earned.length}/${badges.length}`, icon: Award },
    { label: "Study hours", value: `${studyHours}h`, icon: Calendar },
  ]

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-8 md:py-10">
      <PageHeader
        breadcrumbs={[{ label: "Profile" }]}
        eyebrow="Profile"
        title={learner.name}
        description={`${learner.title} · Builder, lifelong learner, and proud Python streaker.`}
      />

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Card className="gradient-border bg-card/50">
          <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
            <Avatar className="h-24 w-24 border-2 border-primary/30">
              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-2xl font-semibold text-primary-foreground">
                {learner.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-bold">{learner.name}</h2>
              <p className="text-sm text-muted-foreground">@{learner.username}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" /> San Francisco, CA
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3 w-3" /> Joined Jan 2026
              </span>
            </div>
            <div className="flex w-full flex-col gap-2">
              <Button className="w-full bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-95">
                <Edit className="mr-2 h-4 w-4" />
                Edit profile
              </Button>
              <div className="flex justify-center gap-1 text-muted-foreground">
                <Button variant="ghost" size="icon" aria-label="GitHub">
                  <Github className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" aria-label="Twitter">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" aria-label="LinkedIn">
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" aria-label="Website">
                  <Globe className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="gradient-border bg-card/50">
          <CardContent className="space-y-6 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Current level</p>
                <p className="text-3xl font-bold tracking-tight">Level {learner.level}</p>
              </div>
              <Badge className="border-primary/30 bg-primary/15 text-primary hover:bg-primary/20">
                {learner.title}
              </Badge>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress to level {learner.level + 1}</span>
                <span className="font-medium">
                  {learner.xp.toLocaleString()} / {learner.xpToNext.toLocaleString()} XP
                </span>
              </div>
              <Progress value={xpPct} className="mt-2 h-2 bg-muted" />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg border border-border/60 bg-background/40 p-3"
                >
                  <s.icon className="mb-2 h-4 w-4 text-primary" />
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="text-lg font-semibold tabular-nums">{s.value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="languages">Languages</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 space-y-6">
          <Card className="gradient-border bg-card/50">
            <CardHeader>
              <CardTitle>Activity</CardTitle>
              <p className="text-sm text-muted-foreground">
                Longest streak: {learner.longestStreak} days · current: {learner.streak} days
              </p>
            </CardHeader>
            <CardContent>
              <StudyHeatmap />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="mt-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {earned.map((b) => (
              <BadgeTile key={b.id} badge={b} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="languages" className="mt-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tracked.map((lang) => {
              const p = progressByLanguage[lang.slug]
              const real = getLanguage(lang.slug)
              if (!p || !real) return null
              return (
                <Card key={lang.slug} className="bg-card/50">
                  <CardContent className="space-y-3 p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br text-sm font-semibold text-primary-foreground",
                            real.accent,
                          )}
                        >
                          {real.icon}
                        </span>
                        <div>
                          <Link
                            href={`/learn/${lang.slug}`}
                            className="font-medium leading-none hover:underline"
                          >
                            {real.name}
                          </Link>
                          <p className="mt-1 text-xs text-muted-foreground">{p.level}</p>
                        </div>
                      </div>
                      <Badge variant="secondary">{p.progress}%</Badge>
                    </div>
                    <Progress value={p.progress} className="h-2 bg-muted" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {p.lessonsDone} / {p.totalLessons} lessons
                      </span>
                      <Link href={`/learn/${lang.slug}`} className="text-primary hover:underline">
                        Continue
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
