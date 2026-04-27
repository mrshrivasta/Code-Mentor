import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Brain,
  CalendarDays,
  Code2,
  Flag,
  Github,
  Heart,
  Linkedin,
  Lock,
  Mail,
  PenLine,
  Rocket,
  Shield,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Developers",
  description:
    "Meet the people building and shaping CodeMentor AI — starting with Karanam Shrivasta, a 15-year-old developer building AI-powered learning systems.",
}

// ---------------------------------------------------------------------------
// Page content. Tone is intentionally human, slightly imperfect, and specific
// — the spec calls for "real person, not AI", so phrases stay grounded.
// ---------------------------------------------------------------------------

const STATS = [
  {
    icon: Trophy,
    value: "3+",
    label: "Hackathon wins",
    accent: "from-amber-500/25 to-orange-500/10 text-amber-300",
  },
  {
    icon: Award,
    value: "200+",
    label: "Certifications",
    accent: "from-emerald-500/25 to-teal-500/10 text-emerald-300",
  },
  {
    icon: Sparkles,
    value: "300+",
    label: "Badges collected",
    accent: "from-violet-500/25 to-fuchsia-500/10 text-violet-300",
  },
  {
    icon: Rocket,
    value: "Many",
    label: "Projects shipped",
    accent: "from-sky-500/25 to-cyan-500/10 text-sky-300",
  },
] as const

const SKILLS = [
  "HTML",
  "Python",
  "JavaScript",
  "AI Basics",
  "Full Stack Development",
  "Cybersecurity",
] as const

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: Linkedin,
    handle: "Connect on LinkedIn",
  },
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: Github,
    handle: "Star a repo on GitHub",
  },
  {
    label: "Medium",
    href: "https://medium.com/",
    icon: PenLine,
    handle: "Read on Medium",
  },
] as const

type Project = {
  title: string
  tagline: string
  description: string
  stack: string[]
  href: string
  featured?: boolean
  external?: boolean
}

const PROJECTS: Project[] = [
  {
    title: "CodeMentor AI",
    tagline: "The platform you're using right now",
    description:
      "An AI-powered learning platform covering 58+ languages — adaptive lessons, an in-browser editor, roadmaps, hands-on practice, and progress tracking that actually feels useful.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Supabase", "AI SDK"],
    href: "/",
    featured: true,
  },
  {
    title: "Curiosity Lab",
    tagline: "Side experiments",
    description:
      "Small tools I build when an idea won't leave me alone — a CTF helper, a Python tutor bot, a tiny JSON-first CMS. Most ship; some don't. All teach something.",
    stack: ["Python", "Node", "OpenAI API"],
    href: "https://github.com/",
    external: true,
  },
  {
    title: "Notes from the keyboard",
    tagline: "Writing on Medium",
    description:
      "Beginner-first articles on what I'm currently learning — AI agents, web security write-ups, lessons I wish someone had told me earlier.",
    stack: ["Words", "Diagrams", "Long evenings"],
    href: "https://medium.com/",
    external: true,
  },
  {
    title: "Hackathon archive",
    tagline: "Past competition projects",
    description:
      "A collection of weekend builds — accessibility tools, micro-AI demos, security playgrounds. Some won, some didn't, all taught me to ship faster.",
    stack: ["React", "FastAPI", "SQLite"],
    href: "https://github.com/",
    external: true,
  },
] as const

const TIMELINE = [
  {
    icon: BookOpen,
    title: "Started learning the basics",
    body: "Wrote my first HTML page. Got hooked on the View → Source → Edit loop.",
  },
  {
    icon: Code2,
    title: "Built my first real project",
    body: "Moved from tutorials to actual ideas. First deploy, first 'wait, it's live?' moment.",
  },
  {
    icon: Users,
    title: "Started showing up to hackathons",
    body: "Discovered that ideas only count when they ship. Met other builders. Slept very little.",
  },
  {
    icon: Trophy,
    title: "Won my first competitions",
    body: "Realized I wasn't behind — I was just early. Kept going, kept losing, kept learning.",
  },
  {
    icon: Rocket,
    title: "Started building CodeMentor AI",
    body: "Turned a private tutor experiment into a real platform. The version you're reading this on.",
  },
] as const

