import type { Topic, TopicCategory } from "./types"

export const TOPICS: Topic[] = [
  { slug: "intro", title: "Intro", short: "What it is and why it matters", category: "Basics", estMin: 6 },
  { slug: "get-started", title: "Get Started", short: "Set up your first project", category: "Basics", estMin: 8 },
  { slug: "syntax", title: "Syntax", short: "The shape of the language", category: "Basics", estMin: 8 },
  { slug: "variables", title: "Variables", short: "Store and reuse values", category: "Basics", estMin: 7 },
  { slug: "data-types", title: "Data Types", short: "Numbers, text, booleans, more", category: "Basics", estMin: 8 },
  { slug: "operators", title: "Operators", short: "Math, logic, comparison", category: "Basics", estMin: 7 },
  { slug: "conditions", title: "Conditions", short: "if / else / switch", category: "Core", estMin: 9 },
  { slug: "loops", title: "Loops", short: "Repeat with for / while", category: "Core", estMin: 9 },
  { slug: "functions", title: "Functions", short: "Reusable units of work", category: "Core", estMin: 10 },
  { slug: "arrays", title: "Arrays / Lists", short: "Collections of values", category: "Core", estMin: 10 },
  { slug: "objects", title: "Objects / Classes", short: "Group data and behavior", category: "Core", estMin: 12 },
  { slug: "oop", title: "OOP Concepts", short: "Inheritance, encapsulation, polymorphism", category: "Core", estMin: 14 },
  { slug: "file-handling", title: "File Handling", short: "Read and write files", category: "Core", estMin: 10 },
  { slug: "error-handling", title: "Error Handling", short: "Fail gracefully", category: "Core", estMin: 9 },
  { slug: "modules", title: "Modules / Packages", short: "Organize and share code", category: "Core", estMin: 9 },
  { slug: "apis", title: "APIs / Requests", short: "Talk to the web", category: "Core", estMin: 11 },
  { slug: "advanced", title: "Advanced Topics", short: "Concurrency, generics, more", category: "Advanced", estMin: 14 },
  { slug: "debugging", title: "Debugging Guide", short: "Find and fix bugs faster", category: "Advanced", estMin: 9 },
  { slug: "tips", title: "Tips & Tricks", short: "Real developer shortcuts", category: "Advanced", estMin: 7 },
  { slug: "best-practices", title: "Best Practices", short: "Write clean, readable code", category: "Advanced", estMin: 8 },
  { slug: "projects", title: "Projects", short: "Beginner to advanced builds", category: "Career", estMin: 20 },
  { slug: "job-projects", title: "Job-Ready Projects", short: "Portfolio-level builds", category: "Career", estMin: 30 },
  { slug: "interview", title: "Interview Prep", short: "Common questions & answers", category: "Career", estMin: 25 },
  { slug: "dsa", title: "DSA Section", short: "Data structures & algorithms", category: "Career", estMin: 25 },
  { slug: "libraries", title: "Libraries / Frameworks", short: "Popular tools to know", category: "Advanced", estMin: 12 },
  { slug: "database", title: "Database Integration", short: "SQL & NoSQL basics", category: "Advanced", estMin: 12 },
  { slug: "practice", title: "Practice", short: "Exercises, challenges, quizzes", category: "Career", estMin: 30 },
]

export const TOPIC_BY_SLUG: Record<string, Topic> = TOPICS.reduce(
  (acc, t) => {
    acc[t.slug] = t
    return acc
  },
  {} as Record<string, Topic>,
)

export const CATEGORY_ORDER: TopicCategory[] = ["Basics", "Core", "Advanced", "Career"]

export function topicsByCategory() {
  return CATEGORY_ORDER.map((cat) => ({
    category: cat,
    topics: TOPICS.filter((t) => t.category === cat),
  }))
}

export function getNextTopic(slug: string): Topic | null {
  const i = TOPICS.findIndex((t) => t.slug === slug)
  if (i === -1 || i === TOPICS.length - 1) return null
  return TOPICS[i + 1]
}

export function getPrevTopic(slug: string): Topic | null {
  const i = TOPICS.findIndex((t) => t.slug === slug)
  if (i <= 0) return null
  return TOPICS[i - 1]
}
