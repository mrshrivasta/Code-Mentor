import { Quote, Star } from "lucide-react"

type Testimonial = {
  initials: string
  name: string
  role: string
  quote: string
  accent: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    initials: "AC",
    name: "Alex C.",
    role: "Junior Developer at Infosys",
    quote: "CodeMentor got me my first job in 4 months. The AI tutor stuck with me through every confusing concept until it clicked.",
    accent: "from-primary/30 to-accent/20",
  },
  {
    initials: "PS",
    name: "Priya S.",
    role: "Self-taught full-stack dev",
    quote: "I tried four other platforms before this one. The lessons here actually break things down in a way that respects how beginners think.",
    accent: "from-emerald-500/30 to-cyan-500/20",
  },
  {
    initials: "MR",
    name: "Marcus R.",
    role: "Career switcher · Ex-teacher",
    quote: "The roadmaps gave me a real plan instead of yet another tutorial spiral. I shipped my first paid project after three months.",
    accent: "from-orange-500/25 to-rose-500/15",
  },
]

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-primary">Loved by learners</span>
        <h2
          id="testimonials-heading"
          className="text-balance text-3xl font-semibold tracking-tight md:text-4xl"
        >
          Real people, real progress
        </h2>
        <p className="max-w-2xl text-muted-foreground">
          Thousands of learners have used CodeMentor AI to land jobs, switch careers, and finally feel
          confident writing code.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <article
            key={t.name}
            className="gradient-border relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-6 transition-colors hover:bg-card/80"
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${t.accent} opacity-50 blur-2xl`}
            />
            <Quote className="h-5 w-5 text-primary" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-foreground/90">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-auto flex items-center gap-3 border-t border-border/40 pt-4">
              <span
                aria-hidden="true"
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${t.accent} text-sm font-semibold text-foreground`}
              >
                {t.initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{t.name}</p>
                <p className="truncate text-xs text-muted-foreground">{t.role}</p>
              </div>
              <div className="ml-auto flex items-center gap-0.5 text-yellow-400" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
