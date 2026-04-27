import type { CodeSnippet } from "./types"

/**
 * Per-language, per-topic code snippets. Used to fill in real, runnable examples
 * inside the topic templates. Anything missing falls back to a small default.
 */
export const SNIPPETS: Record<string, Record<string, CodeSnippet>> = {
  html: {
    "get-started": {
      filename: "index.html",
      language: "html",
      code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>My first page</title>
  </head>
  <body>
    <h1>Hello, web!</h1>
    <p>This page is just text and tags. That's it.</p>
  </body>
</html>`,
    },
    syntax: {
      filename: "syntax.html",
      language: "html",
      code: `<!-- A tag has an opening, content, and a closing. -->
<a href="https://example.com" target="_blank">Visit example</a>

<!-- Self-closing tags don't need a closing tag. -->
<img src="/cat.jpg" alt="A grey cat" />`,
    },
    variables: {
      filename: "data-attributes.html",
      language: "html",
      code: `<!-- HTML doesn't have variables, but it has attributes -->
<button data-action="save" data-id="42">Save</button>

<!-- And custom properties for styling via CSS -->
<div style="--theme-color: tomato">Themed</div>`,
    },
    "data-types": {
      filename: "types.html",
      language: "html",
      code: `<!-- Strings -->
<input type="text" name="name" />

<!-- Numbers -->
<input type="number" min="0" max="10" />

<!-- Booleans (presence = true) -->
<input type="checkbox" checked />`,
    },
    operators: {
      filename: "selectors.html",
      language: "html",
      code: `<!-- HTML's "operators" are CSS selectors that combine tags, classes, ids -->
<style>
  .card.highlighted > h2 { color: tomato; }
  input[type="email"]:focus { outline: 2px solid royalblue; }
</style>`,
    },
    conditions: {
      filename: "conditional.html",
      language: "html",
      code: `<!-- HTML uses attributes to conditionally render UI -->
<button disabled>Can't click me</button>
<details open>
  <summary>Click to toggle</summary>
  <p>I'm visible only when open.</p>
</details>`,
    },
    loops: {
      filename: "list.html",
      language: "html",
      code: `<!-- "Loops" in HTML are usually lists or tables -->
<ul>
  <li>Apples</li>
  <li>Bananas</li>
  <li>Cherries</li>
</ul>`,
    },
    functions: {
      filename: "form.html",
      language: "html",
      code: `<!-- A form is essentially a small "function" the browser submits -->
<form action="/subscribe" method="post">
  <label>Email <input type="email" name="email" required /></label>
  <button type="submit">Subscribe</button>
</form>`,
    },
    arrays: {
      filename: "select.html",
      language: "html",
      code: `<!-- A select is HTML's array of options -->
<label>Pick a level
  <select name="level">
    <option value="beginner">Beginner</option>
    <option value="intermediate">Intermediate</option>
    <option value="advanced">Advanced</option>
  </select>
</label>`,
    },
    objects: {
      filename: "card.html",
      language: "html",
      code: `<article class="card">
  <header><h2>Profile</h2></header>
  <p><strong>Name:</strong> Karanam</p>
  <p><strong>Role:</strong> Learner</p>
  <footer><a href="/profile">View</a></footer>
</article>`,
    },
  },

  python: {
    "get-started": {
      filename: "main.py",
      language: "python",
      code: `# Save as main.py and run:  python main.py
print("Hello, Python!")
name = input("What's your name? ")
print(f"Nice to meet you, {name}!")`,
    },
    syntax: {
      filename: "syntax.py",
      language: "python",
      code: `# Indentation defines blocks (no braces)
def greet(name):
    if name:
        print(f"Hello, {name}!")
    else:
        print("Hello!")

greet("Karanam")`,
    },
    variables: {
      filename: "variables.py",
      language: "python",
      code: `name = "Karanam"     # str
age = 22             # int
height = 1.75        # float
is_learning = True   # bool

print(name, age, height, is_learning)`,
    },
    "data-types": {
      filename: "types.py",
      language: "python",
      code: `text = "hello"          # str
n = 42                  # int
pi = 3.14               # float
flag = True             # bool
nums = [1, 2, 3]        # list
person = {"name": "K"}  # dict
unique = {1, 2, 3}      # set
point = (1, 2)          # tuple`,
    },
    operators: {
      filename: "operators.py",
      language: "python",
      code: `print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 // 2, 7 % 2, 7 ** 2)
print(10 > 3 and 5 < 6)
print("py" in "python")`,
    },
    conditions: {
      filename: "conditions.py",
      language: "python",
      code: `score = 78
if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
else:
    grade = "C"
print(grade)`,
    },
    loops: {
      filename: "loops.py",
      language: "python",
      code: `for i in range(1, 4):
    print(i)

n = 0
while n < 3:
    print("tick", n)
    n += 1`,
    },
    functions: {
      filename: "functions.py",
      language: "python",
      code: `def add(a, b=0):
    """Return the sum of a and b."""
    return a + b

print(add(2, 3))
print(add(10))`,
    },
    arrays: {
      filename: "lists.py",
      language: "python",
      code: `nums = [3, 1, 4, 1, 5]
nums.append(9)
print(nums[0], nums[-1], len(nums))
print(sorted(nums))
print([n * 2 for n in nums])`,
    },
    objects: {
      filename: "classes.py",
      language: "python",
      code: `class User:
    def __init__(self, name, level=1):
        self.name = name
        self.level = level

    def greet(self):
        return f"Hi, I'm {self.name} (level {self.level})"

print(User("Karanam").greet())`,
    },
    "file-handling": {
      filename: "files.py",
      language: "python",
      code: `with open("notes.txt", "w") as f:
    f.write("First line\\nSecond line\\n")

with open("notes.txt") as f:
    for line in f:
        print(line.rstrip())`,
    },
    "error-handling": {
      filename: "errors.py",
      language: "python",
      code: `try:
    n = int(input("Number: "))
    print(100 / n)
except ValueError:
    print("That wasn't a number.")
except ZeroDivisionError:
    print("Can't divide by zero.")
finally:
    print("Done.")`,
    },
    apis: {
      filename: "fetch_api.py",
      language: "python",
      code: `import requests

res = requests.get("https://api.github.com/users/vercel")
data = res.json()
print(data["name"], "—", data["public_repos"], "repos")`,
    },
  },

  javascript: {
    "get-started": {
      filename: "app.js",
      language: "javascript",
      code: `// Run with: node app.js
console.log("Hello, JavaScript!")
const name = "Karanam"
console.log(\`Nice to meet you, \${name}!\`)`,
    },
    syntax: {
      filename: "syntax.js",
      language: "javascript",
      code: `function greet(name) {
  if (name) {
    console.log(\`Hello, \${name}!\`)
  } else {
    console.log("Hello!")
  }
}
greet("Karanam")`,
    },
    variables: {
      filename: "variables.js",
      language: "javascript",
      code: `const name = "Karanam"   // can't reassign
let score = 0            // can reassign
score += 10
console.log(name, score)`,
    },
    "data-types": {
      filename: "types.js",
      language: "javascript",
      code: `const text = "hello"
const n = 42
const flag = true
const nothing = null
const undef = undefined
const list = [1, 2, 3]
const person = { name: "K" }`,
    },
    operators: {
      filename: "operators.js",
      language: "javascript",
      code: `console.log(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2, 7 ** 2)
console.log(10 > 3 && 5 < 6)
console.log("js".includes("j"))`,
    },
    conditions: {
      filename: "conditions.js",
      language: "javascript",
      code: `const score = 78
const grade = score >= 90 ? "A" : score >= 75 ? "B" : "C"
console.log(grade)`,
    },
    loops: {
      filename: "loops.js",
      language: "javascript",
      code: `for (let i = 1; i < 4; i++) console.log(i)

const fruits = ["apple", "banana", "cherry"]
for (const f of fruits) console.log(f)`,
    },
    functions: {
      filename: "functions.js",
      language: "javascript",
      code: `function add(a, b = 0) {
  return a + b
}

const multiply = (a, b) => a * b
console.log(add(2, 3), multiply(4, 5))`,
    },
    arrays: {
      filename: "arrays.js",
      language: "javascript",
      code: `const nums = [3, 1, 4, 1, 5]
nums.push(9)
console.log(nums.length, nums.at(-1))
console.log([...nums].sort())
console.log(nums.map((n) => n * 2))`,
    },
    objects: {
      filename: "objects.js",
      language: "javascript",
      code: `const user = {
  name: "Karanam",
  level: 1,
  greet() {
    return \`Hi, I'm \${this.name}\`
  },
}
console.log(user.greet())`,
    },
    apis: {
      filename: "fetch.js",
      language: "javascript",
      code: `const res = await fetch("https://api.github.com/users/vercel")
const data = await res.json()
console.log(data.name, "—", data.public_repos, "repos")`,
    },
  },

  typescript: {
    "get-started": {
      filename: "app.ts",
      language: "typescript",
      code: `// Run with: npx tsx app.ts
const greet = (name: string): string => \`Hello, \${name}!\`
console.log(greet("Karanam"))`,
    },
    syntax: {
      filename: "syntax.ts",
      language: "typescript",
      code: `type User = { name: string; age: number }
const u: User = { name: "K", age: 22 }
function welcome(user: User) {
  return \`Welcome, \${user.name}\`
}`,
    },
    variables: {
      filename: "variables.ts",
      language: "typescript",
      code: `const name: string = "Karanam"
let score: number = 0
const tags: string[] = ["typescript", "ts"]`,
    },
    "data-types": {
      filename: "types.ts",
      language: "typescript",
      code: `type Status = "todo" | "doing" | "done"
type Task = { id: number; title: string; status: Status }
const t: Task = { id: 1, title: "Learn TS", status: "doing" }`,
    },
    functions: {
      filename: "functions.ts",
      language: "typescript",
      code: `function add(a: number, b = 0): number {
  return a + b
}

type Greet = (name: string) => string
const greet: Greet = (name) => \`Hi \${name}\`
console.log(add(2, 3), greet("K"))`,
    },
    objects: {
      filename: "interfaces.ts",
      language: "typescript",
      code: `interface User {
  readonly id: number
  name: string
  friends?: User[]
}

const u: User = { id: 1, name: "K" }`,
    },
  },

  c: {
    "get-started": {
      filename: "hello.c",
      language: "c",
      code: `#include <stdio.h>

int main(void) {
    printf("Hello, C!\\n");
    return 0;
}`,
    },
    syntax: {
      filename: "syntax.c",
      language: "c",
      code: `#include <stdio.h>

int square(int x) { return x * x; }

int main(void) {
    int n = 5;
    printf("%d squared is %d\\n", n, square(n));
    return 0;
}`,
    },
    variables: {
      filename: "vars.c",
      language: "c",
      code: `#include <stdio.h>
int main(void) {
    int age = 22;
    float height = 1.75f;
    char grade = 'A';
    printf("%d %.2f %c\\n", age, height, grade);
    return 0;
}`,
    },
    loops: {
      filename: "loops.c",
      language: "c",
      code: `#include <stdio.h>
int main(void) {
    for (int i = 1; i <= 5; i++) printf("%d\\n", i);
    return 0;
}`,
    },
    functions: {
      filename: "fn.c",
      language: "c",
      code: `#include <stdio.h>

int add(int a, int b) { return a + b; }

int main(void) {
    printf("%d\\n", add(2, 3));
    return 0;
}`,
    },
    arrays: {
      filename: "arr.c",
      language: "c",
      code: `#include <stdio.h>
int main(void) {
    int nums[5] = {3, 1, 4, 1, 5};
    for (int i = 0; i < 5; i++) printf("%d ", nums[i]);
    return 0;
}`,
    },
  },

  cpp: {
    "get-started": {
      filename: "hello.cpp",
      language: "cpp",
      code: `#include <iostream>

int main() {
    std::cout << "Hello, C++!" << std::endl;
    return 0;
}`,
    },
    syntax: {
      filename: "syntax.cpp",
      language: "cpp",
      code: `#include <iostream>
#include <string>

std::string greet(const std::string& name) {
    return "Hello, " + name + "!";
}

int main() {
    std::cout << greet("Karanam") << std::endl;
}`,
    },
    objects: {
      filename: "user.cpp",
      language: "cpp",
      code: `#include <iostream>
#include <string>

class User {
  public:
    User(std::string n) : name(std::move(n)) {}
    void greet() const { std::cout << "Hi, I'm " << name << "\\n"; }
  private:
    std::string name;
};

int main() {
    User("Karanam").greet();
}`,
    },
    loops: {
      filename: "loops.cpp",
      language: "cpp",
      code: `#include <iostream>
#include <vector>
int main() {
    std::vector<int> nums {3, 1, 4, 1, 5};
    for (int n : nums) std::cout << n << " ";
}`,
    },
  },

  java: {
    "get-started": {
      filename: "Hello.java",
      language: "java",
      code: `public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
    }
}`,
    },
    syntax: {
      filename: "Greet.java",
      language: "java",
      code: `public class Greet {
    static String greet(String name) {
        return "Hello, " + name + "!";
    }
    public static void main(String[] args) {
        System.out.println(greet("Karanam"));
    }
}`,
    },
    variables: {
      filename: "Vars.java",
      language: "java",
      code: `public class Vars {
    public static void main(String[] args) {
        String name = "Karanam";
        int age = 22;
        double height = 1.75;
        boolean learning = true;
        System.out.println(name + " " + age + " " + height + " " + learning);
    }
}`,
    },
    objects: {
      filename: "User.java",
      language: "java",
      code: `public class User {
    private final String name;
    public User(String name) { this.name = name; }
    public String greet() { return "Hi, I'm " + name; }
    public static void main(String[] args) {
        System.out.println(new User("Karanam").greet());
    }
}`,
    },
    loops: {
      filename: "Loops.java",
      language: "java",
      code: `public class Loops {
    public static void main(String[] args) {
        int[] nums = {3, 1, 4, 1, 5};
        for (int n : nums) System.out.println(n);
    }
}`,
    },
  },

  go: {
    "get-started": {
      filename: "main.go",
      language: "go",
      code: `package main

import "fmt"

func main() {
    fmt.Println("Hello, Go!")
}`,
    },
    syntax: {
      filename: "syntax.go",
      language: "go",
      code: `package main

import "fmt"

func greet(name string) string {
    return fmt.Sprintf("Hello, %s!", name)
}

func main() {
    fmt.Println(greet("Karanam"))
}`,
    },
    functions: {
      filename: "fn.go",
      language: "go",
      code: `package main

import "fmt"

func divmod(a, b int) (int, int) {
    return a / b, a % b
}

func main() {
    q, r := divmod(7, 2)
    fmt.Println(q, r)
}`,
    },
    objects: {
      filename: "user.go",
      language: "go",
      code: `package main

import "fmt"

type User struct {
    Name  string
    Level int
}

func (u User) Greet() string {
    return fmt.Sprintf("Hi, I'm %s (lvl %d)", u.Name, u.Level)
}

func main() {
    fmt.Println(User{"Karanam", 1}.Greet())
}`,
    },
    advanced: {
      filename: "concurrency.go",
      language: "go",
      code: `package main

import (
    "fmt"
    "sync"
)

func main() {
    var wg sync.WaitGroup
    for i := 1; i <= 3; i++ {
        wg.Add(1)
        go func(n int) {
            defer wg.Done()
            fmt.Println("worker", n)
        }(i)
    }
    wg.Wait()
}`,
    },
  },

  rust: {
    "get-started": {
      filename: "main.rs",
      language: "rust",
      code: `fn main() {
    println!("Hello, Rust!");
}`,
    },
    syntax: {
      filename: "syntax.rs",
      language: "rust",
      code: `fn greet(name: &str) -> String {
    format!("Hello, {name}!")
}

fn main() {
    println!("{}", greet("Karanam"));
}`,
    },
    variables: {
      filename: "vars.rs",
      language: "rust",
      code: `fn main() {
    let name = "Karanam";       // immutable
    let mut score = 0;          // mutable
    score += 10;
    println!("{name} {score}");
}`,
    },
    objects: {
      filename: "user.rs",
      language: "rust",
      code: `struct User { name: String, level: u32 }

impl User {
    fn greet(&self) -> String {
        format!("Hi, I'm {} (lvl {})", self.name, self.level)
    }
}

fn main() {
    let u = User { name: "Karanam".into(), level: 1 };
    println!("{}", u.greet());
}`,
    },
    "error-handling": {
      filename: "errors.rs",
      language: "rust",
      code: `use std::num::ParseIntError;

fn parse_age(s: &str) -> Result<u32, ParseIntError> {
    s.trim().parse::<u32>()
}

fn main() {
    match parse_age("22") {
        Ok(n) => println!("age = {n}"),
        Err(e) => println!("error: {e}"),
    }
}`,
    },
  },

  sql: {
    "get-started": {
      filename: "users.sql",
      language: "sql",
      code: `CREATE TABLE users (
  id     SERIAL PRIMARY KEY,
  name   TEXT NOT NULL,
  email  TEXT UNIQUE NOT NULL,
  joined TIMESTAMP DEFAULT now()
);

INSERT INTO users (name, email)
VALUES ('Karanam', 'karanam@codementor.ai');`,
    },
    syntax: {
      filename: "select.sql",
      language: "sql",
      code: `SELECT id, name, email
FROM users
WHERE joined > now() - interval '7 days'
ORDER BY joined DESC
LIMIT 10;`,
    },
    operators: {
      filename: "joins.sql",
      language: "sql",
      code: `SELECT u.name, COUNT(p.id) AS posts
FROM users u
LEFT JOIN posts p ON p.user_id = u.id
GROUP BY u.id
HAVING COUNT(p.id) > 0
ORDER BY posts DESC;`,
    },
    functions: {
      filename: "functions.sql",
      language: "sql",
      code: `SELECT
  COUNT(*)              AS total_users,
  AVG(age)::numeric(5,2) AS avg_age,
  MAX(joined)           AS last_signup
FROM users;`,
    },
    arrays: {
      filename: "in.sql",
      language: "sql",
      code: `SELECT *
FROM products
WHERE category IN ('books', 'electronics', 'toys')
  AND price BETWEEN 10 AND 100;`,
    },
  },

  bash: {
    "get-started": {
      filename: "hello.sh",
      language: "bash",
      code: `#!/usr/bin/env bash
echo "Hello, Bash!"
read -rp "Your name? " name
echo "Hi, $name!"`,
    },
    syntax: {
      filename: "syntax.sh",
      language: "bash",
      code: `#!/usr/bin/env bash
greet() {
  local name="$1"
  echo "Hello, $name!"
}
greet "Karanam"`,
    },
    variables: {
      filename: "vars.sh",
      language: "bash",
      code: `#!/usr/bin/env bash
NAME="Karanam"
COUNT=3
echo "$NAME × $COUNT"`,
    },
    loops: {
      filename: "loops.sh",
      language: "bash",
      code: `#!/usr/bin/env bash
for f in *.txt; do
  echo "Processing $f"
done

n=0
while [ $n -lt 3 ]; do
  echo "tick $n"
  ((n++))
done`,
    },
    conditions: {
      filename: "conditions.sh",
      language: "bash",
      code: `#!/usr/bin/env bash
if [ -f "$1" ]; then
  echo "$1 exists"
else
  echo "no such file: $1"
  exit 1
fi`,
    },
  },

  react: {
    "get-started": {
      filename: "App.tsx",
      language: "tsx",
      code: `export default function App() {
  return (
    <main>
      <h1>Hello, React!</h1>
      <p>This is a component. It returns JSX.</p>
    </main>
  )
}`,
    },
    syntax: {
      filename: "Greeting.tsx",
      language: "tsx",
      code: `function Greeting({ name }: { name: string }) {
  return <h2>Hello, {name}!</h2>
}

export default function Page() {
  return <Greeting name="Karanam" />
}`,
    },
    variables: {
      filename: "Counter.tsx",
      language: "tsx",
      code: `import { useState } from "react"

export function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
}`,
    },
    conditions: {
      filename: "Status.tsx",
      language: "tsx",
      code: `export function Status({ online }: { online: boolean }) {
  return online
    ? <span className="text-emerald-500">Online</span>
    : <span className="text-muted-foreground">Offline</span>
}`,
    },
    loops: {
      filename: "List.tsx",
      language: "tsx",
      code: `const items = ["Apples", "Bananas", "Cherries"]
export function List() {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}`,
    },
    functions: {
      filename: "Button.tsx",
      language: "tsx",
      code: `type Props = { label: string; onClick?: () => void }
export function Button({ label, onClick }: Props) {
  return <button onClick={onClick}>{label}</button>
}`,
    },
    objects: {
      filename: "Profile.tsx",
      language: "tsx",
      code: `type User = { name: string; level: number }
export function Profile({ user }: { user: User }) {
  return (
    <article>
      <h2>{user.name}</h2>
      <p>Level {user.level}</p>
    </article>
  )
}`,
    },
    apis: {
      filename: "useUser.ts",
      language: "ts",
      code: `import { useEffect, useState } from "react"

export function useUser(id: string) {
  const [user, setUser] = useState<{ name: string } | null>(null)
  useEffect(() => {
    fetch(\`/api/users/\${id}\`).then((r) => r.json()).then(setUser)
  }, [id])
  return user
}`,
    },
  },

  nodejs: {
    "get-started": {
      filename: "server.js",
      language: "javascript",
      code: `import http from "node:http"

http
  .createServer((req, res) => {
    res.end("Hello from Node.js!")
  })
  .listen(3000)

console.log("listening on http://localhost:3000")`,
    },
    syntax: {
      filename: "math.js",
      language: "javascript",
      code: `// math.js
export const add = (a, b) => a + b
export const sub = (a, b) => a - b

// app.js
import { add } from "./math.js"
console.log(add(2, 3))`,
    },
    "file-handling": {
      filename: "files.js",
      language: "javascript",
      code: `import { readFile, writeFile } from "node:fs/promises"

await writeFile("notes.txt", "First line\\n")
const text = await readFile("notes.txt", "utf8")
console.log(text)`,
    },
    apis: {
      filename: "api.js",
      language: "javascript",
      code: `import express from "express"

const app = express()
app.use(express.json())

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, ts: Date.now() })
})

app.listen(3000)`,
    },
    modules: {
      filename: "package.json",
      language: "json",
      code: `{
  "name": "my-api",
  "type": "module",
  "scripts": {
    "dev": "node --watch server.js"
  },
  "dependencies": {
    "express": "^5.0.0"
  }
}`,
    },
  },
}
