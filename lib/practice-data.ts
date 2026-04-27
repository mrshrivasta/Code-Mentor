export type Mistake = {
  id: string
  language: string
  langSlug: string
  topic: string
  topicSlug: string
  question: string
  yourAnswer: string
  correctAnswer: string
  explanation: string
  attemptedAt: string
  attempts: number
}

export const mistakes: Mistake[] = [
  {
    id: "m1",
    language: "JavaScript",
    langSlug: "javascript",
    topic: "Async / await",
    topicSlug: "async-await",
    question: "What does `await` do inside an async function?",
    yourAnswer: "It blocks the entire program until the promise resolves.",
    correctAnswer: "It pauses the async function until the promise settles, without blocking the event loop.",
    explanation:
      "JavaScript is single-threaded. await suspends only the surrounding async function — other code keeps running.",
    attemptedAt: "2 days ago",
    attempts: 2,
  },
  {
    id: "m2",
    language: "Python",
    langSlug: "python",
    topic: "List comprehensions",
    topicSlug: "list-comprehensions",
    question: "What does `[x*x for x in range(5) if x % 2 == 0]` produce?",
    yourAnswer: "[0, 1, 4, 9, 16]",
    correctAnswer: "[0, 4, 16]",
    explanation: "The `if` clause filters first, so only even values 0, 2, 4 are squared.",
    attemptedAt: "3 days ago",
    attempts: 1,
  },
  {
    id: "m3",
    language: "TypeScript",
    langSlug: "typescript",
    topic: "Generics",
    topicSlug: "generics",
    question: "Pick the correct generic identity function signature.",
    yourAnswer: "function id(arg: any): any",
    correctAnswer: "function id<T>(arg: T): T",
    explanation: "Generics keep the input/output type related so callers don't lose type information.",
    attemptedAt: "5 days ago",
    attempts: 3,
  },
  {
    id: "m4",
    language: "SQL",
    langSlug: "sql",
    topic: "Joins",
    topicSlug: "joins",
    question: "Which join returns rows from the left table even if there is no match?",
    yourAnswer: "INNER JOIN",
    correctAnswer: "LEFT JOIN",
    explanation: "LEFT JOIN keeps all left rows; unmatched columns from the right are NULL.",
    attemptedAt: "1 week ago",
    attempts: 1,
  },
  {
    id: "m5",
    language: "React",
    langSlug: "react",
    topic: "useEffect",
    topicSlug: "use-effect",
    question: "When does the cleanup function run?",
    yourAnswer: "When the component unmounts only.",
    correctAnswer: "Before the next effect runs and when the component unmounts.",
    explanation: "Cleanup runs before re-running the effect, then once more on unmount.",
    attemptedAt: "1 week ago",
    attempts: 2,
  },
]

export type WeakTopic = {
  id: string
  language: string
  langSlug: string
  topic: string
  topicSlug: string
  accuracy: number
  attempts: number
  lastSeen: string
  recommendation: string
}

export const weakTopics: WeakTopic[] = [
  {
    id: "w1",
    language: "JavaScript",
    langSlug: "javascript",
    topic: "Async / await",
    topicSlug: "async-await",
    accuracy: 48,
    attempts: 12,
    lastSeen: "2 days ago",
    recommendation: "Try the 10-minute revision flashcards, then a quick 5-question quiz.",
  },
  {
    id: "w2",
    language: "TypeScript",
    langSlug: "typescript",
    topic: "Generics",
    topicSlug: "generics",
    accuracy: 54,
    attempts: 9,
    lastSeen: "3 days ago",
    recommendation: "Re-watch the lesson, then build a tiny generic utility.",
  },
  {
    id: "w3",
    language: "Python",
    langSlug: "python",
    topic: "Decorators",
    topicSlug: "decorators",
    accuracy: 58,
    attempts: 7,
    lastSeen: "4 days ago",
    recommendation: "Run the speed-learning sprint to lock in the pattern.",
  },
  {
    id: "w4",
    language: "SQL",
    langSlug: "sql",
    topic: "Window functions",
    topicSlug: "window-functions",
    accuracy: 62,
    attempts: 6,
    lastSeen: "5 days ago",
    recommendation: "Practice 3 daily challenge problems on partitioning.",
  },
  {
    id: "w5",
    language: "React",
    langSlug: "react",
    topic: "useMemo / useCallback",
    topicSlug: "memoization",
    accuracy: 67,
    attempts: 8,
    lastSeen: "1 week ago",
    recommendation: "Quick quiz mode — 5 questions in under 3 minutes.",
  },
]

