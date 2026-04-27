import type { Metadata } from "next"
import { EditorWorkspace } from "@/components/editor/editor-workspace"

export const metadata: Metadata = {
  title: "Code Editor",
  description:
    "A built-in browser code editor for HTML, CSS, JS, Python, Java, C, C++, Go, Rust, PHP, SQL, Bash, React and Node.js — with live preview, simulated runners, and shareable snippets.",
}

export default function EditorPage() {
  return (
    <div className="space-y-6">
      <header className="text-center space-y-2 max-w-2xl mx-auto pt-2">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-balance">Code Editor</h1>
        <p className="text-sm text-muted-foreground text-pretty">
          Write, run and share code in 14 languages — right in your browser. No setup, no account needed.
        </p>
      </header>

      <EditorWorkspace />
    </div>
  )
}
