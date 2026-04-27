"use client"

import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  Bug,
  CheckCircle2,
  Clipboard,
  ClipboardCheck,
  Clock3,
  Code2,
  Copy,
  Eye,
  EyeOff,
  FileText,
  Hammer,
  Info,
  Layers,
  Lightbulb,
  ListChecks,
  Medal,
  MessageCircleQuestion,
  NotebookPen,
  Play,
  Share2,
  ShieldCheck,
  Sparkles,
  Trophy,
  Wrench,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CodeBlock } from "@/components/site/code-block"
import { cn } from "@/lib/utils"
import type {
  CodeSnippet,
  CommonMistake,
  Difficulty,
  LanguageMeta,
  Topic,
  TopicContent,
} from "@/lib/learn"
import { Textarea } from "@/components/ui/textarea"
import { useLessonProgress } from "@/hooks/use-lesson-progress"

type Props = {
  language: LanguageMeta
  topic: Topic
  content: TopicContent
  prev: Topic | null
  next: Topic | null
  topicIndex: number
  totalTopics: number
}

export function TopicView({ language, topic, content, prev, next, topicIndex, totalTopics }: Props) {
  const { done, setComplete } = useLessonProgress(language.slug, topic.slug)
  const [bookmarked, setBookmarked] = useState(false)
  const [showSolution, setShowSolution] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [revealed, setRevealed] = useState<Record<number, { hint: boolean; solution: boolean }>>({})
  const [shareCopied, setShareCopied] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)

  const heading = content.heading ?? `${language.name} ${topic.title}`
  const trackPct = Math.round(((topicIndex + (done ? 1 : 0)) / Math.max(1, totalTopics)) * 100)
  const xpReward = content.xpReward ?? 50

  // ---- ToC entries (only sections we actually render) ----
  const toc = useMemo(() => {
    const entries: { id: string; label: string }[] = [{ id: "intro", label: "Introduction" }]
    if (content.bullets?.length) entries.push({ id: "what-youll-learn", label: "What you'll learn" })
    if (content.code) entries.push({ id: "example", label: "Example" })
    if (content.examples?.length) entries.push({ id: "more-examples", label: "More examples" })
    if (content.commonMistakes?.length) entries.push({ id: "mistakes", label: "Common mistakes" })
    if (content.debuggingTips?.length) entries.push({ id: "debugging", label: "Debugging tips" })
    if (content.bestPractices?.length) entries.push({ id: "best-practices", label: "Best practices" })
    if (content.exercises?.length || content.practiceProblems?.length)
      entries.push({ id: "practice", label: "Practice" })
    if (content.miniProject) entries.push({ id: "mini-project", label: "Mini project" })
    if (content.interviewQuestions?.length) entries.push({ id: "interview", label: "Interview prep" })
    if (content.recap?.length) entries.push({ id: "recap", label: "Recap" })
    if (content.proTip) entries.push({ id: "pro-tip", label: "Pro tip" })
    entries.push({ id: "notes", label: "Your notes" })
    return entries
  }, [content])

  const [activeSection, setActiveSection] = useState<string>(toc[0]?.id ?? "intro")
  const articleRef = useRef<HTMLElement | null>(null)

  // ---- Scrollspy for the ToC + reading progress ----
  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement
      const total = doc.scrollHeight - doc.clientHeight
      const pct = total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0
      setScrollPct(pct)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const ids = toc.map((t) => t.id)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (a.intersectionRatio < b.intersectionRatio ? 1 : -1))[0]
        if (visible?.target.id) setActiveSection(visible.target.id)
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [toc])

  // ---- Keyboard prev / next via arrow keys (when no input is focused) ----
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null
      const tag = target?.tagName.toLowerCase()
      if (tag === "input" || tag === "textarea" || target?.isContentEditable) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === "ArrowRight" && next) {
        e.preventDefault()
        window.location.assign(`/learn/${language.slug}/${next.slug}`)
      } else if (e.key === "ArrowLeft" && prev) {
        e.preventDefault()
        window.location.assign(`/learn/${language.slug}/${prev.slug}`)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [language.slug, next, prev])

  async function copyShareLink() {
    if (typeof window === "undefined") return
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: heading, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setShareCopied(true)
      setTimeout(() => setShareCopied(false), 1800)
    } catch {
      /* user dismissed share — no-op */
    }
  }

  function toggleReveal(idx: number, key: "hint" | "solution") {
    setRevealed((r) => ({
      ...r,
      [idx]: { ...(r[idx] ?? { hint: false, solution: false }), [key]: !r[idx]?.[key] },
    }))
  }

  return (
    <div className="flex w-full gap-8">
      {/* Reading progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-16 z-20 h-0.5 bg-transparent"
      >
        <div
          className={cn("h-full bg-gradient-to-r transition-[width] duration-150", language.accent)}
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      <article ref={articleRef} className="flex w-full min-w-0 flex-col gap-10 px-4 py-8 md:px-8 md:py-10">
        {/* Heading row */}
        <header className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Badge variant="outline" className={cn("border", language.pill)}>
              {language.name}
            </Badge>
            <Badge variant="outline" className="border-border/60 text-muted-foreground">
              {topic.category}
            </Badge>
            <span className="flex items-center gap-1 text-muted-foreground">
              <Clock3 className="h-3 w-3" /> {topic.estMin} min read
            </span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">
              Lesson {topicIndex + 1} of {totalTopics}
            </span>
            <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-chart-4/30 bg-chart-4/10 px-2 py-0.5 text-[11px] font-medium text-chart-4">
              <Zap className="h-3 w-3" />
              +{xpReward} XP on complete
            </span>
          </div>

          <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">{heading}</h1>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{topic.short}</p>

          {/* Prerequisites */}
          {content.prerequisites && content.prerequisites.length > 0 && (
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-muted-foreground">Prerequisites:</span>
              {content.prerequisites.map((p) => (
                <span
                  key={p}
                  className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-card/40 px-2 py-0.5 text-muted-foreground"
                >
                  <ShieldCheck className="h-3 w-3 text-primary" />
                  {p}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <Button
              size="sm"
              onClick={() => setComplete(!done)}
              aria-pressed={done}
              className={cn(
                "gap-2 text-primary-foreground",
                done
                  ? "bg-emerald-500 hover:bg-emerald-500/90"
                  : `bg-gradient-to-br ${language.accent} hover:opacity-95`,
              )}
            >
              <CheckCircle2 className="h-4 w-4" />
              {done ? `Completed (+${xpReward} XP)` : "Mark as completed"}
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="gap-2"
              onClick={() => setBookmarked((b) => !b)}
              aria-pressed={bookmarked}
            >
              <BookmarkPlus className={cn("h-4 w-4", bookmarked && "fill-primary text-primary")} />
              {bookmarked ? "Saved" : "Bookmark"}
            </Button>
            <Button size="sm" variant="ghost" className="gap-2" onClick={copyShareLink}>
              {shareCopied ? (
                <>
                  <ClipboardCheck className="h-4 w-4 text-emerald-400" />
                  Link copied
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" />
                  Share
                </>
              )}
            </Button>
            <Button asChild size="sm" variant="ghost" className="gap-2">
              <a href="#notes">
                <NotebookPen className="h-4 w-4" /> My notes
              </a>
            </Button>
          </div>

          {/* Track progress */}
          <div className="mt-2">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{language.name} track progress</span>
              <span className="font-medium tabular-nums">{trackPct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={cn("h-full rounded-full bg-gradient-to-r transition-[width] duration-500", language.accent)}
                style={{ width: `${trackPct}%` }}
              />
            </div>
          </div>
        </header>

        {/* Intro paragraphs */}
        <section
          id="intro"
          className="scroll-mt-24 flex flex-col gap-4 text-pretty leading-relaxed text-foreground/90"
          aria-labelledby="intro-heading"
        >
          <h2 id="intro-heading" className="sr-only">
            Introduction
          </h2>
          {content.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>

        {/* Bullets */}
        {content.bullets && content.bullets.length > 0 && (
          <section
            id="what-youll-learn"
            aria-labelledby="learn-list"
            className="gradient-border scroll-mt-24 rounded-2xl border border-border/60 bg-card/40 p-6"
          >
            <h2 id="learn-list" className="flex items-center gap-2 text-sm font-medium">
              <Sparkles className="h-4 w-4 text-primary" /> What you&apos;ll learn
            </h2>
            <ul className="mt-3 grid gap-2.5 md:grid-cols-2">
              {content.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Primary code example */}
        {content.code && (
          <section id="example" className="scroll-mt-24 flex flex-col gap-3" aria-labelledby="example-code">
            <div className="flex items-center justify-between gap-3">
              <h2 id="example-code" className="flex items-center gap-2 text-lg font-semibold">
                <Code2 className="h-4 w-4 text-primary" /> Example
              </h2>
              <div className="flex items-center gap-1.5">
                <Button asChild size="sm" variant="ghost" className="gap-1.5">
                  <Link href="/editor">
                    <Play className="h-3.5 w-3.5" /> Run in editor
                  </Link>
                </Button>
                <CopySnippetButton snippet={content.code} />
              </div>
            </div>
            <CodeBlock code={content.code.code} language={content.code.language} filename={content.code.filename} />
          </section>
        )}

        {/* More examples */}
        {content.examples && content.examples.length > 0 && (
          <section
            id="more-examples"
            className="scroll-mt-24 flex flex-col gap-4"
            aria-labelledby="more-examples-heading"
          >
            <h2 id="more-examples-heading" className="flex items-center gap-2 text-lg font-semibold">
              <Layers className="h-4 w-4 text-primary" /> More examples
            </h2>
            <div className="flex flex-col gap-4">
              {content.examples.map((ex, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <div className="flex items-center justify-end">
                    <CopySnippetButton snippet={ex} />
                  </div>
                  <CodeBlock code={ex.code} language={ex.language} filename={ex.filename} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Inline notes */}
        {content.notes && content.notes.length > 0 && (
          <section className="flex flex-col gap-3" aria-label="Inline tips">
            {content.notes.map((n, i) => (
              <Callout key={i} kind={n.kind}>
                {n.text}
              </Callout>
            ))}
          </section>
        )}

        {/* Common mistakes */}
        {content.commonMistakes && content.commonMistakes.length > 0 && (
          <section
            id="mistakes"
            className="scroll-mt-24 flex flex-col gap-3"
            aria-labelledby="mistakes-heading"
          >
            <h2 id="mistakes-heading" className="flex items-center gap-2 text-lg font-semibold">
              <AlertTriangle className="h-4 w-4 text-amber-400" /> Common mistakes
            </h2>
            <ul className="flex flex-col gap-3">
              {content.commonMistakes.map((m, i) => (
                <MistakeRow key={i} mistake={m} />
              ))}
            </ul>
          </section>
        )}

        {/* Debugging tips */}
        {content.debuggingTips && content.debuggingTips.length > 0 && (
          <section
            id="debugging"
            className="scroll-mt-24 flex flex-col gap-3 rounded-2xl border border-border/60 bg-card/40 p-6"
            aria-labelledby="debugging-heading"
          >
            <h2 id="debugging-heading" className="flex items-center gap-2 text-base font-semibold">
              <Bug className="h-4 w-4 text-rose-400" /> Debugging tips
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              {content.debuggingTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400/80" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Best practices */}
        {content.bestPractices && content.bestPractices.length > 0 && (
          <section
            id="best-practices"
            className="scroll-mt-24 flex flex-col gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6"
            aria-labelledby="best-practices-heading"
          >
            <h2 id="best-practices-heading" className="flex items-center gap-2 text-base font-semibold">
              <Medal className="h-4 w-4 text-emerald-400" /> Best practices
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-foreground/85">
              {content.bestPractices.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Practice (exercises + practice problems) */}
        {(content.exercises?.length || content.practiceProblems?.length) ? (
          <section
            id="practice"
            className="scroll-mt-24 flex flex-col gap-4"
            aria-labelledby="practice-heading"
          >
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-primary">Practice</span>
              <h2
                id="practice-heading"
                className="mt-1 flex items-center gap-2 text-balance text-2xl font-semibold tracking-tight"
              >
                <ListChecks className="h-5 w-5 text-primary" /> Try these problems
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Real practice beats reading. Open your editor and attempt one before peeking.
              </p>
            </div>

            {content.exercises && content.exercises.length > 0 && (
              <ol className="grid gap-3 md:grid-cols-2">
                {content.exercises.map((ex, i) => (
                  <li key={i} className="flex flex-col gap-2 rounded-2xl border border-border/60 bg-card/40 p-5">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-xs font-semibold text-primary-foreground",
                          language.accent,
                        )}
                      >
                        {i + 1}
                      </span>
                      <h3 className="text-sm font-semibold">Quick warm-up {i + 1}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{ex}</p>
                  </li>
                ))}
              </ol>
            )}

            {content.practiceProblems && content.practiceProblems.length > 0 && (
              <ol className="flex flex-col gap-3">
                {content.practiceProblems.map((p, i) => {
                  const r = revealed[i] ?? { hint: false, solution: false }
                  return (
                    <li key={i} className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-card/30 p-5">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm leading-relaxed text-foreground/90">
                          <span className="mr-2 inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-primary/15 px-1.5 text-[11px] font-semibold text-primary">
                            {i + 1}
                          </span>
                          {p.question}
                        </p>
                        {p.difficulty && <DifficultyChip level={p.difficulty} />}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {p.hint && (
                          <Button size="sm" variant="outline" className="gap-2" onClick={() => toggleReveal(i, "hint")}>
                            {r.hint ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                            {r.hint ? "Hide hint" : "Show hint"}
                          </Button>
                        )}
                        {p.solution && (
                          <Button size="sm" variant="outline" className="gap-2" onClick={() => toggleReveal(i, "solution")}>
                            {r.solution ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                            {r.solution ? "Hide solution" : "Reveal solution"}
                          </Button>
                        )}
                      </div>
                      {r.hint && p.hint && <Callout kind="tip">{p.hint}</Callout>}
                      {r.solution && p.solution && (
                        <CodeBlock code={p.solution} language={inferSolutionLanguage(language)} />
                      )}
                    </li>
                  )
                })}
              </ol>
            )}

            {/* Generic hint / solution shortcut for the legacy single-snippet flow */}
            {content.code && content.exercises && content.exercises.length > 0 && !content.practiceProblems?.length && (
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline" className="gap-2" onClick={() => setShowHint((s) => !s)}>
                  {showHint ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showHint ? "Hide hint" : "Show hint"}
                </Button>
                <Button size="sm" variant="outline" className="gap-2" onClick={() => setShowSolution((s) => !s)}>
                  {showSolution ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showSolution ? "Hide solution" : "Reveal solution"}
                </Button>
              </div>
            )}
            {showHint && (
              <Callout kind="tip">
                Break the problem into the smallest piece you can write. If you can&apos;t do all of it, do the first
                line. Then the next. Momentum unsticks you.
              </Callout>
            )}
            {showSolution && content.code && (
              <CodeBlock
                code={content.code.code}
                language={content.code.language}
                filename={`solution${language.fileExt}`}
              />
            )}
          </section>
        ) : null}

        {/* Mini project */}
        {content.miniProject && (
          <section
            id="mini-project"
            className="scroll-mt-24 flex flex-col gap-4 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card/40 to-accent/10 p-6"
            aria-labelledby="mini-project-heading"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Hammer className="h-4 w-4" />
              </span>
              <div>
                <span className="text-[11px] font-medium uppercase tracking-wider text-primary">Mini project</span>
                <h2 id="mini-project-heading" className="text-balance text-xl font-semibold tracking-tight">
                  {content.miniProject.title}
                </h2>
              </div>
            </div>
            <p className="text-pretty text-sm leading-relaxed text-foreground/90">{content.miniProject.brief}</p>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Checklist</p>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {content.miniProject.checklist.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-foreground/85">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            {content.miniProject.starter && (
              <CodeBlock
                code={content.miniProject.starter.code}
                language={content.miniProject.starter.language}
                filename={content.miniProject.starter.filename}
              />
            )}
            <Button asChild size="sm" className="gap-2 self-start">
              <Link href="/editor">
                <Play className="h-3.5 w-3.5" />
                Open in editor
              </Link>
            </Button>
          </section>
        )}

        {/* Interview prep */}
        {content.interviewQuestions && content.interviewQuestions.length > 0 && (
          <section
            id="interview"
            className="scroll-mt-24 flex flex-col gap-3"
            aria-labelledby="interview-heading"
          >
            <h2 id="interview-heading" className="flex items-center gap-2 text-lg font-semibold">
              <MessageCircleQuestion className="h-4 w-4 text-primary" /> Interview prep
            </h2>
            <ul className="flex flex-col gap-2.5">
              {content.interviewQuestions.map((qa, i) => (
                <li key={i} className="rounded-xl border border-border/60 bg-card/30 p-4">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-sm font-medium">
                      <span className="flex items-start gap-2">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary/15 text-[11px] font-semibold text-primary">
                          Q
                        </span>
                        {qa.q}
                      </span>
                      <span className="mt-0.5 text-xs text-muted-foreground transition-transform group-open:rotate-90">
                        ▶
                      </span>
                    </summary>
                    <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-foreground/85">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-500/15 text-[11px] font-semibold text-emerald-300">
                        A
                      </span>
                      {qa.a}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Recap */}
        {content.recap && content.recap.length > 0 && (
          <section
            id="recap"
            className="scroll-mt-24 flex flex-col gap-3 rounded-2xl border border-border/60 bg-card/40 p-6"
            aria-labelledby="recap-heading"
          >
            <h2 id="recap-heading" className="flex items-center gap-2 text-base font-semibold">
              <FileText className="h-4 w-4 text-primary" /> Recap
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-foreground/85">
              {content.recap.map((r, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Pro tip */}
        {content.proTip && (
          <section
            id="pro-tip"
            className="scroll-mt-24 flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-6"
            aria-labelledby="pro-tip-heading"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/15 text-amber-300">
              <Trophy className="h-4 w-4" />
            </span>
            <div>
              <h2 id="pro-tip-heading" className="text-sm font-semibold text-amber-200">
                Pro tip
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-foreground/90">{content.proTip}</p>
            </div>
          </section>
        )}

        {/* Notes editor */}
        <section
          id="notes"
          className="flex scroll-mt-24 flex-col gap-3 rounded-2xl border border-border/60 bg-card/30 p-5"
          aria-labelledby="notes-heading"
        >
          <div className="flex items-center justify-between">
            <h2 id="notes-heading" className="flex items-center gap-2 text-sm font-medium">
              <NotebookPen className="h-4 w-4 text-primary" /> Your notes
            </h2>
            <span className="text-xs text-muted-foreground">Saved on this device</span>
          </div>
          <Textarea
            placeholder={`Jot down anything you want to remember about ${language.name} ${topic.title.toLowerCase()}…`}
            rows={4}
            className="resize-none bg-background/40"
          />
        </section>

        {/* Prev / Next */}
        <nav
          className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          aria-label="Lesson navigation"
        >
          {prev ? (
            <Button asChild variant="outline" size="lg" className="justify-between gap-3 sm:w-auto">
              <Link href={`/learn/${language.slug}/${prev.slug}`}>
                <ArrowLeft className="h-4 w-4" />
                <span className="flex flex-col items-start text-left">
                  <span className="text-[11px] uppercase tracking-wider text-muted-foreground">Previous (←)</span>
                  <span className="text-sm font-medium">
                    {language.name} {prev.title}
                  </span>
                </span>
              </Link>
            </Button>
          ) : (
            <span />
          )}
          {next ? (
            <Button
              asChild
              size="lg"
              className={cn("justify-between gap-3 sm:w-auto bg-gradient-to-br text-primary-foreground", language.accent)}
            >
              <Link href={`/learn/${language.slug}/${next.slug}`}>
                <span className="flex flex-col items-start text-left">
                  <span className="text-[11px] uppercase tracking-wider opacity-90">Next (→)</span>
                  <span className="text-sm font-medium">
                    {language.name} {next.title}
                  </span>
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          ) : (
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link href={`/learn/${language.slug}`}>Back to {language.name} home</Link>
            </Button>
          )}
        </nav>
      </article>

      {/* Right-side ToC (desktop only) */}
      <aside
        aria-label="On this page"
        className="sticky top-24 hidden h-[calc(100dvh-7rem)] w-56 shrink-0 flex-col gap-3 overflow-y-auto py-8 pr-4 xl:flex"
      >
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">On this page</p>
        <ul className="flex flex-col gap-1 border-l border-border/60 pl-3">
          {toc.map((t) => {
            const active = t.id === activeSection
            return (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  className={cn(
                    "block py-1 text-xs leading-relaxed transition-colors",
                    active ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                  aria-current={active ? "true" : undefined}
                >
                  {active && <span className="mr-1.5 text-primary">›</span>}
                  {t.label}
                </a>
              </li>
            )
          })}
        </ul>
        <div className="mt-2 rounded-lg border border-border/60 bg-card/40 p-3 text-[11px] text-muted-foreground">
          <p className="font-medium text-foreground">Keyboard nav</p>
          <p className="mt-1 leading-relaxed">
            Use <kbd className="rounded bg-muted px-1 py-0.5 font-mono text-[10px]">←</kbd> and{" "}
            <kbd className="rounded bg-muted px-1 py-0.5 font-mono text-[10px]">→</kbd> to move between lessons.
          </p>
        </div>
      </aside>
    </div>
  )
}

function Callout({
  kind,
  children,
}: {
  kind: "tip" | "warn" | "note"
  children: React.ReactNode
}) {
  const Icon = kind === "warn" ? AlertTriangle : kind === "tip" ? Lightbulb : Info
  const styles =
    kind === "warn"
      ? "border-amber-500/30 bg-amber-500/10 text-amber-100"
      : kind === "tip"
      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-100"
      : "border-sky-500/30 bg-sky-500/10 text-sky-100"

  return (
    <div className={cn("flex items-start gap-3 rounded-xl border p-4", styles)}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <p className="text-sm leading-relaxed">{children}</p>
    </div>
  )
}

function MistakeRow({ mistake }: { mistake: CommonMistake }) {
  return (
    <li className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
      <p className="flex items-start gap-2 text-sm font-medium text-amber-100">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
        {mistake.title}
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{mistake.body}</p>
      {mistake.fix && (
        <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-emerald-200">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <span className="font-medium">Fix:</span> {mistake.fix}
          </span>
        </p>
      )}
    </li>
  )
}

function DifficultyChip({ level }: { level: Difficulty }) {
  const tone =
    level === "Easy"
      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
      : level === "Medium"
      ? "border-amber-500/30 bg-amber-500/10 text-amber-200"
      : "border-rose-500/30 bg-rose-500/10 text-rose-200"
  return (
    <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium", tone)}>{level}</span>
  )
}

function CopySnippetButton({ snippet }: { snippet: CodeSnippet }) {
  const [copied, setCopied] = useState(false)
  async function handleCopy() {
    if (typeof window === "undefined") return
    try {
      await navigator.clipboard.writeText(snippet.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* no-op */
    }
  }
  return (
    <Button size="sm" variant="ghost" className="gap-1.5" onClick={handleCopy}>
      {copied ? <ClipboardCheck className="h-3.5 w-3.5 text-emerald-400" /> : <Clipboard className="h-3.5 w-3.5" />}
      {copied ? "Copied" : "Copy"}
    </Button>
  )
}

function inferSolutionLanguage(lang: LanguageMeta): string {
  // Map language slug to a CodeBlock-friendly token. Falls back to slug.
  const map: Record<string, string> = {
    cpp: "cpp",
    python: "python",
    javascript: "javascript",
    typescript: "typescript",
    java: "java",
    rust: "rust",
    go: "go",
    sql: "sql",
    bash: "bash",
    nodejs: "javascript",
    react: "tsx",
  }
  return map[lang.slug] ?? lang.slug
}
