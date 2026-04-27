import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Clock,
  Crown,
  Flame,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { PageHeader } from "@/components/site/page-header"
import { StudyTimeChart, XpTrendChart } from "@/components/site/dashboard-charts"
import { StudyHeatmap } from "@/components/site/study-heatmap"
import { BadgeTile } from "@/components/site/badge-tile"
import { MotivationBanner } from "@/components/site/motivation-banner"
import { WelcomeTitle } from "@/components/site/welcome-title"
import { CountUp } from "@/components/site/count-up"
import { ProgressRing } from "@/components/site/progress-ring"
import { CareerProgress } from "@/components/dashboard/career-progress"
import { EligibleRoles } from "@/components/dashboard/eligible-roles"
import { LearningTracks } from "@/components/dashboard/learning-tracks"
import { NextStepPanel } from "@/components/dashboard/next-step-panel"
import { ProjectSuggestions } from "@/components/dashboard/project-suggestions"
import { SmartNotifications } from "@/components/dashboard/smart-notifications"
import { WeakAreasPanel } from "@/components/dashboard/weak-areas-panel"
import { WeeklyReportCard } from "@/components/dashboard/weekly-report-card"
import { LANGUAGES, getLanguage } from "@/lib/learn"
import {
  badges,
  continueLearning,
  dailyGoals,
  getLanguageProgress,
  leaderboard,
  learner,
  recentActivity,
  recommendations,
} from "@/lib/learner-data"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your personal command center: progress, streaks, goals, and what to learn next.",
}

const trackedLanguages = ["html", "python", "javascript", "typescript", "react", "sql"]

const difficultyTone: Record<string, string> = {
  Beginner: "border-chart-3/40 bg-chart-3/10 text-chart-3",
  Intermediate: "border-chart-1/40 bg-chart-1/10 text-chart-1",
  Advanced: "border-chart-4/40 bg-chart-4/10 text-chart-4",
}

