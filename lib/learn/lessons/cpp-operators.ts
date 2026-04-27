import type { TopicContent } from "../types"

export const cppOperators: Partial<TopicContent> = {
  heading: "C++ Operators — including the ones you can overload",
  intro: [
    "Operators in C++ are a kind of function call in disguise. `a + b` is really `operator+(a, b)`. That insight makes the language feel less mysterious — and it explains why C++ lets you teach your own types how to respond to `+`, `<<`, `==`, and friends.",
    "This lesson covers two layers. First the everyday operators every C++ program uses: arithmetic, comparison, logical, bitwise, assignment. Then operator overloading — defining what `+` should mean for your `Vec2` or `Money` type.",
    "Used well, overloading makes math-y code read like math. Used badly, it surprises everyone. We'll cover both sides.",
  ],
  bullets: [
    "Arithmetic, comparison, logical, bitwise, and assignment operators",
    "Short-circuit evaluation in `&&` and `||`",
    "Pre- vs post-increment (and why it matters)",
    "Operator overloading for your own types",
    "When to overload — and when to write a named function instead",
  ],
  prerequisites: ["C++ syntax", "Functions", "Classes (basic)"],
  xpReward: 75,
  code: {
    filename: "operators.cpp",
    language: "cpp",
    code: `#include <iostream>

int main() {
    int a = 7, b = 3;

    // Arithmetic
    std::cout << "a + b = " << a + b << '\\n'; // 10
    std::cout << "a / b = " << a / b << '\\n'; // 2 (integer division)
    std::cout << "a % b = " << a % b << '\\n'; // 1

    // Comparison
    std::cout << (a > b) << '\\n';   // 1 (true)

    // Logical (short-circuit)
    bool ok = a != 0 && b / a > 0;

    // Bitwise
    int mask = 0b1100;
    std::cout << (mask & 0b1010) << '\\n'; // 0b1000 -> 8

    // Compound assignment
    a += 5;       // a = a + 5
    std::cout << a << '\\n'; // 12
}`,
  },
  examples: [
    {
      filename: "vec2.cpp",
      language: "cpp",
      code: `#include <iostream>

struct Vec2 {
    double x{}, y{};

    Vec2 operator+(const Vec2& other) const {
        return { x + other.x, y + other.y };
    }

    Vec2& operator+=(const Vec2& other) {
        x += other.x;
        y += other.y;
        return *this;
    }

    bool operator==(const Vec2& other) const = default;
};

std::ostream& operator<<(std::ostream& os, const Vec2& v) {
    return os << '(' << v.x << ", " << v.y << ')';
}

int main() {
    Vec2 a{1.0, 2.0};
    Vec2 b{3.0, 4.0};
    Vec2 c = a + b;       // operator+
    a += b;               // operator+=
    std::cout << c << '\\n'; // (4, 6)
}`,
    },
    {
      filename: "increment.cpp",
      language: "cpp",
      code: `#include <iostream>

int main() {
    int x = 5;
    std::cout << x++ << '\\n'; // 5 (post: returns old value, then increments)
    std::cout << ++x << '\\n'; // 7 (pre:  increments first, returns new value)
}`,
    },
  ],
  notes: [
    {
      kind: "tip",
      text: "Reach for `operator==` and `operator<<` first when overloading. Pretty printing and equality are universal — math operators are domain-specific.",
    },
    {
      kind: "warn",
      text: "`a / b` with two ints is integer division. `7 / 2` is `3`, not `3.5`. Cast one side to `double` if you wanted the fractional answer.",
    },
  ],
  commonMistakes: [
    {
      title: "Confusing `=` with `==`",
      body: "`if (x = 0)` assigns 0 to `x` and evaluates to 0 (false). It compiles, runs, and never enters the branch.",
      fix: "Use `==` for comparison. Modern compilers warn about this; turn warnings up to error: `-Wall -Werror`.",
    },
    {
      title: "Overloading operators with surprising meaning",
      body: "Overloading `+` to send an HTTP request, or `<<` to mutate state, makes code unreadable.",
      fix: "If the meaning isn't obvious from school math or stream conventions, write a named function instead.",
    },
    {
      title: "Returning the wrong type from overloads",
      body: "`operator+` should usually return by value (a new object). `operator+=` should return `*this` by reference so chaining works.",
      fix: "Match the conventions: `T operator+`, `T& operator+=`, `bool operator==`, `std::ostream& operator<<`.",
    },
  ],
  debuggingTips: [
    "If a chained expression behaves oddly, parenthesize generously and re-check operator precedence. `*p++` is different from `(*p)++`.",
    "When `<<` doesn't print your type, check that you wrote it as a free function (or `friend`) returning `std::ostream&`.",
    "If a compound assignment doesn't chain (`a += b += c` not compiling), `operator+=` probably returns `void` instead of `T&`.",
  ],
  bestPractices: [
    "Default to `const` correctness: methods that don't mutate should be marked `const`.",
    "Define `operator==` once with `= default` (C++20) — the compiler does the work for you.",
    "Pass non-trivial parameters as `const T&` to avoid unnecessary copies.",
    "Don't overload `&&`, `||`, or `,` for custom types — you'll lose short-circuit evaluation and confuse readers.",
  ],
  practiceProblems: [
    {
      question: "What does `int x = 10 / 3;` print? What about `double x = 10 / 3;`?",
      difficulty: "Easy",
      solution:
        "Both print `3`. The division `10 / 3` happens with two ints — the result is `3` — and only then is it stored in the wider type. Use `10 / 3.0` to force floating-point division.",
    },
    {
      question: "Add an `operator-` to `Vec2` that subtracts component-wise.",
      difficulty: "Easy",
      solution: `Vec2 operator-(const Vec2& other) const {
    return { x - other.x, y - other.y };
}`,
    },
    {
      question:
        "Write a `Money` struct holding `cents` (long long) plus `operator+`, `operator-`, `operator==`, and `operator<<` that prints `$D.CC`.",
      difficulty: "Medium",
      hint: "Print dollars = cents / 100, cents-part = cents % 100, padded with leading zero.",
      solution: `#include <iostream>

struct Money {
    long long cents{};

    Money operator+(const Money& o) const { return { cents + o.cents }; }
    Money operator-(const Money& o) const { return { cents - o.cents }; }
    bool   operator==(const Money& o) const = default;
};

std::ostream& operator<<(std::ostream& os, const Money& m) {
    long long d = m.cents / 100;
    long long c = (m.cents < 0 ? -m.cents : m.cents) % 100;
    if (m.cents < 0) os << '-';
    os << '$' << (d < 0 ? -d : d) << '.';
    if (c < 10) os << '0';
    return os << c;
}`,
    },
  ],
  miniProject: {
    title: "Fraction calculator",
    brief:
      "Build a `Fraction` class storing a numerator and denominator. Implement `+`, `-`, `*`, `/`, `==`, and `<<`. Always reduce to the simplest form (use `std::gcd`). Reject zero denominators.",
    checklist: [
      "Constructor that auto-reduces and rejects zero denominator",
      "Four arithmetic operators returning new `Fraction`s",
      "`operator==` (default works after reduction)",
      "`operator<<` printing `n/d` (or just `n` if denominator is 1)",
      "A `main` that prints `1/2 + 1/3 = 5/6`",
    ],
    starter: {
      filename: "fraction.cpp",
      language: "cpp",
      code: `#include <iostream>
#include <numeric>
#include <stdexcept>

struct Fraction {
    long long num;
    long long den;

    Fraction(long long n, long long d) : num(n), den(d) {
        if (d == 0) throw std::invalid_argument("denominator cannot be zero");
        // TODO: reduce using std::gcd, normalize sign on numerator
    }

    // operator+, operator-, operator*, operator/, operator==, operator<<
};

int main() {
    // Fraction a(1, 2);
    // Fraction b(1, 3);
    // std::cout << (a + b) << '\\n';   // 5/6
}`,
    },
  },
  interviewQuestions: [
    {
      q: "Difference between `++i` and `i++`?",
      a: "`++i` increments `i` and returns the new value. `i++` returns the old value and then increments. For ints they cost the same; for iterators or heavy types, prefer `++i` to avoid a temporary copy.",
    },
    {
      q: "What does short-circuit evaluation mean?",
      a: "`a && b` skips evaluating `b` when `a` is false; `a || b` skips `b` when `a` is true. It's safe to write `p != nullptr && p->ok()` because `p->ok()` won't run if `p` is null.",
    },
    {
      q: "When should you NOT overload an operator?",
      a: "When its meaning isn't obvious. `+` for vector addition is fine; `+` for 'send to server' is hostile. The litmus test: would a stranger guess what your operator does in 5 seconds?",
    },
    {
      q: "Why use `operator+=` plus `operator+` instead of just `operator+`?",
      a: "Implementing `+` in terms of `+=` keeps logic in one place and makes the in-place version cheaper (no temporary). Standard pattern: `T& operator+=(...)` does the work; `T operator+(T a, const T& b) { a += b; return a; }`.",
    },
  ],
  exercises: [
    "Write a single expression that returns true only when `score` is between 0 and 100 inclusive.",
    "Compute the average of three ints without losing precision when the sum isn't divisible by 3.",
    "Define `operator!=` for `Vec2` in terms of `operator==`.",
  ],
  recap: [
    "Operators are functions; that's why you can overload them.",
    "Integer math truncates — promote to `double` when you want decimals.",
    "Short-circuit evaluation is a safety net; rely on it.",
    "Overload only when the meaning is universally understood.",
    "Pair `operator+=` with `operator+` for clean, fast arithmetic types.",
  ],
  proTip:
    "When you overload an operator, immediately add a `<<` overload too. Being able to `std::cout << x` in a debugger or test pays for itself within the hour.",
}
