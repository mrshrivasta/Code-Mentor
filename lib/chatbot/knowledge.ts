import { LANGUAGES } from "@/lib/learn"

export type ChatLink = {
  label: string
  href: string
}

export type ChatReply = {
  text: string
  links?: ChatLink[]
}

type Intent = {
  test: (input: string) => boolean
  reply: (input: string) => ChatReply
}

const lower = (s: string) => s.toLowerCase().trim()

const navTargets: Array<{ keywords: string[]; href: string; label: string }> = [
  { keywords: ["dashboard", "home base", "my workspace"], href: "/dashboard", label: "Dashboard" },
  { keywords: ["practice hub", "practice", "drills"], href: "/practice", label: "Practice hub" },
  { keywords: ["quiz", "quick quiz", "test myself"], href: "/practice/quiz", label: "Quick quiz" },
  { keywords: ["speed", "speed run", "speed learning"], href: "/practice/speed", label: "Speed learning" },
  { keywords: ["flashcard", "revision", "revise"], href: "/practice/revision", label: "Revision flashcards" },
  { keywords: ["mistake", "error tracker"], href: "/practice/mistakes", label: "Mistake tracker" },
  { keywords: ["weak topic", "weak"], href: "/practice/weak-topics", label: "Weak topics" },
  { keywords: ["mission", "daily mission", "weekly mission"], href: "/missions", label: "Missions" },
  { keywords: ["streak", "rewards", "streak rewards"], href: "/streak", label: "Streak rewards" },
  { keywords: ["challenge", "daily challenge"], href: "/challenges", label: "Daily challenges" },
  { keywords: ["achievement", "badges", "trophy"], href: "/achievements", label: "Achievements" },
  { keywords: ["leaderboard", "ranking"], href: "/leaderboard", label: "Leaderboard" },
  { keywords: ["calendar", "schedule"], href: "/calendar", label: "Learning calendar" },
  { keywords: ["career", "job", "roles"], href: "/career", label: "Career insights" },
  { keywords: ["profile", "my profile"], href: "/profile", label: "My profile" },
  { keywords: ["edit profile", "update profile"], href: "/profile/edit", label: "Edit profile" },
  { keywords: ["change password", "reset password"], href: "/profile/edit#change-password", label: "Change password" },
  { keywords: ["notes", "my notes"], href: "/notes", label: "My notes" },
  { keywords: ["bookmarks", "saved"], href: "/bookmarks", label: "Bookmarks" },
  { keywords: ["settings", "preferences"], href: "/settings", label: "Settings" },
  { keywords: ["sign in", "log in", "login"], href: "/signin", label: "Sign in" },
  { keywords: ["sign up", "create account", "register"], href: "/signup", label: "Sign up" },
  { keywords: ["contact", "support"], href: "/contact", label: "Contact" },
  { keywords: ["about", "team", "developer", "who built this", "creator"], href: "/about", label: "About the developer" },
  { keywords: ["editor", "code editor", "ide", "playground", "sandbox", "run code"], href: "/editor", label: "Code editor" },
  { keywords: ["labs", "features lab", "upcoming", "roadmap", "what's next"], href: "/labs", label: "Features lab" },
]

type LessonAnswer = {
  keywords: string[]
  text: string
  links?: ChatLink[]
}

