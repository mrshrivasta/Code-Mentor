import type { TopicContent } from "../types"

export const pythonVariables: Partial<TopicContent> = {
  heading: "Python Variables — name your values",
  intro: [
    "A variable in Python is a label you stick on a value so you can refer to it later. There's no separate 'declare' step — you assign a value with `=` and Python figures out the type for you.",
    "Names are powerful in Python because the language is dynamic: the same name can later point at a different type, and your program will happily run. Powerful, but also a sharp edge — pick names that describe the value, not the moment you wrote them.",
    "The lesson here covers naming, mutation, multiple assignment, constants by convention, and the small handful of mistakes new Pythonistas make on day one.",
  ],
  bullets: [
    "Create a variable with `name = value`",
    "Pick names that describe the value (snake_case)",
    "Treat ALL_CAPS names as constants",
    "Reassign freely — but know the previous value is gone",
    "Multiple assignment lets you set several variables at once",
  ],
  prerequisites: ["Python installed locally or in the in-browser editor", "How to run a `.py` file"],
  xpReward: 60,
  code: {
    filename: "variables.py",
    language: "python",
    code: `# 1. Assign a value
name = "Alex"
age = 27
is_active = True

print(name, age, is_active)
# -> Alex 27 True

# 2. Reassign — the old value is replaced
age = age + 1
print(age)  # 28

# 3. Multiple assignment in one line
x, y, z = 1, 2, 3
print(x, y, z)  # 1 2 3

# 4. Convention: ALL_CAPS = "treat as constant"
MAX_RETRIES = 5`,
  },
  examples: [
    {
      filename: "naming.py",
      language: "python",
      code: `# Good names answer "what is this value?"
user_email = "alex@example.com"
items_in_cart = 3
seconds_until_timeout = 30

# Bad names: vague, abbreviated, or context-free
ue = "alex@example.com"
n = 3
t = 30`,
    },
    {
      filename: "swap.py",
      language: "python",
      code: `# Tuple unpacking lets you swap without a temp variable
left, right = "L", "R"
left, right = right, left
print(left, right)  # R L`,
    },
  ],
  notes: [
    {
      kind: "tip",
      text: "If you can read your code aloud and someone roughly understands what it does, your names are good enough. If you have to translate, rename.",
    },
    {
      kind: "warn",
      text: "Python doesn't enforce constants. ALL_CAPS is a convention — anyone can still reassign MAX_RETRIES. Lean on code review, not the language.",
    },
  ],
  commonMistakes: [
    {
      title: "Comparing values with a single `=`",
      body: "`=` is assignment. To check equality, use `==`. Python will refuse to even parse `if x = 5:` so this surfaces immediately, but it trips everyone once.",
      fix: "Use `==` for comparison and `=` only for assignment.",
    },
    {
      title: "Using a variable before it's assigned",
      body: "`NameError: name 'total' is not defined` means you read a name Python has never seen. Often it's a typo, sometimes a wrong scope.",
      fix: "Search the file for the exact name. Then check the spelling against where you assign it.",
    },
    {
      title: "Mixing types in one variable",
      body: "Python lets `x = 1` then `x = 'one'`. Legal — but a future reader has to track the type in their head.",
      fix: "Keep one variable to one role. If the meaning changes, give the new value a new name.",
    },
  ],
  debuggingTips: [
    "When a value isn't what you expect, drop in `print(repr(name))` — `repr` shows quotes around strings so you can tell `'5'` from `5`.",
    "If the variable seems 'gone', check indentation. In Python, variables defined inside a function are not visible outside it.",
    "`type(x)` answers 'what is this thing actually?' faster than scrolling to where it was assigned.",
  ],
  bestPractices: [
    "Default to descriptive snake_case names: `user_id`, not `u`.",
    "Prefer immutable data when you can — reassigning a name is fine, mutating shared state is where bugs live.",
    "Group related values in a dataclass or dict before you have five parallel variables tracking the same thing.",
    "Avoid one-letter names except for tight loops (`i`, `j`) or coordinate pairs (`x`, `y`).",
  ],
  practiceProblems: [
    {
      question: "Create three variables: your name, your age, and a boolean for whether you've programmed before. Print all three on one line.",
      difficulty: "Easy",
      hint: "`print(a, b, c)` separates values with spaces by default.",
      solution: `name = "Alex"
age = 27
has_coded_before = True
print(name, age, has_coded_before)`,
    },
    {
      question: "Without a temp variable, swap the values of `a` and `b`.",
      difficulty: "Easy",
      hint: "Tuple unpacking does it in one line.",
      solution: `a, b = 1, 2
a, b = b, a
print(a, b)  # 2 1`,
    },
    {
      question: "Given `price = 19.99` and `quantity = 3`, compute `total` (price * quantity) and round it to two decimal places.",
      difficulty: "Medium",
      hint: "`round(value, ndigits)`",
      solution: `price = 19.99
quantity = 3
total = round(price * quantity, 2)
print(total)  # 59.97`,
    },
  ],
  miniProject: {
    title: "Tiny receipt printer",
    brief:
      "Build a 20-line script that takes three items + their prices, computes a 5% tax and a 10% tip, and prints a clean receipt to the terminal. Use only variables and arithmetic — no functions yet.",
    checklist: [
      "Three item names and prices",
      "A subtotal variable",
      "Tax and tip computed from the subtotal",
      "A grand total",
      "A printed block that lines up using f-strings",
    ],
    starter: {
      filename: "receipt.py",
      language: "python",
      code: `# Step 1 — items
item_1 = "Coffee"
price_1 = 4.50

item_2 = "Bagel"
price_2 = 3.25

item_3 = "Juice"
price_3 = 5.00

# Step 2 — math (your job)
subtotal = ...
tax = ...
tip = ...
total = ...

# Step 3 — print a tidy receipt`,
    },
  },
  interviewQuestions: [
    {
      q: "What's the difference between `=` and `==` in Python?",
      a: "`=` assigns a value to a name. `==` compares two values for equality and returns `True` or `False`.",
    },
    {
      q: "Are Python variables typed?",
      a: "Names aren't typed; values are. The same name can later point at a different type. Type hints (e.g. `age: int`) are optional and don't enforce types at runtime.",
    },
    {
      q: "What does `a, b = 1, 2` do?",
      a: "It unpacks the tuple `(1, 2)` into the names `a` and `b`. The same mechanism makes `a, b = b, a` work as a swap.",
    },
    {
      q: "Are constants enforced in Python?",
      a: "No. ALL_CAPS is a convention; the language won't stop reassignment. Use a frozen dataclass or `Final` from `typing` if you really need it.",
    },
  ],
  exercises: [
    "Store your three favorite languages in three variables and print them in one `print` call.",
    "Reassign one of them. Print the lot again. Notice that the previous value is gone, not stored.",
    "Try `print(type(your_variable))` for each one. What types did Python infer?",
  ],
  recap: [
    "Variables are labels — `=` sticks the label on the value.",
    "Names are dynamic; values have types.",
    "Use snake_case for normal variables, ALL_CAPS for constants by convention.",
    "Tuple unpacking handles multiple assignments and swaps elegantly.",
    "Read your names aloud — if they make sense, you're good.",
  ],
  proTip:
    "When you're stuck debugging, `print(f\"{name=}\")` prints both the variable's name and its value. It's the fastest 'what's actually in there?' tool you'll learn this week.",
}
