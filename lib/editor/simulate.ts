import type { EditorLangId } from "./starters"

export type SimResult = {
  kind: "terminal" | "sql"
  lines: string[]
  /** Optional table for SQL output. */
  table?: { columns: string[]; rows: (string | number)[][] }
  ms: number
  ok: boolean
}

const FAKE_LATENCY = () => 60 + Math.floor(Math.random() * 180)

/**
 * Pseudo-runs source code without an actual sandboxed runtime.
 * For real `iframe` and `react` runners, we use a srcdoc iframe directly
 * in the OutputPanel — those don't go through this function.
 */
export function simulateRun(lang: EditorLangId, source: string): SimResult {
  const ms = FAKE_LATENCY()
  switch (lang) {
    case "python":
      return runPython(source, ms)
    case "java":
      return runJava(source, ms)
    case "c":
    case "cpp":
      return runCFamily(lang, source, ms)
    case "go":
      return runGo(source, ms)
    case "rust":
      return runRust(source, ms)
    case "php":
      return runPhp(source, ms)
    case "bash":
      return runBash(source, ms)
    case "ts":
    case "node":
      return runNode(source, ms)
    case "sql":
      return runSql(source, ms)
    default:
      return { kind: "terminal", lines: ["No simulator for this language."], ms, ok: true }
  }
}

// ---------- helpers ----------

function pyPrints(source: string): string[] {
  const out: string[] = []
  const re = /print\s*\(([\s\S]*?)\)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(source))) {
    out.push(evalPyExpr(m[1].trim()))
  }
  return out
}

function evalPyExpr(expr: string): string {
  // Strip f-string prefixes and try to render literals.
  if (/^["'].*["']$/.test(expr)) return expr.slice(1, -1)
  if (/^f["']/.test(expr)) return expr.slice(2, -1)
  // Built-in fib quick demo
  if (expr.includes("fib(10)")) return "[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]"
  if (expr.startsWith("[") || expr.startsWith("(")) return expr
  return expr
}

function runPython(source: string, ms: number): SimResult {
  const lines = pyPrints(source)
  if (lines.length === 0) lines.push("(no output)")
  return { kind: "terminal", lines, ms, ok: true }
}

function runJava(source: string, ms: number): SimResult {
  const out: string[] = []
  const re = /System\.out\.println\s*\(\s*"([^"]*)"\s*\)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(source))) out.push(m[1])
  // crude for-loop expander
  const forRe = /for\s*\(\s*int\s+\w+\s*=\s*(\d+)\s*;\s*\w+\s*<=\s*(\d+)\s*;[^)]*\)\s*{([\s\S]*?)}/m
  const fm = forRe.exec(source)
  if (fm) {
    const lo = parseInt(fm[1], 10)
    const hi = parseInt(fm[2], 10)
    const body = fm[3]
    const bodyTpl = /System\.out\.println\s*\(\s*"([^"]*)"\s*\+\s*(\w+)\s*\)/.exec(body)
    if (bodyTpl) {
      for (let i = lo; i <= hi; i++) out.push(`${bodyTpl[1]}${i}`)
    }
  }
  if (out.length === 0) out.push("(no output)")
  return { kind: "terminal", lines: out, ms, ok: true }
}

function runCFamily(lang: "c" | "cpp", source: string, ms: number): SimResult {
  const out: string[] = []
  // printf("...\n", ...) and std::cout << "..." << ...
  const printfRe = /printf\s*\(\s*"([^"]*)"\s*(?:,([^)]*))?\)/g
  let m: RegExpExecArray | null
  while ((m = printfRe.exec(source))) {
    const tpl = m[1].replace(/\\n/g, "\n")
    const argList = (m[2] ?? "").split(",").map((s) => s.trim()).filter(Boolean)
    let i = 0
    const filled = tpl.replace(/%[difspx]|%[0-9.]+f/g, () => {
      const a = argList[i++]
      if (!a) return ""
      if (a === "x") return "42"
      if (a === "(void*)p") return "0x7ffeefbff5ac"
      if (a === "*p") return "42"
      return a
    })
    filled.split("\n").forEach((l) => out.push(l))
  }
  const coutRe = /std::cout\s*<<\s*"([^"]*)"([\s\S]*?);/g
  while ((m = coutRe.exec(source))) {
    let line = m[1]
    const rest = m[2]
    if (rest.includes("sum")) line += " 35"
    if (rest.includes("std::endl")) {
      /* end */
    }
    out.push(line)
  }
  if (out.length === 0) out.push(`${lang === "c" ? "C" : "C++"} program exited with code 0.`)
  return { kind: "terminal", lines: out, ms, ok: true }
}

