"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Notebook, Pin, PinOff, Plus, Search, Tag, Trash2 } from "lucide-react"
import { PageHeader } from "@/components/site/page-header"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type Note = {
  id: string
  title: string
  body: string
  tags: string[]
  language?: string
  langSlug?: string
  topicSlug?: string
  pinned: boolean
  updated: string
}

const seed: Note[] = [
  {
    id: "1",
    title: "Why decorators feel weird at first",
    body:
      "A decorator is just a function that takes a function and returns a new one. The @ sign is sugar for `func = decorator(func)`. The hard part is reading them top-to-bottom — they actually run bottom-to-top.",
    tags: ["python", "functions"],
    language: "Python",
    langSlug: "python",
    topicSlug: "functions",
    pinned: true,
    updated: "2 hours ago",
  },
  {
    id: "2",
    title: "async / await vs Promise.then",
    body:
      "await pauses the function it's in, not the whole program. Other code (like UI updates) keeps running. Promise.then is just a different shape of the same thing.",
    tags: ["javascript", "async"],
    language: "JavaScript",
    langSlug: "javascript",
    topicSlug: "async",
    pinned: true,
    updated: "Yesterday",
  },
  {
    id: "3",
    title: "Form validation patterns",
    body:
      "Pair `required`, `type=\"email\"`, `pattern`, and `:invalid` to get free, accessible validation without writing JS.",
    tags: ["html", "forms"],
    language: "HTML",
    langSlug: "html",
    topicSlug: "forms",
    pinned: false,
    updated: "3 days ago",
  },
  {
    id: "4",
    title: "List vs tuple in Python",
    body:
      "Lists are mutable, tuples are not. Use tuples for fixed-size records (like coordinates), lists for collections that grow.",
    tags: ["python"],
    language: "Python",
    langSlug: "python",
    topicSlug: "data-types",
    pinned: false,
    updated: "5 days ago",
  },
  {
    id: "5",
    title: "Big-O quick refresher",
    body: "O(1) constant, O(log n) halving, O(n) linear, O(n log n) good sort, O(n²) nested loops, O(2ⁿ) recursion explosion.",
    tags: ["dsa", "career"],
    pinned: false,
    updated: "1 week ago",
  },
]

export default function NotesPage() {
  const [notes, setNotes] = useState(seed)
  const [query, setQuery] = useState("")
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [draftTitle, setDraftTitle] = useState("")
  const [draftBody, setDraftBody] = useState("")
  const [draftTags, setDraftTags] = useState("")

  const allTags = useMemo(() => {
    const set = new Set<string>()
    notes.forEach((n) => n.tags.forEach((t) => set.add(t)))
    return Array.from(set).sort()
  }, [notes])

  const filtered = useMemo(() => {
    let out = notes
    if (activeTag) out = out.filter((n) => n.tags.includes(activeTag))
    if (query.trim()) {
      const q = query.toLowerCase()
      out = out.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.body.toLowerCase().includes(q) ||
          n.tags.some((t) => t.includes(q)),
      )
    }
    return out.sort((a, b) => Number(b.pinned) - Number(a.pinned))
  }, [notes, query, activeTag])

  function addNote() {
    if (!draftTitle.trim()) return
    setNotes((prev) => [
      {
        id: String(Date.now()),
        title: draftTitle,
        body: draftBody,
        tags: draftTags
          .split(",")
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean),
        pinned: false,
        updated: "Just now",
      },
      ...prev,
    ])
    setDraftTitle("")
    setDraftBody("")
    setDraftTags("")
    setOpen(false)
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-8 md:py-10">
      <PageHeader
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Notes" }]}
        eyebrow="Your second brain"
        title="My notes"
        description="Capture insights as you learn. Search, tag, and pin the ones you want to revisit."
      >
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-95">
              <Plus className="h-4 w-4" />
              New note
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New note</DialogTitle>
              <DialogDescription>Quickly capture an idea or insight.</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4">
              <Field>
                <FieldLabel htmlFor="note-title">Title</FieldLabel>
                <Input
                  id="note-title"
                  placeholder="A short, clear title"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="note-body">Body</FieldLabel>
                <Textarea
                  id="note-body"
                  rows={6}
                  placeholder="What did you just learn?"
                  value={draftBody}
                  onChange={(e) => setDraftBody(e.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="note-tags">Tags</FieldLabel>
                <Input
                  id="note-tags"
                  placeholder="comma, separated, tags"
                  value={draftTags}
                  onChange={(e) => setDraftTags(e.target.value)}
                />
              </Field>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={addNote}
                className="bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-95"
              >
                Save note
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PageHeader>

      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <InputGroup className="sm:max-w-md">
          <InputGroupAddon>
            <Search className="h-4 w-4 text-muted-foreground" />
          </InputGroupAddon>
          <InputGroupInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes"
            aria-label="Search notes"
          />
        </InputGroup>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setActiveTag(null)}
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-xs transition-colors",
              activeTag === null
                ? "border-primary/60 bg-primary/15 text-primary"
                : "border-border/60 bg-background/40 text-muted-foreground hover:text-foreground",
            )}
          >
            All
          </button>
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTag(t === activeTag ? null : t)}
              className={cn(
                "flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs transition-colors",
                t === activeTag
                  ? "border-primary/60 bg-primary/15 text-primary"
                  : "border-border/60 bg-background/40 text-muted-foreground hover:text-foreground",
              )}
            >
              <Tag className="h-3 w-3" />
              {t}
            </button>
          ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <Empty className="rounded-2xl border border-border/60 bg-card/40">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Notebook className="h-6 w-6" />
            </EmptyMedia>
            <EmptyTitle>No notes match</EmptyTitle>
            <EmptyDescription>Try a different search or tag, or jot down something new.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((n) => (
            <li
              key={n.id}
              className="gradient-border group flex flex-col gap-3 rounded-2xl border border-border/60 bg-card/50 p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-semibold leading-snug">{n.title}</h3>
                <button
                  onClick={() =>
                    setNotes((prev) => prev.map((x) => (x.id === n.id ? { ...x, pinned: !x.pinned } : x)))
                  }
                  className="text-muted-foreground hover:text-primary"
                  aria-label={n.pinned ? "Unpin note" : "Pin note"}
                >
                  {n.pinned ? <Pin className="h-4 w-4 text-primary" /> : <PinOff className="h-4 w-4" />}
                </button>
              </div>
              <p className="line-clamp-4 text-sm leading-relaxed text-muted-foreground">{n.body}</p>
              <div className="mt-auto flex flex-wrap items-center gap-1.5">
                {n.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border/60 bg-background/40 px-2 py-0.5 text-[11px] text-muted-foreground"
                  >
                    #{t}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-border/40 pt-3 text-xs text-muted-foreground">
                {n.langSlug && n.topicSlug ? (
                  <Link
                    href={`/learn/${n.langSlug}/${n.topicSlug}`}
                    className="flex items-center gap-1 hover:text-foreground"
                  >
                    {n.language} <ArrowUpRight className="h-3 w-3" />
                  </Link>
                ) : (
                  <span>—</span>
                )}
                <div className="flex items-center gap-2">
                  <span>{n.updated}</span>
                  <button
                    onClick={() => setNotes((prev) => prev.filter((x) => x.id !== n.id))}
                    aria-label="Delete note"
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