export default function DashboardPage() {
  const xpPct = Math.round((learner.xp / learner.xpToNext) * 100)
  const goalPct = Math.round((learner.studyMinutesToday / learner.dailyGoalMinutes) * 100)
  const earnedBadges = badges.filter((b) => b.earned)
  const top = leaderboard.slice(0, 5)

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-8 md:py-10">
      <PageHeader
        breadcrumbs={[{ label: "Dashboard" }]}
        eyebrow="Your workspace"
        title={<WelcomeTitle fallbackName={learner.name.split(" ")[0]} />}
        description="A clear view of your progress, streaks, and what to learn next. Pick up exactly where you left off."
      >
        <Button
          asChild
          className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-95"
        >
          <Link href={`/learn/${continueLearning[0].langSlug}/${continueLearning[0].topicSlug}`} className="gap-2">
            Continue Learning <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </PageHeader>

      <MotivationBanner />

      {/* Weekly report + smart notifications */}
      <section className="grid gap-6 lg:grid-cols-3" aria-label="Weekly summary and notifications">
        <div className="lg:col-span-2">
          <WeeklyReportCard />
        </div>
        <SmartNotifications />
      </section>

      {/* Hero: level + streak + goal */}
      <section className="grid gap-6 lg:grid-cols-3" aria-label="Your level, streak, and daily goal">
        <article className="gradient-border relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6 lg:col-span-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/15 blur-3xl"
          />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-accent/15 blur-3xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg shadow-primary/25">
                <Crown className="h-7 w-7" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Level {learner.level}</div>
                <h2 className="text-xl font-semibold tracking-tight md:text-2xl">{learner.title}</h2>
                <p className="text-sm text-muted-foreground">
                  Rank #{learner.rank.toLocaleString()} of {learner.totalLearners.toLocaleString()} learners
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:items-end">
              <div className="flex items-center gap-2 text-sm">
                <Star className="h-4 w-4 text-chart-4" />
                <span className="font-semibold">
                  <CountUp to={learner.xp} duration={1400} /> XP
                </span>
                <span className="text-muted-foreground">
                  / {learner.xpToNext.toLocaleString()} to level {learner.level + 1}
                </span>
              </div>
              <div className="w-full sm:w-64">
                <Progress value={xpPct} className="h-2 bg-muted" />
              </div>
            </div>
          </div>
          <div className="relative mt-6 grid gap-3 sm:grid-cols-3">
            <MiniStat icon={Flame} label="Current streak" value={`${learner.streak} days`} accent="text-chart-4" />
            <MiniStat
              icon={Trophy}
              label="Longest streak"
              value={`${learner.longestStreak} days`}
              accent="text-chart-2"
            />
            <MiniStat
              icon={Sparkles}
              label="Badges earned"
              value={`${earnedBadges.length} / ${badges.length}`}
              accent="text-chart-1"
            />
          </div>
        </article>

        <article className="gradient-border relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Today&apos;s goal</div>
              <p className="mt-1 text-2xl font-semibold tracking-tight">
                <CountUp to={learner.studyMinutesToday} duration={1100} />
                <span className="text-base font-medium text-muted-foreground">
                  {" "}
                  / {learner.dailyGoalMinutes} min
                </span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {learner.dailyGoalMinutes - learner.studyMinutesToday > 0
                  ? `${learner.dailyGoalMinutes - learner.studyMinutesToday} min to go`
                  : "Goal reached — nice work."}
              </p>
            </div>
            <ProgressRing
              value={goalPct}
              size={72}
              stroke={7}
              ariaLabel={`${goalPct} percent of today's goal`}
              indicatorClassName="text-primary"
              trackClassName="text-muted/30"
            >
              <span className="flex flex-col items-center justify-center text-center leading-none">
                <span className="text-sm font-semibold tabular-nums">{goalPct}%</span>
                <Target className="mt-1 h-3 w-3 text-primary" aria-hidden="true" />
              </span>
            </ProgressRing>
          </div>
          <Progress value={goalPct} className="mt-4 h-2 bg-muted" />
          <ul className="mt-5 flex flex-col gap-3">
            {dailyGoals.map((g) => {
              const Icon = g.icon
              const pct = Math.min(100, Math.round((g.current / g.target) * 100))
              return (
                <li key={g.label} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    {g.done ? (
                      <CheckCircle2 className="h-4 w-4 text-chart-3" />
                    ) : (
                      <Circle className="h-4 w-4 text-muted-foreground" />
                    )}
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{g.label}</span>
                  </div>
                  <span className="text-xs font-medium tabular-nums text-muted-foreground">
                    {g.current}
                    {g.unit && ` ${g.unit}`} / {g.target}
                    {g.unit && ` ${g.unit}`} ({pct}%)
                  </span>
                </li>
              )
            })}
          </ul>
        </article>
      </section>

      {/* Continue learning */}
      <section aria-labelledby="continue-heading" className="flex flex-col gap-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 id="continue-heading" className="text-xl font-semibold tracking-tight">
              Continue learning
            </h2>
            <p className="text-sm text-muted-foreground">Jump back into the lessons you started.</p>
          </div>
          <Link href="/learn" className="text-sm text-muted-foreground hover:text-foreground">
            Browse all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {continueLearning.map((c) => {
            const lang = getLanguage(c.langSlug)
            return (
              <article
                key={c.langSlug + c.topicSlug}
                className="gradient-border group flex flex-col gap-4 rounded-2xl border border-border/60 bg-card/50 p-5 transition-colors hover:bg-card/80"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br text-sm font-semibold text-primary-foreground",
                      lang?.accent ?? "from-primary to-accent",
                    )}
                  >
                    {lang?.icon ?? "·"}
                  </span>
                  <span className="rounded-full border border-border/60 bg-background/40 px-2 py-0.5 text-[11px] text-muted-foreground">
                    {c.module}
                  </span>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    {c.language} · {c.topic}
                  </div>
                  <h3 className="mt-1 text-base font-semibold leading-snug">{c.lesson}</h3>
                </div>
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{c.progress}% complete</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> ~{c.minutesLeft} min left
                    </span>
                  </div>
                  <Progress value={c.progress} className="h-2 bg-muted" />
                </div>
                <Button
                  asChild
                  variant="outline"
                  className="w-full justify-between border-border/60 bg-background/40 hover:bg-background/70"
                >
                  <Link href={`/learn/${c.langSlug}/${c.topicSlug}`}>
                    Resume <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </article>
            )
          })}
        </div>
      </section>

      {/* Charts row */}
      <section className="grid gap-6 lg:grid-cols-3" aria-labelledby="progress-heading">
        <h2 id="progress-heading" className="sr-only">
          Progress
        </h2>
        <article className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6 lg:col-span-2">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Study time this week</h3>
              <p className="mt-1 text-2xl font-semibold tracking-tight">5h 42m</p>
            </div>
            <span className="rounded-full border border-chart-3/40 bg-chart-3/10 px-2.5 py-1 text-xs font-medium text-chart-3">
              +18% vs last week
            </span>
          </div>
          <div className="mt-4">
            <StudyTimeChart />
          </div>
        </article>

        <article className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">XP earned</h3>
              <p className="mt-1 text-2xl font-semibold tracking-tight">1,880 xp</p>
            </div>
            <Zap className="h-4 w-4 text-chart-2" />
          </div>
          <div className="mt-4">
            <XpTrendChart />
          </div>
        </article>
      </section>

      {/* Career goal + eligible roles */}
      <section className="grid gap-6 lg:grid-cols-3" aria-label="Career goal and eligible roles">
        <CareerProgress />
        <div className="lg:col-span-2">
          <EligibleRoles />
        </div>
      </section>

      {/* Next step + weak areas */}
      <section className="grid gap-6 lg:grid-cols-2" aria-label="Next step and weak areas">
        <NextStepPanel />
        <WeakAreasPanel />
      </section>

      {/* Learning tracks */}
      <LearningTracks />

      {/* Skill levels & heatmap */}
      <section className="grid gap-6 lg:grid-cols-3">
        <article className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">Skill levels</h3>
            <Link href="/learn" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
              View all <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {trackedLanguages.map((slug) => {
              const lang = getLanguage(slug)
              const prog = getLanguageProgress(slug)
              if (!lang) return null
              return (
                <li
                  key={slug}
                  className="flex flex-col gap-2 rounded-xl border border-border/60 bg-background/30 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br text-xs font-semibold text-primary-foreground",
                          lang.accent,
                        )}
                      >
                        {lang.icon}
                      </span>
                      <div>
                        <Link href={`/learn/${lang.slug}`} className="text-sm font-medium hover:underline">
                          {lang.name}
                        </Link>
                        <div className="text-xs text-muted-foreground">{prog.level}</div>
                      </div>
                    </div>
                    <div className="text-sm font-medium tabular-nums">{prog.progress}%</div>
                  </div>
                  <Progress value={prog.progress} className="h-1.5 bg-muted" />
                </li>
              )
            })}
          </ul>
        </article>

        <article className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">Activity</h3>
            <span className="text-xs text-muted-foreground">Last 13 weeks</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">63</span> active days · best streak{" "}
            <span className="font-medium text-foreground">{learner.longestStreak}</span>
          </p>
          <div className="mt-5">
            <StudyHeatmap />
          </div>
        </article>
      </section>

      {/* Recommendations */}
      <section aria-labelledby="recs-heading" className="flex flex-col gap-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 id="recs-heading" className="text-xl font-semibold tracking-tight">
              Recommended for you
            </h2>
            <p className="text-sm text-muted-foreground">Hand-picked next steps based on your recent progress.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {recommendations.map((r) => {
            const Icon = r.icon
            return (
              <Link
                key={r.title}
                href={`/learn/${r.langSlug}/${r.topicSlug}`}
                className="gradient-border group flex h-full flex-col gap-3 rounded-2xl border border-border/60 bg-card/50 p-5 transition-colors hover:bg-card/80"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-background/40 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{r.language}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold leading-snug">{r.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{r.description}</p>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className={cn("rounded-full border px-2 py-0.5 font-medium", difficultyTone[r.difficulty])}>
                    {r.difficulty}
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" /> {r.minutes} min
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Achievements + Leaderboard preview */}
      <section className="grid gap-6 lg:grid-cols-3">
        <article className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">Recent achievements</h3>
            <Link
              href="/achievements"
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              View all <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {badges.slice(0, 6).map((b) => (
              <BadgeTile key={b.id} badge={b} compact />
            ))}
          </div>
        </article>

        <article className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">Leaderboard</h3>
            <Link
              href="/leaderboard"
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              Full board <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">This week, global</p>
          <ul className="mt-4 flex flex-col gap-1">
            {top.map((e) => (
              <li
                key={e.username}
                className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-muted/40"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 text-center text-sm font-semibold tabular-nums text-muted-foreground">
                    {e.rank}
                  </span>
                  <div>
                    <div className="text-sm font-medium">{e.name}</div>
                    <div className="text-xs text-muted-foreground">
                      Lv {e.level} · @{e.username}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Flame className="h-3.5 w-3.5 text-chart-4" />
                  {e.streak}
                </div>
              </li>
            ))}
            <li className="mt-2 flex items-center justify-between rounded-lg border border-primary/40 bg-primary/10 px-3 py-2">
              <div className="flex items-center gap-3">
                <span className="w-6 text-center text-sm font-semibold tabular-nums text-primary">
                  {learner.rank}
                </span>
                <div>
                  <div className="text-sm font-medium">You</div>
                  <div className="text-xs text-muted-foreground">
                    Lv {learner.level} · @{learner.username}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs">
                <Flame className="h-3.5 w-3.5 text-chart-4" />
                {learner.streak}
              </div>
            </li>
          </ul>
        </article>
      </section>

      {/* Activity log */}
      <section
        className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6"
        aria-labelledby="activity-heading"
      >
        <div className="flex items-center justify-between">
          <h3 id="activity-heading" className="text-base font-semibold">
            Recent activity
          </h3>
          <Link href="/profile" className="text-xs text-muted-foreground hover:text-foreground">
            Full history
          </Link>
        </div>
        <ul className="mt-4 flex flex-col">
          {recentActivity.map((a, idx) => {
            const Icon = a.icon
            return (
              <li
                key={idx}
                className="flex items-center justify-between gap-3 border-b border-border/40 py-3 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted/40 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">{a.title}: </span>
                      <Link href={a.href} className="font-medium hover:underline">
                        {a.item}
                      </Link>
                    </div>
                    <div className="text-xs text-muted-foreground">{a.when}</div>
                  </div>
                </div>
                <Link href={a.href} aria-label={`Open ${a.item}`} className="text-muted-foreground hover:text-foreground">
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      {/* Project ideas */}
      <ProjectSuggestions />

      {/* Community CTA */}
      <section className="gradient-border relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-primary/15 via-card/60 to-accent/15 p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl"
        />
        <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary">
              <Users className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">Learn faster with the community</h3>
              <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                Compare progress, join study rooms, and tackle weekly coding challenges with{" "}
                {learner.totalLearners.toLocaleString()} other learners.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" className="border-border/60 bg-background/40 hover:bg-background/70">
              <Link href="/leaderboard">View leaderboard</Link>
            </Button>
            <Button
              asChild
              className="bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-95"
            >
              <Link href="/challenges" className="gap-2">
                Open challenges <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Languages quick grid */}
      <section aria-labelledby="all-langs" className="flex flex-col gap-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 id="all-langs" className="text-xl font-semibold tracking-tight">
              All languages
            </h2>
            <p className="text-sm text-muted-foreground">Browse every track on CodeMentor AI.</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {LANGUAGES.map((lang) => {
            const prog = getLanguageProgress(lang.slug)
            return (
              <Link
                key={lang.slug}
                href={`/learn/${lang.slug}`}
                className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-3 transition-colors hover:bg-card/80"
              >
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br text-sm font-semibold text-primary-foreground",
                    lang.accent,
                  )}
                >
                  {lang.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium">{lang.name}</span>
                    <span className="text-xs text-muted-foreground">{prog.level}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <Progress value={prog.progress} className="h-1 bg-muted" />
                    <span className="text-[11px] tabular-nums text-muted-foreground">{prog.progress}%</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}

function MiniStat({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  accent: string
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/30 p-3">
      <span className={`flex h-9 w-9 items-center justify-center rounded-lg bg-muted/40 ${accent}`}>
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="text-sm font-semibold">{value}</div>
      </div>
    </div>
  )
}