export type FlashCard = {
  id: string
  language: string
  langSlug: string
  topic: string
  front: string
  back: string
}

export const flashcards: FlashCard[] = [
  {
    id: "f1",
    language: "JavaScript",
    langSlug: "javascript",
    topic: "Closures",
    front: "What is a closure?",
    back: "A function bundled together with its surrounding lexical scope, so it can keep accessing variables defined where it was created — even after that scope has finished running.",
  },
  {
    id: "f2",
    language: "Python",
    langSlug: "python",
    topic: "List comprehensions",
    front: "Translate this for-loop to a list comprehension:\nresult = []\nfor x in nums:\n    if x > 0: result.append(x*x)",
    back: "result = [x*x for x in nums if x > 0]",
  },
  {
    id: "f3",
    language: "TypeScript",
    langSlug: "typescript",
    topic: "Generics",
    front: "Why use generics?",
    back: "To keep the relationship between input and output types, so callers don't lose type information and we don't fall back to `any`.",
  },
  {
    id: "f4",
    language: "SQL",
    langSlug: "sql",
    topic: "Joins",
    front: "What does a LEFT JOIN return?",
    back: "All rows from the left table, plus matching rows from the right table. Non-matching right-side columns are NULL.",
  },
  {
    id: "f5",
    language: "React",
    langSlug: "react",
    topic: "useEffect",
    front: "When does useEffect's cleanup run?",
    back: "Before the next effect re-runs (when its deps change) and when the component unmounts.",
  },
  {
    id: "f6",
    language: "HTML",
    langSlug: "html",
    topic: "Semantic HTML",
    front: "Why prefer <main>, <article>, <nav> over <div>?",
    back: "Better accessibility (assistive tech can navigate landmarks), clearer document outline, and improved SEO.",
  },
]