const lessonAnswers: LessonAnswer[] = [
  {
    keywords: ["explain loops", "what is a loop", "loops in", "for loop", "while loop", "do while"],
    text:
      "A loop runs the same block of code over and over until a condition stops it. The two everyday flavors are `for` (when you know how many times) and `while` (when you stop based on a condition). Inside any loop you can use `break` to bail out early or `continue` to skip to the next pass. In Python: `for x in items:` walks a list. In JavaScript: `for (let i = 0; i < n; i++) {}` is the classic counter form, and `for (const x of arr)` is the cleaner shape for arrays.",
    links: [
      { label: "Python: Loops", href: "/learn/python/loops" },
      { label: "JavaScript: Loops", href: "/learn/javascript/loops" },
      { label: "Try the editor", href: "/editor" },
    ],
  },
  {
    keywords: ["give me practice", "give practice", "i want practice", "practice please", "drill me", "practice problems"],
    text:
      "Right on. The fastest options: a 5-question quick quiz on whichever topic you pick, a Speed drill if you want to be timed, or the Mistake tracker if you'd rather grind your weak spots first. If you're not sure what to pick, start with the quiz — it adapts after the first wrong answer.",
    links: [
      { label: "Quick quiz", href: "/practice/quiz" },
      { label: "Speed drill", href: "/practice/speed" },
      { label: "Weak topics", href: "/practice/weak-topics" },
    ],
  },
  {
    keywords: ["fix my code", "review my code", "debug this", "why doesn't my code work", "code review", "help with my code"],
    text:
      "Happy to help — paste the snippet here and tell me one thing: what should it do, and what's it doing instead? Two quick tricks before you do: read the error message slowly (it usually names the file and line), and try `console.log` / `print` around the suspicious line to see what the value actually is. If you'd rather sandbox it, the in-browser editor lets you tweak and re-run safely.",
    links: [
      { label: "Open code editor", href: "/editor" },
      { label: "Mistake tracker", href: "/practice/mistakes" },
    ],
  },
  {
    keywords: ["closure", "closures"],
    text:
      "A closure is a function bundled together with its surrounding scope. Even after the outer function returns, the inner function keeps remembering the variables it referenced. That's how patterns like memoization, private state, and event handlers carry data without globals.",
    links: [
      { label: "JavaScript: Closures", href: "/learn/javascript/closures" },
      { label: "Try a quick quiz", href: "/practice/quiz" },
    ],
  },
  {
    keywords: ["promise", "async", "await", "asynchronous"],
    text:
      "Async/await is sugar over Promises. Inside an async function, await pauses *just* that function until a Promise settles, while the rest of the program keeps running. Wrap awaits in try/catch for errors, and use Promise.all for parallel work.",
    links: [
      { label: "JavaScript: Async / await", href: "/learn/javascript/async-await" },
      { label: "Speed drill", href: "/practice/speed" },
    ],
  },
  {
    keywords: ["this", "binding"],
    text:
      "`this` depends on how a function is called. In methods it's the object before the dot. In regular functions it's undefined (strict) or the global object. Arrow functions don't bind their own `this` — they inherit it from the enclosing scope. Use .bind, .call, or arrow methods to lock it in.",
  },
  {
    keywords: ["destructuring"],
    text:
      "Destructuring pulls values out of arrays or objects in one line. `const { name } = user` is the same as `const name = user.name`, and you can rename, default, and nest. Great for function parameters: `function fn({ a = 1, b }) {}`.",
  },
  {
    keywords: ["list comprehension", "comprehension"],
    text:
      "List comprehensions in Python compress a for-loop into a single expression: `[x*x for x in nums if x > 0]`. Use them when the loop body is one short transform plus an optional filter — anything more complex is clearer as a regular loop.",
    links: [{ label: "Python: List comprehensions", href: "/learn/python/list-comprehensions" }],
  },
  {
    keywords: ["decorator", "decorators"],
    text:
      "A Python decorator is a function that wraps another function. You apply it with `@decorator`. Use it for cross-cutting concerns: logging, caching, auth checks, timing. Example: `@functools.lru_cache(maxsize=128)`.",
    links: [{ label: "Python: Decorators", href: "/learn/python/decorators" }],
  },
  {
    keywords: ["generator", "yield"],
    text:
      "A generator is a function that uses `yield` to produce values lazily. It's perfect for streams or huge sequences — you compute one value at a time instead of holding the whole list in memory.",
  },
  {
    keywords: ["generic", "generics"],
    text:
      "Generics let a function or type work with many types without losing type info. `function id<T>(x: T): T` returns the same type it received. The compiler infers `T` from the call site, so callers stay type-safe.",
    links: [{ label: "TypeScript: Generics", href: "/learn/typescript/generics" }],
  },
  {
    keywords: ["unknown vs any", "unknown", "any type"],
    text:
      "`any` opts out of type-checking. `unknown` is its safe sibling: it accepts anything, but you must narrow it with `typeof`, `instanceof`, or a custom type guard before using it. Prefer `unknown` whenever you're tempted to reach for `any`.",
  },
  {
    keywords: ["useeffect", "effect hook"],
    text:
      "useEffect runs after render and re-runs whenever a dependency in its array changes. The cleanup function (returned from the effect) runs before the next effect AND on unmount. Always include every reactive value you read inside the dep array.",
    links: [{ label: "React: useEffect", href: "/learn/react/use-effect" }],
  },
  {
    keywords: ["usememo", "useCallback", "memoization"],
    text:
      "useMemo caches a computed value across renders; useCallback caches a function reference. Reach for them when you have an expensive calculation, or you're passing functions/objects to memoized children. Don't memoize everything — it adds complexity.",
  },
  {
    keywords: ["server component", "rsc", "client component"],
    text:
      "By default, Next.js components in `app/` are React Server Components — they render on the server and ship zero JS. Mark a file with `'use client'` only when you need state, effects, or browser APIs. Pass server data into client components as props.",
  },
  {
    keywords: ["join", "left join", "inner join", "outer join"],
    text:
      "INNER JOIN keeps only matched rows. LEFT JOIN keeps every row from the left table; unmatched right columns are NULL. RIGHT JOIN is the mirror. FULL OUTER JOIN keeps everything from both sides. Pick the one that matches the question you're asking.",
    links: [{ label: "SQL: Joins", href: "/learn/sql/joins" }],
  },
  {
    keywords: ["index", "database index"],
    text:
      "An index is a sorted side-structure that lets the DB find rows fast — usually a B-tree. It speeds up reads and ORDER BY but slows down writes (every insert/update must update the index). Index columns you filter or sort on the most.",
  },
  {
    keywords: ["semantic html", "main", "section", "article"],
    text:
      "Use `<main>`, `<header>`, `<nav>`, `<article>`, `<section>`, and `<aside>` to describe what the content *is*, not how it looks. Screen readers and search engines use these landmarks to navigate the page. Reserve plain `<div>` for layout-only wrappers.",
    links: [{ label: "HTML: Semantic HTML", href: "/learn/html/semantic-html" }],
  },
  {
    keywords: ["flexbox", "flex"],
    text:
      "Flexbox is a 1D layout system. Set `display: flex` on the parent. Use `justify-content` for the main axis, `align-items` for the cross axis, and `gap` for spacing. Children grow with `flex: 1` and shrink only if you let them.",
  },
  {
    keywords: ["grid", "css grid"],
    text:
      "CSS Grid is 2D. Define rows and columns with `grid-template-columns` (try `repeat(auto-fit, minmax(220px, 1fr))` for responsive cards). Place items with `grid-column` and `grid-row` or use named template areas.",
  },
  {
    keywords: ["ownership", "borrow", "lifetime"],
    text:
      "Rust's ownership model: every value has one owner; passing it moves ownership unless the type is Copy. Borrow with `&` (immutable) or `&mut` (exclusive). The compiler checks lifetimes so references can't outlive what they point to.",
  },
  {
    keywords: ["goroutine", "channel"],
    text:
      "In Go, `go fn()` runs `fn` concurrently on a goroutine. Goroutines communicate via channels: `ch := make(chan int)`. Send with `ch <- 1`, receive with `<-ch`. `close(ch)` signals there's no more data — receivers can range over a channel until it's closed.",
  },
  {
    keywords: ["pointer", "*p", "&x"],
    text:
      "In C/C++, `&x` is the address of x; `*p` is the value at the address held by `p`. Use pointers to share data without copying or to modify a caller's variable. With great power comes segfaults — prefer references in C++ and smart pointers like std::unique_ptr.",
  },
  {
    keywords: ["streak", "missed", "broken streak"],
    text:
      "Don't worry — streaks are about momentum, not perfection. Open the dashboard, finish one short lesson today, and the counter starts climbing again. Even 5 minutes counts.",
    links: [
      { label: "Open practice hub", href: "/practice" },
      { label: "Daily challenges", href: "/challenges" },
    ],
  },
  {
    keywords: ["best language", "which language", "where to start", "first language"],
    text:
      "If you want a fast, friendly first language, start with Python — clean syntax, lots of jobs in data and AI. If your goal is web, start with JavaScript. Every other path is a few weeks away once you have one of these.",
    links: [
      { label: "Python track", href: "/learn/python" },
      { label: "JavaScript track", href: "/learn/javascript" },
    ],
  },
  {
    keywords: ["who are you", "what are you", "your name"],
    text:
      "I'm CodeMentor's in-app assistant. I can answer programming questions, explain lessons, and jump you to any page in the app. Try asking 'open the practice hub' or 'explain closures'.",
  },
  {
    keywords: ["help", "what can you do", "how do you work"],
    text:
      "Ask me a coding question (closures, joins, generics, async/await, useEffect…) or tell me where to go (\"open practice\", \"go to dashboard\", \"show streak\"). I'll answer with an explanation and useful links into the app.",
    links: [
      { label: "Practice hub", href: "/practice" },
      { label: "Daily missions", href: "/missions" },
    ],
  },
]

