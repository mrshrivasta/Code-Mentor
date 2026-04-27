import type { TopicContent } from "../types"

export const rustErrorHandling: Partial<TopicContent> = {
  heading: "Rust Error Handling — Result, Option, and the ? operator",
  intro: [
    "Rust doesn't have exceptions. Instead, errors are values, returned from functions like any other value. The compiler then forces you to handle them — there is no quietly bubbling exception that crashes your program three layers up.",
    "Two types do most of the work. `Option<T>` says 'maybe there's a `T` here, maybe not.' `Result<T, E>` says 'either I succeeded with a `T` or I failed with an `E`.' Together they cover almost every fallible operation in the standard library.",
    "The magic is the `?` operator. Slap it after a `Result` and you get the success value, or — if it was an error — Rust short-circuits the function and returns that error to your caller. It's exception-like ergonomics with full type safety.",
  ],
  bullets: [
    "Model failure with `Result<T, E>` instead of throwing",
    "Model 'maybe absent' with `Option<T>`",
    "Use `match` to handle both arms explicitly",
    "Use `?` to forward errors with one keystroke",
    "Map and combine errors with `map_err`, `?`, and `From`",
  ],
  prerequisites: ["Rust syntax", "Functions", "Ownership and borrowing (intro)"],
  xpReward: 90,
  code: {
    filename: "main.rs",
    language: "rust",
    code: `use std::num::ParseIntError;

fn parse_age(s: &str) -> Result<u32, ParseIntError> {
    s.trim().parse::<u32>()
}

fn main() {
    let input = "27";

    // 1. Match handles both arms — the compiler refuses to let you forget.
    match parse_age(input) {
        Ok(age) => println!("In ten years you'll be {}.", age + 10),
        Err(e)  => println!("Couldn't read age: {e}"),
    }

    // 2. \`unwrap_or\` gives a fallback when you don't care about the error.
    let age = parse_age("oops").unwrap_or(0);
    println!("age = {age}");

    // 3. \`?\` forwards errors to the caller. Works inside any fn that returns Result.
    let _ = greeting("42");
}

fn greeting(input: &str) -> Result<String, ParseIntError> {
    let age = input.trim().parse::<u32>()?; // <-- bubbles the error up
    Ok(format!("Hello, {age}-year-old."))
}`,
  },
  examples: [
    {
      filename: "option.rs",
      language: "rust",
      code: `// Option<T> = Some(T) | None
fn first_word(s: &str) -> Option<&str> {
    s.split_whitespace().next()
}

fn main() {
    match first_word("  hello world  ") {
        Some(w) => println!("first word: {w}"),
        None    => println!("string was empty"),
    }

    // \`if let\` is shorter when you only care about one arm:
    if let Some(w) = first_word("rust") {
        println!("got: {w}");
    }

    // \`unwrap_or\` and \`unwrap_or_else\` are great for defaults.
    let len = first_word("").map(|w| w.len()).unwrap_or(0);
    println!("len = {len}");
}`,
    },
    {
      filename: "chain.rs",
      language: "rust",
      code: `use std::fs;
use std::io;

// Read a file, trim it, parse it as a u32 — every step can fail.
fn read_count(path: &str) -> Result<u32, Box<dyn std::error::Error>> {
    let raw = fs::read_to_string(path)?;          // io::Error -> Box<dyn Error>
    let n   = raw.trim().parse::<u32>()?;         // ParseIntError -> Box<dyn Error>
    Ok(n)
}

fn main() -> io::Result<()> {
    println!("count: {:?}", read_count("count.txt"));
    Ok(())
}`,
    },
  ],
  notes: [
    {
      kind: "tip",
      text: "Reach for `Result` in libraries and `?` in code paths that can fail. Reach for `unwrap()` only in throwaway scripts and tests where a panic is acceptable.",
    },
    {
      kind: "warn",
      text: "`unwrap()` and `expect()` panic on the `Err` arm. They're shortcuts, not error handling. Code review usually rejects them in production paths.",
    },
  ],
  commonMistakes: [
    {
      title: "Using `unwrap` to silence the compiler",
      body: "It compiles. It also crashes the moment the path doesn't exist or the network blips.",
      fix: "Switch to `?`, `match`, or `unwrap_or_else(|e| ...)` — anything that doesn't crash on a normal failure.",
    },
    {
      title: "Returning `Result<(), Error>` from `main` without bubbling",
      body: "Beginners write `main()` returning `()` and then have no way to use `?`. The first call that returns `Result` blocks them.",
      fix: "Change `fn main() {}` to `fn main() -> Result<(), Box<dyn std::error::Error>> {}` and end with `Ok(())`.",
    },
    {
      title: "Mixing error types without conversion",
      body: "If your function returns `Result<_, MyError>` but uses `?` on something that returns `io::Error`, the compiler complains.",
      fix: "Implement `From<io::Error> for MyError` (or use `?` with `Box<dyn Error>` while you prototype).",
    },
  ],
  debuggingTips: [
    "When `?` won't compile, the compiler tells you which `From` impl is missing. Add it, or change the function's `Err` type.",
    "Use `.expect(\"why this should never fail\")` instead of `.unwrap()` — when it does fail, the panic message points at the cause.",
    "For end-of-day debugging, `dbg!(value)` prints the file, line, and value, then returns it so you can drop it inline anywhere.",
  ],
  bestPractices: [
    "Library code: define your own error enum. Application code: `Box<dyn Error>` or `anyhow::Error` are fine.",
    "Always prefer `?` over nested `match` once you have more than two fallible calls in a row.",
    "Don't mix `panic!` and `Result` for the same kind of failure. Pick one and stick with it.",
    "Pair `Result` with logs at the boundary, not deep inside helpers — the helper shouldn't decide how the app shows errors.",
  ],
  practiceProblems: [
    {
      question: "Write `safe_divide(a: i32, b: i32) -> Result<i32, String>` that returns `Err(\"division by zero\".into())` when `b` is zero.",
      difficulty: "Easy",
      solution: `fn safe_divide(a: i32, b: i32) -> Result<i32, String> {
    if b == 0 {
        Err("division by zero".into())
    } else {
        Ok(a / b)
    }
}`,
    },
    {
      question: "Write `last_char(s: &str) -> Option<char>`. Use the iterator's `last()` method and return `Option` directly — no `if`s needed.",
      difficulty: "Easy",
      hint: "`s.chars().last()`",
      solution: `fn last_char(s: &str) -> Option<char> {
    s.chars().last()
}`,
    },
    {
      question:
        "Write `parse_pair(input: &str) -> Result<(i32, i32), Box<dyn std::error::Error>>` that splits on a comma, parses two ints, and returns them. Use `?` everywhere.",
      difficulty: "Medium",
      solution: `fn parse_pair(input: &str) -> Result<(i32, i32), Box<dyn std::error::Error>> {
    let mut parts = input.splitn(2, ',');
    let a = parts.next().ok_or("missing first value")?.trim().parse::<i32>()?;
    let b = parts.next().ok_or("missing second value")?.trim().parse::<i32>()?;
    Ok((a, b))
}`,
    },
  ],
  miniProject: {
    title: "Quiz score reader",
    brief:
      "Read a `scores.txt` file containing one integer per line, ignore blank lines, and report the count, sum, and average. Every step uses `?` — no `unwrap`. Print a friendly message when the file is missing.",
    checklist: [
      "Open `scores.txt` and read it as a string",
      "Iterate lines, skip empty ones, parse to `u32`",
      "Sum, count, and compute the float average",
      "Bubble I/O and parse errors with `?`",
      "Print 'no scores yet' if the file is empty",
    ],
    starter: {
      filename: "main.rs",
      language: "rust",
      code: `use std::fs;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let raw = fs::read_to_string("scores.txt")?;
    let mut total: u32 = 0;
    let mut count: u32 = 0;

    for line in raw.lines() {
        let trimmed = line.trim();
        if trimmed.is_empty() { continue; }
        let n: u32 = trimmed.parse()?; // <-- ? forwards parse errors
        total += n;
        count += 1;
    }

    if count == 0 {
        println!("no scores yet");
    } else {
        let avg = total as f64 / count as f64;
        println!("count={count} sum={total} avg={avg:.2}");
    }
    Ok(())
}`,
    },
  },
  interviewQuestions: [
    {
      q: "Why does Rust prefer `Result` over exceptions?",
      a: "Because errors become part of the type system. Callers see them in the function signature, the compiler refuses to silently ignore them, and there's no hidden control flow — every failure is visible.",
    },
    {
      q: "What does the `?` operator do?",
      a: "On `Result`: returns the `Ok` value or short-circuits the current function with the `Err` (after a `From` conversion). On `Option`: returns `Some`'s inner value or short-circuits with `None`.",
    },
    {
      q: "When would you use `unwrap()` in real code?",
      a: "Tests, prototypes, and asserts where 'this can't fail' is part of the contract — usually paired with `expect(\"reason\")` so the panic message is meaningful. Never as a way to ignore an error you don't want to handle.",
    },
    {
      q: "How do you combine many error types in one function?",
      a: "Define a single error enum with `From` impls for each underlying type, or use `Box<dyn std::error::Error>` / `anyhow::Error` for app code. Then `?` works everywhere.",
    },
  ],
  exercises: [
    "Convert a function that uses `unwrap()` to one that returns `Result` and bubbles with `?`.",
    "Write a function that returns `Option<u32>` and call it twice — once expecting `Some`, once expecting `None`.",
    "Use `match` to handle both arms of a `Result`, then rewrite the same code with `if let` and `?`.",
  ],
  recap: [
    "Errors are values: `Result<T, E>` and `Option<T>`.",
    "`match` makes you handle every arm; the compiler enforces it.",
    "`?` is the bubble-up operator and the most-used tool in fallible code.",
    "`unwrap()` panics — keep it for tests and tiny scripts.",
    "Define your own error enum (or use `anyhow`) once you cross a few error sources.",
  ],
  proTip:
    "When designing a new function, write its signature first — including the `Result<T, E>`. The error type forces you to think about what could go wrong before you've written a single line of logic.",
}
