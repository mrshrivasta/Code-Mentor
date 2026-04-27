"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { ArrowRight, Bot, MessageSquare, Send, Sparkles, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { answer, suggestionPool, type ChatLink } from "@/lib/chatbot/knowledge"

type Message = {
  id: string
  from: "user" | "ai"
  text: string
  links?: ChatLink[]
}

const greetingByPath: Array<{ test: (p: string) => boolean; greeting: string }> = [
  {
    test: (p) => p.startsWith("/learn/"),
    greeting:
      "I see you're inside a lesson. Stuck on something? Ask me to explain a concept, give an example, or quiz you on it.",
  },
  {
    test: (p) => p.startsWith("/practice"),
    greeting: "Practice time — want a hint, an explanation, or a harder version of the question?",
  },
  {
    test: (p) => p.startsWith("/dashboard"),
    greeting:
      "Welcome back. I can recommend what to study next, jump you into a track, or explain anything that came up yesterday.",
  },
  {
    test: () => true,
    greeting:
      "Hey there. I'm CodeMentor's in-app assistant — ask me to explain code, answer questions, or take you anywhere in the app.",
  },
]

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export function Chatbot() {
  const router = useRouter()
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [typing, setTyping] = useState(false)
  const [suggestions, setSuggestions] = useState<string[]>(() => suggestionPool.slice(0, 3))
  const scrollRef = useRef<HTMLDivElement>(null)

  // Only after mount: shuffle suggestions for variety. This avoids SSR/CSR mismatch.
  useEffect(() => {
    setMounted(true)
    const shuffled = [...suggestionPool].sort(() => Math.random() - 0.5)
    setSuggestions(shuffled.slice(0, 3))
  }, [])

  // Initialize / reset greeting when chat opens or path changes
  useEffect(() => {
    if (!open || messages.length > 0) return
    const greeting = (greetingByPath.find((g) => g.test(pathname ?? "/")) ?? greetingByPath.at(-1))!.greeting
    setMessages([
      {
        id: makeId("ai"),
        from: "ai",
        text: greeting,
        links: contextLinks(pathname ?? "/"),
      },
    ])
  }, [open, pathname, messages.length])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, typing, open])

  function handleSend(text?: string) {
    const value = (text ?? input).trim()
    if (!value) return
    const userMsg: Message = { id: makeId("user"), from: "user", text: value }
    setMessages((m) => [...m, userMsg])
    setInput("")
    setTyping(true)

    const reply = answer(value)
    // Light async to feel like a real assistant typing
    window.setTimeout(
      () => {
        setTyping(false)
        const aiMsg: Message = {
          id: makeId("ai"),
          from: "ai",
          text: reply.text,
          links: reply.links,
        }
        setMessages((m) => [...m, aiMsg])

        // If there's exactly one navigation link and the user clearly asked for nav, auto-route
        const navIntent = /^(go to|take me to|open|navigate to|jump to|bring up)\b/i.test(value)
        if (navIntent && reply.links?.length === 1) {
          window.setTimeout(() => router.push(reply.links![0].href), 600)
        }
      },
      Math.min(900 + value.length * 6, 1600),
    )
  }

  function clearChat() {
    setMessages([])
  }

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full",
          "bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-xl shadow-primary/30",
          "transition-transform hover:scale-105 active:scale-95",
        )}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        aria-expanded={open}
      >
        {open ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-accent" />
          </span>
        )}
      </button>

      <div
        className={cn(
          "fixed bottom-24 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm origin-bottom-right",
          "transition-all duration-200",
          open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0",
        )}
        role="dialog"
        aria-label="Ask AI Assistant"
        aria-hidden={!open}
      >
        {mounted ? (
        <div className="glass gradient-border flex h-[560px] max-h-[80vh] flex-col overflow-hidden rounded-2xl border border-border/60 shadow-2xl shadow-black/30">
          <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
                <Bot className="h-4 w-4 text-primary-foreground" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-emerald-400" />
              </span>
              <div className="leading-tight">
                <div className="text-sm font-semibold">Ask AI Mentor</div>
                <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Sparkles className="h-3 w-3 text-primary" />
                  Trained on your tracks · Online
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-[11px] text-muted-foreground"
                onClick={clearChat}
                aria-label="Clear conversation"
              >
                Clear
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 scrollbar-thin">
            {messages.map((m) => (
              <MessageBubble key={m.id} message={m} />
            ))}
            {typing && <TypingIndicator />}
          </div>

          <div className="border-t border-border/60 px-3 pt-2">
            <div className="flex flex-wrap gap-1.5 pb-2">
              {suggestions.map((p) => (
                <button
                  key={p}
                  onClick={() => handleSend(p)}
                  className="rounded-full border border-border/60 bg-card/40 px-2.5 py-1 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSend()
            }}
            className="flex items-center gap-2 border-t border-border/60 px-3 py-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything…"
              className="flex-1 bg-transparent px-2 text-sm placeholder:text-muted-foreground focus:outline-none"
              aria-label="Message"
            />
            <Button
              type="submit"
              size="icon"
              className="h-9 w-9 bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-90"
              aria-label="Send"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
        ) : null}
      </div>
    </>
  )
}

function contextLinks(pathname: string): ChatLink[] {
  if (pathname.startsWith("/learn/")) {
    return [
      { label: "Quick quiz", href: "/practice/quiz" },
      { label: "Take notes", href: "/notes" },
    ]
  }
  if (pathname.startsWith("/practice")) {
    return [
      { label: "Mistake tracker", href: "/practice/mistakes" },
      { label: "Daily missions", href: "/missions" },
    ]
  }
  return [
    { label: "Continue learning", href: "/dashboard" },
    { label: "Daily missions", href: "/missions" },
  ]
}

function MessageBubble({ message }: { message: Message }) {
  const isAi = message.from === "ai"
  return (
    <div className={cn("flex items-end gap-2", isAi ? "justify-start" : "justify-end")}>
      {isAi && (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
          <Bot className="h-3.5 w-3.5 text-primary-foreground" />
        </span>
      )}
      <div
        className={cn(
          "max-w-[80%] space-y-2 rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
          isAi
            ? "rounded-bl-sm bg-card text-card-foreground"
            : "rounded-br-sm bg-gradient-to-br from-primary to-accent text-primary-foreground",
        )}
      >
        <p className="whitespace-pre-wrap">{message.text}</p>
        {isAi && message.links && message.links.length > 0 && (
          <div className="flex flex-col gap-1 pt-1">
            {message.links.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className="group inline-flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-background/40 px-2.5 py-1.5 text-[12px] font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/10"
              >
                <span>{link.label}</span>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
        <Bot className="h-3.5 w-3.5 text-primary-foreground" />
      </span>
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-card px-3.5 py-2.5">
        <Dot delay={0} />
        <Dot delay={150} />
        <Dot delay={300} />
      </div>
    </div>
  )
}

function Dot({ delay }: { delay: number }) {
  return (
    <span
      className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground"
      style={{ animationDelay: `${delay}ms`, animationDuration: "1s" }}
    />
  )
}
