import type { LucideIcon } from "lucide-react"
import {
  Award,
  BookMarked,
  BookOpen,
  Brain,
  Compass,
  Crown,
  Flame,
  GraduationCap,
  Hammer,
  Lightbulb,
  Medal,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react"

export type Learner = {
  name: string
  username: string
  title: string
  avatar: string
  level: number
  xp: number
  xpToNext: number
  streak: number
  longestStreak: number
  rank: number
  totalLearners: number
  studyMinutesToday: number
  dailyGoalMinutes: number
}

export const learner: Learner = {
  name: "Alex Chen",
  username: "alexc",
  title: "Code Apprentice",
  avatar: "",
  level: 14,
  xp: 4820,
  xpToNext: 5500,
  streak: 12,
  longestStreak: 23,
  rank: 142,
  totalLearners: 18420,
  studyMinutesToday: 38,
  dailyGoalMinutes: 60,
}

export type ContinueItem = {
  language: string
  langSlug: string
  topic: string
  topicSlug: string
  lesson: string
  module: string
  progress: number
  minutesLeft: number
}

export const continueLearning: ContinueItem[] = [
  {
    language: "Python",
    langSlug: "python",
    topic: "Functions",
    topicSlug: "functions",
    lesson: "Decorators in Python",
    module: "Lesson 7 of 12",
    progress: 64,
    minutesLeft: 18,
  },
  {
    language: "JavaScript",
    langSlug: "javascript",
    topic: "Async Programming",
    topicSlug: "async",
    lesson: "Async / await fundamentals",
    module: "Lesson 3 of 9",
    progress: 32,
    minutesLeft: 22,
  },
  {
    language: "HTML",
    langSlug: "html",
    topic: "Forms",
    topicSlug: "forms",
    lesson: "Validating user input",
    module: "Lesson 5 of 8",
    progress: 80,
    minutesLeft: 8,
  },
]

export type Badge = {
  id: string
  name: string
  description: string
  icon: LucideIcon
  earned: boolean
  rarity: "common" | "rare" | "epic" | "legendary"
  earnedOn?: string
}

export const badges: Badge[] = [
  {
    id: "first-steps",
    name: "First Steps",
    description: "Complete your first lesson",
    icon: Sparkles,
    earned: true,
    rarity: "common",
    earnedOn: "3 weeks ago",
  },
  {
    id: "streak-10",
    name: "Streak Master",
    description: "Maintain a 10 day learning streak",
    icon: Flame,
    earned: true,
    rarity: "rare",
    earnedOn: "2 days ago",
  },
  {
    id: "polyglot",
    name: "Polyglot",
    description: "Start learning 3 different languages",
    icon: Brain,
    earned: true,
    rarity: "rare",
    earnedOn: "1 week ago",
  },
  {
    id: "html-hero",
    name: "HTML Hero",
    description: "Finish the HTML fundamentals track",
    icon: ShieldCheck,
    earned: true,
    rarity: "epic",
    earnedOn: "5 days ago",
  },
  {
    id: "py-pro",
    name: "Python Pro",
    description: "Reach Advanced level in Python",
    icon: Crown,
    earned: false,
    rarity: "epic",
  },
  {
    id: "challenger",
    name: "Daily Challenger",
    description: "Solve 30 daily coding challenges",
    icon: Target,
    earned: false,
    rarity: "rare",
  },
  {
    id: "midnight-coder",
    name: "Midnight Coder",
    description: "Study after midnight 5 nights in a row",
    icon: Zap,
    earned: false,
    rarity: "common",
  },
  {
    id: "mentor",
    name: "Helping Hand",
    description: "Help 10 fellow learners in the forums",
    icon: Users,
    earned: false,
    rarity: "epic",
  },
  {
    id: "centurion",
    name: "Centurion",
    description: "Complete 100 lessons across all tracks",
    icon: Medal,
    earned: false,
    rarity: "legendary",
  },
]

export type Activity = {
  title: string
  item: string
  when: string
  icon: LucideIcon
  href: string
}

export const recentActivity: Activity[] = [
  {
    title: "Completed",
    item: "Python · Functions deep-dive",
    when: "2 hours ago",
    icon: Trophy,
    href: "/learn/python/functions",
  },
  {
    title: "Started",
    item: "JavaScript · Async/await basics",
    when: "Yesterday",
    icon: BookOpen,
    href: "/learn/javascript/async",
  },
  {
    title: "Earned",
    item: "Streak Master badge (10 days)",
    when: "2 days ago",
    icon: Award,
    href: "/achievements",
  },
  {
    title: "Completed",
    item: "HTML · Forms & inputs",
    when: "3 days ago",
    icon: Trophy,
    href: "/learn/html/forms",
  },
  {
    title: "Bookmarked",
    item: "TypeScript · Generics cheatsheet",
    when: "4 days ago",
    icon: BookMarked,
    href: "/bookmarks",
  },
  {
    title: "Joined challenge",
    item: "Weekly · Build a CLI to-do",
    when: "5 days ago",
    icon: Rocket,
    href: "/challenges",
  },
]

export type Recommendation = {
  title: string
  description: string
  language: string
  langSlug: string
  topicSlug: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  minutes: number
  icon: LucideIcon
}

export const recommendations: Recommendation[] = [
  {
    title: "Closures, scope and `this`",
    description: "The single concept that unlocks 80% of advanced JS code.",
    language: "JavaScript",
    langSlug: "javascript",
    topicSlug: "functions",
    difficulty: "Intermediate",
    minutes: 25,
    icon: Lightbulb,
  },
  {
    title: "Comprehensions, generators & iterators",
    description: "Write Pythonic code that reads almost like English.",
    language: "Python",
    langSlug: "python",
    topicSlug: "iterators",
    difficulty: "Intermediate",
    minutes: 30,
    icon: Brain,
  },
  {
    title: "Forms with native validation",
    description: "Build accessible forms without a single line of JS.",
    language: "HTML",
    langSlug: "html",
    topicSlug: "forms",
    difficulty: "Beginner",
    minutes: 18,
    icon: Hammer,
  },
  {
    title: "Type narrowing and discriminated unions",
    description: "Make impossible states impossible with TypeScript.",
    language: "TypeScript",
    langSlug: "typescript",
    topicSlug: "types",
    difficulty: "Advanced",
    minutes: 35,
    icon: Compass,
  },
]

export type DailyGoal = {
  label: string
  current: number
  target: number
  unit: string
  icon: LucideIcon
  done: boolean
}

export const dailyGoals: DailyGoal[] = [
  { label: "Study time", current: 38, target: 60, unit: "min", icon: BookOpen, done: false },
  { label: "Lessons", current: 2, target: 3, unit: "", icon: GraduationCap, done: false },
  { label: "Daily challenge", current: 1, target: 1, unit: "", icon: Target, done: true },
  { label: "XP earned", current: 320, target: 400, unit: "xp", icon: Star, done: false },
]

export type LeaderboardEntry = {
  rank: number
  name: string
  username: string
  level: number
  xp: number
  streak: number
  isYou?: boolean
}

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "Mira Patel", username: "mira", level: 42, xp: 18420, streak: 96 },
  { rank: 2, name: "Diego Alvarez", username: "diego", level: 39, xp: 16210, streak: 71 },
  { rank: 3, name: "Yuki Tanaka", username: "yuki", level: 38, xp: 15880, streak: 54 },
  { rank: 4, name: "Sara Kim", username: "sarak", level: 36, xp: 14210, streak: 33 },
  { rank: 5, name: "Marcus Stone", username: "marcus", level: 35, xp: 13980, streak: 28 },
  { rank: 6, name: "Aisha Bello", username: "aisha", level: 33, xp: 12640, streak: 41 },
  { rank: 7, name: "Leon Park", username: "leon", level: 31, xp: 11820, streak: 22 },
]

