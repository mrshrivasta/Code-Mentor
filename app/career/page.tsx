import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  CircleDashed,
  Compass,
  Database,
  LineChart,
  Rocket,
  Sparkles,
  Wrench,
} from "lucide-react"
import { PageHeader } from "@/components/site/page-header"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { LANGUAGES } from "@/lib/learn"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Career insights",
  description:
    "See which career roles you're closest to, what skills are missing, and the fastest path to job-ready.",
}

const careerPaths = [
  {
    slug: "frontend",
    title: "Frontend Developer",
    blurb: "Build the interfaces millions of people use every day. Combines design sensibility with code.",
    icon: Sparkles,
    accent: "from-chart-1/20 to-chart-2/10 border-chart-1/40",
    salary: "$85k – $145k",
    demand: "Very high",
    languages: ["html", "javascript", "typescript", "react"],
    weeks: 16,
    match: 62,
  },
  {
    slug: "backend",
    title: "Backend Developer",
    blurb: "Design APIs, manage data, and make systems scale. The engine room of every modern app.",
    icon: Database,
    accent: "from-chart-3/20 to-chart-1/10 border-chart-3/40",
    salary: "$95k – $160k",
    demand: "Very high",
    languages: ["python", "javascript", "sql", "nodejs"],
    weeks: 18,
    match: 55,
  },
  {
    slug: "fullstack",
    title: "Full-Stack Developer",
    blurb: "Move freely between frontend and backend. The shape of a modern small-team engineer.",
    icon: Rocket,
    accent: "from-chart-2/20 to-chart-1/10 border-chart-2/40",
    salary: "$95k – $165k",
    demand: "High",
    languages: ["javascript", "typescript", "react", "nodejs", "sql"],
    weeks: 22,
    match: 50,
  },
  {
    slug: "data",
    title: "Data Analyst",
    blurb: "Turn raw numbers into clear stories. SQL plus a little Python goes a long way.",
    icon: LineChart,
    accent: "from-chart-4/20 to-chart-2/10 border-chart-4/40",
    salary: "$70k – $120k",
    demand: "High",
    languages: ["python", "sql"],
    weeks: 12,
    match: 70,
  },
  {
    slug: "devops",
    title: "Cloud / DevOps Engineer",
    blurb: "Automate, deploy, and run scalable infrastructure that your team can rely on.",
    icon: Wrench,
    accent: "from-chart-3/20 to-chart-4/10 border-chart-3/40",
    salary: "$110k – $180k",
    demand: "Very high",
    languages: ["bash", "go", "python"],
    weeks: 20,
    match: 35,
  },
]

const trends = [
  { label: "TypeScript jobs", change: "+18% YoY", tone: "text-chart-3" },
  { label: "Python (AI / ML)", change: "+34% YoY", tone: "text-chart-3" },
  { label: "Rust openings", change: "+62% YoY", tone: "text-chart-3" },
  { label: "jQuery roles", change: "-21% YoY", tone: "text-destructive" },
]

function langName(slug: string) {
  return LANGUAGES.find((l) => l.slug === slug)?.name ?? slug
}

const USD_TO_INR = 83

/**
 * Convert a "$Xk – $Yk per year" salary string to its INR equivalent.
 * Output uses Indian L (lakh = 100k) and Cr (crore = 10M) for readable scale.
 *   $85k → ₹70L · $145k → ₹1.2Cr  →  "₹70L – ₹1.2Cr"
 */
function toInrRange(salary: string): string | null {
  const matches = salary.match(/\$(\d+(?:\.\d+)?)k/g)
  if (!matches || matches.length === 0) return null
  const parts = matches.map((m) => {
    const usdK = Number.parseFloat(m.replace(/[^0-9.]/g, ""))
    const inrRupees = usdK * 1000 * USD_TO_INR
    if (inrRupees >= 10_000_000) {
      return `₹${(inrRupees / 10_000_000).toFixed(inrRupees >= 50_000_000 ? 0 : 1)}Cr`
    }
    return `₹${Math.round(inrRupees / 100_000)}L`
  })
  return parts.join(" – ")
}

