import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Brain, Repeat, Target, Zap } from "lucide-react"
import { PageHeader } from "@/components/site/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { weakTopics } from "@/lib/practice-data"

export const metadata: Metadata = {
  title: "Weak topics",
  description: "Topics where your accuracy is below target — surfaced so you can shore them up.",
}

function tone(accuracy: number) {
  if (accuracy < 55) return { label: "Critical", color: "text-destructive", chip: "bg-destructive/15 text-destructive" }
  if (accuracy < 70) return { label: "Needs work", color: "text-amber-400", chip: "bg-amber-500/15 text-amber-300" }
  return { label: "Almost there", color: "text-emerald-400", chip: "bg-emerald-500/15 text-emerald-300" }
}

export default function WeakTopicsPage() {
  return (
    <div className="container max-w-5xl py-8">
      <PageHeader
        eyebrow="Practice / Weak topics"
        title="Weak topics, surfaced"
        description="We highlight topics where your accuracy dips so you can target them with focused practice."
        breadcrumbs={[{ href: "/practice", label: "Practice" }, { label: "Weak topics" }]}
      >
        <Button asChild size="sm" className="gap-2">
          <Link href="/practice/quiz">
            <Brain className="h-4 w-4" />
            Quiz weak topics
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-4 pt-8">
        {weakTopics.map((w) => {
          const t = tone(w.accuracy)
          return (
            <Card key={w.id}>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary">{w.language}</Badge>
                      <Badge className={t.chip}>{t.label}</Badge>
                      <span className="text-xs text-muted-foreground">Last seen {w.lastSeen}</span>
                    </div>
                    <CardTitle className="text-base">
                      <Target className="mr-2 inline h-4 w-4 text-primary" />
                      {w.topic}
                    </CardTitle>
                    <CardDescription>{w.recommendation}</CardDescription>
                  </div>
                  <div className="text-right">
                    <p className={`text-2xl font-semibold ${t.color}`}>{w.accuracy}%</p>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">accuracy</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Goal: 85%</span>
                    <span>{w.attempts} attempts</span>
                  </div>
                  <Progress value={w.accuracy} className="h-2" />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button asChild size="sm" className="gap-1">
                    <Link href={`/learn/${w.langSlug}/${w.topicSlug}`}>
                      Open lesson
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="bg-transparent">
                    <Link href="/practice/revision" className="gap-1">
                      <Repeat className="h-3.5 w-3.5" />
                      Revise
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="bg-transparent">
                    <Link href="/practice/speed" className="gap-1">
                      <Zap className="h-3.5 w-3.5" />
                      Speed drill
                    </Link>
                  </Button>
                  <Button size="sm" variant="ghost" className="text-muted-foreground">
                    Snooze 1 day
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
