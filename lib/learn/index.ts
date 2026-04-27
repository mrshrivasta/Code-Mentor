import { LANGUAGES, getLanguage } from "./languages"
import { SNIPPETS } from "./snippets"
import { DEFAULT_TEMPLATE, TEMPLATES } from "./templates"
import {
  CATEGORY_ORDER,
  TOPICS,
  TOPIC_BY_SLUG,
  getNextTopic,
  getPrevTopic,
  topicsByCategory,
} from "./topics"
import { getLessonOverride } from "./lessons"
import type { CodeSnippet, LanguageCategory, LanguageMeta, Topic, TopicContent } from "./types"

export { LANGUAGES, getLanguage }
export { TOPICS, TOPIC_BY_SLUG, CATEGORY_ORDER, topicsByCategory, getNextTopic, getPrevTopic }
export { getLessonOverride }
export type {
  CodeSnippet,
  CommonMistake,
  Difficulty,
  InterviewQA,
  LanguageCategory,
  LanguageMeta,
  MiniProject,
  PracticeProblem,
  Topic,
  TopicContent,
} from "./types"

export const LANGUAGE_CATEGORY_ORDER: LanguageCategory[] = [
  "Languages",
  "Web",
  "Backend",
  "Data & AI",
  "Databases",
  "DevOps",
  "Special",
]

export function languagesByCategory(): { category: LanguageCategory; items: LanguageMeta[] }[] {
  const buckets: Record<LanguageCategory, LanguageMeta[]> = {
    Languages: [],
    Web: [],
    Backend: [],
    "Data & AI": [],
    Databases: [],
    DevOps: [],
    Special: [],
  }
  for (const l of LANGUAGES) {
    const cat = (l.category ?? "Languages") as LanguageCategory
    buckets[cat].push(l)
  }
  return LANGUAGE_CATEGORY_ORDER.map((c) => ({ category: c, items: buckets[c] })).filter(
    (g) => g.items.length > 0,
  )
}

/**
 * Resolve content for a (language, topic) pair. Combines the topic template
 * with any language-specific code snippet override. Returns `null` only if the
 * language or topic is unknown.
 */
export function getTopicContent(langSlug: string, topicSlug: string): TopicContent | null {
  const lang = getLanguage(langSlug)
  const topic = TOPIC_BY_SLUG[topicSlug]
  if (!lang || !topic) return null

  const template = TEMPLATES[topicSlug] ?? DEFAULT_TEMPLATE
  const base = template(lang)
  const snippet = SNIPPETS[langSlug]?.[topicSlug]
  const override = getLessonOverride(langSlug, topicSlug) ?? {}

  // Override > snippet > template > fallback. Override `code` wins over
  // the language-specific snippet so flagship lessons can ship their own.
  return {
    ...base,
    ...override,
    code: override.code ?? snippet ?? base.code ?? fallbackSnippet(lang, topicSlug),
    notes: override.notes ?? base.notes,
    bullets: override.bullets ?? base.bullets,
    intro: override.intro ?? base.intro,
    exercises: override.exercises ?? base.exercises,
  }
}

export function hasFlagshipLesson(langSlug: string, topicSlug: string): boolean {
  return getLessonOverride(langSlug, topicSlug) !== null
}

/**
 * Provide a small "we don't have a custom snippet for this combo yet" example
 * so pages never feel empty. Uses the language's file extension and name.
 */
function fallbackSnippet(lang: LanguageMeta, topicSlug: string): CodeSnippet | undefined {
  const topic = TOPIC_BY_SLUG[topicSlug]
  if (!topic) return undefined

  // Try to use the language's "get-started" snippet as a sensible default.
  const fallback = SNIPPETS[lang.slug]?.["get-started"]
  if (fallback) return fallback
  return undefined
}

export function getRelatedLanguages(slug: string, limit = 3): LanguageMeta[] {
  const lang = getLanguage(slug)
  if (!lang) return []
  const explicit = (lang.nextUp ?? []).map(getLanguage).filter(Boolean) as LanguageMeta[]
  if (explicit.length >= limit) return explicit.slice(0, limit)
  const others = LANGUAGES.filter((l) => l.slug !== slug && !explicit.find((e) => e.slug === l.slug))
  return [...explicit, ...others].slice(0, limit)
}