export type LanguageProgress = {
  level: "Beginner" | "Intermediate" | "Advanced"
  progress: number
  lessonsDone: number
  totalLessons: number
}

export const progressByLanguage: Record<string, LanguageProgress> = {
  html: { level: "Intermediate", progress: 72, lessonsDone: 18, totalLessons: 25 },
  javascript: { level: "Intermediate", progress: 58, lessonsDone: 14, totalLessons: 24 },
  python: { level: "Advanced", progress: 86, lessonsDone: 22, totalLessons: 26 },
  typescript: { level: "Beginner", progress: 28, lessonsDone: 6, totalLessons: 21 },
  java: { level: "Beginner", progress: 18, lessonsDone: 4, totalLessons: 22 },
  c: { level: "Beginner", progress: 12, lessonsDone: 3, totalLessons: 25 },
  cpp: { level: "Beginner", progress: 8, lessonsDone: 2, totalLessons: 25 },
  go: { level: "Beginner", progress: 22, lessonsDone: 5, totalLessons: 22 },
  rust: { level: "Beginner", progress: 5, lessonsDone: 1, totalLessons: 25 },
  sql: { level: "Beginner", progress: 35, lessonsDone: 7, totalLessons: 20 },
  bash: { level: "Beginner", progress: 16, lessonsDone: 3, totalLessons: 18 },
  react: { level: "Beginner", progress: 24, lessonsDone: 5, totalLessons: 22 },
  nodejs: { level: "Beginner", progress: 14, lessonsDone: 3, totalLessons: 22 },
}

