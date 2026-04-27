"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Bookmark, BookOpen, Clock, Search, Trash2 } from "lucide-react"
import { PageHeader } from "@/components/site/page-header"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Button } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { LANGUAGES } from "@/lib/learn"
import { cn } from "@/lib/utils"

type Bookmark = {
  id: string
  title: string
  blurb: string
  langSlug: string
  topicSlug: string
  topicLabel: string
  minutes: number
  added: string
}

const seed: Bookmark[] = [
  {
    id: "1",
    title: "Decorators in Python",
    blurb: "A function that takes another function and returns a new one. The @ is sugar.",
    langSlug: "python",
    topicSlug: "functions",
    topicLabel: "Functions",
    minutes: 18,
    added: "Today",
  },
  {
    id: "2",
    title: "TypeScript generics cheatsheet",
    blurb: "T extends X, default types, and the dreaded but powerful conditional types.",
    langSlug: "typescript",
    topicSlug: "advanced",
    topicLabel: "Advanced",
    minutes: 22,
    added: "Yesterday",
  },
  {
    id: "3",
    title: "Native form validation",
    blurb: "Use required, type, and pattern. The browser does the rest.",
    langSlug: "html",
    topicSlug: "forms",
    topicLabel: "Forms",
    minutes: 12,
    added: "3 days ago",
  },
  {
    id: "4",
    title: "Closures, the friendly explanation",
    blurb: "A function that remembers the variables around it, even after they go out of scope.",
    langSlug: "javascript",
    topicSlug: "functions",
    topicLabel: "Functions",
    minutes: 16,
    added: "1 week ago",
  },
  {
    id: "5",
    title: "SQL joins explained with diagrams",
    blurb: "Inner, left, right, full. When to use each, and why.",
    langSlug: "sql",
    topicSlug: "advanced",
    topicLabel: "Advanced",
    minutes: 14,
    added: "1 week ago",
  },
  {
    id: "6",
    title: "Hooks I actually use every day",
    blurb: "useState, useEffect, useMemo, useReducer. The 4 you will reach for 90% of the time.",
    langSlug: "react",
    topicSlug: "advanced",
    topicLabel: "Advanced",
    minutes: 20,
    added: "2 weeks ago",
  },
]

function langOf(slug: string) {
  return LANGUAGES.find((l) => l.slug === slug)
}

export default function BookmarksPage() {
  const [items, setItems] = useState(seed)
  const [query, setQuery] = useState("")
  const [activeLang, setActiveLang] = useState<string | null>(null)

  const langs = useMemo(() => Array.from(new Set(items.map((i) => i.langSlug))), [items])

  const filtered = useMemo(() => {
    let out = items
    if (activeLang) out = out.filter((i) => i.langSlug === activeLang)
    if (query.trim()) {
      const q = query.toLowerCase()
      out = out.filter((i) => i.title.toLowerCase().includes(q) || i.blurb.toLowerCase().includes(q))
    }
    return out
  }, [items, query, activeLang])

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-8 md:py-10">
      <PageHeader
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Bookmarks" }]}
        eyebrow="Saved for later"
        title="Bookmarks"
        description="Lessons and concepts you marked to revisit. Cleaned up and ready for review."
      />

      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <InputGroup className="sm:max-w-md">
          <InputGroupAddon>
            <Search className="h-4 w-4 text-muted-foreground" />
          </InputGroupAddon>
          <InputGroupInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bookmarks"
            aria-label="Search bookmarks"
          />
        </InputGroup>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setActiveLang(null)}
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-xs transition-colors",
              activeLang === null
                ? "border-primary/60 bg-primary/15 text-primary"
                : "border-border/60 bg-background/40 text-muted-foreground hover:text-foreground",
            )}
          >
            All ({items.length})
          </button>
          {langs.map((slug) => {
            const lang = langOf(slug)
            const count = items.filter((i) => i.langSlug === slug).length
            return (
              <button
                key={slug}
                onClick={() => setActiveLang(slug === activeLang ? null : slug)}
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-xs transition-colors",
                  slug === activeLang
                    ? "border-primary/60 bg-primary/15 text-primary"
                    : "border-border/60 bg-background/40 text-muted-foreground hover:text-foreground",
                )}
              >
                {lang?.name ?? slug} ({count})
              </button>
            )
          })}
        </div>
      </section>

      {filtered.length === 0 ? (
        <Empty className="rounded-2xl border border-border/60 bg-card/40">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Bookmark className="h-6 w-6" />
            </EmptyMedia>
            <EmptyTitle>No bookmarks here</EmptyTitle>
            <EmptyDescription>
              Try clearing your filters, or open a lesson and use the bookmark icon to save it for later.
            </EmptyDescription>
          </EmptyHeader>
          <Button asChild>
            <Link href="/learn/python">Browse Python lessons</Link>
          </Button>
        </Empty>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((b) => {
            const lang = langOf(b.langSlug)
            return (
              <li
                key={b.id}
                className="gradient-border group flex flex-col gap-3 rounded-2xl border border-border/60 bg-card/50 p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br text-xs font-semibold text-primary-foreground",
                      lang?.accent ?? "from-primary to-accent",
                    )}
                  >
                    {lang?.icon ?? "·"}
                  </span>
                  <button
                    onClick={() => setItems((prev) => prev.filter((x) => x.id !== b.id))}
                    aria-label="Remove bookmark"
                    className="text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    {lang?.name} · {b.topicLabel}
                  </div>
                  <h3 className="mt-1 text-base font-semibold leading-snug">{b.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{b.blurb}</p>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {b.minutes} min
                  </span>
                  <span>Saved {b.added}</span>
                </div>
                <Button
                  asChild
                  variant="outline"
                  className="mt-1 w-full justify-center gap-2 border-border/60 bg-background/40 hover:bg-background/70"
                >
                  <Link href={`/learn/${b.langSlug}/${b.topicSlug}`}>
                    <BookOpen className="h-4 w-4" /> Open lesson
                  </Link>
                </Button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
