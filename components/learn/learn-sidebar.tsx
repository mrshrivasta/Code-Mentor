"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { Search, BookOpenCheck, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { LanguageMeta, Topic } from "@/lib/learn"
import { CATEGORY_ORDER, topicsByCategory } from "@/lib/learn"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

type Props = {
  language: LanguageMeta
  activeTopic?: string
  className?: string
  onNavigate?: () => void
}

export function LearnSidebar({ language, activeTopic, className, onNavigate }: Props) {
  const [query, setQuery] = useState("")
  const groups = useMemo(() => topicsByCategory(), [])

  const filtered = useMemo(() => {
    if (!query.trim()) return groups
    const q = query.toLowerCase()
    return groups
      .map((g) => ({
        ...g,
        topics: g.topics.filter(
          (t) => t.title.toLowerCase().includes(q) || t.short.toLowerCase().includes(q),
        ),
      }))
      .filter((g) => g.topics.length > 0)
  }, [groups, query])

  return (
    <aside
      className={cn(
        "flex h-full w-full flex-col gap-4 border-border/60 bg-card/30 lg:w-72 lg:border-r lg:bg-transparent",
        className,
      )}
      aria-label={`${language.name} lesson navigation`}
    >
      <div className="flex flex-col gap-3 px-4 pb-2 pt-1 lg:px-5">
        <Link
          href={`/learn/${language.slug}`}
          onClick={onNavigate}
          className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 p-3 transition-colors hover:border-border"
        >
          <span
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/10",
              language.accent,
            )}
          >
            {language.icon}
          </span>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-semibold leading-tight">{language.name} home</span>
            <span className="truncate text-xs text-muted-foreground">{language.tagline}</span>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
        </Link>

        <InputGroup>
          <InputGroupAddon>
            <Search className="h-4 w-4 text-muted-foreground" />
          </InputGroupAddon>
          <InputGroupInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${language.name} topics`}
            aria-label={`Search ${language.name} topics`}
          />
        </InputGroup>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 pb-6 scrollbar-thin lg:px-3">
        {filtered.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-muted-foreground">No topics match.</p>
        ) : (
          filtered.map((group) => (
            <SidebarGroup
              key={group.category}
              label={group.category}
              langSlug={language.slug}
              accent={language.accent}
              topics={group.topics}
              activeTopic={activeTopic}
              onNavigate={onNavigate}
            />
          ))
        )}
      </nav>
    </aside>
  )
}

function SidebarGroup({
  label,
  langSlug,
  topics,
  activeTopic,
  accent,
  onNavigate,
}: {
  label: string
  langSlug: string
  topics: Topic[]
  activeTopic?: string
  accent: string
  onNavigate?: () => void
}) {
  return (
    <div className="mt-4 first:mt-0">
      <div className="flex items-center justify-between px-3 pb-1.5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
        <BookOpenCheck className="h-3 w-3 text-muted-foreground/60" />
      </div>
      <ul className="flex flex-col gap-0.5">
        {topics.map((t) => {
          const active = t.slug === activeTopic
          return (
            <li key={t.slug}>
              <Link
                href={`/learn/${langSlug}/${t.slug}`}
                onClick={onNavigate}
                className={cn(
                  "group relative flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors",
                  active
                    ? "bg-card/80 text-foreground"
                    : "text-muted-foreground hover:bg-card/50 hover:text-foreground",
                )}
                aria-current={active ? "page" : undefined}
              >
                {active && (
                  <span
                    className={cn(
                      "absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-gradient-to-b",
                      accent,
                    )}
                  />
                )}
                <span className="truncate">
                  {langSlug.toUpperCase()} {t.title}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { CATEGORY_ORDER }
