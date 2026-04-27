import type { TopicContent } from "../types"

export const javascriptFunctions: Partial<TopicContent> = {
  heading: "JavaScript Functions — values that do work",
  intro: [
    "In JavaScript, a function is a value, just like a number or a string. You can store one in a variable, pass one to another function, return one from a function, and call it whenever you need it.",
    "There are four shapes you'll see most: function declarations, function expressions, arrow functions, and methods on an object. They all run code. They differ in what `this` means and whether you can call them before they're written.",
    "Once you treat functions as ordinary values, callbacks, higher-order functions, and most of the standard library stop feeling magical.",
  ],
  bullets: [
    "Declare a function with `function`, an arrow `=>`, or a method shorthand inside an object",
    "Parameters are placeholders, arguments are real values",
    "Functions always return something — `undefined` if you don't say otherwise",
    "Arrow functions don't bind their own `this` — that's a feature, not a bug",
    "Pass functions around like any other value",
  ],
  prerequisites: ["JavaScript variables (`let`, `const`)", "Basic arithmetic and strings"],
  xpReward: 70,
  code: {
    filename: "functions.js",
    language: "javascript",
    code: `// 1. Function declaration
function greet(name) {
  return \`Hello, \${name}!\`
}

// 2. Function expression — assigned to a variable
const square = function (n) {
  return n * n
}

// 3. Arrow function — concise syntax, no own \`this\`
const double = (n) => n * 2

// 4. Method on an object
const math = {
  cube(n) {
    return n * n * n
  },
}

console.log(greet("Alex"))   // Hello, Alex!
console.log(square(5))       // 25
console.log(double(7))       // 14
console.log(math.cube(3))    // 27`,
  },
  examples: [
    {
      filename: "callbacks.js",
      language: "javascript",
      code: `// Pass a function as an argument — that's a callback.
const numbers = [1, 2, 3, 4]
const doubled = numbers.map((n) => n * 2)
console.log(doubled) // [2, 4, 6, 8]

// Same idea, named function:
function negate(n) {
  return -n
}
const negative = numbers.map(negate)
console.log(negative) // [-1, -2, -3, -4]`,
    },
    {
      filename: "closures.js",
      language: "javascript",
      code: `// A function "closes over" the variables in scope when it was created.
function counter() {
  let count = 0
  return function () {
    count += 1
    return count
  }
}

const next = counter()
console.log(next(), next(), next()) // 1 2 3`,
    },
  ],
  notes: [
    {
      kind: "tip",
      text: "Default to arrow functions for callbacks, plain `function` declarations for top-level helpers. Predictable `this`, predictable hoisting.",
    },
    {
      kind: "note",
      text: "Function declarations are hoisted — you can call them before the line they're defined on. Arrow functions and function expressions are not.",
    },
  ],
  commonMistakes: [
    {
      title: "Forgetting `return`",
      body: "Arrow functions with a body `{ ... }` don't return automatically. `const sum = (a, b) => { a + b }` returns `undefined`.",
      fix: "Either drop the braces — `(a, b) => a + b` — or write `return a + b` inside them.",
    },
    {
      title: "Shadowing parameters",
      body: "Naming a parameter the same as an outer variable doesn't update the outer variable; it creates a new local one for the call.",
      fix: "Treat parameters as fresh inputs. If you need to update outer state, return a new value and let the caller assign it.",
    },
    {
      title: "Calling a method without its object",
      body: "`const log = console.log; log('hi')` may work, but with most methods you'll lose `this` and get a `TypeError`.",
      fix: "Either call the method directly, or bind it: `const log = console.log.bind(console)`.",
    },
  ],
  debuggingTips: [
    "When a callback isn't firing, check that you're passing the function (`onClick={handle}`) instead of calling it (`onClick={handle()}`).",
    "If `this` is `undefined`, you're probably inside an arrow function nested in something that expected a method. Convert the outer function to a regular `function` or pre-bind it.",
    "`console.log` the function itself (not its return value) to confirm you wired the right one. Functions print as their source.",
  ],
  bestPractices: [
    "Keep functions small. If you can't name what one does in five words, split it.",
    "Default parameters (`function fetch(url, retries = 3)`) read better than `if (retries === undefined)`.",
    "Return early on bad input. Nested `if` pyramids age poorly.",
    "Prefer pure functions: same input → same output, no side effects. They're trivially testable.",
  ],
  practiceProblems: [
    {
      question: "Write `add(a, b)` that returns the sum, then call it with two numbers and log the result.",
      difficulty: "Easy",
      solution: `function add(a, b) {
  return a + b
}
console.log(add(2, 3)) // 5`,
    },
    {
      question: "Write `greet(name)` that returns 'Hello, NAME!' (uppercase name). Use a template literal.",
      difficulty: "Easy",
      hint: "`name.toUpperCase()`",
      solution: `const greet = (name) => \`Hello, \${name.toUpperCase()}!\`
console.log(greet("alex")) // Hello, ALEX!`,
    },
    {
      question: "Implement `once(fn)`: returns a new function that only runs `fn` the first time it's called and returns the cached result on later calls.",
      difficulty: "Medium",
      hint: "Closures: keep a `called` flag and a `result` variable in the outer scope.",
      solution: `function once(fn) {
  let called = false
  let result
  return function (...args) {
    if (!called) {
      result = fn(...args)
      called = true
    }
    return result
  }
}`,
    },
  ],
  miniProject: {
    title: "Calculator with named operations",
    brief:
      "Build a calculator object with `add`, `subtract`, `multiply`, and `divide` methods, plus an `apply(op, a, b)` that takes the operation name as a string and runs the right method. Bonus: handle divide-by-zero gracefully.",
    checklist: [
      "Four math methods on a single object",
      "An `apply(name, a, b)` dispatcher",
      "Friendly error when dividing by zero",
      "A small loop at the bottom that runs and logs each operation",
    ],
    starter: {
      filename: "calc.js",
      language: "javascript",
      code: `const calc = {
  add(a, b) { return a + b },
  // subtract, multiply, divide ...

  apply(name, a, b) {
    // route to the right method by name
  },
}

console.log(calc.apply("add", 2, 3))
console.log(calc.apply("divide", 10, 0)) // friendly fallback`,
    },
  },
  interviewQuestions: [
    {
      q: "What's the difference between an arrow function and a regular function?",
      a: "Arrow functions don't have their own `this`, `arguments`, or `super`, can't be used as constructors, and have no `prototype`. Regular `function`s do all of those things.",
    },
    {
      q: "What is a closure?",
      a: "A function plus the variables it captured from the scope where it was created. The captured variables stay alive as long as the function does, even if the outer function has returned.",
    },
    {
      q: "Are functions hoisted?",
      a: "Function declarations are fully hoisted — you can call them before their line. Function expressions and arrow functions stored in `let`/`const` are hoisted in name only and throw if used before assignment.",
    },
    {
      q: "What does the rest parameter `(...args)` do?",
      a: "It collects any remaining arguments into a real array inside the function. Pair it with the spread `(...arr)` operator at call sites.",
    },
  ],
  exercises: [
    "Write three functions that each take a number and return: its square, its cube, and a string like '5 squared is 25'.",
    "Pass each function into `[1, 2, 3].map(...)` and log the results.",
    "Now rewrite the same three as arrow functions. Notice how short they get.",
  ],
  recap: [
    "Functions are values; that's the single insight that unlocks the rest.",
    "Four shapes — declaration, expression, arrow, method — same engine underneath.",
    "Arrow functions inherit `this`; regular functions get their own.",
    "Closures let inner functions remember outer scope.",
    "Small, named, pure functions age well.",
  ],
  proTip:
    "When in doubt, write the call first — `add(2, 3)` — then write the function that makes the call true. Designing from the call site keeps your APIs honest.",
}