const intents: Intent[] = [
  // Greeting
  {
    test: (i) => /^(hi|hey|hello|yo|sup|hola)\b/.test(i) || i === "gm" || i === "gn",
    reply: () => ({
      text: "Hey! Want to keep your streak going? I can suggest the next thing to study, or jump you somewhere in the app.",
      links: [
        { label: "Continue learning", href: "/dashboard" },
        { label: "Quick quiz", href: "/practice/quiz" },
      ],
    }),
  },
  // Thanks
  {
    test: (i) => /^(thanks|thank you|ty|thx|cheers)/.test(i),
    reply: () => ({ text: "Anytime — go ship that next lesson." }),
  },
  // Navigation: "go to X", "take me to X", "open X", "show X"
  {
    test: (i) => /^(go to|take me to|open|navigate to|show|bring up|jump to)\s+/.test(i),
    reply: (i) => {
      const stripped = i.replace(/^(go to|take me to|open|navigate to|show|bring up|jump to)\s+/, "")
      return navReply(stripped)
    },
  },
  // "Where do I X" -> nav guess
  {
    test: (i) => /^where (can|do) i /.test(i),
    reply: (i) => navReply(i),
  },
  // "I want to learn <lang>"
  {
    test: (i) => /\blearn\s+\w+/.test(i),
    reply: (i) => {
      const lang = LANGUAGES.find((l) => i.includes(l.name.toLowerCase()) || i.includes(l.slug))
      if (lang) {
        return {
          text: `Nice choice. ${lang.name} is a ${lang.level.toLowerCase()} track — about ${lang.hours}h end to end. ${lang.tagline}`,
          links: [
            { label: `Start ${lang.name}`, href: `/learn/${lang.slug}` },
            { label: "View all tracks", href: "/dashboard" },
          ],
        }
      }
      return navReply(i)
    },
  },
  // Lesson Q&A
  {
    test: (i) => lessonAnswers.some((a) => a.keywords.some((k) => i.includes(k))),
    reply: (i) => {
      const hit = lessonAnswers.find((a) => a.keywords.some((k) => i.includes(k)))!
      return { text: hit.text, links: hit.links }
    },
  },
  // Last fallback: try language-only nav
  {
    test: (i) => LANGUAGES.some((l) => i.includes(l.slug) || i.includes(l.name.toLowerCase())),
    reply: (i) => {
      const lang = LANGUAGES.find((l) => i.includes(l.slug) || i.includes(l.name.toLowerCase()))!
      return {
        text: `Here's the ${lang.name} track. ${lang.tagline}`,
        links: [{ label: `Open ${lang.name}`, href: `/learn/${lang.slug}` }],
      }
    },
  },
]

