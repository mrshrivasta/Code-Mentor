export type TopicCategory = "Basics" | "Core" | "Advanced" | "Career"

export type Topic = {
  slug: string
  title: string
  short: string
  category: TopicCategory
  estMin: number
}

export type CodeSnippet = {
  filename?: string
  language?: string
  code: string
}

export type Difficulty = "Easy" | "Medium" | "Hard"

export type PracticeProblem = {
  question: string
  hint?: string
  solution?: string
  difficulty?: Difficulty
}

export type InterviewQA = { q: string; a: string }

export type CommonMistake = {
  title: string
  body: string
  fix?: string
}

export type MiniProject = {
  title: string
  brief: string
  checklist: string[]
  starter?: CodeSnippet
}

export type TopicContent = {
  /** Headline for the topic on this language. Defaults to "{Lang} {Topic.title}". */
  heading?: string
  /** 1-3 paragraph introduction in a friendly, human tone. */
  intro: string[]
  /** Bullet "key points" / what you'll learn. */
  bullets?: string[]
  /** Primary code example. */
  code?: CodeSnippet
  /** Optional secondary "real world" example. */
  example?: CodeSnippet
  /** Notes / "common mistakes" / "pro tips" inline. */
  notes?: { kind: "tip" | "warn" | "note"; text: string }[]
  /** Practice prompts. */
  exercises?: string[]

  // ---- Extended blocks (all optional, rendered when present) ----
  /** Topics or skills the learner should be comfortable with first. */
  prerequisites?: string[]
  /** XP awarded for completing the lesson. Defaults to 50 in the UI. */
  xpReward?: number
  /** Multiple worked examples beyond the primary `code` snippet. */
  examples?: CodeSnippet[]
  /** Pitfalls newcomers fall into, with the fix that resolves them. */
  commonMistakes?: CommonMistake[]
  /** Quick checks for "is my code broken?" with a one-line fix-it. */
  debuggingTips?: string[]
  /** Idiomatic do/don't bullets. */
  bestPractices?: string[]
  /** Graded practice problems with optional hint + solution. */
  practiceProblems?: PracticeProblem[]
  /** A short hands-on project that puts the lesson into practice. */
  miniProject?: MiniProject
  /** Common interview questions paired with concise model answers. */
  interviewQuestions?: InterviewQA[]
  /** Three-to-five line lesson recap. */
  recap?: string[]
  /** A single "from a working dev" insight, rendered prominently. */
  proTip?: string
}

export type CareerRole = {
  title: string
  match: number
  required: string[]
  missing?: string[]
  tip?: string
}

export type LanguageCategory =
  | "Languages"
  | "Web"
  | "Backend"
  | "Data & AI"
  | "Databases"
  | "DevOps"
  | "Special"

export type LanguageMeta = {
  slug: string
  name: string
  tagline: string
  description: string
  /** Tailwind gradient pair, e.g. "from-orange-500 to-rose-500". */
  accent: string
  /** Soft tinted background, e.g. "bg-orange-500/10 text-orange-300". */
  pill: string
  level: "Beginner" | "Intermediate" | "Advanced"
  hours: number
  fileExt: string
  popular?: boolean
  new?: boolean
  /** Single character / short label for icon tile. */
  icon: string
  /** Career roles unlocked when this language is mastered. */
  careers: CareerRole[]
  /** Suggested next languages (slugs). */
  nextUp?: string[]
  /** Sidebar category. Defaults to "Languages". */
  category?: LanguageCategory
}

export type LanguageData = {
  meta: LanguageMeta
  /** Map of topic.slug -> content. */
  content: Record<string, TopicContent>
}
