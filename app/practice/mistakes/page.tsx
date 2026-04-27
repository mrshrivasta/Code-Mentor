import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, RefreshCw, Sparkles, X } from "lucide-react"
import { PageHeader } from "@/components/site/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { mistakes } from "@/lib/practice-data"

export const metadata: Metadata = {
  title: "Mistake tracker",
  description: "Review every question you got wrong, with the correct answer and explanation.",
}

export default function MistakesPage() {
  return (
    <div className="container max-w-5xl py-8">
      <PageHeader
        eyebrow="Practice / Mistakes"
        title="Mistake tracker"
        description="Every wrong answer becomes a focused micro-lesson. Mark them resolved as you fix them."
        breadcrumbs={[{ href: "/practice", label: "Practice" }, { label: "Mistakes" }]}
      >
        <Button asChild size="sm" variant="outline" className="gap-2 bg-transparent">
          <Link href="/practice/revision">
            <RefreshCw className="h-4 w-4" />
            Revise these
          </Link>
        </Button>
      </PageHeader>

      {mistakes.length === 0 ? (
        <Empty className="mt-8 border border-border bg-card">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Sparkles className="h-6 w-6" />
            </EmptyMedia>
            <EmptyTitle>No mistakes — yet</EmptyTitle>
            <EmptyDescription>
              You&apos;re flying. Mistakes show up here so you can learn from them quickly.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button asChild>
              <Link href="/practice/quiz">Try a quick quiz</Link>
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <ul className="grid gap-4 pt-8">
          {mistakes.map((m) => (
            <Card key={m.id}>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary">{m.language}</Badge>
                      <span className="text-xs text-muted-foreground">{m.topic}</span>
                      <span className="text-xs text-muted-foreground">· {m.attemptedAt}</span>
                    </div>
                    <CardTitle className="text-base">{m.question}</CardTitle>
                    <CardDescription>
                      {m.attempts} attempt{m.attempts === 1 ? "" : "s"} so far
                    </CardDescription>
                  </div>
                  <Button asChild variant="outline" size="sm" className="bg-transparent">
                    <Link href={`/learn/${m.langSlug}/${m.topicSlug}`} className="gap-1">
                      Lesson
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-2">
                <AnswerRow tone="wrong" label="Your answer" text={m.yourAnswer} />
                <AnswerRow tone="right" label="Correct answer" text={m.correctAnswer} />
                <div className="md:col-span-2">
                  <p className="rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm leading-relaxed">
                    <span className="mr-2 inline-flex items-center gap-1 text-primary">
                      <Sparkles className="h-3.5 w-3.5" /> Explanation
                    </span>
                    {m.explanation}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 md:col-span-2">
                  <Button size="sm" variant="default">
                    Mark as resolved
                  </Button>
                  <Button size="sm" variant="outline" className="bg-transparent">
                    Add to revision
                  </Button>
                  <Button size="sm" variant="ghost" className="text-muted-foreground">
                    Try again
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </ul>
      )}
    </div>
  )
}

function AnswerRow({ tone, label, text }: { tone: "wrong" | "right"; label: string; text: string }) {
  const styles =
    tone === "wrong"
      ? "border-destructive/30 bg-destructive/5"
      : "border-emerald-500/30 bg-emerald-500/5"
  const Icon = tone === "wrong" ? X : Sparkles
  const iconColor = tone === "wrong" ? "text-destructive" : "text-emerald-400"
  return (
    <div className={`rounded-lg border ${styles} p-3`}>
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <Icon className={`h-3.5 w-3.5 ${iconColor}`} />
        <span className={tone === "wrong" ? "text-destructive" : "text-emerald-400"}>{label}</span>
      </div>
      <p className="mt-1 text-sm leading-relaxed">{text}</p>
    </div>
  )
}

