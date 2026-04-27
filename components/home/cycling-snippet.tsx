"use client"

import { useEffect, useState } from "react"
import { Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

type Snippet = {
  filename: string
  language: string
  code: string
  tip: string
}

const SNIPPETS: Snippet[] = [
  {
    filename: "lesson_03.py",
    language: "Python",
    code: `# Greet a learner by name
def greet(name: str) -> str:
    return f"Hello, {name}!"

print(greet("Alex"))
# -> Hello, Alex!`,
    tip: "f-strings let you embed variables directly in a string. Try changing the name and run it again.",
  },
  {
    filename: "fetch_user.js",
    language: "JavaScript",
    code: `// Fetch a user from a public API
async function getUser(id) {
  const res = await fetch(\`/api/users/\${id}\`)
  if (!res.ok) throw new Error("Not found")
  return res.json()
}

const user = await getUser(42)
console.log(user.name)`,
    tip: "Always check res.ok before parsing — fetch only rejects on network errors, not on 404s.",
  },
  {
    filename: "top_learners.sql",
    language: "SQL",
    code: `-- Top 5 active learners this week
SELECT u.name, COUNT(l.id) AS lessons
FROM users u
JOIN lessons l ON l.user_id = u.id
WHERE l.completed_at > now() - interval '7 days'
GROUP BY u.name
ORDER BY lessons DESC
LIMIT 5;`,
    tip: "JOIN connects two tables on a shared key — here, l.user_id matches u.id row by row.",
  },
]

const ROTATE_MS = 4000
const FADE_MS = 280

export function CyclingSnippet() {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (typeof window === "undefined") return
    // Respect reduced-motion: hold the first snippet, no rotation.
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    if (reduce) return

    const interval = window.setInterval(() => {
      setVisible(false)
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % SNIPPETS.length)
        setVisible(true)
      }, FADE_MS)
    }, ROTATE_MS)

    return () => window.clearInterval(interval)
  }, [])

  const current = SNIPPETS[index]

  return (
    <div className="relative" aria-live="polite">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-primary/30 to-accent/30 opacity-30 blur-2xl"
      />
      <div className="glass relative overflow-hidden rounded-2xl border border-border/60 p-5 shadow-2xl shadow-black/30">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
            </div>
            <span
              className={cn(
                "ml-2 font-mono text-xs text-muted-foreground transition-opacity duration-200",
                visible ? "opacity-100" : "opacity-0",
              )}
            >
              {current.filename}
            </span>
          </div>
          <span className="rounded-md bg-primary/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-primary">
            {current.language}
          </span>
        </div>

        <pre
          className={cn(
            "mt-4 min-h-[148px] overflow-hidden font-mono text-[13px] leading-relaxed text-foreground/90 transition-opacity duration-300",
            visible ? "opacity-100" : "opacity-0",
          )}
        >
          {current.code}
        </pre>

        <div
          className={cn(
            "mt-4 flex items-start gap-2 rounded-xl border border-primary/20 bg-primary/10 p-3 text-sm transition-opacity duration-300",
            visible ? "opacity-100" : "opacity-0",
          )}
        >
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-foreground/90">
            <span className="font-medium text-primary">AI Tutor:</span>{" "}
            <span className="text-foreground/80">{current.tip}</span>
          </p>
        </div>

        {/* Tiny pager dots */}
        <div className="mt-4 flex justify-center gap-1.5" role="tablist" aria-label="Code example">
          {SNIPPETS.map((s, i) => (
            <button
              key={s.language}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${s.language} example`}
              onClick={() => {
                setVisible(false)
                window.setTimeout(() => {
                  setIndex(i)
                  setVisible(true)
                }, FADE_MS)
              }}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === index ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground/70",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
