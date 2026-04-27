"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"

export function CodeBlock({
  code,
  language = "tsx",
  filename,
  className,
}: {
  code: string
  language?: string
  filename?: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <figure
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border/60 bg-card/60",
        className,
      )}
    >
      <figcaption className="flex items-center justify-between border-b border-border/60 bg-muted/30 px-4 py-2 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          </div>
          <span className="font-mono text-muted-foreground">{filename ?? language}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-md border border-border/60 px-2 py-1 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" /> Copy
            </>
          )}
        </button>
      </figcaption>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed scrollbar-thin">
        <code className="font-mono text-foreground/90">{code}</code>
      </pre>
    </figure>
  )
}