function navReply(input: string): ChatReply {
  const lc = lower(input)
  for (const target of navTargets) {
    if (target.keywords.some((k) => lc.includes(k))) {
      return {
        text: `Sure — taking you to ${target.label}.`,
        links: [{ label: `Open ${target.label}`, href: target.href }],
      }
    }
  }
  // Try matching a language name
  const lang = LANGUAGES.find((l) => lc.includes(l.slug) || lc.includes(l.name.toLowerCase()))
  if (lang) {
    return {
      text: `On it — heading to the ${lang.name} track.`,
      links: [{ label: `Open ${lang.name}`, href: `/learn/${lang.slug}` }],
    }
  }
  return {
    text: "I couldn't find that page. Try asking for the dashboard, practice hub, missions, or any language track.",
    links: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Practice hub", href: "/practice" },
    ],
  }
}

export function answer(rawInput: string): ChatReply {
  const input = lower(rawInput)
  if (!input) {
    return { text: "Ask me anything about the lessons, or tell me where you want to go." }
  }
  for (const intent of intents) {
    if (intent.test(input)) {
      return intent.reply(input)
    }
  }
  return {
    text:
      "I'm not 100% sure I have an answer for that, but I can take you somewhere useful. Try the practice hub or ask about a specific topic — closures, async/await, joins, generics, useEffect…",
    links: [
      { label: "Practice hub", href: "/practice" },
      { label: "Daily missions", href: "/missions" },
      { label: "Browse tracks", href: "/dashboard" },
    ],
  }
}

export const suggestionPool: string[] = [
  "Explain closures",
  "What is a Python list comprehension?",
  "Show me the practice hub",
  "Open daily missions",
  "How do SQL joins work?",
  "Take me to my dashboard",
  "Quick quiz time",
  "Explain useEffect",
  "What's a generic in TypeScript?",
  "How do I unbreak my streak?",
]