export type QuizQuestion = {
  id: string
  language: string
  langSlug: string
  topic: string
  prompt: string
  choices: string[]
  correctIndex: number
  explanation: string
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    language: "JavaScript",
    langSlug: "javascript",
    topic: "Async",
    prompt: "What does `Promise.all([])` resolve to?",
    choices: ["undefined", "null", "[] (empty array)", "It rejects"],
    correctIndex: 2,
    explanation: "Promise.all of an empty iterable resolves immediately to an empty array.",
  },
  {
    id: "q2",
    language: "Python",
    langSlug: "python",
    topic: "Lists",
    prompt: "What is the result of `[1, 2, 3] + [4]`?",
    choices: ["[1, 2, 3, 4]", "[5, 6, 7]", "Error", "[1, 2, 3, [4]]"],
    correctIndex: 0,
    explanation: "List + concatenates two lists into a new list.",
  },
  {
    id: "q3",
    language: "TypeScript",
    langSlug: "typescript",
    topic: "Types",
    prompt: "Which type allows any of a fixed set of strings?",
    choices: ["string", "any", "Literal union (e.g. 'a' | 'b')", "unknown"],
    correctIndex: 2,
    explanation: "String literal unions constrain values to a specific set.",
  },
  {
    id: "q4",
    language: "SQL",
    langSlug: "sql",
    topic: "Aggregates",
    prompt: "Which clause filters rows after GROUP BY?",
    choices: ["WHERE", "HAVING", "FILTER", "GROUP FILTER"],
    correctIndex: 1,
    explanation: "WHERE filters rows before grouping; HAVING filters after grouping.",
  },
  {
    id: "q5",
    language: "React",
    langSlug: "react",
    topic: "Hooks",
    prompt: "Which hook is best for derived expensive computation?",
    choices: ["useState", "useEffect", "useMemo", "useRef"],
    correctIndex: 2,
    explanation: "useMemo memoizes the result of a function across renders when deps don't change.",
  },
  {
    id: "q6",
    language: "HTML",
    langSlug: "html",
    topic: "Semantics",
    prompt: "Which element is most appropriate for the site's primary content?",
    choices: ["<section>", "<main>", "<article>", "<div>"],
    correctIndex: 1,
    explanation: "<main> represents the dominant content of the document — only one per page.",
  },
  {
    id: "q7",
    language: "JavaScript",
    langSlug: "javascript",
    topic: "Equality",
    prompt: "What does `0 == '0'` return?",
    choices: ["true", "false", "TypeError", "NaN"],
    correctIndex: 0,
    explanation: "== coerces types — '0' becomes 0, then 0 == 0 is true. Use === to avoid coercion.",
  },
  {
    id: "q8",
    language: "Python",
    langSlug: "python",
    topic: "Truthiness",
    prompt: "Which value is truthy?",
    choices: ["0", "''", "[]", "'False'"],
    correctIndex: 3,
    explanation: "Non-empty strings are truthy — even the string 'False'.",
  },
  {
    id: "q9",
    language: "JavaScript",
    langSlug: "javascript",
    topic: "Scope",
    prompt: "Which keyword creates a block-scoped, reassignable variable?",
    choices: ["var", "let", "const", "static"],
    correctIndex: 1,
    explanation: "`let` is block-scoped and reassignable. `const` is block-scoped but not reassignable.",
  },
  {
    id: "q10",
    language: "JavaScript",
    langSlug: "javascript",
    topic: "Arrays",
    prompt: "What does `[1,2,3].slice(1)` return?",
    choices: ["[1]", "[2, 3]", "[1, 2]", "Mutated [2, 3] in place"],
    correctIndex: 1,
    explanation: "slice returns a new array starting at the given index — it does not mutate.",
  },
  {
    id: "q11",
    language: "JavaScript",
    langSlug: "javascript",
    topic: "Objects",
    prompt: "Which expression safely reads `user.address.city` when address may be undefined?",
    choices: ["user.address.city", "user?.address?.city", "user!.address!.city", "user&.address&.city"],
    correctIndex: 1,
    explanation: "Optional chaining (?.) short-circuits to undefined if a link in the chain is nullish.",
  },
  {
    id: "q12",
    language: "JavaScript",
    langSlug: "javascript",
    topic: "Events",
    prompt: "Inside an arrow function method, what does `this` refer to?",
    choices: [
      "The element that fired the event",
      "Whatever `this` was in the enclosing scope",
      "Always the global object",
      "undefined",
    ],
    correctIndex: 1,
    explanation: "Arrow functions don't bind their own `this` — they inherit from the enclosing lexical scope.",
  },
  {
    id: "q13",
    language: "Python",
    langSlug: "python",
    topic: "Strings",
    prompt: "Which expression formats `name` and `score` into one string?",
    choices: [
      "f\"{name} scored {score}\"",
      "\"{name} scored {score}\"",
      "name + ' scored ' + score",
      "format(name, score)",
    ],
    correctIndex: 0,
    explanation: "f-strings interpolate expressions using {var} inside an `f\"...\"` literal.",
  },
  {
    id: "q14",
    language: "Python",
    langSlug: "python",
    topic: "Dicts",
    prompt: "Which call returns a default if the key is missing?",
    choices: ["d[key]", "d.get(key, default)", "d.fetch(key)", "d.pop(key)"],
    correctIndex: 1,
    explanation: "`dict.get(k, default)` returns the value if present, else the provided default.",
  },
  {
    id: "q15",
    language: "Python",
    langSlug: "python",
    topic: "Functions",
    prompt: "What does `*args` collect inside a function signature?",
    choices: [
      "All keyword arguments as a dict",
      "All positional arguments as a tuple",
      "A single iterable argument",
      "Nothing — it's a syntax error",
    ],
    correctIndex: 1,
    explanation: "`*args` packs the remaining positional arguments into a tuple.",
  },
  {
    id: "q16",
    language: "Python",
    langSlug: "python",
    topic: "Errors",
    prompt: "Which clause runs whether or not an exception was raised?",
    choices: ["except", "else", "finally", "raise"],
    correctIndex: 2,
    explanation: "`finally` always runs — perfect for cleanup like closing files or connections.",
  },
  {
    id: "q17",
    language: "TypeScript",
    langSlug: "typescript",
    topic: "Types",
    prompt: "What does `unknown` mean in TypeScript?",
    choices: [
      "Same as `any`",
      "A safer `any` — must be narrowed before use",
      "Disallows everything",
      "A literal type alias",
    ],
    correctIndex: 1,
    explanation: "`unknown` accepts anything but forces you to narrow the type before using it.",
  },
  {
    id: "q18",
    language: "TypeScript",
    langSlug: "typescript",
    topic: "Narrowing",
    prompt: "Which check narrows `x: string | number` to a string?",
    choices: ["typeof x === 'string'", "x instanceof String", "x as string", "x.toString()"],
    correctIndex: 0,
    explanation: "`typeof` is the standard primitive narrowing in TypeScript and works in strict mode.",
  },
  {
    id: "q19",
    language: "HTML",
    langSlug: "html",
    topic: "Forms",
    prompt: "Which input type triggers a numeric keypad on mobile?",
    choices: ["text", "tel", "number", "string"],
    correctIndex: 2,
    explanation: "type=\"number\" requests a numeric keypad and provides built-in validation.",
  },
  {
    id: "q20",
    language: "HTML",
    langSlug: "html",
    topic: "Accessibility",
    prompt: "Which attribute provides a label for an icon-only button to screen readers?",
    choices: ["title", "alt", "aria-label", "name"],
    correctIndex: 2,
    explanation: "`aria-label` gives an accessible name when there's no visible text.",
  },
  {
    id: "q21",
    language: "HTML",
    langSlug: "html",
    topic: "Media",
    prompt: "Which attribute lets you preload images responsively in <img>?",
    choices: ["src", "srcset", "sizes", "media"],
    correctIndex: 1,
    explanation: "`srcset` (paired with `sizes`) lets the browser pick the best image variant.",
  },
  {
    id: "q22",
    language: "React",
    langSlug: "react",
    topic: "State",
    prompt: "Which hook stores a value that doesn't trigger re-renders?",
    choices: ["useState", "useMemo", "useRef", "useEffect"],
    correctIndex: 2,
    explanation: "`useRef` keeps a mutable value across renders without causing re-renders.",
  },
  {
    id: "q23",
    language: "React",
    langSlug: "react",
    topic: "Props",
    prompt: "Why must lists of components have a `key` prop?",
    choices: [
      "It styles the list",
      "It tells React how to identify items between renders",
      "It improves SEO",
      "It hides items from React Devtools",
    ],
    correctIndex: 1,
    explanation: "Stable keys help React match elements across renders for efficient updates.",
  },
  {
    id: "q24",
    language: "React",
    langSlug: "react",
    topic: "Effects",
    prompt: "When does a useEffect with empty deps `[]` run?",
    choices: ["On every render", "Only on mount and unmount", "Only when state changes", "Never"],
    correctIndex: 1,
    explanation: "Empty deps means the effect runs once on mount; cleanup runs once on unmount.",
  },
  {
    id: "q25",
    language: "SQL",
    langSlug: "sql",
    topic: "Joins",
    prompt: "Which join keeps rows from BOTH tables, even with no match?",
    choices: ["INNER JOIN", "LEFT JOIN", "FULL OUTER JOIN", "CROSS JOIN"],
    correctIndex: 2,
    explanation: "FULL OUTER JOIN keeps unmatched rows from both sides, filling missing columns with NULL.",
  },
  {
    id: "q26",
    language: "SQL",
    langSlug: "sql",
    topic: "Indexes",
    prompt: "Which is usually true about indexes?",
    choices: [
      "They speed up writes",
      "They speed up reads but slow down writes",
      "They slow down both reads and writes",
      "They only help with ORDER BY",
    ],
    correctIndex: 1,
    explanation: "Indexes accelerate lookups but add overhead to insert/update/delete.",
  },
  {
    id: "q27",
    language: "Go",
    langSlug: "go",
    topic: "Concurrency",
    prompt: "Which keyword launches a function in a new goroutine?",
    choices: ["thread", "go", "async", "spawn"],
    correctIndex: 1,
    explanation: "`go funcName()` runs the call concurrently on a goroutine.",
  },
  {
    id: "q28",
    language: "Go",
    langSlug: "go",
    topic: "Channels",
    prompt: "Sending on a closed channel will...",
    choices: ["return zero value", "block forever", "panic", "succeed silently"],
    correctIndex: 2,
    explanation: "Sending on a closed channel panics. Receiving from one returns the zero value.",
  },
  {
    id: "q29",
    language: "Rust",
    langSlug: "rust",
    topic: "Ownership",
    prompt: "What happens after you pass an owned `String` into a function?",
    choices: [
      "The original variable is still usable",
      "It's copied automatically",
      "Ownership moves; the original is no longer usable",
      "It's borrowed by reference",
    ],
    correctIndex: 2,
    explanation: "Non-Copy values move when passed by value — use `&` to borrow instead.",
  },
  {
    id: "q30",
    language: "Java",
    langSlug: "java",
    topic: "Collections",
    prompt: "Which collection allows duplicates and preserves insertion order?",
    choices: ["HashSet", "TreeSet", "ArrayList", "HashMap"],
    correctIndex: 2,
    explanation: "`ArrayList` is an ordered, indexable list that allows duplicates.",
  },
  {
    id: "q31",
    language: "C",
    langSlug: "c",
    topic: "Pointers",
    prompt: "What does `*p` mean given `int *p`?",
    choices: [
      "The address of p",
      "The value at the address p points to",
      "Multiplication by 1",
      "Cast to int",
    ],
    correctIndex: 1,
    explanation: "`*p` dereferences the pointer — it reads the int at the address stored in p.",
  },
  {
    id: "q32",
    language: "C++",
    langSlug: "cpp",
    topic: "Memory",
    prompt: "Which is the modern C++ way to manage a single-owner heap object?",
    choices: ["raw new/delete", "std::unique_ptr", "std::shared_ptr", "malloc/free"],
    correctIndex: 1,
    explanation: "`unique_ptr` provides exclusive ownership with automatic cleanup at scope exit.",
  },
  {
    id: "q33",
    language: "Bash",
    langSlug: "bash",
    topic: "Variables",
    prompt: "How do you read $VAR with a default fallback if unset?",
    choices: ["${VAR-default}", "${VAR:-default}", "${VAR=default}", "${VAR??default}"],
    correctIndex: 1,
    explanation: "`${VAR:-default}` returns default if VAR is unset OR empty.",
  },
  {
    id: "q34",
    language: "Node.js",
    langSlug: "nodejs",
    topic: "Async",
    prompt: "Which API reads a file without blocking the event loop?",
    choices: [
      "fs.readFileSync",
      "fs.promises.readFile",
      "process.stdin.read",
      "require('file')",
    ],
    correctIndex: 1,
    explanation: "`fs.promises.readFile` returns a Promise — non-blocking and Promise-friendly.",
  },
]