export function getLanguageProgress(slug: string): LanguageProgress {
  return (
    progressByLanguage[slug] ?? {
      level: "Beginner",
      progress: 0,
      lessonsDone: 0,
      totalLessons: 20,
    }
  )
}

/* ============================================================
 *  Career & growth — eligibility, weak areas, projects, etc.
 * ============================================================ */

export type EligibleRole = {
  title: string
  fit: number // 0–100 readiness
  salary: string
  basedOn: string[]
  href?: string
}

export const eligibleRoles: EligibleRole[] = [
  {
    title: "Junior Python Developer",
    fit: 78,
    salary: "$58k – $82k",
    basedOn: ["Python", "SQL", "Git"],
    href: "/career",
  },
  {
    title: "Frontend Developer Intern",
    fit: 64,
    salary: "$45k – $65k",
    basedOn: ["HTML", "CSS", "JavaScript"],
    href: "/career",
  },
  {
    title: "Data Analyst (Entry)",
    fit: 52,
    salary: "$55k – $78k",
    basedOn: ["Python", "Pandas", "SQL"],
    href: "/career",
  },
]

export type NextStep = {
  title: string
  rationale: string
  href: string
  langSlug: string
  minutes: number
  primary?: boolean
}

export const nextSteps: NextStep[] = [
  {
    title: "Learn APIs in Python",
    rationale: "Bridges your Python skills toward backend roles.",
    href: "/learn/python/apis",
    langSlug: "python",
    minutes: 22,
    primary: true,
  },
  {
    title: "Build a mini project: weather CLI",
    rationale: "Real-world practice combining HTTP and JSON.",
    href: "/learn/python/projects",
    langSlug: "python",
    minutes: 60,
  },
  {
    title: "Add type hints to old scripts",
    rationale: "Makes your portfolio code interview-ready.",
    href: "/learn/python/best-practices",
    langSlug: "python",
    minutes: 18,
  },
]

export type WeakArea = {
  topic: string
  langSlug: string
  topicSlug: string
  accuracy: number
  attempts: number
}

export const weakAreas: WeakArea[] = [
  { topic: "Loops", langSlug: "python", topicSlug: "loops", accuracy: 48, attempts: 14 },
  { topic: "Functions", langSlug: "javascript", topicSlug: "functions", accuracy: 56, attempts: 9 },
  { topic: "Async / await", langSlug: "javascript", topicSlug: "advanced", accuracy: 41, attempts: 6 },
  { topic: "SQL Joins", langSlug: "sql", topicSlug: "advanced", accuracy: 60, attempts: 8 },
]

export type ProjectIdea = {
  title: string
  description: string
  level: "Beginner" | "Intermediate" | "Job-ready"
  langSlug: string
  hours: number
}

export const projectIdeas: ProjectIdea[] = [
  {
    title: "To-do list app",
    description: "Add, complete and persist tasks with localStorage.",
    level: "Beginner",
    langSlug: "javascript",
    hours: 4,
  },
  {
    title: "Personal portfolio website",
    description: "Showcase your work with a clean, responsive design.",
    level: "Beginner",
    langSlug: "html",
    hours: 6,
  },
  {
    title: "Weather dashboard",
    description: "Fetch a public API and visualise the next 5 days.",
    level: "Intermediate",
    langSlug: "react",
    hours: 8,
  },
  {
    title: "Blog system with auth",
    description: "Postgres + Supabase auth + a clean editor UI.",
    level: "Job-ready",
    langSlug: "nextjs",
    hours: 18,
  },
  {
    title: "Habit tracker mobile app",
    description: "Streaks, reminders and offline-first storage.",
    level: "Job-ready",
    langSlug: "dart",
    hours: 22,
  },
  {
    title: "REST API with FastAPI",
    description: "JWT auth, validation, OpenAPI docs out of the box.",
    level: "Intermediate",
    langSlug: "fastapi",
    hours: 10,
  },
]

