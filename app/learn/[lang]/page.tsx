import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import {
  LANGUAGES,
  TOPICS,
  getLanguage,
  getRelatedLanguages,
  topicsByCategory,
} from "@/lib/learn"
import { LearnShell } from "@/components/learn/learn-shell"
import { PageBreadcrumb } from "@/components/site/page-breadcrumb"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, BookOpen, Clock3, GraduationCap, Sparkles, Trophy } from "lucide-react"
import { cn } from "@/lib/utils"

type Params = { lang: string }

export async function generateStaticParams() {
  return LANGUAGES.map((l) => ({ lang: l.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang } = await params
  const l = getLanguage(lang)
  if (!l) return { title: "Learn · CodeMentor AI" }
  return {
    title: `Learn ${l.name} · CodeMentor AI`,
    description: l.description,
  }
}

export default async function LanguageHome({ params }: { params: Promise<Params> }) {
  const { lang } = await params
  const language = getLanguage(lang)
  if (!language) notFound()

  const groups = topicsByCategory()
  const related = getRelatedLanguages(lang, 3)
  const startTopic = TOPICS[0]

  return (
    <LearnShell language={language}>
      <div className="flex flex-col gap-12 px-4 py-8 md:px-8 md:py-10">
        <PageBreadcrumb items={[{ label: "Learn", href: "/dashboard" }, { label: language.name }]} />

        {/* Hero */}
        <section
          aria-labelledby="lang-hero"
          className="gradient-border relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-6 md:p-10"
        >
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br opacity-30 blur-3xl",
              language.accent,
            )}
          />
          <div className="relative grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20",
                    language.accent,
                  )}
                >
                  {language.icon}
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-medium uppercase tracking-wider text-primary">
                    {language.level} · {language.hours}h track
                  </span>
                  <h1 id="lang-hero" className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
                    Learn {language.name}
                  </h1>
                </div>
              </div>
              <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                {language.description}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <Button
                  asChild
                  size="lg"
                  className={cn("gap-2 bg-gradient-to-br text-primary-foreground hover:opacity-95", language.accent)}
                >
                  <Link href={`/learn/${language.slug}/${startTopic.slug}`}>
                    Start {language.name} <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="gap-2">
                  <Link href="/dashboard">
                    <GraduationCap className="h-4 w-4" /> View dashboard
                  </Link>
                </Button>
              </div>
            </div>

            <aside className="flex flex-col gap-3 rounded-xl border border-border/60 bg-background/40 p-5">
              <h2 className="flex items-center gap-2 text-sm font-medium">
                <Sparkles className="h-4 w-4 text-primary" /> Track at a glance
              </h2>
              <Stat label="Lessons" value={`${TOPICS.length}`} />
              <Stat label="Time" value={`~${language.hours} hrs`} />
              <Stat label="Level" value={language.level} />
              <Stat label="File" value={language.fileExt} />
              <div className="mt-2 grid gap-2">
                {language.popular && (
                  <Badge variant="outline" className={cn("w-fit border", language.pill)}>
                    Most popular
                  </Badge>
                )}
                {language.new && (
                  <Badge variant="outline" className="w-fit border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                    New track
                  </Badge>
                )}
              </div>
            </aside>
          </div>
        </section>

        {/* Career insights */}
        <section aria-labelledby="careers" className="flex flex-col gap-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-primary">Career insights</span>
              <h2 id="careers" className="mt-1 text-balance text-2xl font-semibold tracking-tight">
                Where {language.name} can take you
              </h2>
            </div>
            <Button asChild variant="ghost" size="sm" className="gap-1.5">
              <Link href="/career">
                Explore all roles <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {language.careers.map((role) => (
              <article
                key={role.title}
                className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-card/40 p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold">{role.title}</h3>
                  <Badge variant="outline" className={cn("border", language.pill)}>
                    {role.match}% match
                  </Badge>
                </div>
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[11px] uppercase tracking-wider">
                    <span className="text-muted-foreground">Required skills</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {role.required.map((s) => (
                      <Badge
                        key={s}
                        variant="outline"
                        className={cn(
                          "border-border/60 text-xs",
                          role.missing?.includes(s)
                            ? "text-muted-foreground"
                            : "border-emerald-500/30 bg-emerald-500/10 text-emerald-200",
                        )}
                      >
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>
                {role.tip && <p className="text-xs leading-relaxed text-muted-foreground">{role.tip}</p>}
              </article>
            ))}
          </div>
        </section>

        {/* Topic categories */}
        <section aria-labelledby="topics" className="flex flex-col gap-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-primary">Curriculum</span>
              <h2 id="topics" className="mt-1 text-balance text-2xl font-semibold tracking-tight">
                The {language.name} learning path
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {TOPICS.length} structured lessons. Roughly {language.hours} hours total.
              </p>
            </div>
          </div>

          <div className="grid gap-6">
            {groups.map((group) => (
              <div key={group.category} className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-sm font-semibold">{group.category}</h3>
                  <span className="h-px flex-1 bg-border/60" />
                  <span className="text-xs text-muted-foreground">{group.topics.length} lessons</span>
                </div>
                <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.topics.map((t, i) => (
                    <li key={t.slug}>
                      <Link
                        href={`/learn/${language.slug}/${t.slug}`}
                        className="group flex h-full flex-col gap-2 rounded-2xl border border-border/60 bg-card/40 p-4 transition-colors hover:border-border hover:bg-card/60"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs uppercase tracking-wider text-muted-foreground">
                            Lesson {TOPICS.findIndex((x) => x.slug === t.slug) + 1}
                          </span>
                          <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                            <Clock3 className="h-3 w-3" /> {t.estMin} min
                          </span>
                        </div>
                        <h4 className="text-sm font-semibold">
                          {language.name} {t.title}
                        </h4>
                        <p className="text-xs leading-relaxed text-muted-foreground">{t.short}</p>
                        <span className="mt-auto flex items-center gap-1 pt-2 text-xs font-medium text-primary">
                          Open lesson{" "}
                          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section aria-labelledby="related" className="flex flex-col gap-4">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-primary">Recommended next</span>
              <h2 id="related" className="mt-1 text-balance text-2xl font-semibold tracking-tight">
                What to learn after {language.name}
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/learn/${r.slug}`}
                  className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-card/40 p-4 transition-colors hover:border-border hover:bg-card/60"
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br text-sm font-semibold text-primary-foreground",
                      r.accent,
                    )}
                  >
                    {r.icon}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm font-semibold">{r.name}</span>
                    <span className="truncate text-xs text-muted-foreground">{r.tagline}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="gradient-border relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-8">
          <div
            aria-hidden
            className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br opacity-10", language.accent)}
          />
          <div className="relative flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-balance text-xl font-semibold tracking-tight md:text-2xl">
                  Earn the {language.name} Beginner badge
                </h2>
                <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                  Complete the first {Math.min(8, TOPICS.length)} lessons in this track to unlock your first badge and
                  +200 XP.
                </p>
              </div>
            </div>
            <Button
              asChild
              size="lg"
              className={cn("gap-2 bg-gradient-to-br text-primary-foreground hover:opacity-95", language.accent)}
            >
              <Link href={`/learn/${language.slug}/${startTopic.slug}`}>
                <BookOpen className="h-4 w-4" /> Start the first lesson
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </LearnShell>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  )
}
