"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  Eraser,
  Home,
  Lightbulb,
  Play,
  Save,
  Settings2,
  Share2,
  Wand2,
  X,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { EDITOR_LANGUAGES, EDITOR_LANG_BY_ID, STARTER_CODE, type EditorLangId } from "@/lib/editor/starters"
import { simulateRun, type SimResult } from "@/lib/editor/simulate"

type EditorOptions = {
  autoRun: boolean
  showLineNumbers: boolean
  wordWrap: boolean
  fontSize: 12 | 14 | 16 | 18
  tabSize: 2 | 4
  showExecTime: boolean
  aiHints: boolean
}

const DEFAULT_OPTS: EditorOptions = {
  autoRun: false,
  showLineNumbers: true,
  wordWrap: false,
  fontSize: 14,
  tabSize: 2,
  showExecTime: true,
  aiHints: true,
}

const STORAGE_KEY = "codementor-editor-options-v1"

export function EditorWorkspace() {
  const { toast } = useToast()
  const [lang, setLang] = useState<EditorLangId>("html")
  const [code, setCode] = useState<string>(STARTER_CODE.html)
  const [opts, setOpts] = useState<EditorOptions>(DEFAULT_OPTS)
  const [optsOpen, setOptsOpen] = useState(false)
  const [simOutput, setSimOutput] = useState<SimResult | null>(null)
  const [previewKey, setPreviewKey] = useState(0)
  const [running, setRunning] = useState(false)
  const [hint, setHint] = useState<string | null>(null)
  const codeRef = useRef<HTMLTextAreaElement>(null)
  const [scrollTop, setScrollTop] = useState(0)

  // Load saved options
  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null
      if (raw) setOpts({ ...DEFAULT_OPTS, ...JSON.parse(raw) })
    } catch {
      /* ignore */
    }
  }, [])

  // Persist options
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(opts))
    } catch {
      /* ignore */
    }
  }, [opts])

  // Switch language → load starter
  function switchLang(next: EditorLangId) {
    if (lang === next) return
    setLang(next)
    setCode(STARTER_CODE[next])
    setSimOutput(null)
    setHint(null)
  }

  const meta = EDITOR_LANG_BY_ID[lang]

  const detectHint = useCallback(
    (src: string): string | null => {
      if (!opts.aiHints) return null
      const lines = src.split("\n")
      // very lightweight, language-aware, no judgement
      if (lang === "js" || lang === "ts" || lang === "node") {
        for (let i = 0; i < lines.length; i++) {
          const l = lines[i].trim()
          if (
            l &&
            !l.startsWith("//") &&
            !l.endsWith(";") &&
            !l.endsWith("{") &&
            !l.endsWith("}") &&
            !l.endsWith(",") &&
            !l.endsWith(")") &&
            /^(let|const|var|return|console)\b/.test(l)
          ) {
            return `Looks like a semicolon might be missing on line ${i + 1}.`
          }
        }
      }
      if (lang === "python") {
        for (let i = 0; i < lines.length; i++) {
          const l = lines[i]
          if (/^(def|if|elif|else|for|while|class)\b.*[^:]\s*$/.test(l.trim())) {
            return `Python blocks usually end with a colon — check line ${i + 1}.`
          }
        }
      }
      if ((lang === "c" || lang === "cpp") && !src.includes("return 0")) {
        return "Heads up: main() in C / C++ should usually end with `return 0;`."
      }
      return null
    },
    [lang, opts.aiHints],
  )

  // Recompute hint when code/lang/option changes
  useEffect(() => {
    setHint(detectHint(code))
  }, [code, detectHint])

  // ---- Run ----
  const handleRun = useCallback(() => {
    setRunning(true)
    setTimeout(() => {
      if (meta.runner === "iframe" || meta.runner === "react") {
        setPreviewKey((k) => k + 1)
        setSimOutput(null)
      } else {
        setSimOutput(simulateRun(lang, code))
      }
      setRunning(false)
    }, 80)
  }, [code, lang, meta.runner])

  // Keyboard shortcuts
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const ctrl = e.ctrlKey || e.metaKey
      if (ctrl && e.key === "Enter") {
        e.preventDefault()
        handleRun()
      } else if (ctrl && e.key.toLowerCase() === "s") {
        e.preventDefault()
        handleSave()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handleRun, code, lang])

  // Auto-run debounce
  useEffect(() => {
    if (!opts.autoRun) return
    const t = setTimeout(() => handleRun(), 500)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, opts.autoRun, lang])

  // Sync line numbers scroll
  function onCodeScroll() {
    if (!codeRef.current) return
    setScrollTop(codeRef.current.scrollTop)
  }

  // Save → trigger download
  function handleSave() {
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `snippet${meta.ext}`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
    toast({ title: "Saved", description: `Downloaded as snippet${meta.ext}` })
  }

  // Share → fake URL
  function handleShare() {
    const id = Math.random().toString(36).slice(2, 10)
    const url = `${typeof window !== "undefined" ? window.location.origin : ""}/editor/s/${id}`
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url)
    }
    toast({ title: "Link copied", description: url })
  }

  function handleClear() {
    setCode("")
    setSimOutput(null)
    setHint(null)
  }

  function handleFormat() {
    // Very light formatting: trim trailing whitespace and collapse 3+ blank lines.
    const formatted = code
      .split("\n")
      .map((l) => l.replace(/[ \t]+$/g, ""))
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
    setCode(formatted)
    toast({ title: "Formatted", description: "Trimmed whitespace and tidied blank lines." })
  }

  function handleReset() {
    setCode(STARTER_CODE[lang])
    setSimOutput(null)
    setHint(null)
    toast({ title: "Reset", description: "Loaded the starter snippet." })
  }

  // Tab character on Tab key
  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Tab") {
      e.preventDefault()
      const ta = e.currentTarget
      const start = ta.selectionStart
      const end = ta.selectionEnd
      const insert = " ".repeat(opts.tabSize)
      const next = code.slice(0, start) + insert + code.slice(end)
      setCode(next)
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + insert.length
      })
    } else if ((e.ctrlKey || e.metaKey) && e.key === "/") {
      e.preventDefault()
      // Toggle line comment for selection.
      const ta = e.currentTarget
      const start = ta.selectionStart
      const end = ta.selectionEnd
      const before = code.slice(0, start)
      const sel = code.slice(start, end) || code.slice(start, end + 1)
      const after = code.slice(end)
      const prefix = lang === "python" || lang === "bash" || lang === "sql" ? "# " : "// "
      const allCommented = sel.split("\n").every((l) => l.trim().startsWith(prefix.trim()))
      const next = sel
        .split("\n")
        .map((l) => (allCommented ? l.replace(new RegExp("^(\\s*)" + prefix.trim() + "\\s?"), "$1") : prefix + l))
        .join("\n")
      setCode(before + next + after)
    }
  }

  const lineCount = useMemo(() => code.split("\n").length, [code])

  // Iframe srcdoc
  const iframeDoc = useMemo(() => {
    if (meta.runner === "iframe") {
      if (lang === "html") return code
      if (lang === "css") return `<!doctype html><html><head><style>${code}</style></head><body><div class="card"><h1>Hello</h1><p>Styled by your CSS.</p></div></body></html>`
      if (lang === "js") {
        // Wrap the JS in a doc that exposes a basic console.log proxy.
        return `<!doctype html><html><head><meta charset="utf-8"/><style>body{font-family:system-ui;background:#0f1117;color:#e6e7ea;margin:0;padding:1.25rem;}</style></head><body><script>try{${code}}catch(e){document.body.innerText='Error: '+e.message;}</script></body></html>`
      }
    }
    if (meta.runner === "react") {
      return reactPreviewDoc(code)
    }
    return ""
  }, [meta.runner, lang, code])

  return (
    <div className="space-y-6">
      <BrowserChrome>
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-2 border-b border-border/60 bg-card/40 px-3 py-2">
          <div className="flex items-center gap-1">
            <ToolbarBtn onClick={handleReset} icon={Home} label="Reset to starter" />
            <ToolbarBtn onClick={handleFormat} icon={Wand2} label="Format code" />
            <ToolbarBtn onClick={handleSave} icon={Save} label="Save (Ctrl+S)" />
            <ToolbarBtn onClick={handleClear} icon={Eraser} label="Clear" />
            <ToolbarBtn onClick={handleShare} icon={Share2} label="Share link" />
            <ToolbarBtn onClick={() => setOptsOpen((o) => !o)} icon={Settings2} label="Editor options" />
          </div>
          <Button
            type="button"
            onClick={handleRun}
            size="sm"
            className="h-8 gap-1.5 bg-emerald-500 text-emerald-950 shadow-[0_0_0_0_rgba(16,185,129,0.35)] transition-shadow hover:bg-emerald-400 hover:shadow-[0_0_24px_2px_rgba(16,185,129,0.35)]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Run
          </Button>
        </div>

        {/* Language tabs */}
        <LangTabBar lang={lang} onChange={switchLang} />

        {/* Options drawer */}
        {optsOpen && <OptionsDrawer opts={opts} onChange={setOpts} onClose={() => setOptsOpen(false)} />}

        {/* Split pane */}
        <div className="grid min-h-[480px] grid-cols-1 lg:grid-cols-2">
          {/* Code panel */}
          <div className="relative flex flex-col border-b border-border/60 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between px-3 py-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
              <span>main{meta.ext}</span>
              <span>{lineCount} lines</span>
            </div>
            <div className="relative flex flex-1 overflow-hidden bg-[#0e1015]">
              {opts.showLineNumbers && (
                <div
                  aria-hidden
                  className="relative h-full select-none overflow-hidden border-r border-border/60 text-right font-mono text-muted-foreground/60"
                >
                  <div
                    className="px-2 py-3"
                    style={{
                      fontSize: opts.fontSize,
                      lineHeight: 1.55,
                      transform: `translateY(${-scrollTop}px)`,
                      willChange: "transform",
                    }}
                  >
                    {Array.from({ length: lineCount }).map((_, i) => (
                      <div key={i}>{i + 1}</div>
                    ))}
                  </div>
                </div>
              )}
              <textarea
                ref={codeRef}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onScroll={onCodeScroll}
                onKeyDown={onKeyDown}
                spellCheck={false}
                wrap={opts.wordWrap ? "soft" : "off"}
                className={cn(
                  "h-full w-full flex-1 resize-none border-0 bg-transparent px-3 py-3 font-mono text-foreground/90 outline-none",
                  "placeholder:text-muted-foreground/40 focus:outline-none",
                )}
                style={{ fontSize: opts.fontSize, lineHeight: 1.55, tabSize: opts.tabSize }}
                placeholder="Write some code..."
                aria-label={`${meta.name} code editor`}
              />
            </div>
            {hint && (
              <div className="flex items-start gap-2 border-t border-border/60 bg-amber-500/5 px-3 py-2 text-xs text-amber-300">
                <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{hint}</span>
              </div>
            )}
          </div>

          {/* Output panel */}
          <div className="flex flex-col bg-[#0a0c11]">
            <div className="flex items-center justify-between px-3 py-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
              <span>Output</span>
              {opts.showExecTime && simOutput && <span>{simOutput.ms} ms</span>}
              {opts.showExecTime && (meta.runner === "iframe" || meta.runner === "react") && (
                <span>live preview</span>
              )}
            </div>
            <div className="relative flex-1 overflow-hidden">
              {meta.runner === "iframe" || meta.runner === "react" ? (
                <iframe
                  key={previewKey}
                  title="Output preview"
                  className="h-full min-h-[440px] w-full border-0 bg-white"
                  sandbox="allow-scripts"
                  srcDoc={iframeDoc}
                />
              ) : meta.runner === "sql" && simOutput?.kind === "sql" && simOutput.table ? (
                <SqlTable table={simOutput.table} note={simOutput.lines[0]} />
              ) : (
                <Terminal lines={simOutput?.lines ?? ["Press Run to see output."]} running={running} />
              )}
            </div>
          </div>
        </div>
      </BrowserChrome>

      {/* Quick CTAs */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Button
          variant="secondary"
          className="h-12 justify-center bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
          onClick={() => switchLang("html")}
        >
          Try Frontend Editor (HTML / CSS / JS)
        </Button>
        <Button
          variant="secondary"
          className="h-12 justify-center bg-amber-500/15 text-amber-300 hover:bg-amber-500/25"
          onClick={() => switchLang("python")}
        >
          Try Backend Editor (Python / Java / C / C++)
        </Button>
        <Button
          variant="secondary"
          className="h-12 justify-center bg-violet-500/15 text-violet-300 hover:bg-violet-500/25"
          onClick={() => switchLang("sql")}
        >
          Try Database Editor (SQL)
        </Button>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Tip: <kbd className="rounded border border-border/60 bg-card/40 px-1">Ctrl</kbd>+
        <kbd className="rounded border border-border/60 bg-card/40 px-1">Enter</kbd> to run,&nbsp;
        <kbd className="rounded border border-border/60 bg-card/40 px-1">Ctrl</kbd>+
        <kbd className="rounded border border-border/60 bg-card/40 px-1">S</kbd> to save,&nbsp;
        <kbd className="rounded border border-border/60 bg-card/40 px-1">Ctrl</kbd>+
        <kbd className="rounded border border-border/60 bg-card/40 px-1">/</kbd> to comment.
        For deeper lessons, head to <Link href="/learn" className="underline">Learn</Link>.
      </p>
    </div>
  )
}