export type WeeklyReport = {
  lessonsCompleted: number
  lessonsDelta: number
  progressPct: number
  challengesSolved: number
  studyMinutes: number
  topLanguage: string
}

export const weeklyReport: WeeklyReport = {
  lessonsCompleted: 14,
  lessonsDelta: 3,
  progressPct: 12,
  challengesSolved: 9,
  studyMinutes: 342,
  topLanguage: "Python",
}

export type LearningTrack = {
  slug: string
  title: string
  description: string
  langs: string[]
  progress: number
  href: string
  accent: string
}

export const learningTracks: LearningTrack[] = [
  {
    slug: "frontend",
    title: "Frontend Engineer",
    description: "HTML, CSS, JavaScript, React",
    langs: ["html", "css", "javascript", "react"],
    progress: 58,
    href: "/learn/react",
    accent: "from-cyan-500 to-blue-600",
  },
  {
    slug: "backend",
    title: "Backend Engineer",
    description: "Python, Node.js, SQL, APIs",
    langs: ["python", "nodejs", "sql"],
    progress: 41,
    href: "/learn/python",
    accent: "from-emerald-500 to-teal-600",
  },
  {
    slug: "ai",
    title: "AI Engineer",
    description: "Python + ML libraries",
    langs: ["python", "numpy", "pandas", "pytorch"],
    progress: 22,
    href: "/learn/pytorch",
    accent: "from-fuchsia-500 to-pink-600",
  },
  {
    slug: "fullstack",
    title: "Full-Stack Developer",
    description: "Next.js + Postgres + TypeScript",
    langs: ["typescript", "nextjs", "postgresql"],
    progress: 34,
    href: "/learn/nextjs",
    accent: "from-violet-500 to-fuchsia-600",
  },
]

export type CareerGoal = {
  title: string
  description: string
  progress: number
  remaining: string[]
}

export const careerGoal: CareerGoal = {
  title: "Frontend Developer",
  description: "Career path you picked in onboarding.",
  progress: 65,
  remaining: ["Build 1 portfolio project", "Finish React hooks deep-dive", "Practice 5 JS interview problems"],
}

export type SmartNotification = {
  id: string
  message: string
  cta?: { label: string; href: string }
  tone: "warning" | "info" | "success"
}

export const smartNotifications: SmartNotification[] = [
  {
    id: "streak-warn",
    message: "You haven't studied today. Don't break your 12-day streak.",
    cta: { label: "Open today's lesson", href: "/learn/python/functions" },
    tone: "warning",
  },
  {
    id: "level-up",
    message: "Just 1 lesson and 80 XP away from Level 15.",
    cta: { label: "Find a quick lesson", href: "/learn" },
    tone: "info",
  },
  {
    id: "weekly-quiz",
    message: "Your personal Monday quiz is ready (12 questions, ~9 min).",
    cta: { label: "Take quiz", href: "/practice" },
    tone: "info",
  },
  {
    id: "completed",
    message: "Awesome — you finished 'HTML Forms & Inputs' yesterday.",
    tone: "success",
  },
]

// Generate 91 days of activity heatmap data (last 13 weeks)
function makeHeatmap(): { date: string; minutes: number }[] {
  const out: { date: string; minutes: number }[] = []
  const today = new Date(2026, 3, 26)
  for (let i = 90; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    // Pseudo-random but deterministic
    const seed = (d.getDate() * 7 + d.getMonth() * 13 + 3) % 100
    let minutes = 0
    if (seed > 80) minutes = 90 + (seed % 30)
    else if (seed > 55) minutes = 45 + (seed % 30)
    else if (seed > 30) minutes = 15 + (seed % 25)
    else if (seed > 18) minutes = 5 + (seed % 10)
    out.push({ date: d.toISOString().slice(0, 10), minutes })
  }
  return out
}

export const studyHeatmap = makeHeatmap()
