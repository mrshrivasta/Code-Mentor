import Link from "next/link"
import {
  ArrowRight,
  Brain,
  Code2,
  GitBranch,
  LineChart,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Greeting } from "@/components/site/greeting"
import { CountUp } from "@/components/site/count-up"
import { CyclingSnippet } from "@/components/home/cycling-snippet"
import { Testimonials } from "@/components/home/testimonials"
import { WhatsNewBanner } from "@/components/home/whats-new-banner"
import { WatchDemoButton } from "@/components/home/watch-demo-button"
import { learner } from "@/lib/learner-data"

const features = [
  {
    icon: Brain,
    title: "Personalized learning",
    description:
      "Lessons adapt to your pace, your gaps, and the way you actually think. No two paths look the same.",
  },
  {
    icon: Sparkles,
    title: "AI assistance",
    description:
      "Get instant explanations, hints, and friendly nudges from a tutor that's available 24/7.",
  },
  {
    icon: Target,
    title: "Practice challenges",
    description:
      "Hands-on exercises and mini projects that build real muscle memory, not just theory.",
  },
  {
    icon: LineChart,
    title: "Progress tracking",
    description:
      "Clear charts, streaks, and skill levels so you always know exactly where you stand.",
  },
]

const tracks = [
  {
    href: "/learn/html",
    title: "HTML",
    desc: "Build the structure of the web from scratch.",
    color: "from-orange-500/20 to-rose-500/10",
    border: "border-orange-500/30",
  },
  {
    href: "/learn/python",
    title: "Python",
    desc: "Master one of the world's most loved languages.",
    color: "from-primary/25 to-accent/15",
    border: "border-primary/30",
  },
  {
    href: "/learn/javascript",
    title: "JavaScript",
    desc: "Bring websites to life with interactivity.",
    color: "from-yellow-500/20 to-emerald-500/10",
    border: "border-yellow-500/30",
  },
]

export default function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-4 py-8 md:px-8 md:py-12">
      <Greeting name={learner.name.split(" ")[0]} />

      <WhatsNewBanner />

      {/* Hero */}
      <section className="grid gap-10 md:grid-cols-12 md:items-center" aria-labelledby="hero-heading">
        <div className="md:col-span-7 flex flex-col gap-6 fade-up">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Your AI study partner
          </span>
          <h1
            id="hero-heading"
            className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl"
          >
            Master Programming with <span className="gradient-text">AI Guidance</span>
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Learn step-by-step with adaptive AI support. CodeMentor AI breaks every concept into bite-size lessons,
            checks your understanding, and helps you build real projects with confidence.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-95"
            >
              <Link href="/onboarding" className="flex items-center gap-2">
                Start Learning Free <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <WatchDemoButton />
          </div>

          <dl className="mt-2 grid grid-cols-3 gap-6 border-t border-border/60 pt-6">
            <Stat
              label="Active learners"
              value={<CountUp to={48} suffix="k+" duration={1400} />}
            />
            <Stat
              label="Lessons taught"
              value={<CountUp to={1.2} decimals={1} suffix="M" duration={1600} />}
            />
            <Stat
              label="Avg. rating"
              value={<CountUp to={4.9} decimals={1} suffix="/5" duration={1300} />}
            />
          </dl>
        </div>

        <div className="md:col-span-5">
          <CyclingSnippet />
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features-heading" className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-primary">Why CodeMentor AI</span>
          <h2 id="features-heading" className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Everything you need to actually learn to code
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            We focus on the fundamentals first, then layer real practice on top. The AI tutor is always one click
            away when you get stuck.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <article
                key={f.title}
                className="group gradient-border relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-6 transition-colors hover:bg-card/80"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/30 to-accent/20 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-base font-semibold">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <Testimonials />

      {/* Tracks */}
      <section aria-labelledby="tracks-heading" className="flex flex-col gap-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-primary">Learning tracks</span>
            <h2 id="tracks-heading" className="mt-1 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
              Pick a path and start today
            </h2>
          </div>
          <Button asChild variant="ghost" className="hidden gap-1 md:inline-flex">
            <Link href="/dashboard">
              See all <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {tracks.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className={`group relative overflow-hidden rounded-2xl border ${t.border} bg-gradient-to-br ${t.color} p-6 transition-transform hover:-translate-y-0.5`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/40 backdrop-blur">
                  <Code2 className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold">{t.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-foreground">
                Start track <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="gradient-border relative overflow-hidden rounded-3xl border border-border/60 bg-card/40 p-8 md:p-14"
        aria-labelledby="cta-heading"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15" aria-hidden="true" />
        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3">
            <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-primary">
              <Rocket className="h-3.5 w-3.5" />
              Get started
            </span>
            <h2 id="cta-heading" className="max-w-xl text-balance text-3xl font-semibold tracking-tight md:text-4xl">
              Your first lesson is one click away
            </h2>
            <p className="max-w-xl text-muted-foreground">
              Build the skills employers actually look for. Start with the basics, level up with projects, and let
              the AI tutor walk you through every step.
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" /> No credit card required
              </li>
              <li className="flex items-center gap-1.5">
                <GitBranch className="h-4 w-4 text-primary" /> 100+ guided projects
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-95"
            >
              <Link href="/dashboard">Open Dashboard</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/about">Learn more</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <dt className="text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-2xl font-semibold tracking-tight">{value}</dd>
    </div>
  )
}


