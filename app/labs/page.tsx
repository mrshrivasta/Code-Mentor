import type { Metadata } from "next"
import { Beaker, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Features Lab",
  description: "Future ideas being explored for CodeMentor AI — features under cooking.",
}

type Idea = { title: string; desc: string; status: "Researching" | "Designing" | "Prototype" }

const IDEAS: { group: string; items: Idea[] }[] = [
  {
    group: "Personalisation",
    items: [
      { title: "Adaptive learning paths", desc: "The platform reshuffles tracks based on what you struggle with.", status: "Designing" },
      { title: "Smart skill graph", desc: "A live graph of where you are vs. where the role you want needs you to be.", status: "Prototype" },
      { title: "Mood-aware lessons", desc: "Pick longer or shorter lessons based on a quick energy check-in.", status: "Researching" },
      { title: "Daily personal quiz", desc: "5 questions every morning, drawn from your weak topics.", status: "Designing" },
    ],
  },
  {
    group: "Community",
    items: [
      { title: "Pair programming rooms", desc: "Live rooms where two learners solve a challenge together.", status: "Researching" },
      { title: "Mentor matching", desc: "Match juniors with mentors based on goals and timezone.", status: "Researching" },
      { title: "Public learning streaks", desc: "Opt-in profile pages that show your streak and projects.", status: "Designing" },
      { title: "Discussion threads on lessons", desc: "Comment on a specific paragraph or code block.", status: "Designing" },
    ],
  },
  {
    group: "Builder",
    items: [
      { title: "Project ideas generator", desc: "Tell us your stack — we hand you a buildable, scoped project.", status: "Prototype" },
      { title: "Portfolio site builder", desc: "Drop in your projects and get a clean public portfolio page.", status: "Researching" },
      { title: "Resume from skills", desc: "Generate a resume from your CodeMentor skills graph.", status: "Designing" },
      { title: "Live deploy targets", desc: "Push your editor projects directly to Vercel from the platform.", status: "Researching" },
    ],
  },
  {
    group: "AI mentor",
    items: [
      { title: "Voice AI mentor", desc: "Talk to the assistant out loud — useful while debugging.", status: "Researching" },
      { title: "Code review buddy", desc: "Paste a snippet, get focused, friendly feedback.", status: "Prototype" },
      { title: "Interview simulator", desc: "Mock technical interviews with real-time feedback.", status: "Designing" },
      { title: "Career coach", desc: "Quarterly check-ins on whether your skills match your goal role.", status: "Researching" },
    ],
  },
  {
    group: "Engagement",
    items: [
      { title: "Streak insurance", desc: "One free day off per month, so a single bad day doesn&apos;t reset you.", status: "Designing" },
      { title: "Boss battles", desc: "End-of-track challenges with story-style framing.", status: "Researching" },
      { title: "Build challenges", desc: "Weekly themed builds with public leaderboards.", status: "Designing" },
      { title: "Quiet mode", desc: "A focus theme with sounds, hidden chrome and a timer.", status: "Researching" },
    ],
  },
]

const STATUS_TONE: Record<Idea["status"], string> = {
  Researching: "bg-muted/50 text-muted-foreground border-border/60",
  Designing: "bg-amber-500/10 text-amber-300 border-amber-500/20",
  Prototype: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
}

export default function LabsPage() {
  return (
    <div className="space-y-8 pb-6">
      <header className="space-y-3 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/40 px-3 py-1 text-xs text-muted-foreground">
          <Beaker className="h-3 w-3 text-primary" />
          Features lab
        </span>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          What&apos;s cooking next
        </h1>
        <p className="mx-auto max-w-2xl text-pretty text-sm text-muted-foreground">
          A peek at the ideas being explored for CodeMentor AI. Some will ship, some won&apos;t — share what
          you&apos;d use most via the AI mentor in the corner.
        </p>
      </header>

      {IDEAS.map((group) => (
        <section key={group.group} className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {group.group}
            </h2>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Sparkles className="h-3 w-3 text-primary" />
              {group.items.length} ideas
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {group.items.map((idea) => (
              <Card
                key={idea.title}
                className="border-border/60 bg-card/40 transition-colors hover:bg-card/70"
              >
                <CardContent className="flex flex-col gap-2 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium leading-tight">{idea.title}</p>
                    <span
                      className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium ${STATUS_TONE[idea.status]}`}
                    >
                      {idea.status}
                    </span>
                  </div>
                  <p
                    className="text-xs text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: idea.desc }}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
