import type React from "react"
import Link from "next/link"
import { GraduationCap, Sparkles, Zap, Target } from "lucide-react"

const highlights = [
  {
    icon: Sparkles,
    title: "AI-guided lessons",
    desc: "Adaptive paths that respond to how you learn.",
  },
  {
    icon: Zap,
    title: "Real practice, instant feedback",
    desc: "Hands-on exercises with smart hints, not just videos.",
  },
  {
    icon: Target,
    title: "Track every win",
    desc: "Streaks, XP, badges and weekly missions keep you focused.",
  },
]

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string
  subtitle: string
  children: React.ReactNode
  footer: React.ReactNode
}) {
  return (
    <div className="grid min-h-screen w-full lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-primary/15 via-background to-accent/15 lg:flex lg:flex-col lg:justify-between lg:p-10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, hsl(var(--primary) / 0.25), transparent 50%), radial-gradient(circle at 80% 80%, hsl(var(--accent) / 0.25), transparent 50%)",
          }}
        />
        <Link href="/" className="relative z-10 flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/20">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight">CodeMentor</span>
            <span className="gradient-text text-xs font-medium">AI Platform</span>
          </span>
        </Link>

        <div className="relative z-10 max-w-md space-y-6">
          <h2 className="text-pretty text-3xl font-semibold leading-tight">
            Learn faster with a tutor that adapts to you.
          </h2>
          <ul className="space-y-5">
            {highlights.map((h) => {
              const Icon = h.icon
              return (
                <li key={h.title} className="flex gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card/60 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">{h.title}</p>
                    <p className="text-sm text-muted-foreground">{h.desc}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <p className="relative z-10 text-xs text-muted-foreground">
          &ldquo;CodeMentor pulled me out of tutorial hell. The streaks and missions actually kept me coming back.&rdquo;
          <span className="block pt-1 text-muted-foreground/80">— Priya M., Frontend developer</span>
        </p>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center justify-between border-b border-border/60 px-5 py-4 lg:hidden">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <GraduationCap className="h-4 w-4 text-primary-foreground" />
            </span>
            <span className="text-sm font-semibold tracking-tight">CodeMentor</span>
          </Link>
          <Link href="/" className="text-xs text-muted-foreground hover:text-foreground">
            Back to home
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center p-5 sm:p-8">
          <div className="w-full max-w-md">
            <div className="space-y-2 pb-6 text-center sm:text-left">
              <h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
              <p className="text-pretty text-sm text-muted-foreground">{subtitle}</p>
            </div>
            {children}
            <div className="pt-6 text-center text-sm text-muted-foreground sm:text-left">{footer}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