const FUTURE_GOALS = [
  {
    icon: Brain,
    title: "Smarter AI systems",
    body: "Models and agents that explain like a real teacher would — not like a search engine.",
  },
  {
    icon: BookOpen,
    title: "Expanding learning platforms",
    body: "Take CodeMentor AI from one person's project to a place thousands of learners trust.",
  },
  {
    icon: Lock,
    title: "Advanced cybersecurity",
    body: "Go deeper into offensive security, web app pentesting, and AI-assisted threat detection.",
  },
] as const

export default function DevelopersPage() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-14 px-4 py-10 md:px-8 md:py-16">
      {/* Page title */}
      <header className="flex flex-col items-center gap-3 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/50 px-3 py-1 text-xs text-muted-foreground">
          <Sparkles className="h-3 w-3 text-primary" aria-hidden="true" />
          The team
        </span>
        <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">Developers</h1>
        <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          Meet the people building and shaping CodeMentor AI.
        </p>
      </header>

      {/* Featured developer */}
      <section aria-label="Featured developer">
        <article className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/40 p-6 shadow-xl shadow-black/10 md:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-primary/30 via-accent/20 to-chart-2/20 blur-3xl"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5" />

          <div className="relative flex flex-col gap-8 md:flex-row md:items-start">
            <div className="flex flex-col items-center gap-3 md:items-start">
              <span className="relative inline-block">
                <span
                  aria-hidden="true"
                  className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary via-accent to-chart-2 opacity-70 blur-md"
                />
                <Image
                  src="/karanam-avatar.jpg"
                  alt="Karanam Shrivasta avatar"
                  width={112}
                  height={112}
                  className="relative h-28 w-28 rounded-2xl border border-border/60 object-cover"
                  priority
                />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                <Flag className="h-3 w-3" aria-hidden="true" />
                Founder &amp; lead developer
              </span>
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
                  Karanam Shrivasta
                </h2>
                <p className="mt-2 text-base font-medium text-foreground/90">
                  15-year-old developer building AI-powered learning systems.
                </p>
              </div>

              <p className="text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
                I&apos;m a student who got curious about how things work — and that curiosity turned
                into building real projects. Most days I&apos;m juggling Class 10 with shipping
                features for CodeMentor AI, learning a new corner of cybersecurity, or losing a
                weekend to a hackathon. I don&apos;t always know what I&apos;m doing. I just keep
                going until I do.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Button asChild size="sm">
                  <Link href="mailto:hello@codementor.ai">
                    <Mail className="mr-2 h-3.5 w-3.5" aria-hidden="true" />
                    Get in touch
                  </Link>
                </Button>
                <Button asChild size="sm" variant="outline" className="bg-transparent">
                  <Link href="/about">
                    Read the longer version
                    <ArrowUpRight className="ml-2 h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* Stats */}
      <section aria-label="Achievements" className="space-y-4">
        <header>
          <h2 className="text-2xl font-semibold tracking-tight">By the numbers</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Each one came after a lot of failed attempts I don&apos;t list here.
          </p>
        </header>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map(({ icon: Icon, value, label, accent }) => (
            <li
              key={label}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-card/60"
            >
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${accent}`}
                aria-hidden="true"
              >
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-4 text-3xl font-semibold tracking-tight tabular-nums">{value}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Skills */}
      <section aria-label="Skills" className="space-y-4">
        <header>
          <h2 className="text-2xl font-semibold tracking-tight">Skills in rotation</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Some I use every day, some I&apos;m still leveling up. Both count.
          </p>
        </header>
        <ul className="flex flex-wrap gap-2">
          {SKILLS.map((s) => (
            <li key={s}>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/40 px-3 py-1.5 text-sm text-foreground/90 transition-colors hover:border-primary/40 hover:bg-card/60">
                <Code2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                {s}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Social links */}
      <section aria-label="Social links" className="space-y-4">
        <header>
          <h2 className="text-2xl font-semibold tracking-tight">Find me online</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            I&apos;m mostly on LinkedIn and GitHub. I write longer-form on Medium when I have time.
          </p>
        </header>
        <ul className="grid gap-3 sm:grid-cols-3">
          {SOCIALS.map(({ label, href, icon: Icon, handle }) => (
            <li key={label}>
              <Link
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} — ${handle}`}
                className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card/60"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 text-primary">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-foreground">{label}</span>
                  <span className="text-xs text-muted-foreground">{handle}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-auto h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Projects */}
      <section aria-label="Projects" className="space-y-4">
        <header>
          <h2 className="text-2xl font-semibold tracking-tight">Selected projects</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            What I&apos;ve actually shipped, not what I&apos;ve only thought about.
          </p>
        </header>
        <ul className="grid gap-4 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <li key={p.title} className={p.featured ? "md:col-span-2" : undefined}>
              <Link
                href={p.href}
                target={p.external ? "_blank" : undefined}
                rel={p.external ? "noopener noreferrer" : undefined}
                className={[
                  "group relative flex h-full flex-col gap-4 rounded-2xl border bg-card/40 p-6 transition-all duration-200",
                  "hover:-translate-y-0.5 hover:bg-card/60",
                  p.featured
                    ? "border-primary/40 hover:border-primary/60"
                    : "border-border/60 hover:border-primary/30",
                ].join(" ")}
              >
                {p.featured ? (
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-primary">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Flagship
                  </span>
                ) : null}

                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {p.tagline}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                    {p.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>

                <ul className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <li key={s}>
                      <Badge variant="secondary" className="font-normal">
                        {s}
                      </Badge>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between pt-2">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground">
                    View project
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Philosophy */}
      <section aria-label="Philosophy">
        <article className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-primary/10 via-accent/5 to-chart-2/10 p-8 md:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl"
          />
          <Heart className="h-6 w-6 text-primary" aria-hidden="true" />
          <p className="relative mt-4 text-pretty text-xl italic leading-relaxed text-foreground/95 md:text-2xl">
            &ldquo;I believe learning should be practical, accessible, and driven by curiosity — not
            just theory.&rdquo;
          </p>
          <p className="relative mt-4 text-sm text-muted-foreground">— Karanam Shrivasta</p>
        </article>
      </section>

      {/* Journey timeline */}
      <section aria-label="Journey" className="space-y-4">
        <header>
          <h2 className="text-2xl font-semibold tracking-tight">My journey so far</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Highly compressed. A lot of debugging removed.
          </p>
        </header>
        <ol className="relative space-y-6 border-l border-border/60 pl-8 md:pl-10">
          {TIMELINE.map(({ icon: Icon, title, body }) => (
            <li key={title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[26px] flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 bg-background shadow-sm md:-left-[34px]"
              >
                <Icon className="h-4 w-4 text-primary" />
              </span>
              <h3 className="text-base font-semibold text-foreground">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Future goals */}
      <section aria-label="Future goals" className="space-y-4">
        <header>
          <h2 className="text-2xl font-semibold tracking-tight">What&apos;s next</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            What I&apos;m heading toward, even on the days I have no idea how to get there.
          </p>
        </header>
        <ul className="grid gap-3 md:grid-cols-3">
          {FUTURE_GOALS.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              className="group rounded-2xl border border-border/60 bg-card/40 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-card/60"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 text-primary">
                <Shield className="sr-only" aria-hidden="true" />
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Contributors / future developers */}
      <section aria-label="Contributors" className="space-y-4">
        <header>
          <h2 className="text-2xl font-semibold tracking-tight">Contributors &amp; future developers</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            CodeMentor AI is mostly a one-person project today. That&apos;ll change.
          </p>
        </header>
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border/60 bg-card/30 p-10 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-accent/10 text-primary">
            <Users className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="text-base font-medium text-foreground">More developers coming soon</p>
          <p className="max-w-md text-sm text-muted-foreground">
            If you&apos;re interested in helping build CodeMentor AI — design, content, code, or
            community — reach out. I read every email.
          </p>
          <Button asChild size="sm" variant="outline" className="mt-1 bg-transparent">
            <Link href="mailto:hello@codementor.ai">
              <Mail className="mr-2 h-3.5 w-3.5" aria-hidden="true" />
              Get involved
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer attribution */}
      <footer className="flex flex-col items-center gap-1.5 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
        <p className="inline-flex items-center gap-1.5 text-foreground/80">
          <Heart className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          Developed by Karanam Shrivasta
        </p>
        <p className="inline-flex items-center gap-1.5">
          <CalendarDays className="h-3 w-3" aria-hidden="true" />
          Building in public — last updated April 2026
        </p>
      </footer>
    </div>
  )
}