export default function CareerPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-8 md:px-8 md:py-10">
      <PageHeader
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Career" }]}
        eyebrow="Plan your career"
        title="Career insights"
        description="See which roles you're closest to, what skills are missing, and the fastest path to job-ready."
      >
        <Button asChild variant="outline">
          <Link href="/dashboard">Back to dashboard</Link>
        </Button>
      </PageHeader>

      <section aria-labelledby="paths-heading" className="flex flex-col gap-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 id="paths-heading" className="text-xl font-semibold tracking-tight">
              Recommended career paths
            </h2>
            <p className="text-sm text-muted-foreground">Match scores are based on your current progress.</p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {careerPaths.map((p) => {
            const Icon = p.icon
            return (
              <article
                key={p.slug}
                className={cn(
                  "gradient-border relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6",
                  p.accent,
                )}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/10 blur-3xl"
                />
                <div className="relative flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-card/60 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="text-right">
                      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Match</div>
                      <div className="text-lg font-semibold tabular-nums">{p.match}%</div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>
                  </div>
                  <Progress value={p.match} className="h-1.5 bg-muted" />
                  <dl className="grid grid-cols-3 gap-2 text-xs">
                    <div className="flex flex-col">
                      <dt className="text-muted-foreground">Salary</dt>
                      <dd className="font-medium">{p.salary}</dd>
                      {toInrRange(p.salary) && (
                        <dd className="text-[10px] text-muted-foreground">{toInrRange(p.salary)}</dd>
                      )}
                    </div>
                    <div className="flex flex-col">
                      <dt className="text-muted-foreground">Demand</dt>
                      <dd className="font-medium">{p.demand}</dd>
                    </div>
                    <div className="flex flex-col">
                      <dt className="text-muted-foreground">Path</dt>
                      <dd className="font-medium">~{p.weeks} weeks</dd>
                    </div>
                  </dl>
                  <div className="flex flex-wrap gap-1.5">
                    {p.languages.map((slug) => (
                      <Link
                        key={slug}
                        href={`/learn/${slug}`}
                        className="rounded-full border border-border/60 bg-background/40 px-2.5 py-0.5 text-[11px] text-muted-foreground hover:text-foreground"
                      >
                        {langName(slug)}
                      </Link>
                    ))}
                  </div>
                  <Button
                    asChild
                    variant="outline"
                    className="mt-auto w-full justify-between border-border/60 bg-background/40 hover:bg-background/70"
                  >
                    <Link href={`/learn/${p.languages[0]}`}>
                      Start path <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <article className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-primary" />
            <h3 className="text-base font-semibold">Your skills, mapped</h3>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            How well you currently match the roles in our database.
          </p>
          <ul className="mt-5 flex flex-col gap-4">
            {LANGUAGES.flatMap((l) =>
              l.careers.map((c) => ({
                ...c,
                language: l.name,
                slug: l.slug,
              })),
            )
              .sort((a, b) => b.match - a.match)
              .slice(0, 8)
              .map((c, idx) => (
                <li key={c.title + idx} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{c.title}</span>
                      <span className="text-xs text-muted-foreground">via {c.language}</span>
                    </div>
                    <span className="text-sm font-medium tabular-nums">{c.match}%</span>
                  </div>
                  <Progress value={c.match} className="h-1.5 bg-muted" />
                  {c.missing && c.missing.length > 0 && (
                    <p className="text-[11px] text-muted-foreground">
                      Missing: {c.missing.join(", ")}
                      {c.tip && <span className="ml-2 text-primary">· {c.tip}</span>}
                    </p>
                  )}
                </li>
              ))}
          </ul>
        </article>

        <article className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6">
          <div className="flex items-center gap-2">
            <LineChart className="h-4 w-4 text-primary" />
            <h3 className="text-base font-semibold">Industry trends</h3>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">2026 hiring data, summarised.</p>
          <ul className="mt-5 flex flex-col gap-3">
            {trends.map((t) => (
              <li key={t.label} className="flex items-center justify-between border-b border-border/40 py-2 last:border-b-0">
                <span className="text-sm">{t.label}</span>
                <span className={cn("text-sm font-semibold", t.tone)}>{t.change}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/challenges"
            className="mt-4 flex items-center gap-1 text-xs text-primary hover:underline"
          >
            See trending challenges <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </article>
      </section>

      <section className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6">
        <h3 className="text-base font-semibold">Your roadmap to Frontend Developer</h3>
        <p className="mt-1 text-sm text-muted-foreground">A friendly suggested order. Move at your own pace.</p>
        <ol className="mt-5 grid gap-4 lg:grid-cols-4">
          {[
            { title: "Master HTML", lang: "html", done: true },
            { title: "Style with CSS basics", lang: "html", done: true },
            { title: "Add interactivity with JS", lang: "javascript", done: false },
            { title: "Build with React", lang: "react", done: false },
          ].map((s, idx) => (
            <li
              key={s.title}
              className={cn(
                "relative rounded-xl border border-border/60 bg-background/30 p-4",
                s.done ? "opacity-90" : "",
              )}
            >
              <div className="flex items-center gap-2">
                {s.done ? (
                  <CheckCircle2 className="h-5 w-5 text-chart-3" />
                ) : (
                  <CircleDashed className="h-5 w-5 text-muted-foreground" />
                )}
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Step {idx + 1}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold">{s.title}</p>
              <Link
                href={`/learn/${s.lang}`}
                className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline"
              >
                {s.done ? "Review" : "Open track"} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