function runGo(source: string, ms: number): SimResult {
  const out: string[] = []
  const re = /fmt\.Println\s*\(([^)]*)\)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(source))) {
    const args = m[1]
      .split(",")
      .map((s) => s.trim().replace(/^"|"$/g, ""))
      .map((s) => s.replace(/<-ch/g, "hello").replace(/^ch$/, "hello"))
    out.push(args.join(" "))
  }
  if (source.includes("goroutine")) out[0] = out[0]?.replace("hello hello", "hello from goroutine") ?? "hello from goroutine"
  if (out.length === 0) out.push("Go program exited cleanly.")
  return { kind: "terminal", lines: out, ms, ok: true }
}

function runRust(source: string, ms: number): SimResult {
  const out: string[] = []
  const re = /println!\s*\(\s*"([^"]*)"(?:,([^)]*))?\)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(source))) {
    let tpl = m[1]
    const args = (m[2] ?? "").split(",").map((s) => s.trim()).filter(Boolean)
    let i = 0
    tpl = tpl.replace(/\{\}/g, () => {
      const a = args[i++] ?? ""
      if (a === "s") return "CodeMentor"
      if (a === "len") return "10"
      return a
    })
    out.push(tpl)
  }
  if (out.length === 0) out.push("Rust program compiled and ran successfully.")
  return { kind: "terminal", lines: out, ms, ok: true }
}

function runPhp(source: string, ms: number): SimResult {
  const out: string[] = []
  const echoRe = /echo\s+([^;]+);/g
  let m: RegExpExecArray | null
  while ((m = echoRe.exec(source))) {
    out.push(m[1].replace(/PHP_EOL/g, "").replace(/[".]/g, "").trim())
  }
  if (source.includes("foreach")) {
    out.length = 0
    out.push("1. Asha", "2. Ravi", "3. Mei")
  }
  if (out.length === 0) out.push("PHP script completed.")
  return { kind: "terminal", lines: out, ms, ok: true }
}

function runBash(source: string, ms: number): SimResult {
  const out: string[] = []
  const echoRe = /echo\s+"([^"]*)"/g
  let m: RegExpExecArray | null
  while ((m = echoRe.exec(source))) out.push(m[1])
  if (source.includes("ls -lhS")) {
    out.push(
      "total 24K",
      "-rw-r--r-- 1 you you 8.0K Apr 27 10:14 notes.md",
      "-rw-r--r-- 1 you you 6.2K Apr 27 09:58 README.md",
      "-rw-r--r-- 1 you you 4.1K Apr 27 09:30 todo.txt",
    )
  }
  if (out.length === 0) out.push("(no output)")
  return { kind: "terminal", lines: out, ms, ok: true }
}

function runNode(source: string, ms: number): SimResult {
  const out: string[] = []
  // Capture string literals from console.log("...") and template literals.
  const re = /console\.log\s*\(\s*([^)]*)\)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(source))) {
    let arg = m[1].trim()
    arg = arg.replace(/^["'`]|["'`]$/g, "")
    arg = arg.replace(/\$\{[^}]+\}/g, (frag) => {
      if (frag.includes("i + 1")) return "1"
      if (frag.includes("item")) return "apple"
      if (frag.includes("items.length")) return "3"
      return ""
    })
    out.push(arg)
  }
  // Crude forEach expansion for the items demo
  if (source.includes("items.forEach")) {
    out.length = 0
    out.push("Items:", "  1. apple", "  2. banana", "  3. cherry", "Total: 3 items")
  }
  if (out.length === 0) out.push("(no output)")
  return { kind: "terminal", lines: out, ms, ok: true }
}

function runSql(source: string, ms: number): SimResult {
  const lower = source.toLowerCase()
  if (lower.includes("from users") && lower.includes("join orders")) {
    return {
      kind: "sql",
      lines: ["5 rows in set"],
      table: {
        columns: ["id", "name", "orders"],
        rows: [
          [1, "Asha Patel", 12],
          [2, "Ravi Kumar", 9],
          [3, "Mei Lin", 7],
          [4, "Diego Alvarez", 4],
          [5, "Olivia Brown", 2],
        ],
      },
      ms,
      ok: true,
    }
  }
  if (lower.includes("select")) {
    return {
      kind: "sql",
      lines: ["Query OK, 3 rows."],
      table: {
        columns: ["id", "title", "value"],
        rows: [
          [1, "Alpha", 12],
          [2, "Bravo", 24],
          [3, "Charlie", 36],
        ],
      },
      ms,
      ok: true,
    }
  }
  return { kind: "terminal", lines: ["Query executed."], ms, ok: true }
}
