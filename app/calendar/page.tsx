import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/site/page-header"
import { StudyHeatmap } from "@/components/site/study-heatmap"
import { learner, studyHeatmap } from "@/lib/learner-data"
import { Calendar as CalendarIcon, Clock, Flame, Plus, Target } from "lucide-react"

const events = [
  {
    day: "Today",
    items: [
      { time: "09:00", title: "Morning Python practice", duration: "30 min", tag: "Python" },
      { time: "13:00", title: "Code review session", duration: "45 min", tag: "Code Review" },
      { time: "20:00", title: "Daily challenge", duration: "20 min", tag: "Challenge" },
    ],
  },
  {
    day: "Tomorrow",
    items: [
      { time: "08:30", title: "TypeScript fundamentals", duration: "45 min", tag: "TypeScript" },
      { time: "19:00", title: "Build a REST API project", duration: "1 hr", tag: "Project" },
    ],
  },
  {
    day: "Saturday",
    items: [
      { time: "10:00", title: "Weekend deep dive: React Hooks", duration: "2 hr", tag: "React" },
      { time: "14:00", title: "Mock interview", duration: "1 hr", tag: "Interview" },
    ],
  },
]

const upcomingMilestones = [
  { title: "Reach 30-day streak", date: "in 5 days", progress: 83 },
  { title: "Complete Python track", date: "in 2 weeks", progress: 86 },
  { title: "Earn 10,000 XP", date: "in 3 weeks", progress: 78 },
]

export default function CalendarPage() {
  const completedDays = studyHeatmap.filter((d) => d.minutes > 0).length

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Calendar"
        title="Plan your learning week."
        description="Block time, build streaks, and stay accountable to your goals."
      >
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New event
        </Button>
      </PageHeader>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-primary/15 p-2 text-primary">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Current streak</p>
              <p className="text-2xl font-bold">{learner.streak} days</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-primary/15 p-2 text-primary">
              <CalendarIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Active days (90d)</p>
              <p className="text-2xl font-bold">{completedDays}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-primary/15 p-2 text-primary">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Longest streak</p>
              <p className="text-2xl font-bold">{learner.longestStreak} days</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming sessions</CardTitle>
            <p className="text-sm text-muted-foreground">Your scheduled study blocks for the next few days.</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {events.map((group) => (
              <div key={group.day}>
                <h3 className="mb-3 text-sm font-semibold text-muted-foreground">{group.day}</h3>
                <div className="space-y-2">
                  {group.items.map((event) => (
                    <div
                      key={event.time + event.title}
                      className="flex items-center gap-4 rounded-lg border border-border/60 bg-muted/40 p-3 transition-colors hover:border-primary/40"
                    >
                      <div className="w-16 text-sm font-mono text-muted-foreground">{event.time}</div>
                      <div className="flex-1">
                        <p className="font-medium">{event.title}</p>
                        <p className="text-xs text-muted-foreground">{event.duration}</p>
                      </div>
                      <Badge variant="secondary">{event.tag}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                Suggested focus
              </CardTitle>
              <p className="text-sm text-muted-foreground">Today's recommended deep-work block.</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-lg border border-primary/30 bg-primary/10 p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-primary">9:00 - 10:00</p>
                <p className="mt-1 text-base font-semibold">Async/await deep-dive</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  You're 80% through the JavaScript track — push through and ship a streak day.
                </p>
              </div>
              <Button variant="outline" className="w-full bg-transparent">
                Start session
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Milestones</CardTitle>
              <p className="text-sm text-muted-foreground">Goals coming up soon.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingMilestones.map((m) => (
                <div key={m.title} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{m.title}</span>
                    <span className="text-xs text-muted-foreground">{m.date}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${m.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activity heatmap</CardTitle>
          <p className="text-sm text-muted-foreground">The last 13 weeks of practice.</p>
        </CardHeader>
        <CardContent>
          <StudyHeatmap />
        </CardContent>
      </Card>
    </div>
  )
}
