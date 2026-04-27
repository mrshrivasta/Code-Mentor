import type { LanguageMeta, TopicContent } from "./types"

/**
 * Templates produce {@link TopicContent} based on language metadata. Topic
 * pages start from a template and merge any language-specific overrides
 * (mostly code snippets) on top. Keeps content tone consistent without
 * having to write 13 × 27 essays.
 */
export type Template = (lang: LanguageMeta) => TopicContent

export const TEMPLATES: Record<string, Template> = {
  intro: (l) => ({
    intro: [
      `${l.description}`,
      `Even if you've never written a line of code, ${l.name} is a great place to start. The goal of this track is to take you from "I've heard of it" to "I can build something with it" in about ${l.hours} hours of focused practice.`,
      `Don't worry about memorizing everything. Real engineers Google constantly. What you'll build instead is intuition: knowing where to look and what to try next.`,
    ],
    bullets: [
      `Why ${l.name} exists and what problems it solves`,
      `What kind of projects you'll build with it`,
      `How long it usually takes to feel comfortable`,
      `Your first concrete next step`,
    ],
    notes: [
      {
        kind: "tip",
        text: `Open your notes app. Throughout this track, jot down one thing that surprised you in each lesson. You'll be amazed how fast it adds up.`,
      },
    ],
    exercises: [
      `In one sentence, explain why ${l.name} exists.`,
      `Find a real product built with ${l.name} and look at one screen of it.`,
      `Set a 15-minute timer and skim the next lesson.`,
    ],
  }),

  "get-started": (l) => ({
    intro: [
      `Let's get a working ${l.name} environment on your machine. Don't overthink it: the goal is to run a tiny "hello" program and see output. Everything else builds on that.`,
      `Different operating systems install ${l.name} slightly differently, but the official site walks you through it in under five minutes. Once it's installed, you'll write a file, save it as ${l.fileExt}, and run it.`,
    ],
    bullets: [
      `Install ${l.name} from the official site`,
      `Verify the install from your terminal`,
      `Create a file ending in ${l.fileExt}`,
      `Run it and read the output`,
    ],
    notes: [
      {
        kind: "warn",
        text: `If you get a "command not found" error, the most common fix is closing and reopening your terminal so it picks up the new PATH.`,
      },
    ],
    exercises: [
      `Print "Hello from ${l.name}" with your name attached.`,
      `Change the message and re-run the file. Notice how fast that loop is.`,
    ],
  }),

  syntax: (l) => ({
    intro: [
      `Every language has a "shape" — how blocks are written, where punctuation goes, and what the compiler or interpreter expects. Once your eyes get used to ${l.name}'s shape, reading other people's code stops feeling intimidating.`,
      `The example below covers about 80% of the syntax you'll see day-to-day. Read it once, then read it again and notice the patterns.`,
    ],
    bullets: [
      `How statements end (or don't)`,
      `How code blocks are grouped`,
      `Where comments go and how to write them`,
      `What's whitespace-sensitive vs. cosmetic`,
    ],
    exercises: [
      `Type the example out by hand instead of pasting. Yes, really.`,
      `Break it on purpose by removing one character. Read the error.`,
      `Fix it again. That loop is most of programming.`,
    ],
  }),

  variables: (l) => ({
    intro: [
      `A variable is a label you stick on a value so you can refer to it again. In ${l.name}, you create one, give it a value, and reach for it later by name.`,
      `Naming is half the battle. Good names answer the question "what does this represent?" without you having to read the rest of the file.`,
    ],
    bullets: [
      `How to declare a variable in ${l.name}`,
      `When values can change vs. stay constant`,
      `Naming conventions developers actually use`,
      `Common mistakes when reassigning values`,
    ],
    notes: [
      {
        kind: "tip",
        text: `Default to constants. Only make something mutable when you have a real reason. Future-you will thank you.`,
      },
    ],
    exercises: [
      `Store your name, age, and favorite language in three variables and print them.`,
      `Reassign one of them. Print again. Notice the difference.`,
    ],
  }),

  "data-types": (l) => ({
    intro: [
      `Every value in ${l.name} has a type — a label that tells the language how to behave around it. Numbers know how to add, strings know how to concatenate, lists know how to be iterated.`,
      `You don't need to memorize every type today. Just learn the everyday ones below; they cover almost everything you'll write for weeks.`,
    ],
    bullets: [
      `Numbers, strings, and booleans`,
      `Collection types like arrays / lists / maps`,
      `Nullable values and how to check for them`,
      `Type conversion: when ${l.name} does it for you and when it doesn't`,
    ],
    exercises: [
      `Create a value of each major type and print it.`,
      `Try adding a number and a string. What happens?`,
    ],
  }),

  operators: (l) => ({
    intro: [
      `Operators are the tiny symbols that let you do work on values: add, compare, combine. ${l.name} keeps most operators consistent with what you'd expect from math class, with a few surprises.`,
      `Once these feel automatic, your code will look much closer to "thinking out loud" than translation work.`,
    ],
    bullets: [
      `Arithmetic: + − × ÷ and remainder`,
      `Comparison: equal, not equal, greater, less`,
      `Logical: and, or, not`,
      `Common surprises and gotchas in ${l.name}`,
    ],
    exercises: [
      `Write a small calculator that prints the result of every operator.`,
      `Try comparing a number to a string. Read the error or surprising answer.`,
    ],
  }),

  conditions: (l) => ({
    intro: [
      `Conditional logic is how programs make decisions. "If the user is logged in, show the dashboard. Otherwise, show the login page." Every app you've ever used is built out of these.`,
      `${l.name} gives you if / else and sometimes a switch-style construct. Learn the if/else cold and you'll handle 95% of cases.`,
    ],
    bullets: [
      `Writing if / else if / else chains`,
      `Combining conditions with and / or`,
      `Avoiding deeply nested ifs`,
      `When to use a switch / match instead`,
    ],
    notes: [
      {
        kind: "tip",
        text: `If you're three levels of "if" deep, that's a code smell. Pull the inner part into a function with a clear name.`,
      },
    ],
    exercises: [
      `Write a grade calculator that prints A / B / C / D / F.`,
      `Refactor it to avoid an "else" using early returns.`,
    ],
  }),

  loops: (l) => ({
    intro: [
      `Loops let you repeat work without copy-pasting. Need to print 1 to 100? Loop. Process every item in a list? Loop. Wait until a condition is true? Loop.`,
      `${l.name} has a few loop flavors. The "for-each" style is the one you'll reach for most.`,
    ],
    bullets: [
      `Counting loops with a numeric range`,
      `For-each loops over collections`,
      `While loops for unknown counts`,
      `Breaking out and skipping iterations`,
    ],
    exercises: [
      `Print every even number from 1 to 50.`,
      `Sum the numbers 1..100 without using a formula.`,
      `Re-do the same with a one-liner using ${l.name}'s built-in helpers.`,
    ],
  }),

  functions: (l) => ({
    intro: [
      `A function is a named, reusable bundle of code. Inputs go in, output comes out. Once you learn to think in functions, big programs feel less scary because they're just lots of small ones.`,
      `Aim for short functions. If you can't summarize what one does in a sentence, it's probably trying to do too much.`,
    ],
    bullets: [
      `Defining and calling a function in ${l.name}`,
      `Parameters, defaults, and return values`,
      `Pure functions vs. ones with side effects`,
      `When to extract a function from a longer block`,
    ],
    notes: [
      {
        kind: "tip",
        text: `Name functions with verbs. "send_email" is a great function name. "email" is a confusing one.`,
      },
    ],
    exercises: [
      `Write a function add(a, b). Call it with three different pairs.`,
      `Write a function that returns the larger of two numbers, then test it.`,
    ],
  }),

  arrays: (l) => ({
    intro: [
      `Arrays (or lists, or slices, depending on the language) are ordered collections of values. They're the workhorse data structure of programming.`,
      `${l.name} gives you a friendly set of helpers for arrays — adding, removing, looping, transforming. Get comfortable with these and you'll write a lot less code.`,
    ],
    bullets: [
      `Creating and indexing arrays`,
      `Adding, removing, and slicing items`,
      `Looping with for-each`,
      `Transforming with map / filter / reduce`,
    ],
    exercises: [
      `Build a list of 5 favorite movies and print each.`,
      `Filter to only the ones longer than 90 minutes (mocked data is fine).`,
      `Map titles to uppercase.`,
    ],
  }),

  objects: (l) => ({
    intro: [
      `When data has multiple fields that belong together — a user has a name, email, and id — you reach for an object (or struct, or class). It groups related values under one label.`,
      `In ${l.name}, you'll see this pattern everywhere. APIs return objects, components receive objects, databases serialize to objects.`,
    ],
    bullets: [
      `Creating an object literal / class / struct`,
      `Adding behavior (methods) alongside data`,
      `When to use a class vs. a plain object`,
      `Composing objects out of smaller objects`,
    ],
    exercises: [
      `Model a "Book" with title, author, and pages.`,
      `Add a "summary" method that prints a one-liner.`,
      `Make an array of three Books and print all summaries.`,
    ],
  }),

  oop: (l) => ({
    intro: [
      `Object-oriented programming bundles state and behavior together and lets you reuse code through inheritance and composition. It's not the only paradigm, but it's the dominant one in industry codebases.`,
      `Don't get hung up on the academic terms. The goal is just code that's easier to change six months from now.`,
    ],
    bullets: [
      `Encapsulation: hiding internals behind a clean API`,
      `Inheritance: getting behavior "for free" from a parent`,
      `Polymorphism: same call, different behavior`,
      `Composition: prefer it over deep inheritance trees`,
    ],
    notes: [
      {
        kind: "warn",
        text: `Inheritance is easy to overuse. Most teams now reach for composition first and only use inheritance when there's a clear "is-a" relationship.`,
      },
    ],
    exercises: [
      `Model a base class Animal with a speak() method.`,
      `Create Dog and Cat subclasses with their own sounds.`,
      `Loop over a list of animals and call speak() on each.`,
    ],
  }),

  "file-handling": (l) => ({
    intro: [
      `Reading and writing files is how programs persist data outside their own memory. Logs, configs, exports, imports — all files.`,
      `${l.name}'s standard tools for files focus on three operations: open, read or write, close. Modern code uses helpers that take care of "close" for you.`,
    ],
    bullets: [
      `Reading a file as text`,
      `Writing a file (creating or overwriting)`,
      `Appending to an existing file`,
      `Handling files that might not exist`,
    ],
    exercises: [
      `Write a small program that creates "notes.txt" with three lines.`,
      `Read it back, print each line, and add a new line at the end.`,
    ],
  }),

  "error-handling": (l) => ({
    intro: [
      `Real programs hit errors. Files go missing, networks fail, users type weird things. Good code expects errors and reacts gracefully instead of crashing.`,
      `${l.name} has a structured way to catch and respond to errors. Use it deliberately — wrapping every line in try/catch is a smell.`,
    ],
    bullets: [
      `Throwing / raising errors with helpful messages`,
      `Catching specific error types`,
      `Cleaning up resources after a failure`,
      `Bubbling errors up vs. swallowing them silently`,
    ],
    notes: [
      {
        kind: "warn",
        text: `Never silence an error and move on without logging it. That's how 3 a.m. debugging sessions are born.`,
      },
    ],
    exercises: [
      `Write code that asks for a number and divides 100 by it. Handle the case where the user types a word.`,
      `Add a "finally" block that always runs, success or failure.`,
    ],
  }),

  modules: (l) => ({
    intro: [
      `Once your file gets longer than a screen or two, it's time to split it up. Modules / packages let you organize related code into separate files and import what you need.`,
      `${l.name} has a package ecosystem — a huge library of code other people have already written. Knowing how to find and install packages is a real skill.`,
    ],
    bullets: [
      `Splitting code across multiple files`,
      `Exporting and importing values`,
      `Installing third-party packages`,
      `Pinning versions so your build is reproducible`,
    ],
    exercises: [
      `Move a function from your main file into its own file and import it back.`,
      `Find one popular ${l.name} package and read its README.`,
    ],
  }),

  apis: (l) => ({
    intro: [
      `An API is just a server promising "if you ask me X, I'll respond with Y." From your code you make an HTTP request, the server replies with JSON, and you do something with it.`,
      `Once you can call an API, the entire internet becomes your toolkit. Weather, payments, AI, maps — they're all an HTTP request away.`,
    ],
    bullets: [
      `Making GET and POST requests`,
      `Reading JSON responses`,
      `Sending headers and authentication`,
      `Handling errors and slow networks`,
    ],
    exercises: [
      `Call a public API (GitHub, weather, Pokémon) and print one field.`,
      `Add error handling so your program survives a network hiccup.`,
    ],
  }),

  advanced: (l) => ({
    intro: [
      `Once basics feel boring, the fun part starts. ${l.name} has a stack of advanced features — things like concurrency, generics, metaprogramming, performance tuning — that separate "I know it" from "I'm fluent."`,
      `Don't try to learn all of these at once. Pick one, build one project that needs it, then move on.`,
    ],
    bullets: [
      `Concurrency / async patterns`,
      `Generics or type-driven design`,
      `Memory and performance tuning`,
      `Metaprogramming or reflection`,
    ],
    exercises: [
      `Pick one advanced feature and write a small toy example.`,
      `Read the official docs section about it. Bookmark it.`,
    ],
  }),

  debugging: (l) => ({
    intro: [
      `Debugging is the real job. Most of your time isn't writing new code, it's figuring out why what you wrote isn't doing what you thought.`,
      `Strong debuggers don't guess; they form a hypothesis, test it, and narrow down. The tools below make that loop fast.`,
    ],
    bullets: [
      `Reading stack traces top-down`,
      `Using print / log statements strategically`,
      `Stepping through code in a debugger`,
      `Common ${l.name} bugs and what they really mean`,
    ],
    notes: [
      {
        kind: "tip",
        text: `Before you Google an error, read it twice. The exact filename and line number are usually all you need.`,
      },
    ],
    exercises: [
      `Take a working program, introduce a bug on purpose, and find it without re-reading your changes.`,
    ],
  }),

  tips: (l) => ({
    intro: [
      `Here are the kinds of small habits that make ${l.name} feel "easy" after a year. None of them are revolutionary — together, they compound.`,
      `Steal whatever fits, ignore the rest. The goal is your version of fluency, not a textbook one.`,
    ],
    bullets: [
      `Keep a "scratch" file open for quick experiments`,
      `Format on save — never argue about whitespace`,
      `Read one piece of someone else's code per week`,
      `When stuck, write the docstring first, then the body`,
    ],
    notes: [
      {
        kind: "tip",
        text: `If you can explain a problem clearly out loud, you usually solve it before reaching the punchline. This is called "rubber duck debugging."`,
      },
    ],
  }),

  "best-practices": (l) => ({
    intro: [
      `Best practices aren't laws — they're cached lessons from people who shipped a lot of code. Most of them boil down to "make this easy for the next person to read, even if that person is you in three months."`,
      `Pick the practices below that feel sane to you and make them automatic.`,
    ],
    bullets: [
      `Names should answer "what is this?" not "how is this stored?"`,
      `Functions: short, single-purpose, well-named`,
      `Consistent formatting (use a formatter)`,
      `Write small things, then compose`,
    ],
    exercises: [
      `Open an old file of yours and rename the three worst names.`,
      `Pick one function over 30 lines long and split it into two.`,
    ],
  }),

  projects: (l) => ({
    intro: [
      `The fastest way to truly learn ${l.name} is to build something. Tutorials feel productive; projects actually rewire your brain.`,
      `Start with something tiny that actually works. You can grow it later. A finished tiny project beats a half-built ambitious one every time.`,
    ],
    bullets: [
      `Beginner: a calculator, a quiz, a to-do list`,
      `Intermediate: a CLI tool, a small web scraper, a notes app`,
      `Advanced: a clone of a real product you use`,
      `Always: deploy or share it somewhere public`,
    ],
    exercises: [
      `Pick one beginner project from above. Spend an hour today.`,
      `Push it to GitHub even if it's ugly.`,
    ],
  }),

  "job-projects": (l) => ({
    intro: [
      `Recruiters look for projects that show real-world thinking — code that handles edge cases, not toy problems. Three solid projects on your portfolio beat ten throwaway tutorials.`,
      `Pick projects that mirror the role you want. Aiming for backend? Build APIs. Aiming for frontend? Build interfaces. Always include a README with screenshots.`,
    ],
    bullets: [
      `A project that talks to a real API`,
      `A project with a database and authentication`,
      `A project deployed publicly with a custom domain`,
      `A README that explains what, why, and how`,
    ],
    exercises: [
      `Plan a 1-week portfolio project: write its README first, code second.`,
      `Add a "Lessons learned" section once you ship it.`,
    ],
  }),

  interview: (l) => ({
    intro: [
      `Interview prep for ${l.name} usually has three parts: language fundamentals, problem-solving, and behavioral. Most candidates focus only on the second and underprepare for the others.`,
      `The best prep is consistent: a couple of problems a day, a weekly mock, and reading good code. Cramming the night before doesn't work.`,
    ],
    bullets: [
      `Language fundamentals: how data types and scope really work`,
      `Common patterns: hash maps, two pointers, recursion`,
      `System-design at the level your role expects`,
      `Behavioral stories ready in STAR format`,
    ],
    exercises: [
      `Write a function reverseString without using built-ins.`,
      `Explain out loud how a hash map works in 60 seconds.`,
      `Have one project ready you can deep-dive on.`,
    ],
  }),

  dsa: (l) => ({
    intro: [
      `Data Structures & Algorithms is the part of computer science that doesn't go away. The names sound scary; the ideas are friendly.`,
      `In ${l.name}, you'll use most of these without realizing it. Learning them explicitly makes you faster and helps you in interviews.`,
    ],
    bullets: [
      `Arrays, hash maps, sets`,
      `Stacks and queues`,
      `Trees and graphs (basics)`,
      `Sorting and searching at a high level`,
    ],
    exercises: [
      `Implement a stack with push, pop, peek using ${l.name}'s array.`,
      `Solve "two sum" and explain why the hash-map version is faster.`,
    ],
  }),

  libraries: (l) => ({
    intro: [
      `You don't have to write everything from scratch. ${l.name} has a thriving ecosystem of libraries and frameworks people use in production every day.`,
      `Knowing which tool to reach for is a real skill. The list below is intentionally short — start here, branch out as needed.`,
    ],
    bullets: [
      `What "framework" vs. "library" actually means`,
      `The 2-3 ecosystem favorites for ${l.name}`,
      `How to evaluate a package's health (downloads, recent commits, issues)`,
      `Avoiding "dependency soup"`,
    ],
    exercises: [
      `Pick one popular ${l.name} library, install it, and call one function.`,
      `Write down what you'd use it for in a real project.`,
    ],
  }),

  database: (l) => ({
    intro: [
      `Almost every real app talks to a database. SQL is the dominant language for relational databases (Postgres, MySQL, SQLite). NoSQL options like MongoDB are document-based.`,
      `From ${l.name}, you'll use a "driver" or "ORM" to talk to your database. Learn the SQL underneath even if you use an ORM — it'll save you when things get weird.`,
    ],
    bullets: [
      `Connecting to a database from ${l.name}`,
      `Reading and writing rows safely (parameterized queries!)`,
      `Indexes and why simple queries can be slow`,
      `Backups, migrations, and not losing data`,
    ],
    notes: [
      {
        kind: "warn",
        text: `Never concatenate user input into a SQL string. Always use parameters. This is the most common security bug on the web.`,
      },
    ],
    exercises: [
      `Create a SQLite database with a "tasks" table and three rows.`,
      `Write a function in ${l.name} that fetches all open tasks.`,
    ],
  }),

  practice: (l) => ({
    intro: [
      `Practice beats theory. Set aside 15-30 minutes a day for small ${l.name} problems. Done daily, this is more powerful than a weekend cram.`,
      `The goal isn't speed — it's reps. Each problem you solve makes the next one a little easier.`,
    ],
    bullets: [
      `One small daily exercise (15-30 mins)`,
      `One weekly mid-size build (a few hours)`,
      `One monthly capstone you can show off`,
      `One "interview-style" problem per week`,
    ],
    exercises: [
      `Solve "FizzBuzz" in ${l.name} from memory.`,
      `Pick a problem you solved last week and try to do it in half the lines.`,
    ],
  }),
}

/**
 * Default fallback content used if a topic doesn't have a template above.
 */
export const DEFAULT_TEMPLATE: Template = (l) => ({
  intro: [
    `This lesson is part of the ${l.name} track. Use it as a quick checkpoint — read through, scan the example, and move on.`,
  ],
})
