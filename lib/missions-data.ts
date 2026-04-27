import type { LucideIcon } from "lucide-react"
import {
  Award,
  Brain,
  Code2,
  Flame,
  GraduationCap,
  Repeat,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Timer,
  Trophy,
  Zap,
} from "lucide-react"

export type Mission = {
  id: string
  title: string
  description: string
  progress: number
  goal: number
  xp: number
  icon: LucideIcon
  category: "Learn" | "Practice" | "Code" | "Streak"
  href: string
}

export const dailyMissions: Mission[] = [
  {
    id: "d1",
    title: "Finish 1 lesson",
    description: "Complete any lesson today.",
    progress: 1,
    goal: 1,
    xp: 25,
    icon: GraduationCap,
    category: "Learn",
    href: "/dashboard",
  },
  {
    id: "d2",
    title: "Hit your daily study goal",
    description: "Reach 60 minutes of focused study.",
    progress: 38,
    goal: 60,
    xp: 30,
    icon: Timer,
    category: "Learn",
    href: "/dashboard",
  },
  {
    id: "d3",
    title: "Solve the daily challenge",
    description: "Today's curated problem.",
    progress: 0,
    goal: 1,
    xp: 40,
    icon: Flame,
    category: "Code",
    href: "/challenges",
  },
  {
    id: "d4",
    title: "Quick quiz, 80%+",
    description: "Score 80% or higher on a 5-question quiz.",
    progress: 0,
    goal: 1,
    xp: 35,
    icon: Brain,
    category: "Practice",
    href: "/practice/quiz",
  },
]

export const weeklyMissions: Mission[] = [
  {
    id: "w1",
    title: "Study every day",
    description: "Hit your daily goal 7 days this week.",
    progress: 5,
    goal: 7,
    xp: 200,
    icon: Flame,
    category: "Streak",
    href: "/calendar",
  },
  {
    id: "w2",
    title: "Crush 25 lessons",
    description: "Complete 25 lessons across any tracks.",
    progress: 17,
    goal: 25,
    xp: 250,
    icon: GraduationCap,
    category: "Learn",
    href: "/dashboard",
  },
  {
    id: "w3",
    title: "Resolve 10 mistakes",
    description: "Mark 10 questions as resolved in the mistake tracker.",
    progress: 6,
    goal: 10,
    xp: 150,
    icon: Repeat,
    category: "Practice",
    href: "/practice/mistakes",
  },
  {
    id: "w4",
    title: "3 speed sprints",
    description: "Run 3 speed-learning drills.",
    progress: 1,
    goal: 3,
    xp: 120,
    icon: Zap,
    category: "Practice",
    href: "/practice/speed",
  },
  {
    id: "w5",
    title: "Lift a weak topic",
    description: "Get one weak topic above 80% accuracy.",
    progress: 0,
    goal: 1,
    xp: 180,
    icon: Target,
    category: "Practice",
    href: "/practice/weak-topics",
  },
  {
    id: "w6",
    title: "Build something",
    description: "Open a project mini-build.",
    progress: 0,
    goal: 1,
    xp: 220,
    icon: Code2,
    category: "Code",
    href: "/career",
  },
]

export type StreakReward = {
  day: number
  xp: number
  title: string
  description: string
  icon: LucideIcon
  unlocked: boolean
  current?: boolean
}

export const streakRewards: StreakReward[] = [
  { day: 1, xp: 10, title: "First spark", description: "Welcome! You started your streak.", icon: Sparkles, unlocked: true },
  { day: 3, xp: 30, title: "Warming up", description: "Three days in a row.", icon: Flame, unlocked: true },
  { day: 7, xp: 100, title: "Weekly winner", description: "Full week — momentum is real.", icon: Star, unlocked: true },
  { day: 14, xp: 250, title: "Two-week titan", description: "Halfway to a month. Habit forming.", icon: Trophy, unlocked: false, current: true },
  { day: 21, xp: 400, title: "Habit unlocked", description: "Three weeks. Studies say this is the magic mark.", icon: ShieldCheck, unlocked: false },
  { day: 30, xp: 600, title: "Monthly master", description: "A whole month of consistency.", icon: Award, unlocked: false },
  { day: 60, xp: 1200, title: "Two-month tornado", description: "Real momentum. Nothing can stop you.", icon: Rocket, unlocked: false },
  { day: 100, xp: 2500, title: "Centurion", description: "100 days. You are the streak now.", icon: Trophy, unlocked: false },
]

export const motivationMessages: string[] = [
  "Small steps every day beat big leaps once a month.",
  "You don\u2019t need more motivation — you need one more line of code.",
  "Future-you is cheering for present-you. Don\u2019t leave them hanging.",
  "Confused is the feeling right before getting it. Keep going.",
  "Five focused minutes still counts. Show up anyway.",
  "Every senior dev was once exactly where you are right now.",
  "Mistakes are data. You\u2019re collecting valuable data.",
  "Consistency compounds. Today\u2019s session is an investment.",
  "Read the error, not the panic. The clue is right there.",
  "If it were easy, it wouldn\u2019t be worth learning.",
]

export function getMotivationOfTheDay(): string {
  // Pick a deterministic message per day (avoids hydration mismatch)
  const day = Math.floor(Date.now() / (1000 * 60 * 60 * 24))
  return motivationMessages[day % motivationMessages.length]
}
