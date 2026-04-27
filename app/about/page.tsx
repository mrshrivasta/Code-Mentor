import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Award, Github, Linkedin, Sparkles, Trophy } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "About the Developer",
  description:
    "Karanam Shrivasta — 15-year-old developer behind CodeMentor AI. AI, full-stack, cybersecurity and a lot of curiosity.",
}

const HIGHLIGHTS = [
  { icon: Trophy, label: "3+ Hackathon Wins", tone: "from-amber-500/20 to-orange-500/10 text-amber-300" },
  { icon: Award, label: "200+ Certifications", tone: "from-emerald-500/20 to-teal-500/10 text-emerald-300" },
  { icon: Sparkles, label: "300+ Badges Collected", tone: "from-violet-500/20 to-fuchsia-500/10 text-violet-300" },
]

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/", icon: Github },
  { label: "Medium", href: "https://medium.com/", icon: ArrowUpRight },
]

const WHAT_I_DO: { title: string; body: string }[] = [
  { title: "Build real-world projects", body: "Like CodeMentor AI, the platform you're using right now." },
  { title: "Write beginner-friendly tech", body: "Articles on Medium aimed at people just starting out." },
  { title: "Explore security", body: "Cybersecurity fundamentals and ethical hacking practice." },
  { title: "Keep experimenting", body: "Every week something new — even if half of it never ships." },
]

export default function AboutPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-10 py-2">
      {/* Header */}
      <header className="space-y-3 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/40 px-3 py-1 text-xs text-muted-foreground">
          <Sparkles className="h-3 w-3 text-primary" />
          About the developer
        </span>
        <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-br from-primary via-accent to-chart-2 bg-clip-text text-transparent">
            Karanam Shrivasta
          </span>
        </h1>
        <p className="text-pretty text-base text-muted-foreground">
          I&apos;m 15 years old and currently studying in 10th class in India. Alongside school, I spend most of my
          time exploring technology — especially AI, full-stack development, cybersecurity and ethical hacking.
        </p>
      </header>

      {/* The journey */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">The journey</h2>
        <div className="space-y-4 text-pretty leading-relaxed text-foreground/90">
          <p>
            I didn&apos;t start with a clear roadmap — just curiosity and a lot of trial and error. From writing my
            first HTML page to building full platforms like CodeMentor AI, everything has been about{" "}
            <span className="text-foreground">learning by doing</span>, breaking things, and figuring out why they
            broke.
          </p>
          <p>
            School covers some of it, but a lot of what I love sits outside the syllabus. Late nights with a
            terminal open, half-finished side projects, weird edge cases that turned into hours of debugging — that&apos;s
            been most of it.
          </p>
        </div>
      </section>

      {/* What I do */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">What I do</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {WHAT_I_DO.map(({ title, body }) => (
            <li
              key={title}
              className="rounded-xl border border-border/60 bg-card/40 p-4 transition-colors hover:bg-card/60"
            >
              <p className="text-sm font-medium text-foreground">{title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Achievements */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Along the way</h2>
        <p className="text-pretty leading-relaxed text-foreground/90">
          I&apos;ve participated in hackathons, won a few, earned certifications, and collected badges across
          different platforms — but more than the numbers, each one represents something I actually had to learn the
          hard way.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {HIGHLIGHTS.map(({ icon: Icon, label, tone }) => (
            <Card key={label} className="border-border/60 bg-card/40">
              <CardContent className="flex items-center gap-3 p-4">
                <span className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${tone}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <p className="text-sm font-medium">{label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Skills, briefly</h2>
        <p className="text-pretty leading-relaxed text-foreground/90">
          On a normal day I&apos;m switching between HTML, Python and JavaScript, picking up the basics of AI,
          poking at full-stack apps, and reading about cybersecurity. Some of it sticks; some of it goes into the
          &quot;come back to this later&quot; pile.
        </p>
      </section>

      {/* Philosophy quote */}
      <section className="rounded-2xl border border-border/60 bg-gradient-to-br from-primary/10 via-accent/5 to-chart-2/10 p-6">
        <p className="text-pretty text-lg italic leading-relaxed text-foreground/90">
          &ldquo;I believe age doesn&apos;t define what you can build. What matters is curiosity, consistency, and
          the willingness to keep learning even when things feel confusing.&rdquo;
        </p>
      </section>

      {/* Learning in public */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Learning in public</h2>
        <p className="text-pretty leading-relaxed text-foreground/90">
          I write articles on Medium — partly for other people who are just starting out, partly because writing
          something down is the only way I really know I understood it. If you&apos;re learning too, &quot;learning in
          public&quot; is genuinely the best advice I can pass on.
        </p>
      </section>

      {/* Closing */}
      <section className="rounded-2xl border border-border/60 bg-card/40 p-6 text-center">
        <p className="text-pretty text-base text-foreground/90">
          I&apos;m still learning, still building, and still figuring things out — and honestly, that&apos;s what
          makes this journey exciting.
        </p>
      </section>

      {/* Socials */}
      <section className="flex items-center justify-center gap-3">
        {SOCIALS.map(({ label, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-card/40 text-muted-foreground transition-colors hover:bg-card/70 hover:text-foreground"
          >
            <Icon className="h-4 w-4" />
          </Link>
        ))}
      </section>

      <footer className="pt-2 text-center text-xs text-muted-foreground">
        Developed by Karanam Shrivasta.
      </footer>
    </div>
  )
}