export type SpeedDrillStep = {
  prompt: string
  answer: string
  hint?: string
}

export type SpeedDrill = {
  id: string
  language: string
  langSlug: string
  topic: string
  durationSec: number
  steps: SpeedDrillStep[]
}

export const speedDrills: SpeedDrill[] = [
  {
    id: "s1",
    language: "JavaScript",
    langSlug: "javascript",
    topic: "Array methods",
    durationSec: 60,
    steps: [
      { prompt: "Method that returns a new transformed array", answer: "map" },
      { prompt: "Method that filters elements by a predicate", answer: "filter" },
      { prompt: "Method that reduces array to a single value", answer: "reduce" },
      { prompt: "Method that returns the first matching element", answer: "find" },
      { prompt: "Method that tests if any element passes", answer: "some" },
    ],
  },
  {
    id: "s2",
    language: "Python",
    langSlug: "python",
    topic: "Built-ins",
    durationSec: 60,
    steps: [
      { prompt: "Function that returns the length of an iterable", answer: "len" },
      { prompt: "Function that pairs two iterables", answer: "zip" },
      { prompt: "Function that gives index/value pairs", answer: "enumerate" },
      { prompt: "Function that converts to a list", answer: "list" },
      { prompt: "Function that sums numbers", answer: "sum" },
    ],
  },
  {
    id: "s3",
    language: "SQL",
    langSlug: "sql",
    topic: "Clauses",
    durationSec: 60,
    steps: [
      { prompt: "Clause that picks columns", answer: "SELECT" },
      { prompt: "Clause that filters rows", answer: "WHERE" },
      { prompt: "Clause that groups rows", answer: "GROUP BY" },
      { prompt: "Clause that filters groups", answer: "HAVING" },
      { prompt: "Clause that sorts results", answer: "ORDER BY" },
    ],
  },
]

export const practiceStats = {
  mistakesFixed: 23,
  weakTopicsImproved: 4,
  revisionsThisWeek: 7,
  quizAccuracy: 78,
  speedRunsCompleted: 12,
  practiceStreakDays: 9,
  longestPracticeStreak: 19,
}