/* ---------- subcomponents ---------- */

function BrowserChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/40 shadow-2xl">
      <div className="flex items-center gap-2 border-b border-border/60 bg-card/60 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-red-500/80" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-emerald-500/80" aria-hidden />
        <div className="ml-3 flex-1 truncate rounded-md border border-border/60 bg-background/40 px-3 py-1 text-xs text-muted-foreground">
          codementor.app/editor
        </div>
      </div>
      {children}
    </div>
  )
}

function ToolbarBtn({
  onClick,
  icon: Icon,
  label,
}: {
  onClick: () => void
  icon: React.ComponentType<{ className?: string }>
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted/40 hover:text-foreground"
    >
      <Icon className="h-4 w-4" />
    </button>
  )
}

function LangTabBar({
  lang,
  onChange,
}: {
  lang: EditorLangId
  onChange: (id: EditorLangId) => void
}) {
  return (
    <div className="overflow-x-auto border-b border-border/60 bg-card/30">
      <div className="flex min-w-max items-center gap-1 px-2 py-1.5">
        {EDITOR_LANGUAGES.map((l) => {
          const active = lang === l.id
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => onChange(l.id)}
              className={cn(
                "group flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-all duration-150",
                active
                  ? "bg-foreground/10 text-foreground"
                  : "text-muted-foreground hover:bg-muted/40 hover:text-foreground",
              )}
              aria-pressed={active}
            >
              <span className="font-mono text-[10px] text-muted-foreground/80 group-hover:text-foreground">
                {l.short}
              </span>
              <span>{l.name}</span>
              {l.badge && (
                <span
                  className={cn(
                    "rounded px-1 py-0.5 text-[9px] font-semibold uppercase",
                    l.badge === "Hot" ? "bg-rose-500/15 text-rose-300" : "bg-emerald-500/15 text-emerald-300",
                  )}
                >
                  {l.badge}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function OptionsDrawer({
  opts,
  onChange,
  onClose,
}: {
  opts: EditorOptions
  onChange: (o: EditorOptions) => void
  onClose: () => void
}) {
  return (
    <div className="border-b border-border/60 bg-card/50 px-4 py-3">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Editor Options</p>
        <button
          type="button"
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground"
          aria-label="Close options"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4">
        <Toggle id="autorun" label="Auto-run on typing" checked={opts.autoRun} onChange={(v) => onChange({ ...opts, autoRun: v })} />
        <Toggle id="ln" label="Show line numbers" checked={opts.showLineNumbers} onChange={(v) => onChange({ ...opts, showLineNumbers: v })} />
        <Toggle id="wrap" label="Word wrap" checked={opts.wordWrap} onChange={(v) => onChange({ ...opts, wordWrap: v })} />
        <Toggle id="time" label="Show execution time" checked={opts.showExecTime} onChange={(v) => onChange({ ...opts, showExecTime: v })} />
        <Toggle id="ai" label="Enable AI hints" checked={opts.aiHints} onChange={(v) => onChange({ ...opts, aiHints: v })} />
        <SelectInline
          label="Font size"
          value={String(opts.fontSize)}
          options={["12", "14", "16", "18"]}
          onChange={(v) => onChange({ ...opts, fontSize: Number(v) as EditorOptions["fontSize"] })}
        />
        <SelectInline
          label="Tab size"
          value={String(opts.tabSize)}
          options={["2", "4"]}
          onChange={(v) => onChange({ ...opts, tabSize: Number(v) as EditorOptions["tabSize"] })}
        />
      </div>
    </div>
  )
}

function Toggle({
  id,
  label,
  checked,
  onChange,
}: {
  id: string
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <Label htmlFor={id} className="text-muted-foreground">
        {label}
      </Label>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  )
}

function SelectInline({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (v: string) => void
}) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-md border border-border/60 bg-card/60 px-2 py-1 text-xs text-foreground outline-none focus:border-primary"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
            {label.toLowerCase().includes("font") ? "px" : ""}
          </option>
        ))}
      </select>
    </div>
  )
}

function Terminal({ lines, running }: { lines: string[]; running: boolean }) {
  return (
    <pre className="h-full min-h-[440px] w-full overflow-auto bg-black px-4 py-3 font-mono text-[13px] leading-6 text-emerald-300/90">
      <div className="text-muted-foreground/80">$ run</div>
      {running ? (
        <div className="text-muted-foreground/80">Running...</div>
      ) : (
        lines.map((l, i) => <div key={i}>{l}</div>)
      )}
      {!running && <div className="mt-2 text-muted-foreground/60">Process finished.</div>}
    </pre>
  )
}

function SqlTable({
  table,
  note,
}: {
  table: { columns: string[]; rows: (string | number)[][] }
  note?: string
}) {
  return (
    <div className="h-full min-h-[440px] overflow-auto bg-black p-4 font-mono text-sm">
      <table className="w-full border-collapse text-emerald-200">
        <thead>
          <tr>
            {table.columns.map((c) => (
              <th
                key={c}
                className="border-b border-emerald-500/20 px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-emerald-400"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className="hover:bg-emerald-500/5">
              {row.map((cell, j) => (
                <td key={j} className="border-b border-emerald-500/10 px-3 py-2 text-emerald-200/90">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {note && <p className="mt-3 text-xs text-emerald-400/70">{note}</p>}
    </div>
  )
}

function reactPreviewDoc(jsx: string) {
  // Minimal Babel-in-browser preview. Imports are stripped and `useState` is grabbed from window.React.
  const stripped = jsx
    .replace(/^\s*import[^;]+;?\s*$/gm, "")
    .replace(/export\s+default\s+/g, "")
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>body{margin:0;background:#0f1117;color:#e6e7ea;}</style>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  </head>
  <body>
    <div id="root"></div>
    <script type="text/babel" data-presets="env,react">
      const { useState, useEffect, useRef, useMemo, useCallback } = React;
      ${stripped}
      const root = ReactDOM.createRoot(document.getElementById('root'));
      try {
        const Comp = (typeof Counter !== "undefined") ? Counter
          : (typeof App !== "undefined") ? App
          : () => React.createElement('p', { style: { padding: 16 } }, 'Define a component named Counter or App.');
        root.render(React.createElement(Comp));
      } catch (e) {
        document.body.innerText = 'Error: ' + e.message;
      }
    </script>
  </body>
</html>`
}
