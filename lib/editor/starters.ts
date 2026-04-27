export type EditorLangId =
  | "html"
  | "css"
  | "js"
  | "ts"
  | "python"
  | "java"
  | "c"
  | "cpp"
  | "go"
  | "rust"
  | "php"
  | "sql"
  | "bash"
  | "react"
  | "node"

export type EditorLang = {
  id: EditorLangId
  name: string
  short: string
  ext: string
  badge?: "Hot" | "New"
  /** How we "run" this language. */
  runner: "iframe" | "react" | "terminal" | "sql"
}

export const EDITOR_LANGUAGES: EditorLang[] = [
  { id: "html", name: "HTML / CSS / JS", short: "HTML", ext: ".html", runner: "iframe", badge: "Hot" },
  { id: "css", name: "CSS", short: "CSS", ext: ".css", runner: "iframe" },
  { id: "js", name: "JavaScript", short: "JS", ext: ".js", runner: "iframe", badge: "Hot" },
  { id: "ts", name: "TypeScript", short: "TS", ext: ".ts", runner: "terminal" },
  { id: "python", name: "Python", short: "Py", ext: ".py", runner: "terminal", badge: "Hot" },
  { id: "java", name: "Java", short: "Jv", ext: ".java", runner: "terminal" },
  { id: "c", name: "C", short: "C", ext: ".c", runner: "terminal" },
  { id: "cpp", name: "C++", short: "C++", ext: ".cpp", runner: "terminal" },
  { id: "go", name: "Go", short: "Go", ext: ".go", runner: "terminal", badge: "New" },
  { id: "rust", name: "Rust", short: "Rs", ext: ".rs", runner: "terminal", badge: "New" },
  { id: "php", name: "PHP", short: "Php", ext: ".php", runner: "terminal" },
  { id: "sql", name: "SQL", short: "SQL", ext: ".sql", runner: "sql" },
  { id: "bash", name: "Bash", short: "Sh", ext: ".sh", runner: "terminal" },
  { id: "react", name: "React", short: "Re", ext: ".jsx", runner: "react", badge: "Hot" },
  { id: "node", name: "Node.js", short: "Nd", ext: ".js", runner: "terminal" },
]

export const EDITOR_LANG_BY_ID: Record<EditorLangId, EditorLang> = EDITOR_LANGUAGES.reduce(
  (acc, l) => {
    acc[l.id] = l
    return acc
  },
  {} as Record<EditorLangId, EditorLang>,
)

export const STARTER_CODE: Record<EditorLangId, string> = {
  html: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Hello from CodeMentor</title>
    <style>
      body {
        font-family: system-ui, sans-serif;
        background: #0f1117;
        color: #e6e7ea;
        display: grid;
        place-items: center;
        min-height: 100vh;
        margin: 0;
      }
      .card {
        padding: 2rem 2.5rem;
        border-radius: 14px;
        background: linear-gradient(135deg, #6366f1, #ec4899);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
      }
      h1 { margin: 0 0 .5rem; }
      p { margin: 0; opacity: .9; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>Hello, World</h1>
      <p>Edit me on the left and press Run.</p>
    </div>
  </body>
</html>
`,
  css: `/* Drop me into an HTML page */
body {
  font-family: system-ui, sans-serif;
  background: #0f1117;
  color: #e6e7ea;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}

.card {
  padding: 2rem 2.5rem;
  border-radius: 14px;
  background: linear-gradient(135deg, #6366f1, #ec4899);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
}
`,
  js: `// Run me with the green button.
async function getJoke() {
  const res = await fetch("https://official-joke-api.appspot.com/random_joke");
  const data = await res.json();
  return \`\${data.setup} — \${data.punchline}\`;
}

document.body.style.cssText = "font-family: system-ui; background:#0f1117; color:#e6e7ea; padding:2rem;";
document.body.innerHTML = "<h2>Loading a joke...</h2>";

getJoke()
  .then((joke) => {
    document.body.innerHTML = \`<h2>Joke of the run</h2><p>\${joke}</p>\`;
  })
  .catch(() => {
    document.body.innerHTML = "<p>Could not fetch joke. Are you offline?</p>";
  });
`,
  ts: `// TypeScript — type-checked at compile time.
type User = { name: string; level: number };

function greet(u: User): string {
  return \`Hi \${u.name}, you are at level \${u.level}.\`;
}

const me: User = { name: "Karanam", level: 14 };
console.log(greet(me));
`,
  python: `# Fibonacci — classic warm-up.
def fib(n: int) -> list[int]:
    seq = [0, 1]
    while len(seq) < n:
        seq.append(seq[-1] + seq[-2])
    return seq

if __name__ == "__main__":
    print("First 10 fibonacci numbers:")
    print(fib(10))
`,
  java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, CodeMentor!");
        for (int i = 1; i <= 5; i++) {
            System.out.println("Loop " + i);
        }
    }
}
`,
  c: `#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;
    printf("Value of x: %d\\n", x);
    printf("Pointer p:  %p\\n", (void*)p);
    printf("*p:         %d\\n", *p);
    return 0;
}
`,
  cpp: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> nums = {3, 1, 4, 1, 5, 9, 2, 6};
    int sum = 0;
    for (int n : nums) sum += n;
    std::cout << "Sum is " << sum << std::endl;
    return 0;
}
`,
  go: `package main

import (
    "fmt"
    "time"
)

func say(s string, ch chan<- string) {
    time.Sleep(50 * time.Millisecond)
    ch <- s
}

func main() {
    ch := make(chan string, 2)
    go say("hello", ch)
    go say("from goroutine", ch)
    fmt.Println(<-ch, <-ch)
}
`,
  rust: `fn main() {
    let s = String::from("CodeMentor");
    let len = compute_length(&s);
    println!("'{}' is {} chars long.", s, len);
}

fn compute_length(s: &String) -> usize {
    s.len()
}
`,
  php: `<?php
$names = ["Asha", "Ravi", "Mei"];
foreach ($names as $i => $name) {
    echo ($i + 1) . ". " . $name . PHP_EOL;
}
`,
  sql: `-- Simple JOIN example
SELECT u.id, u.name, COUNT(o.id) AS orders
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.id, u.name
ORDER BY orders DESC
LIMIT 5;
`,
  bash: `#!/usr/bin/env bash
set -euo pipefail

echo "Listing top 3 largest files in current dir..."
ls -lhS | head -n 4

echo "Done."
`,
  react: `import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div style={{
      fontFamily: "system-ui",
      padding: "2rem",
      background: "#0f1117",
      color: "#e6e7ea",
      minHeight: "100vh"
    }}>
      <h2>You clicked {count} times</h2>
      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "0.6rem 1rem",
          borderRadius: 8,
          border: "none",
          background: "linear-gradient(135deg, #6366f1, #ec4899)",
          color: "white",
          cursor: "pointer"
        }}
      >
        Click me
      </button>
    </div>
  );
}
`,
  node: `// Node.js — server-side JavaScript.
const items = ["apple", "banana", "cherry"];

console.log("Items:");
items.forEach((item, i) => {
  console.log(\`  \${i + 1}. \${item}\`);
});

console.log(\`Total: \${items.length} items\`);
`,
}
